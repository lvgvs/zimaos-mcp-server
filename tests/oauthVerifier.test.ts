import { afterEach, describe, expect, it, vi } from "vitest";
import { decodeJwt, exportJWK, generateKeyPair, SignJWT } from "jose";
import { initializeOAuth } from "../src/auth/oauth.js";

const config = {
  issuer: "https://idp.example/tenant",
  resource: "https://mcp.example/mcp",
  metadataUrl: "https://idp.example/tenant/metadata",
  jwksUri: "https://idp.example/tenant/jwks",
};
const metadata = {
  issuer: config.issuer,
  jwks_uri: config.jwksUri,
  authorization_endpoint: "https://idp.example/tenant/authorize",
  token_endpoint: "https://idp.example/tenant/token",
  response_types_supported: ["code"],
  grant_types_supported: ["authorization_code", "refresh_token"],
  code_challenge_methods_supported: ["S256"],
  scopes_supported: ["mcp:read"],
};

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

async function fixture() {
  const keys = await generateKeyPair("RS256");
  const jwk = {
    ...(await exportJWK(keys.publicKey)),
    kid: "key-1",
    alg: "RS256",
    use: "sig",
  };
  const fetcher = vi.fn<typeof fetch>(async (input) => {
    const url = String(input);
    if (url === config.metadataUrl) return Response.json(metadata);
    if (url === config.jwksUri) return Response.json({ keys: [jwk] });
    throw new Error("Unexpected network target");
  });
  const sign = (
    claims: Record<string, unknown> = {},
    header: Record<string, unknown> = {},
  ) => {
    const now = Math.floor(Date.now() / 1000);
    return new SignJWT({
      iss: config.issuer,
      sub: "subject-1",
      client_id: "client-1",
      jti: "test-jti",
      aud: config.resource,
      iat: now,
      exp: now + 120,
      nbf: now - 1,
      scope: "mcp:read",
      ...claims,
    })
      .setProtectedHeader({ alg: "RS256", typ: "at+jwt", kid: "key-1", ...header })
      .sign(keys.privateKey);
  };
  return { fetcher, sign, keys, jwk };
}

async function introspectionFixture(change: Record<string, unknown> = {}) {
  const f = await fixture();
  const introspection = {
    url: "https://idp.example/tenant/introspect",
    clientId: "resource-client",
    clientSecret: "resource-secret",
  };
  f.fetcher.mockImplementation(async (url, init) => {
    if (String(url) === config.metadataUrl)
      return Response.json({ ...metadata, introspection_endpoint: introspection.url });
    if (String(url) === config.jwksUri) return Response.json({ keys: [f.jwk] });
    if (String(url) === introspection.url) {
      const claims = decodeJwt(new URLSearchParams(String(init?.body)).get("token")!);
      return Response.json({
        active: true,
        client_id: claims["client_id"],
        exp: claims.exp,
        scope: claims["scope"],
        ...change,
      });
    }
    throw new Error("Unexpected network target");
  });
  return {
    ...f,
    introspection,
    config: { ...config, tokenProfile: "jwt-introspection" as const, introspection },
  };
}

describe("OAuth JWT resource-server verification", () => {
  it("rejects a token expiring while required introspection is in flight", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    const f = await introspectionFixture();
    const underlying = f.fetcher.getMockImplementation()!;
    f.fetcher.mockImplementation(async (url, init) => {
      if (String(url) === f.introspection.url) vi.setSystemTime(Date.now() + 121000);
      return underlying(url, init);
    });
    const verifier = await initializeOAuth(f.config, f.fetcher);
    await expect(
      verifier.verifyAccessToken(await f.sign({}, { typ: "JWT" })),
    ).rejects.toThrow();
  });
  it.each([
    "http://idp.example/introspect",
    "https://other.example/introspect",
    "https://user:password@idp.example/introspect",
    "https://idp.example/introspect?secret=x",
  ])("refuses unsafe programmatic introspection URL %s", async (url) => {
    const f = await introspectionFixture();
    f.introspection.url = url;
    await expect(initializeOAuth(f.config, f.fetcher)).rejects.toThrow(
      "OAuth metadata validation failed",
    );
  });
  it.each([
    { active: false },
    { active: "true" },
    { active: 1 },
    { active: undefined },
    { client_id: "another-client" },
    { client_id: undefined },
    { exp: 1 },
    { exp: undefined },
    { scope: "mcp:read mcp:app:control" },
    { scope: "" },
    { scope: undefined },
    { scope: ["mcp:read"] },
  ])("fails closed for invalid introspection %j", async (change) => {
    const f = await introspectionFixture(change);
    const verifier = await initializeOAuth(f.config, f.fetcher);
    await expect(
      verifier.verifyAccessToken(await f.sign({}, { typ: "JWT" })),
    ).rejects.toThrow();
  });
  it("does not use an ID-token claim heuristic or cache introspection acceptance", async () => {
    const change: Record<string, unknown> = {};
    const f = await introspectionFixture(change);
    const verifier = await initializeOAuth(f.config, f.fetcher);
    const token = await f.sign(
      { nonce: "synthetic-id-token-nonce", scope: "mcp:read" },
      { typ: "JWT" },
    );
    await verifier.verifyAccessToken(token);
    change["active"] = false;
    await expect(verifier.verifyAccessToken(token)).rejects.toThrow();
    expect(
      f.fetcher.mock.calls.filter(([url]) => String(url) === f.introspection.url),
    ).toHaveLength(2);
  });
  it.each([
    { iss: "https://other.example" },
    { aud: "https://other.example/mcp" },
    { exp: 1 },
    { scope: undefined },
    { iat: Math.floor(Date.now() / 1000) + 600 },
  ])(
    "rejects invalid JWT before introspection even if the AS would report active %j",
    async (claims) => {
      const f = await introspectionFixture();
      const verifier = await initializeOAuth(f.config, f.fetcher);
      await expect(
        verifier.verifyAccessToken(await f.sign(claims, { typ: "JWT" })),
      ).rejects.toThrow();
      expect(
        f.fetcher.mock.calls.some(([url]) => String(url) === f.introspection.url),
      ).toBe(false);
    },
  );
  it.each([null, [], "invalid", { active: true }])(
    "rejects malformed introspection response %j",
    async (body) => {
      const f = await introspectionFixture();
      const underlying = f.fetcher.getMockImplementation()!;
      f.fetcher.mockImplementation(async (url, init) =>
        String(url) === f.introspection.url ? Response.json(body) : underlying(url, init),
      );
      const verifier = await initializeOAuth(f.config, f.fetcher);
      await expect(
        verifier.verifyAccessToken(await f.sign({}, { typ: "JWT" })),
      ).rejects.toThrow();
    },
  );
  it("bounds introspection errors, redirects, invalid JSON and oversized responses without retry", async () => {
    for (const response of [
      new Response("private upstream error", { status: 401 }),
      new Response("", {
        status: 302,
        headers: { location: "https://attacker.example" },
      }),
      new Response("invalid-json", { headers: { "content-type": "application/json" } }),
      new Response("x".repeat(65537), {
        headers: { "content-type": "application/json" },
      }),
    ]) {
      const f = await introspectionFixture();
      const underlying = f.fetcher.getMockImplementation()!;
      f.fetcher.mockImplementation(async (url, init) =>
        String(url) === f.introspection.url ? response : underlying(url, init),
      );
      const verifier = await initializeOAuth(f.config, f.fetcher);
      await expect(
        verifier.verifyAccessToken(await f.sign({}, { typ: "JWT" })),
      ).rejects.toThrow();
      expect(
        f.fetcher.mock.calls.filter(([url]) => String(url) === f.introspection.url),
      ).toHaveLength(1);
    }
  });
  it("fails closed on introspection outage despite a cached signing key", async () => {
    const f = await introspectionFixture();
    const verifier = await initializeOAuth(f.config, f.fetcher);
    const token = await f.sign({}, { typ: "JWT" });
    await verifier.verifyAccessToken(token);
    const underlying = f.fetcher.getMockImplementation()!;
    f.fetcher.mockImplementation(async (url, init) => {
      if (String(url) === f.introspection.url)
        throw new Error("synthetic network timeout");
      return underlying(url, init);
    });
    await expect(verifier.verifyAccessToken(token)).rejects.toThrow();
  });
  it("requires pinned introspection discovery and a complete explicit profile", async () => {
    const f = await introspectionFixture();
    for (const change of [
      { introspection_endpoint: undefined },
      { introspection_endpoint: "https://other.example/introspect" },
    ]) {
      await expect(
        initializeOAuth(f.config, async () => Response.json({ ...metadata, ...change })),
      ).rejects.toThrow("OAuth metadata validation failed");
    }
    await expect(
      initializeOAuth({ ...config, tokenProfile: "jwt-introspection" }, f.fetcher),
    ).rejects.toThrow();
    await expect(
      initializeOAuth({ ...config, introspection: f.introspection }, f.fetcher),
    ).rejects.toThrow();
  });
  it.each([
    { token_type: "DPoP" },
    { iss: "https://other.example" },
    { aud: "https://other.example/mcp" },
    { sub: "another-user" },
    { jti: "another-token" },
    { iat: 1 },
  ])("rejects contradictory optional introspection evidence %j", async (change) => {
    const f = await introspectionFixture(change);
    const verifier = await initializeOAuth(f.config, f.fetcher);
    await expect(
      verifier.verifyAccessToken(await f.sign({}, { typ: "JWT" })),
    ).rejects.toThrow();
  });
  it("requires additional authenticated introspection for an opted-in signed JWT", async () => {
    const f = await fixture();
    const token = await f.sign({}, { typ: "JWT" });
    const claims = decodeJwt(token);
    const introspection = {
      url: "https://idp.example/tenant/introspect",
      clientId: "resource-client",
      clientSecret: "resource-secret",
    };
    f.fetcher.mockImplementation(async (url) => {
      if (String(url) === config.metadataUrl)
        return Response.json({ ...metadata, introspection_endpoint: introspection.url });
      if (String(url) === config.jwksUri) return Response.json({ keys: [f.jwk] });
      if (String(url) === introspection.url)
        return Response.json({
          active: true,
          client_id: claims["client_id"],
          exp: claims.exp,
          scope: claims["scope"],
        });
      throw new Error("Unexpected network target");
    });
    const verifier = await initializeOAuth(
      { ...config, tokenProfile: "jwt-introspection", introspection },
      f.fetcher,
    );
    expect((await verifier.verifyAccessToken(token)).scopes).toEqual(["mcp:read"]);
    const call = f.fetcher.mock.calls.find(([url]) => String(url) === introspection.url);
    expect(call?.[1]?.method).toBe("POST");
    expect(call?.[1]?.redirect).toBe("error");
    expect(call?.[1]?.signal).toBeDefined();
    expect(new Headers(call?.[1]?.headers).get("authorization")).toBe(
      "Basic " + Buffer.from("resource-client:resource-secret").toString("base64"),
    );
    expect(new URLSearchParams(String(call?.[1]?.body)).get("token")).toBe(token);
    expect(new URLSearchParams(String(call?.[1]?.body)).get("token_type_hint")).toBe(
      "access_token",
    );
  });
  it.each([
    { iss: "https://other.example" },
    { aud: "https://other.example/mcp" },
    { aud: undefined },
    { exp: 1 },
    { exp: undefined },
    { nbf: Math.floor(Date.now() / 1000) + 600 },
    { nbf: "invalid" },
    { iat: undefined },
    { jti: undefined },
    { sub: undefined },
  ])("rejects invalid signature-verified token contract %j", async (claims) => {
    const f = await fixture();
    const verifier = await initializeOAuth(config, f.fetcher);
    await expect(verifier.verifyAccessToken(await f.sign(claims))).rejects.toThrow();
  });
  it.each([{ typ: "JWT" }, { typ: undefined }, { kid: "unknown-key" }])(
    "rejects ID tokens and unknown keys %j",
    async (header) => {
      const f = await fixture();
      const verifier = await initializeOAuth(config, f.fetcher);
      await expect(
        verifier.verifyAccessToken(await f.sign({}, header)),
      ).rejects.toThrow();
    },
  );
  it("rejects a wrong signature even with the trusted kid", async () => {
    const f = await fixture(),
      wrong = await fixture();
    const verifier = await initializeOAuth(config, f.fetcher);
    await expect(verifier.verifyAccessToken(await wrong.sign())).rejects.toThrow();
  });
  it.each(["", "opaque-access-token", "a.b.c", "x".repeat(16385)])(
    "rejects malformed tokens without fetching attacker-selected keys",
    async (token) => {
      const f = await fixture();
      const verifier = await initializeOAuth(config, f.fetcher);
      await expect(verifier.verifyAccessToken(token)).rejects.toThrow();
      expect(f.fetcher).toHaveBeenCalledTimes(1);
    },
  );
  it("ignores attacker jku/x5u and uses only pinned JWKS", async () => {
    const f = await fixture();
    const verifier = await initializeOAuth(config, f.fetcher);
    await verifier.verifyAccessToken(
      await f.sign(
        {},
        { jku: "http://169.254.169.254/keys", x5u: "https://attacker.example/cert" },
      ),
    );
    expect(f.fetcher.mock.calls.map(([url]) => String(url))).toEqual([
      config.metadataUrl,
      config.jwksUri,
    ]);
  });
  it("rejects symmetric algorithms before any key fetch", async () => {
    const f = await fixture();
    const verifier = await initializeOAuth(config, f.fetcher);
    const token = await new SignJWT({})
      .setProtectedHeader({ alg: "HS256", typ: "at+jwt" })
      .sign(new Uint8Array(32));
    await expect(verifier.verifyAccessToken(token)).rejects.toThrow();
    expect(f.fetcher).toHaveBeenCalledTimes(1);
  });
  it("handles key rotation after cooldown, cache expiry and JWKS outage without fail-open", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    const f = await fixture(),
      next = await fixture();
    const verifier = await initializeOAuth(config, f.fetcher);
    const old = await f.sign({ exp: Math.floor(Date.now() / 1000) + 900 });
    await verifier.verifyAccessToken(old);
    const rotated = await next.sign(
      { exp: Math.floor(Date.now() / 1000) + 900 },
      { kid: "key-2" },
    );
    f.fetcher.mockImplementation(async (url) =>
      String(url) === config.metadataUrl
        ? Response.json(metadata)
        : Response.json({ keys: [f.jwk, { ...next.jwk, kid: "key-2" }] }),
    );
    await expect(verifier.verifyAccessToken(rotated)).rejects.toThrow();
    vi.setSystemTime(Date.now() + 31_000);
    await verifier.verifyAccessToken(rotated);
    f.fetcher.mockRejectedValue(new Error("synthetic private network failure"));
    await verifier.verifyAccessToken(old);
    await expect(
      verifier.verifyAccessToken(await next.sign({}, { kid: "unknown" })),
    ).rejects.toThrow();
    vi.setSystemTime(Date.now() + 301_000);
    await expect(verifier.verifyAccessToken(old)).rejects.toThrow();
  });
  it.each(["metadata", "jwks"])(
    "bounds and refuses redirects/status/malformed JSON for %s",
    async (endpoint) => {
      for (const response of [
        new Response("", {
          status: 302,
          headers: { location: "https://attacker.example" },
        }),
        new Response("oops", { headers: { "content-type": "application/json" } }),
        Response.json({ keys: "not an array" }),
        new Response("x".repeat(65_537), {
          headers: { "content-type": "application/json" },
        }),
      ]) {
        const f = await fixture();
        const fetcher = vi.fn<typeof fetch>(async (url, init) => {
          expect(init?.redirect).toBe("error");
          expect(init?.signal).toBeDefined();
          return String(url) === config.metadataUrl && endpoint === "jwks"
            ? Response.json(metadata)
            : response;
        });
        if (endpoint === "metadata")
          await expect(initializeOAuth(config, fetcher)).rejects.toThrow();
        else {
          const verifier = await initializeOAuth(config, fetcher);
          await expect(verifier.verifyAccessToken(await f.sign())).rejects.toThrow();
        }
        expect(
          fetcher.mock.calls.every(([url]) =>
            [config.metadataUrl, config.jwksUri].includes(String(url)),
          ),
        ).toBe(true);
      }
    },
  );
  it.each([
    { issuer: "https://other.example" },
    { issuer: config.issuer + "/" },
    { jwks_uri: "https://other.example/jwks" },
    { code_challenge_methods_supported: ["plain"] },
    { authorization_endpoint: "http://idp.example/authorize" },
    { token_endpoint: "https://other.example/token" },
    { response_types_supported: ["token"] },
    { grant_types_supported: ["client_credentials"] },
    { scopes_supported: [] },
  ])("fails startup closed for inconsistent metadata %j", async (change) => {
    const fetcher = vi.fn<typeof fetch>(async () =>
      Response.json({ ...metadata, ...change }),
    );
    await expect(initializeOAuth(config, fetcher)).rejects.toThrow(
      "OAuth metadata validation failed",
    );
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it.each([null, [], "not metadata", { issuer: config.issuer }])(
    "rejects malformed metadata %j",
    async (body) => {
      await expect(
        initializeOAuth(config, async () => Response.json(body)),
      ).rejects.toThrow("OAuth metadata validation failed");
    },
  );
  it.each([
    { client_id: undefined },
    { client_id: "" },
    { client_id: 123 },
    { sub: "" },
    { jti: "" },
    { iat: Math.floor(Date.now() / 1000) + 600 },
    { scope: ["mcp:read"] },
    { scope: "mcp:read\tmcp:app:control" },
    { scope: undefined },
  ])("rejects malformed required verified claims %j", async (change) => {
    const f = await fixture();
    const verifier = await initializeOAuth(config, f.fetcher);
    await expect(verifier.verifyAccessToken(await f.sign(change))).rejects.toThrow();
  });
  it("accepts a signed resource-bound access token and derives only verified identity", async () => {
    const f = await fixture();
    const verifier = await initializeOAuth(config, f.fetcher);
    const verified = await verifier.verifyAccessToken(await f.sign());
    expect(verified.clientId).toBe("client-1");
    expect(verified.scopes).toEqual(["mcp:read"]);
    expect(verified.extra?.["kind"]).toBe("oauth");
    expect(verified.extra?.["principal"]).toMatch(/^[a-f0-9]{64}$/);
    expect(verified.resource?.href).toBe(config.resource);
    expect(f.fetcher.mock.calls.map(([url]) => String(url))).toEqual([
      config.metadataUrl,
      config.jwksUri,
    ]);
  });
});
