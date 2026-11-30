# ZimaOS MCP Server

[Türkçe README](README.tr.md)

> **AI development disclosure:** This project was authored using GPT-5.6 Sol, GPT-6 Sol,
> GPT-6.1 Sol, Qwen3.8-27B, Gemini 4 Neon, Opus 5.5, and GLM 5.3 Flash. Human oversight
> has consisted of direction, scope/security decisions, and release decisions; the codebase
> has not been independently reviewed line by line by a human.

A Model Context Protocol (MCP) server that lets MCP-capable assistants inspect and manage
ZimaOS Compose applications through a small, typed, permission-checked API surface.

```text
MCP client → authenticated MCP server → permission/safety layer
          → typed ZimaOS API abstraction → supported ZimaOS APIs
```

The server is the only component that holds ZimaOS credentials. It does not expose
arbitrary shell execution, the Docker socket, privileged container access, or direct
ZimaOS internal-file/database manipulation.

**Version: 0.6.0.** This source includes all 25 tools below (17 read-only, 8 mutating) with
optional external OAuth 2.1 Resource Server (dual mode), read-only network diagnostics,
per-app resource usage snapshots, complete MCP tool annotations, hardened HTTP boundary
handling and Hermes Agent setup guidance. Use the [GitHub Release records](https://github.com/lvgvs/zimaos-mcp-server/releases)
for published images and exact installation assets.

## Capabilities

- **Authenticate clients without a forced migration:** static `MCP_AUTH_TOKEN` remains the
  default, first-class method. Optional external OAuth 2.1 Resource Server support (dual
  mode, verified with Hermes Agent and OpenWebUI; ChatGPT unverified) adds per-token scopes
  that can restrict, never expand, deployment permissions.
- **Inspect installed applications:** list Compose apps and read normalized app details,
  containers/services, available health information and bounded recent app logs.
  Application reads also resolve localized names, report declared main-service relationships
  and distinguish failed container reads from successful empty results.
- **Discover and install from the App Store:** search trusted registered catalogs, inspect
  exact repository/app entries and install directly from supported registered entries.
- **Work with Compose:** install applications from caller-provided Compose, read existing
  application Compose, validate new Compose before installation and validate proposed
  existing-app Compose changes before applying them.
- **Manage installed applications:** start, stop and restart apps; edit existing application
  Compose under its safety, stale-state and risk controls; and uninstall apps with the
  existing configuration-retention request and documented retention limitations.
- **Read system and network diagnostics:** inspect ZimaOS system information, sampled
  CPU/memory and system-filesystem resources, supported OS-update notices and installer
  status, and reported ZimaOS network interfaces, per-interface IPv4/IPv6 settings and
  ZeroTier service status (read-only).
- **Restart the device:** request a ZimaOS restart through its supported API, under a
  separate default-off permission. This interrupts applications and connections.
- **Choose mutation permissions independently:** all mutation capabilities are behind
  separate default-off permissions; read-only capabilities remain available with those
  permissions disabled.

## ZimaOS installation

The intended installation flow is ZimaOS's normal Custom App UI:

1. Open the ZimaOS application interface.
2. Choose **Install a customized application**.
3. Choose **Docker Compose / YAML import**.
4. Download the Compose YAML attached to your chosen [GitHub Release](https://github.com/lvgvs/zimaos-mcp-server/releases)
   and paste its contents.
5. Replace every `CHANGE_ME_...` placeholder.
6. Review the default-off permission flags.
7. Install.

The Compose file uses `host.docker.internal:host-gateway` so the container can reach the
ZimaOS API without host networking, Docker socket access, privileged mode, or host mounts.

The source repository and GHCR package are public; no registry credentials are required.
Do not embed registry credentials in YAML or substitute host-shell control for the supported
installation flow. Release Compose assets pin the image digest for that release.
The repository's [`deploy/zimaos/docker-compose.yml`](deploy/zimaos/docker-compose.yml)
is a development template using `edge`; it is not a stable-release installation target.
For an exact deployment, use `ghcr.io/lvgvs/zimaos-mcp-server@sha256:<digest>` from your
chosen release record.

### Run locally with Docker

```bash
docker build -t zimaos-mcp-server:local .

docker run --rm \
  --env-file /path/to/your.env \
  -p 3900:3000 \
  zimaos-mcp-server:local
```

## Configuration

| Variable                            | Required  | Description                                                                                                       |
| ----------------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------- |
| `ZIMAOS_URL`                        | yes       | Base URL of the ZimaOS web/API, e.g. `http://host.docker.internal`.                                               |
| `ZIMAOS_USERNAME`                   | yes       | ZimaOS account used for supported app/system APIs.                                                                |
| `ZIMAOS_PASSWORD`                   | yes       | Password for that ZimaOS account.                                                                                 |
| `MCP_AUTH_TOKEN`                    | yes       | Bearer token for MCP clients; minimum 32 characters, no default.                                                  |
| `OAUTH_ISSUER`                      | dual mode | Exact trusted HTTPS authorization-server issuer; omit all OAuth variables for static-only mode.                   |
| `OAUTH_RESOURCE`                    | dual mode | Exact external HTTPS `/mcp` URL and token audience.                                                               |
| `OAUTH_METADATA_URL`                | dual mode | Pinned RFC 8414 or OIDC discovery URL on the issuer origin.                                                       |
| `OAUTH_JWKS_URI`                    | dual mode | Pinned signing-key URL on the issuer origin; must match metadata.                                                 |
| `OAUTH_TOKEN_PROFILE`               | no        | `rfc9068` by default; `jwt-introspection` explicitly enables signed JWT plus authenticated RFC 7662 verification. |
| `OAUTH_INTROSPECTION_URL`           | JWT mode  | Pinned same-issuer-origin HTTPS introspection endpoint; must match metadata.                                      |
| `OAUTH_INTROSPECTION_CLIENT_ID`     | JWT mode  | Confidential resource-server client ID for HTTP Basic introspection authentication.                               |
| `OAUTH_INTROSPECTION_CLIENT_SECRET` | JWT mode  | Private introspection client secret; never a ZimaOS or MCP client credential.                                     |
| `ALLOW_APP_CONTROL`                 | no        | Enable start/stop/restart; default `false`.                                                                       |
| `ALLOW_APP_INSTALL`                 | no        | Enable Compose and native App Store install; default `false`.                                                     |
| `ALLOW_APP_UNINSTALL`               | no        | Enable exact-id uninstall; default `false`.                                                                       |
| `ALLOW_APP_EDIT`                    | no        | Enable existing-app Compose edits; default `false`.                                                               |
| `ALLOW_SYSTEM_CONTROL`              | no        | Enable disruptive device restart; default `false`, independent of app permissions.                                |
| `PORT`                              | no        | Internal HTTP port; default `3000`.                                                                               |
| `LOG_LEVEL`                         | no        | `debug`, `info`, `warn`, or `error`; default `info`.                                                              |

See [`.env.example`](.env.example) for a complete example. Never commit real credentials
or tokens.

`ZIMAOS_URL` must be an HTTP(S) origin (scheme, host and optional port), not a URL with
credentials, a path prefix, query or fragment. A trailing slash is normalized away.
`PORT`, when supplied, must be a complete decimal integer from 1 to 65535; empty values,
numeric prefixes, fractions and exponent notation are rejected. Credential/token values
must replace shipped `CHANGE_ME` / `REPLACE_ME` placeholders; bearer tokens cannot contain
whitespace. Validation errors name the setting without reflecting its value.

## Connect an MCP client

The server exposes Streamable HTTP at:

```text
http://<zima-host>:3900/mcp
```

Configure your MCP client to send:

```http
Authorization: Bearer <MCP_AUTH_TOKEN>
```

### Hermes Agent

When connecting [Hermes Agent](https://hermes-agent.nousresearch.com/docs) over Streamable
HTTP, set `protocol: stateless` so Hermes negotiates modern MCP `2026-07-28` rather than
falling back to legacy `initialize` first. Without `protocol: stateless`, Hermes defaults
to `protocol: auto` (legacy-first), so risky Compose install/edit approvals
(`input_required` form elicitation) fail closed:

```yaml
mcp_servers:
  zimaos:
    url: "http://<zima-host>:3900/mcp"
    protocol: stateless
    headers:
      Authorization: "Bearer ${ZIMAOS_MCP_TOKEN}"
```

## Tool reference

OAuth requests additionally require `mcp:read`; mutations require their matching
[OAuth scope](docs/AUTHENTICATION.md#permission-intersection) **and** the flag below.
Static bearer requests retain the existing flag-based model without OAuth scopes.

| Tool                                     | Mutation? | Notes                                                                                                 |
| ---------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------- |
| `list_apps`                              | no        | Lists installed Compose apps with localized names and optional reported main service.                 |
| `get_app`                                | no        | Normalized details for one app, including the same reported metadata as the list.                     |
| `search_app_store`                       | no        | Bounded search of enabled registered v2 HTTP Compose catalogs.                                        |
| `get_app_store_details`                  | no        | Public metadata for one exact trusted repository/app pair.                                            |
| `get_app_health`                         | no        | Available app/container health and explicit container-read status.                                    |
| `get_app_logs`                           | no        | Bounded recent logs; default 100 lines, max 500.                                                      |
| `get_app_resource_usage`                 | no        | Bounded per-app container CPU/memory/network/block-I/O/PID snapshot; may omit stopped or custom apps. |
| `list_app_containers`                    | no        | App containers/services and ports with optional reported main-service flags.                          |
| `get_system_info`                        | no        | Small normalized ZimaOS system summary.                                                               |
| `get_system_resources`                   | no        | Available sampled CPU/memory/system-filesystem metrics; no network or health verdict.                 |
| `get_network_interfaces`                 | no        | Reported ZimaOS network interfaces/slots (max 128); reported config, not measured throughput.         |
| `get_network_interface_settings`         | no        | Reported IPv4/IPv6 config for one named interface; degrades to `unavailable` when unsupported.        |
| `get_zerotier_status`                    | no        | Reported ZeroTier service state (`online`/`offline`/`unknown`/`unavailable`); not reachability.       |
| `get_os_update_status`                   | no        | OS release versions, notice classification, installer state and beta subscription.                    |
| `restart_device`                         | yes       | Requires `ALLOW_SYSTEM_CONTROL=true`; one restart request, acknowledgment is not completion.          |
| `validate_app_compose`                   | no        | Local risk analysis + official ZimaOS dry run.                                                        |
| `get_app_compose`                        | no        | Reads interpolated Compose + SHA-256 fingerprint. Treat output as sensitive.                          |
| `validate_app_compose_change`            | no        | Validates a proposed change, including risk delta and stale-base checks.                              |
| `start_app` / `stop_app` / `restart_app` | yes       | Requires `ALLOW_APP_CONTROL=true`.                                                                    |
| `install_app_from_compose`               | yes       | Requires `ALLOW_APP_INSTALL=true`; risky changes require approval.                                    |
| `install_app_from_store`                 | yes       | Same install permission; registered catalog identities only, controlled one-shot install.             |
| `uninstall_app`                          | yes       | Requires `ALLOW_APP_UNINSTALL=true`; sends `delete_config_folder=false`.                              |
| `edit_app_compose`                       | yes       | Requires `ALLOW_APP_EDIT=true`; uses optimistic base-fingerprint checks.                              |

## Permissions and security

- **MCP authentication is mandatory.** Every MCP request must carry a valid bearer
  credential: the configured `MCP_AUTH_TOKEN`, or in dual mode a verified OAuth access token.
- **OAuth scopes cannot enable disabled deployment capabilities.** Static bearer stays
  first-class supported and does not require OAuth configuration or scopes. See
  [authentication setup and client compatibility](docs/AUTHENTICATION.md).
- **No default MCP secret ships with the project.** `MCP_AUTH_TOKEN` must be at least 32
  characters.
- **ZimaOS credentials are never returned to MCP clients.**
- **Mutation permissions are independent and disabled by default.**
- **Risky Compose operations fail closed.** Risk-increasing install/edit requests require
  the modern MCP approval flow before mutation.
- **At most one mutation request is sent for an accepted install/edit/uninstall attempt.**
  Ambiguous outcomes are not automatically retried.
- **No shell, SSH control plane, Docker socket, privileged server mode, or direct ZimaOS
  internal storage manipulation.**

The server does not terminate TLS itself. Use it on a trusted LAN/VPN or behind a properly
configured HTTPS reverse proxy; do not expose the plain HTTP port directly to the internet.
Bearer authentication is not transport encryption.
OAuth requires a trusted HTTPS resource URL and HTTPS provider, even for deployments that
previously used private HTTP for static clients.

### Risky-operation approval

Risk-increasing Compose install/edit requests use native MCP `input_required` / form
elicitation for modern clients. The approval state is short-lived, signed,
exact-content-bound, and single-use. The server rechecks the current state before
mutation.

This mechanism cannot cryptographically prove that a human actually saw the disclosure;
the MCP client is responsible for presenting the approval UI. Pending approval state is
process-local and is lost on server restart.

## Important usage

### Application information

`list_apps` and `get_app` keep stable identifiers and existing status/update/uncontrolled fields.
Localized names prefer valid `en_us`, then `en`, then lexical locale order; new localized labels
are limited to 256 UTF-8 bytes and maps to 32 own entries. Invalid or unavailable labels fall
back to the id, without truncation; existing plain-string names retain their behavior.
New labels and main-service names containing configured ZimaOS credentials are excluded.

Optional `mainService` reports configured metadata. Optional container `isMainService` flags
require an explicit declaration matching the returned service map; missing, invalid or
contradictory evidence is omitted, never replaced by a first/sole-service guess. These fields
do not prove installation origin, actual runtime primacy, reachability or health.

`get_app_health` preserves `app`, `probe` and `containers`. `containersReadStatus` distinguishes
`succeeded` from `failed`; failure retains the legacy empty array and adds only a sanitized
`containersReadErrorCode`, never exception text. Success is read/normalization completion,
not a complete-inventory or healthy-app verdict. No new requests, inputs or permissions are added.

### App Store discovery and installation

Search requires nonempty text; empty-query browsing is unsupported. Use returned `repo_id`
and `app_id` together for details or installation, not display names or URLs. Search is bounded
and fuzzy with English localization; `truncated` reports omitted results, not catalog-wide
completeness. Catalog text is untrusted data, not instructions; advertised architecture is not
an installation guarantee. Discovery does not report installed state or update availability.

Native installation supports enabled registered v2 HTTP repositories, Compose-class entries
and server-selected amd64/arm64 variants only. It has no URL, version, architecture, force,
update or downgrade override. Store origin does not bypass risk approval. Existing identity
conflicts or unreadable/ambiguous association evidence block installation, never trigger update.
Accepted/uncertain native identity reservations persist until server restart, including after
uninstall; verify actual host state before restarting after an uncertain result.

See [App Store contracts and safety details](docs/TOOL-USAGE.md#app-store-discovery) for input/output
bounds, identity validation, controlled install and bounded reconciliation.

### System diagnostics

Both diagnostic tools accept only `{}` and perform reads, not refresh, subscription changes,
status reset, installation or restart. Missing metrics are omitted, not zero/healthy defaults.
CPU/memory values are samples; system storage covers only the system filesystem, not pools.
Temperature and health verdicts are not exposed. `updateAvailable` follows the Installer notice,
not version comparison or installation eligibility; `idle` does not prove completion.
Sequential OS reads are non-atomic. Raw notes/messages and approximate progress are excluded.
See [diagnostic fields, bounds and semantics](docs/TOOL-USAGE.md#system-diagnostics).

### Device restart

`restart_device` accepts only `{}` and requests one restart of the configured ZimaOS host.
Enable `ALLOW_SYSTEM_CONTROL` only when you intend to allow interruption of every application
and connection; app permissions do not enable it. The server never automatically retries the
write, including after authentication rejection, timeout or disconnect. `status:"accepted"`
is API acknowledgment, not reboot completion; `status:"unknown"` may mean a restart already
occurred. `completion` is always `"unverified"` and `retrySafe` is always `false`. Verify the
host independently before considering another explicit call. There is no shutdown, arbitrary
system-state, shell or OS-installation operation.

### Readiness and startup

`/health` includes the canonical package-derived `version` alongside `status`, `service` and
`ready`, including degraded responses. It is unauthenticated and intended for container readiness/health checks; it is not
an MCP endpoint. It actively checks the supported, authenticated ZimaOS device-info API.
For an already-running server, HTTP 200 means ready; HTTP 503 means degraded readiness,
including upstream unreachability or authentication failure. Concurrent
probes share bounded upstream work. Docker checks the configured internal `PORT` and treats
degradation as unhealthy; this is not a guarantee that every application API works.

During initial startup, invalid ZimaOS credentials or an unreachable `ZIMAOS_URL` fail fast
before the MCP/health HTTP listener opens. Connection refused, rather than `/health` 503,
is therefore expected for those startup failures. Check the non-secret `zimaos_login_failed`
log code and correct the configuration; repeated bad-password restart attempts can trigger
ZimaOS-side rate limiting.

## Compatibility and limitations

The endpoint supports modern MCP `2026-07-28` and stateless legacy clients. Legacy clients
can use read tools and permitted non-risky operations, but risky install/edit requests fail
closed. Risky approval requires a modern client with form elicitation and the native
`input_required` / `requestState` multi-round-trip flow; there is no legacy approval shim
or text-confirmation bypass.

**Inspector Web UI:** open the Inspector page from `http://localhost` / loopback on the
browser's own machine, or from trusted HTTPS. Plain HTTP on a LAN IP is not a browser
secure context. Inspector 2.9.0 requires `crypto.randomUUID()` for request tracking; when
that API is unavailable, modern discovery can fail before any request reaches this server
and report "the server did not offer pinned protocol version". This requirement concerns
the Inspector page origin, not the remote MCP endpoint. Check `window.isSecureContext`
and `typeof crypto.randomUUID` in the browser console; do not disable browser security.
For modern Inspector connections, select `--protocol-era modern` explicitly.

- `accepted` means ZimaOS accepted an asynchronous request; it does **not** prove the
  operation completed.
- `update_app` is intentionally not implemented because supported App Store
  update/version-transition semantics have not been verified.
- There is no verified general rollback guarantee for existing-app Compose edits.
- ZimaOS exposes no atomic compare-and-swap for Compose edits; an external actor can still
  race with this server between the last read and apply.
- Risky approval/locking state is process-local; this is not a multi-replica coordination
  design.
- `uninstall_app` explicitly requests `delete_config_folder=false`, but exact upstream
  storage-retention semantics are not independently verified.
- App logs may contain secrets generated by the app itself; treat log output accordingly.

## Image references and release policy

- `sha-<full-commit>` retains the first CI-published artifact; reruns reuse it, not rebuild it.
- `edge` is the current CI-verified development artifact, not a stable release.
- Approved `v<version>` image tags promote that commit's existing digest without rebuilding.
  Stable versions also advance `stable` / `latest`; prereleases advance only `prerelease`.
- For exact deployments/UAT, use `image@sha256:<digest>`: registry administrators can still
  change tags, so policy-guarded tags are not a registry-enforced immutability guarantee.
- Builds pin the Node 22 base digest and publish revision/source labels, minimum provenance
  and an SBOM. Rebuilding the same source is **not** promised to reproduce identical bytes.

See [maintainer release records](docs/RELEASE.md) for the publication contract and historical verification.

## Development

Use Node.js 22 LTS (22.13.0 or newer) or a supported newer LTS runtime.

```bash
npm ci --no-audit --no-fund
npm run format:check
npm run lint
npm run typecheck
npx tsc -p tsconfig.test.json --noEmit
npm test
npm run build
```

Automated tests use mocks/fakes and local HTTP test servers. Live ZimaOS integration
testing is separate and never depends on committed credentials.

## Documentation

- [Releases](https://github.com/lvgvs/zimaos-mcp-server/releases) and [v0.6.0 notes](docs/RELEASE-NOTES-v0.6.0.md).
- [Authentication and optional OAuth 2.1 setup](docs/AUTHENTICATION.md).
- [Tool usage and safety semantics](docs/TOOL-USAGE.md).
- [Contributing](CONTRIBUTING.md) — setup, checks and pull request guidance for contributors.
- [Security policy](SECURITY.md) — vulnerability reporting and maintenance policy.
- [Changelog](CHANGELOG.md) — user-facing release history.

### Engineering references

These records describe development history and maintainer/agent processes, not additional
installation requirements or user capabilities.

- [`PROJECT.md`](PROJECT.md) — living product specification and prioritized roadmap.
- [`STATUS.md`](STATUS.md) — current live repository/release snapshot (historical logs live in `docs/archive/`).
- [`DECISIONS.md`](DECISIONS.md) — architectural and product-boundary decisions.
- [`docs/RESEARCH.md`](docs/RESEARCH.md) — topic-indexed API/protocol research (`docs/research/`).
- [`AGENTS.md`](AGENTS.md) — repository operating rules for implementation agents.

## License

Apache-2.0. See [`LICENSE`](LICENSE). Third-party dependencies retain their own licenses.
