# Release engineering records

For maintainers: publication contracts and dated verification records. Historical test results
apply only to the recorded source/image, not every later build. For user installation and
configuration, follow the [README](../README.md#zimaos-installation); for contribution setup,
follow [CONTRIBUTING.md](../CONTRIBUTING.md). Agent ownership/governance belongs in AGENTS.md.

## Completed v0.6.1 publication checkpoint (2026-12-29)

- Current stable patch: **v0.6.1**, source `12b656dcd5c4e7a2fed842e0ab1ce88c41736c06`
  (Squash PR #90); MCP SDK/Hono and pinned Node 22 Alpine maintenance only.
- GitHub Release: https://github.com/lvgvs/zimaos-mcp-server/releases/tag/v0.6.1
- Image index: `sha256:a5e16ad065680bd89c22eef2c0e6550989abee74077d7ff73a3c159581dc135f`.
  Version/stable/latest readback matches; promotion run `52580559976` reused the existing
  trusted-main artifact, without rebuilding.
- Compose asset SHA-256: `27cf3bc71955a1a37d4174c7fc94cc40a88b627c30e607a1fe07209ce020f449`;
  download compared byte-for-byte and Compose validated.
- Parent local gates passed: 1,200 tests, format/lint/production and test TypeScript/build,
  Docker build, both Compose configs, full and production audit (0).
- Exact-source CI `52580198128`, CodeQL `52580197567`, GHCR `52580343898`: success;
  independent dependency/base review found no blockers.
- Disposable VM app `compose-3312d0c25fc48cbe` updated to this exact digest; YAML readback,
  ready health and MCP version 0.6.1 verified. Modern 25-tool annotations, read/dry-run
  diagnostics, credential guard, declined risky approval, legacy read/risky refusal and
  HTTP auth/malformed-target/duplicate-auth/static PRM checks passed. Baseline apps intact.
- Historical source/tag/image records below remain unchanged.

## Historical v0.6.0 release overview

`v0.6.0` introduced the current feature surface; package and lockfile versions were `0.6.0`.
It adds 4 bounded read-only diagnostic tools — read-only network diagnostics
(`get_network_interfaces`, `get_network_interface_settings`, `get_zerotier_status`) and
per-app container resource usage (`get_app_resource_usage`) — expanding the MCP surface
to **25 tools** (`17` read-only, `8` mutating) while keeping all five default-off mutation
gates and dual-mode authentication unchanged. Public notes are in
[v0.6.0 notes](RELEASE-NOTES-v0.6.0.md).
Git/Release/registry records below remain authoritative for publication state; selecting this
source does not itself publish it. `v0.1.0` remains the first stable release, dated 2026-10-09
in the changelog; v0.1.0–v0.5.0 artifacts remain immutable historical releases.
Publication state is authoritative in Git tags, GitHub Releases
and GHCR version/alias readback. This document records the verified publication checkpoint below
and the reusable release-process contract; later docs-only main commits do not change release identity.

The source repository and GHCR package are public; normal development uses PRs with Squash-only
merging. Anonymous pull access is verified. Historical external runtime acceptance, including
fresh Custom App installation and clean reinstall, is recorded on its specific digest below.
Public v0.3.0 notes are in [release notes](RELEASE-NOTES-v0.3.0.md); retain the
[v0.2.0 notes](RELEASE-NOTES-v0.2.0.md) and
[first-release notes](RELEASE-NOTES-v0.1.0.md) as historical evidence. Do not change package
visibility, delete registry versions/tags or create a final Git tag/GitHub Release without the
corresponding explicit maintainer approval.

## Completed v0.6.0 publication checkpoint (2026-11-30)

- Feature PRs [PR #64](https://github.com/lvgvs/zimaos-mcp-server/pull/64) (`7267f04`, Track 3A
  read-only network diagnostics) and [PR #65](https://github.com/lvgvs/zimaos-mcp-server/pull/65)
  (`98c3afb`, Track 3B per-app container resource usage) plus release preparation
  [PR #66](https://github.com/lvgvs/zimaos-mcp-server/pull/66) were Squash merged at
  `9442ba7463f83fd9262ae5733499d155fcf48bc6`, the immutable release source and tag target.
  Annotated tag object: `f79b43c2812fb626494a49bd1cdd7114e77db245`.
- [GitHub Release v0.6.0](https://github.com/lvgvs/zimaos-mcp-server/releases/tag/v0.6.0)
  is published, non-draft and non-prerelease. Its body matches `docs/RELEASE-NOTES-v0.6.0.md`.
- Promoted & live-verified artifact:
  `ghcr.io/lvgvs/zimaos-mcp-server@sha256:b1e9fcfbc5332a77cecf896f1982a8f219ef5f76a5d9e76c02e9196f60df364d`.
  `v0.6.0`, `stable`, and `latest` all match this exact digest (`release-image` run
  `46473962301`, promoted without rebuilding; provenance/SBOM attestation retained).
- Asset `zimaos-mcp-server-v0.6.0-compose.yaml` (4,287 bytes), SHA-256
  `0e5bb3c68f040f85a85f7c3345a291b024170af4ce7453237f5c530865dd6d2b`. Anonymous downloaded
  bytes match generated digest-pinned YAML; Compose validates and credential placeholders /
  all five default-off permissions remain intact.
- 1,200/1,200 mocked tests across 60 files, strict TypeScript/ESLint/Prettier/CodeQL, 0
  `npm audit --omit=dev` vulnerabilities, and live ZimaOS v1.8.0 UAT (updating VM container
  `compose-3312d0c25fc48cbe` to the exact `v0.6.0` digest; `/health` `0.6.0`, 25/25 tools,
  F1/duplicate-auth/static-only PRM 404, live `get_network_interfaces`,
  `get_network_interface_settings` on `eth0` [available] and `ztzk7rdexz` [unavailable],
  `get_zerotier_status`, and `get_app_resource_usage`) passed.
- Historical v0.1.0–v0.5.0 tags, Releases, assets and digests remain unchanged.

## Historical completed v0.5.0 publication checkpoint (2026-11-30)

- Feature PR [PR #61](https://github.com/lvgvs/zimaos-mcp-server/pull/61) (`40ed38f`)
  and release preparation [PR #62](https://github.com/lvgvs/zimaos-mcp-server/pull/62) were
  Squash merged at `21b12cc83809a5b5fc5261052f130e952b1d4eb9`, the immutable release source
  and tag target. Annotated tag object: `c8dfe349cbe7669ada29cc7f0d2833c52eade744`.
- [GitHub Release v0.5.0](https://github.com/lvgvs/zimaos-mcp-server/releases/tag/v0.5.0)
  is published, non-draft and non-prerelease. Its body matches `docs/RELEASE-NOTES-v0.5.0.md`.
- Promoted & live-verified artifact:
  `ghcr.io/lvgvs/zimaos-mcp-server@sha256:90f747adb37f67eb4e088703feb711eb5d2763c6457cdce08fb91bfc8992b6eb`.
  `v0.5.0`, `stable`, and `latest` all match this exact digest (`release-image` run
  `46466801018`, promoted without rebuilding; provenance/SBOM attestation retained).
- Asset `zimaos-mcp-server-v0.5.0-compose.yaml` (4,287 bytes), SHA-256
  `7dd595252081bdeba5a6a458f59120402fb6be15d90b87ab12901b887b76c2c5`. Anonymous downloaded
  bytes match generated digest-pinned YAML; Compose validates and credential placeholders /
  all five default-off permissions remain intact.
- 1,046/1,046 mocked tests across 56 files, strict TypeScript/ESLint/Prettier/CodeQL, 0
  `npm audit --omit=dev` vulnerabilities, and live ZimaOS v1.8.0 UAT (updating VM container
  `compose-3312d0c25fc48cbe` to the exact `v0.5.0` digest; `/health` `0.5.0`, 21/21 tool
  annotations, F1/duplicate-auth hardening, static-only `/.well-known/oauth-protected-resource/mcp`
  HTTP 404, modern `2026-07-28` MCP) passed.
- Historical v0.1.0–v0.4.2 tags, Releases, assets and digests remain unchanged.

## Historical completed v0.4.2 publication checkpoint (2026-11-30)

- Security/Hermes PR [PR #54](https://github.com/lvgvs/zimaos-mcp-server/pull/54) (`bb3949f`)
  and release preparation [PR #59](https://github.com/lvgvs/zimaos-mcp-server/pull/59) were
  Squash merged at `6abc53814867ce0db85d0857d30f1813949ba59e`, the immutable release source
  and tag target. Annotated tag object: `68573830cab26ec1c7aaf650c50483c8cf2adbc5`.
- [GitHub Release v0.4.2](https://github.com/lvgvs/zimaos-mcp-server/releases/tag/v0.4.2)
  is published, non-draft and non-prerelease. Its body matches `docs/RELEASE-NOTES-v0.4.2.md`.
- Promoted & live-verified artifact:
  `ghcr.io/lvgvs/zimaos-mcp-server@sha256:a680ad8dd6db309a92a5702a41d050c86815490fd40899d88882c062460d1dd7`.
  `v0.4.2`, `stable`, and `latest` all match this exact digest (`release-image` run
  `46461788677`, promoted without rebuilding; provenance/SBOM attestation retained).
- Asset `zimaos-mcp-server-v0.4.2-compose.yaml` (4,121 bytes), SHA-256
  `68ea9f15afa1a222ec2daf007590b1dd39f587edc8f6eaa63775a51f2d731b0c`. Anonymous downloaded
  bytes match generated digest-pinned YAML; Compose validates and credential placeholders /
  all five default-off permissions remain intact.
- 893/893 mocked tests across 53 files, strict TypeScript/ESLint/Prettier/CodeQL, 0
  `npm audit --omit=dev` & 0 GitHub Dependabot alerts, and live ZimaOS v1.8.0 UAT (including
  updating the VM container `compose-3312d0c25fc48cbe` to the exact `v0.4.2` digest) passed.
- Historical v0.1.0–v0.4.1 tags, Releases, assets and digests remain unchanged.

## Completed v0.4.1 publication checkpoint (2026-10-13)

- Release preparation [PR #42](https://github.com/lvgvs/zimaos-mcp-server/pull/42) was Squash merged
  at `aa4dd80ee45919442c02a3a2321dee285c5b0788`, the immutable release source and tag target.
  Annotated tag object: `81df6d5bf156f9d5864540749bbc57df54319442`.
- [GitHub Release v0.4.1](https://github.com/lvgvs/zimaos-mcp-server/releases/tag/v0.4.1),
  ID `412002152`, is published, non-draft and non-prerelease. Its body matches committed notes.
- Anonymous-pull/UAT-passed artifact:
  `ghcr.io/lvgvs/zimaos-mcp-server@sha256:5bea2600d97622beccd2181e3cace139e5bf4d1f6b25a921a2358355314654d7`.
  v0.4.1/stable/latest matched it after promotion; the trusted-main artifact was copied without
  rebuilding. Source/revision labels, subject-bound SLSA v1 provenance and SPDX SBOM verified.
- Asset `zimaos-mcp-server-v0.4.1-compose.yaml`, ID `637942102`, SHA-256
  `4a9d0b87f86ff17394dd1ae68b8b1d098b6af2b62594ff640c3cf1aea0110b4d`.
  Anonymous downloaded bytes match the generated digest-pinned YAML; Compose validates and
  credential placeholders/all five default-off permissions remain intact.
- 890 mocked tests in 53 files; full static/build/Docker/Compose/audit/privacy/documentation gates,
  exact-head PR/main CI/CodeQL and publication/promotion passed. Exact-artifact non-root local
  runtime UAT against the disposable ZimaOS test system passed: four existing apps, independent
  naming/main-role/health projections, authentication, modern/legacy MCP, version 0.4.1/21 tools,
  malformed-input/default-off denials, 37 GETs/two auth POSTs and zero non-auth mutations.
  Protected configuration/container projections unchanged; temporary test instance removed.
  Multi-service/failure cases remain mock-proven; no fresh-user VM UI import is newly claimed.
- v0.4.0 tag, Release, assets and digest remained unchanged. Later docs-only main/edge publication
  is development-only, not this tested release artifact, and does not advance stable/latest.

## Historical completed v0.4.0 publication checkpoint (2026-10-11)

- Parent-only release preparation [PR #35](https://github.com/lvgvs/zimaos-mcp-server/pull/35)
  was Squash merged at `c4909c474345fd331ec5fdfd8bf2cc9e334659f6`, the immutable release source.
  Annotated tag object: `329714fa42d4806daabf178eea17251ffc23bb80`.
- [GitHub Release v0.4.0](https://github.com/lvgvs/zimaos-mcp-server/releases/tag/v0.4.0)
  is published, stable/non-prerelease, ID `409753404`.
- Exact anonymous-pull/UAT-passed artifact:
  `ghcr.io/lvgvs/zimaos-mcp-server@sha256:8110d55e28534adc6f352db659a98275973442220f281b43ac7b1dc4488e8e99`.
  v0.4.0/stable/latest match it. Promotion reused the trusted-main artifact without rebuilding;
  source/revision labels, subject-bound SLSA v1 provenance and SPDX SBOM verified.
- Asset `zimaos-mcp-server-v0.4.0-compose.yaml`, ID `631100286`, SHA-256
  `818d8dec70a7fce7c2d68ba247dbf941d2518f80b8b83a35ab5b8dfff219adc7`.
  Anonymous downloaded bytes match the locally generated digest-pinned asset. Compose validates,
  credential placeholders remain and every mutation permission, including system control, is false.
- 844/844 mocked tests in 48 files and full local build/Docker/Compose/audit/privacy gates passed;
  exact-head PR/main CI/CodeQL and publication/promotion passed. Exact-candidate non-root local
  runtime UAT verified health 200/503/version 0.4.0, 21-tool authenticated discovery, diagnostics,
  existing reads, App Store search/details and default-off restart denial. Read-only run: 40 GETs,
  two auth POSTs, zero non-auth mutations. No fresh-user VM UI import is newly claimed.
- Exactly one separately authorized candidate restart returned accepted/unverified/retrySafe false;
  network loss and fresh authenticated recovery observed; manager independently confirmed actual
  reboot. Candidate discovery/read/health recovered. All four preexisting apps/configurations and
  retained Phase 5 fixtures preserved, zero unrelated mutations. Older VM MCP deployment unchanged.
  No real OS installation. Disposable local test instances were removed.
- Historical v0.1.0/v0.2.0/v0.3.0 Git tags, Releases, assets and image digests are unchanged.
  Later docs-only main/edge artifacts are not this release source/image and are not promoted.

## Historical completed v0.3.0 publication checkpoint (2026-10-11)

- Release preparation [PR #29](https://github.com/lvgvs/zimaos-mcp-server/pull/29) was Squash merged.
  Immutable source/annotated-tag target: `02a4129ba6f4e23f2c94f9cde5efc2632b695bc5`;
  annotated tag object: `489ea7e5feddc802d9f83c8254dd22b321a0dce0`.
- [GitHub Release v0.3.0](https://github.com/lvgvs/zimaos-mcp-server/releases/tag/v0.3.0),
  ID `409477220`, is public, non-draft and non-prerelease.
- Released/UAT-passed image:
  `ghcr.io/lvgvs/zimaos-mcp-server@sha256:b07498d8c3bf3c7833aa96cb3842a96da4aebb5c8299f0f6a3e6e10641996697`.
  `v0.3.0`, `stable` and `latest` matched this digest; anonymous pull passed.
  Promotion reused the trusted-main commit artifact without rebuilding; provenance/SBOM retained.
- Release asset: `zimaos-mcp-server-v0.3.0-compose.yaml`, ID `630008860`, SHA-256
  `4ae95d6482304b4839e23ce02c2073a7a55d2ef1941d2dbe6593b8bed378a40d`.
  Public download matched generated bytes; digest-pinned Compose validated, credentials remain
  placeholders and all mutation permissions default-off.
- Release-source baseline: 741/741 mocked tests in 41 files; exact-head PR/main CI and CodeQL
  passed, production/Docker builds passed, runtime/full audits had zero vulnerabilities.
  Exact-digest VM UAT verified MCP 0.3.0/18 tools, live read-only search/details, representative
  reads, authentication/default-off gates and recovery after isolated MCP-server restart.
  Zero candidate application mutations; protected preexisting apps and Phase 5 fixtures untouched.
  Disposable deployment removed. Historical v0.1.0/v0.2.0 tags/releases/assets/images unchanged.
- **Coverage qualification:** fresh ZimaOS UI import did not respond. The exact candidate passed
  through the supported Custom Compose API test-deployment path; fresh-user UI installation was
  NOT newly claimed for v0.3.0. This does not invalidate the separately recorded historical UI UAT.

Later documentation reconciliation changes current main only, not this source/tag/digest or asset.
Any resulting development/edge artifact must not be promoted as or confused with v0.3.0.

## Artifact contract

Release preparation uses a protected Squash PR and exact-digest deployment/acceptance testing
before annotated tagging and promotion. Preserve unrelated test-system apps and data. The
publication date must match the changelog. Publish reviewed notes and digest-pinned Compose
as the Release body/asset; generated assets remain outside source. Git/Release/GHCR records
identify the published artifact. If publication crosses the intended date boundary, reconcile
on a protected branch and select/retest the new exact candidate before tagging.

`ghcr-publish` follows successful **push** CI on canonical `main`, never PR CI. It checks out the
exact CI source commit. In normal development this is the Squash-merged main commit, not the
pre-merge branch commit; the main push event results from the PR merge and does not authorize
direct development pushes. All publication/promotion runs share one non-cancelling concurrency group.
First publication builds one `run-<workflow-id>-<attempt>` artifact with revision/source labels,
minimum BuildKit provenance and an SBOM. It creates `sha-<full-commit>` from that exact digest.
Reruns reuse that commit tag and skip building. Auth/network errors during registry inspection fail
closed; they are not evidence that the tag is absent. Conflicting immutable-tag promotion fails.

Normal trusted-main publication continues after ordinary main merges, including docs-only merges:
existing CI may publish `sha-<FULL_MAIN_SHA>` and advance `edge`. This is development publication,
not a release mutation; restrictions on release operations do not by themselves prohibit it.
It must never modify GitHub Releases, release assets or historical version artifacts.

Only the current `main` head advances `edge`; delayed older builds cannot replace that alias.
Pinned base digests and cleaned install caches reduce drift, but rebuild byte equality is not a
product guarantee. Administrators can still alter/delete GHCR tags. For exact UAT/deployment pin
`ghcr.io/lvgvs/zimaos-mcp-server@sha256:<reviewed-digest>`.

The stale pre-policy `latest` tag and pre-migration/private-history tagged artifacts were removed
during owner-reviewed cleanup. Canonical artifacts and provenance/SBOM-related untagged versions
were preserved. `stable` / `latest` stay on the current stable release between releases and move
only through an explicitly authorized, successful stable-release promotion, never normal development
or docs-only publication. Their live targets must be verified against the release record. The
artifact policy does not delete old versions/tags automatically; further cleanup or visibility
changes require maintainer approval.

## Release promotion contract

After automated gates and real-user runtime acceptance tests, maintainers approve the version,
source commit and release notes. Changes to package visibility require separate approval.
Only then is the approved version tag created and pushed through local Git.
The tag-driven `release-image` workflow validates `vMAJOR.MINOR.PATCH[-prerelease.identifiers]`
(no build metadata), checks main ancestry, and requires an already published commit artifact.
It does **not** rebuild, create a Git tag, or publish a GitHub Release.

- `v<version>` is write-once within the guarded workflow: same-digest retry is harmless;
  a different digest fails rather than silently replacing an existing version.
  Published version tags/digests, including historical versions, remain immutable; an existing
  published version must never be rebuilt or replaced under the same version tag.
- Stable promotion also updates `stable` and `latest` to that digest.
- Prerelease promotion updates `prerelease` only; it never updates stable/latest.
- Workflow summaries identify source commit, artifact digest and promoted version.

Mutable release aliases follow the approved promotion, not an automatically computed greatest
SemVer. Rerunning an older release can roll those aliases back; it requires explicit maintainer
rollback approval. Runtime acceptance verification is not a version-promotion operation.

Before approval: compare changelog/release notes with implemented features, verify licenses/secrets,
inspect provenance/SBOM, and record exact-head CI/GHCR plus the UAT result. Update the changelog and
package version before building the chosen release artifact, not after it is selected.

## Historical external runtime acceptance record (2026-10-08)

Source: user-reported external runtime acceptance results, not independently repeated tests.

- **Reachable tree-equivalent runtime-tested source:** `c66254b218afd9436e5931e66518ece88ff58c5e`.
- **Runtime-tested image:**
  `ghcr.io/lvgvs/zimaos-mcp-server@sha256:78d1e7720d844f72b472d671cca2691c87069a87b78d9d7649ab6945a8d57535`.

The tested image predates the metadata-only author-email history rewrite; its OCI revision
identifies the superseded pre-rewrite source commit. The reachable commit above has the identical
source tree. External runtime UAT was not repeated because of the rewrite, and the tested digest
has not changed. Historical images/tags are not relabeled as artifacts of rewritten commits.

All reported runtime gates passed:

1. Fresh normal-user Custom App install / first start using canonical deployment YAML and
   the exact digest: `/health` 200, `{"status":"ok","service":"zimaos-mcp-server","ready":true}`.
2. Official Inspector Web from browser-local loopback negotiated MCP `2026-07-28`;
   `server/discover` and `tools/list` succeeded.
3. Read-only use passed.
4. `ALLOW_APP_CONTROL=false` denied stop; enabling only that flag allowed stop/start/restart
   of a disposable app.
5. Install/uninstall default-off gates passed; enabled benign nginx Compose install was
   accepted and observed, then uninstall was accepted and disappearance observed.
6. Compose read/validate and default-off edit denial passed; benign edit preserved health
   and readback confirmed `MCP_UAT_MARKER=phase4-benign-edit`.
7. Risky modern approval, positive MRTR continuation, and repair fully passed (details below).
8. Wrong MCP token returned 401, `WWW-Authenticate: Bearer realm="zimaos-mcp-server"`,
   and `{"error":"unauthorized"}`.
9. Wrong ZimaOS credentials failed startup before port 3900 opened; connection refused and
   `zimaos_login_failed` were observed. Repeated restart/login attempts triggered upstream
   rate limiting. Restoring correct credentials restored `/health` 200 / `ready:true`.
10. Unreachable `ZIMAOS_URL=http://127.0.0.1:9` failed startup before the listener opened,
    with `zimaos_login_failed` / `ZIMAOS_UNREACHABLE`; restoring
    `http://host.docker.internal` restored `/health` 200 / `ready:true`.
11. MCP app/container restart preserved readiness and successful modern discovery/tools list.
12. Full disposable ZimaOS VM reboot preserved readiness and modern connection/discovery/tools list.
13. Release-candidate upgrade to the exact digest above passed; later critical approval,
    failure-mode, persistence, and clean-reinstall UAT ran on that final digest.
14. MCP server uninstall followed by clean Custom App → Docker Compose/YAML reinstall passed:
    canonical structure, exact digest, no reuse of generated old `x-casaos` / `store_app_id`
    metadata; readiness, modern connection, discovery, and tools list all succeeded.
    This is the completed fresh normal-user runtime installation UAT, not a developer substitute.

### Risky approval and repair evidence

The bounded edit added only `cap_add: [CHOWN]` to `mcp-test-nginx`. Official Inspector's native
`input_required` form visibly disclosed `edit_app_compose`, target app id, base SHA-256,
exact proposed UTF-8 SHA-256, introduced `cap_add` risk delta, expiry within 300 seconds,
and an explicit boolean approval control. The user explicitly approved. MRTR continuation
returned `status=accepted`, `observation=changed`; readback confirmed `cap_add: CHOWN` and
fingerprint `812406cf5d40c9c74e1a3f9a97b2f98cde345c1aea66e9f953fc267bb1a14341`.
The app stayed healthy with nginx running.

Repair removed only `cap_add`: validation returned `accepted=true`, `requiresApproval=false`;
edit returned `status=accepted`, `observation=changed`. Final readback confirmed `cap_add`
absent, the benign marker preserved, and fingerprint
`a18be89590ff082705fba21569678e2d3399eccd770dbb2487fb5590c89059ef`.
Final app health remained healthy and nginx remained running. This targeted repair does not
establish a general rollback guarantee or cryptographic proof of human presence.

### Startup versus running readiness

`src/index.ts` authenticates before opening the HTTP listener. Invalid ZimaOS credentials or
an unreachable URL at initial startup can therefore produce connection refused, not `/health` 503. Once running, `/health` performs the supported authenticated readiness probe and can
return 503 for degraded readiness. Both behaviors are fail-closed; do not promise a startup 503.

### Preserved client boundary and release-source identity

Inspector Web requires browser-local localhost/loopback or trusted HTTPS; do not disable browser
security. The plain-HTTP LAN failure was Inspector request tracking's missing
`crypto.randomUUID()`, before discovery was sent, not a server protocol defect.
Modern `2026-07-28` clients support native `input_required` / `requestState` MRTR approval.
Legacy clients retain read-only and permitted non-risky operations; risk-increasing install/edit
fails closed, without legacy approval shims or text-confirmation bypasses.

The historical runtime acceptance evidence above is complete for its recorded candidate.
A docs-only commit may publish a new development image under normal CI; unchanged runtime code
does not imply that acceptance tests were rerun on that new digest. Keep the tested artifact
identity distinct from later publications.

For the historical v0.1.0 publication, the final protected documentation merge was selected as
release source; promotion reused its trusted-main artifact without rebuilding. The earlier
runtime-tested candidate and its image were separate identities. Consult Git/Release/GHCR
records for the published tag/source/digest rather than treating this historical test candidate
as a current release target.

User installation instructions are maintained in the [README](../README.md#zimaos-installation).
Developer/API deployment tests do not substitute for fresh-user UI acceptance when that
coverage is required; the dated records above state which path was actually tested.
