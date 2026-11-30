# ZimaOS Core API & System Research

Verified ZimaOS authentication, core system diagnostics, OS update status, and device restart
contracts used by `src/zimaos/client.ts`, `src/zimaos/systemService.ts`,
`src/zimaos/systemResources.ts`, and `src/zimaos/osUpdate.ts`.

For older raw captures and full Sept–Oct 2026 logs, see
[`docs/archive/RESEARCH-history-2026-10.md`](../archive/RESEARCH-history-2026-10.md).

## Authoritative Sources & Version Matrix

1. Official ZimaSpace developer docs:
   - `https://www.zimaspace.com/docs/developer/openapi-developer-guide`
   - `https://www.zimaspace.com/docs/developer/openapi-live-preview`
   - Note: `IceWhaleTech/IceWhale-OpenAPI` linked from ZimaDocs still returned GitHub 404 as
     of 2026-11-30.
2. Official Apache-2.0 `@icewhale/*` OpenAPI npm packages (`@icewhale/casaos-openapi`,
   `@icewhale/casaos-appmanagement-openapi`) — secondary corroboration only; live ZimaOS
   paths override legacy `/v2/casaos` prefixes.
3. Live disposable ZimaOS VM (x86_64):
   - **v1.7.1:** Full read + mutation + release UAT completed Oct 2026.
   - **v1.8.0 (released 2026-10-15):** Read-only smoke verified 2026-11-30 across
     `get_system_info`, `get_os_update_status`, `get_system_resources`, app reads, store
     search/details, and `validate_app_compose`. Full v0.4.2 UAT scheduled in Track 1.
   - **v1.8.1-beta1 (released 2026-11-23):** Beta channel; not yet installed on test VM.

## API Base Paths & Response Envelopes

| Service        | Base path            | Response envelope                                           |
| -------------- | -------------------- | ----------------------------------------------------------- |
| User service   | `/v1/users`          | `{ success, message, data }`                                |
| System (v1)    | `/v1/sys`            | `{ success, message, data }`                                |
| App management | `/v2/app_management` | `{ success, message, data }` (some endpoints omit wrappers) |
| ZimaOS core    | `/v2/zimaos`         | **Bare top-level JSON payload** (no wrapper)                |
| Installer      | `/v2/installer`      | `{ success, message, data }` or bare depending on route     |

- All configured ZimaOS origins must be origin-only `http(s)://host[:port]` (no path prefix,
  embedded credentials, query, or fragment).
- Inside Docker on ZimaOS Custom App deployment, containers reach the host ZimaOS API via
  `http://host.docker.internal` with `extra_hosts: ["host.docker.internal:host-gateway"]`
  (no host networking, no Docker socket).

## Authentication (`POST /v1/users/login`)

- **Request:** `POST /v1/users/login` with JSON `{ "username": string, "password": string }`.
- **Response:** HTTP 200 envelope `{ success, message, data }` where `data.token` is an
  **object** `{ access_token, refresh_token }` (not a bare string).
- **Usage:** Send `Authorization: Bearer <access_token>` on downstream requests. Keep tokens
  in process memory only; never log, return, or commit credentials.
- **Reauthentication:** Read-only and dry-run calls may retry once on HTTP 401 after
  re-logging in. One-shot mutating calls (such as `restart_device`) must authenticate
  beforehand and **never** replay a dispatched write.

## Active Readiness & Device Info (`GET /v2/zimaos/device/info`)

- **Tool:** `get_system_info` and active `/health` probe.
- **Response:** HTTP 200 bare JSON object containing `arch`, `cpu` (`cores`, `frequency`,
  `model`, `threads`), `device_model`, `device_name`, `gpu`, `memory` (`total_byte`, `type`,
  etc.), `os_version`, and related fields.
- **`/health` contract:** Unauthenticated `GET /health` returns HTTP 200
  `{ status: "ok", service: "zimaos-mcp-server", ready: true }` only when an active
  authenticated `/v2/zimaos/device/info` probe succeeds (in-flight coalesced, 1s I/O bound),
  otherwise HTTP 503 with `ready: false`.

## Sampled System Resources (`GET /v1/sys/utilization`)

- **Tool:** `get_system_resources` (read-only, strict empty input `{}`).
- **Observed payload:** Envelope containing sampled CPU (`percent`, `num`), memory
  (`total`, `used`, `available`, `free`, `usedPercent`), and system storage (`total`, `used`,
  `avail`).
- **Normalization rules:**
  - Project numeric CPU, memory, and system-filesystem capacity samples only; omit missing or
    malformed metrics instead of defaulting to zero.
  - Omit unverified CPU temperature (0 may indicate missing sensor) and storage-health
    booleans (not machine/pool health proof).

## OS Update Status (`/v2/installer/*`)

- **Tool:** `get_os_update_status` (read-only, strict empty input `{}`).
- **Endpoints:**
  - `GET /v2/installer/status` — installer state enum (`idle`, etc.).
  - `GET /v2/installer/release` — current/latest release version metadata and notice
    classification.
  - Beta-channel subscription status read.
- **Semantics:**
  - `updateAvailable` reflects only the upstream notice classification, not client-side
    semver comparison or installation eligibility.
  - Sequential reads are non-atomic; `installerStatus: "idle"` is not proof of completed
    installation.
  - Read tool never triggers a refresh/check, subscription change, reset, install, or reboot.

## Guarded Device Restart (`PUT /v1/sys/state/restart`)

- **Tool:** `restart_device` (gated behind independent default-off `ALLOW_SYSTEM_CONTROL=true`,
  strict empty input `{}`).
- **Contract:**
  - Authenticate before dispatch; bypass read/dry-run retry helpers; follow no redirects;
    bound response body to 64 KiB.
  - Recognize HTTP 200 envelopes only with literal `success: true` or `200` and the exact
    asynchronous acknowledgment phrase; any other outcome after dispatch is returned as
    unknown (never retried automatically).
  - Completion is always `unverified` and `retrySafe` is always `false`.
- **Note on `/v1/sys/stop`:** Legacy CasaOS `POST /v1/sys/stop` invokes `os.Exit(0)` on the
  core service, not a verified OS shutdown. Do not expose shutdown or arbitrary state writes.
