# Status (Live Snapshot)

> **Rule:** Keep this file <= 200 lines. Overwrite with the current live snapshot on every
> milestone or checkpoint. Historical execution logs (Sept–Oct 2026) live in
> [`docs/archive/STATUS-history-2026-10.md`](docs/archive/STATUS-history-2026-10.md).

- **Updated:** 2026-11-30
- **Repository:** `https://github.com/lvgvs/zimaos-mcp-server` (public, Apache-2.0)
- **Active Release:** **`v0.5.0`** (21 MCP tools, static Bearer + optional external OAuth 2.1 RS dual mode, 0 CVEs)
- **Current Milestone:** **Track 2 (`v0.5.0`) published, promoted & live-verified on ZimaOS v1.8.0** — starting **Track 3 (`v0.6.0+`)**.

## Git & Branch State

| Ref / Branch           | Status                                           | Notes                                                                                  |
| ---------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------- |
| `main` / `origin/main` | Released `v0.5.0` at `21b12cc` (PR #61 + PR #62) | Annotated tag `v0.5.0` (`c8dfe34`); protected-main Squash-merge workflow active        |
| `feat/dual-auth-local` | Deleted (local, 2026-11-30)                      | Harvested into PR #61 (`40ed38f`); local Authentik containers/volumes/lab also removed |

## GHCR & Release Artifact Status

- `v0.5.0`, `stable`, `latest` → `sha256:90f747adb37f67eb4e088703feb711eb5d2763c6457cdce08fb91bfc8992b6eb` (verified `release-image` run `46466801018`, GitHub Release `v0.5.0` + Compose asset SHA-256 `7dd59525...`)
- `edge` → advances automatically from trusted `main` CI (`sha-<FULL_MAIN_SHA>`)

## Live Disposable ZimaOS VM State (Observed 2026-11-30)

- **Host OS:** **ZimaOS v1.8.0** (`Generic-x86_64`, `amd64`; upstream stable `1.8.0`,
  `1.8.1-beta1` released 2026-11-23)
- **Deployed MCP container (`compose-3312d0c25fc48cbe`, port `3900`):** Updated to exact
  published **`v0.5.0`** release digest
  `ghcr.io/lvgvs/zimaos-mcp-server@sha256:90f747adb37f67eb4e088703feb711eb5d2763c6457cdce08fb91bfc8992b6eb`;
  running & healthy (`/health` HTTP 200, `ready: true`, `version: "0.5.0"`).
- **Retained apps on VM:** `compose-3312d0c25fc48cbe` (running), `mcp-test-nginx` (exited),
  `n8n` (`2.22.3`, running, `updateAvailable: false`), `plex` (`1.43.3`, running,
  `updateAvailable: false`).

## Security & Maintenance State

- **GitHub Dependabot security alerts:** **0 open**.
- **`npm audit --omit=dev`:** **0 vulnerabilities** (`@modelcontextprotocol/server@^2.4.0`, `@modelcontextprotocol/node@^2.1.2`, `jose@^6.2.18`, `yaml@2.9.1`, `zod@^4.6.7`).
- **Docker base:** `Dockerfile` pins `node:22-alpine@sha256:1314fb30ec37592d5845e5a160d522c0e680972aa534549940b8d73bde88481a`.
- **Local host cleanup:** Removed 3 stopped `zimaos-oauth-authentik-uat-*` containers, 4 volumes, and `~/.hermes/profiles/zimaos-mcp-server/uat/authentik-uat-20261016-220933`.

## Verified Checks (2026-11-30)

- **Mocked suite on `v0.5.0` (`21b12cc`, PR #62):**
  - `npm run format:check`, `npm run lint`, `npm run typecheck`, `npx tsc -p tsconfig.test.json --noEmit`, `npm test` (**1,046/1,046 passed across 56 files**), `npm run build`, `npm audit --omit=dev` (0), Compose validation (`docker-compose.yml` + `docker-compose.oauth.yml`).
  - GitHub Actions `ci` (`46466344997`), CodeQL (`46466345610`), `ghcr-publish` (`46466506061`), and `release-image` (`46466801018`): all passed.
- **Live ZimaOS v1.8.0 UAT against exact `v0.5.0` digest (`sha256:90f747ad...`) — ALL PASSED:**
  - `GET /health` (200, `ready: true`, `version: "0.5.0"`), unauthenticated/wrong-token 401, unknown path 404.
  - Static-only mode `GET /.well-known/oauth-protected-resource/mcp` → HTTP 404.
  - F1 malformed request target (`http://[canary`) → HTTP 400 `{"error":"invalid_request"}` without reflection or crash (`/health` stayed 200).
  - Duplicate `Authorization` headers (valid + invalid) → fail-closed HTTP 401.
  - Modern MCP `2026-07-28` (`version: "0.5.0"`, 21/21 tool `annotations`: 13 read-only + 8 mutating, `get_system_info` & `list_apps` ok).
  - Baseline integrity verified: all 4 preexisting VM apps intact.
- **Track 3A & 3B live read-only probes on ZimaOS v1.8.0 (OBSERVED ON TEST VM):**
  - `GET /v2/zimaos/network/interfaces` (200 bare array), `GET /v2/zimaos/network/settings?interface_name=<name>` (200 for `eth0`/`thunderboltbr0`, 500 for `ztzk7rdexz` `Virtual Network (Remote)`), `GET /v2/zimaos/zt/info` (200 bare object).
  - `GET /v2/app_management/usage` → 404; **`GET /v1/container/usage` → 200** (`{ success: 200, message: "ok", data: [...] }` with per-app container CPU/memory/blkio/network stats).

## Next Concrete Action (Cold-Start Entry Point)

Execute **Track 3 (`v0.6.0+`)** as independent bounded PRs:

1. **Track 3A — Read-only Network Diagnostics:** 2–3 bounded read-only tools (`/v2/zimaos/network/interfaces`, `/v2/zimaos/network/settings`, `/v2/zimaos/zt/info`) with per-interface `unavailable` degradation, tests, and EN/TR README parity.
2. **Track 3B — App Resource Usage:** Inspect full sanitized schema of `GET /v1/container/usage` on ZimaOS v1.8.0 and implement a bounded read-only tool if contract is clean.
3. **Track 3C — `update_app`:** Verify and implement with `ALLOW_APP_UPDATE=false`, hardcoded `force=false`, and `updateAvailable === true` against an actively updated official App Store fixture.
