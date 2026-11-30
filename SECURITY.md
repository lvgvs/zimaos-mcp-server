# Security Policy

## Supported versions

Security fixes target the current development line on `main` and its CI-verified images.

Use GitHub Releases and their Git tags to identify published fixes. Publishing a release
does not imply long-term maintenance or backports for older or parallel release lines.
Any maintenance or backport commitment must be explicitly stated.

## Reporting a vulnerability

Please do **not** publish exploit details, credentials, tokens, private Compose contents, or other sensitive material in a public issue.

Use GitHub's private vulnerability reporting flow from the public repository's **Security** tab if it is available.

If private vulnerability reporting is not available, open a minimal public issue asking the maintainer for a private reporting channel. Do not include exploit details in that issue.

A useful private report includes:

- affected version, tag, or commit;
- affected MCP tool or endpoint;
- reproduction steps;
- expected and observed behavior;
- security impact;
- whether the issue can expose ZimaOS credentials, MCP auth tokens, app secrets, host access, or unsafe mutation;
- any suggested mitigation.

## Scope notes

This server can perform privileged homelab operations through supported ZimaOS APIs, so authentication, permission boundaries, secret handling, Compose safety analysis, and mutation retry behavior are security-sensitive.

Known documented limitations are not automatically vulnerabilities, but reports showing that a limitation can bypass an intended security boundary are welcome.

Static MCP bearer credentials are server-level grants, not per-user identities. Optional
OAuth uses an external authorization server; token scopes can only restrict deployment policy.
Default offline JWT verification cannot guarantee immediate per-token revocation. The optional
JWT-plus-introspection profile additionally requires a live authenticated provider check on every
request and fails closed on its failure; protect its separate introspection client secret.
Bearer tokens can be replayed after theft. Use HTTPS, short-lived OAuth access tokens, private credential
storage and provider grant/refresh-token revocation. See the
[authentication contract and rollout status](docs/AUTHENTICATION.md) before deploying OAuth.

See [README.md](README.md) and [PROJECT.md](PROJECT.md) for the documented security model and product boundary.
