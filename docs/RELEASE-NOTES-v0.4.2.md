# ZimaOS MCP Server v0.4.2

v0.4.2 is a security and client-interoperability patch release. The public surface remains **21 tools** with static Bearer authentication and all five independent default-off mutation permissions unchanged.

## Security fixes

- **Malformed HTTP request target hardening:** Wrapped request URL parsing in `src/http/server.ts` so malformed absolute request targets return HTTP `400` (`{"error":"invalid_request"}`) without reflecting input or crashing Node.js before authentication.
- **Duplicate `Authorization` header rejection:** Requests carrying multiple `Authorization` header fields are now rejected fail-closed with HTTP `401` before reaching the MCP handler.
- **Dependency & base-image security updates:** Upgraded `@modelcontextprotocol/server` (`^2.4.0`), `@modelcontextprotocol/node` (`^2.1.2`), `zod` (`^4.6.7`), and transitive `hono` / `@hono/node-server` (`npm audit --omit=dev`: 0 vulnerabilities), and refreshed the pinned `node:22-alpine` base digest.

## Client interoperability & polish

- **Complete MCP tool annotations (21/21):** Every registered tool now advertises explicit `readOnlyHint`, `destructiveHint`, `idempotentHint`, and `openWorldHint` metadata (`13` read-only, `8` mutating), improving compatibility with MCP clients such as Hermes Agent under `trust: untrusted`.
- **Hermes Agent setup documentation:** Added bilingual (`README.md` / `README.tr.md`) guidance for setting `protocol: stateless` so Hermes negotiates modern MCP `2026-07-28` for risky Compose install/edit approvals (`input_required` form elicitation).
- **Maintenance hygiene:** Updated the development Compose template comment and added Dependabot major-version ignore rules to stay on Node 22 LTS.

## Verification

- Hermetic test suite: **893/893 tests passed** across 53 files, strict TypeScript (`tsconfig.json` + `tsconfig.test.json`), ESLint, Prettier, CodeQL, Docker image build, and Compose validation.
- Live ZimaOS v1.8.0 UAT verified `/health` (`0.4.2`), auth/F1/duplicate-header protections, modern `2026-07-28` + legacy stateless MCP negotiation, all 21 tool annotations, all 13 read-only/dry-run tools, bounded `start_app`/`stop_app` lifecycle control, and risky-install fail-closed / elicitation flows.

## Installation

Use the digest-pinned Compose asset attached to this release and replace every credential placeholder. All five mutation permissions default to `false`. Bearer authentication is mandatory but does not encrypt plain HTTP; use a trusted LAN/VPN or a properly configured HTTPS reverse proxy.

Promotion reuses the verified trusted-main artifact without rebuilding, preserving provenance and SBOM. Git tags, GitHub Releases, and GHCR readback identify the exact published source and image. See [installation](https://github.com/lvgvs/zimaos-mcp-server/blob/v0.4.2/README.md#zimaos-installation), [changelog](https://github.com/lvgvs/zimaos-mcp-server/blob/v0.4.2/CHANGELOG.md), and [release contract](https://github.com/lvgvs/zimaos-mcp-server/blob/v0.4.2/docs/RELEASE.md).
