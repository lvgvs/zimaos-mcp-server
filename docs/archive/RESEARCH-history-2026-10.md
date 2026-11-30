> **ARCHIVED HISTORICAL RECORD (2026-11-30):** Preserved monolithic research log
> from Sept–Oct 2026. For topic-indexed active research, start at
> [`docs/RESEARCH.md`](../RESEARCH.md).

# ZimaOS API Research

## Application-management continuation — source checkpoint (2026-10-13)

**RESEARCH COMPLETE / ACCEPTED APPLICATION-READ IMPLEMENTATION.** Research and local verification
started from `15384a1e2bc2a0b86eb49730951a82188cfa1ef7` at version 0.4.0 with 21 tools.
The manager accepted the candidate; PR #41 delivered it for the authorized v0.4.1 patch release.
This investigation does not reopen update_app, network, Files or another roadmap phase.

### Saved-source provenance and limits

- Existing supported application list/container/health/Compose/control/install/catalog operations
  remain covered by the product. `get_app` currently selects a normalized list entry, not a separate
  detailed configuration projection. Containers already expose image/state/health/published ports.
- The saved `appmgmt-v2.yaml` is from
  <https://github.com/DeniskaAbr/IceWhale-OpenAPI>, a community fork of
  `SociOS-Linux/IceWhale-OpenAPI`, not a verified official mirror or current backend contract.
  Its metadata lacks a pinned revision/license for that copy. Treat its localized `title`, `main`
  service and launch-metadata definitions as structural leads only; do not incorporate its code.
- Initial analysis used the first-party asset `/assets/vendor-api-apps-D8CV56Gp.js` from the saved
  2026-10-12 capture; fresh byte equality is verified below. Its SHA-256 is
  `c82a4275213b5bfb577c7e0e50b531da9da898c7b8eeb6ab3cff4fd07e4362e7`, independently checked
  against the saved bytes. Multiple generated client families coexist; operation inventories
  corroborate route leads, not response DTOs or a blanket base assignment.
- Bounded client analysis identifies `ContainerMethodsApi.getAppUsageList`, GET `/usage`, with
  the client default-path lead `/v2/app_management/usage`. This remains **INFERRED / UNPROVEN**:
  no concrete UI caller, effective caller override, current backend contract, passivity, sampling
  units, container-to-app mapping or response bounds are established. No usage endpoint was called.
  The older `/installed/container/usage` client is a separate lead, not a substitute contract.

### Initial provisional capability assessment (before fresh observation)

| Lead                                                                     | Existing coverage / possible fit                                              | Current disposition                                                                                    |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Installed display metadata and configured catalog association            | Natural existing-app projection; association is not installation-origin proof | Candidate only; current fields and meaning need corroboration                                          |
| Main-service relationships                                               | Possible existing app/container output extension                              | Candidate only; reported metadata must not become invented runtime authority                           |
| Runtime image/state/health/ports; logs/Compose/lifecycle/install/catalog | Already covered                                                               | Reject duplicate wrappers/views                                                                        |
| Per-app/container resource readings                                      | Potentially distinct useful concept                                           | Defer selection; current contract, identity mapping, units and bounds unproven                         |
| Container-read availability in app health                                | Existing health output currently catches container failures as an empty array | Evaluate an honest backward-compatible availability indication                                         |
| Launch metadata                                                          | Possible app-information extension, partly overlaps published ports           | Candidate only; no automatic URL fetch or reachability claim                                           |
| Auto-start, install recovery and container recreation                    | Client mutation leads                                                         | Defer selection pending supported target/effect/lifecycle/ambiguity evidence and permission assessment |
| update_app                                                               | Phase 5 remains ON HOLD                                                       | Excluded from this investigation                                                                       |

### Fresh current-app observation and parent selection

A single guarded pass used **20 app/device API GETs, three public-source GETs and one auth POST**,
with no non-auth write method. Current device data reports v1.7.1. Four sampled app configuration
hashes and container identity/state/publisher projections were exactly equal before/after;
the parent independently checked saved equality and journal counters. No sacrificial state or
cleanup was necessary. This is a sampled preservation result, not exhaustive host-wide proof.

**OBSERVED ON TEST VM:** all four app-list projections carried localized `store_info.title` maps
and string `store_info.main`; container responses supplied string `main` plus a service-keyed map.
All sampled apps were single-service, with declared main matching that key; multi-service live
behavior remains unproven. Only one sampled container supplied nonempty health. Launch metadata
was not universal. Store association/configured main do not prove installation origin or actual
runtime primacy/health. Raw Compose/environment values were hashed for protection, never returned.

Fresh served root `/assets/index-DPb_m2mj.js` has SHA-256
`f37aef2beebb77c4f79876e29cb0c2d0b67c571818c2544ff89f4b41f0f64f83` and references the app SDK,
whose fresh bytes match the saved hash above. The root constructs a `ContainerMethodsApi` facade
with `/v1/container`, but multiple exported namespaces/facades coexist: this does not authorize
assigning one constructor to every same-named client operation. Effective usage caller, DTO,
units/mapping/passivity/backend authority remain insufficient; no usage route was probed.

**Parent selection:** repair localized display names and add reported bounded `mainService` on
existing app summaries; add declared `isMainService` relationships to existing container outputs;
add explicit `containersReadStatus`/sanitized failure code to existing health output. Preserve old
fields/wrappers, plain-string titles and request paths. No new tool, input, permission or mutation.
New localized labels are bounded to 256 UTF-8 bytes with bounded deterministic locale selection;
main names use the existing bounded identifier style. Missing/invalid main declarations omit role
flags rather than invent a first/sole primary. Read-status success is not health or complete inventory.
These selections use already-supported reads plus honest normalization of optional reported data,
not the community fork as new backend authority. The local implementation preserves input schemas,
permissions, existing probe semantics and supported request paths. Own-property/non-array guards
were proven with isolated negative fixtures; new localized values are length-checked before encoding.
New labels and main-service strings exclude configured password/access-token matches, including
percent-escaped UTF-8 representations; legacy plain-string name behavior is unchanged.

**OBSERVED ON TEST VM, parent-only compiled UAT:** both modern authenticated MCP and legacy
stateless reads passed for four pre-existing apps. Independently projected labels, app fields and
declared container relationships matched supported API evidence. Read status was `succeeded`;
failed/empty/exception cases are mock-proven, not live-induced. All five mutation flags were off;
unauthenticated and malformed-input/default-off control negatives generated no upstream traffic.
Each parent UAT pass used 42 GETs and two auth POSTs, with zero non-auth mutations. The second
pass verified the final credential-screened implementation. Both before/after projected protection
checks matched the earlier four-app baseline: configuration hashes, container identity/state and
publishers. No fixture, SSH, disruption or cleanup was needed; no exhaustive host-integrity claim.
Multi-service relationships remain synthetic-test-proven only; metadata is not runtime authority.

Private source/matrix, binding and observed evidence remain under active-profile
`evidence/app-management-continuation/`. The local-only verification records above are historical;
protected delivery/release identity and exact-artifact acceptance are separate records, not new API authority.

## Phase 10 Files — consolidated research outcome (2026-10-13)

**RESEARCH COMPLETE TO CURRENT EVIDENCE BOUNDARY / IMPLEMENTATION DEFERRED.** No defensible
per-path read-only Files MCP surface was implemented. Representative traversal rejection does not
prove containment: controlled directory/file links were observed crossing the intended subroot
into harmless sacrificial AppData. Lexical-prefix checks and sequential metadata preflights cannot
repair that observed boundary. No supported/version-applicable authoritative rooted/no-follow or
equivalent containment contract was established. This is a product eligibility decision based on
the available evidence, not a universal claim that ZimaOS has no file isolation mechanism.

### Sources, provenance and evidence classification

- Official documentation: [OpenAPI developer guide](https://www.zimaspace.com/docs/developer/openapi-developer-guide)
  and [live preview](https://www.zimaspace.com/docs/developer/openapi-live-preview), captured during
  v1.7.1 research. They identify file/storage API modules; they do not supply the required current
  rooted-open/no-follow backend guarantee. The guide's exact storage package is
  `@icewhale/zimaos-localstorage-openapi`; storage client examples are not Files containment authority.
- Current Files module: `/modules/icewhale_files/assets/main-C-FLc10Q.js`, SHA-256
  `3415b05bac0cf2a2d309f7de4fb1a6703bc4de5d53ce5da08a490a2d2c8c9a9c`.
  Its own File/Folder clients use `/v2_1/files`; listing uses
  `path,index,cursor,size,sort,direction` with request options. Download options can carry headers.
  These are first-party current-runtime route/client observations, not a supported backend revision
  or atomic containment contract. No proprietary frontend implementation is incorporated into product code.
- Older dashboard bundle: `/assets/vendor-api-files-CAznwRc3.js`, SHA-256
  `048a2718aab997e63e897078e2f2cb352b65d5d5386091efa0565216ea55f7ea`.
  Its older `sfz` pagination and mixed API-family defaults must not be substituted for current
  Files-module behavior. Legacy CasaOS sources likewise do not establish deployed ZimaOS equivalence.
- **OBSERVED ON TEST VM** means the designated v1.7.1 instance/account and controlled fixtures only.
  **SUPPORTED / CONTRACTUAL** is reserved for an actually established applicable contract;
  no atomic file-root containment guarantee qualifies. **INFERRED** implications and **UNPROVEN**
  guarantees remain separate. An unrestricted path/shell/socket fallback is **NO-GO** by architecture.
- Saved response interpretation was corrected without replaying mutations: listing `content` is
  top-level, Axios `data.content` is not a server envelope, and JSON download `data` contains the
  observed text. UI display `/files` or aliases are not grants; absence of a Range query parameter
  does not establish absence of Range-header support. An incomplete follow-up source audit supplies
  no additional accepted authority. Original captures, failed assertions and corrected results remain private.

### Concrete read observations — OBSERVED ON TEST VM

- `GET /v2/local_storage/storages` returned a bare absolute-path descriptor array. Physical storage
  and `/DATA` listings had identical observed hashes; friendly aliases are presentation, not root grants.
  A display-only alias and `/etc` listing were rejected with HTTP 400/security-policy errors.
  `/DATA/AppData` metadata was accessible; no real secret or system-file content was downloaded.
- `GET /v2_1/files/file` returned HTTP 200 with empty `content` for an empty directory, HTTP 404
  for a missing path, and a singleton for a file supplied as a directory. Index 0 normalized to 1;
  requested size 2 was honored and page 2 differed. In the small fixture `all` was 16 visible
  entries while `total` was 2 page entries; size 32 returned all 16 then-visible entries. Hidden
  fixture omitted. Later fixture membership was 18 visible plus one hidden entry after two links
  were created, not evidence of a new general pagination guarantee.
- `GET /v2_1/files/folder` returned metadata for both a directory and a file. Link/no-follow
  metadata semantics, large-directory limits, recursive costs and snapshot completeness are unproven.
- Known harmless content read via `/file/download` accepted dot segments and repeated separators.
  Parent segments, relative paths, literal encoded-dot and parent-cross-to-AppData cases returned
  HTTP 400 with `files.error.security_policy_blocked`. These are representative cases, not an
  exhaustive normalization/encoding/Unicode/case/mount defense.
- A controlled directory link listed the outside fixture; a controlled file link returned its
  harmless outside canary. Upload through that directory link landed outside the intended inside
  root, independently confirmed through SSH. Some path rejection therefore does not confine these
  observed operations to an MCP-selected subroot or establish app-sensitive exclusions.
- Download returned a JSON data/message envelope matching known text, not raw bytes. Sending
  `Range: bytes=0-4` with `Accept: application/octet-stream` returned HTTP 200/full JSON text and
  no Content-Range in that test. A fixture containing invalid UTF-8 retained its expected SSH hash,
  but JSON string decoding introduced replacement characters and did not round-trip binary bytes.
  No reliable lossless binary or bounded ranged-content product contract is established.
- Missing404, policy400 and empty200 are distinct observed outcomes. General permission/offline/
  unavailable semantics remain unproven; errors must not be treated as empty success.

### Narrow read-only feasibility and remaining contract gaps

| Area                   | Accepted evidence / classification                                                                                                  | Current implication                                                                                                                 |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Storage/root discovery | OBSERVED absolute storage descriptor and alias consistency; current UI role/display behavior                                        | No stable grant-bearing root or equivalent authoritative binding; do not treat `/`, UI labels or disk IDs as access grants          |
| Sensitive boundaries   | OBSERVED AppData metadata access and harmless controlled-link access into AppData                                                   | User-facing storage contains application data; no supported exclusion of app secrets/container/system state established             |
| Normalization          | OBSERVED dot/repeated slash acceptance and representative parent/relative/encoded-dot rejections                                    | Partial validation, not exhaustive encoding/Unicode/case/mount authorization                                                        |
| Links/containment      | OBSERVED directory-link listing and file-link content outside the selected subroot                                                  | Listing, metadata and content cannot be defended by lexical prefix checks; atomic rooted/no-follow equivalent remains UNPROVEN      |
| Listing/metadata       | OBSERVED small pages, index0→1, top-level content, hidden omission, file-as-directory singleton and folder endpoint accepting files | No huge-directory maximum, snapshot completeness, offline or hardlink/race guarantee; no product bounds selected                    |
| Content                | OBSERVED JSON-wrapped known text; Range request still full JSON200; invalid UTF-8 replaced                                          | No verified bounded/lossless binary contract or reliable ranged byte read; no product content tool                                  |
| Errors                 | OBSERVED missing404, policy400, empty200; duplicate mkdir404 is operation-specific                                                  | Preserve denial/missing distinctions, never reinterpret failures as empty; unavailable/general permission semantics remain UNPROVEN |

No broader path/link/race probe is necessary merely to reconfirm the already demonstrated boundary.
The highest-value reopening requirement is supported version-applicable atomic containment and
sensitive-root authority. Hardlinks, concurrent replacement, removable/network/offline mounts,
backend limits and general denied/unavailable behavior remain explicit unknowns. A root-label-only
tool would not meet the useful Files objective, so no placeholder is added.

### Write research disposition

Existing normal upload landing, implicit duplicate replacement, rename-marker duplicate creation,
duplicate mkdir failure and controlled-link upload escape are OBSERVED, not atomicity/idempotency/
recovery guarantees. Trash/restore/copy/move/chunk/resume/full-storage and broader failure semantics
remain source-backed leads or UNPROVEN as recorded below; no broad lifecycle guarantee follows
from these small tests. No mutating Files MCP tool, write permission,
approval model or production SSH/filesystem fallback is implemented or authorized.

The observed upload used `POST /v2_1/files/file/uploadV2` with multipart destination `path`, a
filename/size-marked file part and optional empty `rename` field. Small upload returned HTTP 200
with an empty body; later JSON text and independent SSH hashes verified landing and replacement
by a distinct-content same-name upload. The rename marker produced two entries. `POST /folder`
used a full `path`; duplicate creation returned HTTP 404. Earlier `DELETE /folder` with an exact
single-item JSON path array removed the obsolete empty research directory, independently verified.
These observations establish neither atomic replace/fail-if-exists nor safe replay, rollback,
cross-mount behavior, interruption cleanup, metadata preservation or generalized deletion safety.

### Closure, preservation and accounting

Final closure used only exact positively identified Phase 10 targets. Checked non-link roots,
exact membership/type/link targets and an empty child directory preceded removal of 18 harmless
regular files, two controlled links and three directories. Independent observation confirmed both
research roots and three older recorded setup paths absent. Fresh supported four-app inventory,
YAML fingerprints, container identities/state/attachments and all four tracked configuration hashes
matched the retained baselines before/after cleanup. Retained non-Phase 10 apps/fixtures were not
mutated. No unrelated deletion or configuration change was observed in that bounded comparison.

Two failed local command-print helper files were removed after exact ownership checks. Meaningful
private captures, reports, scripts and failed/corrected evidence remain preserved in the project's
owner-only Phase 10 evidence area. A previous enumeration failure was not proof of empty state:
portable checked enumeration subsequently established exact 19/2 membership. Previously blocked
cleanup was superseded by explicit parent-only closure authorization, not an approval bypass.

Privacy closure detected and redacted one unintended credential echo from a historical private
sudo-permission capture. The non-secret permission evidence remains intact; no raw credential copy
is retained in the Phase 10 evidence area. Configured-secret comparisons and secret-pattern scanning
are complementary checks: a prior pattern scan alone did not detect that echo. Tracked research
contains neither that value nor private fixture contents. The private redaction receipt records
the changed artifact without reproducing the credential.

Closure added 28 GETs, three authentication POSTs, two SSH observations and one SSH cleanup action;
no Files API or unrelated mutation. Ten GETs/one auth were an unintended read-only imported-helper
startup preflight, included in those totals. It refreshed a historical preflight report/JSON-baseline
copy; original JSON request hashes and independent matching YAML baselines remain evidence, but
byte-for-byte preservation of those refreshed artifacts is not claimed. The private provenance and
traffic ledger records this explicitly; no settled Files experiment was repeated.

Cumulative recorded Phase 10 totals are **201 GETs /17 authentication POSTs /10 authorized Files API
mutations /0 unrelated API mutations**, plus **14 SSH observations /3 fixture actions**. Closure
journal method/action counts were checked against recorded counters. Earlier totals include failed
attempts; legacy counters are retained rather than represented as a new complete historical audit.
Private parent-closure-traffic.json and before/action/after evidence support the closure. Sampled
protected-state equality and zero unrelated mutation traffic do not prove every unobserved host path,
mount or configuration. No Files runtime, write permission, publication or release change occurred
during local closure. Subsequent authorization covers only docs/policy GitHub delivery and normal
trusted-main development publication, not a release or additional VM work.

The dated records below preserve earlier evidence boundaries and restrictions. Their pending,
UNKNOWN and local-only states describe those historical passes; the consolidated outcome and
verified closure above are the current disposition.

## Historical Phase 10 behavioral research interrupted — local records only (2026-10-12)

Parent-only continuation started at `ced98c1460b1b55de884e8670c88dc43aa0aedca`, preserving the
authorized AGENTS designated-VM policy. Manager then stopped all experiments following a provider
safety refusal. This closure reads existing local records only: no new VM/API/SSH/browser experiment,
live preservation check, destructive cleanup or runtime implementation. Research remains incomplete.

### Provider boundary and execution evidence

Existing provider request dump records **`invalid_request` / `cyber_policy`** on a model-inference
POST. Its last inputs are successful local helper-file writes, not a dispatched upload or extraction
request. The research in progress was controlled fixture preparation for containment/link and
upload/task observations. The provider refusal occurred before the next tool/action dispatch;
**no experimental result is recorded from the refused request**. Prepared archive/fixture helpers
exist, but no generated archive, fixture-batch report or corresponding VM request journal exists.
Do not confuse these prepared files with executed experiments. No refusal retry, rephrasing bypass,
alternate access/model/provider, Daybreak or child was used. The refusal is an execution constraint,
not evidence of endpoint safety, success or product unsuitability. Raw provider payload/headers must
remain private and are not copied into tracked documentation.

### Completed behavioral evidence before refusal — OBSERVED ON TEST VM

ZimaOS v1.7.1/current first-party Files module is the existing source baseline. These observations
apply to the designated test account/instance, not every user, mount, race or future version.

| Operation / question                                                                 | Existing result                                                                         | Interpretation / limitation                                                                        |
| ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Protected four-app inventory/config/container baseline                               | Matched the earlier checkpoint before experiments                                       | Config fingerprints require the same YAML Accept representation; no final live comparison exists   |
| SSH using existing designated account                                                | Connected as non-root; storage root not writable through SSH                            | No elevation or alternate account; SSH permissions differ from observed API effects                |
| `GET /v2/local_storage/storages`                                                     | HTTP200, top-level array; descriptor maps to an existing SSH-observed storage directory | Not an opaque root grant or exhaustive allowed-root inventory                                      |
| `GET /v2_1/files/file` with physical storage path and `/DATA`, index0/size1/name/asc | HTTP200, identical response hashes; one entry each                                      | Alias consistency observed, not canonical authorization or reliable pagination proof               |
| Same GET with display-only alias or `/etc`                                           | HTTP400, `files.error.security_policy_blocked`, detail `invalid path`                   | Two representative rejections; no traversal/encoding/link guarantee                                |
| Same GET with `/DATA/AppData`                                                        | HTTP200, application-area metadata returned                                             | Do not assume sensitive AppData is excluded; no private contents downloaded                        |
| `POST /v2_1/files/folder`, JSON `{path: <new full sacrificial target>}`              | HTTP200; SSH confirms created directory, mode0755 UID0/GID0                             | Actual creation verified, not overwrite/containment/atomicity or privilege equivalence             |
| SSH fixture setup                                                                    | Dispatched, exit1; no successful seed/file/link verification                            | Partial filesystem effects UNKNOWN; this was a pre-refusal setup failure, not the provider refusal |

Two previously uncaptured, source-discovered public UI chunks were read (not executed):
`/modules/icewhale_files/assets/Files-DNe8A2gK.js` and `Trash-PnMOT0Ci.js`.
They establish current client create-folder full `path`, rename query path/body `new_path`, array
deletion/Trash/restore inputs and raw_path/collision UI intent. Current module explicitly binds
TaskApi to `/v2_1/files`: POST `/task/copy`, `/task/cut`, `/task/decompress`, GET `/tasks`, DELETE
`/tasks` and POST `/task/retry` are source-backed current operations, not merely backup-family
leads. UI uses `{src,dst,user_select,retain_src_file}` and `{task_list}` as applicable. These were
NOT live-called; acknowledgement/completion/cancellation/retry remain unproven. This binding does
not retroactively validate every dashboard backup wrapper under the Files prefix. Current module
search-status wrapper uses GET/PUT `/file/search`, distinct from older status-path wording; no new
search endpoint was called or query contract accepted. Raw upload UI uses sanitized filename/size
or chunk markers, not a universal percent-encoded filename rule. Its initialized uploadV2 target
can also be retargeted to another discovered interface by the UI; no alternate interface was used.

### Failures, remaining gaps and preservation

First preflight stopped on a false config-hash mismatch: JSON Accept versus prior YAML Accept,
with identical app/container identities. Corrected YAML reads matched prior fingerprints. Second
preflight stopped on assumed storage data-envelope shape; the actual top-level array was inspected
from the saved response, then SSH preflight reused it without repeating the API batch. Both failed
passes and their traffic remain preserved. SSH fixture setup subsequently failed; no privilege
escalation was attempted. Prepared later fixture/upload/decompression helpers were not executed.

Observed API-created research directory was left in place, not destructively cleaned up.
Its last recorded existence is before refusal. Any partial SSH setup effect and current residual
state are **UNKNOWN** without further observation; no new check is permitted in this local-only
closure. Four protected apps/retained fixture configuration/container baseline matched before
experiments; post-experiment preservation and final unrelated configuration comparison are
**UNKNOWN**, not asserted from absence of an intended unrelated write. SSH config hashes exist
only for the initial observation. No actual secret content was read for path-denial testing.

Remaining: traversal/normalization, symlink/hardlink escape/races, broader mounts/root authority,
bounded content/download/range/empty/missing/mismatch/pagination, upload landing/duplicate/overwrite,
delete/Trash/restore/collision/cleanup and async completion/retry. Their behavioral evidence was
not obtained; prior client-route evidence remains valid. Root authority/containment/link safety
remain UNPROVEN; sensitive separation is PARTIAL with an observed AppData access concern; read
boundary is PARTIAL; upload/overwrite/delete/Trash/async remain source-only PARTIAL or UNPROVEN.
No secure public Files contract or new read/write feasibility acceptance is made. Refusal itself
does not determine feasibility. Both read and write containment conclusions remain blocked by gaps.

Continuation recorded **26 GETs, three auth POSTs, one authorized Files API mutation**, two SSH
observations and one failed SSH fixture-setup attempt. Cumulative Phase 10: **123 GETs, eight auth
POSTs, one authorized Files API mutation, zero unrelated API mutations**. The SSH attempt is
separate from API traffic; possible partial fixture effects are not falsely counted as zero.
One refused provider inference is not a VM request. No live request was made during interruption
closure. Private evidence: active-profile `evidence/phase10/behavior-*-report-private.json`, SSH
observations/protected baselines/source captures and `interruption-existing-records.json`.

### Local disposition and future handoff

Phase 10 is **RESEARCH-ONLY / INCOMPLETE / INTERRUPTED** pending manager direction. Preserve the
existing directory and all artifacts; no automatic resume or reproduction of the refused action.
The shortest handoff is these saved records and the unresolved root/link containment question,
not another source-discovery restart or a filter workaround. Final live preservation/cleanup
would require separate permitted work. No further SSH use is authorized by this closure; access
may be disabled for this paused task. Runtime Files implementation/new permissions zero; tools21.

## Phase 10 parent-only research recovery and checkpoint closure (2026-10-12)

Recovered branch `feat/files-read-local`, starting commit
`00ced76fbb63a5fdfc4fdba338a5d5f215488975`, with all three dirty documentation files preserved.
**Research was INCOMPLETE at timeout:** raw multipart upload-target assignment and final required-area
coverage audit were unresolved, in addition to closure/review/gates/reporting. Prior draft disposition
was not final acceptance. The preserved TODO list was historical Phase 9; Phase 10's blocked receipt
and durable source/research records supplied its actual remaining work. No research restart or child
delegation occurred; this continuation is parent-only and forbids runtime implementation.

Under new explicit authorization, parent directly viewed the saved public Files JavaScript as
plaintext, without executing it or altering it. Exact target:
`evidence/phase10/fileui-main-C-FLc10Q.js` in the private active-profile evidence directory.
After source navigation finished loading, DOM-text offset 2538718 reads
``let cM=`${Jg}/file/uploadV2` ``; previously verified `Jg="/v2_1/files"` gives the initialized raw
multipart POST destination **`/v2_1/files/file/uploadV2`**. Payload uses the queue's path plus optional
rename/chunkSize and encoded file-part names as recorded below. This resolves client assignment,
NOT server target authorization, traversal/link handling, overwrite defaults or atomicity.
The old timed-out inline command remained NOT RUN. The newly authorized direct read encountered
no approval denial and used no denied-command bypass or retry loop. No VM request was needed.

Parent audited every originally requested category: roots/shares/mounts/offline/identity/ownership;
listing/metadata/type/hidden/sort/pagination/partial results; content/binary/ranges/encoding;
native search/index; path/traversal/encoding/Unicode/case/links/aliases/TOCTOU; sensitivity/app data;
create/append/replace/conflicts; delete/Trash/restore/retention; move/rename/copy/cross-filesystem;
upload/chunk/resume/finalize/integrity/full/offline; authority and durability. The bounded research
checkpoint is now complete with supported facts and explicit gap reasons, not invented guarantees.
Unavailable current backend authority, unsafe escape/content probes or forbidden positive writes
prevent settling the remaining guarantees. No new program, live probe or fixture was manufactured.
Full category audit is preserved privately as `evidence/phase10/parent-resume-audit.md`.

### Final security contract matrix

| Contract                                                               | Evidence status     | What is / is not established                                                                                                                                 |
| ---------------------------------------------------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Canonical allowed roots / root identity                                | **UNPROVEN**        | One absolute storage descriptor and UI permission paths are not stable grant-bearing roots or equivalent authoritative binding                               |
| Absolute/relative paths, aliases and mounted storage                   | **PARTIAL**         | Actual absolute metadata path and UI display aliases observed; relative acceptance, canonical equivalence, offline/mount identity and normalization unproven |
| Path normalization / traversal / encoded dot segments / Unicode / case | **UNPROVEN**        | Query serialization/display rewrites are not server traversal defense; no unsafe test or local-normalizer substitute                                         |
| Root containment                                                       | **UNPROVEN**        | No version-applicable rooted-open/authorization/no-follow contract; prefix matching cannot establish containment                                             |
| Symlink handling / symlink escape / hardlinks / TOCTOU                 | **UNPROVEN**        | No decisive backend guarantee, safe fixture or atomic target binding; UI/client absence is not backend absence                                               |
| Sensitive user/app/system/container paths                              | **PARTIAL / NO-GO** | App/remote-credential risks identified; exclusions not authoritatively enforced. Unrestricted host/container/secret exposure remains NO-GO                   |
| Read/content/listing byte and item boundaries                          | **UNPROVEN**        | Client cursor/index/size and UI pageSize10000 observed; safe roots, response fields, server limits, Range/text/binary/partial semantics unverified           |
| Upload/write target                                                    | **PARTIAL**         | Client initializes POST uploadV2 and forwards queue path; server destination authorization/canonicalization/escape/identity unknown                          |
| Overwrite/conflict                                                     | **PARTIAL**         | Client rename and skip/rename/overwrite intent observed; default/fail-if-exists/atomicity/replay behavior unverified                                         |
| Delete                                                                 | **PARTIAL**         | Distinct file/folder removal routes exist in current clients; permanent/recursive/rollback/root effects not tested                                           |
| Trash/restore/empty                                                    | **PARTIAL**         | Separate route/UI raw_path/conflict/partial outcomes mapped; retention/mount applicability/restore collisions/recovery unverified                            |
| Shell/socket/raw-host proxy/unsupported fallback                       | **NO-GO**           | Excluded by authorized architecture, not an evidence workaround                                                                                              |

**Final parent disposition: KEEP RESEARCH ONLY — NEED MORE AUTHORITATIVE EVIDENCE BEFORE
IMPLEMENTATION.** Runtime Files implementation zero, inventories 21, new permissions zero.
No secure public Files contract is claimed; timeout did not cause this conclusion. Future reopening
needs a supported version-applicable user-storage/root authorization model and canonical containment
including traversal/encoding/link escapes and races, explicit sensitive-path exclusion, plus bounded
current listing/content/error semantics. Writes additionally need exact target/conflict/overwrite/
Trash/completion/idempotency/recovery semantics, manager-selected default-off authority/approval
and separately authorized positive UAT. Root IDs are not mandatory if an equivalent supported
authoritative binding exists; neither API labels nor another client prefix normalizer suffice.

Resumption made **zero new VM calls**. Aggregate remains 97 GETs/five auth POSTs/zero non-auth
mutations, with the latest preserved before/after comparison confirming all four apps/fixtures
unchanged. No new live comparison is claimed. Research-only documentation gates/local checkpoint
close this assignment; no runtime/build/UAT rerun or phase/release/publication action is authorized.

## Phase 10 — file/storage research kickoff (2026-10-12)

Baseline `ee59b27989bc64196c3bd922d9381f2ff61c0473`, stable v0.4.0/21 tools. Broad current
supported API research precedes tool selection. Separate source classes: authoritative docs/spec,
version-applicable first-party source/UI, fresh guarded read-only VM observations and inference.
Root/share identity, containment/symlinks/sensitive scope, listing/metadata/download/search bounds
and all write/conflict/Trash/upload/recovery leads must be preserved, including unsuccessful/unknown
findings. Read implementation is conditional on proven useful safe contracts with no read permission;
write authority remains undecided, writes forbidden. At kickoff no live request or new public tool existed.
This section is a kickoff record, not evidence that a safe file API exists. Local only; no publication.

### Initial fresh protection/static-UI pass — incomplete, preserved separately

Guarded existing auth/app/config/container reads established a fresh private baseline and matched
retained prior protection. GET `/` returned 200/1501 bytes, but the probe's exact absolute-index
selector did not establish one unique script path; no file/storage API was called. This pass stopped
with **10 GETs/one auth POST/zero active diagnostics/non-auth mutations**. Its report/baseline remain
separate; final after comparison and fresh wrapper capture are pending a bounded corrected pass.
This is a discovery-parser limitation, not proof that a file API or public UI is absent. No write,
replay of a mutation or prototype implementation occurred.

### Completed fresh baseline and version-applicable public wrapper capture

A separate corrected static-discovery pass matched the initial and retained prior app baselines,
then verified all four apps/config hashes/container identity/state/attachments unchanged afterward.
Only quoted/unquoted/relative script-attribute parsing was broadened; auth/origin/method/byte/path
guards remained enforced. Counts **23 GETs/one auth POST/zero active diagnostics/non-auth mutations**.
Both reports remain distinct: aggregate initial research is **33 GETs/two auth POSTs/zero active
diagnostics/non-auth mutations**. No file/storage target API or content read was called yet.

Fresh same-origin public index/system SDK hashes exactly match the Phase 9 captures. A previously
unexamined current file SDK is now retained privately: `/assets/vendor-api-files-CAznwRc3.js`,
SHA-256 `048a2718aab997e63e897078e2f2cb352b65d5d5386091efa0565216ea55f7ea`.
Public assets supply current route/request/model leads, not proof of backend containment or source
revision equivalence. Baseline/captures/journals stay in owner-only durable `evidence/phase10`;
no topology, fixture IDs, raw Compose or credentials enter tracked docs. Bounded public-source
research is underway; no read contract or write policy is selected before broad research completes.

### Bounded public-source research return — leads, not final contract acceptance

The first public researcher completed 21 calls, within the 22-call retrieval budget, but exceeded
the requested 20-minute elapsed bound (46m30s). Its durable report is private; it made no VM calls,
credential access, repository edits or implementation. Its COMPLETE label applies only to that
bounded subtask. Phase research remains incomplete, especially root/share/path and backend guarantees.

Parent read the complete report and checked decisive public SDK/index contexts. The file bundle
uses generated Axios clients; do not assume a server-side oapi-codegen implementation. It contains
multiple API families/default bases (including backup), so class/operation base must be traced before
forming full endpoints. Index binds FileApi/FolderApi/TrashApi/StorageApi/ShareApi through `dt`;
separate StorageMethods/DiskMethods bind `/v2/local_storage`. Never borrow that unrelated prefix.
Reported 97 operations/21 classes remain extraction claims, not independently accepted totals.

Official guide was independently browser-read: exact package is **`@icewhale/zimaos-localstorage-openapi`**,
NOT the report's inconsistent `@icewale/...` spelling. Guide example binds StorageMethodsApi to
`/v2/local_storage` and cites `zimaos-local-storage/local_storage/openapi.yaml`; page claims MIT.
That is not verification of every package/archive license or current File API backend behavior.
Parent Git remote read independently confirms CasaOS-LocalStorage HEAD
`a9b12800df6ae9b27ef44ce800b857aa5334f565`; report's inconsistent short `a9b2800` is rejected.
Legacy Apache-2.0/source-path findings are supplementary leads, not deployed equivalence. Official
spec/CasaOS-Files 404 observations and a one-page organization search do not prove product absence.

Provisional current client routes below are **module-relative**, NOT yet approved live requests:

| Area                                | Exact client route leads                                                                                                                                | Unsettled semantics / provisional disposition                                                                                                                                                                                                                                              |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Listing/metadata                    | GET `/file`, `/file/online`, `/folder`; POST `/file/stats`, `/mediainfo`; GET `/thumbnail`                                                              | Literal path input, root/share identity, symlink/traversal containment, fields/nulls/limits/pagination/hidden/error handling unknown. Thumbnail/stat/history effects must be verified rather than treating GET or a read-like name as passivity. **DEFER** pending broad security research |
| Download                            | GET `/file/download?path=...`                                                                                                                           | Range is a possible header, not an asserted query parameter; no Range absence or bounded-text/encoding guarantee follows from client signatures. Binary/size/streaming and sensitive-root boundaries unknown. **DEFER**                                                                    |
| Search                              | GET/PUT `/file/search`                                                                                                                                  | Client exposes search-service status enable/disable, not established query/result/root/pagination contract. No crawling substitute and no global absence claim. Read/search **DEFER**, PUT is future control only                                                                          |
| History, storage/shares/connections | GET `/file/history`, `/share`, `/share/list`; StorageApi and connect/cloud clients                                                                      | Mixed user/app/system paths, secrets/root/offline/ownership/completeness unknown; full prefixes and selected projections unsettled. **DEFER** pending targeted evidence                                                                                                                    |
| Create/rename                       | POST `/file`, `/folder`; PUT `/file`, `/folder`                                                                                                         | Body/query fields need corroboration; PUT/file must not be guessed to mean content overwrite. Parent has not accepted path/collision/atomicity/recovery semantics. **FUTURE WRITE — MANAGER REVIEW REQUIRED**                                                                              |
| Upload                              | GET/POST `/file/upload`, POST `/file/uploadV2`, GET `/file/upload_info`                                                                                 | Chunk params path/relativePath/filename/chunkNumber/totalChunks and multipart path/modTime/file are client leads; finalization/temp state/overwrite/resume/integrity/storage-full/offline unknown. Even check/upload GET needs effect verification. **FUTURE WRITE — RESEARCH ONLY**       |
| Move/copy/tasks                     | POST `/task`, `/task/cut`, `/task/copy`, `/task/duplicate`, `/task/import`, `/task/migrate`, `/task/decompress`, `/task/retry`; PUT/DELETE `/task/{id}` | Client skip/rename/overwrite and conflict/failed/processing/partial_success enums are not defaults, atomicity, safe retry or rollback. Backup error/task routes may use a different family. **FUTURE WRITE — RESEARCH ONLY**                                                               |
| Trash/delete                        | DELETE `/file`, `/folder`, `/file/trash`; GET/POST/DELETE `/trash`, POST `/trash/empty`, GET `/trash/stats`                                             | Path bodies/filter all/operable are leads; restore target/conflicts, retention/mount limits, permanent-delete vs Trash behavior and metadata/recovery unknown. **FUTURE WRITE — RESEARCH ONLY**; reads **DEFER**                                                                           |
| Storage/share controls              | DELETE `/file/storage`, POST `/file/storage/predelete`, POST `/web/path/check`; POST/PUT/DELETE share/Samba/cloud/connect operations                    | Force/reason/status leads do not prove effects, read-only preflight, root containment or recovery. Larger mount/service/network/remote exposure blast radius. **DEFER** controls outside a future narrowly approved file-write scope                                                       |

No source establishes safe root containment merely because an endpoint accepts a path or a UI
shows a storage label. No file content, symlink/traversal test, cache-generating thumbnail, upload
check, metadata POST or write route has been called. Read flag remains forbidden; write policy
undecided. A bounded follow-up traces current root/base/request semantics before any product decision.

### Parent verification of follow-up and passive root/module metadata

Second return reports 13 internal calls versus runtime 16 invocations (requested cap 14); do not
claim exact compliance. Parent independently confirms index binding `dt="/v2_1/files"` at offset 154069. File/Folder/Trash/Share/StorageApi instances explicitly use this prefix, not their default
`/v2`. The same bundle contains separate backup clients with default `/v2/backup` (offset 108482):
the child's assertion that all 58 listed routes use the Files prefix is rejected. Its eight remaining
unknowns are not resolved merely because its bounded subtask ended. Generated Axios helper names
do not prove the claimed oapi-codegen generator/backend. Parent extraction finds a different count;
no total/exhaustive public API inventory is accepted from regex alone.

Further corrected request facts from current Files client:

- GET `/v2_1/files/file`: required path; optional index/size/sfz/sort/direction. Pagination origin,
  maximum page size, sfz meaning and hidden/link response fields remain unproven. No hidden-parameter
  claim beyond the examined method. GET download's lack of a query Range parameter is not lack of
  HTTP Range support.
- POST `/v2_1/files/file/upload` IS present (offset 32469), contrary to follow-up: multipart fields
  relativePath, filename, totalChunks, chunkNumber, path, file, chunkSize, currentChunkSize, totalSize,
  identifier. POST `/v2_1/files/file/uploadV2` (33425) sends path/modTime/file. No overwrite, checksum,
  resume/finalization/temp-cleanup/atomicity guarantee is established by those client fields.
- PUT `/v2_1/files/file` (34517) sends a JSON body, NOT the initially suggested query rename fields.
  Body schema and operation meaning remain unverified. Restore POST `/v2_1/files/trash` (101946)
  sends a required JSON body; restore target/conflict semantics remain unknown. Task conflict enums
  do not establish defaults or overwrite behavior of every write route.

Parent guarded metadata pass: GET `/v2/local_storage/storages` returned 200, bare one-entry array
with extensions/font/name/path/type. Path is absolute, not `/`, and outside the logical `/DATA`
namespace; no grant-bearing opaque root ID established. GET `/v2/local_storage/storage/stats`
returned 200 with sys_disk/sys_usb strings, not demonstrated capacity statistics. Do not normalize
them into used/free bytes. The getStorageUsage call consumed by dashboard member/disk limits is
`/storage/quota/usage`; UI current/limit defaults are not a capacity contract.

GET `/v2/mod_management/modules` returned 200 with seven module descriptors. Routine Home moduleList
and constructor corroborate the read; the file UI's source-backed public entry is
`/modules/icewhale_files/index.html`. Module metadata is not a filesystem authority/health contract.
All raw values remain private; only shape/classification is recorded. This pass used **21 GETs/one
auth POST/zero active diagnostics/non-auth mutations**, before/after/prior comparison preserving all
four apps/retained fixtures. Aggregate so far **54 GETs/three auth POSTs/zero non-auth mutations**.
No file path/list/download/thumbnail/history/upload-check/write request occurred. Root bindings,
aliases/link containment and sensitive app-data boundaries still need current file-UI/backend evidence.

### Current Files UI — stronger root/sensitivity and write evidence

Module entry advertised by the supported descriptor was fetched as static source, never executed
as a browser app (no UI-triggered history/task/write). Initial bounded main-script fetch stopped
after **11 GETs/one auth POST** before its after comparison; report is preserved. A distinct
completion pass with an 8 MiB cap for public JS only fetched the main and 12 bounded import leads,
then matched initial/prior/probe baselines and final all-app state. **32 GETs/one auth POST**, zero
active diagnostics/non-auth mutations. Main public source `/modules/icewhale_files/assets/main-C-FLc10Q.js`
SHA-256 `3415b05bac0cf2a2d309f7de4fb1a6703bc4de5d53ce5da08a490a2d2c8c9a9c`.
The failed fetch is not evidence of file-download size/range failure; static research cap changes
do not define product content limits. Four apps/retained fixtures remain unchanged. Combined Phase 10
traffic including both failed passes is recorded separately from successful observations.

Current File UI differs from dashboard's older client surface. Parent verified:

- Main offset 2035479 maps `/DATA` to a display `/ZimaOS-HD` prefix and removes `/media` for
  display. These are presentation aliases, not canonicalization/root-containment proof.
- Offset 2820254: admin sidebar uses getPin/getDriverList/getAllStorages; non-admin calls
  getUserPermission. Permission-list paths retain original fullPath and produce display aliases.
  GET share-permission client lead exists (`/share/permission`, offset 635548); no native backend
  grant/containment guarantee is established by UI role branching. Admin-configured API access must
  not silently become unrestricted authenticated MCP file access.
- Offset 2821437: remote-share connection is an explicit createConnect action with host/username/
  password; passwords can be stored in UI localStorage. Do not read/pass through connection objects
  or private app/browser state. Remote mounts are not equivalent to ordinary local roots.
- Offset 2618521: restore client submits selected items, uses raw_path for the original directory and
  handles success/failed/file-conflict/partial-success outcomes. This corroborates UI expectations of
  per-item conflicts/partial completion, not actual tested restoration/atomicity or retry safety.
- Current folder client adds POST `/folder/encrypt`, `/folder/lock`, `/folder/unlock`, GET
  `/folder/unlock_retry_cooldown`. Encryption/lock/unlock are additional **FUTURE CONTROL — DEFER**:
  confidential data/key/availability and retry/lockout effects require separate scope/approval and
  source-backed recovery. Never invoke them or infer a safe unlocked-content read contract.

No symlink/no-follow/realpath guarantee was established in the examined client/UI. A Vue route with
path `/` is a UI router root, not proof that the filesystem API exposes `/`; that interpretation is
explicitly rejected. Root membership/sensitivity/alias resolution and server-side containment remain
unresolved. No unsafe traversal/symlink or arbitrary system-path/content probe was attempted.

### Final parent read disposition and write-phase handoff

**KEEP RESEARCH ONLY.** This is not proof that ZimaOS lacks file APIs, nor manager completion of
Phase 10. Root/path/sensitivity requirements are not met by presently verified evidence; no read
tool or placeholder, local runtime, file-read flag or assumed write permission is introduced.
Public/local tool inventory remains 21. Bare storage labels/paths alone do not yield a coherent
safe browsing surface and must not be exposed as grants enabling subsequent arbitrary access.

Newer current Files main confirms its own File/Folder/Trash/Share instances use `/v2_1/files`
(Jg/po at 882680/886362); default at 554217 agrees. Its list request includes **cursor**, not old
dashboard **sfz**, alongside path/index/size/sort/direction. UI fileList state starts index 1,
pageSize 10000; this is not a verified maximum, backend pagination origin or cursor-snapshot guarantee.
No listing response/large-directory/empty/missing/offline/link behavior is fabricated. A byte cap
alone does not prove pagination completeness; no crawling, recursive walk or guessed stat/read fallback.

Current upload UI (2543670) directly builds multipart path, optional empty `rename`, optional
chunkSize and a file part whose filename encodes relative name/chunk-number/total-chunks/size.
This differs from older generated chunk clients. `needRename`/task skip-rename-overwrite are UI/client
intent, NOT verified server default, fail-if-exists, safe overwrite, versioning, integrity or replay.
No known current standalone append/atomic-replace/checksum contract was established; no global
absence claim. Remote/offline mounts, hardlinks, case/Unicode normalization, percent decoding,
dot/separator behavior, inode/alias stability and TOCTOU protection remain unverified. Root/share
labels or display prefix rewrites cannot provide that security boundary. No permitted existing safe
symlink/text fixture was established; creating one would violate this read-only assignment.

| Investigated read                                                                                 | Classification / reason                                                                                                                                                            |
| ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Storage/root/share discovery                                                                      | **READ-ONLY DEFER**: fixed metadata reads succeeded, but authority, sensitivity, stable user-root identity/offline completeness and useful safe follow-on contract remain unproven |
| Directory listing/nested/hidden/type metadata                                                     | **READ-ONLY DEFER**: path/alias/link containment and current DTO/pagination/partial-error semantics lack decisive backend evidence                                                 |
| File/folder stats/metadata/ownership/checksum                                                     | **READ-ONLY DEFER**: literal targets and POST/read-like effects insufficiently corroborated; no trustworthy link/no-follow/root identity semantics                                 |
| Bounded content/download/ranges/text                                                              | **READ-ONLY DEFER**: containment/sensitivity first; binary/UTF-8/range/size/file-vs-directory/offline behavior unverified; no large/binary-to-context fallback                     |
| Native query search                                                                               | **READ-ONLY DEFER**: service status present, query/index/freshness/root/result/pagination contract not established by examined sources; no recursive crawl substitute              |
| Trash/history/thumbnail/encrypted-folder/remote data reads                                        | **READ-ONLY DEFER**: privacy, effects and availability/lock/link/root semantics unproven                                                                                           |
| Unrestricted host/root filesystem, container internals/secrets, shell/socket/proxy/crawl fallback | **NO-GO** under this grant; no implementation or live experiment                                                                                                                   |

Write-table paths below are relative to verified **`/v2_1/files`** for independently bound Files classes. Backup
task/copy/error routes from other modules must NOT be assigned this prefix; their separate authority/
request/target model remains unverified and DEFER. No endpoint below was executed. For EVERY row,
same/cross-root/filesystem behavior, root/link safety, metadata/ownership effects, atomicity/partial
failure, storage-full/offline behavior, idempotency and rollback/recovery need backend evidence;
UI acknowledgments and enums do not settle them. No automatic replay after ambiguous submission.
Manager must decide future mutation scope/authority/approval; no flag or final permission model
is proposed or implemented. Signed exact target/action/content/conflict-mode approval appears
appropriate for overwrite/upload/destructive/key-affecting operations, not a settled product requirement.

| Write/control candidate and request evidence                                                                                  | Value / effects, conflicts and blast radius                                                                                                                                                                                                                 | Recommendation / positive-UAT prerequisite                                                                                                                  |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| POST `/file`, POST `/folder`: required JSON create request; PUT `/file`: JSON body; PUT `/folder`: path plus JSON rename body | Create/rename user data; fields/defaults/empty-file vs content semantics not settled. Collision/silent overwrite not approved; payload may affect app data or unexpected link targets                                                                       | **DEFER**; exact schema/eligible roots, fail-if-exists/conflicts, link behavior and missing/full/offline outcomes; dedicated separately authorized fixtures |
| POST `/file/upload`, POST `/file/uploadV2`; GET `/file/upload`, `/file/upload_info` check leads                               | Multipart/chunk/resume leads and newer rename/filename encoding described above. Overwrite, concurrent upload, integrity, max sizes, staging/finalization/interruption and cleanup unknown; storage exhaustion and app-secret/data replacement blast radius | **DEFER**; rooted byte-bound submission, conflict/integrity/interruption/concurrency/full/offline/recovery UAT; no upload or check probe now                |
| POST `/task`, PUT/DELETE `/task/{id}`; type copy/move/duplicate, task conflict option skip/rename/overwrite                   | Bulk copy/move can span roots/filesystems, overwrite or leave partial data. UI task states/conflicts imply workflow, not atomic completion/retry/rollback. Cancel is not restoration                                                                        | **DEFER**; exact source/destination binding, duplicates/conflicts, cross-filesystem large/partial moves, metadata/links and ambiguity/recovery UAT          |
| DELETE `/file`, `/folder`                                                                                                     | Removal may be permanent; body target/count/recursive scope not established. No assumption that these route through Trash; wildcard/recursive targets could destroy user/app state                                                                          | **DEFER**; separate permanent-destructive scope decision, exact targets and explicit approval, disposable restoration/recovery evidence                     |
| DELETE `/file/trash`: JSON items                                                                                              | Move-to-Trash route lead, preferable only if supported for the target root/mount. Retention, metadata, excluded/offline mounts and bypass/permanent behavior unknown                                                                                        | **DEFER**; verified root-specific Trash semantics, safe deletion/retention/restore and interrupted/ambiguous outcome UAT                                    |
| POST `/trash`: JSON items; DELETE `/trash`; POST `/trash/empty`                                                               | Restore raw_path expectation and per-item conflicts/partial success observed in UI. Restore collision resolution/targets unverified; delete/empty can be irreversible and multi-root                                                                        | **DEFER**; explicit manager destructive scope, retention/metadata, collision/partial restore, empty/permanent-delete/recovery UAT                           |
| POST `/file/compression`, generic task decompress leads                                                                       | Archive extraction may overwrite, exhaust disk or create traversal/symlink/zip-bomb effects; no safe archive/target/limit contract                                                                                                                          | **DEFER**; separate archive policy and target/expansion/link/conflict safeguards before any authorized positive test                                        |
| POST `/folder/encrypt`, `/folder/lock`, `/folder/unlock`                                                                      | Keys/confidentiality/lockout/availability; body and cooldown are not safe retry/recovery proof. Existing locked app/user data must not be bypassed                                                                                                          | **DEFER** beyond ordinary writes; key lifecycle, exact action approval and separately authorized recoverable fixtures                                       |
| Share/Samba/torrent/cloud/connect/pin/history/search-service/migration/storage controls, predelete/path-use checks            | Wider network/remote exposure, credentials, service/storage/app effects. Path-used/predelete names are not guarantees of read-only dry run or safe repair; history/pin changes are mutations too                                                            | **DEFER** outside a future narrowly scoped basic-write grant; exact endpoint-family scope/effects and authority before any UAT                              |
| Arbitrary host/container/system targets, credential passthrough, caller-target proxy or shell/socket fallback                 | Crosses required supported-root/sensitivity and privileged-control boundaries                                                                                                                                                                               | **NO-GO**; not a workaround for missing guarantees                                                                                                          |

Root model would need an explicitly accepted user-storage scope PLUS supported backend containment/
no-follow/authorization guarantees before per-path reads could proceed. Merely approving a prefix
or another local path normalizer would not resolve the technical gap. This is a genuine future
product/security issue, not a request to approve routine DEFER decisions. Publication and any write
phase require separate authorization; no backend account/permission/share was created or changed.

Final traffic aggregation from five distinct reports: **97 GETs/five authentication POSTs/zero active
diagnostics/zero non-auth mutations**. Latest completed app protection matches initial/prior and both
interrupted passes. Private captures/source hashes/journals/rejected child claims remain durable under
`evidence/phase10`; this section retains important successful/ambiguous/rejected/write findings in
tracked research. No prototype/container/live content UAT exists because no read implementation qualified.

## Phase 9 — completed network research-only outcome (2026-10-12)

**Final manager disposition: COMPLETE / RESEARCH-ONLY / NO PUBLIC TOOLS DELIVERED.**
Reported configuration/state endpoints were verified, but the completed investigation did not
establish a sufficiently valuable public network troubleshooting surface. The local prototypes
`list_network_interfaces`, `get_network_config` and `get_remote_access_status` are explicitly
rejected for publication, not development/current/public capabilities. Public inventory remains
21 tools and current published release v0.4.0. Prototype technical validation does not override
the product decision; DEFER findings do not automatically reopen this completed phase.

### Source authority and version applicability

- Official [developer guide](https://www.zimaspace.com/docs/developer/openapi-developer-guide)
  and [API Explorer](https://www.zimaspace.com/docs/developer/openapi-live-preview) were reviewed;
  Explorer was updated 2026-09-22 and marks the v1 Docker Container API deprecated. Its referenced
  `IceWhaleTech/IceWhale-OpenAPI` repository returned GitHub 404. Neither page established the
  missing field-level/effective-network semantics.
- Guarded research on ZimaOS v1.7.1 captured its same-origin public generated SDK/UI assets:
  `/assets/vendor-api-system-DTFfJb9G.js`, `/assets/vendor-api-apps-D8CV56Gp.js`,
  `/assets/SettingsDialog-Cpgt0zUg.js`, `/assets/Home-CHLd0zKi.js` and initialization assets.
  Operation-specific base modules AND actual constructors bind NetworkMethods/ZeroTierMethods
  to `/v2/zimaos`, ContainerMethods to `/v1/container`, not `/v2/app_management`.
  Wrapper/UI evidence is version-applicable route/presentation evidence, not backend revision
  equivalence, completeness, rollback, universal side-effect absence or license to copy implementation.
  System asset SHA-256: `815912d9f00f1df6d18b3965302705d3c253462966ff0bc13b5f0da9960743da`;
  initialization asset SHA-256: `f37aef2beebb77c4f79876e29cb0c2d0b67c571818c2544ff89f4b41f0f64f83`.
- The community `DeniskaAbr/IceWhale-OpenAPI` fork is not current first-party authority. Legacy
  Apache-2.0 CasaOS sources/SDKs are supplementary leads, never proof of current ZimaOS equivalence.
  No forbidden historical MCP source was inspected or copied; no frontend implementation was ported.
  Missing vendor URLs and bounded package/search failures do not prove product-wide API absence.

### Verified reported interface and settings behavior

GET `/v2/zimaos/network/interfaces` returned HTTP 200, a bare five-entry array with three named
entries and two empty-name display/port slots. Ethernet, Thunderbolt bridge and virtual-remote
categories were represented. Fresh observations matched earlier captures; this does not prove
lifetime identity stability or exhaustive kernel interface/address inventory. Native keys include
`name`, `index`, `order`, `model`, optional `ip`, `mac`, `method`, `connect_type`, `product`, `vendor`,
`theoretical_speed` and `negotiated_speed`. Actual speed keys are NOT `speed`/`link_speed`.
Presence varies; missing/null/empty/zero must not be conflated or translated into healthy/down defaults.

Current Settings UI uses `index` as a display/slot key and `order` for presentation, not proven
OS identity or route priority. It retains unnamed slots. Speed formatting uses `bits:true` and
bit-rate icon buckets, corroborating reported bits/second, not actual throughput/link state.
Its single `ip` string is not a full address inventory; the green-dot heuristic is not a verified
health contract. `connect_type` is not established as a closed enum.

GET `/v2/zimaos/network/settings?interface_name=...` was called only for nonempty names from the
fresh inventory. Two returned HTTP 200 `{data:{interface_name,ipv4,ipv6},message}`; one returned
HTTP 500, and a separately counted repeated read returned 500 with `{message:"Internal Server Error"}`.
**Backend cause remains unknown.** Repeated generic failure is neither empty configuration nor
proof of universal unsupported-target behavior. No invalid-target or settings-mutation probe occurred.

The failing target has `connect_type="Virtual Network (Remote)"`; current UI excludes that category
from configuration actions/choices. This corroborates a narrow UI eligibility boundary, not the
cause of the server 500, a ban on every virtual type or the support status of all future categories.
Index 13 UI allows Manual-only IPv4 editing and IPv4-only submission; this is not an IPv6 read ban.

Successful groups contain string `method`, `ip`, `subnet_mask`, `gateway_address` and DNS arrays.
Observed methods were Manual/DHCP; current wrapper/UI enums also include Close. IPv4 masks were
dotted strings; IPv6 masks were nonnumeric strings, with UI format unconstrained. Do not manufacture
prefix lengths. Empty configured gateway/address/DNS values do not establish effective routing,
active resolver or reachability. UI defaults can conflate absent/empty; they are not strict backend
schema proof. Independent inventory/settings reads are sequential, not an atomic snapshot.
No DHCP/static transition or missing-gateway/DNS failure was manufactured.

### Connection status and ZeroTier

GET `/v2/zimaos/network/connection-status` returned bare `{ip:string,status:"LAN"}`. The IP did
not match any reported interface address. Settings presents category/IP in the device header;
current category enums are LAN/Thunderbolt/Remote/Unknown. The address/category reference may
describe API/UI connection rather than host state and remains unresolved. **DEFER** host-network
status/reachability interpretation. The fork's `/connect/status` differs and was not substituted.
No forwarded-header or alternative-target experiment was performed.

GET `/v2/zimaos/zt/info` returned bare `{id:string,ip:string,name:string,status:"online"}`.
Current UI consumes id and compares status to online for remote-access service state. This is
narrow ZeroTier-reported state, not peer reachability, membership completeness, Internet health
or guaranteed remote management. Unknown status must not default to online. The corresponding
status/reset write is a future control lead, not tested or implemented product authority.

### Existing app/container and deprecated API evidence

Existing supported `/v2/app_management/compose/{id}/containers` responses expose service-keyed
`Networks` name arrays and `Publishers`. Existing public container normalization exposes published
ports, not a newly delivered attachment-name projection. Guarded Compose inspection may show
declared networks/network_mode/DNS/ports where present under its existing secrecy/approval contract.
These observations establish neither exhaustive replicas nor per-container effective IP/gateway/DNS,
host-wide TCP/UDP listener ownership, firewall state, reachability or host-good/app-bad diagnosis.
No existing product contract is expanded by this research.

GET `/v1/container/networks` returned HTTP 200 `{success,message,data:[{driver,id,name},...]}`
with three entries; the official Explorer marks that API family deprecated. Home's custom-app editor
uses it for settings choices and converts Compose networks/network_mode, sometimes defaulting to
bridge or selecting the first network. Editor defaults are not runtime topology/completeness evidence.
**DEFER** new topology or attachment projections based on deprecated inventory or unexplained fields.

First-party Apache-2.0
[CasaOS-AppManagement source at debfa317f0f996b91b43210e8d57799461388704](https://github.com/IceWhaleTech/CasaOS-AppManagement/blob/debfa317f0f996b91b43210e8d57799461388704/route/v2/compose_app.go)
contains a historical one-container-per-service workaround; a possible internal full list does not
make service-keyed responses replica-exhaustive. Its app health invokes `composeApp.HealthCheck()`;
without implementation/current-equivalence proof this is not a verified DNS/TCP/HTTP probe or root cause.
[Docker Compose v2.14.2 ContainerSummary](https://github.com/docker/compose/blob/v2.14.2/pkg/api/api.go)
contains Publishers but NOT Networks, correcting the earlier claimed type correspondence. The
[official Compose service reference](https://docs.docker.com/reference/compose-file/services/)
supports declared-configuration semantics, not deployed effective state. No source implementation is copied.

### Diagnostic gaps and final capability dispositions

No exact current supported useful contract was established for effective route/gateway selection,
active resolver/DNS, complete addresses/prefixes/admin/link/MTU state, Wi-Fi association/scan/leases,
gateway/DNS/Internet reachability, active bounded diagnostics, rich app connectivity or firewall/
iptables/nft policy/errors. Examined current SDK/UI absence is scoped evidence, not proof that the
product has no such APIs. `/v2/mod_management` module cards and DLNA feature state do not establish
network daemon/policy health. Legacy health/services, health/ports or service-status leads are not
current supported route proof. No binary archive, shell, host files, socket, namespace, packet capture,
scan or guessed probe was substituted for missing evidence. GET alone does not prove passivity.

| Capability / lead                                                                                   | Final disposition                                                                    |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Reported inventory/settings and ZeroTier state                                                      | Verified narrow observations; **NO PUBLIC DELIVERY** by final product decision       |
| Connection status, effective host network, routes/resolver, Wi-Fi, firewall/policy                  | **DEFER** pending authoritative useful semantics                                     |
| Rich app topology, host-good/app-bad differentiation, listener ownership                            | **DEFER**; configuration/attachment names/ports are not health or complete ownership |
| Supported fixed active diagnostics or repair                                                        | **DEFER**; no bounded effects/targets/completion contract established                |
| Arbitrary URL/target probes, proxy/passthrough, scanning, shell/SSH/socket/files/namespace fallback | **NO-GO** for the bounded product                                                    |

### Future control leads — none called or delivered

Current generated wrapper/UI leads use existing bearer authentication. No idempotency, at-most-once
server guarantee, rollback API or safe ambiguous replay is established. HTTP/UI success is not
completion. Any future control needs separately authorized scope, independent default-off authority,
stable target binding, explicit action/exact-content approval, authorized positive UAT and recovery
evidence. Host/remote-access changes require independent out-of-band recovery; no automatic replay
after an ambiguous result. No network permission is introduced by this closure.

| Exact lead and evidence                                                          | Value / target                                                                                                                                                          | Blast radius, uncertainty and disposition                                                                                                                                                                                                    |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PUT `/v2/zimaos/network/settings`; current NetworkMethods + Settings UI          | JSON `{interface_name,ipv4:{method,ip,subnet_mask,gateway_address,dns},ipv6?:{method,ip,subnet_mask,gateway_address,dns}}`; DHCP/Manual/Close; UI may submit IPv4 alone | Host/API/app connectivity loss, family disablement or lockout; eligibility, acknowledgment, persistence, retry/rollback unverified. **DEFER**; future separate network authority, exact content/target approval and independent recovery/UAT |
| PUT `/v2/zimaos/network/interfaces/order`; wrapper + Customize ports UI          | Array `{name,order}`, names from current entries; presentation ordering, not proven routing priority                                                                    | Side effects/persistence/reversal unknown; low repair value. **DEFER** until display-only scope is settled, then separately consider authority/approval/UAT                                                                                  |
| PUT `/v2/zimaos/zt/status`; ZeroTierMethods + UI                                 | JSON `{status:"online"}`; online/offline/reset                                                                                                                          | Remote connectivity/membership/identity impact; reset changes displayed id but destructive scope/rejoin/recovery unknown. **DEFER**; independent authority/action approval/recovery/UAT; no guaranteed reversal or replay                    |
| App reconnect/reattach/recreate, resolver refresh, service/firewall/route repair | No exact supported current operation established                                                                                                                        | **DEFER**, no guessed route or restart-as-repair substitute                                                                                                                                                                                  |
| Legacy `ANY /v1/zt/*url`, GET `/v1/sys/proxy?url=...`                            | Arbitrary operation/HTTP target; current ZimaOS applicability unverified                                                                                                | **NO-GO** for this bounded product. SSH enablement, host state/service exit and server-port rewriting are not authorized network-repair candidates                                                                                           |

Corrected legacy interpretation:
[CasaOS route](https://github.com/IceWhaleTech/CasaOS/blob/0d3b2f444ec0193193cf03eef6d43c6e35b0183e/route/v1.go)
maps POST `/v1/sys/stop` to
[PostKillCasaOS](https://github.com/IceWhaleTech/CasaOS/blob/0d3b2f444ec0193193cf03eef6d43c6e35b0183e/route/v1/system.go),
which calls `os.Exit(0)`; this is core-service exit, NOT proven OS shutdown or a network recovery API.

### Preserved execution evidence and privacy

| Historical batch                                       | GETs | Authentication POSTs | Active diagnostics | Non-authentication mutations |
| ------------------------------------------------------ | ---: | -------------------: | -----------------: | ---------------------------: |
| Initial Phase 9A, including failed probe/public assets |   36 |                    3 |                  0 |                            0 |
| Fresh Stage 1 inventory/settings and preservation      |   23 |                    1 |                  0 |                            0 |
| Stage 2 connection/ZeroTier and preservation           |   20 |                    1 |                  0 |                            0 |
| Local prototype verification                           |   30 |                    2 |                  0 |                            0 |
| Entire Phase 9                                         |  109 |                    7 |                  0 |                            0 |

Continuation aggregate was 73 GETs/four auth POSTs, zero unexpected traffic/active diagnostics/
non-auth mutations. The initial probe stopped on unnamed slots; a separately reported corrected
selector pass completed without silently dropping slots from inventory. A later probe compile
failure caused no request; successful reports remain separate. Four protected apps/retained fixtures
were compared unchanged before/after: Compose hashes and container identities/state/attachments/
publishers. Temporary local verification container/env/relay were removed; stable deployment untouched.
No fresh VM action or prototype UAT is repeated for this docs-only closure.

Durable private `evidence/phase9a` and `evidence/phase9-continuation` retain captures, request reports,
source findings, protection hashes and rejected prototype/review provenance outside prunable cache.
The local runtime/acceptance commits are historical provenance, not approved delivery. Private topology,
fixture/app identifiers, credentials and raw secret-bearing Compose are not carried into canonical docs.
This summary supersedes interim implementation/acceptance recommendations while retaining corrected
technical findings. Phase 9 COMPLETE; future evidence needs new scoped authorization. Phase 5 ON HOLD,
Phases 6/7/8 COMPLETE, Phase 10 NOT STARTED. No version/release/network mutation is authorized.

Authoritative research for the ZimaOS MCP Server. Every API operation used by the
implementation is recorded here with its authoritative source and implementation
implication, per `AGENTS.md`. Copied source text is kept minimal; concise technical
summaries are preferred.

## Sources (priority order)

1. **ZimaSpace OpenAPI developer guide** — official documentation.
   - https://www.zimaspace.com/docs/zimaos/openapi-developer-guide
   - https://www.zimaspace.com/docs/developer/openapi-developer-guide
2. **IceWhale-OpenAPI community specifications** — historical supplementary YAML sources,
   not independently verified official mirrors. On 2026-10-09 the GitHub API reported
   `DeniskaAbr/IceWhale-OpenAPI` as a fork of `SociOS-Linux/IceWhale-OpenAPI`, not an
   IceWhaleTech repository; `IceWhaleTech/IceWhale-OpenAPI` returned 404. App-management
   operations are independently corroborated by the official source/package below:
   - https://raw.githubusercontent.com/DeniskaAbr/IceWhale-OpenAPI/main/zimaos-app-management/app_management/openapi.yaml
   - https://raw.githubusercontent.com/DeniskaAbr/IceWhale-OpenAPI/main/zimaos-user-service/users/openapi_v1.yaml
   - https://raw.githubusercontent.com/DeniskaAbr/IceWhale-OpenAPI/main/zimaos/zimaos/openapi.yaml
3. **Official `@icewhale/*` npm SDKs** (Apache-2.0) — generated from the same specs; used as a
   second verifiable source for endpoint paths and request/response types:
   - `@icewhale/casaos-appmanagement-openapi`
   - `@icewhale/casaos-openapi`
4. **Live integration VM** (authorized, disposable) — ZimaOS v1.7.1, x86_64. Used to confirm
   real response envelopes and field names that the specs leave ambiguous.

> Note: the official `@icewhale/casaos-openapi` SDK declares a base path of `/v2/casaos`, but
> the live ZimaOS v1.7.1 VM serves the core service at **`/v2/zimaos`**. The live value is used.

## API base paths (confirmed)

| Service             | Base path (`servers.url`) | Notes                        |
| ------------------- | ------------------------- | ---------------------------- |
| User service (auth) | `/v1/users`               | login only for this project  |
| App management      | `/v2/app_management`      | compose app lifecycle + logs |
| ZimaOS core         | `/v2/zimaos`              | device/system info           |

All endpoints are plain HTTP on the integration VM. No `curl -k`/`--insecure`.

## Authentication

- **Endpoint:** `POST /v1/users/login` (user service).
- **Request body:** JSON `{ "username": string, "password": string }`.
- **Response envelope:** HTTP 200 with a ZimaOS wrapper object:
  - top-level keys: `success`, `message`, `data`
  - `data.token` is an **object** (not a string): `{ access_token, refresh_token }`.
- **Authorization for subsequent calls:** `Authorization: Bearer <access_token>`.
- The token is kept only in process memory or a permission-restricted temp file and used
  silently; it is never logged, printed, or written to tracked files.

**Implementation implication:** the auth/session client must parse `data.token.access_token`
from an object (not assume a string token), and send `Bearer <token>` on every downstream call.

## App management (`/v2/app_management`)

All responses use the ZimaOS envelope `{ success, message, data }` unless noted. The `data`
field carries the payload described below.

### List installed compose apps — `GET /compose`

- **Response 200** → `ComposeAppListOK`: envelope with `data` = object keyed by app id, each
  value a `ComposeAppWithStoreInfo`. (Live v1.7.1 confirmed: top-level `{ data }`, where
  `data` is an object map; empty when no apps installed.)
- **Implementation implication:** parse `data` as a record/map of app-id → app, not an array.

### App detail — `GET /compose/{id}`

- **Response 200** → `ComposeAppOK`: envelope with `data` = single `ComposeAppWithStoreInfo`.
- Accepts `Accept: application/json` or `application/yaml` (yaml returns interpolated compose).

### Install a compose app — `POST /compose`

- **Request:** body is the Docker Compose YAML content; `Content-Type: application/yaml`.
  Query params: `dry_run=true` (validate only), `check_port_conflict`, `uncontrolled`.
- **Response 200** → `ComposeAppInstallOK`: envelope (`BaseResponse`).
- **Implementation implication:** install is a control operation; must be gated by the
  permission layer and disabled by default.

### Start / restart / stop — `PUT /compose/{id}/status`

- **Request body:** a raw JSON **string** enum, not an object: `"start"`, `"restart"`, or
  `"stop"` (per `requestBodies/RequestComposeAppStatus`). Content-Type `application/json`.
- **Response 200** → `RequestComposeAppStatusOK`: envelope (`BaseResponse`).
- **Implementation implication:** the status body is a JSON string literal; serialize as
  `JSON.stringify("start")` etc. This is a control operation (gated, off by default).

### Containers — `GET /compose/{id}/containers`

- **Response 200** → `ComposeAppContainersOK`: envelope; live v1.7.1 returns only `{ data }`
  (no `success`/`message`). `data` is an object with keys `main` and `containers`;
  `containers` is a map keyed by service name, each value being the container record
  (`ID`, `Name`, `Image`, `Service`, `State`, `Status`, `Health`, `Publishers`, ...).
  It is **not** a flat array.
- **Implementation implication:** normalize from the service-keyed map; envelope handling must
  tolerate responses that omit `success`/`message`.

### Logs — `GET /compose/{id}/logs?lines=N`

- **Query param:** `lines` (number) bounds the log size.
- **Response 200** → `ComposeAppLogsOK`: envelope with `data` = string (the logs).
- **Implementation implication:** always pass a bounded `lines`; cap output length in the MCP
  tool to avoid unbounded payloads.

### Health check — `GET /compose/{id}/healthcheck`

- **Live v1.7.1 behavior:** HTTP status is the usable health signal, not an envelope containing
  health-status data. A healthy app returns HTTP 200 whose body may be empty or a minimal
  `{ message }` object (59 bytes in the live probe) with no structured health fields.
- **Implementation implication:** treat a resolved 2xx as "healthy" (optionally surfacing the
  `message` string); map 404 → unknown and 5xx → unhealthy; never require an envelope with
  health-status data.

## ZimaOS core (`/v2/zimaos`)

### Device info — `GET /device/info`

- **Response 200:** a **bare payload** (no `{success,message,data}` wrapper) of type
  `DeviceInfo`. Live v1.7.1 top-level keys:
  - `arch`, `can_control_powerled`, `cpu` (`{cores, frequency, model, threads}`),
    `device_code`, `device_image_path`, `device_model`, `device_name`, `gpu` (array),
    `hash`, `is_licensed`, `memory` (`{frequency, slots_used, total_byte, type}`),
    `os_version`.
- The spec's minimal `DeviceInfo` schema lists only `device_name`, `device_model`,
  `os_version`, `hash`; the live VM returns a richer set. Model the fields actually returned.

**Implementation implication:** core-service endpoints return data at top level (not wrapped),
unlike app-management and user-service which use the envelope. The system client must not
unwrap a `data` key for `/v2/zimaos/*`.

## Response-envelope rules (confirmed live)

| Endpoint                                          | Envelope                                                                                                               |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `POST /v1/users/login`                            | wrapped `{success,message,data}`; `data.token={access_token,refresh_token}`                                            |
| `GET /v2/app_management/compose`                  | wrapped; `data` = object map of app-id → `ComposeAppWithStoreInfo`                                                     |
| `PUT /v2/app_management/compose/{id}/status`      | wrapped (`BaseResponse`)                                                                                               |
| `GET /v2/app_management/compose/{id}/logs`        | wrapped; `data` = string                                                                                               |
| `GET /v2/app_management/compose/{id}/containers`  | live v1.7.1: `{ data }` only (no `success`/`message`); `data={main, containers}` with `containers` a service-keyed map |
| `GET /v2/app_management/compose/{id}/healthcheck` | HTTP status is the signal; 200 body may be empty or minimal `{ message }` (no health-status data)                      |
| `GET /v2/zimaos/device/info`                      | **bare** payload (no wrapper)                                                                                          |

## Container-to-host networking (Custom App deployment)

- **Verified:** A container cannot reach the host's ZimaOS API via `localhost`
  (that is the container itself). The official ZimaSpace developer docs for
  Docker app publishing recommend mapping `host.docker.internal` to the Docker
  host gateway so a Custom App container can call the host API.
- **Authoritative source:** https://www.zimaspace.com/docs/developer/docker-app-publishing
  (ZimaOS developer documentation, "Docker app publishing").
- **Implementation implication:** `deploy/zimaos/docker-compose.yml` uses
  `extra_hosts: ["host.docker.internal:host-gateway"]` and sets
  `ZIMAOS_URL=http://host.docker.internal`. This is the least-privileged option
  — no host networking mode, no Docker socket, no privileged container. The
  disposable integration VM serves its API on port **80**, so the default URL
  omits an explicit port; installs on a non-default port must set it in Compose.

## Compatibility note

- Verified against ZimaOS **v1.7.1** on the authorized disposable integration VM (x86_64).
- The app-management and user-service services use the `{success,message,data}` envelope;
  the core service (`/v2/zimaos`) returns bare payloads. Clients are written to each rule.

## Phase 2 research checkpoint — 2026-09-27

This is research, not implemented behavior. The Astra recovery pass started with clean
`main` and remote main at `a0d7f3a6154fb18e56d4417e36bfe62f513cedf2`
(rewritten equivalent after the approved pre-public history sanitization).
No live ZimaOS requests or mutations were made in this pass. Evidence classes below
separate official documentation, local synthetic experiments, and manager-provided live facts.

### B. Parser: official facts and recovered scratch evidence

Sources verified on 2026-09-27:

- YAML v2 API/options: https://eemeli.org/yaml/
- Exact release license: https://github.com/eemeli/yaml/blob/v2.9.1/LICENSE
- Compose fragments/merge semantics:
  https://github.com/compose-spec/compose-spec/blob/main/10-fragments.md
- Service fields and both mount syntaxes:
  https://github.com/compose-spec/compose-spec/blob/main/05-services.md
- Named-volume drivers/options/external volumes:
  https://github.com/compose-spec/compose-spec/blob/main/07-volumes.md

The existing scratch `p2/parse-test/package.json` and lockfile contain `js-yaml`
5.4.2 (MIT) and `yaml` 2.9.1 (ISC). These are scratch dependencies, not product dependencies.
The original `test-parse.js` was rerun unchanged: **12 passed, 14 failed** (exit 1).
It tests default parsing, short/long volumes, malformed YAML, scalar root, duplicate
keys, and a standard `!!str` tag. It does **not** test a custom executable tag,
Compose schema validation, alias exhaustion, cycles, or prototype pollution.
Its risk fields are on service `db`, but the assertions inspect `web`; both default
parsers leave its merge fields unapplied. Duplicate-key exceptions only print a message
and do not increment the assertion count. Do not cite this script as a passing safety suite.

**Selected parser: `yaml@2.9.1`, ISC**, compatible with original Apache-2.0 source
while retaining the dependency copyright/permission notice. Official docs describe
data parsing into an inspectable Document AST/native values, not Compose execution;
no custom resolvers, revivers, file access, or command execution are needed. YAML
parsing alone does not validate Compose or reproduce ZimaOS interpolation.

Use `parseDocument` with explicit YAML 1.2/core schema, `merge: true`, `strict: true`,
`uniqueKeys: true`, `resolveKnownTags: false`, and `prettyErrors: false`. Inspect
`errors` **and** `warnings` before conversion. Do not log source-containing parser
diagnostics. Do not supply custom tags. Restrict explicit tags to supported core
types/merge and reject unsupported directives or YAML-version changes. Unknown tags
can warn and fall back rather than throw, so merely catching exceptions is unsafe.

The additional synthetic scratch-only `astra-parser-check.cjs` ran **14/14 passing**:

- Explicit merge support exposes inherited privileged/namespace fields; local keys
  override merged keys, and earlier maps win in a merge sequence.
- Ordinary duplicate keys produce `DUPLICATE_KEY`, but repeated `<<` keys are accepted
  even with `uniqueKeys: true`: reject repeated merge keys separately in the AST.
- Unknown tags and disabled known non-core tags produce warnings.
- Core schema keeps `yes` and quoted `"true"` as strings, parses `true` as boolean,
  `012` as decimal 12, and a plain date as a string. Require correct field types;
  do not treat strings such as `"false"`, `on`, or `${FLAG}` as proven safe booleans.
- `doc.toJS({ mapAsMap: true, maxAliasCount: 100 })` preserves maps as Maps,
  including `__proto__`/`constructor` data; the probe did not modify Object.prototype.
  Avoid copying untrusted entries into normal prototype-bearing objects or deep-merge
  utilities. Validate string keys rather than silently coercing complex keys.
- A zero alias budget rejects alias conversion. The documented default budget is
  100; never disable it with -1. Cyclic aliases can still form cyclic JS graphs:
  cycle-aware traversal and explicit rejection are required independently of the budget.
- Multiple documents are rejected by `parseDocument`; syntactically valid
  `services: { web: 123 }` remains parseable and needs structural validation.
- Both short strings and long mapping forms of volumes remain inspectable data.

Resource limits must also bound input bytes, AST depth/node count, traversal work,
and conversion; an alias budget is not a CPU/memory/time guarantee for parsing.
Concrete budgets and adversarial regression tests remain implementation work.
Reject malformed/ambiguous/unsupported input, rather than approving unknown semantics.

### B. Safety analysis design (not an implemented detector)

Parse the original submitted string once per analysis attempt, inspect AST plus bounded
resolved Maps, and retain the exact original UTF-8 string for ZimaOS validation and
installation. Fingerprint those exact bytes, not parsed JSON or reserialized YAML.
Do not normalize whitespace, line endings, comments, tags, or merge structure in the
submitted document. Reject ill-formed Unicode rather than allowing lossy encoding.
New content, including formatting changes, must invalidate prior approval.

Required detection inventory, based on the Compose specification (support by ZimaOS
for every newer field is **not** established):

- `privileged`, including privileged lifecycle hooks; `use_api_socket`.
- Short/long socket mounts (Docker, containerd, CRI-O, Podman), including parent
  directory mounts such as `/run` or `/var/run`; read-only socket mounts are still risky.
- Host `pid`, `ipc`, `network_mode`, `uts`, and `cgroup`; namespace sharing with other
  services/containers must not hide inherited host access.
- `devices` (including CDI selectors) and `device_cgroup_rules`: whole disks,
  `/dev/mem`, `/dev/kmsg`, broad wildcards, and unclassified passthrough need disclosure
  or rejection, not an assumption that every `/dev` device is benign.
- Sensitive binds such as `/`, `/etc`, `/proc`, `/sys`, `/dev`, runtime state,
  Docker storage, root/home credentials, and their ancestors; inspect source paths,
  long-form bind options/propagation, and both read-only and writable exposure.
- `cap_add` (notably ALL/SYS_ADMIN/SYS_PTRACE), security-option relaxation, host
  namespace/cgroup settings, and privileged hooks are other host-control signals.
- Named volumes are not intrinsically safe: inspect `driver_opts` (including bind
  indirection), custom drivers, externally managed volumes, and `volumes_from`.

**Conservative proposal:** reject unresolved interpolation in safety-relevant values,
external `include`/`extends`, uninspectable file references, builds requiring external
context, and unknown host-affecting constructs until their semantics can be inspected.
Inspect all services, including profile-disabled ones, plus referenced extension/anchor
content; retain field/service paths in disclosures. Ordinary ports, ordinary networks,
and plain app-scoped named volumes need not be classified as elevated solely for existing.
Do not read host files or execute Docker Compose to resolve uncertainty.

Limits: local YAML parsing cannot establish symlink targets, remote host paths, mutable
external volumes, image behavior, or the exact ZimaOS Compose engine/schema version.
Safety analysis is a conservative guardrail, not proof that arbitrary Compose is safe.
The allow/reject boundary and numeric resource budgets need manager review and tests.

### C. Current official MCP v2 facts

Verified 2026-09-27 against the official TypeScript SDK repository at
`7f7a94c22017e121a960e071bb50ec75e34450bd`, official spec repository at
`ab3a39c13bd23be691c2760e1c6c5c15a64582e1`, npm registry metadata, and the
published server 2.1.0 declaration bundle (research download, not installed in product).
Sources:

- Stable status: https://github.com/modelcontextprotocol/typescript-sdk/blob/main/README.md
- Releases: https://github.com/modelcontextprotocol/typescript-sdk/releases
- Package metadata: https://registry.npmjs.org/@modelcontextprotocol/server
  (also `/@modelcontextprotocol/client`, `/@modelcontextprotocol/node`,
  `/@modelcontextprotocol/core`, `/@modelcontextprotocol/server-legacy`, and `/@modelcontextprotocol/sdk`).
- Upgrade: https://ts.sdk.modelcontextprotocol.io/v2/migration/upgrade-to-v2
- Protocol migration: https://ts.sdk.modelcontextprotocol.io/v2/migration/support-2026-07-28
- Versions: https://ts.sdk.modelcontextprotocol.io/v2/protocol-versions
- HTTP: https://ts.sdk.modelcontextprotocol.io/v2/serving/http
- Legacy: https://ts.sdk.modelcontextprotocol.io/v2/serving/legacy-clients
- State/session distinction: https://ts.sdk.modelcontextprotocol.io/v2/serving/sessions-state-scaling
- Input required: https://ts.sdk.modelcontextprotocol.io/v2/servers/input-required
- Codec source:
  https://github.com/modelcontextprotocol/typescript-sdk/blob/7f7a94c22017e121a960e071bb50ec75e34450bd/packages/server/src/server/requestStateCodec.ts
- Spec: https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/mrtr
- HTTP spec: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http
- Elicitation spec: https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation

#### Releases, packages, and runtime

The official README explicitly identifies **v2 as the stable release line**, released
alongside MCP **2026-07-28**. v1 receives fixes/security updates for at least six months
after v2 release. Registry `latest` is **2.1.0** for `@modelcontextprotocol/server`,
`@modelcontextprotocol/client`, `@modelcontextprotocol/node`, `@modelcontextprotocol/core`,
and `@modelcontextprotocol/server-legacy`. The old monolithic `@modelcontextprotocol/sdk`
remains **1.30.1**: changing only its version range is not a v2 migration.

Use server + node for the existing `node:http` runtime, client for test clients.
`@modelcontextprotocol/core` holds public Zod wire-schema constants only if needed;
types/error classes are re-exported by server/client. Do not import `core-internal`.
Optional Express/Fastify/Hono adapters exist but are unnecessary here.
v2 requires **Node >=20**, is ESM-first with a CommonJS build, and supports Standard
Schema (including existing Zod 4). Retain the project's Node >=22/LTS direction;
use `z.object(...)`, not the existing raw schema shapes. The state codec uses Web Crypto.
Registry packages declare MIT; repository LICENSE records a transition: new code
Apache-2.0, un-relicensed existing code MIT, non-spec docs CC-BY-4.0. Retain notices;
these code licenses are compatible with this Apache-2.0 project. No upstream docs/code
are being vendored into runtime by this checkpoint.

#### Handler, transport, and protocol behavior

- `McpServer` and `createMcpHandler(factory)` come from `@modelcontextprotocol/server`.
  The factory creates a fresh server per HTTP request, receiving `era`, `authInfo`,
  and `requestInfo`. The handler exposes `fetch`, `close`, `notify`, `bus`.
- `toNodeHandler(handler)` comes from `@modelcontextprotocol/node` and adapts to
  `IncomingMessage`/`ServerResponse`. It replaces this repo's manual fresh v1
  `StreamableHTTPServerTransport` + `connect` + response-cleanup wiring.
- Modern 2026-07-28 has `server/discover`, per-request `_meta` protocol/capability
  envelopes, no `initialize` handshake or `Mcp-Session-Id`, and no standalone GET
  notification stream. It uses in-band MRTR instead of server-initiated requests.
  Stateless transport does not prohibit application-side replay protection.
- Legacy era spans 2024-10-07 through 2025-11-25. `createMcpHandler` defaults to
  `legacy: 'stateless'`; `legacy: 'reject'` refuses legacy requests. Legacy GET/DELETE
  session operations return 405. Sessionful legacy deployment needs separate routing
  and transport/session storage; not a free feature of the new handler.
- v2 clients still default to **legacy** negotiation. `versionNegotiation: { mode: 'auto' }`
  probes modern then falls back; `{ mode: { pin: '2026-07-28' } }` requires modern.
  Merely upgrading a client package does not activate the new protocol.
- Old HTTP+SSE is not the modern server transport. Frozen deprecated server SSE exists
  in `@modelcontextprotocol/server-legacy/sse`; no need to add it to this project.
- `InMemoryTransport` tests exercise legacy instances. Modern tests should drive
  `createMcpHandler.fetch` through a `StreamableHTTPClientTransport` custom fetch,
  plus real Node HTTP tests for auth, body limits, and header behavior.

The handler does **not** authenticate bearer tokens or validate Host/Origin for the
application. Preserve auth before every `/mcp` request, including discovery/retries;
pass only verified identity via `authInfo` (`ctx.http.authInfo` in handlers). Preserve
the bounded body reader, `/health`, shutdown, normalized errors, and secret-free logging.
Add explicit deployment-appropriate Host/Origin checks: localhost-only helpers are not
an automatic LAN policy. Modern requests require `MCP-Protocol-Version`, `Mcp-Method`,
and applicable `Mcp-Name` headers; proxies/CORS must allow them and body/header checks
must remain SDK-owned. Do not project Compose or credentials into `Mcp-Param-*` headers.
The existing deployment bearer contract is not a claim of full MCP OAuth discovery
compliance, and client-supplied `clientInfo` is not authenticated identity.

#### Native input-required and integrity protection

`inputRequired`, `inputRequired.elicit`, `acceptedContent`, `inputResponse`, and
`createRequestStateCodec` are verified server package APIs (also present in published
2.1.0 declarations). A handler returns `InputRequiredResult`, not a pending push request:
`resultType: 'input_required'`, an `inputRequests` map, and optional `requestState`.
The modern client answers the form and retries with a fresh JSON-RPC id, original
arguments, latest-round `inputResponses`, and the exact opaque state string.
Read replies via `ctx.mcpReq.inputResponses`; validate with
`acceptedContent(responses, key, schema)` (the schema-less overload does not validate).
Use `inputResponse` to distinguish decline/cancel/missing. Form schemas are restricted
flat primitive objects; a required boolean with no affirmative default fits.

Form elicitation requires declared `elicitation.form` support (legacy empty
`elicitation: {}` also denotes form support). Modern capability declarations live in
`_meta.io.modelcontextprotocol/clientCapabilities` on **each request**; SDK checks
embedded requests and refuses missing capability (`-32021`, normally HTTP 400).
Old `ctx.mcpReq.elicitInput` throws on modern connections. The legacy shim can turn
`input_required` into push `elicitation/create` on a suitable live legacy connection;
this is not proof that stateless legacy HTTP can complete approval. Its re-entry may
occur within the originating request, unlike modern independent retries.

`requestState` is attacker-controlled unless protected. Official opt-in API:
`createRequestStateCodec({ key, ttlSeconds, bind })` returns `{ mint, verify }`.
Configure `new McpServer(info, { requestState: { verify: codec.verify } })`;
`ctx.mcpReq.requestState<T>()` then reads the verified decoded payload.
`mint(payload, ctx)` requires context when `bind` is set. Key length is at least
32 bytes; default TTL is 600 seconds; `bind(ctx)` is evaluated at mint and verify
(e.g. authenticated principal plus `ctx.mcpReq.method`). Bad/expired state is rejected
before handler entry with `-32602`. HMAC-SHA256 provides integrity, **not encryption**.
No automatic argument/risk binding or one-time consumption is supplied: the application
must implement them. The MRTR spec explicitly requires server-side enforcement for
at-most-once state consumption; a signature plus expiry only bounds replay.

### C. Concrete risky-install approval proposal — manager review required

This is the implementation design, **not implemented or client-tested behavior**:

1. Keep Phase 1/read and eligible benign tools available to legacy stateless clients.
   Require **modern 2026-07-28 plus form elicitation** for risky installs. Reject risky
   legacy calls without mutation; do not silently use the push shim to weaken the
   first-request boundary. Disable the legacy input-required shim for provisioning.
2. Authenticate, check install permission, bound/parse/analyze the exact Compose string,
   and perform read-only collision checks. No real install on this entry, even if the
   client supplies unsolicited `confirm`/`inputResponses`. Without a valid issued
   pending challenge, supplied answers cannot authorize anything.
3. Return native `inputRequired` with `inputRequired.elicit`: disclose operation,
   exact-content SHA-256 fingerprint, detected categories/field paths/explanations,
   and expiry in the message, with a compact structured risk manifest alongside
   human-readable explanations. The verified `inputRequired` builder accepts only
   `inputRequests` and `requestState`; do not invent a `structuredContent`/`_meta`
   builder option. Final client rendering of the disclosure needs acceptance testing.
   The required approval boolean has no true default. Mint only **awaiting-approval**
   state, never an already-approved claim.
4. Signed payload binds schema/policy version, random challenge id, exact original
   UTF-8 Compose fingerprint, tool `install_app_from_compose`, upstream install intent
   (target host identity and fixed options), intended app name, normalized risk set and
   disclosure digest. Codec expiry: proposed **300 seconds**. Bind codec context to
   authenticated deployment principal and method `tools/call`; compare tool/content/
   options/disclosure fields explicitly on re-entry. Do not use JSON-RPC id as the
   continuation key because retries require a new id. Do not place YAML, secrets, or
   sensitive literal values in the signed-but-readable token or disclosure.
5. Keep a bounded process-wide pending/consumed challenge ledger, independent of fresh
   MCP instances. Generate a separate ephemeral signing key at process startup, never
   from the MCP or ZimaOS credential. Restart loses pending state and rotates the key,
   invalidating outstanding approvals. This proposes single-process deployment, not
   database/shared-state infrastructure; multi-replica approval remains unsupported
   unless atomic shared consumption and key distribution are designed later.
6. On the later modern request, verify state, pending ledger entry, expiry, exact
   content/options, authenticated principal, and unchanged risk/disclosure policy.
   Recheck permission, locally analyze again, and require a schema-valid accepted
   `confirm === true` response under the issued challenge key. Decline/cancel/invalid/
   missing/expired/mismatched state fails closed; changed Compose requires fresh
   disclosure. Never turn validation errors into approval prompts.
7. Under an install lock, recheck collisions and upstream dry-run/port conflict, then
   atomically consume the challenge **before** sending at most one real POST with the
   exact original string. Failed/uncertain POSTs never automatically retry or restore
   approval. Report async acceptance separately from completed installation; reconcile
   with read tools and bounded polling, without guessing a returned app id.

**Human-enforcement limit:** the protocol requires clients to provide a user interface,
but server/SDK mechanics cannot cryptographically prove that a human clicked approval.
A capable agent/client can answer the elicitation automatically; the SDK's modern client
even auto-drives rounds using registered handlers by default. Signing proves server-issued
intent and tamper resistance, not human presence or actual viewing of a disclosure. The
client must guarantee the human UI stop; document and test the chosen client before
Phase 2 acceptance. Missing reliable interaction support must fail closed.

### C. Phase 2D implementation verification (2026-09-30)

Official SDK source/declarations and protocol references above remain the source of
the MCP mechanics. Installed `@modelcontextprotocol/server` v2 exposes
`inputRequired.elicit`, `acceptedContent`, `createRequestStateCodec`,
`ServerOptions.requestState.verify` and `inputRequired.legacyShim: false`.
The SDK requires `elicitation.form` in the modern request's client capabilities;
without it a native input-required response fails with a capability error. The
modern client configured with pinned `2026-07-28` and manual input fulfillment
was exercised through authenticated local HTTP, including signed first-round
state, accepted continuation, replay rejection, and negative continuations.
These are **mocked ZimaOS** round trips, not VM or human-UI verification.

Implementation consequence: a single process-wide ledger prevents replay
across per-request MCP server instances; the ephemeral HMAC key is shared
across those instances for one HTTP server lifecycle. A signed-but-readable
state carries only digests and the intended app name, never source YAML or
credentials. The transport authenticates before invoking the SDK. Legacy risky
requests fail closed; no legacy elicitation shim authorizes them. The client
still controls whether it actually pauses for a human: MCP cannot prove that.

### D. ZimaOS provisioning: official/package facts

The existing scratch `app_management.yaml` was inspected for lifecycle paths and
query definitions, not treated as independently authenticated upstream provenance.
Its relevant operation shapes were cross-checked against the official published
`@icewhale/casaos-appmanagement-openapi@0.4.17-alpha1` (registry latest at research
time, Apache-2.0), whose `dist/api.js` and declarations were downloaded only to scratch:

- https://registry.npmjs.org/@icewhale/casaos-appmanagement-openapi
- https://www.npmjs.com/package/@icewhale/casaos-appmanagement-openapi/v/0.4.17-alpha1
- https://registry.npmjs.org/@icewhale/casaos-appmanagement-openapi/-/casaos-appmanagement-openapi-0.4.17-alpha1.tgz

The documented base remains `/v2/app_management` (see Phase 1 sources above).
Verified package operation shapes:

| Operation             | Method/path            | Request and meaning                                                                                              |
| --------------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `installComposeApp`   | `POST /compose`        | `application/yaml` body, `dry_run`, `check_port_conflict`, `uncontrolled` query options; dry-run validates only  |
| `uninstallComposeApp` | `DELETE /compose/{id}` | encoded stable id and optional `delete_config_folder`; no request body                                           |
| `updateComposeApp`    | `PATCH /compose/{id}`  | encoded stable id, optional `force`; no request body; specifically update to latest App Store app version/images |

Do not mistake `PUT /compose/{id}` (apply settings/arbitrary Compose change) for the
approved update tool; general settings mutation remains excluded. The scratch spec
declares defaults `dry_run=false`, `check_port_conflict=true`, `force=false`, and
`delete_config_folder=true`. Never inherit a destructive delete default silently:
proposed product policy is explicit `delete_config_folder=false` unless separately
reviewed data-deletion semantics are deliberately exposed. Acceptance of a flag does
not prove which files/volumes it removes or preserves.
`uncontrolled` is marked deprecated/unused at the install parameter reference in
scratch but retains a version-control description elsewhere: exact live semantics
remain unresolved; do not expose it as a safety bypass.

### D. Phase 2E DELETE implementation (mocked; 2026-09-30)

The official published `@icewhale/casaos-appmanagement-openapi@0.4.17-alpha1`
operation `uninstallComposeApp` above supplies the DELETE path, encoded id,
optional `delete_config_folder` query, and lack of request body. The earlier
manager-supplied ZimaOS v1.7.1 observation recorded HTTP 200 asynchronous
acceptance and 404 for missing ids. Neither source proves storage retention for
`false` or that a 200 means removal has finished. Accordingly the client sends
an explicit `delete_config_folder=false`, normalizes fixed-shape acceptance,
and never retries a DELETE. The service checks an exact listed app id and
allows only one bounded read-only list observation after acceptance; a stale
listing reports pending rather than triggering a second DELETE. These are
mocked local results pending live MCP acceptance, not a new live API probe.

### Live Phase 2 response-shape correction (2026-09-30)

On the authorized disposable ZimaOS v1.7.1 VM, a fresh benign disposable
Compose app was installed once and removed once with explicit
`delete_config_folder=false`; read-only app-list observations confirmed its
appearance and disappearance, returning to the existing baseline. Both real
operations returned **HTTP 200 with only a `message` string** (no `success`
or `data` key). The install and uninstall messages were respectively 37 and
39 characters, consistent with the previously documented fixed asynchronous
acceptance phrases. No raw messages or credentials were logged. A strict
`success:true`-only normalizer therefore wrongly returned `upstream_error`
even though both operations took effect. The runtime now recognizes only the
verified fixed async phrase for the matching operation on message-only HTTP
200, retaining ambiguous treatment for other text, empty/non-JSON responses,
and 5xx. A second benign disposable app exercised the corrected production
image through MCP: both install and uninstall returned `accepted` and read-only
listing confirmed appearance then removal. An accepted response remains
asynchronous, not proof of completion.

### D. Live ZimaOS v1.7.1 facts — manager-provided evidence, not new tests

These facts were supplied as independently/manual verified evidence for this recovery
checkpoint. They supersede ambiguous earlier chat reasoning; no lifecycle probe was
rerun. Existing `probe*_results.jsonl` files were inspected structurally and by numeric
HTTP-status aggregates without printing payloads. They are incomplete history (for
example the first result file does not contain the later manager-confirmed 502 case),
not a reason to discard the deterministic later observations below.

1. Valid `POST /v2/app_management/compose?dry_run=true`: **200**, validation-only /
   installation-skipped message; no install.
2. Malformed YAML: **400**.
3. Schema-invalid but syntactically valid `services: { web: 123 }`, dry-run: **502**.
   A valid minimal Compose immediately afterward returned **200** and the app list was
   unchanged. Do not describe every 502 as server outage or every invalid schema as 4xx;
   reject this structure locally and preserve the upstream error distinction.
4. Occupied host port with `check_port_conflict=true`: **400**, `data.ports_in_use`.
   With `false`, the same dry-run can return **200**. Proposed product behavior keeps
   port checking explicitly enabled on validation and installation.
5. Real install: **200**, "app is being installed asynchronously". Acceptance is not
   completion; a named Compose can use its name as the app id, but this is not guaranteed.
6. Deterministic duplicate: first `name: p2dup927` installed as `p2dup927`, `running(1)`.
   Posting the **exact same Compose again** returned **200 async** and created a second
   app, `compose-a7eb993dfeef8433`. Install POST is **not idempotent**, does not imply
   reconciliation, and must not be retried blindly.
7. DELETE: **200 async**; after completion the app is absent from list and detail is
   **404**. Both `delete_config_folder=true` and `false` were accepted. Exact storage
   retention/destruction effects were not established by these observations alone.
8. DELETE/PATCH missing app: **404**.
9. PATCH non-store app: **200**, "app '<id>' is up to date". This establishes a response
   on that fixture, **not** App Store update/version-transition semantics or completion.
10. Both duplicate-test apps were deleted with `delete_config_folder=true`. Final
    manager-verified baseline: **only `mcp-test-nginx`**, no Phase 2 probe-created app.

### D. Permissions and duplicate-name policy

Final configuration naming decision for future implementation:

| Variable              | Default | Sole mutation scope                                                   |
| --------------------- | ------- | --------------------------------------------------------------------- |
| `ALLOW_APP_CONTROL`   | `false` | existing start/stop/restart only                                      |
| `ALLOW_APP_INSTALL`   | `false` | `install_app_from_compose`, still subject to safety/approval          |
| `ALLOW_APP_UNINSTALL` | `false` | `uninstall_app` only                                                  |
| `ALLOW_APP_UPDATE`    | `false` | verified `update_app` only; permission does not establish API support |

Validate explicit booleans at startup. No flag grants another permission; check at
execution and again on approval continuation. `validate_app_compose` is non-mutating
and does not require install permission or grant it. No `ALLOW_UNSAFE_COMPOSE` or
equivalent global/permanent bypass exists in the design.

For named installs, list current apps before issuing a challenge and again immediately
before POST. Compare candidate name with existing app ids and available Compose/project
names; ambiguous names/identities or failed enumeration are not a clean preflight.
Any collision returns an explicit conflict, without POST, even for identical content
or stopped apps. Never silently convert install to PATCH/PUT, delete/reinstall, or
generate a replacement name. Serialize/reserve in-flight installs locally so async
acceptance/list lag cannot permit a second POST; uncertain outcomes require read-only
reconciliation, not automatic retry (including generic HTTP-client retries).

**Limit/proposal for review:** upstream provides no verified atomic create-if-absent
or idempotency key. Local locks cannot prevent concurrent external UI/API changes.
Require an explicit, statically inspectable top-level Compose name for install until
unnamed/metadata-derived identity can be handled safely; validation may still accept
unnamed documents. Do not insert or rewrite a name. Exact name aliases/normalization
and reservation lifetime must be covered by implementation tests, not inferred from
the one observed name-to-id mapping.

### Unresolved items / implementation gates

- Manager review of the proposed modern-only risky-install client contract, 300-second
  single-use ledger, single-process scope, explicit-name requirement, and conservative
  unsupported-Compose boundary. No target client's human UI/modern MRTR support was tested.
- Precise parser resource budgets, supported Compose schema subset, interpolation,
  alias/merge edge-case parity with the ZimaOS engine, and collision normalization.
- Real App Store update transitions, force behavior, version identity, async/failure
  semantics, and a deterministic safe fixture remain unverified. Keep `update_app`
  blocked until verified; a non-store "up to date" result is insufficient. Do not
  expand into App Store search/registration to resolve it automatically.
- Uninstall data-retention boundaries and deprecated `uncontrolled` semantics remain
  unverified. Avoid exposing destructive retention options or unsupported install knobs.
- Install/delete completion polling needs bounded policy and normalized timeout/unknown
  outcomes. No safe automatic retry can be inferred from 200 async or transport failure.
- No fresh live verification, SDK integration test, runtime implementation, or Phase 2
  acceptance claim was made by this research pass. All are later approved work.

## Phase 4 image-access audit (2026-10-01)

- GitHub's official [Container registry documentation](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry)
  was retrieved directly: public container images support anonymous pulls and
  package permissions can be independent of repository permissions. Private
  registry authentication requires appropriate package access; publication alone
  does not imply public visibility.
- Fresh GitHub repository metadata reports `PRIVATE`. The package metadata API
  (`GET /users/lvgvs/packages/container/zimaos-mcp-server`) returned HTTP 403,
  explicitly requiring `read:packages`. Exact current package visibility is
  therefore **unverified**, not inferred from repository visibility.
- An anonymous pull-scoped request to GHCR's token endpoint for
  `lvgvs/zimaos-mcp-server` returned HTTP 401. This verifies anonymous access is
  currently denied from the audit environment; it is not package-visibility metadata.
  No registry token or credential was emitted.
- No supported ZimaOS Custom App UI registry-authentication flow was verified.
  Official Docker-app publishing documentation retrieval was blocked (403), and
  a community search result suggests a CLI workaround, which is not an approved
  normal-user installation path or authoritative product requirement.
- **Implication:** stop before fresh-install UAT for the manager's image-access
  decision. Public package access and source-repository visibility are separate
  decisions. Do not change visibility, introduce a permanent PAT deployment
  requirement, or substitute host-side Docker/SSH workarounds.

## Phase 3A — existing-app Compose API (2026-10-01)

**Official boundary:** IceWhaleTech's Apache-2.0 `CasaOS-AppManagement` OpenAPI at
[`debfa317`](https://github.com/IceWhaleTech/CasaOS-AppManagement/blob/debfa317f0f996b91b43210e8d57799461388704/api/app_management/openapi.yaml#L449-L497)
defines `GET /compose/{id}` (`Accept: application/yaml` yields **interpolated** YAML)
and `PUT /compose/{id}` (`application/yaml` exact request body; `dry_run`,
`check_port_conflict`, optional `uncontrolled`). Its 200 apply response is only
`BaseResponse`; 400/404/500 are specified. The official published Apache-2.0
`@icewhale/casaos-appmanagement-openapi@0.4.17-alpha1` contains the same
`myComposeApp` and `applyComposeAppSettings` operations. These are approved,
documented operations, **not** internal endpoint discoveries. `PATCH /compose/{id}`
is a different App Store image-update operation and remains outside Phase 3.
Authenticated requests use the already verified login bearer session. No official
compare-and-swap header, version parameter, explicit rollback endpoint, or raw
uninterpolated installed-app Compose read is specified here. A process-local lock
cannot prevent an external actor from writing between the last GET and PUT.

**Live matrix:** disposable ZimaOS v1.7.1, dedicated `p3-repair-probe-1001` nginx
fixture, removed afterward. Probes used the official endpoints only; HTTP status,
envelope keys, counts and digests were printed, never source bodies or tokens.

| Case                                              | Observed result / implication                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Existing `GET` JSON / YAML                        | 200 JSON `{data:{compose,status,store_info},message}`; `compose` is an object. YAML returns `text/plain; charset=UTF-8`, interpolated/reformatted content. Exact posted bytes **did not** match the returned YAML even immediately after install or apply. Fingerprint the authoritative **returned representation**, not the posted source, and do not infer source equality from its digest. |
| Missing `GET`, unauthenticated `GET`              | 404 `{message}` for both JSON/YAML; 401 `{message}` without bearer. 403, 429 and 5xx could not be safely forced on read.                                                                                                                                                                                                                                                                       |
| Existing `PUT` dry-run                            | `?dry_run=true&check_port_conflict=true` returned 200 `{message}` for valid exact YAML; no mutation. Malformed YAML: 400 `{message}`; schema-invalid service scalar: empty 502; occupied port 80: 400 with `data.ports_in_use`; absent id: 404; unauthenticated: 401. No raw upstream message should reach MCP clients.                                                                        |
| Project-name mismatch in dry-run                  | **200** despite changed top-level `name`. Product must check identity locally; upstream dry-run is not an identity safeguard. A real mismatched PUT was deliberately not sent.                                                                                                                                                                                                                 |
| Real `PUT` env/config and port                    | `?dry_run=false&check_port_conflict=true` each returned 200 `{message}`; subsequent YAML GET observed the changed marker or benign published port 18977 on first two-second observation. GET source was reformatted; container API returned 200 after each. This establishes visible post-apply state, **not** synchronous completion or container recreation details.                         |
| Real invalid Compose                              | The service-scalar invalid document returned empty 502. Three seconds later the existing YAML digest and app-list ids were unchanged. This one failure **does not prove rollback**; it may have failed before any mutation.                                                                                                                                                                    |
| Existing self-port / real occupied-port rejection | Unchanged YAML from an app already publishing a host port passed PUT dry-run with `check_port_conflict=true`; the check does not reject its own port. A real PUT to occupied host port 80 returned 400 with `data.ports_in_use`; three seconds later the fixture's YAML digest was unchanged. This does not prove restoration after a partial apply.                                           |
| Concurrent conflicting real PUTs                  | Two simultaneous edits to the same dedicated fixture, both based on the same read, each returned 200 `{message}`; after bounded read-only observation one candidate's environment marker won. No conflict response/CAS was observed. The product must serialize its own writes and recheck the base, but cannot guarantee safety against concurrent external writers.                          |
| Fixture cleanup                                   | Official DELETE with `delete_config_folder=false` returned 200 `{message}`; app disappeared from read-only list on first two-second poll. Only pre-existing `mcp-test-nginx` remained.                                                                                                                                                                                                         |

**Unresolved / conservative implementation boundary:** No explicit supported
rollback API or reliable rollback guarantee has been verified. An invalid PUT
leaving the old configuration visible is not evidence that every partially applied
edit can be restored. A second actual mutation must not be issued as an automatic
"rollback" after an uncertain first attempt. The OpenAPI contains no atomic
conditional-write primitive, and live conflicting PUTs both succeeded. Concurrent
external writes cannot be made impossible with process-local optimistic concurrency;
document this residual race. The
read representation may interpolate environment values and thus contain app
secrets: do not log it or upstream error messages, and do not use the MCP server's
own Compose as an acceptance fixture.

### Phase 3 live MCP acceptance and async response (2026-10-01)

Two disposable characterization runs used a dedicated `p3-edit-acceptance`
nginx application on ZimaOS v1.7.1; each run installed and deleted it via the
official APIs, and read-only enumeration confirmed the baseline returned to
only `mcp-test-nginx`.
The authenticated MCP product read its interpolated YAML and 64-character
fingerprint, validated without mutation, rejected the default-off edit, invalid
YAML, wrong project name and stale fingerprint, and applied benign environment,
published-loopback-port and restart-policy changes. The GET fingerprint changed
after each HTTP-200 PUT; `get_app_health` reported healthy, one container was
listed and logs were accessible. Immediately after the last edit the list/detail
status still read `created` while the health probe was healthy: no synchronous
completion or container-recreation guarantee follows from that status alone.
Modern risky first-round elicitation produced a signed request state without a
real risky mutation; actual privileged continuation was deliberately not tested
against the VM. Automated local HTTP tests cover accepted continuation and replay.

The **real existing-app PUT** returned HTTP 200 with the exact, fixed message
`app is being applied with changes asynchronously` (three observations). The
initial generic install response normalizer marked this message `upstream_error`
even though subsequent GETs changed. Existing-app response handling now
recognizes **only** this verified message-only 200 envelope as `accepted`;
other unknown 200 messages remain uncertain. Acceptance does not prove apply
completion. The official OpenAPI source and version pinned above remain the
authority for the endpoint; this live finding only constrains its response
normalization.

A third, bounded closing run used a fresh `p3-edit-close-1001` fixture and the
corrected MCP server. A single benign environment-value edit returned
`accepted` with a changed read-only observation; a subsequent GET contained
the requested value. The dry run left the original fingerprint unchanged,
default-off permission denied mutation, a stale base was rejected, and a
privileged candidate yielded modern input-required without mutation. Fixture
removal was accepted and read-only enumeration again showed only
`mcp-test-nginx`, whose health probe was healthy. This did not test privileged
approval continuation, explicit rollback, or a human client's disclosure UI.

**Phase 3E recovery conclusion:** No official explicit rollback API or reliable
partial-failure recovery guarantee was found in the OpenAPI, package or live
tests. The product offers bounded read-only reconciliation after a single PUT,
not rollback, `.bak` access, host-file writes or automatic retry. An ambiguous
response remains uncertain even if a subsequent GET is unchanged; an observed
changed fingerprint is not proof that the candidate has completed successfully.

## Pre-public GitHub history-retention boundary (2026-10-01)

Historical finding: the manager subsequently approved a distinct canonical-repository migration
rather than an in-place remote rewrite. The original private PR refs remain preservation-only.

- Authoritative source: [GitHub: Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).
  GitHub marks `refs/pull/*` read-only; a branch-history rewrite cannot update those
  internal refs. Old data can remain accessible through PRs and cached SHA views.
  GitHub describes Support-assisted PR dereferencing, cache removal and server garbage
  collection, but explicitly says Support will not remove non-sensitive data and applies
  its own sensitive-data criteria. Do not promise that personal-email cleanup qualifies.
- Live read-only evidence: remote ref enumeration found open-PR heads/merge refs and
  closed PR #3's head. The closed PR is unmerged; its fetched history reaches seven
  commits containing the personal email in metadata. No private email value is recorded.
- Implication: the locally verified branch rewrite alone is not proof of complete
  pre-public privacy sanitization. Stop before remote replacement for a manager decision
  on GitHub-managed history retention; do not delete PRs, recreate the repository,
  change visibility or contact Support without approval.

## Canonical repository migration / GHCR identity boundary (2026-10-01)

- Read-back verification: the renamed private historical repository retained GitHub numeric ID
  `1388638620` and its original main. The new empty private canonical repository has distinct ID
  `1400704911`. A normal `main` push imported 48 sanitized commits; independent clone/scan verified
  the initial tree and history. No old backup/candidate/PR ref was pushed.
- Authoritative source: [GitHub Container registry documentation](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry).
  Package linkage/access is separate from the image's namespace. GitHub recommends
  `org.opencontainers.image.source` for repository association; linked repositories can inherit
  Actions package access. An unchanged repository name does not establish unchanged repository ID.
  The runtime Dockerfile now labels the canonical source URL explicitly.
- New-repository workflow evidence at initial import: GHCR login and image build succeeded;
  tag publication failed with `permission_denied: write_package`. Available API credentials still
  cannot read package visibility, linked repository or versions (`read:packages` required, HTTP 403).
  Do not infer current linkage, visibility or stale-image cleanup from those failures.
- Implication: an owner must inspect package settings and grant the new repository Actions write
  access to the existing package, then verify/relink its canonical source as appropriate. No new
  package name, personal-token workaround, visibility change or package-version deletion is needed.
  Preserve the historical repository unarchived until linkage/access migration is resolved.

## Same-commit image variance and publication policy (2026-10-07)

- Evidence: canonical [GHCR run 36937958392](https://github.com/lvgvs/zimaos-mcp-server/actions/runs/36937958392),
  attempts 1/2, source `0f61a83186882cf0cf7da1d317311879f312305e`. Both resolved Node 22 index
  `sha256:0a7108bf6c7bf5de370ffb1a3ed6be93d405b43ff159f681a8d18c0e2bc2e402`.
  Four base-layer IDs matched; all four project-layer IDs and image config IDs differed.
  The previously reported manifest digests differed because each attempt rebuilt and overwrote tags.
- Controlled local evidence: export that exact Git source once, pin both stages to that base,
  build twice without cache, save and compare image configs/layer archives. Layers 1–5 matched;
  first difference at layer 6 was directory metadata only. npm layer 7 differed in timestamps,
  npm log files and Node compile-cache bytes. Compiled-output layer 8 differed in metadata only;
  all TypeScript-generated file bytes matched. Config creation/history timestamps and rootfs IDs
  differed. Historical remote configs were not independently retrievable with current package scopes;
  local comparisons identify a reproduced cause, not a byte-for-byte inspection of those old images.
- Sources: [Docker reproducible-build guidance](https://docs.docker.com/build/ci/github-actions/reproducible-builds/),
  [Docker attestations](https://docs.docker.com/build/ci/github-actions/attestations/),
  [Buildx imagetools create](https://docs.docker.com/reference/cli/docker/buildx/imagetools/create/).
  `SOURCE_DATE_EPOCH` can normalize creation time, but does not by itself remove generated cache data
  or enforce tag write policy. `imagetools create --prefer-index=false` preserves a single manifest
  or copies an existing index instead of needlessly wrapping the artifact in a different index.
- Implication: pin base inputs, retain the first CI-published commit artifact, and promote its digest.
  Source/revision labels, minimum provenance and SBOM make first publication auditable; attestations
  do not guarantee rebuild reproducibility. Standard Docker actions selected at verified releases:
  setup-buildx v4.4.1 / build-push v7.4.0, pinned to their resolved full commit SHAs.

## Phase 4 dependency/readiness verification (2026-10-07)

- [ESLint version support](https://eslint.org/version-support/) reports v9 EOL on 2026-08-06.
  [ESLint 10 migration](https://eslint.org/docs/latest/use/migrate-to-10.0.0) requires Node
  22.13+ on the Node 22 line. Installed ESLint 10.12.0 / direct `@eslint/js` 10.0.1 and
  typescript-eslint 8.71.1; its registry peers explicitly support ESLint 10. New recommended
  rules remain enabled for production; assertion helpers intentionally omit caught error causes.
- Full dependency audit identified dev-only SDK client OAuth, Vitest/mocker, tinypool and
  source-map-js advisories despite a clean production audit. Sources:
  [MCP client advisory](https://github.com/advisories/GHSA-6qxp-vccf-f47h),
  [Vitest mocker advisory](https://github.com/advisories/GHSA-82fw-gwwq-j7x9),
  [tinypool advisory](https://github.com/advisories/GHSA-5gmw-xhrv-c9v3),
  [source-map-js advisory](https://github.com/advisories/GHSA-68fv-2mgg-jv7q).
  SDK client first fixed v2 is 2.2.0 (no 2.1.1 exists). Resolved dev client 2.3.1,
  Vitest 5.0.3 and patched transitives; runtime server/node remain 2.1.0. Full and production
  npm audits subsequently reported zero vulnerabilities. This is a dated advisory check.
- Registry/installed license declarations: ESLint / Vitest / typescript-eslint meta-package MIT,
  new dev MCP client Apache-2.0, source-map-js BSD-3-Clause, minimatch BlueOak-1.0.0.
  Vitest's Vite dependency adds unmodified Lightning CSS 1.33.0/native binding (MPL-2.0):
  development-only, excluded from production install, no code copied/modified/vendored.
  All installed package manifests declare licenses; retained upstream packages carry notices.
  Sources: https://registry.npmjs.org/eslint, https://registry.npmjs.org/vitest,
  https://registry.npmjs.org/@modelcontextprotocol/client, https://registry.npmjs.org/lightningcss.
- Active readiness reuses the documented device-info GET and login operations recorded above;
  no new upstream endpoint. Secret-safe live compiled-server verification against the authorized
  VM passed modern discovery (15 tools), authenticated app-list/system reads, unauthenticated
  MCP rejection and default-off control denial. Health was 200, then 503 for a locally injected
  transport failure, then 200 after removing injection. VM application IDs stayed identical;
  no app mutation or real OS/network outage was induced on the VM.
- The old production image was HTTP-ready on configured port 3123 but Docker remained unhealthy,
  reproducing the hardcoded-port bug. A raw shell PORT expansion also failed for accepted surrounding
  whitespace. The final Node exec-form probe normalizes PORT, requires HTTP 200 and `ready:true`,
  bounds fetch/body work and suppresses error payloads. Six local HTTP regressions execute that
  exact Dockerfile command. Final non-root production-image live smoke on whitespace-normalized
  port 3123 observed actual Docker healthy → unhealthy → healthy by disconnect/reconnect of only
  the disposable local container's bridge network. No VM OS/network/app mutation; not fresh UI UAT.

## Inspector 2.9.0 Web secure-origin negotiation failure (2026-10-08)

- Browser API authority: [Crypto.randomUUID](https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID)
  is secure-context-only; [Secure contexts](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts)
  distinguishes trustworthy localhost/HTTPS from ordinary HTTP origins.
- Published upstream artifacts inspected: [official Inspector 2.9.0](https://www.npmjs.com/package/@modelcontextprotocol/inspector/v/2.9.0),
  `clients/web/dist/assets/index-DgXruQhz.js`, `createMessageTrackingCallbacks().trackRequest`,
  calls `crypto.randomUUID()` before forwarding to the remote transport. Its client SDK
  [2.2.0](https://www.npmjs.com/package/@modelcontextprotocol/client/v/2.2.0),
  `dist/index.mjs` (`classifyNetworkError`, `negotiateEra`), classifies an opaque browser
  TypeError as legacy/no modern evidence; pin mode then emits the misleading server
  discovery error. Ordinary Node network errors, HTTP 401/403/5xx, and HTTP probe
  timeouts follow different error branches. Do not infer lack of modern server support
  from the pin-mode error alone or from SDK legacy-version constants.
- Controlled external diagnostic comparison: plain-HTTP LAN Inspector page had
  `isSecureContext === false` and unavailable `crypto.randomUUID`. Getter stack tracing
  located its access in request tracking during the discovery probe. Backend connect
  returned 200 JSON and events 200 SSE; there was no send/discovery HTTP exchange.
  The exact reported pin error was captured from the UI. Browser-local loopback with
  the same remote endpoint and resolved configured credential had a secure context and
  native randomUUID. Discovery POST returned 200 JSON with
  `Mcp-Protocol-Version: 2026-07-28`, `Mcp-Method: server/discover`, and a complete result
  offering `supportedVersions: ["2026-07-28"]`; Web Inspector showed the negotiated
  version and subsequent tools/list succeeded. Saved diagnostic evidence is sanitized
  and outside the repository; no VM address, credential or private config is copied here.
- Implementation implication: no production SDK/wiring/CORS/approval change. Open
  Inspector on the browser machine's loopback or trusted HTTPS; do not disable browser
  security. Preserve modern-only risky elicitation and legacy fail-closed behavior.
  This connection-only diagnosis did not accept external risky-approval UI UAT; the later
  manager-run runtime acceptance is recorded separately below.

## Phase 4 final external runtime-UAT evidence (checkpoint 2026-10-08)

Source: manager/user-supplied normal-user UAT report, not new agent-run live probes.
The runtime-tested source tree is now reachable as `c66254b218afd9436e5931e66518ece88ff58c5e`; runtime-tested image is
`ghcr.io/lvgvs/zimaos-mcp-server@sha256:78d1e7720d844f72b472d671cca2691c87069a87b78d9d7649ab6945a8d57535`.
Full gate-by-gate observations and exact approval/repair readback hashes are in `docs/RELEASE.md`.

The image predates the metadata-only author-email history rewrite; its OCI revision retains the
superseded pre-rewrite identity. The reachable source above has the identical tree. No external
runtime UAT was repeated because of the rewrite; the tested digest and reported results are unchanged.

- Fresh canonical-YAML Custom App installation and clean uninstall/reinstall passed without
  reusing generated old metadata. Candidate upgrade, app/container restart and full disposable
  VM reboot all preserved ready health and modern discovery/tools list.
- Official Inspector Web on browser-local loopback negotiated `2026-07-28`. Native risky-edit
  elicitation visibly disclosed target/operation/base/exact UTF-8 proposal hashes, introduced
  `cap_add` risk delta, expiry within 300 seconds, and boolean approval. After explicit user
  approval, MRTR returned accepted/changed and readback confirmed CHOWN; risk-removing repair
  required no approval, removed only cap_add, preserved the benign marker, and retained health.
  This closes the real-client disclosure/positive-continuation/repair UAT gap, not the
  documented general rollback or cryptographic human-presence limitations.
- Read-only, independent default-off gates, enabled controls, benign provisioning/removal,
  and existing-app read/validate/edit all passed. Wrong MCP bearer returned 401 with the
  documented challenge and fixed unauthorized JSON; no authentication boundary changed.
- Initial bad credentials or an unreachable configured URL failed before HTTP listening,
  with `zimaos_login_failed` (unreachable case: `ZIMAOS_UNREACHABLE`); repeated wrong-password
  restarts triggered upstream rate limiting. Corrected settings restored 200 / ready:true.
  Implementation cross-check: [entrypoint at tree-equivalent source](https://github.com/lvgvs/zimaos-mcp-server/blob/c66254b218afd9436e5931e66518ece88ff58c5e/src/index.ts)
  awaits login and exits on failure before creating/listening on the HTTP server;
  [running health handler](https://github.com/lvgvs/zimaos-mcp-server/blob/c66254b218afd9436e5931e66518ece88ff58c5e/src/http/server.ts)
  separately returns 200/503 from authenticated readiness. Connection refused at startup is
  consistent, not a missing guaranteed 503 response.
- No runtime defect or new API operation was discovered. Preserve the Inspector page-origin
  requirement and modern-only risky approval / legacy fail-closed boundary. This docs-only
  reconciliation does not repeat external UAT; later documentation-image publication is not
  evidence of runtime acceptance on that new digest. Final release approval remains separate.

## Phase 5 primary-source review checkpoint (2026-10-09)

Qwen completed bounded discovery and a scratch evidence/test report. Hermes independently
retrieved the decisive Apache-2.0 first-party spec and implementation at
[`debfa317f0f996b91b43210e8d57799461388704`](https://github.com/IceWhaleTech/CasaOS-AppManagement/tree/debfa317f0f996b91b43210e8d57799461388704).
These are CasaOS-AppManagement source facts, not proof of the exact current ZimaOS VM binary.
No live Phase 5 update or runtime implementation has occurred at this checkpoint.

- [OpenAPI](https://github.com/IceWhaleTech/CasaOS-AppManagement/blob/debfa317f0f996b91b43210e8d57799461388704/api/app_management/openapi.yaml#L499-L516)
  documents `PATCH /v2/app_management/compose/{id}`, optional boolean `force`, no body,
  no dry-run, and a message-only BaseResponse. It targets the App Store update path,
  not arbitrary Compose editing or custom image/channel/version selection.
- [Handler](https://github.com/IceWhaleTech/CasaOS-AppManagement/blob/debfa317f0f996b91b43210e8d57799461388704/route/v2/compose_app.go#L399-L440):
  the availability check executes only when `Force != nil && !*Force`. Explicit
  `force=false` checks availability; `force=true` skips it. Omitted force cannot be
  assumed equivalent to false from the schema default without verifying request binding.
  The asynchronous acceptance phrase is not completion evidence. Do not infer general
  idempotency or safe retries from the availability-guarded no-op response.
- [Update implementation](https://github.com/IceWhaleTech/CasaOS-AppManagement/blob/debfa317f0f996b91b43210e8d57799461388704/service/compose_app.go#L171-L265):
  requires a valid store association and matching service-name sets, mutates image references
  in the local Compose model, calls `removeRuntime`, then launches pull/apply asynchronously.
  Exact rolling-tag loop behavior and current ZimaOS applicability still need verification;
  the source is not evidence that every update changes images only.
- [Pull/apply](https://github.com/IceWhaleTech/CasaOS-AppManagement/blob/debfa317f0f996b91b43210e8d57799461388704/service/compose_app.go#L428-L487)
  attempts a Compose-file backup/restore on some failures, but sets `success=true` after
  `UpWithCheckRequire` even when that call returns an error. Restoration/restart can also
  fail. Reject the child's broad rollback and storage-preservation claims: no reliable
  general rollback, image rollback, data retention or app-migration guarantee is established.
- [Upgradable-list handler](https://github.com/IceWhaleTech/CasaOS-AppManagement/blob/debfa317f0f996b91b43210e8d57799461388704/route/v2/appstore.go#L413-L484)
  filters entries by availability, reports `idle`/`updating`, uses the installed map key
  for a store lookup and emitted `store_app_id`, and assigns a target tag to `version`
  although the spec describes that field as current version. A disappearing entry or
  `updating` → `idle` does not establish update success: failure also ends the upgrading
  marker. Renamed associations and observation identity remain verification questions.
- The child's proposal to reuse `ALLOW_APP_CONTROL` is rejected: the approved independent,
  default-off `ALLOW_APP_UPDATE` contract remains mandatory. No code proposal is accepted.

**Remaining gates:** verify the current VM/API variant and official ZimaOS behavior; characterize
a safe store-associated update fixture, exact proposed configuration/image effects, response
normalization, and bounded post-update observations without speculative completion/rollback
claims. A/B/C is not selected by this checkpoint. Existing published v0.1.0 is untouched.

### Phase 5 SDK/docs and read-only VM follow-up (2026-10-09)

Hermes independently verified Qwen's focused follow-up against these primary sources:

- [Published SDK metadata](https://registry.npmjs.org/@icewhale/casaos-appmanagement-openapi/0.4.17-alpha1):
  Apache-2.0, `gitHead` equals `debfa317f0f996b91b43210e8d57799461388704`.
  Downloaded tarball integrity matched the registry SHA-512. Its generated `dist/api.js`
  emits PATCH with no body and sends `force` only when the caller supplies it; no default
  value is inserted by the client. This verifies client encoding, not live server binding.
- [Git tag API](https://api.github.com/repos/IceWhaleTech/CasaOS-AppManagement/git/ref/tags/v0.4.17-alpha1):
  the actual tag points directly to that same commit. The GitHub release's `target_commitish`
  value `main` alone would not have proved the tag/source relationship. Matching provenance
  does not mean SDK bytes are identical to Go source, or prove a ZimaOS binary mapping.
- Official [API Explorer](https://www.zimaspace.com/docs/developer/openapi-live-preview)
  and [API Guide](https://www.zimaspace.com/docs/developer/openapi-developer-guide) were
  read in a real browser after direct retrieval failed. They expose App Management API V2
  but link its schema to the currently unreachable IceWhaleTech/IceWhale-OpenAPI repository.
  The guide displays MIT; the inspected CasaOS source/SDK licenses are Apache-2.0.
  No inaccessible schema was copied or assigned a guessed license, and no exact ZimaOS
  update/rollback/completion contract is established by those pages.

**Fresh live reads, not update UAT:** authenticated MCP system/app reads reported ZimaOS v1.7.1,
two installed apps (`compose-3312d0c25fc48cbe` running, `mcp-test-nginx` exited), and neither
reported an available update. Both are pre-existing and were left untouched. Secret-safe
direct supported GETs, using the ignored local integration file, confirmed:

- `/v2/app_management/compose`: both carry a nonempty `store_info.store_app_id`, yet
  `/v2/app_management/apps/{store_app_id}/compose` returned 404 for both. Presence of
  association metadata alone does not establish a resolvable/updateable store app.
  **Manager correction on resume:** these two apps were installed outside the App Store
  (the test fixture and this MCP server). Their 404s characterize those non-store fixtures
  only, not native App Store Compose retrieval or update support. Association-like metadata
  is not evidence of native installation origin. The observations above remain historical.
- `/v2/app_management/apps/upgradable`: HTTP 200, `{data: []}`. No real updating/idle
  transition, response to PATCH, update success or failure was observed.
- `/v2/app_management/apps`: catalog exceeds the initial 2 MB scratch-read bound; a
  bounded 8 MB retry parsed the nested catalog successfully. A mistaken first shallow
  grouping count was not used as an app total. Bounded traversal found 636 store-info
  records and selected candidate identifiers for subsequent fixture review, including
  `big-bear-it-tools` and `big-bear-linuxserver-nginx`. This is test-setup discovery, not
  a proposed additional MCP catalog tool or permission to register a new App Store.

The two existing apps are not update acceptance fixtures. A future live pass must inspect a
resolvable benign catalog candidate and its precise service/configuration semantics before
creating a disposable fixture. No current app mutation, OS change, artifact publication,
runtime implementation or A/B/C decision was performed in this follow-up.

### Phase 5 resumed candidate and disposable PATCH characterization (2026-10-09)

This pass continues remaining verification, without repeating SDK/tag provenance research.
All host operations used the documented authenticated app-management API. No host files,
SSH, shell control, Docker socket or store-registration workaround was used.

**Supported version information:** `GET /v2/app_management/info`, documented by the pinned
spec's `info` operation, returned HTTP 200 with only `architecture` in its data. It did
not identify the service build/version/revision. Public ZimaOS-v1.7.1 implementation mapping
is assigned to a bounded Qwen follow-up; the parent has not inferred binary identity.

**Resolvable candidates:** `GET /apps/{store_app_id}/compose` returned HTTP 200 JSON
`{data:{compose,store_info},message}` for three selected registered-catalog entries:

- `big-bear-it-tools`: one service `app`, pinned image
  `corentinth/it-tools:2023.11.2-7d94e11@sha256:30b032f2175e9c4dc5c795cfa44354ce7fe76d9768caee0f24a9a7371948ac0d`,
  no volumes and no locally detected elevated risks. Selected for disposable characterization.
- `big-bear-linuxserver-nginx`: one service, two ports and one volume, no detected elevated
  risks; not installed or updated in this pass.
- `big-bear-homepage`: Docker-socket exposure detected; excluded from live fixture use.

The existing project parser/analyzer inspected the actual returned Compose projects. A zero
risk result is a bounded detector finding, not an image-security or general Compose safety proof.
Docker Hub's public [IT Tools tags API](https://hub.docker.com/v2/repositories/corentinth/it-tools/tags?page_size=100)
verified the older `2023.11.1-e164afb` tag and amd64 image before fixture setup.

**Disposable live sequence (raw supported API, not a shipped MCP update tool):**

1. Verified `big-bear-it-tools` absent from the two-app baseline. Submitted a benign single
   `app` service with the older tag, app-scoped marker/label, loopback-only port 18987,
   no mounts/devices/privileges and a valid catalog association. POST dry-run with explicit
   port checking returned 200; one real POST returned 200 message-only async acceptance.
   Reads observed the old image running and app health 200.
2. This differently pinned installed app reported `is_uncontrolled=true` and
   `update_available=false`, despite its image differing from the resolvable current store
   target. The flag is not a comparison proving equivalence to the store target.
3. One `PATCH /compose/big-bear-it-tools?force=false`, no body, returned 200 message-only
   with an up-to-date phrase, not async acceptance. A subsequent read retained the old
   image and identical Compose fingerprint. This is the guarded no-op on this fixture,
   not evidence that the app was actually at the store target or that PATCH is retry-safe.
4. After verifying the previous request's no-op and the benign fixture identity, one
   separate explicit `force=true` PATCH returned 200 message-only with the recognizable
   asynchronous-update phrase. This was a deliberate distinct force-semantics test,
   not a retry after an accepted or ambiguous mutation. The precise whole response phrase
   was not persisted by this scratch probe; do not invent an exact normalization fixture.
5. First read: Compose referenced the store's pinned target and the app health was 200,
   but the container endpoint still showed the OLD image. Later read: the container
   showed `corentinth/it-tools:2023.11.2-7d94e11`, running, with app health 200.
   The marker, label, loopback port and association remained visible. These demonstrate
   an observed version transition and selected configuration preservation, not synchronous
   completion, full configuration/data preservation, runtime-digest verification or rollback.
6. One supported DELETE with explicit `delete_config_folder=false` was accepted; read-only
   enumeration verified fixture absence and restored both baseline IDs. Final MCP list
   retained the pre-existing generated app running and `mcp-test-nginx` exited, unchanged.

**Remaining decision gates:** the ordinary controlled-store app's guarded update-availability
path is not yet verified by this uncontrolled-pin fixture. Renamed/custom/rolling-tag semantics,
exact response normalization and practical target/recreation observations need a justified
supported boundary before Outcome A. Forced update working on one benign associated fixture
does not authorize overriding user-pinned versions, expose a force knob, prove the VM's code
revision or establish a generic image-refresh/update tool. Outcome A/B/C remains open pending
the bounded mapping evidence and remaining reasonable characterization.

### Phase 5 genuine native App Store fixtures (2026-10-09)

Hermes used the authorized VM's normal ZimaOS App Store UI, not Custom App import or a
manufactured older Compose, to install two new harmless fixtures. The manager confirms the
two original baseline applications were non-store installations. Their historical catalog
404s remain specific to those fixtures and are not a negative native-store-support result.

**Observed normal UI/API flow on v1.7.1:**

- Community store IT Tools: catalog detail GET
  `/v3/app_store/hub/repo/github.com%40ccc18c81/app/big-bear-it-tools`, followed by a
  registered-repository Compose proxy GET. Clicking the ordinary Install control generated
  exactly one `POST /v2/app_management/compose?dry_run=false&check_port_conflict=true&uncontrolled=false`,
  with catalog YAML plus `x-casaos.repo_id: github.com@ccc18c81`. HTTP 200 message-only response;
  UI subsequently offered Open, and MCP observed the installed app running/healthy.
- Official Zima App Store BentoPDF: catalog detail GET
  `/v3/app_store/hub/repo/zimaos-appstore/app/com.icewhale.bentopdf` returned `type: compose`,
  version `2.8.8`, repo `zimaos-appstore`, and a catalog Compose source. The UI fetched
  `/v3/app_store/repo/proxy/zimaos-appstore/apps/com.icewhale.bentopdf/docker-compose.yml`.
  Hermes inspected that public Compose before install: one service, no volumes or host
  privileges; the existing analyzer found no elevated risks. Settings inspection was closed
  without edits. The ordinary Install button generated one `POST /v2/app_management/compose`
  with catalog YAML plus `x-casaos.repo_id: zimaos-appstore`; captured HTTP 200 body was exactly
  `{"message":"app is being installed asynchronously"}` plus newline. Query parameters were
  not retained by this second capture; do not infer them from the first fixture's request.
- The official catalog identifies its source as
  [IceWhaleTech/CasaOS-AppStore gh-pages](https://github.com/IceWhaleTech/CasaOS-AppStore/tree/gh-pages/apps/com.icewhale.bentopdf).
  These current UI/catalog observations characterize the tested Compose entries, not every
  App Store app class. No distinct store-install mutation endpoint was observed for them.
  They corroborate use of the documented Compose POST, rather than equating all possible
  catalog install formats to the current MCP installer.

**Installed metadata and identity:**

| Observation                           | Community fixture               | Official fixture        | Two non-store baseline apps |
| ------------------------------------- | ------------------------------- | ----------------------- | --------------------------- |
| Stable installed ID                   | `big-bear-it-tools`             | `bentopdf`              | unchanged baseline IDs      |
| UI name                               | IT Tools                        | BentoPDF                | test app / MCP server       |
| `x-casaos.id`                         | `com.bigbeartechworld.it-tools` | `com.icewhale.bentopdf` | absent                      |
| `x-casaos.repo_id`                    | `github.com@ccc18c81`           | `zimaos-appstore`       | absent                      |
| `store_app_id`                        | `big-bear-it-tools`             | `bentopdf`              | present, equals local IDs   |
| version metadata                      | no string version exposed       | `2.8.8`                 | no string version exposed   |
| `is_uncontrolled`                     | false                           | false                   | false                       |
| `update_available`                    | false                           | false                   | false                       |
| legacy `/apps/{store_app_id}/compose` | 200                             | 200                     | 404                         |

The community fixture's image is the previously inspected pinned IT Tools catalog target.
BentoPDF's image is `ghcr.io/alam00000/bentopdf-simple:2.8.8`. Both have no volumes. The
installed YAML contains generated `store_app_id`, `is_uncontrolled` and icon labels; BentoPDF
also has interpolated PUID/PGID and normalized memory quantities. Both repo IDs and catalog IDs
were observed, but they are configuration metadata, not an unforgeable installation-origin
receipt. Identical false controlled/update flags and nonempty store IDs do not distinguish
native origin. Recorded UI installation history plus resolved catalog/config correspondence
establishes these fixtures' origin. No channel selector was exposed in the inspected details;
BentoPDF displayed one current version/history entry, not an older-version install control.

**Existing MCP compatibility, both fixtures:** normal `list_apps`, `get_app`, `get_app_health`,
`list_app_containers`, bounded `get_app_logs` (requested 10 lines) and `get_app_compose` succeeded
with the stable installed IDs. Native apps are discovered through the same installed-Compose
API used by existing tools. Under existing enabled app-control permission, each fixture received
one stop, one start and one restart call; readback observed exited after stop and running/app
probe healthy after start and restart. No fixture Compose was edited. BentoPDF container
health initially reported `starting` despite the application probe passing, later `healthy`;
the two signals are not interchangeable. This is live compatibility for the tested Compose
class, not universal support for all App Store formats or update completion evidence.

**Update gates still open:** `/v2/app_management/apps/upgradable` returned 200 with an empty
list after both native installs. Both fixtures are currently at their catalog images. That
limits genuine update mutation UAT; it does not demonstrate unsupported update APIs. No native
PATCH or forced old-version manipulation was performed. Fixtures remain installed while useful
for the remaining bounded update investigation. Baseline apps remain untouched. Current public
implementation mapping and supported older-version selection remain unresolved.

**Secondary future capability:** catalog discovery and official Compose retrieval are usable
through the observed supported UI; catalog install for these `type: compose` entries uses the
same documented Compose POST with explicit association metadata. A future store-install tool
would need trusted catalog selection, source/identity association and risk checks, not merely
rename the existing arbitrary-Compose installer. It is not implemented or approved in Phase 5.

### Phase 5 final verification and Outcome B (2026-10-09)

**Decision: defer exposing `update_app`, not declare upstream update unsupported.** The final
native-store Qwen task exhausted its iteration budget without writing its report. Hermes preserved
its handoff in profile scratch, reviewed the useful first-party leads, and rejected unsupported
claims about current CasaOS revision equivalence, v3 service ownership and force bypassing store
target resolution. No child conclusion alone determines this disposition. The earlier interrupted
runtime-mapping evidence also did not establish the implementation shipped by VM v1.7.1.

**Additional decisive primary sources:**

- Current official [store migration guide](https://www.zimaspace.com/docs/developer/app-store-v1-v2-migration),
  read in a real browser after the extraction backend failed, describes canonical `x-casaos.id`,
  static `store.json`/`index.json`, version metadata and incremental catalog updates through
  `content_hash`. It preserves legacy store artifacts for old clients. Catalog refresh/version
  display does not specify installed-app mutation, configuration effects or completion. No supported
  older-version install selector was established by that guide or the inspected normal UI.
- First-party [zimaos-schema README](https://github.com/IceWhaleTech/zimaos-schema/blob/8be936a609080c2b0760ea06d94bfe235e04bbee/README.md)
  and [submodules](https://github.com/IceWhaleTech/zimaos-schema/blob/8be936a609080c2b0760ea06d94bfe235e04bbee/.gitmodules),
  independently retrieved at `8be936a609080c2b0760ea06d94bfe235e04bbee`, identify
  `ZimaOS-AppManagement` Go types as the schema source. The public tree pins its generator
  gitlink to `5bc55c2d21073c26edba1b321feab82a89c06714`; its implementation was not available
  from the public repository lookup. This is not a proven VM build mapping.
- The pinned [v2 schema scope and field status](https://github.com/IceWhaleTech/zimaos-schema/blob/8be936a609080c2b0760ea06d94bfe235e04bbee/schema/zimaapp/v2/README.md)
  explicitly deprecate `store_app_id` in favor of canonical `id` and `is_uncontrolled` without
  replacement. General Compose makes the extension/id optional; repository submissions require
  canonical id. The scope expressly excludes install/update override behavior, OpenAPI contracts,
  runtime validation and legacy DTOs. These are published schema facts, not proof that v1.7.1
  has abandoned the legacy API, nor an update-eligibility predicate for this MCP implementation.
- The pinned [deployment guide](https://github.com/IceWhaleTech/zimaos-schema/blob/8be936a609080c2b0760ea06d94bfe235e04bbee/docs/deployment/application-deployment.md)
  and [porting guide](https://github.com/IceWhaleTech/zimaos-schema/blob/8be936a609080c2b0760ea06d94bfe235e04bbee/docs/porting/application-porting.md)
  require application-specific persistence/migration/upgrade review and actual device verification.
  They do not publish the missing installed-app update mutation/override/result contract. No
  inaccessible code or source from the historical MCP repository was used.

**Answers to the core update questions, with scope:**

| Question                    | Verified evidence and remaining limit                                                                                                                                                                                                                                                                                                                                  |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Eligible app classes        | Native community and official `type: compose` fixtures work with existing management. No genuine native transition established update eligibility. A forced associated Custom Compose fixture transitioned; that does not authorize ordinary or forced updates for all imports. Neither origin nor eligibility can be inferred solely from mutable association fields. |
| Upgradable list             | Documented `GET /v2/app_management/apps/upgradable` returned 200 and an empty list before and after native installs. Legacy source describes `idle`/`updating`; no live positive entry/state transition was observed.                                                                                                                                                  |
| Target selection            | Legacy source resolves registered store Compose and corresponding service images, not a caller-selected version/channel. The custom forced fixture reached that catalog target. Current native version/content-hash semantics and rolling-tag behavior are not established by this observation.                                                                        |
| Mutation                    | Public legacy spec/SDK: `PATCH /v2/app_management/compose/{installed-id}`, no body, optional `force`. Explicit false guards availability in inspected source and gave a no-op on the differently pinned uncontrolled fixture. No current native positive mutation was tested; no dry-run or supported override contract was established.                               |
| Acceptance/result           | Legacy and custom observations distinguish no-op from asynchronous acceptance. HTTP 200 is not completion. Exact current native success/error normalization remains unverified; never fabricate response fixtures from an unpersisted phrase.                                                                                                                          |
| Completion                  | Installed Compose, containers, application health and discovery support read-only observation. Earlier custom transition showed Compose already changed while the container still used the old image. An empty list or `idle` is not a success receipt; failure can also clear the updating marker.                                                                    |
| Changed fields              | The earlier custom test changed Compose/container image and preserved selected markers/port/association. Native image/version/update/task/metadata transition effects are unverified. Restart/health alone is not evidence of update success.                                                                                                                          |
| Identity/config/storage     | Selected custom fixture identity/environment/label/port fields survived. Native fixtures had no volumes; no native update was performed. No universal settings, generated Compose or persistent-storage guarantee is established.                                                                                                                                      |
| Store versus Custom Compose | Tested native installations share the documented Compose POST/control plane. Mutable `id`/`repo_id` and resolvable catalog distinguish these snapshots but are not an immutable native-origin receipt. No supported universal update-class boundary was verified.                                                                                                      |
| Rollback                    | Inspected legacy source has bounded restore attempts with known failure limitations, not guaranteed rollback. No explicit rollback endpoint or safe data/migration guarantee was established.                                                                                                                                                                          |
| Ambiguous outcomes          | Observe through existing supported reads without mutation retries. Observation can establish specific image/health facts, not necessarily whether the native update job succeeded. No new positive native ambiguous-outcome UAT was possible.                                                                                                                          |

**Candidate investigation and decision rationale:** registered catalog candidates were inspected;
unsafe socket-exposing candidates were excluded. Two safe genuine current-version fixtures were
installed through normal UI. Both matched current catalog images and remained absent from the
upgradable list. The official details exposed a current version/history entry, not an older-version
install control; no current supported version-transition selection was established. No native
fixture was made artificially old by editing Compose, host state or Docker. Accordingly, genuine
native update/permission UAT was not performed. An empty candidate list alone would not preclude
Outcome A if a sufficiently clean current contract were independently verified. Here the ordinary
controlled native target/effects contract, app-class boundary and response/observation semantics
remain insufficiently established despite the public legacy operation and narrow custom transition.
Exposing force, inferring binary identity or pretending edit/recreate is update would cross the
approved safety boundary. Outcome B follows from those combined gaps, not from baseline 404s.

**Exact reopening evidence:** upstream version-applicable official API documentation or a shipped
implementation mapping for eligible classes, installed-ID versus canonical store/repo identity,
guarded target selection and configuration/storage effects; accepted/no-op/failure and practical
completion semantics (including stated rollback limits); followed by a genuine supported disposable
update candidate/transition. A vendor-supported old-version/channel selection or a naturally stale
native app could supply that candidate. Later implementation must retain independent default-off
`ALLOW_APP_UPDATE`, meaningful risk boundaries, one mutation attempt and read-only reconciliation
without automatic retry. No rollback guarantee is demanded where upstream honestly provides none.

**Cleanup:** one existing MCP uninstall request per native fixture, with
`delete_config_folder=false`, returned accepted/pending. Subsequent supported Compose enumeration
confirmed both `big-bear-it-tools` and `bentopdf` absent, with exactly the original two IDs remaining.
No unrelated app or additional persistent path was deleted. The earlier custom fixture was already
cleaned up separately. Native catalog installation remains a future logical capability requiring
trusted catalog selection/association; no distinct store-ID mutation was verified for the tested
entries and no universal equivalence with arbitrary Compose import is claimed.

### Post-PR24 retained native fixtures and Phase 5 hold state

**Lifecycle correction:** PR #24 was a valid, accepted research/documentation milestone,
squash-merged at `8cd3c2e87638716deea9c178450695ebca6f251a`. Outcome B / DEFER remains the
current implementation decision; Phase 5 itself remains active and **ON HOLD**, not completed.
The earlier temporary-fixture cleanup and all preceding evidence remain historical facts.
After that merge, the manager authorized long-lived genuine native App Store fixtures in the
authorized disposable VM. They are intentionally retained specifically for future natural native
update UAT. None currently has a naturally available update; supported upgradable discovery was
empty. No update mutation or manufactured older version was used to create transition evidence.
Fixture identities, versions, images, ports and configuration remain in the existing local scratch
checkpoint only; no App Store application YAML is vendored here.

**Observed UI/API behavior, secondary to update scope:** the additional tested native
Compose-class installation flows corroborated and strengthened the earlier observations:

1. Trusted catalog/detail GET through
   `/v3/app_store/hub/repo/{repo_id}/app/{catalog_id}`.
2. Architecture-appropriate catalog Compose GET through the registered-repository proxy
   `/v3/app_store/repo/proxy/{repo_id}/apps/{catalog_id}/{compose_file}`. Do not assume a
   single generic filename or image representation: an architecture-specific catalog document
   may pin a digest while management catalog Compose returns the corresponding tag.
3. Catalog YAML plus canonical association metadata, including `x-casaos.id` and
   `x-casaos.repo_id`, submitted by the ordinary Install control.
4. Exactly one supported mutation per installation:
   `POST /v2/app_management/compose?dry_run=false&check_port_conflict=true&uncontrolled=false`.
   Both returned HTTP 200 with `app is being installed asynchronously`; subsequent installed-app,
   container and application-health reads established completion, not the acceptance response.
   Installed association metadata and catalog retrieval remained observable afterward.

No distinct native store-install mutation API was observed for these Compose-class flows.
Mutable association metadata remains insufficient by itself to prove native origin; the observed
ordinary UI installation history establishes origin for these tests.

**Architectural implication, not product authorization:** current
`install_app_from_compose` shares the fundamental supported Compose POST and preserves supplied
YAML (`src/zimaos/client.ts`, `installComposeOnce` / `installOnce`). It does not currently resolve
trusted catalog sources/association and omits the UI's explicit `uncontrolled=false` option.
Omitted-option equivalence was not established, and no duplicate MCP installation was made to
test equivalence. For the tested Compose-class apps, native installation appears to need only a
bounded extension/thin store-aware frontend over the existing install path: trusted catalog and
architecture selection, canonical association preservation and explicit native request options,
while retaining permission, preflight, duplicate prevention, meaningful risk approval and one-shot
asynchronous-install boundaries. A future `install_app_from_store(app_id)` is plausible, but is
not authorized for implementation here. This does not imply universal native equivalence for
arbitrary user-provided Compose or support for untested App Store classes.

**Resume, not reopen:** Phase 5 resumes from preserved evidence when a genuine naturally
available native App Store update appears on a retained fixture, or new version-applicable
authoritative upstream evidence sufficiently closes the remaining contract gaps. Current exact
native update target/effects/class/result semantics still need verification and genuine transition
evidence before shipping. Keep `update_app` and `ALLOW_APP_UPDATE` unshipped meanwhile; do not
expose `force=true`, substitute edit/reinstall, infer success from async acceptance or automatically
retry an ambiguous mutation. No new App Store capability or later phase is authorized by these
secondary installation observations.

## Phase 6 — native catalog installation research (2026-10-10)

Phase 6 is separately manager-authorized; Phase 5 remains ON HOLD / Outcome B DEFER.
No update investigation/mutation or retained-fixture reconfiguration is part of this pass.
Current disposable candidate identity, YAML and VM baselines stay in local scratch only.

### Public evidence and parent verification

Qwen produced a substantial bounded official-source evidence table in local scratch. Hermes
independently verified the decisive current catalog protocol documentation and running API reads.
The child report incorrectly dates its fetches 2026-10-12 and contains hypotheses about generic
Compose selection; those are not accepted facts. Parent verification occurred on 2026-10-10.
No available public v3 OpenAPI spec was established; live request observations are attributed
as observations, not a fabricated specification or binary-to-legacy-source equivalence.

- Official [build-output documentation](https://www.zimaspace.com/docs/developer/app-store-build-output)
  (page updated 2026-09-22, independently read in browser) defines `index.json`, canonical ID
  from source `x-casaos.id`, advertised architectures, current version metadata and generated
  generic/architecture-specific Compose files. Built Compose is a transformed catalog artifact,
  not source YAML; metadata and runtime fields have different representations.
- [Compose metadata](https://www.zimaspace.com/docs/developer/app-store-compose-x-casaos)
  and [repository structure](https://www.zimaspace.com/docs/developer/app-store-repository-structure)
  are the primary catalog documentation leads. Catalog `content_hash` is an incremental change
  signal, not a cryptographic guarantee of the exact selected Compose bytes.
- The previously pinned Apache-2.0
  [management specification](https://github.com/IceWhaleTech/CasaOS-AppManagement/blob/debfa317f0f996b91b43210e8d57799461388704/api/app_management/openapi.yaml)
  documents application/YAML Compose POST, dry-run, port checking, deprecated `uncontrolled`
  and architecture info. Its legacy appstore registry is not the current v3 repo identity source.

### Fresh read-only native UI/API observations

On the authorized disposable VM, Hermes observed the normal UI's network requests without
installing a candidate or changing repository registration:

| Supported observed operation                                            | Verified fields and implication                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /v3/app_store/repo`                                                | `{data:[...]}` includes registered repository `id`, `enabled`, protocol `version`, transport and source metadata. Current v2 HTTP catalog and legacy v1 ZIP entries coexist. Use the exact enabled registered ID; do not derive IDs from URLs or legacy numeric appstore IDs. Never return source URLs or credential-bearing query data to callers. |
| `GET /v2/app_management/info`                                           | Bare `{architecture}` on this runtime, not a `{data}` envelope. Current observed architecture is amd64. No service revision mapping is inferred.                                                                                                                                                                                                    |
| `GET /v3/app_store/hub/app/search?q=...&locale=...&page=1&page_size=60` | Results carry canonical `id`, `repo_id`, `type`, title, architectures and current version; pagination and per-repo status are separate. Display names are not stable unique selectors.                                                                                                                                                              |
| `GET /v3/app_store/hub/repo/{repo_id}/app/{app_id}?locale=...`          | `{data:{...}}` identifies matching app/repo and `type: compose`; `source.compose_arch`, `compose_path`, `compose_url`, and `compose_architectures` identify the server-selected architecture variant. No caller-selected history/version/force is needed.                                                                                           |
| `GET /v3/app_store/repo/proxy/{repo_id}/apps/{app_id}/{compose_file}`   | Opening an unsubmitted settings preview fetched the detail-selected `docker-compose.amd64.yml`; retrieved image is digest-pinned. This corrects the child hypothesis that generic/tag Compose was necessarily submitted. The preview is not a real Install request or proof of submission-byte equality.                                            |

The retrieved current catalog Compose has an explicit local project `name` and canonical
`x-casaos.id`, but no `x-casaos.repo_id`. Earlier actual ordinary UI mutations verified addition
of the selected registered repo ID. Preserve canonical app ID and add only this deterministic
repo association internally; incompatible preexisting association must fail closed. Analyze,
dry-run, approve and submit the exact final transformed bytes, not the downloaded document's hash.
Do not copy frontend settings-form reserialization; that preview differs from raw catalog YAML.

One non-persistent POST of a candidate with only that association added, using
`dry_run=true&check_port_conflict=true&uncontrolled=false` and `Content-Type: application/yaml`,
returned HTTP 200 with a message-only envelope. Local parser/analyzer found no elevated risks
in the same candidate. No real install POST was made in this research checkpoint.
Earlier recorded ordinary native installs establish the real query with `dry_run=false` and
the exact message-only asynchronous acceptance; completion still needs separate readback.

### Current bounded implementation direction and remaining checks

Use an explicit pair of registered repo ID and canonical app ID, not a name or caller URL.
Initially restrict to enabled v2 HTTP repositories and advertised Compose entries whose detail
selects a supported matching architecture and an app-scoped Compose path. Legacy v1/special
classes and malformed/ambiguous metadata fail clearly; this is not universal store compatibility.
The server resolves through its configured ZimaOS origin and registered-repo proxy only, never
follows catalog/caller external URLs or silently falls back to arbitrary downloads.

Remaining before shipping: normalization/adversarial tests, exact final-content approval and
intent binding, installed association/name conflicts, serialized reservation across both install
surfaces, controlled one-shot POST, bounded conservative completion observation, live disposable
install/duplicate/cleanup UAT and full gates. No cross-process atomicity or rollback guarantee.
Do not register extra stores or duplicate-install retained fixtures merely to probe collision rules.

### Implemented contract and disposable live verification (2026-10-10)

Parent-only continuation implemented the accepted resolution chain and strict identity-only MCP
surface; no further child work or frontend/historical-MCP source inspection was used. Current
official catalog metadata/build-output documentation and the attributed current-runtime observations
above remain the sources for v3 selection/proxy semantics. No public v3 OpenAPI or binary-to-legacy
implementation mapping is newly claimed.

The previously pinned management OpenAPI specifies supported installed YAML retrieval at
`GET /v2/app_management/compose/{id}` with `Accept: application/yaml`. Native preflight now scans
at most 128 supported installed identities and projects only canonical `x-casaos.id` / `repo_id`
inside the typed client, rejecting opaque, alias/merge-built, malformed or unreadable association.
Unrelated interpolated credentials never enter the projection; credential-bearing public YAML reads
still reject. Whole-body byte/time/encoding bounds and redirect rejection apply to both reads.
Canonical ID conflicts block even when project/repository differs; no update semantics are inferred.

Final associated bytes are deterministic, parsed/analyzed and sent unchanged to both native dry-run
and real install. The fixed native request is
`POST /v2/app_management/compose?dry_run=false&check_port_conflict=true&uncontrolled=false`,
`Content-Type: application/yaml`; dry-run changes only `dry_run=true`. Modern approval binds exact
UTF-8 content, operation, selection, intended name, target, fixed options and risk policy/disclosure,
then re-resolves before consuming single-use state and sending one mutation. Generic installation
and risky legacy fail-closed behavior remain independently regression-tested.

Live authorized VM UAT used a separate benign current catalog fixture; identity/version/images/
ports and detailed evidence remain local-only. No Phase 5 fixture was used or modified. One first
install was accepted, but the scratch harness incorrectly treated the `list_apps` `{apps:[...]}`
envelope as an array and therefore did not assess completion. It performed supported cleanup and
verified absence/baseline restoration. The user explicitly authorized one fresh corrected lifecycle
after that cleanup; this was not retrying an accepted/uncertain mutation.

The corrected lifecycle verified registered repository/current architecture resolution, canonical
final association, zero-traffic disabled permission, explicit controlled dry-run and one real native
MCP install with byte fingerprints matching the final source. Immediate output was asynchronous
acceptance with pending reconciliation. Separate bounded later MCP reads observed running containers,
read installed canonical metadata, freshly resolved the catalog pair, exercised app/system/health/
Compose/container reads and denied a duplicate without a second real POST. One supported uninstall
used `delete_config_folder=false`; subsequent reads proved fixture absence and restored preexisting
IDs/status/health/association/retained-fixture Compose fingerprints. The Phase 5 local checkpoint
remained byte-identical. Neither running nor health alone proves an overall transaction guarantee.

Each of the two explicitly authorized isolated lifecycles used one install POST and one uninstall;
there was no mutation retry, force/update or dangerous elevated-risk live fixture. Elevated-risk,
changed content/selection, replay, cross-operation and legacy cases passed mocked/local authenticated
HTTP tests. Full mocked suite: 641 tests / 35 files; complete local build/type/lint/format/Docker/
deployment-Compose/privacy/diff gates passed. Arm64 and unsupported/error neighborhoods are mocked;
live execution verified the available amd64 VM only. No image/release publication is part of Phase 6.

## Phase 7 — read-only App Store discovery research (2026-10-11)

### Sources and evidence boundary

Parent reverified current official
<https://www.zimaspace.com/docs/developer/app-store-build-output> (page updated 2026-09-22).
It documents generated listing identity/title/tagline/category/version/attribution/architecture
fields and descriptive/optional release-note metadata. Locale-resolved listing titles are strings;
architecture labels describe advertised variants. Catalog version/content hashes do not establish
installed update availability or exact installation eligibility. No implementation code was copied.

The Phase 6 current-runtime catalog observations above and new supported API reads on the authorized
VM supply the v3 HTTP contract. The published management OpenAPI remains a source for management
operations, not an invented v3 search specification. No new public v3 OpenAPI is claimed. Local-only
research checkpoints hold raw responses; catalog/fixture identities and VM connection data are not
duplicated here. All reconnaissance used GETs except the existing supported login POST.

### Verified supported reads

| Operation                                                                    | Current observation and implementation implication                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /v3/app_store/repo`                                                     | Registered enabled v2 HTTP and legacy v1 ZIP entries coexist. Reuse Phase 6 normalization; exclude legacy/disabled/unsupported repositories and never derive identities from URLs.                                                                                                                                                                                                                                                                   |
| `GET /v3/app_store/hub/app/search?q={text}&locale=en_us&page=1&page_size=60` | Unwrapped `data` is an array of catalog entries. Outer envelope contains `pagination` (`page`, `page_size`, `total`, `total_pages`), `query`, and `status.repo` (`failed`, `succeeded`). The existing envelope helper discards outer metadata, so discovery transport must preserve and validate the bounded raw envelope.                                                                                                                           |
| Same search with `repo_ids={registered-id}&types=compose`                    | Trusted repository/type filters are acknowledged in `query.repo_ids`/`query.types`; locale resolves to `en_US`. Comma-separated filtering was separately verified with two currently registered IDs, echoed as two array elements with matching success-status IDs. This tests filter parsing, not authorization of legacy v1 repositories for the product. The server-reported query must not be treated as caller-selected URL/architecture input. |
| Same search with empty `q`                                                   | HTTP 400. Do not claim empty-query browsing support; require bounded nonempty search text rather than inventing a browse endpoint.                                                                                                                                                                                                                                                                                                                   |
| `GET /v3/app_store/hub/repo/{repo_id}/app/{app_id}?locale=en_us`             | Exact returned `id`/`repo_id` matches a search pair; `type` is `compose`. Current string fields include title, version, tagline, category, description, author, developer and release_note; architectures are a string array. Optional metadata availability for other entries must be normalized conservatively, not fabricated.                                                                                                                    |

Search entries additionally include ranking/highlight and source asset metadata. Exact details also
contain source/Compose paths and URLs, environment/port/volume configuration and other fields.
Discovery projects only its explicit bounded identity/display allowlist; none of those configuration,
source URL or raw Compose fields are public outputs. No Compose proxy request is needed for discovery.

The recon used an exact benign search/detail pair, cross-checked important display fields and
advertised architectures, then reread the supported application inventory. Before/after inventory
was byte-equivalent as parsed data; the guarded fetch recorded zero non-authentication mutations.
This establishes read-only research, not final MCP UAT or broad installed-state semantics.

### Chosen bounded implementation implications

The proposed public query is required nonempty text (maximum 256 code units); optional limit is
an integer 1–50, default 20. Fixed English locale and server-internal trusted repo/type filtering
avoid caller-controlled URLs/options. Read at most five 60-entry upstream pages, validate identity,
metadata and pagination, sort exact repo/app pairs deterministically within that bounded relevance
window, and report truncation instead of promising a complete catalog. Details require the same
canonical pair and fresh registered/enabled supported repository evidence as Phase 6.

Allowlisted strings/collections must be bounded, optional absence must remain absence, and configured
credential reflection must fail closed. Advertised architectures do not imply that all installer
checks would pass. Installed state, compatible flags, asset/homepage URLs, sizes/dependencies and
update detection are omitted rather than guessed or obtained through unrelated installed configuration.
Existing Phase 6 resolver, selected-path checks, approval and installation behavior remain unchanged.

The verified search uses upstream fuzzy/relevance semantics: even unfamiliar nonempty text can
produce broad matches, so discovery must not invent an exact substring-match guarantee or claim that
an unfamiliar query necessarily returns no results. A broader read confirmed a 60-row page with
integer total/page-count metadata. Per-repository status lists the requested successful IDs and
an empty failed collection in the observed success cases. Mocked failures must remain fail-closed.

### Implemented and verified acceptance

Typed orchestration and exactly two read-only MCP registrations are complete. Parent-executed
mocked negative/regression gates passed: 741 tests across 41 files, including unchanged Phase 6
installation behavior and a RED-to-GREEN Unicode percent-encoded credential-screening regression.
Authenticated compiled HTTP MCP UAT discovered 18 tools, searched a real benign catalog entry,
resolved its exact pair and matched normalized direct supported API detail fields. All mutation
flags were disabled; guarded transport recorded zero non-authentication mutations and unchanged
installed-app inventory. No app installation or fixture change was needed or performed. Installed
state/update availability/compatibility are not public discovery claims; see STATUS for delivery.

## Phase 8A — initial read-only characterization (2026-10-11)

The manager authorized system resources and OS-update reads, excluding network diagnostics,
Files and Phase 5 app updates. The baseline MCP deployment's supported Compose image projection
matched the exact published v0.3.0 digest; no VM reconfiguration was performed.

### Sources and current-runtime evidence

- Current official [API Explorer](https://www.zimaspace.com/docs/developer/openapi-live-preview),
  read in a real browser (page updated 2026-09-22), lists ZimaOS v1/v2, local-storage v2 and
  Installer OTA API families. Its linked `IceWhaleTech/IceWhale-OpenAPI` repository still returns 404. This missing source is not proof of unsupported runtime APIs.
- Apache-2.0 official [CasaOS v1 routes](https://github.com/IceWhaleTech/CasaOS/blob/0d3b2f444ec0193193cf03eef6d43c6e35b0183e/route/v1.go),
  [utilization handler](https://github.com/IceWhaleTech/CasaOS/blob/0d3b2f444ec0193193cf03eef6d43c6e35b0183e/route/v1/system.go)
  and [system service](https://github.com/IceWhaleTech/CasaOS/blob/0d3b2f444ec0193193cf03eef6d43c6e35b0183e/service/system.go)
  corroborate authenticated `GET /v1/sys/utilization`. They describe aggregate sampled CPU
  percent, memory byte counters and rounded percentages, but do not establish the VM's exact
  binary revision. Legacy temperature returns zero on missing sensor/read evidence, so a
  current observed zero cannot safely be reported as a measured healthy temperature.
- The running VM's public UI assets identify generated GET wrappers for `/v1/sys/utilization`,
  `/v2/local_storage/storage/stats`, `/v2/local_storage/storages`, and
  `/v2/installer/release/current`, `/release/latest`, `/status`, `/beta-subscription`.
  These are attributed current-runtime route observations, not a new public OpenAPI specification
  or permission to reuse frontend implementation code. Private scratch preserves captured assets
  and bounded API responses. No historical MCP source was accessed.

### Bounded authenticated reads

One guarded probe permitted only eight explicit GET paths and the existing login POST;
observed traffic: eight GETs, one authentication POST, zero non-authentication mutations.
On the v1.7.1 VM:

- Utilization returned `{success:200,message,data}`. `data.cpu` includes numeric aggregate
  `percent`, `num` and `temperature`; `mem` includes byte `total`, `used`, `available`, `free`
  and numeric `usedPercent`. `sys_disk` has byte `size`, `used`, `avail` and boolean `health`.
  The combined upstream response also contains network counters; they must be discarded, not
  exposed or used to add Phase 9 functionality. CPU power and GPU data are outside the chosen
  initial metric evidence. Missing/error values must never become zero or healthy defaults.
- Storage stats returned a bare object with string `sys_disk`/`sys_usb`; storage listing returned
  a bare array with `extensions.size`, `used`, `health` and unrelated paths/display metadata.
  Pool-health meaning, temperature reliability and storage sampling semantics remain unresolved;
  no RAID/storage mutations or filesystem reads occurred.
- Installer current/latest each returned `{data:{version,code,important,release_note,background}}`.
  Both reported version `1.7.1`. Status returned `{data:{status:"idle"},message:"idle"}`;
  beta subscription returned `{data:{status:"disabled"}}`. No positive update transition,
  installation progress or failure response was generated. Current UI update-wall handling
  recognizes `installing` and `installError`, and a `restarting` message; its displayed progress
  is a step-based approximation, not verified measured progress.

### Still to verify before public contracts

Fix bounded projections and malformed/error behavior, CPU sampling caveats, storage scope and
health meaning. Independently verify OS availability/channel/status semantics before claiming
an available update, no-update conclusion or completion. Unequal version strings alone are not
an eligibility guarantee. This checkpoint is research, not completed Phase 8A implementation/UAT;
no new tool, system mutation or app-update capability is claimed.

### Resumed contract review — supported notice and bounded projections

Parent inspection of the preserved current-runtime generated Installer wrapper independently
verified `GET /v2/installer/web/notice` and its exact `NoticeOKData` enum:
`no-update | normal-update | important-update | force-update`. A guarded authenticated GET
returned `{data:"no-update"}` (one GET, one login, zero non-authentication mutations). This closes
the child's missing-path/shape finding; its speculative candidate paths and version-based
conclusion are not accepted. Source context is the official API Explorer above plus the running
v1.7.1 public generated wrapper, not an invented public source revision or copied implementation.

The same wrapper verifies `GET /v2/installer/status` enum `idle | installing | installError`
and `GET /v2/installer/beta-subscription` enum `enabled | disabled`. Together with the already
verified `GET /v2/installer/release/current` and `/release/latest` envelopes, these are the five
fixed GETs used by `get_os_update_status`. The returned availability boolean is explicitly the
notice's report only, not independent eligibility. No check/refresh/reset/subscription/install
route is called. Raw notes/background/messages and approximate UI progress are discarded.
Unknown enum, malformed version/envelope or explicit failure fails closed. Version strings have
a conservative 64-character ASCII three-component/prerelease grammar and configured-secret guard.
No positive transition, beta eligibility, progress or completion guarantee is established.

`get_system_resources` uses only `GET /v1/sys/utilization`, with explicit numeric field mapping:
`cpu.percent/num` to utilization/logical processors; `mem.total/used/available/free/usedPercent`
to memory counters; `sys_disk.size/used/avail` to system-filesystem counters. The pinned official
service above supports sampled CPU and distinct available/free memory; percentages are rounded.
Individual counters cannot exceed a supplied total; missing totals are not invented. No exact
percentage-to-byte ratio or total-minus-used equality is imposed. Zero remains valid numeric
evidence, but unverified temperature and health are excluded. The broader local-storage endpoints
were research only and are not used by product code; no paths/pool identities are returned.

Each diagnostic GET uses the existing bounded authenticated transport: 64 KiB total-body limit,
strict UTF-8/JSON, whole-body timeout, redirect denial, normalized errors and at most the existing
single read-only reauthentication retry. Sequential OS reads are not an atomic snapshot.
Both public tools require normal MCP auth, reject extra inputs, and work with all mutation flags
disabled. Preserved health maintenance still derives version from canonical package metadata.

### Exact local production-artifact read-only acceptance

The non-root Docker development artifact was exercised through authenticated Streamable HTTP
against the authorized VM, with a deny-by-default relay permitting only fixed supported GETs and
login. Both diagnostic outputs matched independently written field projections from the actual
responses served to that artifact (not two uses of the product normalizer or a later changing
CPU sample). Live notice/status were `no-update`/`idle`; no positive update/failure transition
was manufactured. Four protected applications retained inventory/status, health/container state
and supported interpolated-Compose fingerprints. Final pass: 36 GETs, two auth POSTs, zero
non-authentication mutations or unexpected requests. Existing reads/default-off denial and
ready/degraded health version semantics passed. Local test container, relay and temporary env
file were cleaned up; the VM configuration and retained Phase 5 fixtures were not changed.

## Phase 8B — reviewed source leads and read-only contract checkpoint (2026-10-11)

### Parent verification and corrections to delegated research

The bounded public-source worker returned a scratch evidence report; it is evidence, not an
accepted implementation contract. The execution used 18 reported calls and about 24 minutes,
exceeding the requested eight-minute bound. No tracked edits or live VM work were delegated.
Parent independently verified the decisive pinned primary sources and corrected two material
inferences: a binary schema does not mean text, and the CasaOS core specification does not use
the ZimaOS base URL.

- First-party CasaOS revision `0d3b2f444ec0193193cf03eef6d43c6e35b0183e` specifies
  `GET /health/logs` under **`/v2/casaos`**, returning `application/octet-stream` with binary
  schema and no selector, pagination or line bound. Its handler builds a ZIP of service logs;
  this is not a bounded plain-text log read. No frontend/backend code is copied into the product.
  Sources: [specification](https://github.com/IceWhaleTech/CasaOS/blob/0d3b2f444ec0193193cf03eef6d43c6e35b0183e/api/casaos/openapi.yaml),
  [handler](https://github.com/IceWhaleTech/CasaOS/blob/0d3b2f444ec0193193cf03eef6d43c6e35b0183e/route/v2/health.go).
  The first-party repository is Apache-2.0; its pinned LICENSE was retrieved.
- A legacy community specification names `/v2/zimaos/health/logs`; this is a compatibility
  research lead only, not current first-party authority or licensed implementation input.
  Source: [legacy source revision](https://github.com/DeniskaAbr/IceWhale-OpenAPI/tree/171ff461ce14ee36f59f9de4cc37dc2a1725bad3).
  The parent has not established equivalence between either source revision and the current VM.
- First-party Apache-2.0 MessageBus revision `ba87168fcfa4ac5ff7a114f66a139eb5fe427646`
  specifies `GET /v2/message_bus/ysk`: a displayable card list, not arbitrary event history.
  Its pinned specification matches the worker's saved copy. The handler/service read the card
  repository without marking read or deleting cards. No read/unread field is documented;
  absence of such a concept is not proof about every shipped backend's side effects.
  Short-notice cards are expressly not stored by this source's upsert path, so this list is
  not a complete notification feed. Event-type registry reads describe types, not occurrences.
  Sources: [specification](https://github.com/IceWhaleTech/CasaOS-MessageBus/blob/ba87168fcfa4ac5ff7a114f66a139eb5fe427646/api/message_bus/openapi.yaml),
  [handler](https://github.com/IceWhaleTech/CasaOS-MessageBus/blob/ba87168fcfa4ac5ff7a114f66a139eb5fe427646/route/ysk.go),
  [service](https://github.com/IceWhaleTech/CasaOS-MessageBus/blob/ba87168fcfa4ac5ff7a114f66a139eb5fe427646/service/ysk.go).
  Card types/render types and content titles are documented; actual current nonempty card
  semantics and privacy-safe projection remain unverified. WebSocket/Socket.IO delivery is a
  separate subscription model, not an established stateless history-read contract.

### Current-runtime observations, not feature acceptance

A bounded deny-by-default authenticated probe permitted only the two exact candidate GETs and
the existing login POST. `/v2/zimaos/health/logs` returned HTTP 404; `/v2/message_bus/ysk`
returned HTTP 200 with `{data:[]}`. A separate guarded probe of the exact first-party
`/v2/casaos/health/logs` route also returned HTTP 404. Combined authenticated counts:
three GETs, two authentication POSTs, zero
non-authentication mutations and zero unexpected requests. No applications or retained fixtures
were changed. These are research observations, not product MCP UAT or full fixture-preservation
acceptance. A single 404 does not prove that ZimaOS lacks system logs; an empty card list does
not prove that notifications are unavailable or meaningful.

Preserved public v1.7.1 generated API wrappers independently include `getYskCard` with GET `/ysk`;
the inspected system wrapper and Settings dialog contain no established system-log read route.
The Settings dialog was fetched via two unauthenticated same-origin public GETs, without UI
interaction or state changes. This bounded asset inspection is not exhaustive API discovery.

### Research gate at handoff, subsequently resolved by manager disposition

No current supported bounded system-log source has been established. The legacy path failed on
the current VM, and the exact first-party CasaOS path also returned 404; its source describes
an archive under a different base.
Do not replace this gap with arbitrary host paths, shell, Docker access, invented query selectors
or binary-as-text output. Version-applicable authoritative route/format/bounds evidence is needed
before fixing the public system-log contract. The notification card route is reachable, but
meaningful current-card semantics, incomplete-feed labeling and secret-safe fields still need
review before choosing a small card-list capability or an explicit notification defer. No new
MCP tool, public notification/log contract or Phase 8B implementation is claimed here.

### Manager-accepted Phase 8B disposition (2026-10-11)

The manager accepts the evidence and completes Phase 8B as a researched mixed DEFER / NO-GO
result, not a runtime feature delivery. System logs are **DEFERRED** until authoritative
version-applicable ZimaOS evidence provides a supported bounded system-log API contract.
Neither current-route 404 is evidence that ZimaOS definitely lacks logs; the gap is this project's
verified contract, not a product failure. No `get_system_logs` is implemented.

Generic notifications are **NO-GO unless future authoritative version-applicable evidence proves
a real supported meaningful generic notification surface exists**. The project found no evidence
of a generic persistent notification-history primitive suitable for a public MCP tool. Display
cards, UI banners, short/transient messages and toasts are not substitutes. Reopening requires a
concrete supported primitive with meaningful history/persistence, read effects and completeness
semantics, not a hidden-history inference from `{data:[]}`. No `get_notifications` is implemented.

Phase 8B adds zero runtime MCP tools and zero runtime permission flags; inventory stays 20.
No shell, SSH, journalctl, arbitrary/internal filesystem, guessed-route or Docker/host-control
fallback is authorized. Guarded probes remain research evidence; no additional feature UAT is
required. Following protected docs/research delivery, Phase 8C is next; do not reopen these
capabilities without genuinely new authoritative version-applicable evidence.

## Phase 8C — system-mutation contract research (2026-10-11)

### Reviewed worker result and decisive parent corrections

The read-only worker left only an initialized scratch checkpoint, not a completed evidence
report. Its final response is a lead, not an accepted contract. Runtime metadata reports four
tool calls while the worker claims eight internal calls; this discrepancy is not resolved.
Parent did not accept the worker's claim that the preserved generated bundle lacks `/v1`:
direct bounded extraction establishes `/v1`, the required `state` argument, PUT
`/sys/state/{state}`, and enum values `restart`/`off`. Effective restart request:
**PUT `/v1/sys/state/restart`**, no request body. Shutdown/restore are not authorized tools.

Current-runtime evidence is the preserved v1.7.1 public generated wrapper
`vendor-api-system-DTFfJb9G.js` and Settings dialog `SettingsDialog-Cpgt0zUg.js`, with provenance
recorded in the Phase 8A/8B findings above. The Settings dialog invokes
`setSystemState("restart")` once and later polls user-service reachability; this demonstrates
the normal UI operation, not a guaranteed reboot-completion signal. No frontend implementation
is copied into the product, and frontend/backend revision equivalence is not claimed.

Separately, the licensed first-party CasaOS revision
`0d3b2f444ec0193193cf03eef6d43c6e35b0183e` registers PUT `/sys/state/:state` under `/v1`.
Its handler dispatches `restart` to reboot and returns HTTP 200 with a Result envelope whose
data is `The operation will be completed shortly.`. This is an acceptance lead, not proof that
the current ZimaOS backend returns the same envelope or completes a reboot.
Sources: [route registration](https://github.com/IceWhaleTech/CasaOS/blob/0d3b2f444ec0193193cf03eef6d43c6e35b0183e/route/v1.go),
[handler](https://github.com/IceWhaleTech/CasaOS/blob/0d3b2f444ec0193193cf03eef6d43c6e35b0183e/route/v1/system.go).
The pinned Apache-2.0 license was verified in Phase 8B. No legacy source is copied or ported.

### Installer mutation lead and unresolved safety semantics

The same preserved generated wrapper defines parameterless POST `/install` under
`/v2/installer`, i.e. POST `/v2/installer/install`, without a body. The Settings dialog calls
`installUpdate()` and navigates to the Update page on HTTP success. These facts identify an
actual UI mutation, not safe eligibility, selected release/channel, concurrency, acceptance,
rollback or completion semantics. Existing read-only notice/status observations do not fill
those gaps. No install/reset/subscription mutation was sent, no OS-update installation feature
is claimed, and no arbitrary host-control substitute is permitted.

No Phase 8C live mutation or UAT has been performed at this research checkpoint. Restart
implementation must use its fixed supported route and an independent default-off system
permission, send at most one write per invocation, never reauthenticate/replay after a mutation
response, and distinguish acceptance from unknown outcome and unverified completion. A
disconnect or timeout during reboot cannot safely be called a failed restart or retried.

### Restart integration and read-only artifact acceptance checkpoint

Parent rejected the implementation worker's broader success-only/phrase-only interpretation.
Observed failing regressions demonstrate the difference; corrected acceptance requires HTTP 200,
success exactly `true` or `200`, AND the exact sourced data phrase. All other post-dispatch
outcomes remain unknown. The status gate is opt-in to the existing bounded transport; unrelated
reads retain their behavior. Parent ran 843/843 mocked tests across 48 files, strict production/
test TypeScript and full local build/container/Compose gates successfully.

Exact local non-root Docker artifact passed guarded read-only MCP acceptance, including default-off
restart denial and 21-tool discovery. Independent resource/update projections and health version
passed; four protected application inventories/status/health/container and interpolated-Compose
fingerprints were unchanged. Counts: 36 GETs, two authentication POSTs, zero non-authentication
mutations or unexpected requests. This proves default-off/read integration, **not** positive
restart acceptance or completion. No restart/Installer mutation was sent. Current-runtime restart
reply/completion characterization remains pending; no repeated mutation is authorized merely to
make an ambiguous result look successful.

### Final OS-installation disposition — DEFER

Preserved evidence establishes only the parameterless UI request POST
`/v2/installer/install`, the read-only notice/status enums and approximate UI progress.
It does not establish actual install eligibility, selected target/version and beta-channel
interaction, concurrency/preconditions, the backend acceptance/error contract, reliable
progress/completion observation, reboot timing, failure/rollback behavior, data/configuration
effects or safe reconciliation of an ambiguous attempt. Notice availability is not eligibility;
idle is not completion. Therefore OS installation is DEFERRED under the conditional authorization.
No real installation is used to discover those semantics, no placeholder tool or `ALLOW_OS_UPDATE`
flag is shipped, and restart acceptance is independent of this defer.

Reopen only with authoritative version-applicable evidence closing those material semantics,
followed by a genuine applicable update on a suitable disposable VM and explicit safe live-UAT
coverage. Any future installer needs its own default-off grant and one mutation attempt without
ambiguous replay; no force/downgrade/URL/channel override or host-control substitute is authorized.

### Single positive restart and recovery evidence

The parent dispatched exactly one guarded restart through the authenticated local production
development image. Current v1.7.1 returned HTTP 200, keys data/message/success, numeric success
200 and the exact sourced asynchronous data phrase. The unchanged strict predicate returned
accepted, completion unverified and retrySafe false. No mutation replay or real OS installation
occurred. Two earlier harness preflight assertion failures sent zero PUTs; no post-attempt retry.

The original-token reachability monitor did not prove reboot duration or recovery: fresh login
was needed to verify the returned service. Separate supported reads confirmed ZimaOS recovery,
complete four-app inventory/status/health/container/Compose preservation and byte-identical retained
checkpoint. Native fixture fingerprints matched their retained checkpoint; preexisting MCP
configuration matched the accepted immediate baseline rather than its older release-era fingerprint.
The exact development MCP image recovered healthy/version 0.3.0 and 21-tool discovery including
restart; it ran locally outside the VM, not as a changed VM app. The older VM MCP health was ready,
but rejected the integration-file MCP token, so its authenticated discovery is not claimed.

Manager independently confirmed actual reboot via ZimaOS terminal uptime approximately four
minutes and `/proc/uptime` approximately 273–280 seconds. This supplied evidence is accepted and
separate from API acknowledgment, agent-observed recovery or a product completion guarantee.
No agent shell/SSH operation was used; the user is disabling temporary terminal access again.
Guarded traffic confirms one restart and zero unrelated app/configuration writes. Full final
mocked suite is 844 tests / 48 files; the final Docker build retains the tested local image ID.
The later comment-only clarification of 401 versus 403 changes the build bytes without changing
behavior; a separate final-image guarded read-only run passed the same diagnostic/health/schema/
21-tool default-off assertions, 36 GETs/two auth POSTs/zero mutations and four-app preservation.
No second restart was attempted. Manager explicitly accepts unchanged VM health plus exact local
development discovery for delivery, documenting the older deployment's authentication limitation.
