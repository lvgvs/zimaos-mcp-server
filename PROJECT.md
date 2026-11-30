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
  → supported ZimaOS APIs (/v1/users, /v1/sys, /v2/zimaos, /v2/app_management, /v2/installer)
```

Core invariants:

- **Non-root, least-privileged container:** Node 22 LTS Alpine, no Docker socket, no
  privileged mode, no SSH/shell control plane, no direct host filesystem or DB access.
- **Authentication required on `/mcp`:** Static `MCP_AUTH_TOKEN` (>= 32 chars, no default)
  is first-class; optional external OAuth 2.1 Resource Server is scheduled in Track 2.
- **Explicit risk separation:** Every mutating category has its own default-off boolean flag
  (`ALLOW_APP_CONTROL`, `ALLOW_APP_INSTALL`, `ALLOW_APP_EDIT`, `ALLOW_APP_UNINSTALL`,
  `ALLOW_SYSTEM_CONTROL`). Risky Compose installs and risk-escalating edits require modern
  `2026-07-28` single-use `input_required` form elicitation bound to exact UTF-8 SHA-256.

---

## Current Delivered Surface (`v0.4.1` — 21 MCP Tools)

| Category                   | Tools                                                                                              | Permission Gate                             | Notes                                                             |
| -------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------- | ----------------------------------------------------------------- |
| **Read-only Applications** | `list_apps`, `get_app`, `get_app_health`, `list_app_containers`, `get_app_logs`, `get_app_compose` | Auth only                                   | Bounded logs (max 500), secret-screened metadata & Compose        |
| **App Lifecycle Control**  | `start_app`, `stop_app`, `restart_app`                                                             | `ALLOW_APP_CONTROL=true`                    | Reversible Compose state transitions                              |
| **Compose Validate/Edit**  | `validate_app_compose`, `validate_app_compose_change`, `edit_app_compose`                          | `ALLOW_APP_EDIT=true` (edit)                | Dry-run + local YAML risk delta + base-fingerprint guard          |
| **App Install/Uninstall**  | `install_app_from_compose`, `install_app_from_store`, `uninstall_app`                              | `ALLOW_APP_INSTALL` / `ALLOW_APP_UNINSTALL` | Risky approval via `input_required`; `delete_config_folder=false` |
| **App Store Discovery**    | `search_app_store`, `get_app_store_details`                                                        | Auth only                                   | Enabled registered v2 HTTP Compose catalogs only                  |
| **System Diagnostics**     | `get_system_info`, `get_system_resources`, `get_os_update_status`                                  | Auth only                                   | Bounded numeric telemetry & notice classification                 |
| **System Control**         | `restart_device`                                                                                   | `ALLOW_SYSTEM_CONTROL=true`                 | One-shot, never retried, completion always `unverified`           |

---

## Active Roadmap (Prioritized)

### Track 1 — `v0.4.2`: Security Patch, Dependency Hygiene, Hermes Readiness & ZimaOS v1.8.0 UAT

**Priority:** Immediate (start next session here).

Scope & acceptance criteria:

1. **HTTP security fixes ported from `feat/dual-auth-local` (`4b1bad1`):**
   - Wrap `new URL(...)` in `src/http/server.ts` to reject malformed request targets with
     HTTP 400 instead of crashing Node before auth (F1 DoS fix).
   - Reject duplicate `Authorization` headers fail-closed.
   - Add regression tests for both paths.
2. **Resolve all 12 open Dependabot security alerts & refresh Docker base:**
   - Upgrade `@modelcontextprotocol/server` (`>=2.4.0`), `@modelcontextprotocol/node`
     (`>=2.1.2`), `zod` (`>=4.6.7`), and transitive `hono` / `@hono/node-server` (and dev
     `minimatch` if cleanly resolvable). Verify `npm audit --omit=dev` reports **0**
     vulnerabilities.
   - Refresh pinned `node:22-alpine@sha256:...` digest in `Dockerfile` to current Node 22 LTS.
   - Add major-version ignore rules to `.github/dependabot.yml` (Node non-LTS majors,
     `@types/node` major > 22, TypeScript 7 major).
   - Close stale/incompatible Dependabot PRs (`#5`, `#46`, `#47`, plus any superseded PRs)
     and delete dead `fix/linear-bearer-auth` branch (local + `origin`).
3. **Hermes Agent readiness & polish:**
   - Add accurate MCP `annotations` (`readOnlyHint`, `destructiveHint`, `idempotentHint`,
     `openWorldHint`) to **all 21 tools** in `src/mcp/tools.ts` (closing the 5 missing
     read-only hints and remaining write hints).
   - Document Hermes `protocol: stateless` setup note in `README.md` and `README.tr.md`
     (required so Hermes negotiates modern `2026-07-28` for risky Compose approval).
   - Fix stale private-image comment in `deploy/zimaos/docker-compose.yml` (line 33).
4. **Live ZimaOS v1.8.0 UAT:**
   - Update the test VM's MCP container from v0.4.0 to the Track 1 candidate and run full
     Parent-verified live UAT on **ZimaOS v1.8.0** (reads, modern `2026-07-28` + legacy,
     negative/auth tests, and bounded mutation checks).
   - Request user approval before cutting and promoting `v0.4.2`.

### Track 2 — `v0.5.0`: Optional External OAuth 2.1 Resource Server (Option B)

**Priority:** After Track 1 merges and stabilizes.

Scope & acceptance criteria:

1. Harvest the completed OAuth 2.1 RS implementation from preserved local branch
   `feat/dual-auth-local` (`4b1bad1`) onto updated `main`:
   - `src/auth/oauth.ts`, `src/auth/scopes.ts`, dual-auth config/HTTP wiring, principal-bound
     approval `requestState`, bilingual `docs/AUTHENTICATION(.tr).md`, `deploy/zimaos/docker-compose.oauth.yml`,
     and full OAuth test suites.
   - **Exclude** temporary ChatGPT/Authentik/Pinggy UAT scraps (`2b827ea`: `scripts/uat/pinggy_origin.py`,
     `docs/internal/AUTHENTIK-*`, `docs/internal/OAUTH-CHATGPT-*`).
2. Keep static `MCP_AUTH_TOKEN` default and first-class; document OAuth as optional generic
   OAuth 2.1 RS (Hermes Agent & OpenWebUI verified; ChatGPT explicitly noted as unverified).
3. Run Parent-verified quality gates + live Hermes static & OAuth smoke UAT on ZimaOS v1.8.0.
4. Clean up the stopped local Authentik Docker lab containers/volumes/files and retire
   `feat/dual-auth-local` after verified Squash merge.
5. Request user approval before cutting and promoting `v0.5.0`.

### Track 3 — `v0.6.0+`: Re-evaluated Capabilities

**Priority:** After Track 2. Each sub-track ships as an independent bounded PR.

- **Track 3A — Read-only Network Diagnostics:** Under the 2026-11-30 pragmatic
  reported-state read-only decision, implement 2–3 bounded read-only network tools backed by
  verified `/v2/zimaos/network/interfaces`, `/v2/zimaos/network/settings`, and
  `/v2/zimaos/zt/info`, with graceful per-interface error degradation (`unavailable` on
  virtual-interface 500) and explicit "reported configuration, not proven kernel routing"
  caveats. No network write tools.
- **Track 3B — App Resource Usage Probe:** Execute a single guarded read-only live probe on
  ZimaOS v1.8.0 to inspect per-app CPU/memory usage endpoints (`getAppUsageList` /
  `/v2/app_management/usage` or `/v1/container/*`). Implement a bounded read-only tool only
  if a clean, verifiable contract is observed.
- **Track 3C — Narrow App Updates (`update_app`):** Replace passive waiting on stale
  `n8n`/`plex` with an actively updated official App Store fixture on ZimaOS v1.8.0+.
  Target a strict contract: independent default-off `ALLOW_APP_UPDATE=false`, `force=false`
  hardcoded, eligible only when `updateAvailable === true`, single non-retried dispatch,
  bounded read-only reconciliation.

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
