# Deferred & Re-Evaluated ZimaOS Capability Research

Concise record of verified findings for capabilities that were deferred or rejected in
Oct 2026, updated with the 2026-11-30 audit and re-evaluation dispositions.

For full historical captures, see
[`docs/archive/RESEARCH-history-2026-10.md`](../archive/RESEARCH-history-2026-10.md).

## 1. Network Diagnostics (Phase 9 — Implemented in Track 3A)

Under the 2026-11-30 pragmatic reported-state read-only decision (`DECISIONS.md`), the
verified read-only network endpoints below are exposed via three bounded read-only MCP tools
(`get_network_interfaces`, `get_network_interface_settings`, `get_zerotier_status`) with
explicit "reported ZimaOS configuration/state" caveats and graceful `unavailable` degradation.

### Verified Endpoints (OBSERVED ON TEST VM, ZimaOS v1.7.1 & v1.8.0)

| Endpoint                                                | Observed Response                                                                                                                                                                            | Caveats & Normalization Rules                                                                                                                                                        |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `GET /v2/zimaos/network/interfaces`                     | Bare JSON array of interface/slot entries (`name`, `index`, `order`, `model`, optional `ip`, `mac`, `method`, `connect_type`, `product`, `vendor`, `theoretical_speed`, `negotiated_speed`). | Includes empty-name display/port slots. Speeds are reported bits/sec (`theoretical_speed`/`negotiated_speed`), not throughput. Single `ip` is not exhaustive OS addresses.           |
| `GET /v2/zimaos/network/settings?interface_name=<name>` | HTTP 200 `{ data: { interface_name, ipv4, ipv6 }, message }` for configurable interfaces; HTTP 500 on `connect_type="Virtual Network (Remote)"`.                                             | IPv4/IPv6 carry `method` (`Manual`/`DHCP`/`Close`), `ip`, `subnet_mask`, `gateway_address`, DNS arrays. Map per-interface 500 cleanly to `status: "unavailable"` instead of failing. |
| `GET /v2/zimaos/zt/info`                                | Bare `{ id, ip, name, status }` (e.g., `status: "online"`).                                                                                                                                  | Narrow ZeroTier-reported service state only — not peer reachability or Internet health. Unknown status never defaults to `online`.                                                   |

### Remaining Network Exclusions

- `GET /v2/zimaos/network/connection-status` returned `{ ip, status: "LAN" }` whose IP did
  not match host interface addresses (likely caller/UI view); keep deferred unless clarified.
- `GET /v1/container/networks` is marked deprecated in ZimaOS API Explorer; defer.
- Network **mutations** (`PUT /v2/zimaos/network/settings`, `PUT /v2/zimaos/network/interfaces/order`,
  `PUT /v2/zimaos/zt/status`) remain **deferred** (high lockout blast radius, no rollback API).
- Legacy arbitrary-target proxy (`GET /v1/sys/proxy?url=...`, `ANY /v1/zt/*url`) is **NO-GO**.

## 2. App Resource Usage (Verified & Implemented in Track 3B)

- **Live probe on ZimaOS v1.8.0 (OBSERVED ON TEST VM, 2026-11-30):**
  - `GET /v2/app_management/usage` returned HTTP `404` (`{"message":"no matching operation was found"}`).
  - `GET /v1/container/usage` returned HTTP `200` (`{ success: 200, message: "ok", data: [...] }`)
    containing per-app Docker container stat snapshots (`title`, `icon`, `data`, `previous`)
    with `cpu_stats`, `memory_stats` (including `stats.inactive_file`), optional `networks`,
    optional `blkio_stats.io_service_bytes_recursive`, `pids_stats`, and `read` timestamps.
  - Stopped apps (`mcp-test-nginx`) and custom apps not tracked by ZimaOS usage reporting
    (`compose-3312d0c25fc48cbe`) were omitted from `/v1/container/usage`.
- **Implementation:** Exposed via bounded read-only MCP tool `get_app_resource_usage` (capped at
  128 inspected entries, credential-screened titles, computed CPU% only when valid `previous`
  deltas exist, working-set memory `usage - inactive_file`, explicit caveat that stopped/custom
  apps may be omitted, and per-entry malformed degradation via `skippedEntries`).

## 3. Files API (Phase 10 — Remains Deferred)

- **Observed behavior on ZimaOS v1.7.1 (`/v2_1/files`):**
  - `GET /v2/local_storage/storages` returns a bare array of storage descriptors.
  - `GET /v2_1/files/file` lists entries (supports `path`, `index`, `size`, `sort`,
    `direction`; index 0 normalizes to 1; hides dotfiles by default; returns 400
    `files.error.security_policy_blocked` for `/etc` and parent `..` traversal).
  - `/DATA/AppData` metadata is accessible through the same Files API.
  - **Containment failure (OBSERVED ON TEST VM):** Controlled directory and file symlinks
    inside a test folder escaped the selected subroot into a sacrificial `/DATA/AppData`
    target on list, download, and upload (`POST /v2_1/files/file/uploadV2`). Lexical prefix
    checks cannot prevent symlink/TOCTOU escape without server-side rooted `O_NOFOLLOW`.
  - **Binary download corruption (OBSERVED ON TEST VM):** `GET /v2_1/files/file/download`
    returned a JSON `{ data, message }` text string, ignored `Range: bytes=0-4` +
    `Accept: application/octet-stream`, and corrupted non-UTF-8 bytes with replacement
    characters.
- **Disposition:** Keep deferred unless (a) upstream ZimaOS documents/verifies rooted
  no-follow containment and raw byte downloads, or (b) the user explicitly approves an
  un-sandboxed opt-in read-only text/metadata risk model covering all user-accessible `/DATA`.

## 4. System Logs & Generic Notifications (Phase 8B — Remains Deferred / No-Go)

- **System logs (`DEFER`):** `GET /v2/zimaos/health/logs` and `GET /v2/casaos/health/logs`
  both returned HTTP 404 on ZimaOS v1.7.1; legacy CasaOS log download returned a ZIP
  archive rather than bounded structured text. Shell/`journalctl` fallback is forbidden.
- **Generic notifications (`NO-GO`):** `/v2/message_bus/ysk` returns UI discovery/tip cards,
  not a persistent notification log with read/unread or completeness semantics.

## 5. OS Update Installation (Phase 8C — Remains Deferred)

- `POST /v2/installer/install` was observed as a UI route lead, but target/channel binding,
  eligibility preconditions, progress, failure/rollback, and post-reboot reconciliation
  remain unverified. High blast radius with low automation value; keep deferred.
