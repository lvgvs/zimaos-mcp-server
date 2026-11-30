# ZimaOS MCP Server

[Türkçe README](README.tr.md)

> **AI development disclosure:** This project was authored using GPT-5.6 Sol, GPT-6 Sol,
> GPT-6.1 Sol, Qwen3.8-27B, Gemini 4 Neon, Opus 5.5, and GLM 5.3 Flash. Human oversight
> has consisted of direction, scope/security decisions, and release decisions; the codebase
> has not been independently reviewed line by line by a human.

Connect AI assistants (such as Hermes Agent or OpenWebUI) to your ZimaOS server over the
Model Context Protocol (MCP) to inspect apps, check system and network health, and—only
when you explicitly allow it—manage applications or restart the host.

```text
MCP client → ZimaOS MCP Server (auth + permissions) → supported ZimaOS APIs
```

Only this server holds your ZimaOS credentials. It does **not** use SSH, shell execution,
the Docker socket, privileged container mode, or direct host file/database access.

**Current release: `v0.6.0`** (25 tools: 17 read-only, 8 mutating). Download the exact
digest-pinned Compose file from [GitHub Releases](https://github.com/lvgvs/zimaos-mcp-server/releases).

## What it can do

- **Monitor apps:** list installed Compose apps, view containers, ports, health checks,
  recent logs, and per-app CPU/memory/network/disk usage.
- **Browse & install from the App Store:** search registered ZimaOS App Store catalogs,
  inspect app metadata, and install supported catalog apps.
- **Manage Compose apps:** start, stop, restart, install from Compose YAML, validate and
  edit existing Compose files, or uninstall apps (preserving config folders by default).
- **Check system & network diagnostics:** read system info, host CPU/memory/storage
  metrics, OS update notices, reported network interfaces, per-interface IPv4/IPv6
  settings, and ZeroTier service status.
- **Stay safe by default:** every write/control action is disabled until you opt in via
  independent `ALLOW_*` flags. Risky Compose installs and edits require explicit user
  approval in modern MCP clients.
- **Flexible authentication:** static `MCP_AUTH_TOKEN` works out of the box. Optional
  external OAuth 2.1 Resource Server (dual mode) is available when you need per-token
  scopes—see the [Authentication Guide](docs/AUTHENTICATION.md).

## Install on ZimaOS

Install directly through ZimaOS's Custom App UI:

1. Open the ZimaOS dashboard and choose **Install a customized application**.
2. Choose **Docker Compose / YAML import**.
3. Download the Compose YAML attached to the latest
   [GitHub Release](https://github.com/lvgvs/zimaos-mcp-server/releases) and paste it in.
4. Replace every `CHANGE_ME_...` placeholder with your ZimaOS credentials and a strong
   `MCP_AUTH_TOKEN` (at least 32 characters).
5. Review the `ALLOW_*` flags (all default to `false` for read-only mode) and click
   **Install**.

The image on GHCR is public—no registry login is needed. The Compose file uses
`host.docker.internal:host-gateway` so the container reaches ZimaOS without host
networking or the Docker socket.

<details>
<summary>Run locally with Docker (optional)</summary>

```bash
docker build -t zimaos-mcp-server:local .
docker run --rm --env-file /path/to/your.env -p 3900:3000 zimaos-mcp-server:local
```

</details>

## Connect an MCP client

Point your MCP client to the Streamable HTTP endpoint:

```text
http://<zima-host>:3900/mcp
```

Send your configured bearer token in the `Authorization` header:

```http
Authorization: Bearer <MCP_AUTH_TOKEN>
```

### Hermes Agent

When connecting [Hermes Agent](https://hermes-agent.nousresearch.com/docs), add
`protocol: stateless` so Hermes negotiates modern MCP (`2026-07-28`) and supports
interactive approvals for risky Compose installs/edits:

```yaml
mcp_servers:
  zimaos:
    url: "http://<zima-host>:3900/mcp"
    protocol: stateless
    headers:
      Authorization: "Bearer ${ZIMAOS_MCP_TOKEN}"
```

For optional OAuth 2.1 setup (verified with Hermes Agent and OpenWebUI; ChatGPT custom
connectors unverified), see [`docs/AUTHENTICATION.md`](docs/AUTHENTICATION.md).

## Configuration

### Required settings

| Variable          | Description                                                       |
| ----------------- | ----------------------------------------------------------------- |
| `ZIMAOS_URL`      | Base URL of your ZimaOS host, e.g. `http://host.docker.internal`. |
| `ZIMAOS_USERNAME` | ZimaOS account used for API access.                               |
| `ZIMAOS_PASSWORD` | Password for that ZimaOS account.                                 |
| `MCP_AUTH_TOKEN`  | Bearer token for MCP clients (minimum 32 characters, no spaces).  |

### Permission flags (all default to `false`)

Enable only the actions you want your assistant to perform:

| Variable               | Allows                                                               |
| ---------------------- | -------------------------------------------------------------------- |
| `ALLOW_APP_CONTROL`    | Start, stop, and restart installed apps.                             |
| `ALLOW_APP_INSTALL`    | Install apps from Compose YAML or the registered ZimaOS App Store.   |
| `ALLOW_APP_EDIT`       | Edit Compose YAML of existing apps.                                  |
| `ALLOW_APP_UNINSTALL`  | Uninstall apps by exact ID (`delete_config_folder=false`).           |
| `ALLOW_SYSTEM_CONTROL` | Request a ZimaOS device restart (interrupts all apps & connections). |

### Optional settings

| Variable    | Default | Description                                                                               |
| ----------- | ------- | ----------------------------------------------------------------------------------------- |
| `PORT`      | `3000`  | Internal HTTP port inside the container (`1`–`65535`).                                    |
| `LOG_LEVEL` | `info`  | Log verbosity: `debug`, `info`, `warn`, or `error`.                                       |
| `OAUTH_*`   | _(off)_ | Optional external OAuth 2.1 Resource Server—see [Authentication](docs/AUTHENTICATION.md). |

See [`.env.example`](.env.example) for a full template. Never commit real credentials.

## Tool reference (25 tools)

All 17 read-only tools work with every `ALLOW_*` flag set to `false`.

### Read-only tools (17)

| Tool                             | What it does                                                                           |
| -------------------------------- | -------------------------------------------------------------------------------------- |
| `list_apps`                      | Lists installed Compose apps with display names and status.                            |
| `get_app`                        | Returns normalized details for one installed app.                                      |
| `get_app_health`                 | Reports available app and container health status.                                     |
| `list_app_containers`            | Lists an app's containers, services, and published ports.                              |
| `get_app_logs`                   | Reads recent app logs (default 100 lines, max 500).                                    |
| `get_app_compose`                | Reads an app's interpolated Compose YAML and SHA-256 fingerprint.                      |
| `get_app_resource_usage`         | Snapshot of per-app CPU, memory, network, disk I/O, and PID usage.                     |
| `validate_app_compose`           | Runs local risk checks and ZimaOS dry-run validation on new Compose YAML.              |
| `validate_app_compose_change`    | Validates proposed edits to an existing app, including risk delta and stale checks.    |
| `search_app_store`               | Searches registered ZimaOS App Store catalogs by keyword.                              |
| `get_app_store_details`          | Returns public metadata for a specific App Store entry.                                |
| `get_system_info`                | Returns a summary of the ZimaOS host (device, OS version, architecture).               |
| `get_system_resources`           | Returns sampled host CPU, memory, and system-disk capacity metrics.                    |
| `get_os_update_status`           | Reads current/latest OS versions, update notice, installer state, and beta status.     |
| `get_network_interfaces`         | Lists reported ZimaOS network interfaces and hardware slots.                           |
| `get_network_interface_settings` | Reads reported IPv4/IPv6 config for one interface (`unavailable` if unsupported).      |
| `get_zerotier_status`            | Reads reported ZeroTier service state (`online`, `offline`, `unknown`, `unavailable`). |

### Mutating tools (8 — disabled by default)

| Tool                                     | Required flag          | What it does                                                          |
| ---------------------------------------- | ---------------------- | --------------------------------------------------------------------- |
| `start_app` / `stop_app` / `restart_app` | `ALLOW_APP_CONTROL`    | Starts, stops, or restarts an installed app.                          |
| `install_app_from_compose`               | `ALLOW_APP_INSTALL`    | Installs an app from Compose YAML (risky configs require approval).   |
| `install_app_from_store`                 | `ALLOW_APP_INSTALL`    | Installs an app from a registered App Store entry.                    |
| `edit_app_compose`                       | `ALLOW_APP_EDIT`       | Updates an app's Compose YAML with fingerprint and risk-delta checks. |
| `uninstall_app`                          | `ALLOW_APP_UNINSTALL`  | Uninstalls an app by exact ID (`delete_config_folder=false`).         |
| `restart_device`                         | `ALLOW_SYSTEM_CONTROL` | Requests a one-shot ZimaOS host restart (never retried).              |

## Security & key limitations

- **Use on a trusted LAN/VPN or behind HTTPS:** the server does not terminate TLS itself.
  Bearer tokens are not transport encryption—never expose plain HTTP directly to the
  internet. OAuth mode requires HTTPS.
- **Least privilege:** ZimaOS credentials are never returned to MCP clients. In OAuth
  mode, token scopes can only restrict—never expand—the deployment's `ALLOW_*` flags.
- **Risky approvals require modern MCP:** risk-increasing Compose installs or edits fail
  closed on legacy clients and require interactive approval on modern `2026-07-28` clients.
- **Reported state vs. completion:** asynchronous ZimaOS actions (`accepted`) do not prove
  completion; network tools report ZimaOS configuration (not proven routing or throughput);
  `get_app_resource_usage` may omit stopped or custom apps; `update_app` is not yet
  implemented.
- **Treat logs & Compose as sensitive:** `get_app_logs` and `get_app_compose` may contain
  secrets generated by your installed apps.
- **Health check:** `GET /health` is an unauthenticated readiness endpoint for Docker
  health checks (returns HTTP 200 when ready, 503 when degraded).

For detailed tool contracts, edge cases, and safety guarantees, see
[`docs/TOOL-USAGE.md`](docs/TOOL-USAGE.md).

## Documentation

- [Releases](https://github.com/lvgvs/zimaos-mcp-server/releases) & [v0.6.0 release notes](docs/RELEASE-NOTES-v0.6.0.md)
- [Authentication & optional OAuth 2.1 setup](docs/AUTHENTICATION.md)
- [Tool usage & safety details](docs/TOOL-USAGE.md)
- [Changelog](CHANGELOG.md) · [Security policy](SECURITY.md) · [Contributing](CONTRIBUTING.md)

<details>
<summary>Development & maintainer references</summary>

Requires Node.js 22 LTS (`>= 22.13.0`):

```bash
npm ci --no-audit --no-fund
npm run format:check && npm run lint && npm run typecheck && npx tsc -p tsconfig.test.json --noEmit && npm test && npm run build
```

Engineering docs: [`PROJECT.md`](PROJECT.md) · [`STATUS.md`](STATUS.md) ·
[`DECISIONS.md`](DECISIONS.md) · [`docs/RESEARCH.md`](docs/RESEARCH.md) ·
[`docs/RELEASE.md`](docs/RELEASE.md)

</details>

## License

Apache-2.0. See [`LICENSE`](LICENSE).
