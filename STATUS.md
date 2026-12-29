# Status (Live Snapshot)

- **Updated:** 2026-12-29
- **Repository:** public `lvgvs/zimaos-mcp-server`, Apache-2.0.
- **Active release:** `v0.6.1`, 25 tools (17 read-only, 8 mutating).
- **Release source:** `12b656dcd5c4e7a2fed842e0ab1ce88c41736c06`, Squash PR #90.
- **Published image:**
  `ghcr.io/lvgvs/zimaos-mcp-server@sha256:a5e16ad065680bd89c22eef2c0e6550989abee74077d7ff73a3c159581dc135f`.
  Version tag, stable and latest read back with this identical digest.
- **Release:** https://github.com/lvgvs/zimaos-mcp-server/releases/tag/v0.6.1
- **Compose asset SHA-256:** `27cf3bc71955a1a37d4174c7fc94cc40a88b627c30e607a1fe07209ce020f449`;
  downloaded asset compared byte-for-byte with generated file; Compose validated.

## Verified release gates

- Parent: formatting, lint, production/test TypeScript, 1,200 tests across 60 files,
  build, full/production npm audits (0), Docker build and both Compose configs.
- Independent bounded dependency/base-image review: no blocking findings.
- Exact-source CI `52580198128`, CodeQL `52580197567`, GHCR `52580343898`,
  and release promotion `52580559976`: success.
- MCP server/client 2.6.0, Node transport 2.1.3, Hono 4.13.28; both Docker stages pin
  Node 22 Alpine digest `83d923b3c7447fd998cbada9d918d67f64efc7375a104f4ce681f0e8cd496400`.
- Open Dependabot alerts: 0. Open PRs before publication-record PR: 0 (#85–#89 superseded).

## Live VM (observed 2026-12-29)

- App compose-3312d0c25fc48cbe updated via supported Compose API to exact release digest;
  YAML readback verified. Health HTTP 200, ready:true, version:0.6.1.
- Modern MCP reports 0.6.1, 25 tools with all four boolean annotations each.
- Passed: system info/resources/update notice, apps/detail/health/containers/logs,
  fixture Compose read, self-Compose credential refusal, network interfaces/settings,
  ZeroTier, app usage, Compose dry-run, store search, modern risky-install elicitation
  declined without mutation; legacy read and risky-install fail-closed refusal.
- HTTP unauthenticated/wrong-token 401, unknown/static PRM 404, raw malformed target
  400 without reflection and duplicate Authorization 401 verified.
- Four baseline apps preserved with original states: MCP server, mcp-test-nginx, n8n, plex.
- This is SDK-client live UAT; no new OpenWebUI or Hermes interactive UI test claimed.

## Remaining scope

- Track 1/2/3A/3B complete. Track 3C update_app remains deferred pending authentic
  updateAvailable:true transition; no force=true bypass or extra permission enabled.
- No remaining implementation/release/VM work for v0.6.1.
- User's one-time provider/quota exception applied solely to this release and expires
  at completion/handoff. Future work must reapply normal AGENTS.md quota policy.
- Prior v0.6.0 evidence remains in docs/RELEASE.md and Git history.
