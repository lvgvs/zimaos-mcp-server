# Status (Live Snapshot)

> **Rule:** Keep this file <= 200 lines. Overwrite with the current live snapshot on every
> milestone or checkpoint. Historical execution logs (Sept–Oct 2026) live in
> [`docs/archive/STATUS-history-2026-10.md`](docs/archive/STATUS-history-2026-10.md).

- **Updated:** 2026-11-30
- **Repository:** `https://github.com/lvgvs/zimaos-mcp-server` (public, Apache-2.0)
- **Active Release:** `v0.4.1` (21 MCP tools, static Bearer authentication)
- **Current Milestone:** Governance & cold-start documentation restructure (preparing clean
  baseline for Track 1 `v0.4.2`)

## Git & Branch State

| Ref / Branch                  | Status                                                             | Notes                                                                                                                                                                                                   |
| ----------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `main` / `origin/main`        | Synced at `v0.4.1` (`129727a`) before this docs PR                 | Protected-main Squash-merge workflow active                                                                                                                                                             |
| `docs/restructure-governance` | Active working branch (this restructure PR)                        | Branched from `origin/main`; docs/rules only, zero runtime code changes                                                                                                                                 |
| `feat/dual-auth-local`        | **Preserved local-only** (`2b827ea`, 2 commits ahead of `129727a`) | Contains `4b1bad1` (OAuth 2.1 RS + F1 crash fix + dup-auth fix + 153 tests; 1,043/1,043 pass) and `2b827ea` (Authentik pause scraps). **Do not delete** until Track 1 & Track 2 harvest needed commits. |
| `fix/linear-bearer-auth`      | Stale branch (local + `origin`, 2026-10-07)                        | Obsolete; its ReDoS fix is already on `main`. Delete in Track 1.                                                                                                                                        |

## GHCR & Release Artifact Status

- `v0.4.1`, `stable`, `latest` → `sha256:5bea2600d97622beccd2181e3cace139e5bf4d1f6b25a921a2358355314654d7` (verified anonymous pull 2026-11-30)
- `edge` → advances automatically from trusted `main` CI (`sha-<FULL_MAIN_SHA>`)

## Live Disposable ZimaOS VM State (Observed 2026-11-30)

- **Host OS:** **ZimaOS v1.8.0** (`Generic-x86_64`, `amd64`; upstream stable `1.8.0`,
  `1.8.1-beta1` released 2026-11-23)
- **Deployed MCP container (`compose-3312d0c25fc48cbe`, port `3900`):** Running & healthy,
  currently still at **v0.4.0** behavior (lacks v0.4.1 `mainService` / `containersReadStatus`).
  Update and run full live UAT during Track 1.
- **Read-only smoke check on ZimaOS v1.8.0 (2026-11-30 — ALL PASSED):**
  `get_system_info`, `get_os_update_status`, `get_system_resources`, `list_apps`, `get_app`,
  `get_app_health`, `list_app_containers`, `get_app_logs`, `get_app_compose`,
  `search_app_store`, `get_app_store_details`, `validate_app_compose`.
- **Retained apps on VM:** `compose-3312d0c25fc48cbe` (running), `mcp-test-nginx` (exited),
  `n8n` (`2.22.3`, running, `updateAvailable: false`), `plex` (`1.43.3`, running,
  `updateAvailable: false`).

## Open Security & Maintenance Debts (Track 1 Target)

1. **12 open GitHub Dependabot security alerts** (`npm audit --omit=dev` shows 4 vulnerable
   production packages: `@modelcontextprotocol/server@2.1.0` [2 HIGH, 1 MEDIUM],
   `zod@4.6.5` [1 HIGH], transitive `hono@4.13.9` [5 MEDIUM, 1 LOW] and
   `@hono/node-server@1.19.17` [2 MEDIUM] via `@modelcontextprotocol/node@2.1.0`; plus dev
   `minimatch`).
2. **Unauthenticated DoS crash bug (F1)** open on `main` (`src/http/server.ts:121` uncaught
   `new URL(...)`) + missing duplicate `Authorization` header check — fix ready to port from
   `feat/dual-auth-local` (`4b1bad1`).
3. **Stale Docker base digest:** `Dockerfile` pins `node:22-alpine@sha256:0a7108bf...` from
   2026-10-07.
4. **10 open Dependabot PRs** (`#3, #5, #16, #44, #45, #46, #47, #48, #51, #52`): `#5`
   (TypeScript 7.0.2, CI failing), `#46` (`node:25-alpine`, non-LTS), and `#47`
   (`@types/node@26`) must be closed and ignored in `.github/dependabot.yml`.
5. **Hermes Agent readiness:** 12 of 21 tools lack MCP `annotations` (including 5 read-only
   tools missing `readOnlyHint: true`), `README(.tr).md` lacks the Hermes
   `protocol: stateless` note for modern `2026-07-28` risky approvals, and
   `deploy/zimaos/docker-compose.yml:33` still mentions the removed private `Image-access gate`.

## Local Host Cleanup Pending (Track 2)

- 3 stopped Authentik UAT containers (`zimaos-oauth-authentik-uat-*`), 4 volumes (~89 MB),
  and 48 MB private lab folder under
  `~/.hermes/profiles/zimaos-mcp-server/uat/authentik-uat-20261016-220933`.

## Verified Checks

- **Mocked suite on `main` (2026-11-30, re-verified on `docs/restructure-governance`):**
  Prettier format check, ESLint, strict `tsc` (`tsconfig.json` + `tsconfig.test.json`),
  Vitest mocked suite, production build, and Docker Compose validation.
- **Mocked suite on `feat/dual-auth-local` (`2b827ea`, 2026-11-30):** 1,043 tests across 56
  files passed.
- **Live ZimaOS v1.8.0 check (2026-11-30):** 12 read-only / dry-run MCP tools passed on the
  disposable VM (no live mutations performed).

## Next Concrete Action (Cold-Start Entry Point)

Begin **Track 1 (`v0.4.2`)** from synced `origin/main` (see `PROJECT.md`):

1. Check Nous quota (`AGENTS.md` § Nous Provider Quota Safety) and sync local `main`.
2. Create branch `fix/v0.4.2-security-hermes` from `origin/main`.
3. Port F1 + duplicate-auth fix from `feat/dual-auth-local` (`4b1bad1`), upgrade prod
   dependencies + `node:22-alpine` digest until `npm audit --omit=dev` has 0 vulnerabilities,
   and update `.github/dependabot.yml`.
4. Add complete MCP `annotations` to all 21 tools, add Hermes `protocol: stateless` setup
   guidance to `README.md` + `README.tr.md`, and fix `deploy/zimaos/docker-compose.yml:33`.
5. Run Parent-verified local gates + Docker build, open PR, Squash-merge to `main`, clean up
   stale PRs/branches, and run full live UAT on ZimaOS v1.8.0 before requesting user approval
   to promote `v0.4.2`.
