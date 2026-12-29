# Changelog

All notable user-facing changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and release versions follow [Semantic Versioning](https://semver.org/) unless the project explicitly documents otherwise.

## [Unreleased]

## [0.6.1] - 2026-12-29

### Security

- Update transitive Hono to 4.13.28, resolving the AWS Lambda adapter Host-header
  advisory. This server does not deploy the affected AWS Lambda adapter.

### Changed

- Update MCP server/client to 2.6.0 and Node transport to 2.1.3.
- Refresh the pinned Node 22 Alpine build/runtime image digest.
- Keep all 25 tools and independent default-off mutation permissions unchanged.

## [0.6.0] - 2026-11-30

### Added

- Read-only network diagnostics (`get_network_interfaces`, `get_network_interface_settings`,
  `get_zerotier_status`) backed by supported ZimaOS APIs (`/v2/zimaos/network/interfaces`,
  `/v2/zimaos/network/settings`, `/v2/zimaos/zt/info`), with strict interface-name validation,
  credential screening, explicit reported-state caveats, and graceful `status: "unavailable"`
  degradation on unsupported virtual/remote interfaces or unavailable ZeroTier service.
- Read-only per-app container resource usage (`get_app_resource_usage`) backed by
  `/v1/container/usage`, reporting bounded per-app CPU percentage (computed only from valid
  previous-sample deltas), memory usage/working-set/limit/usedPercent, optional network rx/tx
  bytes, block I/O read/write bytes, and PIDs, with credential screening and per-entry
  malformed degradation (`skippedEntries`).

### Changed

- Public MCP surface expands from 21 to **25 tools** (`17` read-only, `8` mutating) with
  complete MCP tool annotations and zero changes to default-off mutation gates.
- Updated `README.md` and `README.tr.md` with EN/TR parity and updated API research records.

### Known limitations

- Reported network diagnostics and ZeroTier status reflect ZimaOS configuration/service
  state, not proven kernel routing, measured throughput, or external reachability.
- `get_app_resource_usage` reflects `/v1/container/usage` and may omit stopped or custom
  apps not tracked by ZimaOS usage reporting.
- `update_app` remains deferred pending an observed authentic `updateAvailable === true`
  transition on ZimaOS v1.8.0+.

## [0.5.0] - 2026-11-30

### Added

- Optional external OAuth 2.1 Resource Server (dual mode): keep static `MCP_AUTH_TOKEN`
  first-class while optionally accepting JWT access tokens verified via external HTTPS JWKS
  (`OAUTH_ISSUER`, `OAUTH_RESOURCE_URL`, `OAUTH_JWKS_URI`, `OAUTH_AUDIENCE`,
  `OAUTH_CLOCK_SKEW_SECONDS`) with Protected Resource Metadata at
  `GET /.well-known/oauth-protected-resource/mcp`.
- Per-token OAuth scope intersection (`mcp:read`, `mcp:apps:control`, `mcp:apps:edit`,
  `mcp:apps:install`, `mcp:apps:uninstall`, `mcp:system:control`) that can only restrict,
  never expand, the deployment's `ALLOW_*` permission flags.
- Principal-bound risky Compose approval state (`requestState`) so OAuth approval
  continuations are bound to the authenticated subject/principal.
- Bilingual OAuth 2.1 setup and security guide (`docs/AUTHENTICATION.md` and
  `docs/AUTHENTICATION.tr.md`), optional `deploy/zimaos/docker-compose.oauth.yml` override,
  and `.env.example` dual-mode variables.

### Security

- Static-only mode remains the default when all `OAUTH_*` variables are omitted; in
  static-only mode `GET /.well-known/oauth-protected-resource/mcp` returns HTTP `404` and
  no OAuth verification or discovery surface is exposed.
- Partial `OAUTH_*` configuration, non-HTTPS issuer/resource URLs, or invalid JWKS settings
  fail closed at startup.

## [0.4.2] - 2026-11-30

### Security

- Reject malformed HTTP request targets with HTTP 400 (`{"error":"invalid_request"}`)
  without reflecting input or terminating the Node.js process before authentication.
- Reject duplicate `Authorization` headers fail-closed with HTTP 401 before invoking MCP.
- Upgrade production and transitive dependencies (`@modelcontextprotocol/server`,
  `@modelcontextprotocol/node`, `zod`, `hono`, `@hono/node-server`) and refresh the pinned
  `node:22-alpine` base image digest, resolving all 12 open Dependabot security alerts
  (`npm audit --omit=dev`: 0 vulnerabilities).

### Changed

- Add explicit MCP tool annotations (`readOnlyHint`, `destructiveHint`, `idempotentHint`,
  `openWorldHint`) across all 21 tools (`13` read-only, `8` mutating).
- Document Hermes Agent `protocol: stateless` configuration in both `README.md` and
  `README.tr.md` for modern `2026-07-28` risky Compose approval negotiation.
- Clean up stale development Compose template comment and add Dependabot major-version
  ignore rules to stay on Node 22 LTS and TypeScript 5.x.

## [0.4.1] - 2026-10-13

### Fixed

- Deterministic bounded localized application names in existing list/detail reads,
  preserving legacy plain-string names and identifier fallback.
- Explicit container-read success/failure status in application health, preserving the
  legacy empty-on-failure array and returning sanitized codes rather than exception text.

### Changed

- Optional reported main-service relationships on app/container reads; no inferred first/sole
  service and no runtime-primacy, origin or health guarantee.
- Credential exclusion for newly surfaced metadata, including percent-escaped UTF-8, and
  explicit read-only annotations. The surface remains 21 tools with unchanged permissions,
  request paths and write capabilities. Resource/version/origin/launch/recovery leads remain deferred.

## [0.4.0] - 2026-10-11

### Added

- Authenticated `restart_device`, independently gated by default-off `ALLOW_SYSTEM_CONTROL`;
  one fixed supported API write, no automatic retry and no reboot-completion claim.
- Authenticated read-only `get_system_resources` for available sampled CPU, memory and system
  filesystem counters, with bounded numeric projection and no network/temperature/health verdict.
- Authenticated read-only `get_os_update_status` for supported Installer release versions,
  notice classification, installer state and beta subscription; no refresh or update action.

### Changed

- Complete 21-tool public inventory and clearer bilingual capability, permission and usage
  documentation.

### Fixed

- `/health` includes the canonical package-derived runtime version in both ready and degraded
  responses, preserving readiness and HTTP 200/503 semantics.

### Known limitations

- OS availability is upstream notice evidence, not version comparison or guaranteed install
  eligibility. Sequential reads are not atomic; idle is not completion. Positive update/failure
  states are mocked, not live transition UAT. OS installation, network diagnostics and Files
  are not implemented. Restart acknowledgment is not completion; unknown outcomes are unsafe
  to automatically retry.
- App updates remain on hold; system logs remain deferred and generic notifications remain
  unavailable pending authoritative supported evidence.

## [0.3.0] - 2026-10-11

### Added

- Read-only `search_app_store` for bounded fuzzy search of enabled registered v2 HTTP Compose
  catalogs, with deterministic identity ordering and explicit truncation.
- Read-only `get_app_store_details` for bounded allowlisted metadata from an exact `repo_id` /
  `app_id` pair, compatible with the existing native installer selection contract.

### Security

- Fail-closed repository/filter/pagination validation and credential screening, including
  UTF-8 percent-encoded credentials, without exposing Compose, configuration or source URLs.
- Discovery requires MCP authentication but no mutation permission and sends no app mutations.

### Known limitations

- Search requires a nonempty query and examines at most 300 upstream matches in fixed English
  localization; it is not exhaustive catalog browsing.
- Discovery does not report installed state, update availability or installation compatibility.
- `update_app` remains unavailable / Phase 5 ON HOLD / Outcome B DEFER. Phase 8 system diagnostics,
  OS management, network diagnostics, system logs/notifications and Files are not included.

## [0.2.0] - 2026-10-10

### Added

- Native `install_app_from_store` for exact registered repository/catalog identities and verified
  architecture-selected Compose, sharing default-off `ALLOW_APP_INSTALL`, exact-final-content
  modern approval and one-shot controlled installation with bounded acceptance readback.
- Fail-closed installed native-association checks and process-local catalog-identity reservations;
  internal identity-only Compose projection without exposing unrelated interpolated credentials.

### Fixed

- Bounded whole-body timeout and redirect rejection for existing-app Compose/association reads.

## [0.1.0] - 2026-10-09

### Added

- Authenticated Streamable HTTP MCP server for supported ZimaOS APIs.
- Read-only app, container, log, health, Compose, and basic system inspection tools.
- Independently gated app start/stop/restart controls.
- Compose validation and independently gated app installation.
- Modern single-use approval flow for risk-increasing Compose installation.
- Independently gated exact-id app uninstall.
- Existing-app Compose read, validation, optimistic-concurrency editing, and risk-delta approval flow.
- Docker image and ZimaOS Custom App Compose deployment.
- English and Turkish public README documentation.
- CI-gated first-artifact commit images, digest-only version promotion, development `edge`,
  and policy-managed stable/prerelease aliases with provenance and SBOM.

### Fixed

- Strict decimal `PORT` validation and origin-only, secret-safe `ZIMAOS_URL` validation.
- Active ZimaOS readiness: HTTP 503 for degradation, bounded shared probes and configured-port
  Docker health checks rather than cached-session-only readiness.
- Normalized startup/listener, response-body and upstream errors without free-form secret reflection.

### Security

- Regex-free, linear bearer Authorization parsing replaces ambiguous backtracking while
  preserving case-insensitive scheme handling, existing syntax and timing-safe token comparison.
- Mutation permissions default to disabled.
- No SSH control plane, arbitrary shell execution, Docker socket, privileged server mode, or direct ZimaOS internal-file/database mutation.
- Ambiguous mutation outcomes are not automatically retried.
- Risky modern approval state is signed, short-lived, exact-content-bound, and single-use.
- Shipped credential/token placeholders and whitespace-bearing MCP tokens are rejected.
- Supported ESLint 10 and patched test dependencies; runtime and full dependency audits passed
  at the release-hardening checkpoint (not a permanent vulnerability-free guarantee).

### Verification checkpoint

- Phase 4 manager-run external runtime UAT completed on the source tree now reachable as
  `c66254b218afd9436e5931e66518ece88ff58c5e` and the unchanged tested digest in `docs/RELEASE.md`:
  fresh Custom App install/clean reinstall, modern discovery/read/control/install/uninstall,
  benign edit, risky modern approval/MRTR continuation and repair, authentication/network
  failure modes, candidate upgrade, and app/VM restart persistence passed.
- Initial ZimaOS login failures occur before HTTP listening (connection refused); HTTP 503
  readiness applies to an already-running server. Inspector Web requires a secure page origin
  (browser-local loopback or trusted HTTPS), not a server-side protocol workaround.
- Runtime acceptance and release publication identify separate evidence; a docs-only
  follow-up image is not claimed to have undergone repeated external runtime UAT.

### Known limitations

- `update_app` is intentionally not implemented because supported App Store update/version-transition semantics remain unverified.
- Existing-app edit rollback is not guaranteed.
- ZimaOS does not expose an atomic compare-and-swap for Compose edits, so external writers can race with this server.
- Risky approval state and locks are process-local.
- Exact uninstall storage-retention semantics are not independently verified.
