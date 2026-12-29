# ZimaOS MCP Server v0.6.1

Maintenance release with unchanged 25-tool inventory and default-off mutation permissions.

## Updates

- MCP server/client 2.6.0 and Node transport 2.1.3.
- Transitive Hono 4.13.28 resolves the AWS Lambda adapter Host-header advisory.
  This deployment uses Node HTTP, not the affected Lambda adapter.
- Refreshed digest-pinned Node 22 Alpine build and runtime base.

## Installation

Use the attached digest-pinned Compose asset and replace all credential placeholders.
All mutation permissions default to false. Existing installations can replace only their
image reference with this release's digest while preserving their configuration.

Static bearer authentication remains the default; optional external OAuth and all existing
approval, credential-screening and permission boundaries remain unchanged.
