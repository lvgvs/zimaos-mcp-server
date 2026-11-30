> **ARCHIVED HISTORICAL RECORD (2026-11-30):** Preserved chronological execution
> log from Sept–Oct 2026. For the live repository snapshot, read
> [`STATUS.md`](../../STATUS.md).

# Status

## Current release line — v0.4.1

The manager accepted application-read candidate `c80d5670c655c54e5c0e517853d2d90a88d26402` and
authorized parent-only protected delivery and the v0.4.1 patch release. Feature
[PR #41](https://github.com/lvgvs/zimaos-mcp-server/pull/41) was Squash merged at
`5030e939a34102468cfcbbf951c7e7258a4f115d`; its tree equals the checked accepted candidate.
All required exact-head CI checks passed; no review threads were unresolved.

- **PUBLISHED / COMPLETE.** Release preparation [PR #42](https://github.com/lvgvs/zimaos-mcp-server/pull/42)
  was Squash merged at `aa4dd80ee45919442c02a3a2321dee285c5b0788`, the immutable release source.
  Annotated tag object: `81df6d5bf156f9d5864540749bbc57df54319442`. Package/lockfile version 0.4.1;
  public tools remain 21. Current reconciliation branch: `docs/v0.4.1-publication`; Git owns its
  containing commit and final canonical-main identity, not this immutable release-source SHA.
- No new tool, permission, request path or write capability; no future-phase work. Resource,
  version/origin/launch/recovery leads remain deferred. All five mutation flags stay default-off.
- Exact release gates passed: 890 mocked tests/53 files, formatting/lint/production-test strict
  types/build/Docker/Compose/docs/privacy/Gitleaks and full/production audits (zero vulnerabilities).
  Required exact-head PR/main CI and CodeQL passed; zero unresolved review threads.
- Anonymous pull and exact-digest non-root local container UAT against the designated VM passed:
  four existing apps, independent same-response naming/main-role/health projections, modern/legacy
  MCP, version 0.4.1, 21 tools, authentication and malformed/default-off denials. All five flags
  explicitly false; successful pass 37 GETs/two auth POSTs, zero non-auth mutations. Protected
  Compose/configuration/container projections matched before/after and the accepted baseline.
  Temporary container/relay/env removed. Multi-service/failure cases remain mock-proven; no fresh
  VM UI import or dangerous failure induction is newly claimed. Initial baseline-only harness
  stopped on undefined-versus-omitted JSON fields: 18 GETs/one auth POST, zero mutations; corrected
  serialization comparison retains real configuration-change detection, with failure evidence saved.
- Release image `sha256:5bea2600d97622beccd2181e3cace139e5bf4d1f6b25a921a2358355314654d7` was
  tested before tagging, then promoted without rebuilding; anonymous v0.4.1/stable/latest match.
  Source/revision labels, subject-bound SLSA v1 and SPDX SBOM verified. Promotion run 38449133578 passed.
- GitHub Release ID 412002152; Compose asset `zimaos-mcp-server-v0.4.1-compose.yaml`, ID 637942102,
  SHA-256 `4a9d0b87f86ff17394dd1ae68b8b1d098b6af2b62594ff640c3cf1aea0110b4d`. Published body
  matches committed notes and anonymous asset bytes match locally validated digest-pinned YAML.
  Credential placeholders and all default-off flags retained. v0.4.0 tag/Release/assets/digest
  unchanged. This docs-only reconciliation does not change any release identity or stable alias.
- No blocker, manual cleanup or new architecture decision. Next action: manager review; STOP,
  with no OAuth/other phase authorization. Final remote/main/branch-cleanup state is in the handoff.
- Phase 5 ON HOLD; Phase 9 COMPLETE/research-only; Phase 10 research complete/implementation deferred.
  No children or delegated review; no new roadmap work after release without manager authorization.

## Historical state — application-management continuation, local only

**LOCAL IMPLEMENTATION COMPLETE / READY FOR MANAGER REVIEW.** The existing Phase 1 application
surface now resolves bounded localized names, exposes optional declared main-service metadata and
container roles, and distinguishes failed health container reads from successful empty results.
No artificial product family, new tool, input, permission, endpoint or later phase.

- Repository: https://github.com/lvgvs/zimaos-mcp-server.
- Branch: `feat/app-management-local`; canonical/start baseline:
  `15384a1e2bc2a0b86eb49730951a82188cfa1ef7`; clean main recovered before branch creation.
- Starting quota remaining: session 71%, weekly 93%, NORMAL; later checkpoints apply the permanent
  independent-window rules. Baseline version 0.4.0/public and local tools 21.
- Read-only extensions/new tools and sufficiently defensible app mutations are authorized locally,
  subject to evidence, existing permissions/approvals, bounds and parent contract acceptance.
- Manager override stopped `deleg_44404ed0` (interrupted; no unfinished output accepted) and
  prohibited further children for this phase. Earlier Qwen metadata source/tests were retained
  only after Sol review, isolated guard corrections and actual validation. The remainder—code,
  tests, security hardening, self-review, UAT, paired README documentation and Git—was parent-only.
  There is no independent-child review claim; initial incomplete research/rejected guard claims
  remain historical private evidence, not accepted findings.
- The guarded fresh research pass completed: 20 API GETs, three public GETs, one auth POST, zero
  non-auth write methods. Four-app configuration hashes/container identity/state/publisher
  before/after equality and journal counts were independently checked. Localized title maps and
  configured main metadata were observed; only one sampled container exposed nonempty health.
  No sacrificial fixtures or cleanup; this is research, not implementation UAT.
- Served v1.7.1 index/root/app SDK hashes are preserved. Same-name client facades/base overrides
  still require namespace-specific interpretation; no resource endpoint was called or accepted.
- Selected contract is in DECISIONS and private approved-contract evidence: no new inputs,
  permissions, endpoints or tools; preserve existing payloads/semantics with bounded optional
  metadata and explicit container-read failure. Do not invent runtime-primary/origin/version claims.
- New localized labels/main-service names exclude configured password/access-token matches,
  including percent-escaped UTF-8. Existing plain-string behavior and other container fields remain
  unchanged. Four touched tools have explicit read-only/non-destructive/idempotent/open-world hints.
- Final local gates: locked dev install; lint; production/test strict typechecks; **890 tests in
  53 files**; production build; production npm audit (zero vulnerabilities) PASS. Docker production
  image build and read-only/network-disabled Node 22 compiled-metadata smoke PASS; deployment
  Compose validation PASS. Formatting, Markdown/render/link/anchor and bilingual inventory review,
  configured-secret/private-value checks and staged Gitleaks PASS. All 19 input-schema expressions
  match baseline. No dependency, version, workflow, permission or deployment-input change.
- Parent compiled HTTP VM UAT PASS for all four existing apps: modern pinned and legacy protocols,
  authentication denial, inventory/annotations, independent metadata/role comparison, health-read
  markers and malformed-input/default-off denial. All five mutation flags off. Each pass: 42 GETs,
  two auth POSTs, zero non-auth mutations. Final credential-screened pass and earlier pass both
  matched protected configuration hashes/container identity/state/publishers before/after and
  against the retained research baseline. Combined phase traffic: **107 GETs/five auth POSTs**,
  zero non-auth mutations; no fixture, SSH, disruption or cleanup. This is sampled protection,
  not exhaustive host-wide integrity. Multi-service and failed-read paths are mock-proven only.
- Local image: `zimaos-mcp-server:app-details-local`; unpublished, not a stable/GHCR artifact.
  README English/Turkish capability/reference/usage sections distinguish development-source
  refinements from published v0.4.0 and retain prominent AI disclosure.
- Preparation HEAD before the implementation checkpoint: `cc249ec6b42705261dd906388478344f67b24282`;
  gates exercised that worktree plus its local implementation diff. The containing local Git
  checkpoint's exact final SHA is in the handoff/private receipt (no self-referential status commit).
  No implementation blocker. Resource/version/origin/launch/mutation leads remain deferred for
  insufficient supported contracts, not hidden as delivered features. Next action: manager review
  of this local candidate; publication or another phase requires separate authorization.
- No push/PR/merge/GHCR/edge/stable/latest/version/tag/Release action. Phase 5 ON HOLD; Phase 9
  COMPLETE / research-only; Phase 10 research complete to current evidence boundary / implementation
  deferred. Their reopening and all separate future roadmap work remain out of scope.

## Historical state — Phase 10 research closure

**RESEARCH COMPLETE TO CURRENT EVIDENCE BOUNDARY / IMPLEMENTATION DEFERRED.** No defensible
per-path read-only Files contract was established: controlled links crossed the intended subroot,
and supported atomic rooted/no-follow or equivalent containment authority remains unproven.
No Files implementation, write capability or new permission; local/public inventory remains 21.
Research findings, source distinctions and unresolved questions are durable in RESEARCH.

- Repository: https://github.com/lvgvs/zimaos-mcp-server.
- Preparation branch: `feat/files-read-local`; accepted local closure checkpoint:
  `4b7502a0d186c497fb3349ce0647cf6f4589d398`. Exact PR/check/merge/main identities are verified
  in the delivery handoff and private receipt rather than embedded as a self-referential SHA.
- Closure was Sol-only. No broad research or settled experiment was repeated. An imported helper
  unexpectedly added a read-only storage/baseline preflight; its traffic and refreshed artifact
  provenance are recorded privately, not omitted from totals.
- Confirmed sacrificial cleanup: 18 harmless regular files, two controlled links and three
  directories removed by exact-name operations; both research roots independently verified absent.
  Three older recorded setup paths are also absent. Two failed local command-print helpers removed;
  meaningful private evidence and research scripts retained. No uncertain target was deleted.
- Privacy cleanup redacted one historical private credential echo while retaining its non-secret
  permission evidence. No credential copy is retained in Phase 10 evidence; configured-secret and
  pattern scans are both required, not treated as interchangeable guarantees.
- Fresh before/after four-app inventory, YAML fingerprints, container identities/state/attachments
  match the retained baseline; all four tracked configuration hashes match. Retained non-Phase 10
  apps/fixtures remain unchanged in that sampled comparison. Unrelated mutation traffic is zero;
  no claim of exhaustive host-wide state verification.
- Closure traffic: 28 GETs, three auth POSTs, two SSH observations, one SSH cleanup action;
  no Files API or unrelated mutation. Cumulative Phase 10: 201 GETs, 17 auth POSTs, 10 authorized
  Files API mutations, 14 SSH observations, three fixture actions; unrelated mutations zero.
- Documentation formatting, Markdown parse/render/link checks, privacy/private-value checks,
  inventory/input-equality checks, diff-check and staged Gitleaks PASS. Private evidence Gitleaks
  and complete-document/configured-secret comparisons PASS after the historical echo redaction.
  Results and exact checkpoint identity are recorded in the final handoff/private receipt.
  Prior regression evidence remains 844 mocked tests/48 files plus lint/types/build PASS;
  no runtime/build/Docker/UAT rerun in this docs-only closure because inputs are unchanged.
- The cumulative delivery changes only AGENTS/PROJECT/STATUS/RESEARCH. AGENTS carries the previously
  authorized permanent designated-disposable-VM behavioral-research policy, preserved unchanged
  from the accepted local checkpoint. Runtime/tests/config/dependencies, both READMEs, tool
  reference, Docker/Compose and release inputs are unchanged; public inventory remains 21.
- Parent-only docs/policy GitHub delivery is authorized under the protected Squash workflow and
  exact-head CI/review-thread gates. Ordinary trusted-main development SHA/edge publication may
  follow automatically; v0.4.0/version artifacts/stable/latest/Release remain unchanged. No new VM
  experiment, credential rotation, Files implementation or later phase is authorized.
- Phase 5 ON HOLD; Phase 9 COMPLETE / research-only. Files code remains deferred until materially
  new authoritative/version-applicable containment evidence; writes require separate scope.

## Historical execution — Phase 10 interruption checkpoint, local records only

Manager stopped behavioral research after provider `invalid_request` / `cyber_policy` refusal at
model inference, before the next tool dispatch. No result from the refused request, no retry/bypass/
model switch/child. Archive/fixture helpers were prepared but not executed. Current task only
preserves local records/docs; no new VM/SSH/API/browser/behavioral or live preservation check.

Completed beforehand: matching four-app YAML/config/container baseline; non-root SSH connection
with storage write denial; physical storage and `/DATA` one-item listings200; AppData metadata200;
display alias and `/etc` listings400 security_policy_blocked; one POST folder200 with SSH-confirmed
mode0755/root-owned new directory. Failed SSH setup exit1 has UNKNOWN partial effects; directory
retained, not destructively cleaned up. Post-experiment protected apps/retained fixtures/config
and current sacrificial state UNKNOWN from existing records, not claimed unchanged.

Continuation26 GET/3auth/1Files API mutation; cumulative123 GET/8auth/1Files API mutation/0unrelated
API mutations. Two SSH observations and one failed fixture-setup attempt counted separately.
Traversal/links/content/pagination/upload/conflict/delete/Trash/task lifecycle and final cleanup/
preservation incomplete. RESEARCH preserves successes/failures/source corrections/provider boundary
and gap classifications; private evidence/phase10 preserves original journals and closure receipt.
Scope remains parent-only RESEARCH / INCOMPLETE / INTERRUPTED; no public Files contract, runtime
implementation or permissions; tools21/v0.4.0 unchanged. Authorized AGENTS VM-policy retained in
this local checkpoint. Docs formatting/parse/local rendering/link/diff/privacy checks passed;
staged-secret result is in the final handoff/receipt. No runtime/build/Docker/UAT rerun.
No publication/main change or next phase. Phase5 ON HOLD; Phase9 COMPLETE. Final SHA is the
containing checkpoint in Git/private receipt; final gate results in handoff.

### Historical behavioral-research kickoff

Starting `feat/files-read-local` at `ced98c1460b1b55de884e8670c88dc43aa0aedca`, preserving authorized
dirty AGENTS VM-policy update. Manager permits sacrificial Files mutations and SSH observation;
product architecture/clean-room/license requirements remain unchanged. No children, runtime Files
implementation or publication. Establish protected baseline before experiments, preserve each batch
and count intended Files/API and SSH fixture operations separately from unrelated mutations.
Source/metadata research below is accepted baseline, not to be repeated without a specific need.
Behavioral experiments and disposition pending; no positive safety guarantee claimed at kickoff.

## Historical source-only checkpoint closure

## Historical execution — Phase 10 parent-only source research checkpoint closure (2026-10-12)

Resumed `feat/files-read-local` at `00ced76fbb63a5fdfc4fdba338a5d5f215488975`; three dirty
PROJECT/STATUS/RESEARCH edits preserved. Pre-timeout research was incomplete: upload destination
and final required-category audit remained, not just reporting. Normal quota at recovery (session
69%/weekly35% remaining). No children, no restart of completed research and no runtime implementation.
New explicit read-only authorization resolved saved plaintext `cM` initialization to
POST `/v2_1/files/file/uploadV2`; original blocked command was not run/retried/bypassed. Parent audited
the original category breadth and recorded unsupported/unsafe-to-test guarantees as gaps. No new
VM call: aggregate remains 97 GETs/five auth POSTs/zero non-auth mutations, last all-four protection
comparison preserved; no new comparison/UAT claim. No fixture created or file mutation attempted.

**Final disposition KEEP RESEARCH ONLY / NEED MORE AUTHORITATIVE EVIDENCE BEFORE IMPLEMENTATION.**
Canonical roots/containment/symlink escape/sensitive boundaries remain materially unproven; no
secure public contract, File tool, placeholder, new permission or local runtime prototype. Local/
published inventory of 21 and v0.4.0 unchanged. Root/path/upload/overwrite/delete/Trash security matrix,
write/control leads, failures/rejected interpretations and concrete reopening conditions persist
in RESEARCH; complete parent audit and raw provenance remain private. No phase completion declared.
Scoped docs formatting, Markdown parse/render review, relative-link/anchor, inventory, diff and
privacy/private-value checks passed. Staged Gitleaks and the containing local checkpoint identity
are recorded in the final handoff; no full runtime/build/UAT rerun because inputs are unchanged. Canonical
main remains `ee59b27989bc64196c3bd922d9381f2ff61c0473`. No push/PR/merge/image/tag/Release/version/
deployment change. Phase 5 ON HOLD; Phase 9 COMPLETE; Phase 10 RESEARCH / LOCAL CHECKPOINT ONLY.

### Historical pre-timeout draft checkpoint

**Parent disposition KEEP RESEARCH ONLY.** No coherent useful safe file read contract established:
raw paths/UI aliases do not prove server root/symlink containment, sensitive app-data separation,
root grants or snapshot behavior. No rootless metadata placeholder or speculative file tool delivered.
Published/local inventories remain 21; no source/tests/permissions/dependencies/version/deployment/
workflow/public README changes. Files base `/v2_1/files` independently confirmed; current Files UI
has cursor pagination (older dashboard client sfz), encrypted-folder controls, share permissions,
partial-conflict restore expectations and a different raw multipart-upload flow. Unknown backend
guarantees are explicit, not erased. Full write/control handoff persists in RESEARCH; policy undecided.
Complete guarded research traffic: **97 GETs/five auth POSTs/zero active diagnostics/non-auth mutations**;
all four apps/retained fixtures compared unchanged, including reconciliation of failed static captures.
No arbitrary file/system path, file content, unsafe traversal/symlink, thumbnail, metadata POST,
upload-check or write call; static JS only, never UI execution. No read implementation/UAT candidate.
Repository gates and exact local commit identities are recorded in the final handoff; normal public
v0.4.0 release/development artifacts remain untouched. Main/origin stay at the kickoff baseline.
Only PROJECT/STATUS/RESEARCH change locally on `feat/files-read-local`. No push/PR/merge/publication.
Next manager choices: delivery of research, any future privileged file scope and later write authority/
approval—not routine evidence-based deferrals. Phase 5 ON HOLD; Phase 9 COMPLETE; Phase 10 remains
RESEARCH / LOCAL CANDIDATE ONLY, not declared manager-complete. No later phase or v0.5.0.

### Historical Phase 10 progress checkpoints

Manager authorizes broad supported API/root/path/read/write research followed automatically by
only justified useful safe LOCAL read-only implementation. No names/count fixed; no file-read
permission, no assumed write flag/model, no write execution/implementation or publication.
Started clean/synchronized `ee59b27989bc64196c3bd922d9381f2ff61c0473`;
local branch `feat/files-read-local`, main/origin unchanged, integration secret file ignored.
Initial quota NORMAL (session 76% / weekly 41% remaining). Read current permanent/project/state/
research policies; preserved baseline is 21 tools/v0.4.0 and 844 tests/48 files. No Phase 10 test/UAT
or runtime change. Fresh app/fixture baseline and after comparison now verify all four protected apps
unchanged against initial/prior captures. First static index selector failed after 10 GETs/one auth;
separate corrected 23-GET/one-auth pass completed; reports preserved, aggregate 33 GETs/two auth POSTs,
zero active diagnostics/non-auth mutations. Current public file SDK captured; no file target read yet.
Parser failure is not API absence. First public-source child report read/reviewed: 21 calls but
elapsed bound exceeded; missing root/base/containment/body semantics prevent acceptance of a read
contract. Parent verified exact official package spelling, first-party Git HEAD and current constructor
contexts; provisional read/write route leads and rejected inferences persist in RESEARCH. Follow-up
is bounded to current root/base/request semantics; no tool names, runtime, read flag or write model chosen.
Follow-up inspected: exact Files base `/v2_1/files` confirmed; backup-base, absent-upload and JSON/query
claims corrected, not accepted wholesale. Fixed storage/module metadata reads returned 200 and
preserved all four apps/fixtures; no opaque containment root proved. Root metadata uses an absolute
path outside logical `/DATA`; stats return device strings, not capacity. Aggregate 54 GETs/three auth
POSTs/zero non-auth mutations. Current file-UI entry was discovered through supported module metadata;
bounded static capture is next, not arbitrary file content or a write. No runtime decision yet.
Record source classes, containment, sensitivity, read bounds and full write/conflict/Trash/recovery
leads durably before deciding contracts. Normal bounded delegation resumes; parent owns security,
evidence and delivery. Phase 5 ON HOLD; Phase 9 COMPLETE; Phase 10 RESEARCH / LOCAL CANDIDATE ONLY.

## Historical Phase 9 completed research-only closure (2026-10-12)

**Phase 9 COMPLETE / RESEARCH-ONLY / NO PUBLIC TOOLS DELIVERED.** Manager rejects publication
of the three local network-read prototypes: narrow reported settings/state do not establish the
valuable effective-network, reachability, app-vs-host, firewall or repair surface sought. Technical
prototype validation is not product delivery. Current published release v0.4.0 and public inventory
21 tools remain unchanged. Deferred capabilities do not make the completed phase unfinished.

Parent-only closure on `docs/close-phase9-research`, independently based on synchronized canonical
`bceb42071417182a46c23234e9e3f95368b9fd50`; <https://github.com/lvgvs/zimaos-mcp-server>.
Only AGENTS/PROJECT/STATUS/RESEARCH change. Research was selectively synthesized from preserved
local history, not merged wholesale: response semantics, repeated unexplained settings 500,
connection ambiguity, deprecated API/app-network limits, source authority and future control risks
remain durable. Raw captures/protected identifiers and earlier reports remain private. AGENTS adds
optional non-binding Parent Advice: recommendations alone authorize no implementation or state change.
README/tool guidance, runtime/tests, permissions, dependencies/workflows, version and deployment are untouched.

Historical Phase 9 read-only research/prototype verification: 109 GETs/seven authentication POSTs,
zero active diagnostics/non-auth mutations; four protected apps/retained fixtures compared unchanged.
No new VM action/UAT is needed for this closure. Exact local prototype runtime checkpoint
`2a00feb5f8c0ad63e848fa6f3bb43109872b1eb4` and final local acceptance
`d99857230a9b55963f68357fa1eed30983878701` are provenance only, not deliverable source.

Local formatting, lint, strict production/test TypeScript, **844/844 mocked tests in 48 files**,
production build and canonical Compose validation passed. Markdown parsing, relative links/anchors,
unchanged paired 21-tool inventories/version, added-line privacy patterns and diff checks passed;
parent reviewed the complete rendered engineering-doc diff and policy. Staged Gitleaks and exact-head
protected CI, PR/head/merge identities and post-merge readbacks are recorded in the containing PR
and final handoff. Git owns the containing canonical commit identity.
Squash only after exact-head CI and resolved conversations; verify clean synchronized main and
research before removing the rejected local branch, retaining private provenance. No release
operation, network mutation or automatic phase progression. Normal development SHA/edge CI is
allowed; v0.4.0/stable/latest and historical releases stay immutable. No current blocker or manual
action beyond protected delivery gates. Phase 5 ON HOLD; Phases 6/7/8/9 COMPLETE; Phase 10 NOT STARTED.

## Historical public documentation quality audit (2026-10-11)

Parent-only docs/policy cleanup on `docs/public-docs-audit`, from clean synchronized
`2358bf46fd087dc910b53981cdab5584ed3961e8`;
<https://github.com/lvgvs/zimaos-mcp-server>. Classified all 17 tracked Markdown documents:
public user/contributor/security guidance, intentionally historical release notes/changelog,
and internal governance/research/engineering records. No Code of Conduct or issue/PR templates
are present. Local per-occurrence search/classification evidence is retained outside source.

CONTRIBUTING rewritten for human setup/checks/PRs; SECURITY maintenance wording is version-independent,
with no LTS/backport promise. Paired READMEs distinguish release Compose from development edge and
user docs from engineering references; paired usage guidance includes v0.3.0 and later. RELEASE
labels historical engineering records and removes obsolete handoff/duplicated installation prose.
AGENTS adds permanent audience ownership and parent-owned rendered human-reader editorial review.
Historical public release notes, technical contracts and near-top AI disclosures are preserved.

Local format/lint/production+test typechecks, 844/844 mocked tests in 48 files, production build,
Compose validation and diff whitespace checks passed. Parent reviewed complete source diff and
rendered public docs; paired README semantics, unchanged 21-tool inventory/disclosures and 55
relative links/anchors verified. Release/asset/digest and historical immutability readbacks passed.
Protected delivery/staged privacy results are recorded in the containing PR/final handoff; no new
live UAT or VM action is needed. No runtime/tool/permission/dependency/version/workflow/deployment changes,
manual image build/promotion, tag/Release/asset mutation or stable/latest change. Manager explicitly
permits existing CI/development publication automation only. v0.4.0 readback verified before edits.
Phase 5 ON HOLD; Phase 8 COMPLETE; Phase 9/10 NOT STARTED. Finish this bounded docs PR and stop.

## Historical published v0.4.0 / lifecycle reconciliation (2026-10-11)

Repository: <https://github.com/lvgvs/zimaos-mcp-server>. Preparation branch
`docs/v0.4.0-publication`, baseline/release source `c4909c474345fd331ec5fdfd8bf2cc9e334659f6`.
Release preparation PR #35 is merged. v0.4.0 is published; this containing docs-only protected
Squash PR reconciles stale public lifecycle wording and does not change release identity.
Final live main/PR identities belong to Git/GitHub and the final external handoff.

- Package/runtime version 0.4.0; 21 tools. Released diagnostics/restart are no longer development-only.
  Paired README disclosure placement, inventory and all permission/safety caveats preserved.
- Annotated tag `329714fa42d4806daabf178eea17251ffc23bb80` targets the source above.
  v0.4.0/stable/latest resolve to anonymous-pullable
  `sha256:8110d55e28534adc6f352db659a98275973442220f281b43ac7b1dc4488e8e99`.
  No release rebuild; correct labels and subject-bound SLSA v1/SPDX attestations verified.
- Release ID 409753404; Compose asset ID 631100286, SHA-256
  `818d8dec70a7fce7c2d68ba247dbf941d2518f80b8b83a35ab5b8dfff219adc7`.
  Body matches committed notes; public asset download matches generated bytes, exact digest and
  default-off configuration/placeholders. Historical v0.1.0/v0.2.0/v0.3.0 artifacts/rulesets unchanged.
- 844/844 mocked tests across 48 files; format/lint/strict production-test TypeScript/build/Docker/
  Compose/privacy/Gitleaks and production/full audits passed (zero vulnerabilities). Exact-head
  release-prep/main CI/CodeQL and trusted-main publication/promotion passed.
- Exact GHCR candidate non-root local UAT passed: version 0.4.0 health 200/503, authenticated 21-tool
  discovery, existing reads, independent diagnostic projection, App Store search/details,
  no deferred placeholders and default-off restart denial; 40 GETs/two auth POSTs/zero mutations.
- One new exact-candidate restart only: accepted/unverified/retrySafe false, HTTP 200 numeric success
  and exact phrase. Network failures recorded separately from stale-token 401/403; fresh login
  proved API recovery. Manager independently confirmed actual reboot for this candidate attempt.
  Candidate health/discovery/read recovered; four preexisting apps/Compose and retained fixtures
  unchanged, zero unrelated mutations. No OS install; older VM MCP configuration untouched.
- App updates ON HOLD, system logs DEFER, generic notifications NO-GO pending evidence,
  OS installation DEFER. No delivery blocker or new architecture decision. User-confirmed reboot
  is attributed separately from tool acknowledgment; no additional restart is authorized.
- Entire release remained parent-only. No children, fallback models or new phases. Final roadmap:
  Phase 5 ON HOLD; Phase 6/7/8 COMPLETE; Phase 9 Network Diagnostics NOT STARTED; Phase 10 Files
  NOT STARTED. Finish this single docs reconciliation PR under exact-head gates, verify release
  immutability and clean main, then STOP. No version/tag/Release/promotion changes in this docs PR.

## Historical parent-only v0.4.0 release preparation (2026-10-11)

Repository: <https://github.com/lvgvs/zimaos-mcp-server>. Preparation branch `release/v0.4.0`,
baseline `db0b1ff3f407d94dba64f8875560c93bc4392366` (completed Phase 8, PR #34).
Package/lockfile 0.4.0 and public candidate notes are prepared; published release remains v0.3.0.
Release-source identity is the containing protected Squash merge, selected only after gates.
Tagging/promotion/publication require exact trusted-main digest UAT, including one newly authorized
candidate restart with no replay. Prior 8C restart evidence is historical, not candidate UAT.
No child/reviewer delegation or real OS installation. Phase 5 ON HOLD; Phase 6/7/8 COMPLETE;
Phase 9 Network Diagnostics and Phase 10 Files NOT STARTED. Preserve all existing VM apps/fixtures.
Historical tags/releases/assets/image identities were snapshotted and v0.3.0/stable/latest verified
unchanged. Locked dev install, format/lint/production-test TypeScript, 844/844 mocked tests across
48 files, build/Docker/Compose and production/full audits passed (zero vulnerabilities).
Exact 21-tool bilingual inventory and secret/private-fixture scans passed; README unchanged.
Parent complete release-prep diff review is complete, with no delegation. Protected delivery,
exact-candidate runtime validation and publication are next;
Git/Release/GHCR and the final handoff own dynamic identities, not premature document claims.

## Historical Phase 8C acceptance and protected delivery (2026-10-11)

Repository: <https://github.com/lvgvs/zimaos-mcp-server>. Preparation branch
`feat/system-mutations`, baseline `b532e957cfe5b061993e0662d75a6abb6c3699f5`.
The containing protected PR is the Phase 8C delivery unit; Git/GitHub own its final head/merge
identity and exact-head CI/CodeQL/publication results, recorded in the external delivery handoff.
No release/version/tag/asset or v0.3.0/stable/latest promotion is authorized.

- Phase 8A COMPLETE / MERGED: PR #31, `948760842318a65ae7de1f62fced1fd80e04fc13`.
- Phase 8B COMPLETE / MERGED: PR #33, `b532e957cfe5b061993e0662d75a6abb6c3699f5`;
  logs DEFER, generic notifications NO-GO pending authoritative version-applicable evidence.
- Phase 8C acceptance complete: only `restart_device` delivered; OS installation DEFERRED.
  Phase 8 completion is the successful protected merge of this delivery unit, not a release.
- Exact surface: **21 MCP tools**. Restart requires strict `{}`, independent default-off
  `ALLOW_SYSTEM_CONTROL`, one PUT `/v1/sys/state/restart` with no body; no redirect/auth replay.
  Accepted HTTP 200 requires success exactly true/200 AND the exact asynchronous phrase.
  Output is accepted/unknown, accepted boolean, completion always unverified, retrySafe false.
  Pre-write login failure causes zero PUTs; 401 clears session, 403 retains it, neither retries.
  No installer placeholder/permission, shutdown/arbitrary state/host shell/network/Files scope.
- Positive parent-owned UAT sent **exactly one** restart PUT. HTTP 200 numeric-success envelope
  and exact phrase yielded accepted/unverified/retrySafe false. No connection-loss-before-response
  was observed. Manager independently confirms actual VM reboot from terminal uptime approximately
  four minutes and `/proc/uptime` approximately 273–280 seconds; this is manager evidence, not
  agent shell access or synchronous tool completion. User is disabling temporary terminal access.
- The old-token monitor observed loss of authenticated reachability but did not establish the
  return/boot identity: it retained the pre-reboot token. Fresh login proved ZimaOS recovery.
  Do not interpret its failed samples as a reliable reboot duration or replay the write.
  Exact local non-root development image
  `sha256:5dc03ed9a4ebaf050d2f27fa4255e14e88d741db361c2cdc176990eb25ca39b5`
  recovered health 200/version 0.3.0 and authenticated 21-tool discovery including restart.
  This test container ran outside the rebooting VM; it is distinct from the unchanged older
  preexisting VM MCP deployment, whose health is ready/reachable. That deployment rejected the
  integration-file MCP token; authenticated discovery there is not claimed. No config was changed
  to repair that denial. Manager explicitly accepts VM health plus exact development discovery
  for delivery with this limitation documented; older VM authenticated discovery is not a gate.
- All four preexisting apps were enumerated/protected. Pre/post inventory/status/health/container
  identities and Compose fingerprints matched; retained native fixtures match the retained release
  checkpoint, which remains byte-identical. The older checkpoint's MCP configuration fingerprint
  differs from its historical value but exactly matches the accepted pre-8C read-only baseline and
  remained unchanged across this reboot. No unrelated application/configuration mutation occurred:
  guarded traffic contains one restart, auth/reads and zero other mutations. Two preflight harness
  failures sent zero restart PUTs; the subsequent attempt was the sole real write.
- OS installation DEFER: UI POST alone leaves eligibility, target/channel/preconditions,
  acceptance/completion/progress/reboot/failure/data effects and ambiguity reconciliation unresolved.
  RESEARCH/DECISIONS record precise reopening evidence; no real OS installation occurred.
- Final locked dev install, formatting, ESLint, production/test TypeScript, **844/844 mocked tests
  across 48 files**, production build, Docker build, canonical Compose,
  whitespace checks and production/full npm audits passed (zero vulnerabilities).
  Independent review with no blocking findings remains accepted; no new runtime implementation
  was added afterward. Complete final diff, secret-value/private-fixture scans, paired rendered
  README semantic parity and exact 21-tool inventories passed. Staged secret scan and exact-head
  remote gates are verified at delivery, not inferred from this preparation snapshot.
  Final comment-only 401/403 clarification changed the local image bytes; no runtime behavior
  changed. Final non-root image `sha256:763d9324ab7ad2d9f4d4e396c8a2de5d244f1c33101421493bc73148af0fac1b`
  separately passed exact-artifact read-only UAT: health 200/503 canonical 0.3.0, authenticated
  21-tool discovery/default-off restart denial, independent resource/update projections,
  four protected apps unchanged, 36 GETs/two auth POSTs/zero non-auth mutations. The sole real
  restart used the earlier local image recorded above; it was not repeated for this final image.
- Roadmap after the containing merge: Phase 5 ON HOLD; Phase 6 COMPLETE; Phase 7 COMPLETE;
  Phase 8 COMPLETE; Phase 9 Network Diagnostics NOT STARTED; Phase 10 Files NOT STARTED.
  Stop after verified merge/publication; no later kickoff or release. Quota at resumed recovery:
  NORMAL, session 81%, weekly 69% remaining; recheck before delivery.

## Historical Phase 8C restart integration checkpoint (2026-10-11)

Preparation branch `feat/system-mutations`, HEAD/base
`b532e957cfe5b061993e0662d75a6abb6c3699f5`; changes remain uncommitted, no Phase 8C PR yet.
Phase 8A/8B COMPLETE / MERGED; 8B adds no runtime capability. Phase 8C worktree now exposes
21 tools including strict-empty-input `restart_device`, with independent default-off
`ALLOW_SYSTEM_CONTROL`, fixed supported PUT `/v1/sys/state/restart`, bounded one-shot transport
and no auth replay/redirect following. No shutdown/arbitrary state/host-control fallback.
Parent reviewed the implementation child's actual diff and rejected its broadened acceptance
contract: it accepted success-only/message-only envelopes and omitted numeric-success acceptance.
Four observed failing parent regressions preceded the correction; 29/29 client tests now pass.
`retrySafe` is a literal false type, completion always unverified. Wire permission/schema/route
tests pass. Child full-suite/extra optional work was not requested; parent reran actual gates.

Parent gates: explicit locked dev install, format/lint, production/test TypeScript, **843/843
mocked tests across 48 files**, production build, Docker build and deployment Compose validation
passed. Exact non-root local image `zimaos-mcp-phase8c:local`, image ID
`sha256:5dc03ed9a4ebaf050d2f27fa4255e14e88d741db361c2cdc176990eb25ca39b5`, passed authenticated
read-only VM acceptance: restart default-off denial, 21-tool discovery, independent diagnostic
field checks, existing reads, health 200/503 version, four protected app inventories/health/
containers/Compose fingerprints unchanged. 36 GETs, two auth POSTs, zero non-authentication
mutations or unexpected traffic; temporary container/relay/env cleaned up. No positive restart
mutation/completion UAT or OS install has occurred. This read-only pass does not complete 8C.

Paired README Capabilities/configuration/Tool Reference/restart caveats and default-off deployment
examples are updated; release distinction and prominent AI disclosure retained. Rendered paired
docs reviewed; mechanical source-derived inventory checks confirm both Tool References exactly
match all 21 registrations, including the grouped app controls. Privacy checks and complete final
diff review remain pending. Independent read-only reviewer returned no blocking findings; parent
accepts that conclusion against the reviewed implementation and actual tests. The exact phrase
AND permitted literal-success predicate is intentional; per-invocation one-shot does not claim
cross-invocation serialization. Parent added 403 session-retention coverage: 403 is permission
denial, not token expiry, whereas 401 invalidates the session without replay. Latest focused
client/wire run: 32/32 tests across two files and both TypeScript checks pass. The earlier full
843/843 run predates this additional test; a final full rerun remains required. Reviewer reported
four calls while runtime metadata reports five; no edits or live actions were delegated.
Installer route is established but safe eligibility/target/concurrency/acceptance/completion
semantics remain unresolved; no installer mutation tool/permission added. Next: recheck quota,
finish conditional installer disposition and bounded restart live acceptance, then final
gates/privacy/protected PR delivery. No version bump/release/tag/stable/latest promotion.
Phase 5 ON HOLD; Phase 9/10 NOT STARTED. Latest quota CAUTION: session 15%, weekly 72% remaining,
independently evaluated. The bounded review/test checkpoint is complete; do not begin a large
live-mutation/delivery package without a fresh quota check and enough budget for safe readback.
No child remains pending and no live mutation or partial remote operation needs recovery.

### Historical Phase 8C research/preparation checkpoint

Phase 8B COMPLETE / MERGED in [PR #33](https://github.com/lvgvs/zimaos-mcp-server/pull/33):
system logs DEFER, generic notifications NO-GO pending new authoritative version-applicable
evidence. Parent-owned AGENTS/paired README completeness maintenance is retained; public surface
remains 20 tools with no new permissions. Clean synchronized main baseline:
`b532e957cfe5b061993e0662d75a6abb6c3699f5`. Exact-head main CI/CodeQL and normal development
publication passed; anonymous SHA/edge manifest identity matched. v0.3.0/stable/latest unchanged.
Merged branch was safely removed locally/remotely. Local 810/810 mocked tests and full
format/lint/production-test TypeScript/build/diff/secret/privacy gates passed; no added live UAT.

Manager authorizes Phase 8C after this delivery. Preparation branch: `feat/system-mutations`,
at the baseline above. Fresh quota NORMAL: session 39% remaining, weekly 76%, independently
evaluated. Begin bounded research only for supported `restart_device` and conditionally verified
OS-update installation; exact current API/effects/response semantics must precede implementation.
Independent default-off permissions, one mutation attempt and no ambiguous automatic retry are
mandatory. No Phase 8C runtime implementation, live mutation or UAT yet. Bounded public-source
research may be delegated without credentials, VM requests, Git writes or README authorship;
parent verifies decisive evidence and owns architecture/security/public contracts and live actions.
Do not reopen 8B without genuinely new authoritative evidence. Phase 9/10 NOT STARTED;
Phase 5 ON HOLD and retained fixtures protected. Next: verify supported mutation contracts and
safe result/completion boundaries, then checkpoint the smallest justified implementation or defer.

Phase 8C follow-up checkpoint: parent reviewed the original research worker and corrected its
unsupported `/v1` absence claim against the preserved public generated wrapper and actual
Settings UI call. Fixed supported restart request is PUT `/v1/sys/state/restart`, no body;
licensed first-party legacy handler supplies an acceptance-envelope lead, not current-runtime
completion proof. Installer POST `/v2/installer/install` is a real UI operation, but safe
eligibility/selected target/concurrency/acceptance/completion remain unresolved. Findings are
persisted in `docs/RESEARCH.md`; no live mutation was performed.

Parent added configuration/permission scaffolding for independent default-off
`ALLOW_SYSTEM_CONTROL` and `SYSTEM_CONTROL_DISABLED`, using observed RED → GREEN tests.
Focused configuration/permission gates: 54/54 mocked tests across three files passed.
No restart tool is registered yet; public inventory remains 20 at this checkpoint. One bounded
child is implementing only the fixed one-shot client method and focused transport tests;
all config/MCP/service/docs/live-UAT/Git decisions remain parent-owned. Exact pending result
contract distinguishes accepted versus unknown, always unverified completion and `retrySafe:false`;
no auth replay, redirects, host shell or arbitrary target. Child acceptance, wire integration,
paired public documentation, full gates, exact-artifact acceptance and protected delivery remain
pending. Previously preserved verification/delivery task labels referred to completed 8A/8B work;
do not repeat their completed UAT or PR. Zero-mutation read-only UAT alone cannot establish an
8C restart mutation's behavior. Latest quota NORMAL: session 27%, weekly 74% remaining.

## Historical Phase 8B researched DEFER / NO-GO delivery checkpoint (2026-10-11)

Policy/README maintenance is COMPLETE / MERGED in [PR #32](https://github.com/lvgvs/zimaos-mcp-server/pull/32).
Clean synchronized main baseline: `eaf746832138863bcf4b3008e24647bfdbba1b63`; exact-head
CI/CodeQL and development GHCR publication passed. Both READMEs retain all 20 tools and prominent
AI disclosure; detailed bilingual contracts are linked. No runtime/release/VM changes occurred.
Preparation branch: `feat/system-logs-notifications`, HEAD/baseline
`eaf746832138863bcf4b3008e24647bfdbba1b63`. Manager accepts Phase 8B as COMPLETE with a mixed
researched result: system logs DEFER, generic notifications NO-GO pending future authoritative
version-applicable evidence. Phase 8A remains COMPLETE / MERGED. No runtime tools or permission
flags are added by 8B; public inventory remains exactly 20. This containing docs/research PR
also preserves the parent-only AGENTS/paired README completeness correction below.
Bounded Qwen public-source research returned and received targeted parent primary-source review;
no credentials, live VM requests, Git ownership or README authorship were delegated. The worker
exceeded the eight-minute time bound; no duplicate was launched. Parent corrected its core-base
and binary-as-text assumptions: the pinned CasaOS log handler emits ZIP under `/v2/casaos`, not
a proven current ZimaOS text-log contract. Current-runtime guarded research recorded three GETs,
two logins and zero non-authentication mutations/unexpected requests: legacy ZimaOS and exact
first-party CasaOS log candidates both 404, MessageBus card list 200 with an empty array.
Two additional public asset GETs established
no system-log route in the inspected Settings dialog. Findings and exact sources are in RESEARCH.
No product implementation or live 8B MCP UAT yet; retained fixtures were not modified.
System logs reopen only with authoritative version-applicable supported ZimaOS API evidence
establishing a bounded log contract; 404 observations do not establish that ZimaOS lacks logs.
Generic notifications are NO-GO unless future authoritative version-applicable evidence proves
a real supported meaningful generic notification primitive, with history/persistence, read effects
and completeness semantics. UI cards, banners, transient messages and toasts are not substitutes.
No host shell, SSH, filesystem/internal-path access, guessed routes or Docker shortcut is allowed.
No additional live VM UAT is required: the guarded reads are research, not feature acceptance.
Protected delivery needs parent complete-diff review, local gates, exact-head CI/CodeQL, resolved
conversations, Squash merge/readback, synchronized clean main and development-publication checks.
After clean merge, begin authorized Phase 8C: supported restart and conditionally verified OS-update
installation with independent default-off gates and no ambiguous automatic retries. No release or
version/tag/stable/latest change is authorized. Phase 9 Network and Phase 10 Files NOT STARTED;
Phase 5 ON HOLD. No unresolved product blocker/manual action; Git/GitHub and the PR handoff own
final delivery identities, not a recursive status commit. Parent complete-diff review and paired
rendered EN/TR semantic review passed. Local formatting, ESLint, production/test TypeScript,
810/810 mocked tests across 45 files, production build and whitespace checks passed; no new live
UAT or Docker runtime build is required for this documentation-only outcome. Secret/privacy scans
and exact-head remote checks remain protected-delivery gates.

### Historical parent-only Capabilities correction checkpoint (2026-10-11)

Manager amendment applied on the existing Phase 8B branch: AGENTS now distinguishes the complete
human-readable Capabilities summary from the exact Tool Reference inventory and requires affected
paired sections to change in the same PR/subphase. Both README summaries now cover installed-app
inspection, native registered App Store discovery/installation, Compose install/read/validation,
controlled lifecycle/edit/uninstall operations, delivered system reads and independent default-off
mutation permissions. Parent reviewed complete policy/README diffs and rendered EN/TR summaries for
semantic parity. Tool Reference, AI disclosures and release/development distinctions are unchanged;
no undelivered capability is claimed. Formatting/whitespace and documentation-only scope checks
passed. No runtime/contracts/permissions/version or VM changes; no live UAT, separate PR, child
interruption or duplicate delegation. At this checkpoint the existing read-only research was still
running; its later review/disposition is recorded above. This correction belongs to the containing
Phase 8B delivery.

## Historical parent-only policy/README maintenance (2026-10-11)

Phase 8A is COMPLETE / MERGED in [PR #31](https://github.com/lvgvs/zimaos-mcp-server/pull/31).
Clean synchronized starting main: `948760842318a65ae7de1f62fced1fd80e04fc13`; its exact-head
CI/CodeQL and development publication passed. Manager authorized `docs/agent-readme-discipline`
before 8B: permanent delegation/override/read-only-review/README policies, paired public README
restructure and linked bilingual tool detail documents. Parent-only: no child delegation.
No runtime, tool/permission/configuration/version, roadmap or architecture change; AI disclosure
stays near the top and the Tool Reference retains all 20 tools. Existing detailed safety contracts
are retained in linked documentation. No live UAT or VM mutation is needed or performed.
Parent self-review verified every original AGENTS policy line remains in order; quota/security/Git
and README ownership gates are unchanged. Both GitHub-Flavored Markdown rendered README DOMs and
English/Turkish semantic parity were reviewed; exact source-derived inventory checks cover all
20 tools, near-top AI disclosures and valid local links. Formatting, ESLint, production/test
TypeScript, 810/810 mocked tests across 45 files, production build and whitespace checks passed.
Staged secret/privacy checks and exact-head remote CI/CodeQL are delivery gates; the containing
maintenance PR handoff owns final merge/check/development-image identities without recursive commits.
After clean protected Squash delivery, resume authorized Phase 8B logs/notifications under the new
policy with a fresh quota check. 8B/8C and Phase 9/10 have not started; Phase 5 remains ON HOLD.
No release authorization, blocker or manual runtime action. PROJECT/DECISIONS remain unchanged.

## Historical Phase 8A execution and acceptance (2026-10-11)

Manager authorized System Diagnostics & Management as three sequential protected PRs: 8A resources
and OS-update reads; 8B system logs/read-only notifications; 8C supported system mutations.
Branch: `feat/system-diagnostics`, based on canonical main
`919a7aaf5d4b589141435f1b865d0a7aa0ca267d`. Phase 9 Network Diagnostics NOT STARTED;
Phase 10 Files NOT STARTED. Neither belongs to Phase 8. Phase 5 remains ON HOLD / Outcome B DEFER;
retained fixtures are protected. Phases 6 and 7 remain COMPLETE. No release is authorized.

Parent preflight verified clean synchronized main, no existing Phase 8 branch/open PR, published
v0.3.0 Release/Compose asset and completed release-image workflow. Supported read-only VM Compose
projection verified the MCP deployment's exact published digest
`sha256:b07498d8c3bf3c7833aa96cb3842a96da4aebb5c8299f0f6a3e6e10641996697`;
its container is running/healthy. No application mutation, technical Phase 8 research or
implementation occurred before this roadmap reconciliation. Live quota was NORMAL, independently
evaluated (session 30% remaining; weekly 89%). Next: separate health-version maintenance fix,
then read-only 8A research, implementation, gates/UAT and protected delivery before 8B.

**Initial checkpoint:** roadmap reconciliation is durable; separate health maintenance now imports
the same canonical package-derived `VERSION` as MCP initialize. Ready/degraded `/health` responses
include `version:"0.3.0"`, retaining HTTP 200/503 and readiness behavior. Focused regression first
failed for the missing version, then passed; four focused files/50 tests and the full mocked
741 tests/41 files passed. Clean explicit-dev install, formatting, ESLint, production/test
TypeScript, production build, Docker build (`zimaos-mcp-phase8-health:local`), canonical Compose
validation and whitespace checks passed. No new dependencies or package/version/lock changes.

Read-only 8A characterization verified utilization/storage and Installer release/status envelopes;
eight guarded GETs, one login POST and zero non-authentication mutations. Research is recorded in
`docs/RESEARCH.md`; metrics reliability and OS availability semantics still need contract review.
The bounded research child completed; its scratch report is preserved, with no VM credentials or
repository writes. No new MCP tool, Phase 8A live product UAT, commit/push/PR/merge or Phase 8B/8C
start yet. Existing release/source identities remain unchanged.

**Quota HARD STOP checkpoint (2026-10-11):** session 10% remaining; weekly 86% remaining,
independently evaluated. Preserve uncommitted branch work; do not begin another parent work package.
The parent verified the captured Installer status/notice enums and exact GET `/v2/installer/web/notice`;
one additional guarded GET plus login returned `data:"no-update"`, without mutation. Detailed
responses, public UI assets and child report remain in profile scratch `phase8a/`; child conclusions
are not accepted wholesale. Ready/degraded packaged health was exercised locally: HTTP 200/503,
correct readiness and canonical 0.3.0 version. A draft, unregistered numeric resource projection
and its 18 passing focused tests are in `src/zimaos/systemResources.ts` and
`tests/systemResources.test.ts`. ESLint and production/test TypeScript passed on that draft;
the earlier full 741-test suite/build/Docker gates precede it and are NOT final feature gates.
Resume with live quota/Git checks, then review draft consistency/bounds and missing metrics,
complete typed transport/service/MCP integration and OS-read contracts from preserved evidence.
Remaining: adversarial/full gates, paired public docs, zero-mutation live UAT, secret/diff review,
protected PR/CI/CodeQL and Squash delivery. No release or later subphase action occurred.

**Manager-authorized resumed 8A acceptance (2026-10-11):** fresh quota was NORMAL
(session 99% remaining; weekly 86%); expected branch/base and full preserved dirty diff were
verified, with no reset, branch switch, repeated bulk research or health-fix overwrite.
Parent completed typed bounded transport/service/MCP integration: exactly two new strict-empty-input
authenticated read tools, `get_system_resources` and `get_os_update_status` (20 tools total).
Resource draft now rejects counters exceeding a supplied total and omits empty groups. Temperature,
storage/machine health, pools and network data remain intentionally absent. Installer availability
uses the verified notice enum, never version comparison; sequential reads are non-atomic and idle
is not completion. No dependency/permission/config/version/release change; health fix is preserved.

Parent gates: explicit-dev clean install, formatting, ESLint, production/test TypeScript,
**810/810 mocked tests across 45 files**, production build, Docker build (`zimaos-mcp-phase8a:local`),
canonical Compose validation and whitespace checks passed. Production/full npm audits report zero
vulnerabilities. Paired EN/TR README source and actual GitHub-Flavored Markdown rendered DOMs were
reviewed for structure/semantic parity. RED-to-GREEN integration and numeric draft corrections were
exercised; prior exact-tool-list regressions were updated without weakening prior-tool coverage.

Exact local non-root development image `sha256:054bf0dc3623cc8199df6d43754f2b4a3737e7fe428f3090dfc53195eef353ee`
passed real authenticated HTTP MCP UAT against supported VM APIs through a deny-by-default read-only
relay. Both new results matched independent projections of their exact upstream response samples;
20 tools, unauthenticated 401, extra-input denial, existing reads and default-off control denial
passed. Ready/degraded health preserved HTTP 200/503 and version 0.3.0. Final successful pass recorded
36 GETs, two authentication POSTs and zero non-authentication mutations/unexpected requests.
All four existing apps, health/container identity/state and supported interpolated-Compose hashes
were unchanged, protecting retained Phase 5 fixtures. Temporary local container/relay/env file were
removed; no VM deployment/app/configuration was changed. Two earlier read-only harness passes
stopped at an incorrect existing-system-result envelope assertion; this was a harness correction,
not a product defect or mutation retry. Positive OS update/failure transitions remain mocked only.

Independent bounded Qwen read-only code review reported no blocking security/logic findings.
Parent review independently confirmed the exact allowlisted fields and strict-input regression
gates; child suggestions introduce no additional scope. Final preparation includes parent staged
diff/secret/privacy review. Protected delivery is governed by exact-head PR CI/CodeQL, resolved
conversations, authorized Squash merge, synchronized clean main and development publication checks.
Git/GitHub and the containing PR handoff own final commit/merge/CI/image identities, not a recursive
metadata source commit. Phase 8A implementation/local acceptance is complete; delivery state is
authoritative in those records. Phase 8B/8C, Phase 9 and Phase 10 have not started. Phase 5 remains
ON HOLD and its fixtures untouched. No product blocker/manual user action or release authorization.

## Published baseline — v0.3.0 (2026-10-11)

Repository: <https://github.com/lvgvs/zimaos-mcp-server>. Phase 6 Native App Store Installation
and Phase 7 App Store Discovery are COMPLETE; v0.3.0 exposes 18 tools. Phase 5 remains
ON HOLD / Outcome B DEFER with its resume trigger below and retained fixtures untouched.
The new execution authorization above supersedes this checkpoint's future-roadmap state.
No later phase is authorized to begin automatically.

Release preparation [PR #29](https://github.com/lvgvs/zimaos-mcp-server/pull/29) is merged;
`release/v0.3.0` was removed locally/remotely. Immutable release source/annotated-tag target:
`02a4129ba6f4e23f2c94f9cde5efc2632b695bc5`. Public release, exact image and Compose asset
evidence are recorded in [docs/RELEASE.md](docs/RELEASE.md).

Release-source gates passed: 741/741 mocked tests across 41 files, formatting, lint,
production/test TypeScript, production/Docker builds, Compose validation, version consistency,
privacy/license review and exact-head PR/main CI/CodeQL. Runtime/full audits: zero vulnerabilities.
Exact-digest VM UAT passed before/after the disposable server restart: MCP 0.3.0, 18 tools,
discovery/details, representative reads and default-off mutation gates. Zero candidate application
mutations; protected apps/Phase 5 fixtures unchanged; disposable deployment and relay cleaned up.
The supported Custom Compose API test-deployment path was used. Fresh UI import did not respond;
fresh-user UI installation was NOT newly claimed for v0.3.0. Historical releases remain unchanged.

The manager-authorized post-release reconciliation is documentation-only, delivered through a
protected Squash PR from `docs/post-v0.3.0-handoff`. Git/GitHub identify its containing commit,
delivery/branch-cleanup state and current canonical `main` SHA, rather than a recursive status commit.
Any later docs-only main/development image is NOT the v0.3.0 release source or tested digest.
No runtime changes or new live UAT are required for this correction. No release blocker/manual
action at that checkpoint; its requested separate Phase 8 kickoff is now authorized above.

## Historical v0.3.0 release preparation — parent-only (2026-10-11)

Phase 7 COMPLETE / MERGED in PR #28, canonical baseline
`42fc857688b01ed295ad62d2c5f883428600c73f`. Its exact-head CI/CodeQL and development publication
passed; the independently cross-checked read-only MCP UAT passed without app mutations.
Preparation branch: `release/v0.3.0`; repository <https://github.com/lvgvs/zimaos-mcp-server>.
Package/lock version is 0.3.0, with runtime MCP version still derived from package metadata.
Paired READMEs, changelog and v0.3.0 notes describe only completed product scope. Phase 5 stays
ON HOLD / Outcome B DEFER; Phase 6 COMPLETE; Phase 8 and later NOT STARTED.

Release gates, exact-head CI/CodeQL, the Squash-merged main candidate and exact-digest VM UAT
govern publication. All preexisting applications are protected, including retained Phase 5 fixtures.
Only the release test deployment may be created/restarted/removed. No install solely to prove
catalog identity compatibility, no update UAT and no child delegation. Annotated tagging and
digest-only promotion are authorized only after the candidate passes. Publication evidence belongs
in Git/Release/GHCR and the final release PR handoff, not a recursive metadata source commit.
Parent release-preparation gates passed: clean explicit-dev dependency install, formatting, ESLint,
production/test TypeScript, 741/741 mocked tests across 41 files, production/Docker build,
canonical Compose, version/lock consistency and whitespace review. Non-root production-image MCP
initialization reports 0.3.0 independently of working directory. Runtime/full npm audits report
zero vulnerabilities; locked dependency licenses remain unchanged and compatible. Paired rendered
EN/TR README contracts were reviewed; promotion workflow remains digest-copy only, no rebuild.
No release candidate VM UAT is claimed by this preparation checkpoint. Exact-head remote gates,
candidate UAT and publication results are recorded in the release PR handoff. No product/security
blocker or manual action.

The following Phase 7 section preserves its historical implementation/preparation evidence;
its delivery-pending wording is superseded by PR #28 and the release checkpoint above.

## Historical Phase 7 — App Store Discovery implementation checkpoint

**Current milestone:** Phase 7 implementation and read-only MCP UAT complete; protected-main
delivery is governed by exact-head CI/CodeQL, clean parent review and the authorized Squash gate.
Manager-approved roadmap reconciliation is on `feat/app-store-discovery`, based on canonical
post-v0.2.0 main `c98dd49e6188817707f75b4f7d92a2e7f2efb444` (baseline, not a future delivery SHA).
Repository: <https://github.com/lvgvs/zimaos-mcp-server>. Git/GitHub own the containing commit,
PR/merge state and resulting main identity; this is development work, not a new release.

**Scope:** only authenticated read-only `search_app_store` and `get_app_store_details`, with
Phase 6 registered/enabled v2 HTTP canonical repo/app trust preserved. Phase 5 remains ON HOLD /
Outcome B DEFER; Phase 6 is COMPLETE and released in v0.2.0. Phase 8/9 are approved future scope,
not current implementation authorization. No version/tag/stable/latest/Release changes authorized.

**Verified research:** parent read-only VM checks confirm repository listing, filtered text search,
outer search pagination/status and exact detail metadata. Empty-query search returns HTTP 400;
the chosen public search requires nonempty text. Current detail/search identities match and
application inventory remained unchanged; observed non-authentication mutation traffic: zero.
Official build-output documentation corroborates listing/metadata fields. These are research
results, not completed Phase 7 MCP UAT. Detailed authoritative findings are in `docs/RESEARCH.md`.

**Implementation/gates:** bounded pure metadata normalization, authenticated search transport,
no-I/O credential screening, typed search/detail orchestration, minimal AppService forwarding and
exactly two read-only MCP registrations are implemented. Parent corrected canonical identity/type
evidence, strict test typing, exact unordered repository-set comparison and pagination consistency;
the whole bounded relevance window is sorted before limiting. Public README EN/TR contracts were
updated together by the parent; both GitHub-Flavored Markdown rendered DOMs and semantic parity
were reviewed. Qwen's supporting review reported no security/logic concerns; parent review added
a failing Unicode percent-encoded credential regression and fixed UTF-8 screening before acceptance.
Parent-executed full mocked suite: 741/741 tests across 41 files passed. Clean dependency install
with explicit developer dependencies, formatting, ESLint, production and strict test TypeScript,
production build, Docker build (`zimaos-mcp-phase7:local`), canonical Compose validation and
whitespace checks passed. No dependency/version/lockfile change; the initial inherited production-only
install omitted TypeScript and was corrected with `--include=dev`. Staged Gitleaks and exact
configured-value privacy/scope checks passed with zero leaks; parent diff review is clean.
Exact-head remote CI/CodeQL remain delivery gates. Hermes/Sol retains final architecture/security
acceptance, live-UAT interpretation and Git ownership.

**Live MCP UAT (2026-10-11):** compiled authenticated Streamable HTTP initialize/discovery exposed
18 tools, including both discovery tools and the unchanged native installer. Unauthenticated MCP
returned 401. A known benign catalog search returned a real entry; its exact pair resolved through
details and matched normalized direct supported API metadata, including release notes and advertised
architectures. The pair passes the same canonical selection validator used by Phase 6. All mutation
flags were explicitly false; guarded upstream transport recorded seven GET reads, one authentication
POST and zero non-authentication mutations. Before/after installed-app inventories were equal.
No app was installed or otherwise changed; the temporary local HTTP listener/client were closed.
The sanitized probe report remains in profile scratch at `phase7/mcp-uat-result.json`.

**Limitations / next step:** installed-state and installation-compatibility claims are intentionally
omitted; discovery does not read installed Compose or implement update detection. Empty-query
browsing is unsupported; fuzzy search covers at most 300 upstream matches with fixed English locale,
not an exhaustive catalog. Complete one protected-main PR with
verified exact-head CI/CodeQL and authorized Squash merge; verify main/development publication,
then stop without beginning Phase 8. No manager/product blocker or manual user action is required.
Fresh readable quota before staging/finalization: NORMAL (session 19% used; weekly 3% used),
evaluated independently under AGENTS. Normal trusted-main development GHCR publication is permitted only
after an authorized verified merge; no Phase 7 published artifact is claimed yet.

## Historical Phase 6 — Native App Store Installation implementation checkpoint

**Current milestone:** Phase 6 COMPLETE / MERGED. Parent-implemented native-store installation
and disposable live UAT complete (2026-10-10), delivered through the protected-main workflow in
[PR #26](https://github.com/lvgvs/zimaos-mcp-server/pull/26). GitHub/Git are authoritative for
live review, PR/merge state and current branch/main identities. Historical preparation branch:
`feat/app-store-install`; <https://github.com/lvgvs/zimaos-mcp-server>.
Reviewed preservation `fb1baed66910df288c61aa357769ef690aedb017` and its prior history remain intact.
Tested runtime checkpoint: `5c08116b9140e476aa0dd8876b53c70ac0fae665`.
The containing documentation commit/final delivery SHA, PR URL and exact-head CI/CodeQL results
are authoritative in Git and the final PR handoff, not recursively embedded here. Development
baseline: `e9fa328c2ecd6e49eebc7741d66bdfbe5046e23f`, not a permanent current-main SHA.

**Implemented:** sole new tool `install_app_from_store({repo_id, app_id})`; strict two-string
schema (128/192-character bounds), shared identity validation and no extra options. Enabled
registered v2 HTTP/Compose-class/current server-selected amd64/arm64 only; configured host/proxy
paths, no caller URLs, fallback or force/update/downgrade. Canonical final association bytes feed
analysis, controlled dry-run, modern signed expiring single-use intent approval and one real POST.

**Safety integration:** shared preflight awaits the installed-association scan before dry-run;
generic installation remains unchanged. At most 128 installed identities, internal supported
identity-only YAML projection with byte/time/encoding/redirect bounds; raw credential-bearing
public Compose still rejects. Existing canonical ID conflicts across name/repo changes, and
opaque/malformed/aliased/unreadable evidence fails closed. Both install surfaces share the queue
and name reservations; native IDs also reserve until restart for accepted/uncertain attempts,
including after uninstall. Definitive rejection releases reservations; bounded exhaustion denies.
Default-off `ALLOW_APP_INSTALL` gates both install tools; no new permission or legacy approval bypass.

**Mutation/readback:** explicit `dry_run=false&check_port_conflict=true&uncontrolled=false`,
exact final source, no mutation retry. `accepted` is not completion. One immediate list, and at
most one container read/health probe when the exact project is visible, reports observed/pending/
unknown and optional observed app ID, container count and health. No polling or rollback guarantee.

**Executed local gates:** 641 mocked tests in 35 files; formatting, lint, production TypeScript,
strict test TypeScript, production build, Docker build (`zimaos-mcp-phase6:local`), canonical
deployment Compose validation, whitespace and exact-secret/retained-fixture privacy checks passed.
Tests cover adversarial resolution, awaited conflicts, generic/native serialization, disabled
policy, risky exact-byte/selection binding, authenticated modern HTTP continuation, replay,
cross-operation/legacy denial, one-shot uncertainty/rejection and bounded observations.

**Live UAT:** separate benign current native fixture, exact controlled dry-run/install fingerprint,
async acceptance with pending immediate reconciliation, later running-container observation,
installed/catalog canonical association, existing MCP reads, duplicate denial without a second
POST, supported uninstall and subsequent absence all passed. Initial scratch-harness envelope
mistake caused cleanup without completion assessment; the user explicitly authorized one corrected
new lifecycle after verified absence. Two isolated lifecycles total, one install and cleanup each,
not an ambiguous retry. Preexisting IDs/status/health/association and retained-fixture Compose
fingerprints were restored; the Phase 5 checkpoint is byte-identical. Fixture identity/version/
image/port/VM details remain local-only. Risky cases and arm64 are mocked, not live-UAT claims.

**Preserved Phase 5:** ON HOLD / Outcome B DEFER; its existing resume trigger and evidence remain
unchanged. Retained native update fixtures must remain untouched and their identities/baselines
local-only. No update implementation or update UAT is authorized.

**Quota/delegation:** this resumed continuation was parent-only, no Qwen/child/subagent use.
Earlier accepted child work remains historical; rejected unfinished preflight work was not reused.
Fresh readable `usage_api` checkpoints: final documentation review 50% session / 22% weekly;
immediately before PR creation 48% / 22%, both NORMAL. Earlier integration/UAT quota calls
succeeded, but their numerical outputs were not retained in the compacted handoff and are not
reasserted here. No automatic reset, parent substitution or AGENTS edit occurred. Final quota
and exact-head delivery verification are in the handoff.

**Release/deployment:** v0.2.0 is selected as the next stable release line under separate explicit
manager release authorization. Git tags, GitHub Releases and GHCR are authoritative for live
publication state; exact-candidate release gates govern publication, not Phase 6 feature approval.
No release/version/tag/stable/latest/v0.1.0/Release/asset mutation was authorized by Phase 6.
Feature-branch work did not publish a Phase 6
release image. Normal trusted-main commit artifact (`sha-<commit>`) and development `edge`
publication after an approved protected-main merge is allowed under existing repository policy;
it is not a Phase 6 release. Local production image and deployment Compose validate; existing
public v0.1.0 does not contain this tool. Preparation-time read-only verification matched
Release/asset/tag IDs, the asset's recorded SHA-256 and v0.1.0/stable/latest/release-source image
digests against approved anchors. No version/configuration/deployment YAML changes or
base-OS/fixture reconfiguration were made during Phase 6 preparation.

**Limitations/blockers/manual action:** no implementation/UAT cleanup blocker. Registered v2 HTTP
Compose/amd64-arm64 scope only; identities come from normal catalog/UI, no discovery tool.
Reservations/approval are process-local and bounded, not durable/cross-replica/upstream CAS.
Accepted/uncertain native reservations survive uninstall until restart; reconcile before recovery.
No external-writer race, rollback or general storage-retention guarantee. Protected-main merge
requires manager approval; live review/merge state is authoritative in GitHub. Separate v0.2.0
release authorization does not resume Phase 5. Phase 5 remains ON HOLD / Outcome B DEFER with retained fixtures untouched and no
Phase 5 update UAT authorized. No next phase is authorized automatically.

The following Phase 5 correction is a historical delivery checkpoint, not current Phase 6 scope.

## Historical Phase 5 — ON HOLD lifecycle correction

**Current milestone:** Phase 5 remains the active update phase, ON HOLD, not closed or completed.
Outcome B is the current implementation decision: defer `update_app` until the remaining native
target/effects/class/result contract gaps are resolved. No `update_app` or `ALLOW_APP_UPDATE`
implementation/configuration is shipped. The accepted safety decisions and technical evidence
are unchanged; force, Compose edit or reinstall is not a substitute for verified native update.

**Merged research milestone:** [PR #24](https://github.com/lvgvs/zimaos-mcp-server/pull/24) is
MERGED. Historical squash merge: `8cd3c2e87638716deea9c178450695ebca6f251a`. It was a valid
research/documentation milestone, not completion of Phase 5. Canonical repository:
<https://github.com/lvgvs/zimaos-mcp-server>. This lifecycle correction uses
`docs/phase5-on-hold` from that clean synchronized main baseline; the containing commit and
exact-head checks are recorded in Git and the correction PR handoff.

**Retained native update fixtures:** genuine native App Store fixtures are intentionally retained
in the authorized disposable VM specifically for future genuine native update UAT. None currently
has a naturally available update. Their identities, versions, images, configuration and detailed
baselines remain in the existing local scratch checkpoint only, not tracked documentation.
No genuine native update transition UAT has been performed.

**Resume trigger:** a genuine naturally available native App Store update on a retained fixture,
or new version-applicable authoritative upstream evidence sufficient to close the remaining
contract gaps. Resume Phase 5 from preserved evidence, not as a brand-new phase. Implementation
still requires the verified update contract, meaningful risk boundaries, independent default-off
permission, one mutation attempt, no ambiguous retry and completion observations distinct from
asynchronous acceptance.

**Secondary install finding:** for the tested Compose-class entries, the normal UI used trusted
catalog/detail lookup, architecture-appropriate Compose and canonical association metadata with
the supported Compose POST and explicit `uncontrolled=false`; no distinct store-install mutation
API was observed. A bounded extension/thin store-aware frontend appears sufficient, but current
`install_app_from_compose` does not implement the complete native-store contract. This is an
observation, not authorization for a new store tool or universal equivalence with arbitrary Compose.

**Correction scope/validation:** documentation only; PROJECT, STATUS and RESEARCH change.
DECISIONS remains valid and unchanged. Local formatting, lint, production/test TypeScript checks,
mocked tests (500/500 in 28 files), production build, Docker build and deployment Compose validation
passed. Diff/scope, secret/privacy and whitespace review precede commit; exact-head protected-main
CI results belong in the correction PR handoff. No runtime, tests, configuration, workflow,
deployment, release/version/tag, v0.1.0, stable/latest or existing Release/Compose asset changes;
no new live VM operations are authorized or performed by this correction.

**Blockers/manual action:** no user/manual runtime action is currently required except waiting
for a genuine update/evidence trigger. Manager review of this documentation-only PR is separate
from Phase 5 resumption. Leave the correction PR OPEN and UNMERGED; do not implement an App Store
installer, perform update UAT or begin another phase.

The following sections are historical checkpoints, not current authorization/state.

## Historical Phase 5 Outcome B research delivery checkpoint (2026-10-09)

**Current milestone:** Outcome B research/native-store closure published in
[PR #24](https://github.com/lvgvs/zimaos-mcp-server/pull/24), OPEN and UNMERGED on
`feat/update-app` for manager review. Canonical repository:
<https://github.com/lvgvs/zimaos-mcp-server>. Verified development base commit:
`d6c65ae0015f1cbf17b95e5b66448733c2d60644`. Research checkpoint commit:
`d4d3d631f0c3f559a5f1a43746b3ced8fca29def`; final delivery metadata commit/latest-head CI
is recorded in the PR and final handoff rather than recursively embedding its own SHA here.

**Outcome B:** no sufficiently clean current native update target/effects/class/result contract
was established. No `update_app`, update permission/configuration, or speculative discovery tool
is shipped. This is not a claim that updates are unsupported, and no candidate/404-only inference
is used. Verified legacy source/SDK, earlier forced associated-Custom-Compose transition, native
fixture evidence and exact reopening criteria are recorded in RESEARCH; PROJECT records final
scope, DECISIONS rejects a force/edit/reinstall workaround. README/config/release files need no
change because no capability ships. Existing AI disclosures are untouched.

**Genuine live fixtures:** community IT Tools (`big-bear-it-tools`, pinned catalog image) and
official BentoPDF (`bentopdf`, version/image 2.8.8), installed through ordinary App Store UI,
one supported Compose POST each. Both had canonical catalog/repo IDs, resolvable installed and
catalog Compose, no volumes and no available update. The original two non-store apps lack those
canonical/repo IDs and have fixture-specific catalog 404s; store IDs and false controlled/update
flags alone do not prove origin. Normal UI history establishes the native origins. All six MCP
read tools plus stop/start/restart worked on both IDs, with state/health readback. No fixture
Compose was edited. No genuine native update candidate or live native update/permission UAT was
possible; forced custom characterization is not relabeled native acceptance testing.

**Cleanup verified:** one MCP uninstall request per native fixture, explicit
`delete_config_folder=false`, then supported readback verified both absent. Only
`compose-3312d0c25fc48cbe` and `mcp-test-nginx` remain; unrelated apps/data were not removed.
The earlier custom fixture had already been removed. No OS/host/internal-file control was used.

**Secondary finding:** native catalog discovery/detail and official Compose retrieval work.
Both tested native install mutations used the documented Compose POST with repository metadata,
not a verified distinct native-ID mutation API. A future store-install capability needs trusted
selection/association/risk checks; universal equivalence with arbitrary imports is unproven.
No App Store install tool was implemented.

**Executed local gates:** format check, lint, production/test TypeScript checks, mocked tests
**500/500 in 28 files**, and production build passed after final live cleanup. Cached production
Docker build (`zimaos-mcp-server:phase5-research`), canonical deployment Compose validation,
final diff/scope/secret checks and credential-ignore verification also passed. Research checkpoint
CI [37967344948](https://github.com/lvgvs/zimaos-mcp-server/actions/runs/37967344948) passed all
three required jobs; CodeQL [37967342909](https://github.com/lvgvs/zimaos-mcp-server/actions/runs/37967342909)
passed both analyses and its aggregate check. PR readback confirmed expected head, OPEN/unmerged,
no auto-merge and no unresolved review threads. This status-only delivery update must also pass
latest-head PR checks; their final evidence belongs to the live PR/final handoff.

**Delegation/quota:** Qwen performed substantial research, not Git/source/README authoring. Last
native-store child hit its 50-call cap without writing its report; parent preserved/reviewed its
handoff and verified only decisive current schema/documentation facts. No VM implementation
revision mapping was established. Permanent AGENTS quota guard remains the single original
authorized edit (installed at 30% session / 54% weekly remaining); the earlier CAUTION
checkpoint/pause is retained below. Latest decisive-review usage: 96% session / 45% weekly
remaining, normal. No quota redemption or parent-model substitution was performed.

**Release/deployment:** immutable v0.1.0/tag/Release/GHCR aliases/Compose asset remain out of scope
and untouched. Read-only verification matched the approved post-PR23 Release body/metadata,
tag source, asset ID/bytes/SHA-256 and four public image aliases at the original digest; only
the asset's mutable public download counter advanced. No new Phase 5 image publication is
authorized. Existing v0.1.0 deployment remains the public digest-pinned Custom App artifact;
no update capability is advertised.

**Blockers/manual action:** current upstream update contract/mapping and genuine transition
evidence required to reopen implementation; no VM cleanup or credential entry remains for the
user. Manager should review the final Outcome B OPEN PR; do not merge or begin a later phase.
The following sections are retained chronological checkpoints, not current authorization/state.

## Historical resumed native App Store characterization (2026-10-09)

Manager authorized resume on the existing `feat/update-app` worktree. Fresh live usage:
session 82% / weekly 49% remaining (normal); HEAD/main/origin-main remain
`d6c65ae0015f1cbf17b95e5b66448733c2d60644`, with the same four Markdown files modified.
No AGENTS edit. Prior verified provenance and disposable forced-update observations are retained;
the interrupted mapping child's public-source leads remain pending decisive parent verification.

**Evidence correction:** manager confirms the two baseline apps are non-App-Store installations
(the disposable test app and MCP server). Association-like metadata and their catalog-Compose
404s do not establish native App Store origin or lack of native retrieval/update support.
This resume will use the normal supported App Store flow to create a genuine benign fixture,
verify existing MCP reads/control, then return to update eligibility/semantics. Catalog install
is secondary research only, not a new feature authorization. Outcome A/B/C remains open.

**Native fixture checkpoint:** installed IT Tools from the community App Store and BentoPDF
2.8.8 from the official Zima App Store, both via ordinary UI Install, one Compose POST each.
Both have zero volumes; BentoPDF's inspected catalog Compose had no detected elevated risk.
Catalog discovery/detail uses v3 app-store paths; both native mutations used documented v2
Compose POST with repo association. Installed/catalog Compose retrieval returned 200 for both.
Non-store baseline 404s remain fixture-specific. All six existing MCP read paths and stop/start/
restart worked on both stable IDs with state/health readback. No existing app or fixture Compose
was edited. Both report `is_uncontrolled=false` and no available update;
the upgradable list is empty. RESEARCH contains precise metadata/field limitations.

Both fixtures remain running for the remaining update research; cleanup is pending until they
are no longer useful. A bounded Qwen native-install/update-eligibility research task is running;
Hermes owns decisive review. No shipped update code, native update mutation, outcome, commit,
push or PR yet. Current usage after this bounded live pass: session 67% / weekly 46% remaining,
normal. Next: review child evidence when returned and resolve supported candidate/target semantics
without manufacturing an old version or treating lack of available updates as lack of support.

## Historical Phase 5 manager pause (2026-10-09)

Phase 5 is paused; the verified checkpoint below is preserved, not authorization to continue.
The existing Qwen runtime-mapping child `sa-0-77ff3af3` was narrowly interrupted after its
latest recorded short schema-inspection commands returned. No new child was launched.
Its unfinished public-source findings are **UNVERIFIED / pending Hermes review**, not project
facts. A short preservation note, public downloads and transcript snapshot are retained under
profile scratch: `phase5-pause-checkpoint.md` and `phase5-pause-evidence/`; the original transcript
is `cache/delegation/live/deleg_e49cc85e/task-0.log`. Completion now confirms **interrupted**
while waiting for a model response; no final research report was returned. The superseding
steer did not land before termination. Preserve the transcript/artifacts for later review;
the child is no longer running.

Last verified work remains the disposable IT Tools PATCH characterization and cleanup below.
Runtime implementation mapping, controlled-store availability semantics, exact acceptance
normalization and Outcome A/B/C remain unresolved. No substantive child review, further research,
implementation, UAT, full gates, commit, push or PR occurred during pause preservation.
AGENTS and PROJECT were not edited for this pause; v0.1.0 and its published artifacts are untouched.
On explicit manager resume: reread this checkpoint, recheck live Codex usage and Git state, then
review the preserved partial child evidence before selecting any further work; do not repeat
completed provenance research. Until then, stop.

## Phase 5 last verified checkpoint (2026-10-09)

- **Milestone:** update-app investigation in progress; Outcome A/B/C not yet selected.
  Working branch `feat/update-app`, base/current HEAD
  `d6c65ae0015f1cbf17b95e5b66448733c2d60644`;
  canonical https://github.com/lvgvs/zimaos-mcp-server. No Phase 5 commit, push or PR yet.
- **Completed:** Phase 5 authorization appended to PROJECT; one-time manager-authorized
  parent-model quota guard installed in AGENTS and its isolated diff verified. Installation
  live usage: 30% session / 54% weekly remaining (controlling 30%, normal). Before reviewing
  Qwen's result: 26% session / 54% weekly (controlling 26%, normal); neither caution nor hard
  stop entered at these checkpoints.
- **Delegation / parent verification:** Qwen finished bounded official discovery/repository
  analysis without tracked edits. Hermes pinned and independently inspected the decisive
  official CasaOS-AppManagement spec/handler/service. RESEARCH records corrections: control
  permission reuse is forbidden; omitted-force equivalence, reliable rollback/storage retention,
  and successful completion from idle/disappearance are not established. Community mirror
  attribution is corrected. No speculative implementation accepted.
- **Actual verification:** AGENTS Prettier and diff checks passed at installation; formatting
  and diff checks passed for all four changed Markdown files at this research checkpoint.
  Production build passed on resumption. Full tests/lint/typechecks/Docker/Compose gates have
  not yet been rerun. Fresh raw-API disposable update characterization is recorded below;
  no shipped MCP update tool or UI UAT claim. Phase 4 results remain historical.
- **Remaining:** current ZimaOS API/fixture/effects/observability verification and outcome choice;
  eventual full local gates and checked OPEN, UNMERGED PR. No new manager product decision
  identified yet. Published v0.1.0/artifacts and deployment files remain unchanged; no Phase 5
  image or new deployment readiness claimed. Preserve the completed scratch report rather than
  rerunning bulk child discovery. No manager action required by this checkpoint.

**Focused follow-up completed:** Qwen's second bounded research report is preserved in profile
scratch; no child remains running. Hermes checked live usage before review (21% session / 53%
weekly remaining, normal), verified published SDK integrity/gitHead, actual Git tag target and
official guide/explorer in the browser. Matching SDK/source provenance is not proof of the VM's
binary version or omitted-force server binding. No speculative implementation accepted.

**Fresh read-only VM evidence:** v1.7.1, two pre-existing apps; generated Compose app running,
`mcp-test-nginx` exited. Neither has an available update. Both contain association metadata but
their store Compose lookups return 404; upgradable list is empty. Supported catalog GET and
bounded nested traversal identified possible fixture candidates. Credentials remained ignored
and unprinted; no existing app was changed. RESEARCH records failed scratch response-bound and
shape assumptions as well as the corrected successful read, not fabricated update acceptance.

**Historical quota-caution checkpoint:** controlling live usage reached 15% (session 15%, weekly
52% remaining), entering CAUTION, not HARD STOP. Finish this bounded evidence/documentation
checkpoint rather than beginning a new large implementation or live mutation package. Changes
remain uncommitted in AGENTS, PROJECT, STATUS and RESEARCH; no release/ref/image change. On
resumption check live usage and Git state, retain both completed child reports and primary-source
scratch evidence, then inspect a resolvable benign catalog candidate (e.g. `big-bear-it-tools`)
and design the one-shot disposable update characterization before making any real mutation.
Do not use either pre-existing app as the fixture. Outcome/implementation/full gates/OPEN PR
remain unfinished; this is a quota-caution checkpoint, not a new manager approval requirement.

**Resumed verification:** live usage on resume was session 100% / weekly 51% remaining,
controlling 51% (normal); after this bounded live pass, session 93% / weekly 50%, normal.
Existing diff and complete current project-state files were read; AGENTS was not edited again.
Supported app-management `/info` reports architecture only, not a build/version. A new bounded
Qwen task is checking only the remaining public v1.7.1 service implementation mapping, without
repeating completed provenance research; its result is pending parent quota check/review.

**Candidate/live findings:** three registered catalog Compose candidates resolved. IT Tools
had no detected elevated risks and no volumes; Homepage was excluded for Docker-socket access.
A fresh benign IT Tools fixture with a verified older image tag was dry-run validated and
installed once. It reported uncontrolled=true/updateAvailable=false. Explicit force=false PATCH
was a no-op; one separate force=true PATCH was asynchronously accepted and later observed at
the store target version in both Compose and the running container. Health was 200; selected
marker/label/port fields persisted. Initial Compose/health read preceded container recreation,
so it was not treated as completion. No rollback or general retention guarantee was established.
The fixture was deleted once and exact baseline IDs/statuses restored; both pre-existing apps
were untouched. Detailed limitations and supported request paths are in RESEARCH.

**Next bounded step:** review the pending mapping evidence, characterize the ordinary controlled
store availability path and exact acceptance envelope if safely justified, then choose A/B/C.
Do not infer product support from the successful forced uncontrolled-fixture update. No code,
commit, push, PR, stable release/image/asset change or new manager product decision yet.

## Phase 4 final durable-documentation checkpoint (2026-10-09)

- **Release line / publication record:** `v0.1.0` is the selected first stable release;
  package/lockfile version is `0.1.0`, changelog date 2026-10-09. Publication state is authoritative
  in Git tags, GitHub Releases and GHCR aliases rather than this source document.
- **Completed history/privacy reconciliation:** PR #20 was Squash merged, its author used the
  approved GitHub noreply identity, GitHub signing verified, exact-head CI/CodeQL/GHCR passed,
  and tracked superseded SHA/private-email occurrences were zero. Old directly resolvable
  GitHub objects are accepted; no Support/purge work is requested. The local-only rewrite
  safety ref remains retained until separately authorized cleanup.
- **Runtime evidence:** external runtime UAT is complete on the source tree now reachable as
  `c66254b218afd9436e5931e66518ece88ff58c5e` and unchanged tested image digest
  `sha256:78d1e7720d844f72b472d671cca2691c87069a87b78d9d7649ab6945a8d57535`.
  Its OCI revision predates the metadata-only history rewrite. No external UAT was repeated
  for that rewrite, reconciliation, or this documentation checkpoint.
- **Intended release source:** the protected-main squash merge containing this final durable
  checkpoint, not an earlier reconciliation artifact. Its exact SHA/digest/checks are validated
  in the external release handoff and Git/workflow records. Approved tag-driven promotion reuses
  the existing exact-main artifact; publication needs no follow-up source-content/status commit.
- **Scope / verification:** documentation only; publication-state prose is valid on both sides
  of release. Historical checkpoints below retain period-correct statements, not current gates.
  Release notes and AI disclosures are unchanged; runtime, dependency, deployment, workflow,
  permission and security behavior are unchanged. No local model/child/delegation or live tests.
  Formatting, lint, production/test TypeScript checks, all 500 mocked tests across 28 files,
  production build, Docker build, Compose validation and whitespace checks passed locally.
- **Preparation record:** branch `docs/v0.1.0-durable-release-state`;
  canonical https://github.com/lvgvs/zimaos-mcp-server. Exact containing SHA is available from Git.
  Manager review governs the PR; explicit release authorization governs tag/Release/promotion.
  Known limitations remain below; no new runtime blocker or architecture decision was found.

## Historical Phase 4 protected-main history-rewrite reconciliation (2026-10-09)

- **Recovery / current milestone:** clean local `main == origin/main` at
  `d05283357e42780e02484de6727b97ce53e5c325` before this PR; tree
  `6db09806fc394ce0aa138f842bb0416e01f74f77`. Protect main is active with no bypass,
  non-fast-forward protection, PR requirements and all three required checks intact.
  No release tag or GitHub Release exists. Working branch `docs/history-rewrite-reconciliation`;
  canonical https://github.com/lvgvs/zimaos-mcp-server. Exact containing commit is available from Git.
- **Completed rewrite:** seven consecutive commits were reconstructed with the repository's
  GitHub noreply author email; trees, full messages, names, timestamps and committer metadata
  were preserved. Parent identities necessarily changed; invalidated GitHub signatures were not
  copied. No source-content change. The local-only safety ref is retained untouched.
  Old GitHub commit objects may remain directly resolvable; the manager accepts this and does
  not request Support/purge work. This is not a release blocker.
- **Reference audit / changed components:** all tracked files audited. Runtime/source links
  identify reachable tree-equivalent commits; historical baselines are explicitly equivalents.
  The old immutable GHCR tag spelling is generalized while its actual digest/workflow evidence
  is preserved, not renamed to an unpublished replacement tag. Changes are limited to STATUS,
  PROJECT, CHANGELOG, release guidance and research. READMEs/AI disclosures and proposed public
  notes are unchanged. No runtime, tests, dependencies, Docker, deployment, workflows, security
  behavior, permissions, external UAT or delegation changed/occurred.
- **Runtime UAT / artifact boundary:** accepted source tree is now reachable as
  `c66254b218afd9436e5931e66518ece88ff58c5e`; accepted image remains
  `sha256:78d1e7720d844f72b472d671cca2691c87069a87b78d9d7649ab6945a8d57535`.
  Its OCI revision predates the metadata-only rewrite. External UAT was not repeated.
  Baseline main CI/CodeQL/GHCR runs succeeded; its artifact is not the final release source.
- **Local verification:** formatting, lint, production/test TypeScript typechecks, all 500 mocked
  tests across 28 files, production build, Docker build, Compose validation and whitespace checks
  passed. Privacy scan: zero occurrences of all seven superseded SHAs and of the previous private
  email in tracked files. No live integration/Inspector tests or mutations were run.
- **Manager gate:** open one docs-only PR and stop unmerged for manager review.
  If approved and merged, that final protected-main merge
  becomes the release-source candidate; exact SHA/digest/checks belong in the verified PR/release
  handoff, without another status-only publication. No tag/Release/promotion is authorized.
  Existing limitations remain; no new architecture decision or factual runtime blocker found.

## Historical Phase 4 final release-metadata checkpoint (2026-10-08)

- **Current milestone:** manager-selected first release version `v0.1.0`; dated changelog
  and proposed public release notes prepared, not published. Phase 3 remains the feature cutoff.
  Tag creation, `v0.1.0` / `stable` / `latest` promotion and GitHub Release require final manager approval.
- **Recovery / Git:** fetched origin; clean synchronized `main` at
  the source tree now reachable as `5ff304423e937f71f4a5e08994e4ab1b173566e9`, no staged/unstaged/untracked work or stashes,
  and no interrupted release-metadata branch. Unrelated bearer-fix branch preserved.
  Working branch `docs/v0.1.0-release-metadata`; repository https://github.com/lvgvs/zimaos-mcp-server.
  Exact containing commit is available from Git; final merged SHA/digest belongs in the PR handoff.
- **Changed components:** changelog first-release facts moved unchanged below an empty
  `[Unreleased]` into `[0.1.0] - 2026-10-08`; release guidance/scope/status distinguish version
  selection from publication approval. Proposed notes: `docs/RELEASE-NOTES-v0.1.0.md`.
  Package/root lock versions all verified as `0.1.0`, with no edits needed. Accurate README
  pre-release wording and EN/TR parity remain unchanged, including AI disclosures.
- **UAT identity / scope:** external runtime acceptance remains tied to
  the source tree now reachable as `c66254b218afd9436e5931e66518ece88ff58c5e` and
  `sha256:78d1e7720d844f72b472d671cca2691c87069a87b78d9d7649ab6945a8d57535`.
  No external UAT repeated, runtime/dependency/Docker/deployment/workflow/security changes,
  child/subagent delegation, release tag, GitHub Release or stable/latest promotion.
- **Verification:** local format check, lint, source/test TypeScript checks, 500/500 mocked tests
  (28 files), production build, Docker build (`zimaos-mcp-server:release-metadata`), Compose
  config validation and diff checks passed. Exact-head CI/CodeQL/trusted-main GHCR still require
  verification before handoff. The new metadata-only main artifact is the intended promotion source candidate,
  subject to manager approval, not a newly externally runtime-tested artifact.
- **Blockers / next manager action:** no new factual runtime blocker found; existing limitations
  remain documented below. Review the exact source/digest and proposed notes, then explicitly
  authorize actual release actions. No new architecture decision requires review.

## Historical Phase 4 final external runtime-UAT checkpoint (2026-10-08 UTC)

- **Current milestone:** external runtime UAT is complete, based on manager/user-reported
  normal-user results. Phase 4 still awaits explicit first version/tag/GitHub Release approval;
  Phase 3 remains the feature cutoff. No later-phase work or release publication is authorized.
- **Reachable tree-equivalent runtime-tested source:** `c66254b218afd9436e5931e66518ece88ff58c5e`.
- **Runtime-tested image:**
  `ghcr.io/lvgvs/zimaos-mcp-server@sha256:78d1e7720d844f72b472d671cca2691c87069a87b78d9d7649ab6945a8d57535`.
- **Completed runtime gates:** fresh normal-user Custom App installation / first start / health;
  modern `2026-07-28` discovery/tools list and reads; independent default-off permissions;
  enabled start/stop/restart, benign Compose install/uninstall and read/validate/edit;
  modern risky approval + positive MRTR continuation + risk-removing repair; wrong MCP token,
  wrong ZimaOS credentials and unreachable URL failure modes; app restart and full VM reboot
  persistence; release-candidate upgrade; MCP server uninstall and clean canonical-YAML reinstall.
  Clean reinstall used the exact digest, not generated old `x-casaos` / `store_app_id` metadata,
  and constitutes the passed fresh normal-user runtime installation UAT.
- **Risky-flow evidence:** only `cap_add: [CHOWN]` was introduced on `mcp-test-nginx`.
  Inspector disclosed operation/target/base/exact UTF-8 proposal hashes, introduced risk delta,
  expiry within 300 seconds, and a boolean control; explicit user approval led to
  `accepted` / `changed` and confirmed CHOWN readback. Removing only `cap_add` validated with
  `requiresApproval=false`, applied with `accepted` / `changed`, preserved the benign marker,
  and left app health healthy / nginx running. Exact readback hashes and all reported gates
  are recorded in `docs/RELEASE.md`; this is targeted repair, not a general rollback guarantee.
- **Failure semantics:** initial upstream login failure exits before MCP/health listening,
  so bad credentials/URL can produce connection refused, not `/health` 503. Repeated bad-login
  restarts triggered ZimaOS rate limiting. Correcting credentials/URL restored 200 / `ready:true`.
  A running server's authenticated readiness probe may return 503 for degraded readiness.
- **Recovery / scope:** found clean synchronized `main` at the runtime-tested SHA, with no
  staged/unstaged/untracked docs work, stashes or existing final-UAT branch. A transient DNS
  fetch failure cleared on retry. Working branch `docs/phase4-final-runtime-uat`; canonical
  https://github.com/lvgvs/zimaos-mcp-server. Primary-only reconciliation, no delegation,
  new external runtime tests/mutations, runtime changes, dependency changes or architecture decisions.
- **Verification / publication:** local format, lint, source/test TypeScript checks,
  500/500 mocked tests (28 files), production build, Docker build
  (`zimaos-mcp-server:phase4-final-uat-docs`), Compose config validation and diff checks passed.
  Exact-head CI/GHCR must also be verified. Record final merge SHA/digest in the PR handoff, not another
  STATUS-only publication commit. A newly published docs-only image is distinct from the
  runtime-tested digest above; external UAT was not rerun on it.
- **Preserved boundaries / next manager action:** Inspector Web must use browser-local loopback
  or trusted HTTPS with browser security enabled. The LAN-origin failure was Inspector-side,
  not a modern server defect. Modern native approval remains required for risky install/edit;
  legacy read/permitted benign operations remain available, with risky calls fail-closed and no
  shim/text bypass. Existing AI disclosures remain unchanged. Public source/GHCR access is approved;
  no fresh-install/UAT blocker remains. Review the checkpoint and approve the first version,
  source artifact and release notes when ready; do not create a tag/release before approval.

Earlier dated checkpoints below are historical evidence, not outstanding UAT instructions;
this final runtime-UAT checkpoint supersedes their pending installation / approval UX gates.

## Historical Phase 4 Inspector Web negotiation diagnosis (2026-10-08 UTC)

- **Baseline / recovery:** canonical https://github.com/lvgvs/zimaos-mcp-server;
  branch `fix/modern-protocol-discovery`, baseline
  the source tree now reachable as `dc0dad800b57019122b0e584ddc7473fc39fe3d1`, equal to the then-current `origin/main` tree before edits.
  Repeated interruptions left no source changes, commits, pushes or defect PR.
  Interrupted Qwen research produced no usable edits; replacement read-only research's
  claimed missing SDK discovery support was independently disproved and rejected.
- **Root cause:** official Inspector 2.9.0 Web request tracking calls
  `crypto.randomUUID()` on a non-secure, plain-HTTP LAN page origin. Chromium exposes
  no such function there. The client throws before `/api/mcp/send`; its browser probe
  classifier masks that TypeError as no modern evidence and emits the reported pinned
  version error. This is not a server negotiation defect. No runtime/dependency,
  legacy, approval, permission or security-policy change is justified.
- **External diagnostics, not UAT acceptance:** reproduced the exact Web error using
  the configured MCP credential; backend connect/events returned 200, but discovery
  was never sent. The same remote endpoint through loopback Web Inspector negotiated
  `2026-07-28`: discovery POST 200 JSON, matching protocol/method headers,
  `supportedVersions: ["2026-07-28"]`, followed by successful tools/list. No application
  tool mutation or risky approval was attempted externally. The manager's external TUI
  success and earlier local Web success remain consistent with this origin dependency.
- **Candidate unchanged:** manager-reported deployment is
  `ghcr.io/lvgvs/zimaos-mcp-server@sha256:5ee845a9d8cc99cfb8d808168c5a1f141064e5314a8adc6ea10bbc35f4e07495`.
  No new runtime artifact is needed for this diagnosis; public GHCR access remains the
  previously verified release checkpoint, not a new visibility audit.
- **Documentation / verification:** README EN/TR explain client compatibility and the
  Inspector secure-origin requirement; existing AI disclosures remain unchanged.
  Local format, lint, source/test typechecks, 500/500 tests (28 files), and build passed;
  the 43 HTTP/approval tests prove modern input-required and legacy fail-closed behavior
  with mocked ZimaOS services. No new automated tests or architecture decisions.
- **Remaining gate at diagnosis (now passed above):** manager reruns the affected Web connection and risky-approval UX
  from browser-local loopback or trusted HTTPS. Remote localhost must not be confused
  with the browser's own localhost. Do not disable browser security, add a legacy shim,
  or change server authentication/CORS to work around this client-side failure.
  Real-user UAT and final tag/release approval remain manager-owned.

ZimaOS MCP Server. This file is written so a fresh implementation chat can resume
without prior conversation context. Read `AGENTS.md` and `PROJECT.md` first; they are
authoritative.

## Historical Phase 4 public image access complete — then awaiting fresh-install UAT (2026-10-07 UTC)

- **Source / baseline:** https://github.com/lvgvs/zimaos-mcp-server is PUBLIC. Clean `main`
  was synchronized at the source tree now reachable as `26adf8d403c92cc6cf5d295741c7eb9a5b136278` before this documentation
  update. Working branch: `docs/phase4-public-image-checkpoint`; Hermes/local Git retains
  commit/push ownership. This STATUS-only change follows the protected-main, Squash-only PR
  workflow; no direct-main push or child/subagent delegation.
- **Security detour closed:** PR #10 was Squash-merged at that baseline. CodeQL alert #1,
  `js/polynomial-redos`, is fixed, not dismissed/suppressed. Post-merge CI `37664511798`
  passed all three required checks; CodeQL `37664511789` completed successfully. The PR #9 /
  failed-analysis checkpoint below is historical and no longer a blocker. Do not redo the fix.
- **Owner-reported GHCR review / cleanup:** before public exposure, the owner reviewed retained
  versions, removed pre-migration/private-history tagged artifacts and the stale pre-release
  `latest` tag, and retained seven canonical tagged versions plus sixteen untagged provenance/
  SBOM-related versions. These are the owner's pre-update inventory counts, not an independent
  API enumeration or a promise that publication of this update leaves the counts unchanged.
  Package visibility is now PUBLIC; the private-registry UAT path is not being pursued.
- **Pre-update artifact / publication:** GHCR `37664593471` succeeded for the pre-rewrite identity
  of the tree-equivalent baseline above, not for the replacement commit identity;
  its pre-rewrite immutable commit tag and then-current `edge` identified
  `ghcr.io/lvgvs/zimaos-mcp-server@sha256:bd67e42542a3fe82604a3d51419d2863d5bfbc084d6489633381c94b9471b2f3`.
  This is development content, not an approved stable release.
- **Anonymous access verified:** without GitHub credentials, pull-token and exact-digest manifest
  requests returned HTTP 200. The registry digest and independently computed manifest SHA-256
  matched. Docker pull with an isolated empty credential configuration succeeded, and image
  `RepoDigests` matched exactly. Existing base-layer cache was reused; authentication was clean,
  not the entire layer cache. Package-settings API access still lacks `read:packages`, but that
  does not block the independently verified intended anonymous distribution path.
- **Optional external scan:** OpenVuln/GLM was attempted only as an optional extra review.
  The manager reports its GitHub OAuth/sign-in flow is broken. No scan completed and no findings
  exist; it is neither a completed audit nor a release blocker.
- **Executed reconciliation gates:** format/diff checks, lint, production/test TypeScript checks,
  500/500 mocked tests across 28 files, production build, Docker build
  (`zimaos-mcp-server:phase4-status`) and Compose validation passed. No new live VM test or UI
  installation was performed. Only STATUS changes; runtime, tests and deployment remain unchanged.
- **This checkpoint / candidate selection:** only STATUS is reconciled; earlier engineering
  evidence and limitations remain below. After this PR's checks and Squash merge, verify clean
  synchronized `main`, exact-head CI/GHCR, and anonymous readback of the new main's immutable
  SHA tag/digest. Use that artifact for upcoming UAT; do not assume the pre-update `bd67...`
  digest is still the candidate. Record exact post-merge identifiers in the verified PR handoff
  rather than creating an endless chain of status-only publication commits.
- **Next real release gate:** fresh normal-user ZimaOS Custom App YAML installation and first
  start/health, performed by the manager/user with a digest-pinned image and mutation permissions
  off. No fresh UI UAT has started; developer live/container tests are not a substitute. Stop
  after this documentation PR and artifact verification, before starting UI UAT. No final
  version/tag/GitHub Release is approved or created; Phase 3 remains the feature cutoff.

## Historical Phase 4 bearer-parser CodeQL hardening — superseded PR review gate (2026-10-07 UTC)

- **Source / workflow:** https://github.com/lvgvs/zimaos-mcp-server, PUBLIC;
  working branch `fix/linear-bearer-auth` from synchronized main
  `710e95cbbf85a5e51c07d320d4f6cbc45c07ae61`. Main protection is now active with no bypass,
  Squash-only PR merging, zero required human approvals, resolved conversations and all three
  up-to-date CI checks. Hermes/local Git retains commit/push ownership; no direct-main push.
- **Finding / fix:** HIGH CodeQL alert #1, `js/polynomial-redos`, in bearer Authorization parsing.
  The overlapping whitespace/token regex is replaced with fixed-size scheme checking and
  linear built-in trim/includes operations, without regex or reliance on the wire-header cap.
  Existing case-insensitive scheme, separator/trimming, single-line credential syntax and both
  timing-safe comparison paths are preserved. Other auth/approval behavior is unchanged.
- **Regression evidence:** the actual HTTP auth boundary failed the new 60,000-space malformed
  credential test before the fix (about 2.38 seconds against a generous one-second ceiling),
  then passed. Boundary tests include line terminators and million-character malformed values;
  real HTTP/MCP tests cover supported syntax, and spies verify both timing-safe mismatch paths.
- **Executed local gates:** focused HTTP tests 37/37; full tests 500/500 across 28 files;
  formatting/diff checks, lint, production/test typechecks, production build, Docker build and
  Compose validation passed. Staged-change and full reachable branch-history Gitleaks scans
  found zero leaks. No new live VM test.
- **PR checkpoint:** https://github.com/lvgvs/zimaos-mcp-server/pull/9 is OPEN and unmerged.
  Fix commit `af8ea7c9a757f253b8afaea60fb687191a69943e` passed all three required checks in
  CI `37641564270`. This documentation-only checkpoint preserves the same implementation/tests;
  verify fresh checks against the latest PR revision rather than inferring them from that run.
- **CodeQL blocker at fix commit:** default-setup run `37641555193` completed with failure before
  either analyzer executed; both check entries stayed queued, with no logs/annotations or PR
  analyses uploaded. The rerun API returned HTTP 500. Cause is unverified; repository Actions
  is enabled, allows all actions and does not require SHA pinning. Do not weaken settings or
  claim an empty analyses list proves zero findings. A fresh completed PR analysis is required.
- **Manager review gate:** verify all three required CI checks plus
  both CodeQL categories against the latest PR revision. Confirm alert #1 is
  absent and no new alerts are introduced; report the PR/results without merging. The main alert
  remains open until the fix reaches main; do not dismiss or suppress it. No GHCR publication/
  visibility/tag/version change, release or child model. Fresh Custom App UAT remains pending.

## Historical Phase 4 protected-main PR contract transition (2026-10-07 UTC)

- **Source / baseline:** https://github.com/lvgvs/zimaos-mcp-server is now PUBLIC, branch `main`.
  Baseline `19197558581181e2f36c6dd4db99530e3cb67398` has verified exact-head CI `37630251531`
  and GHCR `37630399683`. Its current-tree cleanup is complete; historical records remain intact.
- **Operating contract:** AGENTS, contribution and release guidance now require short-lived
  branches, Hermes/local Git / GPT-6.1 Sol commits/pushes, PRs to `main`, all required CI checks,
  current branches when required, resolved conversations, Squash-only merging and safe post-merge
  synchronization/branch cleanup. No owner/admin bypass or single-maintainer approval count.
  ChatGPT-manager direct repository writes/commits/pushes remain prohibited. Safety, clean-room,
  README parity, product scope and manager/release gates are unchanged.
- **One-time transition authorization:** this containing commit is the manager-authorized FINAL
  direct-main push while protection is inactive. Future normal changes must use PRs even before
  protection activation. Preflight found an existing `Protect main` draft with enforcement
  `disabled` and no classic main protection; no repository setting or ruleset is changed here.
- **Local verification:** format/diff checks, lint, production/test typechecks, 474/474 tests
  across 28 files, production build, Docker build and Compose validation passed. Parent-only
  documentation review; runtime, tests, dependencies, workflows, both READMEs and PROJECT are
  unchanged. No new live VM test; this containing commit needs exact-head CI/GHCR after push.
- **Next manager action:** activate/configure main protection and Squash-only repository merging.
  Stop after exact-head CI/GHCR and clean synchronized-main verification. GHCR/package visibility,
  retained-version exposure, fresh Custom App UAT and the final release remain separate gates.

## Historical Phase 4 public pre-release source approval (2026-10-07 UTC)

The final public-exposure audit passed at `ea558c4bf5f7a8e029a4c103cc15bf9cf3923ec6`.
No repository/public-corpus secret or private infrastructure leak was found. The canonical source
repository is manager-approved for public pre-release exposure; it remains PRIVATE pending the
owner's visibility transition. GHCR visibility/retained-version exposure and the final version/tag/
GitHub Release remain separate, unapproved gates. Fresh Custom App installation UAT is still pending.

- **Current-tree cleanup:** the one-off audit report was removed without rewriting history.
  Both READMEs, PROJECT and release guidance distinguish approved source exposure from package/
  release gates. No other disposable publication artifact was identified; durable engineering
  files and historical checkpoints are retained. Runtime, tests and workflows are unchanged.
- **Previous checkpoint verification:** exact-head CI `37626797366` and GHCR `37626888867`
  succeeded at the audited commit above. This cleanup commit requires its own CI/GHCR verification.
- **Cleanup verification:** format/diff checks, lint, production/test typechecks, 474/474 tests,
  production build, Docker build and Compose validation passed. Both GitHub-rendered README DOMs
  and translation parity were reviewed; phase specifications and fresh-install UAT requirements
  are unchanged. No new live integration test was needed for this documentation-only cleanup.
- **Next action:** complete cleanup verification, then stop for the owner visibility transition.
  Keep the historical repository PRIVATE + archived and leave GHCR visibility unchanged.

## Historical Phase 4 pre-UAT candidate — automated hardening / image-access gate (2026-10-07)

- **Source / scope:** https://github.com/lvgvs/zimaos-mcp-server, branch `main`;
  canonical source is PUBLIC as a manager-approved pre-release project.
  Previous published artifact-policy commit: `5d59a52f272825ed26c980e16db13086aa777136`;
  runtime hardening is at `b6549cd59b4e93796ef9fd9f469a773278448ff4`. Hermes/local Git owns commits/pushes
  with the repository-local noreply identity. Phase 3 feature freeze is preserved;
  Product scope and the private/archived historical repository are unchanged; current Git rules
  are in AGENTS.
- **Digest issue closed:** identical Node 22 base index/base layers, varying project config /
  filesystem timestamps, npm logs and V8 compilation caches; equal TypeScript output bytes.
  Both rebuild non-reproducibility and unsafe tag-overwrite policy existed. Node 24 Actions
  runtime was not the app-runtime cause. No byte-for-byte rebuild guarantee is claimed.
- **Artifact-policy remote proof:** exact-source CI `37608826697` succeeded. GHCR `37608925235`
  attempts 1/2 succeeded; attempt 2 skipped building and reused the first inspected digest
  `sha256:bd43342131192cac9dffca5d8cbf8ccc876c22983219294b9f418dfad97aaa05`.
  Promotion reads each target back and rejects differing digests. Version promotion is prepared,
  not executed; old-release mutable-alias rollback requires explicit manager approval.
- **Configuration / error hardening:** complete decimal PORT; normalized origin-only URL;
  shipped placeholders and whitespace tokens rejected. Static config errors, sanitized startup
  and transport logs, generic upstream errors, bounded/normalized response-body failures across
  read, dry-run and one-shot mutation paths. No mutation retry was added.
- **Readiness / Docker:** supported authenticated device-info GET, shared in-flight bounded
  probes, exceptions/explicit failures fail closed, HTTP 503 for degradation. Docker uses the
  normalized configured port and requires HTTP 200 plus `ready:true`; response parsing/errors
  are silent. Local HTTP tests execute the actual Dockerfile command, including whitespace ports.
- **Dependencies / docs:** supported ESLint 10 / Node 22.13+ development minimum, patched Vitest
  and dev MCP client/transitives. Full and production npm audits each reported zero vulnerabilities.
  License findings recorded in RESEARCH. CHANGELOG remains Unreleased; version promotion / first
  release notes prepared only. Both public READMEs updated together; GitHub-rendered DOM,
  equivalent safety notes, section structure and non-prose code examples reviewed for parity.
  Security/contribution docs reviewed; TLS/trusted-network limitation made explicit.
- **Local gates actually executed:** clean dependency install, format/check, lint, production
  and test TypeScript checks, **474/474 tests across 28 files**, production build, production
  Docker build (`zimaos-mcp-server:phase4-runtime`), Compose config and diff checks all passed.
  Checksum-verified MIT Gitleaks 8.30.1 found zero leaks in staged changes and canonical-main
  history; ignored integration credentials were not part of either scan. Parent self-review only.
  New startup, secret-reflection, readiness and container-command regressions are mocked/local;
  CI remains VM-independent.
- **Live evidence:** authorized VM via compiled authenticated MCP: 15 tools discovered, two
  read tools succeeded, unauthenticated request rejected, default-off control denied; health
  200 → 503 → 200 under local transport injection. App-list baseline unchanged, zero mutations.
  Non-root production container on nondefault whitespace-normalized port 3123: actual Docker
  healthy → unhealthy → healthy after disconnect/reconnect of only the local container's bridge
  network. No VM OS/network change or app mutation. Temporary test containers removed.
- **Remote candidate verification:** runtime candidate `b6549cd59b4e93796ef9fd9f469a773278448ff4`
  exact-head CI `37617954220` and GHCR `37618074495` read back successful. Publication log and
  retained build record identify `sha256:e5109107428e522b7097ff6835f32c424371962a5a2d682334807e1b3ec94364`.
  Source/revision labels, provenance/SBOM and digest reference are available from the workflow;
  package-settings API access remains unavailable, as distinguished below.
- **Stop / manual gate:** anonymous GHCR pull-token request still returns 401; authenticated
  local manifest access returns 403 without `read:packages`. Package settings/version inventory
  cannot be independently enumerated. Manager reports private package and canonical-only WRITE
  linkage. No visibility change, deletion, final tag or GitHub Release; no Qwen/local/child model.
  Fresh real-user ZimaOS Custom App install has **not** happened; developer live/container checks
  do not substitute for it. Compose is validated, not yet normal-user UI-install-verified.
- **Exact next manager action:** approve an image-access path (public GHCR with retained-version
  exposure reviewed, or an intended supported UI private-registry
  flow for verification). Then use the exact candidate digest for FIRST REAL-USER UAT — fresh
  Custom App install + first start + health + authenticated read-only MCP + default-off denial.
  Do not use host-shell/PAT-in-YAML rescue or publish a final release. General Phase 3 limitations
  below, human approval UX and fresh deployment networking remain UAT/release gates.

## Historical Phase 4 artifact policy checkpoint (2026-10-07)

- **Active source:** canonical private repository, `main`; previous verified checkpoint
  `0f61a83186882cf0cf7da1d317311879f312305e`. Historical repository is private/archived,
  fetch-only locally, never synchronized. Manager reports canonical GHCR source linkage and
  canonical-only Actions WRITE access; post-relink rerun 36937958392 attempt 2 succeeded.
- **Image investigation:** both observed builds used the identical Node 22 base index.
  Matching base layers / differing project layers were verified from both attempt logs.
  Controlled same-source, fixed-base uncached builds reproduced config/filesystem timestamps,
  npm logs and V8 compile-cache variation; TypeScript output bytes matched. This is both
  rebuild non-reproducibility and unsafe overwrite policy, not a Node 24 application change.
- **Implemented artifact policy:** CI-success-only trusted main publication; SHA-pinned
  maintained Docker actions, pinned Node 22 base, runtime install-cache cleanup, revision/source
  labels, minimum provenance/SBOM, first-artifact commit sealing and digest-based promotion.
  Reruns reuse the existing commit artifact. Conflicts/auth/network failures fail closed;
  `edge` is development; stable/latest and prerelease promotion are separate, prepared only.
  Version workflow creates no Git tag/Release. Exact deployment/UAT uses image digests.
- **Executed gates:** 436 tests / 26 files passed; format, lint, both TypeScript checks,
  production build, Docker build, Compose config and diff checks passed. Policy tests use
  a fake Docker registry CLI; no real version tag or release alias was created for testing.
- **Next:** verify this checkpoint's CI/GHCR and same-head rerun stability, then continue
  configuration, readiness, secret-reflection and supported ESLint hardening. Fresh UI UAT
  and anonymous image-access/visibility decisions remain manager gates. No visibility change,
  old-version deletion, final release/tag, local model or child model used.

## Historical canonical migration — GHCR verified; manager review (2026-10-01 UTC)

- **Canonical source:** https://github.com/lvgvs/zimaos-mcp-server is a new PRIVATE
  repository, GitHub numeric ID `1400704911`, default branch `main`. Normal push imported
  the preserved sanitized candidate `a736778a4ba5527b5620bb0facbf4c2cf935e6e5` with 48 commits
  (47 original project commits plus the privacy checkpoint). The verified migration implementation is
  `a709194e536286a992953c27f55e59bb01ed67dd`, with 49 commits after the migration documentation
  and OCI source-label commit. The containing status-only checkpoint adds one commit;
  its own exact-head CI/GHCR must be verified after push. The earlier successful publication
  rerun required no new commit.
  Local `main` tracks the new `origin/main`; future development goes only here.
- **Private historical preservation:** https://github.com/lvgvs/zimaos-mcp-server-private-history
  retained original GitHub ID `1388638620`, original refs/history, PRs and Actions. It remains
  PRIVATE, not deleted or rewritten, with original main unchanged. GitHub archival was
  completed and read back after exact-head canonical CI/GHCR success; its branch/tag
  inventory remained identical. No old workflow was queued/running at freeze.
  Local `archive` is fetch-only with
  a disabled push URL; `remote.pushDefault=origin`. No dual-write, mirroring or synchronization.
- **Ref classification:** only `main` migrated. All eight inspected unique old branches were
  generated Dependabot updates, not manager/development work; they remain in the private
  historical repository. Recovery/candidate refs remain local-only. No old PR ref migrated;
  any subsequent automated Dependabot activity in the new repository is newly generated.
- **Privacy verification:** an independent bare clone of the new canonical repository
  matched the imported main tree/history; Gitleaks v8.30.1 full-history scan was clean.
  Main's 48-commit local preflight independently inspected 228 reachable blobs: no personal
  Hotmail metadata, RFC 1918 literals or real secret was found. No credential rotation
  indicated. Rewritten commit-reference consistency and approved external SHA pins remain
  intact; pre-rewrite registry tags are explicitly historical artifact identifiers.
- **Ownership/docs/image:** AGENTS now records Hermes/local-Git commit/push/history ownership
  and one canonical source, with no Git ownership for Qwen or external assistant-side writes.
  The manager-approved migration decision and registry findings are durable. PROJECT and
  both public READMEs remain unchanged; bilingual parity/links/disclosures were reviewed.
  Production Docker label `org.opencontainers.image.source` names the canonical repository;
  a built-image inspection verified the exact URL. Package name is unchanged.
- **Executed local migration gates:** 429/429 mocked tests in 25 files passed; dependency
  install, format, lint, both TypeScript checks, production build, Docker build
  (`zimaos-mcp-server:canonical-migration`), Compose config and diff checks passed.
  No live ZimaOS test or mutation was performed; no general Phase 4 hardening was started.
- **New-repository workflow evidence at imported head:** CI `36924353462` succeeded,
  including README parity and all configured quality/Docker/Compose gates. GHCR publish
  `36924353519` failed at tag push with `permission_denied: write_package`; login and image
  build succeeded. These are new-repository runs, not inherited old-repository evidence.
  At migration implementation head `a709194e536286a992953c27f55e59bb01ed67dd`, CI `36924944519`
  succeeded. After the owner granted the new repository Actions WRITE access, GHCR run
  `36924944585`, attempt 2, was rerun without a commit and succeeded, including tag push.
  `ghcr.io/lvgvs/zimaos-mcp-server:latest` and
  `ghcr.io/lvgvs/zimaos-mcp-server:sha-a709194e536286a992953c27f55e59bb01ed67dd`
  both published digest `sha256:ffc58b6cdfc1fcae2963edd533a178665e1aee75cba994427972adecead123e2`.
- **Package metadata limitation:** package metadata still returns HTTP 403 (`read:packages` absent).
  Current linked repository, package visibility and stale pre-rewrite version inventory are
  unverified. Hermes changed no package visibility/access setting or version; no old images were deleted.
  The canonical repository's working Actions WRITE path is verified by its own successful
  publication. Its image has the canonical OCI source label; that is not proof of the
  package settings' connected-repository field. The manager reports removing the old
  private-history repository's Actions access while retaining canonical WRITE access;
  this owner UI cleanup is manager-reported, not independently verified through the API.
  Access removal must not be conflated with unlinking the package, changing
  inheritance/visibility or deleting versions.
- **Next action:** verify this checkpoint's exact-head CI/GHCR, then stop for manager review.
  Owner may inspect/report the connected repository, visibility and retained old SHA tags.
  No general Phase 4 work,
  final release tag/GitHub Release/public visibility change, force push, Qwen or subagent.

## Historical pre-public sanitization checkpoint — superseded by migration (2026-10-01)

The snapshot below records the earlier stop. Its in-place force-push proposal is withdrawn;
the historical repository must not receive rewritten refs or future normal development.

- **Scope/state:** parent-only, manager-authorized privacy rewrite; no feature hardening.
  Original remote `main`: `835be86704b7a981054ea11c90483ec54a3d8a9c`
  (**pre-rewrite recovery identifier**, not a rewritten reachable commit).
  Local rewritten equivalent: `3767df680bce54b4d7799b0d7dfcd602034299ae`;
  the containing normal checkpoint commit is the local candidate on `main`.
  Local-only backup `refs/backup/pre-public-history-rewrite` and per-branch backups
  preserve recovery; the complete filter-repo commit map is retained locally.
- **Sanitization verified locally:** git-filter-repo v2.47.0 processed all 55 commits
  across `main` and eight inspected Dependabot branches; 54 commit IDs changed.
  No commits disappeared; parents/topology, names, dates and messages were preserved.
  The personal commit email was replaced exactly with the GitHub noreply identity;
  no Hotmail author/committer metadata remains in the rewritten candidate histories.
  Three path-scoped project examples now use RFC 5737 addresses; no RFC 1918 literal
  remains in rewritten branch content history. Current product-tree change is only
  a configuration comment, plus this checkpoint/SHA-reference documentation.
- **Secret/privacy scans:** Gitleaks v8.30.1 found no leaks before or after rewriting.
  The original-history scan was expanded to GitHub PR refs: 64 reachable commits
  (56 non-merge commits reported by Gitleaks), 243 unique blobs independently inspected.
  Additional token/key/bearer/credential/env/email/topology pattern checks found only
  code references, placeholders and mock fixtures; no real secret or local integration
  secret-value match was found. No credential rotation is indicated by these results.
  `.env.integration.local` remains ignored and untracked; scanner reports stay local.
- **SHA/documentation reconciliation:** current `main` Markdown commit references use
  the reliable old-to-new map; existing registry tags are explicitly pre-rewrite
  artifacts, and historical workflow evidence is not claimed for rewritten SHAs.
  External upstream SHA pins remain untouched. Both READMEs are unchanged, parent-reviewed
  for semantic parity, language links and the approved AI-development disclosures.
  AGENTS/PROJECT constraints remain intact. Dependabot tip-document reconciliation is
  pending the remote-ref decision; no remote candidate is claimed ready to push.
- **Local gates:** 429/429 mocked tests across 25 files passed; format check, lint,
  production/test TypeScript checks, production build, Docker build
  (`zimaos-mcp-server:history-sanitized`), deployment Compose config and diff check passed.
  Initial dependency installation inherited `NODE_ENV=production` and omitted developer
  tools; installing developer dependencies resolved that environment-only failure.
  No live VM test or mutation was performed for this history operation.
- **Blocking remote retention:** GitHub-managed `refs/pull/*` are read-only. Closed,
  unmerged PR #3 retains `refs/pull/3/head`, independently fetched and verified to reach
  seven commits with the personal email. Rewriting the nine writable branch refs alone
  cannot satisfy the full privacy-safe public-history requirement. Do not assume an open
  PR refresh purges closed PR refs or cached commit views. GitHub documents Support-assisted
  cleanup, but warns it will not remove non-sensitive data; success is not assured.
- **Remote/package status:** source repository freshly verified PRIVATE. No force push
  was performed; remote `main` remains at the original pre-rewrite head. Rewritten-head
  CI/GHCR runs do not exist yet. GHCR visibility/version inventory queries return HTTP 403
  because the available token lacks `read:packages`; stale published pre-rewrite tags
  may remain and have not been deleted. Visibility is unverified, not inferred.
  No release tag, GitHub Release, source/GHCR visibility change, local model or subagent.
- **Superseded next action:** the manager rejected the proposed in-place force-with-lease
  replacement and approved migration to a distinct canonical repository. Preserve the
  local candidate/backups and original private historical repository; never push rewritten
  history or synchronize future development to the archive.

## History-reference interpretation

The seven recent author-email replacements preserve source trees. Their reachable equivalents
are used for source/baseline links; original workflow runs and image OCI revisions still identify
pre-rewrite executions/artifacts. This does not attribute old CI or UAT to a new SHA or image digest.

Repository commit references below identify the rewritten equivalents after the approved
pre-public privacy sanitization. Historical CI/GHCR run IDs still describe executions
on the original, pre-rewrite commits, not verification of the rewritten equivalents.
Existing `sha-` container tags are intentionally retained as **pre-rewrite artifact
identifiers**; Git rewriting does not rename or delete registry images. Historical
snapshot SHA references in earlier file revisions are likewise pre-rewrite identifiers;
this current document reconciles the reachable repository commit references.

## Current phase / milestone

- **Phase 3:** complete and manager-approved. Final Phase 3 HEAD:
  `febdcf5c061edb9f21f80dc5115f30e51149de0b`.
- **Phase 3 milestones:** 3A `3102cdcd5533293c921c99c8f61e313daeed17b1`; 3B
  `14b8f44180d1e4fb37fafca79c5d86e73fec25f4`; 3C
  `60879a80d83659493e8256a765862c6e33cd5a4e`; 3D
  `8467546bd137d9bdb6703f3d4dde3c181264be58`; closing fix
  `febdcf5c061edb9f21f80dc5115f30e51149de0b`.
- **Phase 3 final verification:** **429/429** mocked tests passed. Lint, formatting, production and
  test TypeScript checks, production build, Docker build, ZimaOS deployment Compose validation,
  and `git diff --check` passed. Final-head GitHub CI run `36894143739` and GHCR publish run
  `36894143683` both completed successfully.
- **Phase 3 live acceptance:** a fresh benign existing-app edit returned normalized `accepted`
  after the narrow verified async-response correction, and read-after-write confirmed the requested
  value. Default-off denial, non-mutating dry run, stale-base rejection, and risky first-round
  non-mutation passed. Privileged risky continuation remained mocked rather than live-mutated.
  Dedicated fixtures were removed; the final disposable-VM list contained only pre-existing
  `mcp-test-nginx`, whose health probe was healthy.
- **Phase 3 API/recovery boundary:** runtime remained inside supported official ZimaOS APIs.
  No supported explicit rollback API or reliable general rollback guarantee was verified, so the
  product provides bounded read-only reconciliation rather than automatic rollback. External-writer
  race remains because upstream exposes no atomic compare-and-swap. `update_app` remains absent
  because App Store update/version-transition semantics are still unverified.
- **Phase 4:** release hardening and manager-run external runtime UAT are complete at the
  runtime-tested identity in the newest checkpoint. Phase 3 remains the feature cutoff;
  `v0.1.0` is the selected first stable release line, with publication governed by the release contract.
- **Phase 4 manager gates:** real-user UAT results must come from the manager/user; final release
  publication, final version/tag, source-repository visibility, and GHCR visibility changes require
  explicit manager approval. Do not begin a later phase automatically.
- **Publication evidence:** use the exact final checkpoint merge/artifact/checks from the
  release handoff, with live state in Git tags/GitHub Releases/GHCR; no publication-wording commit
  is needed. Fresh normal-user installation and all reported runtime UAT gates passed;
  that tested digest remains distinct from documentation-only release-source artifacts.

## Historical Phase 4 initial audit — then-blocked image-access gate (2026-10-01)

- **Reconciliation:** clean `main` at Phase 3 implementation HEAD was safely fast-forwarded
  through the single manager transition commit to `5e31b3dfe47bc2f6c7a1bcc4d446379b1d3d710c`;
  `origin/main` matched. Durable Phase 4 authorization and Phase 3 closing evidence were read.
  No history rewrite, local model, child, or new live VM mutation/test was used.
- **Checkpoint candidate:** the containing checkpoint commit on `main`; runtime remains exactly
  the manager transition baseline above. Only README, deployment comments, research, and this
  status were changed. This is an audit checkpoint, **not a UAT-ready release candidate**.
  Parent self-review owns the diff; no delegated reviewer was used.
- **Automated checkpoint verification:** 429/429 mocked tests across 25 files passed; lint,
  formatting, production/test TypeScript checks, production build, Docker build
  (`zimaos-mcp-server:phase4-audit`), ZimaOS Compose config validation and `git diff --check`
  passed. Config/auth/modern/legacy HTTP regressions ran as part of the full suite.
  Production `npm audit --omit=dev` reported zero vulnerabilities. Lockfile runtime licenses
  are Apache-2.0 (project), MIT and ISC (dependencies); no dependency changes were made.
  `.env.integration.local` remains ignored, untracked and unstaged; only `.env.example` is
  tracked among environment files. No runtime shell/SSH/socket/privileged control path was added.
- **Remote baseline verification:** CI `36903520647` and GHCR publish `36903520625` succeeded
  for the rewritten equivalent `5e31b3dfe47bc2f6c7a1bcc4d446379b1d3d710c`; Phase 3 closing
  runs also read back as successful on their original pre-rewrite commits.
  Audit checkpoint `99ee2fcf2b5c8df22b7ac945fd8ae46f4e7bea2b` was committed/pushed with clean
  `main` matching origin; CI `36906056806` and GHCR publish `36906057235` both succeeded.
  Its image is `ghcr.io/lvgvs/zimaos-mcp-server:sha-7d3e36b0247795575b317ebe2b961e4565667285`.
  This containing documentation-only follow-up records those results; verify its own exact-SHA
  workflows after push rather than inferring them from the earlier runs.
- **Image-access blocker:** source repository freshly verified `PRIVATE`. Current GHCR package
  visibility cannot be queried: token lacks `read:packages` (HTTP 403). Anonymous pull-scoped
  GHCR token request returned HTTP 401. No supported normal-user ZimaOS UI registry-auth flow
  has been verified. Published images alone do not unblock installation. README's developer
  host-build rescue path was removed; deployment comments no longer recommend it.
- **Manager decision:** approve public GHCR package access while retaining private source,
  acknowledging exposure of existing package versions, or identify an intended supported UI
  registry-auth flow for verification. No package/repository visibility was changed. Do not
  begin installation UAT, ask for shell rescue, or add a permanent PAT requirement meanwhile.
- **Audit findings queued for bounded hardening after this gate:** `PORT` currently uses
  `parseInt` and accepts numeric prefixes; malformed URL errors reflect the configured value;
  URL userinfo/query/fragment are not rejected; shipped credential/token placeholders are not
  rejected (the example token exceeds the minimum, contrary to deployment comments); the Docker
  healthcheck fixes port 3000 and checks only HTTP success, not `ready`; raw error-message log
  paths and generic upstream detail extraction need secret-reflection regression coverage.
  These are not fixed by this docs-only checkpoint and prevent a UAT-ready claim.
- **Release engineering/docs remaining:** package and MCP metadata remain `0.1.0`, not an
  approved first-release version; no tags, GitHub Releases, changelog or release workflow exist.
  Current publish workflow publishes `latest` for main and all `v*` tags independently of CI;
  SHA tags are a naming convention, not enforced registry immutability. Review publication gates
  and prerelease/latest behavior before any tag. Quick Start, troubleshooting, permission/approval
  coverage, upgrade and uninstall/reinstall instructions remain release-preparation work.
- **Current UAT gate/result:** fresh ZimaOS Custom App install + first start; **not started**,
  blocked on image access and queued automated hardening. Phase 3 VM baseline restoration is
  durable historical evidence (only `mcp-test-nginx`); it was not re-probed in this pass.
- **Known limits preserved:** `update_app` absent; no supported explicit rollback/general recovery
  guarantee; async acceptance is not completion; external-writer race remains; risky legacy
  clients fail closed; human disclosure UX remains untested; approvals/locks are single-process;
  uninstall storage-retention semantics remain unverified. No final release tag or GitHub Release.
- **Exact resume action:** read current disk state, check usage and Git/remote relationship,
  obtain manager image-access decision, then TDD-fix the concrete queued release defects,
  finish release docs/config audit, run all exact-candidate pre-UAT gates, commit/push and verify
  exact-SHA CI/GHCR. Only then supply one SHA-pinned fresh-install UI UAT and wait for its result.

## Git / repository

- **Release-source identity:** protected-main merge containing the final durable checkpoint;
  its exact SHA/digest is in the release handoff and Git/workflow records. The runtime-tested
  tree-equivalent source and unchanged tested digest remain separate above. Source publication
  state is not inferred from a working branch name or a historical baseline SHA.
- **Phase 2 final implementation HEAD:** `7dcb169d29df8b154c4658a689f5b9120db2e4f0`
- **Phase 3A HEAD:** `3102cdcd5533293c921c99c8f61e313daeed17b1`
- **Phase 3B HEAD:** `14b8f44180d1e4fb37fafca79c5d86e73fec25f4`
- **Phase 3C HEAD:** `60879a80d83659493e8256a765862c6e33cd5a4e`
- **Phase 3D HEAD:** `8467546bd137d9bdb6703f3d4dde3c181264be58`
- **Phase 3 final implementation HEAD:** `febdcf5c061edb9f21f80dc5115f30e51149de0b`
- **Repository URL:** https://github.com/lvgvs/zimaos-mcp-server
- **Repository visibility at Phase 4 authorization:** private.
- **GHCR:** PUBLIC after owner-reviewed retained-version cleanup; anonymous access verified.
  The newest checkpoint identifies the completed runtime-tested artifact, separately from
  docs-only post-merge publication. Historical Phase 3/older images are not current install targets.

## Pause checkpoint — Phase 2B (2026-09-28)

This section is a historical pause snapshot, superseded by the current milestone above and
the resumed implementation record below.

- **HEAD / branch / remote:** `d2c7b49b015c3c5b9e350b223a86649cd164ac53`,
  `main`, remote `main` matched. Phase 2A (`d2c7b49`) was committed and pushed
  before the pause; no commit or push was made during the pause procedure.
- **Completed bounded work since Phase 2A:** Added exact `yaml@2.9.1` production
  dependency and a bounded parser (`src/compose/parse.ts`), preserving the original
  string and rejecting malformed/warning/ambiguous or over-budget YAML. Added a
  structured Compose risk analyzer (`src/compose/analyze.ts`) for privileged mode,
  host namespaces, runtime socket/host binds, devices, added capabilities,
  security options, named-volume indirection, and unsupported external includes/
  builds/extends. Parser and analyzer have focused tests. Neither is wired to an
  MCP tool yet; this is not a complete safety proof for arbitrary Compose.
- **Last Qwen task:** Add non-mutating `ZimaOsClient.validateCompose` using the
  supported dry-run/port-check query, exact YAML body, and normalized 200/400/502
  outcomes, with mocked tests. The child was steered for pause and specifically
  stopped at an edit boundary; its final result was **interrupted**. It changed
  `src/zimaos/client.ts` and `tests/client.test.ts`. Seven dry-run tests exist,
  but security review remains unfinished: a 401/403 response is currently
  classified as a validation rejection instead of an authentication/authorization
  failure, an upstream `message` is surfaced without proving it cannot echo
  submitted Compose content, and a 2xx envelope with `success:false` is not
  distinguished from acceptance. Do not expose the method through MCP before fixing.
- **Intentionally dirty worktree:** modified `package.json`, `package-lock.json`,
  `src/zimaos/client.ts`, `tests/client.test.ts`; untracked
  `src/compose/parse.ts`, `src/compose/analyze.ts`,
  `tests/composeParse.test.ts`, `tests/composeAnalyze.test.ts`, plus this status
  update. No tracked files were reset or recreated; the local secret env remains ignored.
- **Verification at pause:** focused client/parser/analyzer tests **133/133 passed**;
  production and test TypeScript checks passed; `git diff --check` passed.
  Earlier, before the interrupted dry-run edits, the parent independently ran
  the full mocked suite at **122/122**; the analyzer child separately reported
  **160/160** after its extension. Formatting currently **fails**
  on `src/zimaos/client.ts` and `tests/client.test.ts`. The full suite, lint,
  build, Docker build, and Compose validation were **not rerun** on the current
  dirty tree. No Phase 2 live VM acceptance was performed.
- **Remaining after resume:** finish Phase 2B safe validation tool/API tests and
  full gates; Phase 2C install permission, duplicate protection and single POST;
  Phase 2D modern single-use risky approval; Phase 2E uninstall; live benign
  acceptance, cleanup, docs and gates. `update_app` remains intentionally
  unimplemented pending verified App Store update semantics. No child remains active.

## Phase 2B resumed implementation (local, mocked)

- `yaml@2.9.1` parser applies UTF-8 byte, depth, node, alias and traversal budgets,
  rejects warnings, duplicate merge keys and cycles, and preserves the exact source.
  Risk analyzer reports fixed-category host-control findings; validation fails closed if
  more than 256 findings would be returned. Local analysis is not Docker Compose validation.
- `ZimaOsClient.validateCompose` posts the exact source as YAML with explicit dry-run and
  port-conflict checks. HTTP 401 reauthenticates once, 403 remains a permission failure;
  upstream free-form messages are never relayed. HTTP 2xx `success:false` is not accepted;
  empty 502 remains ambiguous, not proof of invalidity or outage. No real install POST.
- `AppService.validateCompose` and `validate_app_compose` MCP tool perform local analysis
  then upstream dry-run without requiring top-level `name:` or app-control permission.
  Invalid local documents stop before contacting ZimaOS. Phase 1 tools remain registered.
- Independently executed on this worktree: `npm test` **191/191** across 8 files,
  `npm run lint`, `npm run format:check`, production and test TypeScript checks,
  `npm run build`, `docker build -t zimaos-mcp-server:phase2b .`,
  `docker compose -f deploy/zimaos/docker-compose.yml config --quiet`, and
  `git diff --check` — all passed. These are mocked/local gates, not live VM acceptance.
  `.env.integration.local` remains Git-ignored. No Phase 2 live VM action yet.
- Branch `main`; base commit before Phase 2B is `d2c7b49b015c3c5b9e350b223a86649cd164ac53`;
  repository https://github.com/lvgvs/zimaos-mcp-server (private). GHCR Phase 2 image not
  verified; ZimaOS Compose deployment not yet exercised for Phase 2.

## Phase 2C implementation checkpoint (uncommitted, mocked)

- Dedicated `ALLOW_APP_INSTALL` permission defaults off independently of Phase 1 control.
  `ZimaOsClient.installComposeOnce` sends one exact-source YAML POST with explicit
  `dry_run=false` and port checking, never retries after a mutation attempt, and reports
  asynchronous acceptance separately from completion. HTTP 429 remains rate limiting.
- Local install identity requires explicit safe top-level name and rejects collisions
  against app id/display name. Preflight lists installed apps and performs one upstream
  dry run, failing closed on invalid/ambiguous response and port conflicts. Risky input
  returns confirmation-required without mutation. Safe-install service serializes
  preflight and one real POST with an in-process queue. This does not eliminate races
  against actors outside this server or guarantee immediate app-list visibility after
  asynchronous acceptance.
- Independently ran `npm test`: **250/250** across 12 files; production and test
  TypeScript checks, lint, format check and `git diff --check` passed after correcting
  a test type error and unused import. These are mocked/local results; no Phase 2C
  Docker build or live VM test yet. The previous concurrency child timed out after
  leaving valid partial code/tests; the parent retained, fixed and verified them.
- **Not implemented/exposed:** `install_app_from_compose` MCP tool, risk challenge /
  post-disclosure approval, uninstall, update. No Phase 2C commit/push yet. The
  higher-level manager approved the existing modern MCP input-required design,
  content-bound signed state, expiring bounded single-use ledger, rechecks and
  consume-before-one-POST rule, modern-only risky path, and explicit human-presence
  limitation. A new scope/safety issue, not this existing design, would be a blocker.

## Pause checkpoint — Phase 2C (2026-09-29)

This is a historical pause snapshot, superseded by the resumed Phase 2C milestone below.

- `main` HEAD `74c7d6cf7b797a2552e5109c9fbe582da00bf35b` (pushed Phase 2B);
  Phase 2A was committed/pushed at `d2c7b49b015c3c5b9e350b223a86649cd164ac53`.
  Worktree intentionally dirty: modified `STATUS.md`, `src/config.ts`, `src/errors.ts`,
  `src/index.ts`, `src/permissions.ts`, `src/zimaos/appService.ts`, `src/zimaos/client.ts`,
  `tests/client.test.ts`, `tests/config.test.ts`, `tests/permissions.test.ts`; untracked
  `src/zimaos/installIdentity.ts`, `src/zimaos/installPreflight.ts`,
  `tests/installIdentity.test.ts`, `tests/installPreflight.test.ts`,
  `tests/installSafe.test.ts`, and `tests/installConcurrency.test.ts`.
- Last Qwen task `sa-0-32740bb6`: process-wide install-name reservation to prevent
  a second same-name POST while the asynchronous ZimaOS app list is stale. It was
  steered to stop at the atomic test-file write and completed in response to pause;
  **only** `tests/installConcurrency.test.ts` changed in this task. No reservation
  implementation was written. Tests encode accepted/timeout stale-list behavior;
  they remain TDD-red, not a passing feature. No child remains active.
- Parent reviewed the full test file and service. `installSafeCompose` currently has
  a process-wide serialization queue but **no name reservation**; its comment claiming
  a second request will see the new app in the list is not guaranteed. The queue
  permits a duplicate POST if a subsequent list read is stale. Do not expose the
  install tool or claim duplicate protection complete until corrected. No global
  unsafe bypass or mutation retry was introduced in the last child edit.
- Focused `npx vitest run tests/installConcurrency.test.ts` on the present worktree:
  **2 passed, 2 failed**, exactly the accepted-stale-list and timeout-stale-list
  reservation expectations. `npx tsc -p tsconfig.test.json --noEmit` passed;
  `npx prettier --check tests/installConcurrency.test.ts` failed (formatting).
  `git diff --check` passed. Before the last test edit, parent independently ran
  full mocked `npm test` **250/250**, lint, format, production/test typechecks;
  those full gates were **not rerun on the present worktree**. Phase 2C build,
  Docker build, Compose config and live VM acceptance have not been run.
- **First bounded resume action:** implement a fail-closed, process-wide reservation
  for the exact normalized install name after ready preflight and before the one
  real POST; keep accepted/uncertain attempts reserved through list lag, release
  only on definitive rejection or known pre-POST failure. Run the new focused tests,
  both TypeScript checks and format the test; independently review diff/semantics.
  Do not silently infer an arbitrary reservation expiry or retry uncertain installs.
- Remaining Phase 2C: finish reservation, wire/install-test the MCP tool without
  bypassing the risky post-disclosure flow, update deployment/docs/config, run full
  gates, and commit/push only a coherent milestone. Then Phase 2D approved single-use
  risky approval, Phase 2E independently gated uninstall, Phase 2 live acceptance
  and disposable-VM cleanup. `update_app` remains unimplemented pending verified
  App Store semantics. No new child, commit, push, or live operation occurred for
  this pause. Preserve all dirty work; wait for explicit resume.

## Phase 2C resumed milestone (local, mocked)

- `ALLOW_APP_INSTALL` defaults off independently of reversible app control. Safe install
  requires an explicit conservative top-level name, checks host id/display-name collisions,
  performs a fresh list read and upstream dry run with port-conflict checking, and preserves
  the exact original YAML for at most one real POST. Risky findings return
  `confirmation_required` without mutation; no Phase 2D approval is present yet.
- A serialized process-wide queue and bounded fail-closed name reservations prevent a
  second same-name POST even if the upstream list lags after asynchronous acceptance or an
  ambiguous timeout. A definitive rejection releases its reservation. Reservations are
  process-local and retained for uncertain outcomes; this does not prevent external writers,
  nor does it establish completion. No automatic mutation retry or global unsafe bypass.
- `install_app_from_compose` is registered over authenticated MCP; `.env.example`, README,
  and ZimaOS deployment Compose document the default-off permission and safe path.
- Independently executed: mocked `npm test` **258/258 across 12 files**; lint, format check,
  production/test TypeScript checks, production build, Docker build
  (`zimaos-mcp-server:phase2c`), deployment Compose config validation and `git diff --check`
  all passed. No Phase 2C live VM test or GHCR publication verified yet.
- Branch `main`, base HEAD `74c7d6cf7b797a2552e5109c9fbe582da00bf35b` before
  Phase 2C commit. Repo https://github.com/lvgvs/zimaos-mcp-server (private).
  Phase 2D risky approval, Phase 2E uninstall and final live acceptance remain.

## Phase 2D implementation (local, mocked; committed)

- Modern MCP 2026-07-28 risky installs return native `input_required` form elicitation
  after a non-mutating preflight. The message discloses fixed risk categories/fields,
  exact source SHA-256 and expiry. Legacy risky installs fail closed; benign legacy
  installs remain available under the default-off install permission.
- Exact UTF-8 source, intended name, target digest, fixed install options and risk
  policy/disclosure digest are bound into HMAC-signed, 300-second request state. An
  independently bounded process-wide pending/consumed challenge ledger enforces
  single use. The signing key is ephemeral; restart invalidates pending approval.
  The deployment's authenticated bearer principal is bound without exposing its token.
- A second modern request requires signed state and accepted `confirm: true` form
  content. Under the same install lock it rechecks permission, host identity,
  parsed risks, upstream dry run and port conflicts, then consumes approval before
  one exact-source POST. It preserves the name reservation on accepted/uncertain
  outcomes and does not retry mutation. An accepted result receives one bounded
  read-only list observation (`observed`/`pending`); neither proves completion.
- Independently ran mocked `npm test` **360/360 across 17 files**, lint, format,
  production/test TypeScript checks, build, Docker build (`zimaos-mcp-server:phase2d`),
  deployment Compose validation, and `git diff --check` — all passed.
  No live Phase 2 VM action has occurred. Client-side human presentation is a
  requirement of the chosen client, not a cryptographic property of MCP;
  automated tests verify wire behavior, not actual human presence.
- Phase 2D committed/pushed at `26a488c5150e42a7535ceaa32b280e68c7c3665e`.
  Next: Phase 2E uninstall, then final live benign acceptance and VM
  cleanup. App Store update semantics remain unverified; `update_app` is absent.

## Phase 2E implementation (local, mocked)

- Independent default-off `ALLOW_APP_UNINSTALL` does not imply install or app control.
  `uninstall_app` validates an explicit conservative id and confirms exact presence in
  a fresh host list before the single supported DELETE with
  `delete_config_folder=false`. No arbitrary path, volume, or host cleanup is exposed.
- Shared process-wide serialization and bounded same-id reservations prevent another
  DELETE while an accepted or ambiguous attempt is unresolved, even with a stale list.
  A definitive rejection releases a reservation. An accepted response is asynchronous,
  with one bounded read-only list observation (`pending`/`absent`), not completion proof.
  No automatic mutation retries. Storage retention effects remain unverified.
- Independently ran mocked `npm test` **388/388 across 19 files**, lint, format,
  production/test TypeScript checks, build, Docker build (`zimaos-mcp-server:phase2e`),
  Compose config validation, and `git diff --check` — all passed. No Phase 2E live
  VM acceptance yet; GHCR publication of this image has not been verified.

## Pause checkpoint — post-Phase 2E live acceptance (2026-09-30)

Historical pause snapshot; the completed closing state at the top of this file
supersedes its dirty-worktree/next-action instructions.

- **Git / delegation:** `main` and `origin/main` both at
  `491e406e851470d4062c71087810cec8d07e6941`. Dirty tracked files:
  `src/zimaos/client.ts`, `tests/client.test.ts`, `docs/RESEARCH.md`, `STATUS.md`.
  No active child; no commit/push for the response-shape correction. Local integration
  credentials remain ignored and unstaged. Preserve this dirty work on resume.
- **Local gates on the corrected worktree:** mocked `npm test` **390/390 across 19
  files**, lint, format check, both TypeScript checks, production build, Docker
  build (`zimaos-mcp-server:phase2e-final`), Compose configuration validation,
  and `git diff --check` all passed. The first live test used the older
  `phase2e` image; the corrected image was rebuilt and retested.
- **Live disposable VM through authenticated MCP:** unauthenticated request 401;
  12 registered tools; benign Compose validation accepted without changing the
  one-app baseline. Modern risky first round returned native `input_required`
  without mutation. A separate default-off run denied both install and uninstall
  before mutation. With permissions enabled, a benign uniquely named disposable
  Compose app appeared after one MCP install call, duplicate install was blocked,
  and one MCP uninstall call removed it. Initial accepted responses were wrongly
  normalized as `upstream_error` despite the mutation; no automatic retry was
  attempted. A secret-safe live response-shape probe identified message-only
  HTTP 200 acceptance. With the narrow fix, another disposable benign app was
  installed and uninstalled through MCP; both calls returned `accepted`, and
  read-only observations confirmed appearance/disappearance. No risky workload
  was installed and no approved-risky second-round live mutation was attempted.
- **VM final state:** read-only MCP list returned only pre-existing
  `mcp-test-nginx`; the temporary acceptance container was stopped. A ZimaOS
  Custom App UI deployment was not exercised. GHCR status for the corrected
  uncommitted image is not verified. `update_app` remains unimplemented because
  actual App Store update semantics remain unverified.
- **Pause action:** no new child, scope expansion, further VM mutation, commit,
  or push after the pause request. On explicit resume, review the dirty diff,
  commit/push the corrected milestone, verify remote CI and GHCR, and report
  any remaining UI/client human-presentation limitation without claiming MCP
  cryptographically proves human presence.

## Phase 2A implementation verification (local, mocked)

- Started at `e1ba7b70bdbd8da3202877353d258360127065b1` with pre-existing
  uncommitted split-package manifest/lock changes; reconciled and retained them.
- `npm test`: 5 files / 55 tests passed (including modern and legacy HTTP paths,
  bearer boundary and 1 MiB rejection); `npm run lint`, `npm run typecheck`,
  `npx tsc -p tsconfig.test.json --noEmit`, `npm run format:check`, and
  `npm run build`: passed.
- `docker build -t zimaos-mcp-server:phase2a .` and
  `docker compose -f deploy/zimaos/docker-compose.yml config --quiet`: passed.
- Live ZimaOS integration was not rerun for Phase 2A. GHCR/CI for this milestone
  were not checked after the push. No Phase 2 provisioning tools yet.

## Research checkpoint verification / blockers

- Original scratch parser probe: 12 passed / 14 failed; defects/coverage recorded in research.
- Focused synthetic parser checks: 14/14 passed; no network or VM interaction.
- `npm run format:check`: passed (whole repo); only the three allowed Markdown files
  were targeted for formatting. `git diff --check`: passed. Checkpoint diffs reviewed;
  scope is docs-only. `.env.integration.local` is still Git-ignored (content not read).
- No runtime test/build, Docker build, SDK round-trip, or new live integration was run
  for this docs-only pass. Historical Phase 1 results below are not current reruns.
- `.env.integration.local` was not opened. No credentials or derived secret material
  were used or exposed. `AGENTS.md`, `PROJECT.md`, runtime, tests, dependencies, Docker,
  deployment Compose, and CI remain untouched.
- Review needed: modern-only risky approval, single-use/300-second/single-process proposal,
  client human-UI enforcement limit, explicit-name install proposal, parser limits/subset.
- Blocked semantics: App Store update transitions; uninstall storage effects and
  `uncontrolled` behavior. No additional live probes authorized in this checkpoint.
- GHCR/deployment: no Phase 2 image or deployment readiness claimed. Historical private
  Phase 1 image/Compose status is retained below; this docs push may trigger existing CI
  and publishing, but their new results will not be claimed without verification.

## Historical Phase 1 record (not rerun by this research pass)

## Correction-pass commits (Phase 1 session, all on `main`, all pushed)

- `docs(research): correct containers/healthcheck findings against live v1.7.1` — reconciles
  `docs/RESEARCH.md` with a secret-safe raw re-probe of the disposable VM (see "Live API shape
  re-probe" below).
- `ci(ghcr): tag every published build with immutable sha-<GITHUB_SHA>` — `.github/workflows/ghcr-publish.yml`.
- `docs(readme): add MCP client connection example and GHCR tag strategy` — `README.md`.
- This status-record commit (final HEAD of the pass).

## Committed & pushed milestones (all on `main`, all pushed)

- Core implementation (`34c8532`): strict TypeScript MCP server with typed ZimaOS client (login,
  bearer session, auto re-login on 401), domain services (apps/system), permission layer (app
  control disabled by default), Phase 1 tool set, authenticated Streamable HTTP transport +
  `/health`.
- Mocked test milestone (`864730d`): 52 vitest cases across 5 suites with a shared fake-fetch
  harness; covers config validation, client session behavior, permission layer, MCP tools over
  InMemoryTransport, and the HTTP transport (auth rejection, health readiness, authenticated round
  trip). Includes the `probeComposeAppHealth` fix.
- Docs handoff (`5302d4a`, corrected by `f9b4f3b`).
- Docker packaging (`bea0dc7`): multi-stage, non-root, prod-deps-only `Dockerfile` + `.dockerignore`.
  Committed only after the production image was built and live-exercised.
- Deploy Compose (`4cc69d7`): `deploy/zimaos/docker-compose.yml`, paste-ready for a ZimaOS Custom
  App (host-gateway networking, no privileged socket).
- CI + GHCR workflows (`b1046c9`): `.github/workflows/ci.yml` and `.github/workflows/ghcr-publish.yml`.
  Neither depends on the disposable VM; no VM credentials in Actions.
- Docs (`da7c1be`): `README.md`, Apache-2.0 `LICENSE`, `.env.example`, host-gateway research note in
  `docs/RESEARCH.md`.
- Status progress record (`b81fa2a`).
- Formatting normalization (`c889530`) and README tool-list correction (`8ff4dc6`).
- Phase 1 completion status (`ef4fcb8`), then manager commit `7366883` (AGENTS.md tracked-file
  mutation safety rules) — local checkout fast-forwarded to it before this pass.

## Automated test status (exact, re-run for the correction pass)

- **5 files / 52 tests — all passing** (mocked, no network). `vitest run` → "Test Files 5 passed",
  "Tests 52 passed".

## Full local quality gates — ALL PASSING (re-run against the committed tree)

- `npx prettier --check .` — **pass** ("All matched files use Prettier code style!"). One
  pre-existing non-conforming line in this file at HEAD was fixed by this rewrite.
- `npm run lint` (`eslint .`) — **pass** (0 errors).
- `npm run typecheck` (`tsc -p tsconfig.json --noEmit`, strict) — **pass**.
- Test type check (`npx tsc -p tsconfig.test.json --noEmit`, strict) — **pass**.
- `npm test` — **52/52 pass**.
- `npm run build` (`tsc -p tsconfig.json`) — **passes**; emits `dist/` (gitignored).
- Docker image build from the committed tree — **success** (multi-stage, non-root; no BuildKit
  frontend dependency).
- Compose validation (`docker compose -f deploy/zimaos/docker-compose.yml config --quiet`) —
  **pass**.

## CI status (GitHub Actions)

- **Workflow:** `.github/workflows/ci.yml` on push to `main`. Steps: install → format check (Prettier) → lint → typecheck → test typecheck (`tsconfig.test.json`) → tests → production build → Docker image build → Compose validation (`docker compose config`). CI now explicitly enforces both Prettier formatting and strict test TypeScript checking, matching the full local Phase 1 gate.
- **Result for the correction-pass push — success.** Run `36282720203`, rewritten-equivalent SHA
  `572785f3d14b05e9eba6995a5f0721f50ebb1675` (the correction-pass HEAD), conclusion **success**.
  CI does not depend on the disposable VM and contains no VM credentials.

## GHCR status

- **Workflow:** `.github/workflows/ghcr-publish.yml` on push to `main` (and `v*` tags), using the
  auto-provided `GITHUB_TOKEN`. No VM dependency, no permanent registry credentials or PATs.
- **Result for the correction-pass push — success.** Run `36282720213`, rewritten-equivalent SHA
  `572785f3d14b05e9eba6995a5f0721f50ebb1675` (the correction-pass HEAD), conclusion **success**.
- **Tags actually pushed (from the workflow log):** `latest` and immutable
  `sha-2573f9e02f016a3106ffd0b9c842b9594597bf0e`, both digest
  `sha256:f0b084a9…` (identical image — the immutable tag is a reproducible reference to exactly
  this build). This confirms the new commit-tag path works end-to-end in CI.
- **Tag strategy (implemented this pass):** every published build receives an immutable
  `sha-<GITHUB_SHA>` tag; pushes to `main` also publish `latest`; pushed `v*` release tags also
  publish the version tag and `latest`. Documented in README ("GHCR image references").
- **Package:** `ghcr.io/lvgvs/zimaos-mcp-server`, visibility **private** (inherits repository).
  Pulling requires a GitHub token with `read:packages` scope.

## Live integration status — full Phase 1 MCP matrix (authorized disposable VM)

Executed against ZimaOS v1.7.1 using `.env.integration.local` (never echoed; file remains
git-ignored and untracked). The server under test was the **production container artifact**
built from this repository's committed `Dockerfile`, run with `--env-file .env.integration.local`.

### Live API shape re-probe (RESEARCH.md reconciliation)

Secret-safe raw probe of the ZimaOS API (structure facts only; no credential values):

- `GET /v2/app_management/compose/{id}/containers` → HTTP 200 envelope containing **only**
  `{ data }` on live v1.7.1 (no `success`/`message`). `data = { main, containers }`;
  `containers` is a **map keyed by service name** (`nginx`), each value the container record
  (`ID`, `Name`, `Image`, `Service`, `State`, `Status`, `Health`, `Publishers`, ...). Not a flat
  array. Matches the implementation's normalizer.
- `GET /v2/app_management/compose/{id}/healthcheck` → HTTP **200** with a minimal body (no
  structured health-status data on this version); the HTTP status is the usable health signal,
  which is how `probeComposeAppHealth` treats it.

### Read path — all exercised through MCP (sanitized results)

- Unauthenticated `POST /mcp` → **401** (negative control).
- Authenticated `tools/list` → **9 tools**: `get_app`, `get_app_health`, `get_app_logs`,
  `get_system_info`, `list_app_containers`, `list_apps`, `restart_app`, `start_app`, `stop_app`.
- `list_apps` → 1 app: `mcp-test-nginx`, status `running`.
- `get_app` (`mcp-test-nginx`) → normalized details, status `running`.
- `get_app_health` → probe state **healthy**; 1 container (`nginx`, `running`).
- `get_app_logs` (bounded, `lines=20`) → non-empty bounded log text returned.
- `list_app_containers` → 1 container: service `nginx`, image `nginx:alpine`, state `running`,
  published port mapping present.
- `get_system_info` → real VM facts: hostname `ZimaOS`, OS version **v1.7.1**, arch `amd64`.

### Security / permissions — exercised through MCP

- Unauthenticated MCP request → **401** (above).
- With `ALLOW_APP_CONTROL=false`: `stop_app` returned the expected permission error
  `[APP_CONTROL_DISABLED] ... Set ALLOW_APP_CONTROL=true to enable it.` (tool-level error, no
  state change).

### Control path — exercised through MCP (`ALLOW_APP_CONTROL=true`)

Using the disposable test app `mcp-test-nginx`:

- `stop_app` → ok; polled status reached **exited** (~3 s).
- `start_app` → ok; polled status reached **running** (~3 s); health probe **healthy**.
- `restart_app` → ok (ZimaOS accepted the restart PUT); recovery verified: status **running**,
  health probe **healthy** on first poll. Note: ZimaOS recreates containers asynchronously and the
  compose-level status can read `running` throughout a fast recreation, so the stop transition was
  not separately observable in the final run; an earlier run did observe the intermediate
  container churn (port conflict during recreation) before recovery — consistent with async
  recreation, not a product defect.
- **Final state after all control operations:** `mcp-test-nginx` status **running**, health probe
  **healthy** — disposable test app restored to healthy/running as required.

## Documentation status

- Present: `AGENTS.md`, `PROJECT.md`, `DECISIONS.md`, `docs/RESEARCH.md`, `STATUS.md`, `README.md`,
  `LICENSE` (Apache-2.0), `.env.example`, `deploy/zimaos/docker-compose.yml`.
- README documents: setup, configuration (all env vars incl. `ALLOW_APP_CONTROL` default-off), the
  exact MCP tool list (verified against `src/mcp/tools.ts`), **MCP client connection example**
  (Streamable HTTP endpoint URL + `Authorization: Bearer <MCP_AUTH_TOKEN>`, no real secrets),
  **GHCR tag strategy** (`latest`, `v*`, immutable `sha-<GITHUB_SHA>`), ZimaOS Custom App
  deployment via the paste-ready Compose, and the private-image pull limitation.

## Secrets / integration env file

- `.env.integration.local` is **ignored** (`.gitignore:9:.env.*`), **untracked**, and **unstaged**.
  No secrets are committed or staged; no credential values were printed in this session's logs,
  docs, or status. Verified with `git check-ignore -v .env.integration.local` → ignored.

## Known limitations

- GHCR image is private (inherits repo visibility); consumers need a token with `read:packages`.
  Documented in README; no action required for Phase 1 scope.
- A live ZimaOS Custom App paste/install through the ZimaOS UI remains the one optional manual
  verification item permitted by PROJECT.md; the Compose file is validated and paste-ready, but
  was not pasted into the VM's UI in this session.

## Historical Phase 1 manual actions

- **None blocking.** No privileged or manual step is needed for Phase 1 completion.
- Optional: paste `deploy/zimaos/docker-compose.yml` into a ZimaOS Custom App on the disposable VM
  as an end-to-end UI verification (the container artifact itself is already verified).

## Historical Phase 1 handoff note

The Phase 1 manager handoff above predates Phase 2. Current Phase 2 completion
state and manager action are recorded at the top of this file.
