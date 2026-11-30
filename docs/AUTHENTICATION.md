# Authentication and authorization

[English](AUTHENTICATION.md) · [Türkçe](AUTHENTICATION.tr.md)

Static bearer authentication (`MCP_AUTH_TOKEN`) remains the default, first-class
authentication method; there is no mandatory migration. Optional external OAuth 2.1
Resource Server support (dual mode) is verified with **Hermes Agent** and **OpenWebUI**;
**ChatGPT** custom MCP OAuth is currently **unverified** and outside release certification.

## Static bearer

Set a strong, unique `MCP_AUTH_TOKEN` of at least 32 characters, without whitespace or a shipped
placeholder. Clients send `Authorization: Bearer <configured token>` on every MCP request.
Keep the token in the client's secret storage, not prompts, URLs or source control. A holder
has this deployment's read access and every operation enabled by its `ALLOW_*` flags; it is a
server-level credential, not an individual user identity. Rotate it if disclosed. TLS or an
appropriately secured private network is still necessary; a bearer token is not encryption.

Existing v0.4.1-style deployments continue to start without any OAuth settings. Keep the same
static token and default-off permissions when upgrading. Do not add empty OAuth environment
variables: omit all `OAUTH_*` settings when OAuth is disabled. Static bearer is neither removed nor deprecated.

## OAuth operator model

This project is an OAuth **resource server**, not an authorization server or identity provider.
Use a maintained external OAuth/OIDC provider, managed or self-hosted. Ordinary OIDC sign-in
support alone is insufficient. The provider and each OAuth client handle user login, consent,
Authorization Code + PKCE S256, exact redirect allowlists, registration and refresh. The MCP
server does not expose login/token/authorize tools, issue tokens or maintain another user store.

Your provider must:

- publish RFC 8414 authorization-server metadata or OIDC discovery with the exact trusted issuer;
- advertise `code` responses, `authorization_code` grants, `S256` PKCE and the configured scopes;
- restrict access tokens to this MCP endpoint's exact audience, using native RFC 8707 resource
  binding or a securely configured fixed single-resource audience and authorization policy;
- issue **signed JWT access tokens**, not ID tokens or opaque tokens, with RS256 or ES256
  signatures, `iss`, `sub`, `aud`, `exp`, `iat`, `jti` and `client_id`. The default RFC 9068
  profile requires `typ: at+jwt`; ordinary `typ: JWT` requires the additional opt-in profile below;
- publish a JWKS and use space-delimited OAuth `scope` claims;
- provide pre-registered clients, CIMD and/or DCR as needed by your selected clients;
- protect refresh tokens through rotation or sender constraint as applicable, permit grant
  revocation and issue short-lived access tokens.

For example, Auth0 documents an [RFC 9068 access-token profile](https://auth0.com/docs/secure/tokens/access-tokens/access-token-profiles)
and [MCP provider setup](https://auth0.com/ai/docs/mcp/get-started/overview). Select that access-token
profile and configure this resource and scopes; an ordinary default JWT does not meet the
default profile's contract, and ID tokens are never accepted. Provider-specific real interoperability remains a separate check,
not guaranteed merely by naming a provider. A self-hosted provider must meet the same contract;
there is no bundled AS or requirement to use a hosted service.

## Server configuration

Keep `MCP_AUTH_TOKEN` set. Add **all four** OAuth values to enable dual mode:

```dotenv
OAUTH_ISSUER=https://idp.example/tenant
OAUTH_RESOURCE=https://mcp.example/mcp
OAUTH_METADATA_URL=https://idp.example/tenant/.well-known/openid-configuration
OAUTH_JWKS_URI=https://idp.example/tenant/jwks
```

These are illustrative URLs, not a working provider configuration. `OAUTH_METADATA_URL` may
instead name the provider's RFC 8414 discovery document. Copy the exact issuer and JWKS URI
from your trusted provider configuration; values are not silently repaired. Metadata must name
the same issuer/JWKS and HTTPS authorization/token endpoints. Metadata, JWKS and authorization/
token endpoints must share the issuer's origin; cross-origin CDN endpoints are not supported.
URLs cannot contain credentials, whitespace, query strings or fragments. The resource must be
the exact externally reachable HTTPS `/mcp` URL, without a proxy path prefix or trailing slash.
Configure the AS audience to match it exactly, including scheme, port and path.

At startup, partial/invalid configuration, unreachable or inconsistent metadata stops the
server, including the static listener. Metadata is fetched only from the administrator-pinned
URL; request Host/forwarded headers and JWT `jku`/`x5u` cannot choose trusted URLs. Explicitly
configured private homelab providers are allowed: the operator controls that network trust.
Redirects are refused. Metadata/JWKS responses are bounded to 64 KiB and five-second network
I/O. The server never forwards OAuth credentials to ZimaOS.

Terminate public HTTPS at a reverse proxy. Forward only `/mcp` and the two public metadata
paths to this service, preserve Authorization and WWW-Authenticate, restrict direct access to
the internal HTTP listener, and do not expose unrelated services. Use trusted certificates for
both resource and provider; never disable TLS validation. OAuth requires HTTPS even when your
static-only deployment previously used a private LAN HTTP endpoint.

To enable OAuth alongside your base Compose template, add the four variables using
[the optional override](../deploy/zimaos/docker-compose.oauth.yml) with an image that includes
OAuth support (`v0.5.0`+ or a current `edge`/local build). The override does not create or
configure your provider or TLS.

## Optional JWT plus introspection profile

For a provider that emits signed access tokens with `typ: JWT` rather than RFC 9068 `at+jwt`,
explicitly select **JWT plus authenticated RFC 7662 introspection**. This is not a permissive
JWT fallback: local signature, issuer, exact resource audience, required claims, time and scope
checks remain mandatory, and a live provider check is required on **every** authenticated OAuth
request. Static bearer and the default RFC 9068 profile are unchanged.

Add these settings to the four trust settings above:

```dotenv
OAUTH_TOKEN_PROFILE=jwt-introspection
OAUTH_INTROSPECTION_URL=https://idp.example/tenant/introspect
OAUTH_INTROSPECTION_CLIENT_ID=resource-server-client
OAUTH_INTROSPECTION_CLIENT_SECRET=REPLACE_ME_private_introspection_credential
```

Use your provider's actual values; replace the placeholder secret. Configure a dedicated
confidential resource-server identity, authorized only to inspect the relevant access tokens.
This is separate from a user's ChatGPT/Hermes client registration and is not sent to ZimaOS or
MCP clients. Protect it in server-side secret storage. Introspection uses HTTP Basic with
form-encoded credentials and a POST body, never a token-bearing URL. Its pinned HTTPS URL must
share the issuer origin and match discovery's `introspection_endpoint`.

The introspection response must contain literal `active: true`, the same `client_id`, `exp`
and scope set as the verified JWT. Additional issuer/subject/audience/time/token-type evidence,
when supplied, must be consistent; only Bearer token type is accepted when present. Non-access
JWTs must not meet this combined verification contract. The `access_token` introspection hint
is not token-type proof: configure mutually exclusive token claims/formats and verify that
actual ID and refresh tokens are rejected. A provider issuing JWT refresh tokens that satisfy
the same access-token contract is not supported by this profile.
Opaque tokens remain unsupported. A missing response, inactive token, inconsistent evidence,
timeout, redirect or malformed response fails authentication; there is no cached acceptance or
offline fallback. Responses have the same five-second/64-KiB limits as discovery/JWKS.

This profile adds provider latency and availability dependence. Access-token revocation is
enforced when reflected by introspection. Keep refresh credentials private and token lifetimes
short. To use the default profile, omit all three introspection settings and omit
`OAUTH_TOKEN_PROFILE` or set it to `rfc9068`. Orphan/partial settings fail startup. For Compose,
explicitly add the four settings to the service environment; the default OAuth override passes
only the four base trust values and does not inject empty introspection settings.

## Permission intersection

Every OAuth request needs `mcp:read`, including discovery and validation tools. Mutation scopes
are independent exact values; there are no wildcards or implied administrator scopes.

| OAuth scope          | Deployment gate             | Operations                                       |
| -------------------- | --------------------------- | ------------------------------------------------ |
| `mcp:read`           | Authentication only         | All reads, discovery and non-mutating validation |
| `mcp:app:control`    | `ALLOW_APP_CONTROL=true`    | start_app, stop_app, restart_app                 |
| `mcp:app:edit`       | `ALLOW_APP_EDIT=true`       | edit_app_compose                                 |
| `mcp:app:install`    | `ALLOW_APP_INSTALL=true`    | install_app_from_compose, install_app_from_store |
| `mcp:app:uninstall`  | `ALLOW_APP_UNINSTALL=true`  | uninstall_app                                    |
| `mcp:system:control` | `ALLOW_SYSTEM_CONTROL=true` | restart_device                                   |

OAuth effective permission is **granted scope AND enabled deployment gate AND existing safety
checks**. A scope cannot turn on a disabled capability. An enabled flag does not authorize a
scopeless OAuth token. Static bearer requests use the existing deployment flags and safety
checks, **without OAuth scope requirements**. All 21 tools remain discoverable; visibility is
not permission to invoke a mutation. Risky Compose approval remains independently required.

The server uses verified issuer/subject/client identity only to bind approval continuations;
no user profile is returned through tools. A refreshed token for the same identity can continue
an approval if it still has the required scopes. A different user/client or static credential
cannot reuse that OAuth approval. Restart still discards pending approval state.

## Discovery and failures

Dual mode publishes RFC 9728 metadata at both:

- `/.well-known/oauth-protected-resource/mcp` (the challenge's canonical location);
- `/.well-known/oauth-protected-resource` (root discovery compatibility).

Metadata identifies the fixed HTTPS resource and authorization server, bearer header support
and the minimal `mcp:read` scope. It does not mirror or impersonate the external AS's discovery.
Mutation scopes are obtained explicitly or through operation-specific step-up challenges, not
requested wholesale during initial discovery. `offline_access` is an AS/client refresh choice,
not a resource requirement.

Missing/invalid credentials produce 401 and an OAuth metadata challenge in dual mode. An
otherwise valid token with insufficient scopes gets 403 `insufficient_scope`; operation scope
challenges include both `mcp:read` and the mutation scope. Malformed bearer syntax is rejected
with the existing 401 contract; malformed OAuth protocol requests at the AS are its responsibility.
Deployment-gate denials remain normalized MCP tool errors, not OAuth scope upgrades. Never retry
an uncertain ZimaOS mutation automatically while handling a login or scope problem.

The server first checks exact static-token equality in constant time, including a JWT-shaped
configured static token. Only non-matching credentials enter independent OAuth verification;
there is no insecure fallback or JWT-shape authentication. OAuth requires exact issuer/audience,
allowed signature algorithm, trusted key, access-token type and valid time/claim/scope structure.
Tokens with future `nbf`/`iat`, expired `exp`, wrong signatures/resources/issuers or unknown keys
are rejected. Keep clocks synchronized. Token and identity claims are not logged.

JWKS is cached for up to five minutes, with a 30-second unknown-key refetch cooldown to bound
attacker-induced traffic. Stage key rotation with overlap. In the default profile, cached keys
may validate still-valid tokens during a provider outage within that interval; a missing/expired cache or unknown key
never becomes acceptance. The default offline profile cannot provide immediate per-token revocation.
Revoke AS grants/refresh tokens, keep access-token lifetimes short and restrict the endpoint if
an urgent compromise demands immediate containment. Bearer replay after theft remains a risk.

## Client setup

### Hermes static bearer

Store the static token in Hermes's profile secret environment, then configure a URL connection
with `headers.Authorization` referencing that variable, for example `Bearer ${ZIMA_MCP_TOKEN}`.
Do not put the token value in chat or literal public YAML. The existing static connection needs
no `auth: oauth`, OAuth client registration, provider or scope configuration.

### Hermes OAuth

On a current Hermes release, configure a separate URL connection with `auth: oauth`; omit the
static Authorization header. Hermes discovers the AS, uses CIMD/DCR when supported, and handles
PKCE, token exchange and refresh. For a pre-registered client configure `oauth.client_id`, the
secret reference if required, exact callback host/port/URI and `oauth.scope` with `mcp:read` plus
only necessary mutation scopes. Run `hermes mcp login <name>` and complete the browser consent.
On a remote host, use the supported Desktop callback relay, a loopback port forward or the
current documented remote callback workflow. Reuse that client's exact registered redirect URI.
See [Hermes MCP documentation](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp).

### OpenWebUI OAuth

In a current OpenWebUI administrator UI, add a native MCP/Streamable HTTP tool-server connection,
not an OpenAPI bridge. Select native OAuth 2.1 dynamic registration or the pre-registered OAuth
client mode. Configure the resource URL and `mcp:read` plus necessary mutation scopes through its
OAuth scope setting. The provider must permit the exact callback based on the external WebUI URL:
`/oauth/clients/{client_id}/callback`; use the actual URI shown/generated by your installation.
Users connect/authorize that server and complete provider login/consent. Keep WebUI session and
OAuth token storage private. Do not assume automatic mutation scope step-up or CIMD support in
a particular version; pre-authorize required scopes if needed, without enabling unused flags.

### ChatGPT OAuth (unverified)

> **Status:** Unverified / not certified. Generic OAuth 2.1 RS endpoints follow the MCP
> specification, but ChatGPT custom MCP OAuth linking is not certified by this project.

Open [ChatGPT Plugins](https://chatgpt.com/plugins), select the plus button and **Add custom MCP
server**, then enter a name and the publicly reachable HTTPS MCP URL under Connection. Account
and workspace policies determine whether this option is available. Choose OAuth, with CIMD/DCR
or pre-registered client details as supported by the provider
and current connection UI. Copy **the exact redirect URI shown on the management page** into
the provider allowlist. With correctly advertised RFC 9207 issuer identification, current OpenAI
hosts use a stable callback; otherwise they use a callback-ID-specific URI. Do not guess one.
The provider must return the correct issuer in authorization responses when advertised, support
S256 and bind the resource parameter at both authorization and token requests.

Complete user linking/consent, list tools and invoke a harmless read such as `get_system_info`.
Then verify denied mutation scope behavior without dispatching a real mutation. A successful
Inspector or synthetic HTTP test is **not** evidence that ChatGPT's connection works. See
[OpenAI authentication documentation](https://developers.openai.com/plugins/build/auth).

## Troubleshooting

| Symptom                                                       | Check                                                                                                                                                                                        |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Existing static deployment stops after adding OAuth variables | Omit all four for static-only mode; empty/partial values deliberately fail startup.                                                                                                          |
| OAuth metadata validation fails                               | Exact issuer/JWKS agreement, trusted certificates, HTTPS same-origin endpoints, S256/code/read-scope metadata and network reachability.                                                      |
| Token rejected with 401                                       | Use the configured access-token profile, never an ID token; check signature, issuer, audience, time and, for JWT mode, authenticated introspection. Never paste tokens into support reports. |
| Token gets 403 insufficient_scope                             | Grant mcp:read plus the exact operation scope, then reauthorize; changing ALLOW_* alone cannot grant token scopes.                                                                           |
| Mutation remains disabled despite granted scope               | The matching ALLOW_* deployment gate must also be true. Do not enable it merely to dismiss an expected denial.                                                                               |
| Provider reports invalid client or redirect                   | Use that client's supported registration mode and exact registered callback. For ChatGPT, confirm issuer-identification support before selecting the callback.                               |
| Native client cannot refresh                                  | Check the provider's refresh policy and offline_access requirements, retained client registration and private client token storage. The resource server does not refresh tokens.             |
| ChatGPT cannot add or connect the server                      | Check account/workspace policy, public HTTPS discovery and the supported Streamable HTTP endpoint. A successful Inspector test alone does not prove ChatGPT interoperability.                |

## Upgrade checklist

1. Preserve your static token, ZimaOS configuration and current default-off mutation policy.
2. Upgrade to an exact artifact containing the desired source; no auth migration is required.
3. Reconnect the existing static client and verify discovery/read/default-off denials first.
4. If adding OAuth, separately configure a compliant provider, exact resource and client callbacks.
5. Add the four trust variables together; confirm startup, metadata and token/scope denials.
6. Test each real native client before relying on it. Keep the static connection available as a
   supported independent path, not as a fallback for a rejected OAuth credential.
