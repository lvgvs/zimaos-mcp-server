# ZimaOS API & Protocol Research (Index)

Authoritative, topic-split technical research for `zimaos-mcp-server`. Every ZimaOS API
endpoint, MCP protocol contract, and external dependency decision is maintained in the
focused topic files below so fresh sessions only load what they need.

## Topic Files

| Topic File                                                                        | Covers                                                                                                                                                                  |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`docs/research/zimaos-core-api.md`](research/zimaos-core-api.md)                 | Auth (`/v1/users/login`), envelopes, `/v2/zimaos/device/info`, `/health`, `/v1/sys/utilization`, `/v2/installer/*`, `/v1/sys/state/restart`                             |
| [`docs/research/app-management.md`](research/app-management.md)                   | `/v2/app_management/compose` CRUD, containers/health/logs, `yaml@2.9.1` risk analysis, App Store v2/v3 discovery & install, Phase 5 `update_app`                        |
| [`docs/research/mcp-transport-and-oauth.md`](research/mcp-transport-and-oauth.md) | MCP SDK v2 (`2026-07-28` + stateless legacy), `input_required` approvals, Hermes Agent interop (`protocol: stateless`, `annotations`), External OAuth 2.1 RS (Option B) |
| [`docs/research/deferred-areas.md`](research/deferred-areas.md)                   | Network Diagnostics (Track 3A revival), App Resource Usage (Track 3B probe), Files (deferred), System Logs & Notifications (deferred/no-go), OS Install (deferred)      |

## ZimaOS Version Compatibility Matrix

| ZimaOS Version | Release Date | Verification Status                                                                                                                    |
| -------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `v1.7.1`       | Pre-Oct 2026 | Full read, mutation, approval, and release UAT completed (v0.1.0 – v0.4.1).                                                            |
| `v1.8.0`       | 2026-10-15   | Installed on disposable test VM. 12 read-only & dry-run tools smoke-verified live on 2026-11-30; full v0.4.2 UAT scheduled in Track 1. |
| `v1.8.1-beta1` | 2026-11-23   | Upstream beta release (not yet installed on test VM).                                                                                  |

## Historical Monolithic Research Archive

The complete verbatim Sept–Oct 2026 research log (2,551 lines, including raw Phase 1–10
captures, migration provenance, and Inspector 2.9.0 notes) is preserved at:

- [`docs/archive/RESEARCH-history-2026-10.md`](archive/RESEARCH-history-2026-10.md)
