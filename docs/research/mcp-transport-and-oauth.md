# MCP Transport, Client Interop & External OAuth Research

Verified MCP protocol, Hermes Agent client behavior, and external OAuth 2.1 Resource Server
findings (covering `src/http/server.ts`, `src/mcp/tools.ts`, and preserved local branch
`feat/dual-auth-local`).

For raw Oct 2026 logs, see
[`docs/archive/RESEARCH-history-2026-10.md`](../archive/RESEARCH-history-2026-10.md).

## MCP Transport & Modern Approval (`2026-07-28`)

- **SDK:** Split official MCP TypeScript SDK v2 (`@modelcontextprotocol/server`,
  `@modelcontextprotocol/node`, `@modelcontextprotocol/client` in tests).
  - **Security debt tracked for Track 1 (`v0.4.2`):** `@modelcontextprotocol/server@2.1.0`
    has 3 CVEs (`CVE-2026-111768` HIGH memory exhaustion, `CVE-2026-111770` HIGH shared
    transport mix-up, `CVE-2026-111771` MEDIUM bearer audience); `zod@4.6.5` has
    `CVE-2023-54404` HIGH; `@modelcontextprotocol/node@2.1.0` pulls vulnerable `hono@4.13.9`
    and `@hono/node-server@1.19.17`. Upstream released `@modelcontextprotocol/server@2.4.0`
    and `@modelcontextprotocol/node@2.1.2` on 2026-10-23.
- **Protocol modes:** `createMcpHandler` + `toNodeHandler` serve `POST /mcp` per-request
  (fresh `McpServer` per request) supporting both modern `2026-07-28` (`server/discover`)
  and `legacy: "stateless"` (`initialize`).
- **Risky approval (`input_required`):** Uses native modern `2026-07-28` form elicitation
  with HMAC-signed `requestState` (300s TTL) + process-local single-use `ChallengeLedger`.
  Legacy clients attempting risky Compose installs/edits fail closed (`legacyShim: false`).

## Hermes Agent Client Interop (Verified 2026-11-30)

Verified directly against `NousResearch/hermes-agent` `main` (`775a797e`, 2026-11-30,
`tools/mcp/config.py`, `tools/mcp/transport.py`, and `mcp-config-reference.md`):

1. **Static Bearer headers remain first-class (no deprecation):**
   - `url` + `headers: { Authorization: "Bearer ${ZIMAOS_MCP_TOKEN}" }` is actively
     maintained and hardened (fail-closed unresolved `${VAR}` detection, hidden whitespace
     warnings, custom CA `ssl_verify`, and mTLS `client_cert`/`client_key`).
   - Official MCP spec `2026-07-28` (and `draft`) defines HTTP OAuth authorization as
     **OPTIONAL**; static Bearer over HTTPS/Tailscale/LAN remains standard for self-hosted
     servers.
2. **Protocol negotiation caveat (`protocol: stateless` required for risky approvals):**
   - Hermes defaults to `protocol: auto`, which tries legacy `initialize` **first** to save a
     round-trip on legacy servers.
   - Because `zimaos-mcp-server` accepts stateless legacy `initialize`, Hermes connects in
     legacy mode by default, causing risky Compose install/edit approvals (`input_required`)
     to fail closed unless the Hermes config sets `protocol: stateless` (or `2026-07-28`).
   - **Action (Track 1):** Document `protocol: stateless` in Hermes setup examples.
3. **Tool annotations (`readOnlyHint`):**
   - Under Hermes `trust: untrusted`, any tool missing `annotations.readOnlyHint: true` is
     treated as write-capable (prompting for user approval on every call) and is excluded
     from automatic retry after transport session expiry.
   - As of `v0.4.1`, only 9 of 21 tools carry `annotations` (5 read-only tools —
     `get_system_info`, `get_app_logs`, `get_app_compose`, `validate_app_compose`,
     `validate_app_compose_change` — lack `readOnlyHint: true`).
   - **Action (Track 1):** Add explicit, accurate `annotations` to all 21 tools.

## External OAuth 2.1 Resource Server Research (Track 2 — Option B)

Preserved on local unpushed branch `feat/dual-auth-local` (`4b1bad1` core implementation;
`2b827ea` temporary Authentik pause/relay helpers — do not port `2b827ea` scraps to `main`).

### Architecture & Security Findings

- **Model:** Optional additive external OAuth 2.1 Resource Server (no built-in AS, no client
  secret handling, no login UI). Static bearer token remains the default and first-class
  authentication mode; deployments choose static, OAuth, or dual mode via configuration.
- **Token verification (`src/auth/oauth.ts`, `jose@6.2.12`):**
  - Default profile: RFC 9068 `at+jwt` with local JWKS signature verification, exact issuer,
    RFC 8707 `resource` / `aud` binding, `exp`/`nbf`, principal (`sub`), and scope checks.
  - Opt-in compatibility profile (`jwt-introspection`): for providers that do not emit
    `at+jwt` headers; retains all local JWT signature/issuer/audience/time/scope checks plus
    per-request authenticated token introspection (fail-closed; rejects ID tokens and refresh
    tokens; re-checks expiry after network call).
- **Permission intersection (`src/auth/scopes.ts`):**
  - Every mutating tool requires **both** the server's `ALLOW_*` deployment flag AND the
    matching OAuth scope (`mcp:read` + operation scope). OAuth scopes can never override a
    disabled `ALLOW_*` flag.
  - Authenticated insufficient-scope requests return standard HTTP 403
    `WWW-Authenticate: Bearer error="insufficient_scope", scope="...", resource_metadata="..."`
    per MCP `2026-07-28` and RFC 6750 §3.1.
  - Approval `requestState` binds to the verified OAuth principal (`sub`) so approvals cannot
    be replayed across principals.
- **Additional HTTP hardening found during OAuth security review (port in Track 1!):**
  - **F1 (unauthenticated DoS crash):** `main:src/http/server.ts:121` calls `new URL(...)`
    without `try/catch` inside an async handler invoked with `void`; a malformed request
    target crashes Node before authentication. Fixed in `4b1bad1` (`try/catch` → HTTP 400).
  - **Duplicate `Authorization` header rejection:** Reject malformed/duplicate auth headers
    fail-closed.

### Client Interop Evidence (`feat/dual-auth-local` `4b1bad1`, Oct 2026)

| Client            | Live UAT result on `4b1bad1`                                                               | Status under Option B         |
| ----------------- | ------------------------------------------------------------------------------------------ | ----------------------------- |
| **Hermes Agent**  | Static bearer + native OAuth (discovery, PKCE, token exchange, 21 tools, reads) **PASSED** | Supported & verified          |
| **OpenWebUI**     | Native OAuth + stored session + automatic token refresh **PASSED**                         | Supported & verified          |
| **ChatGPT/Codex** | Core read passed on generic AS (`test3`); stalled on self-hosted Authentik redirect URI    | **Out of scope / unverified** |

- **2026-11-30 product decision (Option B):** ChatGPT/Authentik certification is dropped.
  Ship `4b1bad1` in Track 2 (`v0.5.0`) as optional generic OAuth 2.1 RS verified with Hermes
  and OpenWebUI, without temporary Pinggy/Authentik UAT scripts. For self-hosted OAuth
  deployments, prefer `at+jwt` + RFC 8707 capable providers (e.g., Keycloak or managed
  Auth0) over Authentik when avoiding per-request introspection overhead.
