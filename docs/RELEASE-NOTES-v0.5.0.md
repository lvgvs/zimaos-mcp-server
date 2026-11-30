# ZimaOS MCP Server v0.5.0

v0.5.0 adds optional external **OAuth 2.1 Resource Server** support (dual mode) while keeping static `MCP_AUTH_TOKEN` authentication as the default, first-class mode. The MCP tool surface remains **21 tools** with all five independent default-off `ALLOW_*` mutation gates unchanged.

## What's new

- **Optional external OAuth 2.1 Resource Server (dual mode):** Configure `OAUTH_ISSUER`, `OAUTH_RESOURCE_URL`, and optional `OAUTH_JWKS_URI` / `OAUTH_AUDIENCE` / `OAUTH_CLOCK_SKEW_SECONDS` to verify external HTTPS JWT access tokens alongside `MCP_AUTH_TOKEN`, with RFC 9728 Protected Resource Metadata served at `GET /.well-known/oauth-protected-resource/mcp`.
- **Fail-closed scope intersection:** OAuth requests require `mcp:read` plus the matching mutation scope (`mcp:apps:control`, `mcp:apps:edit`, `mcp:apps:install`, `mcp:apps:uninstall`, `mcp:system:control`) **and** the corresponding deployment `ALLOW_*` flag. OAuth scopes can restrict, never expand, deployment permissions.
- **Principal-bound risky approvals:** Modern `2026-07-28` single-use `input_required` approvals bind `requestState` to the authenticated principal.
- **Static-only default preserved:** Omit all `OAUTH_*` variables to stay in static-only mode; `GET /.well-known/oauth-protected-resource/mcp` returns HTTP `404` and no OAuth surface is exposed.
- **Documentation & Compose template:** Added bilingual [Authentication Guide](https://github.com/lvgvs/zimaos-mcp-server/blob/v0.5.0/docs/AUTHENTICATION.md) (`docs/AUTHENTICATION.md` / `docs/AUTHENTICATION.tr.md`) and `deploy/zimaos/docker-compose.oauth.yml`. Tested with Hermes Agent and OpenWebUI; ChatGPT custom connector compatibility is explicitly noted as unverified.

## Verification

- Hermetic test suite: **1,046/1,046 tests passed** across 56 files (including 153 dedicated OAuth config, JWT/JWKS verifier, HTTP dual-mode, scope intersection, and principal-binding tests), strict TypeScript (`tsconfig.json` + `tsconfig.test.json`), ESLint, Prettier, CodeQL, `npm audit --omit=dev` (0 vulnerabilities), Docker image build, and Compose validation.

## Installation

Use the digest-pinned Compose asset attached to this release and replace every credential placeholder. All five mutation permissions default to `false`. Bearer authentication is mandatory but does not encrypt plain HTTP; use a trusted LAN/VPN or a properly configured HTTPS reverse proxy (HTTPS is mandatory when enabling OAuth).

Promotion reuses the verified trusted-main artifact without rebuilding, preserving provenance and SBOM. Git tags, GitHub Releases, and GHCR readback identify the exact published source and image. See [installation](https://github.com/lvgvs/zimaos-mcp-server/blob/v0.5.0/README.md#zimaos-installation), [authentication guide](https://github.com/lvgvs/zimaos-mcp-server/blob/v0.5.0/docs/AUTHENTICATION.md), [changelog](https://github.com/lvgvs/zimaos-mcp-server/blob/v0.5.0/CHANGELOG.md), and [release contract](https://github.com/lvgvs/zimaos-mcp-server/blob/v0.5.0/docs/RELEASE.md).
