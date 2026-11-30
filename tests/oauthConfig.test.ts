import { describe, expect, it } from "vitest";
import { loadConfig } from "../src/config.js";

const base = {
  ZIMAOS_URL: "http://zimaos.test",
  ZIMAOS_USERNAME: "test-user",
  ZIMAOS_PASSWORD: "test-password",
  MCP_AUTH_TOKEN: "test-static-credential-01234567890123456789",
};
const oauth = {
  OAUTH_ISSUER: "https://idp.example/tenant",
  OAUTH_RESOURCE: "https://mcp.example/mcp",
  OAUTH_METADATA_URL: "https://idp.example/tenant/.well-known/openid-configuration",
  OAUTH_JWKS_URI: "https://idp.example/tenant/jwks",
};
const introspected = {
  OAUTH_TOKEN_PROFILE: "jwt-introspection",
  OAUTH_INTROSPECTION_URL: "https://idp.example/tenant/introspect",
  OAUTH_INTROSPECTION_CLIENT_ID: "resource-client",
  OAUTH_INTROSPECTION_CLIENT_SECRET: "synthetic-introspection-secret",
};

describe("OAuth startup configuration", () => {
  it.each(Object.keys(introspected))(
    "rejects incomplete introspection configuration missing %s",
    (name) => {
      const env: NodeJS.ProcessEnv = { ...base, ...oauth, ...introspected };
      delete env[name];
      expect(() => loadConfig(env)).toThrow(/OAUTH_/);
    },
  );
  it.each([
    ["OAUTH_TOKEN_PROFILE", ""],
    ["OAUTH_TOKEN_PROFILE", "jwt"],
    ["OAUTH_TOKEN_PROFILE", "rfc9068"],
    ["OAUTH_INTROSPECTION_URL", "http://idp.example/introspect"],
    ["OAUTH_INTROSPECTION_URL", "https://other.example/introspect"],
    ["OAUTH_INTROSPECTION_URL", "https://idp.example/introspect?secret=x"],
    ["OAUTH_INTROSPECTION_URL", "https://user:password@idp.example/introspect"],
    ["OAUTH_INTROSPECTION_CLIENT_ID", ""],
    ["OAUTH_INTROSPECTION_CLIENT_ID", "client\r\nheader"],
    ["OAUTH_INTROSPECTION_CLIENT_SECRET", ""],
    ["OAUTH_INTROSPECTION_CLIENT_SECRET", "contains space"],
    ["OAUTH_INTROSPECTION_CLIENT_SECRET", "change_me_test"],
    ["OAUTH_INTROSPECTION_CLIENT_SECRET", "x".repeat(2049)],
  ])("rejects invalid introspection %s without reflection", (name, value) => {
    const env = { ...base, ...oauth, ...introspected, [name]: value };
    expect(() => loadConfig(env)).toThrow(/OAUTH_/);
    try {
      loadConfig(env);
    } catch (error) {
      if (value.length > 10) expect(String(error)).not.toContain(value);
    }
  });
  it.each(Object.keys(introspected))(
    "does not silently ignore orphan %s in static-only mode",
    (name) => {
      expect(() =>
        loadConfig({ ...base, [name]: introspected[name as keyof typeof introspected] }),
      ).toThrow(/OAUTH_/);
    },
  );
  it("loads explicitly opted-in JWT plus authenticated introspection", () => {
    expect(
      loadConfig({
        ...base,
        ...oauth,
        OAUTH_TOKEN_PROFILE: "jwt-introspection",
        OAUTH_INTROSPECTION_URL: "https://idp.example/tenant/introspect",
        OAUTH_INTROSPECTION_CLIENT_ID: "resource-client",
        OAUTH_INTROSPECTION_CLIENT_SECRET: "synthetic-introspection-secret",
      }).oauth,
    ).toEqual({
      issuer: oauth.OAUTH_ISSUER,
      resource: oauth.OAUTH_RESOURCE,
      metadataUrl: oauth.OAUTH_METADATA_URL,
      jwksUri: oauth.OAUTH_JWKS_URI,
      tokenProfile: "jwt-introspection",
      introspection: {
        url: "https://idp.example/tenant/introspect",
        clientId: "resource-client",
        clientSecret: "synthetic-introspection-secret",
      },
    });
  });
  it.each(Object.keys(oauth))("rejects partial configuration missing %s", (name) => {
    const env: NodeJS.ProcessEnv = { ...base, ...oauth };
    delete env[name];
    expect(() => loadConfig(env)).toThrow(/OAUTH_/);
  });
  it.each([
    ["OAUTH_ISSUER", "http://idp.example"],
    ["OAUTH_RESOURCE", "http://mcp.example/mcp"],
    ["OAUTH_RESOURCE", "https://mcp.example/other"],
    ["OAUTH_RESOURCE", "https://mcp.example/mcp?secret=x"],
    ["OAUTH_JWKS_URI", "https://other.example/jwks"],
    ["OAUTH_METADATA_URL", "https://other.example/metadata"],
    ["OAUTH_ISSUER", "https://user:password@idp.example"],
    ["OAUTH_ISSUER", "https://idp.example/#fragment"],
    ["OAUTH_ISSUER", " https://idp.example"],
    ["OAUTH_ISSUER", "https://idp.example/../tenant"],
    ["OAUTH_ISSUER", "https://idp.example\\tenant"],
    ["OAUTH_JWKS_URI", ""],
  ])("rejects unsafe %s without reflecting values", (name, value) => {
    expect(() => loadConfig({ ...base, ...oauth, [name]: value })).toThrow(/OAUTH_/);
    try {
      loadConfig({ ...base, ...oauth, [name]: value });
    } catch (error) {
      expect(String(error)).not.toContain(value || "password@");
    }
  });
  it("preserves provider-free static-only startup", () => {
    expect(loadConfig(base).mcpAuthToken).toBe(base.MCP_AUTH_TOKEN);
    expect(loadConfig(base).oauth).toBeUndefined();
  });
  it("loads an explicit complete dual-mode trust configuration", () => {
    expect(loadConfig({ ...base, ...oauth }).oauth).toEqual({
      issuer: oauth.OAUTH_ISSUER,
      resource: oauth.OAUTH_RESOURCE,
      metadataUrl: oauth.OAUTH_METADATA_URL,
      jwksUri: oauth.OAUTH_JWKS_URI,
    });
  });
});
