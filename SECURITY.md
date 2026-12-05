# Security Policy

## Supported versions

Security fixes are released on the latest `main` branch and current minor release line.
Older release lines do not receive backports unless explicitly announced.

| Version | Supported          |
| ------- | ------------------ |
| `0.6.x` | Yes                |
| `< 0.6` | No (upgrade first) |

## Reporting a vulnerability

**Do not publish** exploit details, credentials, tokens, or private Compose files in a
public issue or pull request.

1. Use GitHub's **Private Vulnerability Reporting** under the repository's **Security**
   tab.
2. If private reporting is unavailable, open a brief public issue requesting a private
   channel without including exploit details.

Please include in your private report:

- Affected version, tag, or commit SHA
- Affected MCP tool, HTTP route, or configuration mode
- Clear reproduction steps (expected vs. actual behavior)
- Security impact (e.g., credential/token exposure, auth or permission bypass, unsafe
  mutation)
- Suggested fix or mitigation, if any

## Security boundaries & scope

This server mediates access to a ZimaOS host through supported APIs. Authentication,
`ALLOW_*` permission gates, OAuth scope intersection, secret redaction, Compose risk
analysis, and single-shot mutation handling are all in scope.

### Deployment assumptions to keep in mind

- **Transport security:** The server does not terminate TLS. Deploy on a trusted LAN/VPN
  or behind an HTTPS reverse proxy (HTTPS is required for OAuth mode).
- **Bearer token model:** Static `MCP_AUTH_TOKEN` grants server-level access. In optional
  OAuth 2.1 dual mode, token scopes can only restrict—never expand—deployment `ALLOW_*`
  flags. Default offline JWT verification relies on short-lived tokens rather than
  per-request revocation; enable `OAUTH_TOKEN_PROFILE=jwt-introspection` if live RFC 7662
  revocation checks are required (see [`docs/AUTHENTICATION.md`](docs/AUTHENTICATION.md)).
- **Documented limitations:** Known limitations in [`README.md`](README.md) and
  [`docs/TOOL-USAGE.md`](docs/TOOL-USAGE.md) (such as app-generated secrets inside app
  logs) are not vulnerabilities unless they allow bypassing an intended security boundary.
