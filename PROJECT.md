# ZimaOS MCP Server — Product Specification & Roadmap

## Product Goal & Core Architecture

`zimaos-mcp-server` is a clean-room, Apache-2.0 Model Context Protocol (MCP) server that
exposes supported ZimaOS application and system APIs to networked MCP clients over
authenticated Streamable HTTP (`POST /mcp`, plus unauthenticated active readiness probe
`GET /health`).

```text
MCP client
  → authenticated MCP server (Streamable HTTP, MCP 2026-07-28 + stateless legacy)
  → permission / safety layer (independent default-off ALLOW_* gates + single-use approval)
  → typed ZimaOS API abstraction (origin-only HTTP/S, bounded payloads, credential screening)
  → supported ZimaOS APIs (/v1/users, /v1/sys, /v1/container, /v2/zimaos, /v2/app_management, /v2/installer)
```

Core invariants:

- **Non-root, least-privileged container:** Node 22 LTS Alpine, no Docker socket, no
  privileged mode, no SSH/shell control plane, no direct host filesystem or DB access.
- **Authentication required on `/mcp`:** Static `MCP_AUTH_TOKEN` (>= 32 chars, no default)
  is first-class and default; optional external OAuth 2.1 Resource Server (dual mode,
  `v0.5.0+`) adds per-token scope intersection that can only restrict deployment permissions.
- **Explicit risk separation:** Every mutating category has its own default-off boolean flag
  (`ALLOW_APP_CONTROL`, `ALLOW_APP_INSTALL`, `ALLOW_APP_EDIT`, `ALLOW_APP_UNINSTALL`,
  `ALLOW_SYSTEM_CONTROL`). Risky Compose installs and risk-escalating edits require modern
  `2026-07-28` single-use `input_required` form elicitation bound to exact UTF-8 SHA-256
  and authenticated principal.

---

## Current Delivered Surface (`v0.6.0` — 25 MCP Tools)

| Category                     | Tools                                                                                                                        | Permission Gate                             | Notes                                                                    |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------ |
| **Read-only Applications**   | `list_apps`, `get_app`, `get_app_health`, `list_app_containers`, `get_app_logs`, `get_app_compose`, `get_app_resource_usage` | Auth only                                   | Bounded logs (max 500), secret-screened metadata, per-app usage snapshot |
| **App Lifecycle Control**    | `start_app`, `stop_app`, `restart_app`                                                                                       | `ALLOW_APP_CONTROL=true`                    | Reversible Compose state transitions                                     |
| **Compose Validate/Edit**    | `validate_app_compose`, `validate_app_compose_change`, `edit_app_compose`                                                    | `ALLOW_APP_EDIT=true` (edit)                | Dry-run + local YAML risk delta + base-fingerprint guard                 |
| **App Install/Uninstall**    | `install_app_from_compose`, `install_app_from_store`, `uninstall_app`                                                        | `ALLOW_APP_INSTALL` / `ALLOW_APP_UNINSTALL` | Risky approval via `input_required`; `delete_config_folder=false`        |
| **App Store Discovery**      | `search_app_store`, `get_app_store_details`                                                                                  | Auth only                                   | Enabled registered v2 HTTP Compose catalogs only                         |
| **System Diagnostics**       | `get_system_info`, `get_system_resources`, `get_os_update_status`                                                            | Auth only                                   | Bounded numeric telemetry & notice classification                        |
| **Network Diagnostics (RO)** | `get_network_interfaces`, `get_network_interface_settings`, `get_zerotier_status`                                            | Auth only                                   | Reported ZimaOS config/state; graceful `unavailable` degradation         |
| **System Control**           | `restart_device`                                                                                                             | `ALLOW_SYSTEM_CONTROL=true`                 | One-shot, never retried, completion always `unverified`                  |

---

## Roadmap Status

### Completed Tracks

- **Track 1 (`v0.4.2`, completed 2026-11-30):** HTTP boundary hardening (F1 malformed target
  HTTP 400 + duplicate `Authorization` HTTP 401), 0 CVEs / 0 Dependabot alerts, Node 22 LTS
  base digest refresh, complete MCP tool annotations, Hermes `protocol: stateless` guidance,
  and live ZimaOS v1.8.0 UAT.
- **Track 2 (`v0.5.0`, completed 2026-11-30):** Optional external OAuth 2.1 Resource Server
  (dual mode) with fail-closed scope intersection, principal-bound risky approval
  `requestState`, bilingual `docs/AUTHENTICATION(.tr).md`, `deploy/zimaos/docker-compose.oauth.yml`,
  static-only `/.well-known/oauth-protected-resource/mcp` → 404 verification, and local
  Authentik UAT cleanup.
- **Track 3A (`v0.6.0`, completed 2026-11-30):** Read-only network diagnostics
  (`get_network_interfaces`, `get_network_interface_settings`, `get_zerotier_status`) with
  strict interface validation, credential screening, and explicit `status: "unavailable"`
  degradation on unsupported virtual/remote interfaces.
- **Track 3B (`v0.6.0`, completed 2026-11-30):** Live ZimaOS v1.8.0 probe confirmed
  `GET /v1/container/usage` (`GET /v2/app_management/usage` returned 404); delivered
  bounded read-only `get_app_resource_usage` with CPU delta calculation, working-set memory,
  network/block-I/O/PIDs, credential screening, and per-entry malformed degradation.

### Conditional / Remaining Track

- **Track 3C — Narrow App Updates (`update_app`, deferred pending live transition evidence):**
  - Live ZimaOS v1.8.0 experiment (2026-11-30) installing official App Store app `memos`
    with an older tag (`0.27.0` vs store `0.28.0`) showed `PATCH /v2/app_management/compose/memos?force=false`
    returning HTTP 200 `{"message":"app 'Memos' is up to date"}` without changing the image.
  - Reopen only when an authentic `updateAvailable === true` transition is observed on
    ZimaOS v1.8.0+. Target contract: independent default-off `ALLOW_APP_UPDATE=false`,
    `force=false` hardcoded, eligible only when `updateAvailable === true`, single
    non-retried dispatch, and bounded read-only reconciliation.

---

## Deferred & Permanently Excluded Scope

| Area                                   | Status          | Rationale                                                                                                                                                                                                                                      |
| -------------------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Files API (read/write)**             | Deferred        | Observed symlink escape across subroots into `/DATA/AppData` and JSON-text binary download corruption on `/v2_1/files`. Reopen only with upstream rooted containment or explicit user approval of an un-sandboxed opt-in read-only text model. |
| **System Logs**                        | Deferred        | Candidate endpoints returned 404; legacy CasaOS endpoint was a ZIP archive.                                                                                                                                                                    |
| **Generic Notifications**              | Out of scope    | `/v2/message_bus/ysk` returns UI discovery cards, not persistent notification history.                                                                                                                                                         |
| **OS Update Installation**             | Deferred        | High blast radius and unverified target/rollback/failure contract on `/v2/installer/install`.                                                                                                                                                  |
| **SSH / Shell / Docker Socket / DB**   | Permanent NO-GO | Violates the core supported-API least-privilege architecture.                                                                                                                                                                                  |
| **Arbitrary Remote Compose/Repo URLs** | Permanent NO-GO | Violates the registered-catalog trust boundary.                                                                                                                                                                                                |

---

## Historical Specifications

Completed Phase 1–10 historical specifications and acceptance records are preserved verbatim
in [`docs/archive/PROJECT-phases-1-to-10.md`](docs/archive/PROJECT-phases-1-to-10.md).
