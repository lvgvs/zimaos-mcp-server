# Status (Live Snapshot)

> **Rule:** Keep this file <= 200 lines. Overwrite with the current live snapshot on every
> milestone or checkpoint. Historical execution logs (Sept–Oct 2026) live in
> [`docs/archive/STATUS-history-2026-10.md`](docs/archive/STATUS-history-2026-10.md).

- **Updated:** 2026-11-30
- **Repository:** `https://github.com/lvgvs/zimaos-mcp-server` (public, Apache-2.0)
- **Active Release:** **`v0.4.2`** (21 MCP tools, static Bearer authentication, 0 CVEs)
- **Current Milestone:** **Track 1 (`v0.4.2`) published, promoted & live-verified on ZimaOS v1.8.0** — ready to start **Track 2 (`v0.5.0`)**.

## Git & Branch State

| Ref / Branch             | Status                                                             | Notes                                                                                                                                     |
| ------------------------ | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `main` / `origin/main`   | Released `v0.4.2` at `6abc538` (PR #54 + PR #59)                   | Annotated tag `v0.4.2` (`6857383`); protected-main Squash-merge workflow active                                                           |
| `feat/dual-auth-local`   | **Preserved local-only** (`2b827ea`, 2 commits ahead of `129727a`) | Contains `4b1bad1` (OAuth 2.1 RS + 153 tests) and `2b827ea` (Authentik pause scraps). **Do not delete** until Track 2 harvests `4b1bad1`. |
| `fix/linear-bearer-auth` | Deleted (local & `origin`, 2026-11-30)                             | Obsolete branch cleaned up in Track 1.                                                                                                    |

## GHCR & Release Artifact Status

- `v0.4.2`, `stable`, `latest` → `sha256:a680ad8dd6db309a92a5702a41d050c86815490fd40899d88882c062460d1dd7` (verified `release-image` run `46461788677`, GitHub Release `v0.4.2` + Compose asset SHA-256 `68ea9f15...`)
- `edge` → advances automatically from trusted `main` CI (`sha-<FULL_MAIN_SHA>`)

## Live Disposable ZimaOS VM State (Observed 2026-11-30)

- **Host OS:** **ZimaOS v1.8.0** (`Generic-x86_64`, `amd64`; upstream stable `1.8.0`,
  `1.8.1-beta1` released 2026-11-23)
- **Deployed MCP container (`compose-3312d0c25fc48cbe`, port `3900`):** Updated to exact
  published **`v0.4.2`** release digest
  `ghcr.io/lvgvs/zimaos-mcp-server@sha256:a680ad8dd6db309a92a5702a41d050c86815490fd40899d88882c062460d1dd7`;
  running & healthy (`/health` HTTP 200, `ready: true`, `version: "0.4.2"`).
- **Retained apps on VM:** `compose-3312d0c25fc48cbe` (running), `mcp-test-nginx` (exited),
  `n8n` (`2.22.3`, running, `updateAvailable: false`), `plex` (`1.43.3`, running,
  `updateAvailable: false`).

## Security & Maintenance State

- **GitHub Dependabot security alerts:** **0 open** (down from 12).
- **`npm audit --omit=dev` & full `npm audit`:** **0 vulnerabilities** (`@modelcontextprotocol/server@^2.4.0`, `@modelcontextprotocol/node@^2.1.2`, `@modelcontextprotocol/client@^2.4.0`, `zod@^4.6.7`, patched `hono`/`@hono/node-server`/`minimatch`).
- **Docker base:** `Dockerfile` pins `node:22-alpine@sha256:1314fb30ec37592d5845e5a160d522c0e680972aa534549940b8d73bde88481a` (Node 22 LTS, Alpine 3.24).
- **Dependabot PRs:** Closed incompatible (`#5`, `#46`, `#47`) and superseded (`#16`, `#45`, `#48`, `#52`) PRs; added semver-major ignore rules in `.github/dependabot.yml` for `@types/node`, `typescript`, and Docker `node`. Remaining open PRs are GitHub Actions bumps (`#3`, `#44`, `#51`).
- **Hermes Agent readiness:** All 21 tools advertise explicit MCP `annotations` (`13` read-only + `8` mutating), `README.md` / `README.tr.md` document `protocol: stateless`, and `deploy/zimaos/docker-compose.yml` stale comment is removed.

## Local Host Cleanup Pending (Track 2)

- 3 stopped Authentik UAT containers (`zimaos-oauth-authentik-uat-*`), 4 volumes (~89 MB),
  and 48 MB private lab folder under
  `~/.hermes/profiles/zimaos-mcp-server/uat/authentik-uat-20261016-220933`.

## Verified Checks (2026-11-30)

- **Mocked suite on `main` (`bb3949f`, PR #54):**
  - `npm run format:check`, `npm run lint`, `npm run typecheck`, `npx tsc -p tsconfig.test.json --noEmit`, `npm test` (**893/893 passed across 53 files**), `npm run build`, `npm audit --omit=dev` (0), `npm audit` (0), `docker compose config --quiet`, `docker build`.
  - Independent read-only security/code review (`gpt-6.1-sol`): clean (no findings).
  - GitHub Actions `ci` (`46457590376`), CodeQL, and `ghcr-publish` (`46457745135`): all passed.
- **Live ZimaOS v1.8.0 UAT against exact `sha256:1748d467...` container (2026-11-30 — ALL PASSED):**
  - `GET /health` (200, `ready: true`, `version: "0.4.1"`), unauthenticated/wrong-token 401, unknown path 404.
  - **F1 malformed request target (`http://[canary`)** → HTTP 400 `{"error":"invalid_request"}` without reflection or crash (`/health` stayed 200).
  - **Duplicate `Authorization` headers** (valid + invalid) → fail-closed HTTP 401.
  - **Modern MCP `2026-07-28`** negotiation + 21/21 tool `annotations` verified (`13` read-only, `8` mutating).
  - **All 13 read-only & dry-run tools:** `get_system_info` (`v1.8.0`), `get_system_resources`, `get_os_update_status`, `list_apps`, `get_app`, `get_app_health` (`containersReadStatus: "succeeded"`), `list_app_containers` (`isMainService: true`), `get_app_logs`, `get_app_compose` (`mcp-test-nginx` ok; self app refused by credential guard), `validate_app_compose` (benign + risky disclosure), `validate_app_compose_change`, `search_app_store`, `get_app_store_details`.
  - **Bounded reversible lifecycle mutation:** `start_app` + `stop_app` on disposable fixture `mcp-test-nginx` (restored to `exited`).
  - **Legacy stateless MCP client:** `listTools` (21) + `get_system_info` passed; risky `install_app_from_compose` failed closed (`INPUT_INVALID`).
  - **Modern `2026-07-28` risky `install_app_from_compose`:** triggered native `elicitation/create`, declined cleanly with zero mutation.
  - **Baseline integrity verified:** all 4 preexisting VM apps intact (`compose-3312d0c25fc48cbe`, `mcp-test-nginx` [exited], `n8n` [running], `plex` [running]).

## Next Concrete Action (Cold-Start Entry Point)

Begin **Track 2 (`v0.5.0`)** from synced `origin/main` (see `PROJECT.md`):

1. Harvest the completed optional external OAuth 2.1 Resource Server implementation from
   preserved local branch `feat/dual-auth-local` (`4b1bad1` only; exclude `2b827ea`
   ChatGPT/Authentik/Pinggy scraps).
2. Keep static `MCP_AUTH_TOKEN` default and first-class; run Parent-verified quality gates +
   live Hermes static & OAuth smoke UAT on ZimaOS v1.8.0.
3. Clean up the stopped local Authentik Docker lab containers/volumes/files and retire
   `feat/dual-auth-local` after Squash merge, then request user approval before `v0.5.0` release.
