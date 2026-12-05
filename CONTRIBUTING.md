# Contributing

Bug reports, focused fixes, tests, and documentation improvements are welcome. For new
tools or significant behavior changes, open an issue first to align on scope before
writing code. Small, focused pull requests are easiest to review.

> **Security issues:** Do not open a public issue. Follow [`SECURITY.md`](SECURITY.md).

## Quick start

**Prerequisites:** Git, npm, Node.js 22 LTS (`>= 22.13.0`), and Docker (if changing
packaging or Compose files).

```bash
git clone https://github.com/YOUR_USERNAME/zimaos-mcp-server.git
cd zimaos-mcp-server
git switch -c fix/your-change
npm ci --no-audit --no-fund
```

All automated tests run hermetically against mocks and local HTTP test servers—no ZimaOS
device or credentials are required. Never commit `.env*` files, tokens, or real
credentials.

## Local checks

Run these before opening a pull request:

```bash
npm run format:check
npm run lint
npm run typecheck
npx tsc -p tsconfig.test.json --noEmit
npm test
npm run build
```

Use `npm run format` to apply Prettier formatting. If your change touches Docker or
Compose files, also verify:

```bash
docker build -t zimaos-mcp-server:local .
docker compose -f deploy/zimaos/docker-compose.yml config --quiet
docker compose -f deploy/zimaos/docker-compose.yml -f deploy/zimaos/docker-compose.oauth.yml config --quiet
```

## Engineering & security rules

- **Supported APIs only:** Do not introduce SSH, shell execution, `/var/run/docker.sock`,
  privileged containers, or direct ZimaOS database/internal-file manipulation.
- **Preserve safety boundaries:** Keep MCP auth mandatory, mutation permissions
  independent and default-off (`ALLOW_*`), outputs bounded, errors secret-safe, and
  ambiguous mutations non-retried.
- **Test failure paths:** Add unit/integration tests for invalid inputs, permission
  denials, and upstream errors.
- **Clean-room & licensing:** Cite official ZimaSpace/IceWhaleTech docs or compatibly
  licensed sources for upstream API changes. Do not copy or derive code from
  `IceWhaleTech/ZimaOS-MCP` (unclear reuse license). New dependencies must be
  Apache-2.0 compatible.
- **Documentation parity:** When user-facing behavior changes, update **both**
  [`README.md`](README.md) and [`README.tr.md`](README.tr.md) in the same PR (enforced by
  CI), and keep paired guides under `docs/` aligned.

## Pull requests

1. Push your branch to your fork and open a PR targeting `main`.
2. Describe the problem, your change, any compatibility impact, and the checks you ran.
3. Ensure all required CI checks pass. Maintainers merge via **Squash** only.
