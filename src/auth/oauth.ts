/** OAuth resource-server verification. This module never issues or refreshes tokens. */
import { createRemoteJWKSet, customFetch, jwtVerify } from "jose";
import type { AuthInfo } from "@modelcontextprotocol/server";
import { ConfigError, type OAuthConfig } from "../config.js";
import { sha256Hex } from "../approval/intent.js";
import { z } from "zod";

export const READ_SCOPE = "mcp:read";
export interface OAuthVerifier {
  verifyAccessToken(token: string): Promise<AuthInfo>;
}

/** Only explicit operator-pinned endpoints; never follow discovery or token-controlled URLs. */
async function boundedJson(
  url: string,
  fetcher: typeof fetch,
  post?: { authorization: string; body: string },
): Promise<unknown> {
  const response = await fetcher(url, {
    method: post ? "POST" : "GET",
    redirect: "error",
    signal: AbortSignal.timeout(5_000),
    headers: {
      accept: "application/json, application/jwk-set+json",
      ...(post && {
        authorization: post.authorization,
        "content-type": "application/x-www-form-urlencoded",
      }),
    },
    ...(post && { body: post.body }),
  });
  if (
    response.status !== 200 ||
    !response.headers.get("content-type")?.includes("json") ||
    !response.body
  ) {
    await response.body?.cancel();
    throw new Error("OAuth document unavailable");
  }
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    for (;;) {
      const result = await reader.read();
      if (result.done) break;
      bytes += result.value.byteLength;
      if (bytes > 65_536) throw new Error("OAuth document too large");
      chunks.push(result.value);
    }
    return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown;
  } finally {
    await reader.cancel().catch(() => undefined);
    reader.releaseLock();
  }
}

export async function initializeOAuth(
  config: OAuthConfig,
  fetcher: typeof fetch = fetch,
): Promise<OAuthVerifier> {
  const introspection =
    config.tokenProfile === "jwt-introspection" ? config.introspection : undefined;
  try {
    if ((config.tokenProfile === "jwt-introspection") !== Boolean(config.introspection)) {
      throw new Error("Inconsistent OAuth token profile");
    }
    const endpoint = z
      .string()
      .url()
      .refine((value) => {
        const url = new URL(value);
        return (
          url.protocol === "https:" &&
          url.origin === new URL(config.issuer).origin &&
          !url.username &&
          !url.password &&
          !url.hash &&
          !url.search &&
          url.href === value
        );
      });
    z.object({
      issuer: z.literal(config.issuer),
      jwks_uri: z.literal(config.jwksUri),
      authorization_endpoint: endpoint,
      token_endpoint: endpoint,
      code_challenge_methods_supported: z
        .array(z.string())
        .refine((v) => v.includes("S256")),
      response_types_supported: z.array(z.string()).refine((v) => v.includes("code")),
      grant_types_supported: z
        .array(z.string())
        .refine((v) => v.includes("authorization_code")),
      scopes_supported: z.array(z.string()).refine((v) => v.includes(READ_SCOPE)),
      ...(introspection && {
        introspection_endpoint: endpoint.refine((url) => url === introspection.url),
      }),
    }).parse(await boundedJson(config.metadataUrl, fetcher));
  } catch {
    throw new ConfigError(
      "OAuth metadata validation failed; check the pinned provider configuration.",
    );
  }
  const keys = createRemoteJWKSet(new URL(config.jwksUri), {
    cacheMaxAge: 300_000,
    cooldownDuration: 30_000,
    timeoutDuration: 5_000,
    [customFetch]: async (url) => {
      if (String(url) !== config.jwksUri) throw new Error("Untrusted OAuth key location");
      return Response.json(await boundedJson(config.jwksUri, fetcher));
    },
  });
  return {
    async verifyAccessToken(token) {
      if (token.length > 16_384) throw new Error("Invalid access token");
      const { payload } = await jwtVerify(token, keys, {
        issuer: config.issuer,
        audience: config.resource,
        algorithms: ["RS256", "ES256"],
        typ: introspection ? "JWT" : "at+jwt",
        requiredClaims: ["iss", "sub", "aud", "exp", "iat", "jti", "client_id"],
      });
      const identity = z
        .string()
        .min(1)
        .max(2048)
        .refine(
          (s) =>
            !Array.from(s).some((c) => c.charCodeAt(0) <= 32 || c.charCodeAt(0) === 127),
        );
      const clientId = identity.parse(payload["client_id"]);
      identity.parse(payload.sub);
      identity.parse(payload.jti);
      if (
        !Number.isSafeInteger(payload.iat) ||
        !Number.isSafeInteger(payload.exp) ||
        payload.iat! > Math.floor(Date.now() / 1000) ||
        payload.exp! <= payload.iat!
      ) {
        throw new Error("Invalid access token time");
      }
      const scope = z
        .string()
        .max(8192)
        .regex(/^[\x21\x23-\x5b\x5d-\x7e]+(?: [\x21\x23-\x5b\x5d-\x7e]+)*$/)
        .parse(payload["scope"]);
      if (introspection) {
        // RFC 6749 section 2.3.1: form-encode each credential before HTTP Basic.
        const encode = (value: string) =>
          new URLSearchParams({ v: value }).toString().slice(2);
        const authorization =
          "Basic " +
          Buffer.from(
            `${encode(introspection.clientId)}:${encode(introspection.clientSecret)}`,
          ).toString("base64");
        const result = z
          .object({
            active: z.literal(true),
            client_id: z.literal(clientId),
            exp: z.literal(payload.exp!),
            scope: z.string().max(8192),
            token_type: z
              .string()
              .refine((value) => value.toLowerCase() === "bearer")
              .optional(),
            iss: z.literal(config.issuer).optional(),
            sub: z.literal(payload.sub!).optional(),
            jti: z.literal(payload.jti!).optional(),
            iat: z.literal(payload.iat!).optional(),
            aud: z
              .union([
                z.literal(config.resource),
                z.array(z.string()).refine((values) => values.includes(config.resource)),
              ])
              .optional(),
          })
          .parse(
            await boundedJson(introspection.url, fetcher, {
              authorization,
              body: new URLSearchParams({
                token,
                token_type_hint: "access_token",
              }).toString(),
            }),
          );
        const granted = new Set(scope.split(" "));
        const activeScopes = new Set(result.scope.split(" "));
        if (
          granted.size !== activeScopes.size ||
          [...granted].some((s) => !activeScopes.has(s))
        ) {
          throw new Error("Inconsistent access token scope");
        }
        if (payload.exp! <= Math.floor(Date.now() / 1000)) {
          throw new Error("Access token expired during introspection");
        }
      }
      return {
        token,
        clientId,
        scopes: [...new Set(scope.split(" "))],
        expiresAt: payload.exp!,
        resource: new URL(config.resource),
        resourceMetadataUrl: new URL(
          "/.well-known/oauth-protected-resource/mcp",
          config.resource,
        ).href,
        extra: {
          kind: "oauth",
          principal: sha256Hex(
            JSON.stringify(["oauth", payload.iss, payload.sub, clientId]),
          ),
        },
      };
    },
  };
}
