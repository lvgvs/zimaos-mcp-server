# ZimaOS MCP Server v0.6.0

v0.6.0 adds **4 bounded read-only diagnostic tools** (expanding the surface from 21 to **25 tools**: `17` read-only, `8` mutating) while keeping all five independent default-off `ALLOW_*` mutation gates and dual-mode authentication (static `MCP_AUTH_TOKEN` default + optional external OAuth 2.1 RS) unchanged.

## What's new

- **Read-only network diagnostics (Track 3A):**
  - `get_network_interfaces`: bounded (max 128) reported ZimaOS network interfaces and hardware/display slots (`GET /v2/zimaos/network/interfaces`), distinguishing named interfaces from slot-only entries.
  - `get_network_interface_settings`: reported IPv4/IPv6 configuration for one validated named interface (`GET /v2/zimaos/network/settings?interface_name=<name>`), degrading explicitly to `status: "unavailable"` when ZimaOS cannot return settings (such as virtual/remote interfaces).
  - `get_zerotier_status`: reported ZeroTier service state (`online`, `offline`, `unknown`, or `unavailable`) and optional network metadata (`GET /v2/zimaos/zt/info`), never silently defaulting unknown states to `online`.
- **Read-only per-app container resource usage (Track 3B):**
  - `get_app_resource_usage`: bounded (max 128) per-app container CPU percentage (computed only when valid previous-sample deltas exist), memory usage/working-set/limit/percentage, optional network rx/tx bytes, block I/O read/write bytes, and PIDs (`GET /v1/container/usage`), with credential screening and per-entry malformed degradation (`skippedEntries`).
- **Explicit reported-state caveats:** Network tools report ZimaOS configuration/service state (not proven kernel routing, throughput, or reachability); `get_app_resource_usage` may omit stopped or custom apps not tracked by ZimaOS usage reporting. `update_app` remains deferred pending an observed authentic `updateAvailable === true` transition.

## Verification

- Hermetic test suite: **1,200/1,200 tests passed** across 60 files (including 83 network diagnostics unit tests, 65 app usage unit tests, and full MCP-wire tests for all 4 new tools), strict TypeScript (`tsconfig.json` + `tsconfig.test.json`), ESLint, Prettier, CodeQL, `npm audit --omit=dev` (0 vulnerabilities), Docker image build, and Compose validation.

## Installation

Use the digest-pinned Compose asset attached to this release and replace every credential placeholder. All five mutation permissions default to `false`. Bearer authentication is mandatory but does not encrypt plain HTTP; use a trusted LAN/VPN or a properly configured HTTPS reverse proxy (HTTPS is mandatory when enabling OAuth).

Promotion reuses the verified trusted-main artifact without rebuilding, preserving provenance and SBOM. Git tags, GitHub Releases, and GHCR readback identify the exact published source and image. See [installation](https://github.com/lvgvs/zimaos-mcp-server/blob/v0.6.0/README.md#zimaos-installation), [changelog](https://github.com/lvgvs/zimaos-mcp-server/blob/v0.6.0/CHANGELOG.md), and [release contract](https://github.com/lvgvs/zimaos-mcp-server/blob/v0.6.0/docs/RELEASE.md).
