import { afterEach, describe, expect, it, vi } from "vitest";
import type { AddressInfo } from "node:net";
import http from "node:http";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import { exportJWK, generateKeyPair, SignJWT } from "jose";
import { createHttpServer } from "../src/http/server.js";
import { initializeOAuth } from "../src/auth/oauth.js";
import { PermissionLayer } from "../src/permissions.js";
import type { ToolDeps } from "../src/mcp/tools.js";
import { z } from "zod";
import { AppService } from "../src/zimaos/appService.js";
import { ZimaOsClient } from "../src/zimaos/client.js";
import { FakeZimaOs } from "./helpers/fakeZimaOs.js";
import { MUTATION_SCOPES } from "../src/auth/scopes.js";

const staticToken = "synthetic-static-012345678901234567890123456789";
const oauth = {
  issuer: "https://idp.example",
  resource: "https://mcp.example/mcp",
  metadataUrl: "https://idp.example/metadata",
  jwksUri: "https://idp.example/jwks",
};
const servers: http.Server[] = [];
afterEach(async () => {
  for (const server of servers.splice(0))
    await new Promise<void>((resolve) => server.close(() => resolve()));
});

async function start(
  allow = false,
  token = staticToken,
  overrides: Partial<ToolDeps> = {},
) {
  const keys = await generateKeyPair("RS256");
  const jwk = { ...(await exportJWK(keys.publicKey)), kid: "key", alg: "RS256" };
  const fetcher = vi.fn<typeof fetch>(async (url) =>
    Response.json(
      String(url) === oauth.metadataUrl
        ? {
            issuer: oauth.issuer,
            jwks_uri: oauth.jwksUri,
            authorization_endpoint: "https://idp.example/authorize",
            token_endpoint: "https://idp.example/token",
            response_types_supported: ["code"],
            grant_types_supported: ["authorization_code"],
            code_challenge_methods_supported: ["S256"],
            scopes_supported: ["mcp:read"],
          }
        : { keys: [jwk] },
    ),
  );
  const verifier = await initializeOAuth(oauth, fetcher);
  const write = vi.fn(async () => undefined);
  const deps: ToolDeps = {
    apps: {
      listApps: async () => [],
      startApp: write,
      stopApp: write,
      restartApp: write,
    } as unknown as ToolDeps["apps"],
    system: { getSystemInfo: async () => ({ hostname: "test" }) } as ToolDeps["system"],
    permissions: new PermissionLayer({ allowAppControl: allow }),
    ...overrides,
  };
  const serverConfig = {
    zimaosUrl: "http://zimaos.test",
    zimaosUsername: "test",
    zimaosPassword: "synthetic-password",
    mcpAuthToken: token,
    allowAppControl: allow,
    port: 0,
    logLevel: "error" as const,
    oauth,
  };
  const server = createHttpServer({ config: serverConfig, deps, oauth: verifier });
  servers.push(server);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const sign = (scope = "mcp:read", claims: Record<string, unknown> = {}) => {
    const now = Math.floor(Date.now() / 1000);
    return new SignJWT({
      iss: oauth.issuer,
      sub: "user",
      client_id: "client",
      jti: "id",
      aud: oauth.resource,
      iat: now,
      exp: now + 120,
      scope,
      ...claims,
    })
      .setProtectedHeader({ alg: "RS256", typ: "at+jwt", kid: "key" })
      .sign(keys.privateKey);
  };
  async function connect(credential: string) {
    const transport = new StreamableHTTPClientTransport(new URL(url + "/mcp"), {
      requestInit: { headers: { authorization: `Bearer ${credential}` } },
    });
    const client = new Client(
      { name: "dual-auth-test", version: "1" },
      {
        versionNegotiation: { mode: { pin: "2026-07-28" } },
        inputRequired: { autoFulfill: false },
        capabilities: { elicitation: { form: {} } },
      },
    );
    await client.connect(transport);
    return { client, close: () => client.close() };
  }
  return { server, url, sign, write, fetcher, connect, serverConfig, deps };
}

describe("dual-auth HTTP boundary", () => {
  it("rejects malformed absolute request targets without crashing or reflecting input", async () => {
    const s = await start();
    const response = await new Promise<{ status: number | undefined; body: string }>(
      (resolve, reject) => {
        const request = http.request(
          s.url,
          { path: "http://[request-target-canary", method: "GET" },
          (res) => {
            let body = "";
            res.setEncoding("utf8");
            res.on("data", (chunk: string) => {
              body += chunk;
            });
            res.on("end", () => resolve({ status: res.statusCode, body }));
          },
        );
        request.setTimeout(1000, () =>
          request.destroy(new Error("No rejection response")),
        );
        request.on("error", reject);
        request.end();
      },
    );
    expect(response.status).toBe(400);
    expect(response.body).toBe('{"error":"invalid_request"}');
    expect(response.body).not.toContain("request-target-canary");
    expect((await fetch(s.url + "/health")).status).toBe(200);
    expect(s.write).not.toHaveBeenCalled();
  });

  const mutationArgs: Record<string, Record<string, unknown>> = {
    start_app: { app_id: "test" },
    stop_app: { app_id: "test" },
    restart_app: { app_id: "test" },
    restart_device: {},
    uninstall_app: { app_id: "test" },
    install_app_from_compose: {
      source: "name: test\nservices:\n  web:\n    image: nginx:alpine\n",
    },
    install_app_from_store: { repo_id: "testrepo", app_id: "test.example" },
    edit_app_compose: {
      app_id: "test",
      expected_fingerprint: "a".repeat(64),
      source: "name: test\nservices:\n  web:\n    image: nginx:alpine\n",
    },
  };
  it.each(Object.entries(MUTATION_SCOPES))(
    "enforces scope AND deployment policy for %s",
    async (name, scope) => {
      const fake = new FakeZimaOs();
      const api = new ZimaOsClient({
        baseUrl: "http://zimaos.test",
        username: "test",
        password: "synthetic",
        fetchImpl: fake.fetchImpl,
      });
      const s = await start(false, staticToken, { apps: new AppService(api) });
      const deniedScope = await s.connect(await s.sign());
      const grantedScope = await s.connect(await s.sign(`mcp:read ${scope}`));
      const staticClient = await s.connect(staticToken);
      try {
        await expect(
          deniedScope.client.callTool({ name, arguments: mutationArgs[name]! }),
        ).rejects.toThrow();
        expect(
          (await grantedScope.client.callTool({ name, arguments: mutationArgs[name]! }))
            .isError,
        ).toBe(true);
        expect(
          (await staticClient.client.callTool({ name, arguments: mutationArgs[name]! }))
            .isError,
        ).toBe(true);
        expect(fake.calls).toHaveLength(0);
        expect(s.write).not.toHaveBeenCalled();
      } finally {
        await Promise.all(
          [deniedScope, grantedScope, staticClient].map((c) => c.close()),
        );
      }
    },
  );
  it.each(Object.entries(MUTATION_SCOPES))(
    "allows %s with its scope and matching enabled deployment gate",
    async (name, scope) => {
      const write = vi.fn(async () => ({ status: "accepted", accepted: true }));
      const s = await start(true, staticToken, {
        apps: {
          startApp: write,
          stopApp: write,
          restartApp: write,
          editAppCompose: write,
          installSafeCompose: write,
          installStoreApp: write,
          uninstallApp: write,
        } as unknown as ToolDeps["apps"],
        system: { restartDevice: write } as unknown as ToolDeps["system"],
        permissions: new PermissionLayer({
          allowAppControl: true,
          allowAppInstall: true,
          allowAppUninstall: true,
          allowAppEdit: true,
          allowSystemControl: true,
        }),
      });
      for (const credential of [await s.sign(`mcp:read ${scope}`), staticToken]) {
        const c = await s.connect(credential);
        try {
          expect(
            (await c.client.callTool({ name, arguments: mutationArgs[name]! })).isError,
          ).not.toBe(true);
        } finally {
          await c.close();
        }
      }
      expect(write).toHaveBeenCalledTimes(2);
    },
  );
  it("does not interpret JWT-shaped configured static tokens as OAuth", async () => {
    const token = "synthetic.jwt-shaped-static-credential.signature";
    const s = await start(true, token);
    const c = await s.connect(token);
    try {
      expect(
        (await c.client.callTool({ name: "start_app", arguments: { app_id: "test" } }))
          .isError,
      ).not.toBe(true);
      expect(s.fetcher).toHaveBeenCalledTimes(1);
    } finally {
      await c.close();
    }
  });
  it.each(["wrong-static-token", "not.a.valid-jwt", "", "Bearer extra credential"])(
    "rejects invalid dual-mode credential without fallback",
    async (credential) => {
      const s = await start(true);
      const response = await fetch(s.url + "/mcp", {
        method: "POST",
        headers: {
          authorization: `Bearer ${credential}`,
          "x-user": "admin",
          "x-scopes": "mcp:app:control",
        },
      });
      expect(response.status).toBe(401);
      const body = await response.text();
      expect(body).not.toContain(staticToken);
      expect(body).not.toContain("synthetic-password");
      expect(s.write).not.toHaveBeenCalled();
    },
  );
  it("binds risky continuation to verified subject/client and separates static identity", async () => {
    const fake = new FakeZimaOs();
    fake.ok("POST", "/v1/users/login", { token: { access_token: "synthetic-session" } });
    fake.ok("GET", "/v2/app_management/compose", {});
    fake.ok("POST", "/v2/app_management/compose", {});
    const api = new ZimaOsClient({
      baseUrl: "http://zimaos.test",
      username: "test",
      password: "synthetic-password",
      fetchImpl: fake.fetchImpl,
    });
    const s = await start(false, staticToken, {
      apps: new AppService(api),
      permissions: new PermissionLayer({ allowAppControl: false, allowAppInstall: true }),
    });
    const scope = "mcp:read mcp:app:install";
    const owner = await s.connect(await s.sign(scope));
    const other = await s.connect(await s.sign(scope, { sub: "another-user" }));
    const otherClient = await s.connect(
      await s.sign(scope, { client_id: "another-client" }),
    );
    const staticClient = await s.connect(staticToken);
    const refreshed = await s.connect(await s.sign(scope, { jti: "refreshed-token" }));
    const source =
      "name: oauth-approval-test\nservices:\n  web:\n    image: nginx:alpine\n    privileged: true\n";
    const first = await owner.client.callTool(
      { name: "install_app_from_compose", arguments: { source } },
      { allowInputRequired: true },
    );
    const state = (first as unknown as { requestState: string }).requestState;
    expect(state).toMatch(/^v1\./);
    const writes = () =>
      fake.calls.filter(
        (c) => c.method === "POST" && c.path === "/v2/app_management/compose",
      ).length;
    const before = writes();
    const retry = (client: Client) =>
      client.request(
        {
          method: "tools/call",
          params: {
            name: "install_app_from_compose",
            arguments: { source },
            requestState: state,
            inputResponses: {
              approve_install: { action: "accept", content: { confirm: true } },
            },
          },
        },
        z.object({ isError: z.boolean().optional(), content: z.array(z.unknown()) }),
      );
    try {
      for (const caller of [other, otherClient, staticClient]) {
        await expect(retry(caller.client)).rejects.toThrow();
        expect(writes()).toBe(before);
      }
      expect((await retry(refreshed.client)).isError).not.toBe(true);
      expect((await retry(owner.client)).isError).toBe(true);
    } finally {
      await Promise.all(
        [owner, other, otherClient, staticClient, refreshed].map((c) => c.close()),
      );
    }
  });
  it("rejects a configured OAuth deployment without initialized verifier", async () => {
    const s = await start();
    expect(() => createHttpServer({ config: s.serverConfig, deps: s.deps })).toThrow();
  });
  it("rejects duplicate Authorization fields even when Node keeps the first valid credential", async () => {
    const s = await start();
    const status = await new Promise<number | undefined>((resolve, reject) => {
      const req = http.request(
        s.url + "/mcp",
        {
          method: "POST",
          headers: [
            "Host",
            new URL(s.url).host,
            "Authorization",
            `Bearer ${staticToken}`,
            "Authorization",
            "Bearer invalid",
          ],
        },
        (res) => {
          res.resume();
          resolve(res.statusCode);
        },
      );
      req.on("error", reject);
      req.end();
    });
    expect(status).toBe(401);
  });
  it("publishes pinned path-aware and root resource metadata without reflecting Host", async () => {
    const s = await start();
    for (const path of [
      "/.well-known/oauth-protected-resource/mcp",
      "/.well-known/oauth-protected-resource",
    ]) {
      const response = await fetch(s.url + path, {
        headers: { host: "untrusted.example" },
      });
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual({
        resource: oauth.resource,
        authorization_servers: [oauth.issuer],
        scopes_supported: ["mcp:read"],
        bearer_methods_supported: ["header"],
      });
    }
    const denied = await fetch(s.url + "/mcp", { method: "POST" });
    expect(denied.status).toBe(401);
    expect(denied.headers.get("www-authenticate")).toContain(
      'resource_metadata="https://mcp.example/.well-known/oauth-protected-resource/mcp"',
    );
  });
  it("denies a verified token without read scope with a 403 scope challenge", async () => {
    const s = await start();
    const response = await fetch(s.url + "/mcp", {
      method: "POST",
      headers: { authorization: `Bearer ${await s.sign("mcp:app:control")}` },
    });
    expect(response.status).toBe(403);
    expect(response.headers.get("www-authenticate")).toContain('scope="mcp:read"');
    expect(s.write).not.toHaveBeenCalled();
  });
  it("denies a mutation lacking its scope before service traffic", async () => {
    const s = await start(true);
    const c = await s.connect(await s.sign());
    try {
      await expect(
        c.client.callTool({ name: "start_app", arguments: { app_id: "test" } }),
      ).rejects.toThrow();
      expect(s.write).not.toHaveBeenCalled();
    } finally {
      await c.close();
    }
  });
  it("accepts OAuth discovery and read without changing the 21-tool inventory", async () => {
    const s = await start();
    const c = await s.connect(await s.sign());
    try {
      expect((await c.client.listTools()).tools).toHaveLength(25);
      expect(
        (await c.client.callTool({ name: "list_apps", arguments: {} })).isError,
      ).not.toBe(true);
    } finally {
      await c.close();
    }
  });

  it("enforces OAuth mutation scopes on stateless legacy HTTP before upstream writes", async () => {
    const s = await start(true);
    const invoke = async (credential: string) => {
      const response = await fetch(s.url + "/mcp", {
        method: "POST",
        headers: {
          authorization: `Bearer ${credential}`,
          "content-type": "application/json",
          accept: "application/json, text/event-stream",
          "mcp-protocol-version": "2025-11-25",
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "tools/call",
          params: { name: "start_app", arguments: { app_id: "test" } },
        }),
      });
      const body = await response.text();
      return { response, body };
    };
    const denied = await invoke(await s.sign());
    expect(denied.response.status).toBe(403);
    expect(denied.response.headers.get("www-authenticate")).toContain("mcp:app:control");
    expect(s.write).not.toHaveBeenCalled();
    const allowed = await invoke(await s.sign("mcp:read mcp:app:control"));
    expect(allowed.response.status).toBe(200);
    const event = allowed.body.split("\n").find((line) => line.startsWith("data: "));
    expect(event).toBeDefined();
    const wire = z
      .object({
        result: z.object({
          content: z.array(z.object({ type: z.literal("text"), text: z.string() })),
        }),
      })
      .parse(JSON.parse(event!.slice(6)));
    expect(JSON.parse(wire.result.content[0]!.text)).toMatchObject({ ok: true });
    expect(s.write).toHaveBeenCalledTimes(1);
  });
});
