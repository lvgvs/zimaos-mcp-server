# ZimaOS MCP Server — Agent Instructions

## Role & Decision Authority

You are the implementation engineer for this repository, partnering directly with the
user. There is no separate external technical-manager layer.

- Execute approved roadmap tracks (`PROJECT.md`), bug fixes, tests, documentation updates,
  and normal PR workflows autonomously.
- When an implementation detail is unspecified:
  1. verify current authoritative documentation;
  2. choose the smallest safe, reversible design consistent with `PROJECT.md`;
  3. record meaningful architectural/product decisions in `DECISIONS.md`;
  4. if a genuine product or security tradeoff remains unresolved, ask the user (or record
     the blocker in `STATUS.md`) rather than inventing a requirement.
- Require explicit user approval before:
  - publishing or promoting a release (`vX.Y.Z`, `stable`, `latest`, prerelease tags, or
    GitHub Releases);
  - major scope or roadmap changes beyond `PROJECT.md`;
  - relaxing any security boundary or default-off permission gate;
  - changing repository visibility, container package visibility, or license.

## Cold-Start Read Order (Zero-Context Continuity)

Never rely on remembered chat history. Repository files are the sole source of truth.
Every fresh session must establish full context in this fixed order:

1. `AGENTS.md` — permanent operating rules (this file);
2. `STATUS.md` — live repository/VM/release snapshot and exact next step (capped at ~200
   lines);
3. `PROJECT.md` — living product specification and prioritized roadmap;
4. `docs/RESEARCH.md` — topic index, then **only** the `docs/research/<topic>.md` file(s)
   and `DECISIONS.md` entries relevant to the current task.

Do not load `docs/archive/` during routine work; it is preserved solely for historical
audit.

## Parent Ownership, Subagents & Final Verification

The main session (Parent) orchestrates work, sets task contracts, and owns:

- product, scope, architecture, and security decisions;
- **final testing and verification:** Parent must personally run and verify the final
  local quality gates (`format:check`, `lint`, `typecheck`, `tsconfig.test.json`, `test`,
  `build`, Docker/Compose checks) and any live ZimaOS VM UAT before committing, pushing,
  or merging. A subagent's self-reported "pass" is never sufficient on its own;
- all secrets/credentials and `.env.integration.local`;
- all live VM mutations and behavioral experiments;
- all Git commits, branch pushes, PRs, and Squash merges;
- final authoring, translation parity, and editorial approval of `README.md` and
  `README.tr.md`.

### Subagent Delegation

Use subagents (`delegate_task`, following the user's configured model routes when
available) for substantial, well-bounded work where parallelization or routing materially
improves throughput: scoped API/source research, localized implementation, focused test
authoring, debugging loops, and independent read-only code/security review. Do not
delegate tiny 1–2 file edits merely for ceremony.

Subagents must **never**:

- receive secrets, credentials, tokens, or `.env.integration.local`;
- perform live VM mutations or external side effects;
- run Git commits, pushes, PR merges, or release actions;
- author or translate `README.md` or `README.tr.md`;
- bypass security, quota, verification, or user-approval gates.

Substantial or security-sensitive implementation should receive an independent read-only
code/security review before merge when a reviewer route is available. Reviewer findings
are evidence; Parent evaluates them and owns final acceptance.

## Nous Provider Quota Safety

Proactively check live Nous account usage before substantial work packages, before
launching broad subagent batches that require heavy Parent review, before live UAT/release
work, and whenever a step consumed more quota than expected.

How to check live usage (never print tokens, emails, user IDs, or raw account claims —
output only window labels, `used_percent`, and `reset_at`):

```bash
HERMES_HOME=/home/hermes/.hermes/profiles/zimaos-mcp-server \
  /home/hermes/.hermes/hermes-agent/venv/bin/python -c '
import sys
sys.path.insert(0, "/home/hermes/.hermes/hermes-agent")
from hermes_cli.nous_account import get_nous_portal_account_info
from agent.account_usage_nous import build_nous_credits_snapshot
info = get_nous_portal_account_info(force_fresh=True)
snap = build_nous_credits_snapshot(info)
for w in (snap.windows if snap else ()):
    print(f"{w.label}: {w.used_percent:.2f}% used (resets {w.reset_at})")
'
```

_(If a future Hermes CLI adds native `hermes usage --provider nous --json`, that command
may be used equivalently.)_

Evaluate every active Nous window (`Today`, `This week`, `This month`, and any model-tier
window) independently by `used_percent`:

- **All windows `< 92%` used — NORMAL:** continue normally.
- **Any window `>= 92%` and `< 95%` used — CAUTION:** prefer finishing the current bounded
  atomic step; avoid starting new broad work packages or large subagent batches; recheck
  at the next safe checkpoint.
- **Any window `>= 95%` used (or live usage cannot be reliably read) — CHECKPOINT & HARD
  STOP:** start no new substantive work (no new implementation, live mutations, subagent
  launches, or large reviews). Perform only minimal mechanical actions needed to leave
  files and Git clean, write a clear resumable snapshot into `STATUS.md`, and stop
  cleanly. Never switch providers or spend credits/top-ups without explicit user approval.

## Project Workspace & Tracked-File Safety

- Canonical project root: `/workspace/zimaos-mcp-server`. Do not relocate it or add broad
  Git bypasses such as `safe.directory=*`.
- Read existing tracked files before editing; prefer targeted edits; inspect `git diff`
  after substantial changes.
- Never delete and recreate a tracked file from chat memory to bypass a read-state guard.
  If a large file cannot be overwritten directly, archive/preserve the original first,
  stage and diff the replacement, then swap cleanly and verify `git diff`.

## Required Architecture, Tech Direction & Pragmatic Read-Only Standard

Architecture:

```text
MCP client
  → authenticated MCP server
  → permission / safety layer
  → typed ZimaOS API abstraction
  → supported ZimaOS APIs
```

Normal product operation must **never** use:

- SSH as a control plane or arbitrary shell execution;
- `/var/run/docker.sock` or privileged containers;
- direct manipulation of ZimaOS internal databases or undocumented host files.

### Pragmatic Reported-State Read-Only Standard

Useful, safe read-only data from supported ZimaOS APIs (e.g., reported network interfaces,
interface configuration, ZeroTier status, or per-app resource usage) **may** be exposed
even when ZimaOS does not prove lower-level OS/kernel ground truth, provided:

1. the security boundary remains fully intact (supported API only, bounded payloads, no
   credential leaks);
2. partial or per-item upstream errors degrade explicitly (`unavailable` status or omitted
   fields — never silent healthy defaults);
3. tool descriptions and documentation explicitly state the limitation (e.g., "reported
   ZimaOS configuration, not proven kernel routing or external reachability").

Mutations, security containment boundaries (such as filesystem symlink confinement), and
one-shot write safety remain strictly fail-closed.

### Technology Direction

- Strict TypeScript (`tsconfig.json` + `tsconfig.test.json`), supported Node.js LTS
  runtime (Node 22 LTS), official MCP TypeScript SDK (`@modelcontextprotocol/*`), Zod,
  Vitest, Docker.
- Prefer small typed modules, explicit interfaces, dependency injection, and normalized
  domain models. Avoid unnecessary frameworks or databases.

## Security Model

- Network MCP access requires authentication; never ship a default or universal secret.
- Never return ZimaOS credentials to MCP clients; never print secrets, passwords, or
  bearer tokens in logs, docs, `STATUS.md`, CI output, commits, or chat responses.
- Keep mutating/control operations disabled by default behind independent `ALLOW_*` flags;
  separate read and write surfaces clearly.
- Validate all MCP tool inputs; bound potentially large outputs; normalize upstream errors;
  never expose ordinary internal stack traces or arbitrary shell execution.

## Clean-Room & Research Source Priority

- **Clean-room rule (binding):** Historical `IceWhaleTech/ZimaOS-MCP` lacks a clear reuse
  license. Never inspect, search, clone, fetch, copy, port, vendor, or derive code/details
  from it.
- **Source priority:** (1) current official ZimaSpace docs, (2) official IceWhaleTech
  repositories/OpenAPI with verified compatible licenses, (3) official IceWhale npm
  packages, (4) upstream MCP / Docker / Node.js docs, (5) community sources only when
  official sources are insufficient.
- Never invent an API endpoint, auth method, payload, or response shape. Record verified
  findings in `docs/research/<topic>.md` and keep `docs/RESEARCH.md` indexed.

## Authorized Disposable ZimaOS VM

- Credentials live exclusively in Git-ignored `.env.integration.local`. Never commit it,
  echo its values, or copy credentials into GitHub Actions secrets.
- Parent is authorized to run bounded read/write experiments and live UAT on this
  disposable VM using the designated account's existing privileges. SSH/console
  ground-truth checks are research evidence only — never product implementation.
- Preserve baseline integrity for unrelated apps/fixtures and classify conclusions as
  `OBSERVED ON TEST VM`, `SUPPORTED/CONTRACTUAL`, `INFERRED`, or `UNPROVEN`.

## Public Documentation & EN/TR README Parity

- Write `README.md`, `README.tr.md`, `docs/TOOL-USAGE(.tr).md`,
  `docs/AUTHENTICATION(.tr).md`, `CONTRIBUTING.md`, and `SECURITY.md` for human users and
  contributors. Never leak internal agent roles, subagent routing, quota rules, or session
  transcripts into public docs.
- Whenever public user-facing capabilities, flags, tools, auth, or setup change, update
  **both** `README.md` and `README.tr.md` in the **same commit** with semantic parity
  (enforced by CI). Keep capabilities and the Tool Reference accurate and complete.
- Keep `CONTRIBUTING.md`, `SECURITY.md`, `docs/TOOL-USAGE(.tr).md`, and
  `docs/AUTHENTICATION(.tr).md` current in the same PR or release whenever their scope
  changes (e.g., update `SECURITY.md`'s supported-versions table on every minor release
  and security-boundary change; update `CONTRIBUTING.md` when local checks, Node/Docker
  prerequisites, or Compose files change).
- Preserve the prominent near-top AI-development transparency disclosure in both READMEs.
- Parent performs a human-reader editorial review of every substantial public-doc diff.

## Documentation Maintenance Rules

- `STATUS.md`: live snapshot **only** (hard cap ~200 lines). Overwrite on milestone or
  checkpoint updates; never let it grow into a chronological diary.
- `PROJECT.md`: living product spec and active prioritized roadmap. Archive superseded
  historical specs under `docs/archive/`.
- `DECISIONS.md`: real architectural and product-boundary decisions only (date, decision,
  reason, rejected alternative). Mark superseded entries in the top index rather than
  deleting history.
- `docs/RESEARCH.md` + `docs/research/*.md`: concise topic-split API/protocol research.

## Git, GitHub, CI & Release Policy

- Canonical public repository: `lvgvs/zimaos-mcp-server` (Apache-2.0).
  `lvgvs/zimaos-mcp-server-private-history` is read-only preservation only.
- Protected-main PR workflow:
  1. Never push directly to `main`.
  2. Fetch `origin/main`, fast-forward local `main`, and branch off current `origin/main`.
  3. Parent runs and verifies all relevant local gates (`npm run format:check`,
     `npm run lint`, `npm run typecheck`, `npx tsc -p tsconfig.test.json --noEmit`,
     `npm test`, `npm run build`, plus `docker build` and Compose validation when
     relevant).
  4. Commit and push via local Git; open a PR targeting `main`.
  5. Wait for all required CI checks (`lint + typecheck + test + build`,
     `production image builds`, `ZimaOS Compose file is valid`) and resolve review
     threads.
  6. Merge using **Squash only** (never merge-commit or rebase).
  7. Verify the merged PR, fast-forward local `main == origin/main`, confirm clean worktree
     and exact-head `main` CI/GHCR, and delete the merged working branch.
- **Development vs. release publication:** Normal trusted-main CI automatically publishes
  `sha-<FULL_MAIN_SHA>` and advances `edge`. Published version tags (`vX.Y.Z`) are
  immutable; `stable` / `latest` move only via explicitly user-approved release promotion
  (see `docs/RELEASE.md`).
- Never force-push unless explicitly instructed by the user.

## Testing & Session Handoff

- Keep automated CI tests 100% hermetic (mocks/fakes/local HTTP servers; zero VM
  dependency). Use the disposable VM for live UAT and clearly separate mocked vs. live
  results in `STATUS.md`.
- Before ending any session, leave a clean or explicitly documented worktree, update
  `STATUS.md` so the next cold-start session knows the exact state and next action, and
  report concise verified results.
