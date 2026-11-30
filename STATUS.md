# Status (Live Snapshot)

> **Rule:** Keep this file <= 200 lines. Overwrite with the current live snapshot on every
> milestone or checkpoint. Historical execution logs (Sept–Oct 2026) live in
> [`docs/archive/STATUS-history-2026-10.md`](docs/archive/STATUS-history-2026-10.md).

- **Updated:** 2026-11-30
- **Repository:** `https://github.com/lvgvs/zimaos-mcp-server` (public, Apache-2.0)
- **Active Release:** **`v0.6.0`** (25 MCP tools: 17 read-only + 8 mutating, static Bearer + optional external OAuth 2.1 RS dual mode, 0 CVEs)
- **Current Milestone:** **Track 2 (`v0.5.0`) + Track 3A & 3B (`v0.6.0`) published, promoted & live-verified on ZimaOS v1.8.0.** Track 3C (`update_app`) remains honestly deferred pending an observed authentic `updateAvailable === true` transition.

## Git & Branch State

| Ref / Branch           | Status                                                  | Notes                                                                           |
| ---------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `main` / `origin/main` | Released `v0.6.0` at `9442ba7` (PR #64, PR #65, PR #66) | Annotated tag `v0.6.0` (`f79b43c`); protected-main Squash-merge workflow active |
| `feat/dual-auth-local` | Deleted (local, 2026-11-30)                             | Harvested into `v0.5.0`; local Authentik containers/volumes/lab removed         |

## GHCR & Release Artifact Status

- `v0.6.0`, `stable`, `latest` → `sha256:b1e9fcfbc5332a77cecf896f1982a8f219ef5f76a5d9e76c02e9196f60df364d` (`release-image` run `46473962301`, GitHub Release `v0.6.0` + Compose asset SHA-256 `0e5bb3c6...`)
- `v0.5.0` → `sha256:90f747adb37f67eb4e088703feb711eb5d2763c6457cdce08fb91bfc8992b6eb` (immutable)
- `edge` → advances automatically from trusted `main` CI (`sha-<FULL_MAIN_SHA>`)

## Live Disposable ZimaOS VM State (Observed 2026-11-30)

- **Host OS:** **ZimaOS v1.8.0** (`Generic-x86_64`, `amd64`; upstream stable `1.8.0`,
  `1.8.1-beta1` released 2026-11-23)
- **Deployed MCP container (`compose-3312d0c25fc48cbe`, port `3900`):** Updated to exact
  published **`v0.6.0`** release digest
  `ghcr.io/lvgvs/zimaos-mcp-server@sha256:b1e9fcfbc5332a77cecf896f1982a8f219ef5f76a5d9e76c02e9196f60df364d`;
  running & healthy (`/health` HTTP 200, `ready: true`, `version: "0.6.0"`).
- **Retained apps on VM:** `compose-3312d0c25fc48cbe` (running), `mcp-test-nginx` (exited),
  `n8n` (`2.22.3`, running, `updateAvailable: false`), `plex` (`1.43.3`, running,
  `updateAvailable: false`).

## Security & Maintenance State

- **GitHub Dependabot security alerts:** **0 open**.
- **`npm audit --omit=dev`:** **0 vulnerabilities**.
- **Docker base:** `Dockerfile` pins `node:22-alpine@sha256:1314fb30ec37592d5845e5a160d522c0e680972aa534549940b8d73bde88481a`.

## Verified Checks (2026-11-30)

- **Mocked suite on `v0.6.0` (`9442ba7`, PR #66):**
  - `npm run format:check`, `npm run lint`, `npm run typecheck`, `npx tsc -p tsconfig.test.json --noEmit`, `npm test` (**1,200/1,200 passed across 60 files**), `npm run build`, `npm audit --omit=dev` (0), Compose validation (`docker-compose.yml` + `docker-compose.oauth.yml`).
  - GitHub Actions `ci` (`46473481480`), CodeQL (`46473481078`), `ghcr-publish` (`46473613812`), and `release-image` (`46473962301`): all passed.
- **Live ZimaOS v1.8.0 UAT against exact `v0.6.0` digest (`sha256:b1e9fcfb...`) — ALL PASSED:**
  - `GET /health` (200, `ready: true`, `version: "0.6.0"`), PRM static-only 404, F1 malformed target 400, duplicate `Authorization` 401.
  - Modern MCP `2026-07-28`: `version: "0.6.0"`, 25/25 tool annotations (`17` read-only + `8` mutating).
  - Track 3A live: `get_network_interfaces` (5 entries, 2 slot-only), `get_network_interface_settings("eth0")` (`available`, `DHCP`), `get_network_interface_settings("ztzk7rdexz")` (`unavailable`, `upstream_settings_unavailable`), `get_zerotier_status` (`online`, `IceWhale-RemoteAccess`).
  - Track 3B live: `get_app_resource_usage` (`n8n` + `Plex`, `skippedEntries: 0`, computed `cpuPercent`, `workingSetBytes`, `usedPercent`, network/blkio/pids).
  - Baseline integrity verified: all 4 preexisting VM apps intact.
- **Track 3C (`update_app`) live experiment on ZimaOS v1.8.0 (OBSERVED ON TEST VM):**
  - Installed disposable official App Store app `memos` with older tag `neosmemo/memos:0.27.0` (store specifies `0.28.0`); `PATCH /v2/app_management/compose/memos?force=false` returned HTTP 200 `{"message":"app 'Memos' is up to date"}` and did not update the image tag. Uninstalled `memos` cleanly.
  - `update_app` remains deferred until an authentic `updateAvailable === true` transition is observed.

## Next Concrete Action (Cold-Start Entry Point)

- **All active Track 1, Track 2, Track 3A, and Track 3B roadmap deliverables are complete and live-verified on `v0.6.0`.**
- Future candidate work (awaiting new product direction or upstream signal):
  1. Revisit **Track 3C (`update_app`)** only when an authentic `updateAvailable === true` transition is observed on ZimaOS v1.8.0+.
  2. Review open GitHub Actions / dev-dependency Dependabot PRs when convenient.
