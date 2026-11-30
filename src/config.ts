/**
 * Startup configuration.
 *
 * All values come from environment variables so the service works naturally in
 * Docker Compose. No environment-specific ZimaOS address is hardcoded anywhere.
 */

export interface OAuthConfig {
  issuer: string;
  resource: string;
  metadataUrl: string;
  jwksUri: string;
  tokenProfile?: "rfc9068" | "jwt-introspection";
  introspection?: { url: string; clientId: string; clientSecret: string };
}

export interface AppConfig {
  /** Optional complete OAuth trust configuration; static auth remains available. */
  oauth?: OAuthConfig;
  /** Base URL of the ZimaOS instance, e.g. http://192.0.2.28 (no trailing slash). */
  zimaosUrl: string;
  /** ZimaOS account used by the service to authenticate against supported APIs. */
  zimaosUsername: string;
  /** Password for the ZimaOS account above. Never logged, never returned via MCP. */
  zimaosPassword: string;
  /** Bearer token required on every MCP request. No default is shipped. */
  mcpAuthToken: string;
  /** When false (default) all application control tools are denied. */
  allowAppControl: boolean;
  /**
   * When false (default) all application install operations are denied.
   * Independent of ALLOW_APP_CONTROL. loadConfig always sets it explicitly;
   * the optionality only lets test fixtures omit it, in which case the safe
   * default-off value applies.
   */
  allowAppInstall?: boolean;
  /**
   * When false (default) all application uninstall operations are denied.
   * Independent of ALLOW_APP_CONTROL and ALLOW_APP_INSTALL: enabling either
   * does not enable this one. loadConfig always sets it explicitly; the
   * optionality only lets test fixtures omit it, in which case the safe
   * default-off value applies.
   */
  allowAppUninstall?: boolean;
  /** Independent, default-off permission for existing-app Compose edits. */
  allowAppEdit?: boolean;
  /** Independent, default-off device restart permission. */
  allowSystemControl?: boolean;
  /** TCP port the HTTP server listens on. */
  port: number;
  /** debug | info | warn | error */
  logLevel: LogLevel;
}

export type LogLevel = "debug" | "info" | "warn" | "error";

const LOG_LEVELS: readonly LogLevel[] = ["debug", "info", "warn", "error"];

function rejectPlaceholder(value: string, name: string): void {
  if (/^(?:change[_ -]?me|replace[_ -]?me)(?:[_ -]|$)/i.test(value.trim())) {
    throw new ConfigError(`${name} must replace the shipped placeholder.`);
  }
}

/** Minimum acceptable length for the MCP bearer token. */
export const MIN_MCP_TOKEN_LENGTH = 32;

export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConfigError";
  }
}

function parseBool(value: string | undefined, name: string): boolean {
  if (value === undefined || value === "") return false;
  const normalized = value.trim().toLowerCase();
  if (normalized === "true" || normalized === "1" || normalized === "yes") return true;
  if (normalized === "false" || normalized === "0" || normalized === "no") return false;
  throw new ConfigError(
    `Invalid boolean value for ${name}: expected true/false/1/0/yes/no.`,
  );
}

function parsePort(value: string | undefined): number {
  if (value === undefined) return 3000;
  if (!/^\d+$/.test(value.trim())) {
    throw new ConfigError("Invalid PORT: expected an integer between 1 and 65535.");
  }
  const parsed = Number(value.trim());
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new ConfigError(`Invalid PORT: expected an integer between 1 and 65535.`);
  }
  return parsed;
}

function parseLogLevel(value: string | undefined): LogLevel {
  if (value === undefined || value.trim() === "") return "info";
  const normalized = value.trim().toLowerCase();
  if ((LOG_LEVELS as readonly string[]).includes(normalized)) {
    return normalized as LogLevel;
  }
  throw new ConfigError(`Invalid LOG_LEVEL: expected one of ${LOG_LEVELS.join(", ")}.`);
}

function parseZimaosUrl(value: string | undefined): string {
  if (value === undefined || value.trim() === "") {
    throw new ConfigError(
      "ZIMAOS_URL is required. Set it to the base URL of your ZimaOS instance.",
    );
  }
  let url: URL;
  const trimmed = value.trim();
  const invalid =
    "Invalid ZIMAOS_URL: expected an http(s) origin without credentials, path, query or fragment.";
  if (!/^https?:\/\//i.test(trimmed) || /[\\\s?#]/u.test(trimmed)) {
    throw new ConfigError(invalid);
  }
  try {
    url = new URL(trimmed);
  } catch {
    throw new ConfigError(invalid);
  }
  if (url.username || url.password || url.pathname !== "/") {
    throw new ConfigError(invalid);
  }
  return url.origin;
}

/** Validate exact trust URLs without silently repairing an issuer identifier. */
function oauthUrl(value: string | undefined, name: string): string {
  const invalid = `Invalid ${name}: expected an exact HTTPS URL without credentials, query or fragment.`;
  if (!value || value.length > 2048 || /[\\\s?#]/u.test(value)) {
    throw new ConfigError(invalid);
  }
  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      (url.href !== value && url.origin !== value)
    )
      throw new Error();
    return value;
  } catch {
    throw new ConfigError(invalid);
  }
}

function parseOAuth(env: NodeJS.ProcessEnv): OAuthConfig | undefined {
  const names = [
    "OAUTH_ISSUER",
    "OAUTH_RESOURCE",
    "OAUTH_METADATA_URL",
    "OAUTH_JWKS_URI",
    "OAUTH_TOKEN_PROFILE",
    "OAUTH_INTROSPECTION_URL",
    "OAUTH_INTROSPECTION_CLIENT_ID",
    "OAUTH_INTROSPECTION_CLIENT_SECRET",
  ];
  if (!names.some((name) => env[name] !== undefined)) return undefined;
  const issuer = oauthUrl(env["OAUTH_ISSUER"], "OAUTH_ISSUER");
  const resource = oauthUrl(env["OAUTH_RESOURCE"], "OAUTH_RESOURCE");
  const metadataUrl = oauthUrl(env["OAUTH_METADATA_URL"], "OAUTH_METADATA_URL");
  const jwksUri = oauthUrl(env["OAUTH_JWKS_URI"], "OAUTH_JWKS_URI");
  if (new URL(resource).pathname !== "/mcp") {
    throw new ConfigError("OAUTH_RESOURCE must identify the public HTTPS /mcp endpoint.");
  }
  if (
    [metadataUrl, jwksUri].some((url) => new URL(url).origin !== new URL(issuer).origin)
  ) {
    throw new ConfigError(
      "OAUTH_METADATA_URL and OAUTH_JWKS_URI must share OAUTH_ISSUER's origin.",
    );
  }
  const tokenProfile = env["OAUTH_TOKEN_PROFILE"];
  if (
    tokenProfile !== undefined &&
    !["rfc9068", "jwt-introspection"].includes(tokenProfile)
  ) {
    throw new ConfigError("OAUTH_TOKEN_PROFILE must be rfc9068 or jwt-introspection.");
  }
  let introspection: OAuthConfig["introspection"];
  if (tokenProfile === "jwt-introspection") {
    const url = oauthUrl(env["OAUTH_INTROSPECTION_URL"], "OAUTH_INTROSPECTION_URL");
    if (new URL(url).origin !== new URL(issuer).origin) {
      throw new ConfigError("OAUTH_INTROSPECTION_URL must share OAUTH_ISSUER's origin.");
    }
    const clientId = env["OAUTH_INTROSPECTION_CLIENT_ID"];
    const clientSecret = env["OAUTH_INTROSPECTION_CLIENT_SECRET"];
    for (const [name, value] of [
      ["OAUTH_INTROSPECTION_CLIENT_ID", clientId],
      ["OAUTH_INTROSPECTION_CLIENT_SECRET", clientSecret],
    ]) {
      if (
        !value ||
        value.length > 2048 ||
        Array.from(value).some((c) => c.charCodeAt(0) <= 32 || c.charCodeAt(0) === 127)
      ) {
        throw new ConfigError(
          `${name} must be a nonempty bounded credential without whitespace.`,
        );
      }
      rejectPlaceholder(value, name!);
    }
    introspection = { url, clientId: clientId!, clientSecret: clientSecret! };
  } else if (names.slice(5).some((name) => env[name] !== undefined)) {
    throw new ConfigError(
      "OAUTH_INTROSPECTION_* requires OAUTH_TOKEN_PROFILE=jwt-introspection.",
    );
  }
  return {
    issuer,
    resource,
    metadataUrl,
    jwksUri,
    ...(tokenProfile && { tokenProfile: tokenProfile as OAuthConfig["tokenProfile"] }),
    ...(introspection && { introspection }),
  };
}

/**
 * Load and validate configuration from an environment map (defaults to process.env).
 *
 * Errors are descriptive but never include secret values: only variable names,
 * expected formats. No supplied configuration value is safe to reflect.
 */
export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const zimaosUrl = parseZimaosUrl(env["ZIMAOS_URL"]);

  const username = env["ZIMAOS_USERNAME"];
  if (username === undefined || username.trim() === "") {
    throw new ConfigError("ZIMAOS_USERNAME is required.");
  }

  const password = env["ZIMAOS_PASSWORD"];
  if (password === undefined || password === "") {
    throw new ConfigError(
      "ZIMAOS_PASSWORD is required. It must be a non-empty value; the value itself is never logged.",
    );
  }

  const mcpAuthToken = env["MCP_AUTH_TOKEN"];
  if (mcpAuthToken === undefined || mcpAuthToken.trim() === "") {
    throw new ConfigError(
      "MCP_AUTH_TOKEN is required. Generate a strong random token, e.g.: openssl rand -hex 32",
    );
  }
  if (mcpAuthToken.length < MIN_MCP_TOKEN_LENGTH) {
    throw new ConfigError(
      `MCP_AUTH_TOKEN must be at least ${MIN_MCP_TOKEN_LENGTH} characters long.`,
    );
  }

  rejectPlaceholder(username, "ZIMAOS_USERNAME");
  rejectPlaceholder(password, "ZIMAOS_PASSWORD");
  rejectPlaceholder(mcpAuthToken, "MCP_AUTH_TOKEN");
  if (/\s/u.test(mcpAuthToken)) {
    throw new ConfigError("MCP_AUTH_TOKEN must not contain whitespace.");
  }

  const oauth = parseOAuth(env);
  return {
    ...(oauth && { oauth }),
    zimaosUrl,
    zimaosUsername: username.trim(),
    zimaosPassword: password,
    mcpAuthToken,
    allowAppControl: parseBool(env["ALLOW_APP_CONTROL"], "ALLOW_APP_CONTROL"),
    allowAppInstall: parseBool(env["ALLOW_APP_INSTALL"], "ALLOW_APP_INSTALL"),
    allowAppUninstall: parseBool(env["ALLOW_APP_UNINSTALL"], "ALLOW_APP_UNINSTALL"),
    allowAppEdit: parseBool(env["ALLOW_APP_EDIT"], "ALLOW_APP_EDIT"),
    allowSystemControl: parseBool(env["ALLOW_SYSTEM_CONTROL"], "ALLOW_SYSTEM_CONTROL"),
    port: parsePort(env["PORT"]),
    logLevel: parseLogLevel(env["LOG_LEVEL"]),
  };
}
