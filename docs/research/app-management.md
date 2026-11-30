# ZimaOS App Management, Compose & App Store Research

Verified ZimaOS `/v2/app_management` API contracts covering installed Compose apps,
containers, health probes, logs, dry-run validation, Compose install/edit/uninstall, native
App Store discovery/installation, and Phase 5 `update_app` findings.

For raw Sept–Oct 2026 logs and captures, see
[`docs/archive/RESEARCH-history-2026-10.md`](../archive/RESEARCH-history-2026-10.md).

## Installed Compose Applications (`/v2/app_management/compose`)

| Operation      | Endpoint & Method                                                   | Key Verified Behavior                                                                                                                                 |
| -------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| List apps      | `GET /v2/app_management/compose`                                    | Envelope `{ data }` where `data` is a map keyed by app id (`ComposeAppWithStoreInfo`), not an array. Contains `store_info.title` & `store_info.main`. |
| App detail     | `GET /v2/app_management/compose/{id}`                               | `Accept: application/json` returns app metadata; `Accept: application/yaml` returns **interpolated** Compose YAML (not original stored source).       |
| Containers     | `GET /v2/app_management/compose/{id}/containers`                    | Returns `{ data: { main, containers } }` where `containers` is a service-keyed map (not an array); `success`/`message` may be omitted.                |
| Health probe   | `GET /v2/app_management/compose/{id}/healthcheck`                   | HTTP status is the signal (bypass envelope parser): 2xx → `healthy` (optional `{ message }`), 404 → `unknown`, 5xx → `unhealthy`.                     |
| Container logs | `GET /v2/app_management/compose/{id}/logs?lines=N`                  | Envelope `{ data: string }`. Always pass bounded `lines` (default 100, hard max 500) and cap total output size.                                       |
| Control state  | `PUT /v2/app_management/compose/{id}/status`                        | JSON string literal body (`"start"`, `"restart"`, `"stop"`), **not** a JSON object. Gated behind `ALLOW_APP_CONTROL=true`.                            |
| Dry-run / post | `POST /v2/app_management/compose?dry_run=true\|false`               | `Content-Type: application/yaml`. `POST` is **not idempotent**: duplicate identical YAML created a second `compose-<hash>` app on v1.7.1.             |
| Edit Compose   | `PUT /v2/app_management/compose/{id}`                               | `Content-Type: application/yaml`. No upstream CAS/ETag; conflicting PUTs both succeeded on v1.7.1. Guarded by base fingerprint + process-local lock.  |
| Uninstall      | `DELETE /v2/app_management/compose/{id}?delete_config_folder=false` | Asynchronous removal. Always hardcodes `delete_config_folder=false`; gated behind `ALLOW_APP_UNINSTALL=true`.                                         |

### v0.4.1 Read Refinements (Verified on v1.7.1)

- `list_apps` and `get_app` select bounded localized display names (max 256 UTF-8 bytes) from
  `store_info.title` and expose optional reported `mainService` from `store_info.main`.
- `list_app_containers` and `get_app_health` attach `isMainService` only when an explicit
  declared `main` matches the service map key (never inferred for single-service apps).
- `get_app_health` reports `containersReadStatus` (`succeeded` / `failed`) plus sanitized
  `containersReadErrorCode` when container listing fails, while keeping the legacy
  `containers: []` array intact.
- Localized titles and `mainService` values are screened against configured ZimaOS
  password/access-token values (including percent-escaped UTF-8) before projection.

## Local Compose Parsing, Risk Analysis & Concurrency Boundaries

- **YAML parser:** `yaml@2.9.1` (ISC license, compatible with Apache-2.0). Strict mode with
  bounded UTF-8 size (512 KiB), duplicate-key rejection, alias limits, and Map-based
  inspection (no prototype pollution).
- **Exact-content preservation:** Risk analysis inspects parsed YAML, but fingerprinting,
  approval disclosure, dry-run, and final `POST`/`PUT` always transmit the **exact original
  UTF-8 string** without reserialization.
- **Edit safety (`edit_app_compose`):**
  - Fingerprints the exact interpolated YAML returned by `GET /compose/{id}`.
  - Computes risk delta (unchanged/removed vs newly introduced/escalated risk); newly
    introduced/escalated risk requires modern `2026-07-28` single-use `input_required`
    approval.
  - Holds a per-app process-local lock, re-fetches and verifies `base_fingerprint` before one
    `PUT`, and reserves the base hash after accepted/uncertain writes to prevent accidental
    double-apply while read-after-write lags.
- **Install safety (`install_app_from_compose`):**
  - Preflights existing app names/ids and rejects conflicts/ambiguity fail-closed.
  - Holds a process-wide install lock and sends at most one `POST`; never retries ambiguous
    outcomes.
  - Risky Compose findings require modern `2026-07-28` single-use `input_required` approval
    bound via signed `requestState` + process-local challenge ledger (300s TTL).

## Native App Store Discovery & Installation (v2/v3 Catalogs)

- **Trust boundary:** Enabled registered v2 HTTP Compose repositories only, accessed through
  the configured ZimaOS origin. Arbitrary caller-supplied repo/YAML URLs are forbidden.
- **Discovery (`search_app_store`, `get_app_store_details`):**
  - Read-only; requires nonempty bounded query text (max 256 chars, no control chars; empty
    query is rejected upstream).
  - Projects bounded identity/display metadata sorted deterministically by `(repo_id, app_id)`
    within at most 300 upstream matches (`truncated` marks omissions).
  - Never returns raw Compose, repo URLs, env/port/volume config, or inferred installed state.
- **Installation (`install_app_from_store`):**
  - Reuses `ALLOW_APP_INSTALL=true`, exact-final-content risk analysis, dry-run, modern
    single-use risky approval, install serialization, and native-ID conflict preflight
    (scanning installed Compose associations inside the client without exposing secrets).
  - Uses server-selected architecture; never exposes `force`, `update`, or `uncontrolled`.

## App Updates (`update_app` — Phase 5 Findings & Reopening Path)

- **Historical findings (2026-10-09, ZimaOS v1.7.1):**
  - `PATCH /v2/app_management/compose/{id}` exists in App Management for Compose updates.
  - Passive waiting on `n8n` (`2.22.3`, unchanged in App Store since May 2026) and `plex`
    (`1.43.3`, unchanged since Sep 2026) yielded `updateAvailable: false` even after 7 weeks
    (verified live on ZimaOS v1.8.0 on 2026-11-30).
  - A forced refresh on a custom-associated import does not establish ordinary native update
    eligibility and must not be shipped as a `force=true` bypass.
- **Live ZimaOS v1.8.0 experiment (2026-11-30, OBSERVED ON TEST VM):**
  - Installed official App Store app `memos` using an older image tag (`neosmemo/memos:0.27.0`
    while the official catalog specified `0.28.0`) with `uncontrolled=false`.
  - `PATCH /v2/app_management/compose/memos?force=false` returned HTTP `200`
    `{"message":"app 'Memos' is up to date"}` and left the image at `0.27.0`, indicating that
    `PATCH ?force=false` checks the currently configured image tag against the registry rather
    than rewriting the Compose tag from the store catalog. Disposable `memos` was uninstalled.
  - **Disposition:** Keep `update_app` deferred until an authentic `updateAvailable === true`
    transition is observed on ZimaOS v1.8.0+ (e.g., an official app whose configured mutable
    tag/digest updates upstream). Target contract remains unchanged: independent default-off
    `ALLOW_APP_UPDATE=false`, `force=false` hardcoded, eligible only when
    `updateAvailable === true`, single non-retried dispatch, and bounded read-only reconciliation.
