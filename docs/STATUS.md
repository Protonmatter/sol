# Sol status

The [My Sky planning candidate](rfcs/0012-my-sky-planning.md) adds an observer and
clock above the map, opt-in location storage, quick search and a peak-altitude jump.
It reuses validated event data. Physical-device and screen-reader review remain open.

The [current local readiness checkpoint](CURRENT_READINESS_20261107.md) records
the stage05 artifact and remaining release holds. The
[observation-led startup work](STARTUP_DEMAND_20261107.md) now passes separate
ten-cold/ten-warm hardware and normal-software-fallback campaigns, including
every task's unchanged 200 ms limit. Whole-driver software emulation still
exceeds that limit and remains held. Original observation IMG LCP p75 is
2,076 ms cold in both passing campaigns; accepted model/catalogue readiness is
measured separately and is slower. These are named local lab results.

The full browser/touch checks pass in all three modes, with combined runtime
line coverage of 97.67% for hardware and 97.66% for each software mode against
the unchanged 90% floor. Current local Linux ARM64 checks pass all 1,930 Node,
39 provider and 812 Python tool tests without skips; exact CI-scope Python
coverage is 91.02% across 54 modules. Each mode also passes 22 automated physical
rendering checks, including context restoration and close terrain. The initial
static JavaScript graph remains approximately 71 KB across 19 module URLs;
Research, My Sky and System load on intent. The approved Illustrative Earth,
original Sun image and numerical binaries are preserved.

Production, physical-device/manual/P00/scientific, cross-platform, hosted,
distribution and delivery acceptance remain separate open work. The task
paragraphs below retain their historical source cohorts; the checkpoint above
governs the aggregate current status. No local result grants publication.

The [catalogue recovery correction](CATALOGUE_RECOVERY_20261107.md) gives stars and
additional Moon data persistent availability states, 30-second logical deadlines
and an explicit Retry outside the inspector. Independent recovery, late-response
ownership and focus through navigation/tab visibility are verified in eight actual
browser cases. The final follow-up passes 1,633 Node tests per source/staged run,
native/software rendering, seven trusted-touch cases per backend, 24 experience
checks and 97.60% combined runtime line coverage. Controlled late-error/cleanup
negatives correctly reject acceptance; 31 focused cases pass on native Linux ARM64
Node 22. Catalogue-loader changes now invalidate the science fingerprint. Numerical
binaries, offline-critical roles, Illustrative Earth and licensing are preserved.
Source cohorts, earlier Sky/physical evidence and final documentation stay distinct.
Delivery artifacts must be regenerated before authorized publication. Performance,
scientific/manual/hosted/cloud acceptance and the broader goal remain open.

The [saved Sun startup correction](SUN_STARTUP_20261107.md) gives the pinned
observation its own early image lifecycle, capture/source metadata and retry.
The main application adopts already-ready, failed and pending requests. Four
actual-browser cases pass; an empty main entry is correctly rejected. All 16
application steps pass, including 1,602 Node tests per run, native/software
rendering, 24 experience checks and 97.58% combined runtime line coverage.
The final page-emulated diagnostic records image LCP at 4.184 seconds cold and
0.288 seconds warm versus 10.280/0.384 seconds before this pass. The proposed
2.5-second target and full controlled profile remain open. Offline catalogue
policy, Illustrative Earth and numerical binaries remain unchanged. The later
validation-tool correction and final documentation retain their own source
boundary; delivery artifacts must be regenerated before authorized publication.

The [approved development dependency correction](DEPENDENCY_SECURITY_20261107.md)
clears all eight npm advisory entries in the installed graph. The user authorized
one transitive development helper and scoped major-version overrides after their
isolated review. Current Node/coverage, source-delivery and native/software/Sky/
experience/physical checks pass. All 3,426 dependency-file hashes match the tested
prototype, including native Linux Node 22 execution scope. No application runtime
dependency, renderer, orbital data, numerical binary or science/UI fingerprint
changes. Source snapshots, the earlier high-only checkpoint and later documentation
remain distinct. Hosted/manual/release acceptance stays open; the goal is active.

The [TOP2013 08-big follow-up](TOP2013_PRECISION_20261106.md) improves the
System-view giant-planet data. The staged WASM passes all 109,900 retained sampled
checks at 3,925 model epochs; the largest vector residual drops from 6.4184″ to
1.5650″-equivalent, still distinct from a continuous accuracy bound. All 12 local
application and 21 native Linux steps pass, with 1,596 Node, 790 Python, 39 server
and 234 Rust cases in their declared suites. The original 16 ms raw p95 gate passes
at 12.6 ms under 4× slowdown; existing coverage floors pass. The delivered source
archive rebuilds byte-identical ephemeris WASM. Illustrative Earth and original
application MIT/Apache terms are preserved; the ephemeris retains its approved
component-LGPL scope. Historical failed attempts, source/document cohorts and
broader manual/hosted/release limits stay explicit. The goal remains active.

The [coordinate-pole correction](COORDINATE_POLES_20261106.md) prevents valid
zenith input from producing invalid Sky JSON. The original native/WASM failure
is reproduced; the corrected served worker publishes all 117 bodies and supports
selection of the overhead star. All 234 Rust tests pass on Windows and Linux;
fresh LLVM-reported Rust line coverage is 95.98% at the unchanged 90% floor.
The 12-step application campaign passes, including 1,593 Node tests per run,
native/software rendering, Sky, experience, detailed physical rendering and
97.58% web runtime line coverage. The new WASM passes all 109,900 retained sampled
reference checks at 3,925 model epochs. Its source archive rebuild is byte-identical.
Illustrative Earth, orbital coefficients, accuracy budgets and UI evidence status
are preserved. Source snapshots and broader release/manual limits remain explicit.

The [bounded bundle-loading correction](BUNDLE_TRANSPORT_20261106.md) gives model
data one 30-second transaction budget and cancels superseded loads. The original
can remain pending beyond 35 seconds; the final candidate reaches its deadline,
offers Retry in Solar research, preserves nine last-valid publication fields and
recovers through two trusted Retry clicks. All 12 qualification steps pass,
including native/software browser, Sky, experience, physical rendering and fresh
97.58% runtime coverage. Final Windows Node runs pass 1,593 tests and Linux focused
checks pass 54 after a deterministic test correction. Application/library sources
and test/report cohorts remain explicit. Illustrative Earth and both WASM binaries
are preserved; the existing science/UI footprint rules correctly update both
fingerprints. Accuracy claims and broader release acceptance remain unchanged.

The [integrated workflow terminal-error correction](WORKFLOW_CLOSURE_CORRECTION_20261106.md)
extends final acceptance through cleanup in Sky, the main browser and full physical
rendering. All three originals accept a real late browser error; their corrections
reject it, preserve the error and record every expected cleanup action. Native error
identity and falsy rejection handling are verified. Fresh Windows Node tests pass
1,583 cases; Linux Node 22 focused tests pass 138. The staged software browser,
nine Sky groups and 22 expanded physical checks pass with the original gates.
Source cohorts and failed protocol attempts remain explicit. Illustrative Earth,
rendering and orbital calculations are unchanged; broader production, platform
and release acceptance stays open.

The [experience terminal-error correction](EXPERIENCE_CLOSURE_CORRECTION_20261106.md)
prevents false success when an uncaught page error arrives during the last state
read or browser shutdown. Seven regressions fail on the original checker and pass
after correction; a real-browser paired control changes the same injected error
from exit0/`passed` to exit1/`failed`, with cleanup recorded before the receipt.
The normal staged workflow passes all 24 groups, and all 1,552 Node tests pass.
Both qualified source inventories retain 1,693 unchanged entries. The original
Cancel timeout remains unexplained. Only validation and documentation change;
Illustrative Earth, rendering and orbital calculations are preserved, with broader
production and release acceptance still open.

The [appearance traceability audit](APPEARANCE_TRACEABILITY_20261106.md) corrects
three stale planned declarations: the seven planet looks, Sites v7 Earth and
approved Sun have local implementations and automated test surfaces. All 27
records now say implemented under the registry's local definition. The audit
maps each statement to source, 74 passing focused Node tests, three passing Sun
source tests and bounded retained rendering/resource evidence. All 214 source
owners and 22 recorded browser producers match the retained Linux artifact/run.
RFC decision states remain Draft. Remote master still matches the October 23
base with successful CI; it does not include this dirty candidate's changes.
Only traceability/documentation changes in this pass. Illustrative Earth and
all application/scientific bytes are preserved; production acceptance stays open.

The [combined coverage correction](MERGED_COVERAGE_CORRECTION_20261106.md) rejects
the reproduced false 100% result from 117 named files with zero line counters.
The gate now requires current source line denominators, canonical runtime scope,
consistent safe counters and branch arity, including post-merge overflow checks.
All 11 CLI groups and 1,545 Node tests pass on Windows and Linux with unchanged
coverage floors. The saved valid producer replay is byte-identical; fresh Node
plus saved browser coverage remains 97.56%. Both qualified source inventories
remain unchanged. Rendering, orbits, dependencies and Illustrative Earth are
preserved; this is validation-tool correctness, not new release or scientific acceptance.

The [Linux software-browser campaign](LINUX_BROWSER_VALIDATION_20261106.md) passes
all 16 steps against the exact retained Windows-tested artifact: complete browser
rendering and seven touch cases, nine Sky groups, 24 experience groups, eight GPU
commands including context recovery, 1,534 Node tests and 97.56% combined runtime
line coverage. All 1,688 source entries, the 238-file stage and locked dependencies
remain unchanged during execution. A first invocation's output-path failure is
retained separately; the corrected run preserves the ring validator's guard.
The validation plan now distinguishes normal Pages identity/rich-evidence checks
from separate protected qualification evaluation, matching the current workflow.
Only documentation changes in this pass. Illustrative Earth, numerical code and
rendering remain unchanged; broader production, hosted and manual acceptance stays open.

The [native Linux ARM64 validation](NATIVE_LINUX_VALIDATION_20261106.md) completes
all 18 local steps: 39 provider tests, 784 tool tests, 228 Rust tests and 1,534 Node
tests pass without skips. The unchanged 52-module Python floor passes at 90.89580%
aggregate coverage. All 1,687 source entries and Git status remain unchanged during
the run. Linux-built WASM outputs match the retained Windows builds at every one
of 3,925 System epochs, 32 System JSON epochs, nine Sky cases and eight Solar cases;
the module bytes differ, and this is not a complete new Sky/Horizons or browser
qualification. The only implementation edit in this pass isolates a temporary
test fixture. Illustrative Earth and numerical code remain unchanged. Broader
release, hosted, served, physical-device and cloud-result qualification stays open.

The owner approved the [component-LGPL implementation](LGPL_COMPONENT_20261106.md).
The ephemeris declaration, complete notices, preferred source inputs, rebuild
materials, web attribution and strict package/source-delivery checks are implemented
locally without changing the application's original MIT/Apache terms.
Fresh WASM binaries match the preceding tested bytes; calculations, coefficients
and Illustrative Earth are preserved. The 59-file crate compiles offline and its
supplied sources reconstruct all coefficient blobs. A Git-free source round trip
reproduces the prototype artifact exactly; a deliberately modified library loads
in the app with unchanged recorded positions. All 39 provider and 784 Python tests
pass, with 90.54479% aggregate coverage over the additive 52-module scope.
The retained final-delivery correspondence and independent review are complete
within their local scope; broader release qualification remains open.

The [export/readiness readback](EXPORT_READINESS_20261106.md) passes 24 current
pointer/keyboard Cancel and resize cases, including short landscape, observed
motion preference and delayed focus recovery. It does not explain the older
intermittent timeout. Read-only GitHub metadata still identifies the October 23
master CI as base-revision evidence, separate from this dirty candidate. The
27-record registry retained three planned appearance requirements at that checkpoint.
The appearance audit above supersedes those declarations. Manual/scientific
qualification remains distinct from the normal Pages publication predicate;
no release policy, application, licensing or remote state changes in this pass.

The [multi-contact selection correction](TOUCH_SELECTION_CORRECTION_20261106.md)
prevents two stationary fingers, or added contacts during a gesture, from emitting
unintended object-selection intents. A trusted-touch baseline reproduced a transient
Sun selection hidden by the final null state; the fixed replay and two new unit
groups pass. The permanent browser probe covers seven interaction scenarios in an
isolated context. Only the input guard changes in the application; numerical engines,
textures and Illustrative Earth are preserved. Its existing footprint membership
correctly changes both component fingerprints. Broader qualification remains held.
Final native/software commands pass the original visual gates and seven corrected
touch cases each, including post-close error checks. All 1,534 Node tests pass;
Node-only floors pass and combined runtime line coverage is 97.57%. The same stage
passes 24 experience and nine Sky groups. These receipts qualify the local input
correction; they do not establish physical-device or release acceptance.

The earlier [ephemeris notice decision packet](NOTICE_REVIEW_20261106.md) contains
both complete LGPL/GPL texts, exact coefficient provenance, pinned README
correspondence and a concrete component-policy proposal. A fresh offline package
compile passes, but its 40-file dirty archive still contains only MIT/Apache
notices and remains unqualified. Seventeen repository inputs and all coefficient
bytes were unchanged at that checkpoint. Its owner policy decision was then
pending; the authorized implementation above supersedes that decision state.
The packet itself does not declare legal or distribution clearance.

The [tour accessibility correction](TOUR_ACCESSIBILITY_CORRECTION_20261106.md)
fixes an opt-in tour card positioned below a landscape viewport, preserves the
focused action after text reflow, and keeps its keyboard outline inside a short
scrolling card. The permanent browser check covers all seven steps at three
viewport sizes with modal isolation, real keyboard activation and focus recovery.
Only tour presentation changes; Illustrative Earth, scientific state and the
science fingerprint are preserved. Final native/software, Sky and all 24 experience
groups pass, as do all 1,525 Node tests and unchanged coverage floors; fresh
combined runtime line coverage is 97.57%. Broader accessibility and release acceptance
remain separate holds.

The [pending-decode context study](APPEARANCE_CONTEXT_VALIDATION_20261106.md)
holds decoded Earth and Mars images across native graphics restoration. Fresh
owners draw before the obsolete results finish; both old images close once
without upload or displacement. All seven planet maps then draw correctly in
the restored context. The new Earth regression passes and rejects a controlled
missing-guard mutation; all 1,523 Node tests pass. Application bytes, Illustrative
Earth, orbital calculations and the qualified accuracy contract are unchanged.
This is bounded local evidence; production and broader qualification remain held.

The [Earth/planet resource validation](APPEARANCE_RESOURCE_VALIDATION_20261106.md)
preserves Illustrative Earth and confirms the separate one-surface/one-mask
Earth budget and two-map planet cache in a native sweep. All seven planet draws
match their pinned maps and modeled positions; Earth rejects a late decoded
bitmap after mode withdrawal and recovers after active context loss. Permanent
browser checks now require sampled illustrative texture handles to be deleted
when Source-qualified is selected, and negative controls reject suppressed
deletion. Nominal monitored requests peak at 95.61 MiB, with zero monitored
textures after System exit. This is local API-lifetime evidence, with no physical
VRAM, sustained-cycle, all-device or release qualification.

The [native Sun quality/resource validation](SUN_QUALITY_RESOURCE_VALIDATION_20261106.md)
passes both 1K/2K/4K sweeps across active-4K context loss and restoration, with
bounded logical targets at 9/36/144 MiB. Target textures/framebuffers release on
mode/view exit; three programs and one vertex array remain cached per context.
The normal native command now checks all three qualities and actual renderer
identity; software retains 1K. Both complete browser commands, all 1,516 Node
tests and unchanged coverage floors pass; runtime line coverage is 97.57%.
Application code, Illustrative Earth and orbital engines are unchanged. This is
local API-lifetime evidence, with no physical VRAM or release qualification.

The [fractional label-clearance correction](LABEL_CLEARANCE_CORRECTION_20261106.md)
uses actual text rectangles after a regression reproduced a 3.546875px gap from
rounded measurements. Both horizontal and vertical boundary cases now pass.
The final candidate passes native/SwiftShader rendering, Sky, all 24 experience
groups, all 1,515 Node tests and existing coverage floors; fresh runtime line
coverage is 97.57%. A scene-label-only fixture correction preserves the original
Venus-readable assertion. The reduced-motion correction remains, and Illustrative
Earth's appearance and orbital calculations are unchanged. Production and broader
qualification remain held.

The preceding [reduced-motion correction](REDUCED_MOTION_CORRECTION_20261106.md) removes an
unintended universal transition that left label boxes at earlier coordinates.
An actual-browser regression fails before the one-value CSS correction and passes
afterward. The corrected candidate passes full native/SwiftShader rendering,
Sky, two isolated experience runs, all 1,514 Node tests and unchanged coverage
floors. Its 81-state diagnostic replay has no spacing or coordinate-lag failure.
Illustrative Earth and orbital engines are unchanged. Historical focus/timing
failures remain retained without a unique-cause claim; release and Linux-result
qualification remain held.

The earlier [local readiness audit](READINESS_AUDIT_20261106.md) refreshes current Rust
coverage to 95.94329% across all 228 tests, corrects staged `/sol/` routing and
context/label assertions in the deeper Sky and experience tools, and adds the
missing orbit-guide preload. Complete native and SwiftShader browser runs and
the deeper Sky workflow pass on the fresh candidate. All 1,514 Node tests and
existing coverage floors pass; fresh merged runtime line coverage is 97.57%.
Illustrative Earth and orbital engines are unchanged. The deeper experience
workflow was held in that candidate after focus, label-clearance and diagnostic timing
failures; an earlier export Cancel timeout is also unresolved. Passed repetitions do not
establish their causes. Linux-result retrieval, notice clearance and release
qualification remain held; no production readiness is declared.

The [package source-binding correction](PACKAGE_NOTICE_AUDIT_20261104.md#source-binding-correction--2026-11-05)
rejects changed/uncommitted package source despite a matching working copy and
self-declared clean marker, binds workspace inputs to the requested Git tree,
and handles malformed/duplicate metadata with controlled errors. Its explicit
three-path CRLF comparison preserves clean Windows compatibility and all raw
archive/member hashes. All 18 focused, 759 Python and 39 server tests pass; the
unchanged 51-module coverage gate passes at 90.45524% including branches.
Independent review verifies the final result. Application/models and licensing
are unchanged; registry publication and notice clearance remain held.

The [permanent orbit-guide browser regression](ORBIT_CURVE_RENDERING_20261105.md#permanent-browser-regression)
now runs in the normal browser command. The latest fingerprinted stage passes
both native and SwiftShader full runs with physical spin; the new guide check
matches all 34 expected samples with zero opaque-core changes and exact scene
restoration. All 1,504 Node tests, 125-file typecheck and existing coverage gates
pass; merged runtime line coverage is 97.57%. Independent review verifies both
cohorts. A test-only fractional-crop defect is corrected with its failed evidence
retained. Application code, orbital models and Illustrative Earth are unchanged.

The [public Sky WASM replay](SKY_WASM_PRECISION_20261105.md) passes all 70,650
geocentric apparent-direction/range checks at 3,925 declared model dates through
the unchanged public API. All 3,925 full snapshots pass both original frontend
and Python validators; all 45 collection and 12 analysis inputs remain stable.
The largest recorded pointing residual is 1.939378 arcsec, and maximum range
budget usage is 14.30255%. Independent review reproduces all decisions and
extrema, verifies all raw/reference/source hashes and finds no actionable issue.
These finite numerical checks retain the unvalidated UI marker and separate
degraded historical/future Earth-rotation status; no release is qualified.

The [orbit-helper fingerprint correction](ORBIT_CURVE_RENDERING_20261105.md#scientific-fingerprint-correction)
adds the new guide module to the existing scientific inventory after a failing
staged-fingerprint regression. All 31 artifact tests and 74 release-suite tests
pass. A new hash-validated stage preserves all 208 application source owners,
WASM/data/UI identity and changes the scientific fingerprint as required.
Illustrative Earth and the completed precision experiment's frozen inputs are unchanged.

The [orbit-guide rendering correction](ORBIT_CURVE_RENDERING_20261105.md) fixes
curves disappearing at physical-scale close zoom. All 256 retained camera cases
now contain the visible guide, compared with 173 misses in the fixed polygon;
the largest sampled difference is 0.174 pixel. Actual native before/after captures
confirm the restored line. All 1,498 web tests, 125-file typecheck, original native
and SwiftShader browser gates, 19 native physical-rendering checks with context
recovery and 97.57% merged line coverage pass. Independent
review finds no actionable issue. Orbit positions, both WASM binaries and
Illustrative Earth are unchanged; release qualification remains incomplete.

The [actual System WASM replay](SYSTEM_WASM_PRECISION_20261105.md) passes all
39,250 retained geometric-vector comparisons at3,925 declared model epochs and
32 original frontend reader/projection cases. The largest full-vector error is
6.418396 arcsec-equivalent against the unchanged10 limit. Independent review
reconstructs every metric from original raw references and the actual WASM output.
All52 input/artifact identities remain stable. This strengthens sampled binary
evidence without claiming continuous accuracy, GPU/platform acceptance or release
qualification. Application bytes and Illustrative Earth are unchanged.

The [readiness declaration correction](OPERATIONAL_READINESS.md#checker-verification--2026-11-05)
rejects duplicate/malformed gates, missing coordinate-frame evidence and fabricated
v1 operational promotion. All 14 new regression groups pass, along with 743 Python
and 39 server tests. The checker joins the configured coverage scope: 51 modules,
92.80% lines and 90.37% including branches, with the unchanged 90% gate. A new
scratch runbook validates v3 fixtures without replacing application data. The
current research-only boundary, Illustrative Earth and orbital engine are unchanged.

The [CLI input correction](OFFLINE_READINESS_20261105.md#verified-cli-input-correction)
replaces panic/ignored-input behavior with predictable exit2 for malformed,
non-Unicode or wrong-count arguments. All4 new executable tests and228 workspace
tests pass, with Clippy and formatting clean. The rebuilt release CLI also passes
all36 retained pointing cases and72 range checks. Valid snapshot values and both
WASM binaries remain unchanged. This does not promote scientific or release
qualification; Illustrative Earth remains the default.

The [current-source offline crosscheck](OFFLINE_READINESS_20261105.md) passes
224 Rust,729 Python and39 server tests, formatting, Clippy,124-file web typecheck
and retained body/motion/source-parity checks. Fresh offline WASM builds are
byte-identical to the browser-tested baseline and guarded candidate. Both local
moon regeneration commands retain their noncanonical-host failures; the exact
known Windows rounding difference is observed without replacing reviewed assets.
The README's stale reconstruction/qualification claims are corrected. Production
qualification remains incomplete, and Illustrative Earth is preserved.

The [isolated guarded application candidate](GUARDED_APP_QUALIFICATION_20261105.md)
passes 1,494 web tests and the complete original Windows SwiftShader browser
command with physical spin, both at the initial root route and separately at the
baseline `/sol/` route. The complete native Windows `/sol/` command also passes.
Fresh merged runtime line coverage is 97.55%. Its stages change one source owner
and retain the same WASM/data. The reviewed Linux v3 job launches, but result
retrieval becomes unavailable before a status observation. Its outcome and full
platform qualification remain pending;
no main application shader is promoted and no release is qualified.

The [guarded-read control](SURFACE_GUARDED_20261105.md) preserves sampled helper
bits and captured material pixels on all three backends and removes the intended
wrapper-loop record. Both Linux material cohorts are retained: the first has
three faster and three slower paired blocks; the repeat has five faster and one
slower. All twelve blocks yield a median paired change of −2.634941%, supporting
separate full application testing without optimization acceptance. A reproduced P2 in
the private inspector's producer/input-map admission is corrected and independently
verified before Linux use; the old payload stays unexecuted. Actual admission,
independent source/result review and separate live closure pass for both cohorts.
Current application/stage bytes and
approved Earth appearance remain unchanged.

The [shader-translation observations](SHADER_TRANSLATION_20261105.md) capture
actual native HLSL and Windows/Linux software SPIR-V for the unchanged baseline
and rejected shared unroll. Software static counts match across hosts, while
word streams differ. The candidate adds 118 instruction records and six
conditional branches, retaining eight loop records; no performance cause is
established. Compile/link observations and separate live closure pass. The
guarded-read control above tests removing the unroll's wrapper loop while
retaining mathematical, image, quality and original acceptance checks.

The [shared-body interpolation control](SURFACE_SHARED_20261105.md) also preserves
sampled helper bits and captured Earth material pixels across all three backends,
but its Linux material median is 9.875432% slower and five of six paired blocks
regress. The extra helper/depth dispatch is therefore not required for this
observed regression. The candidate remains private; backend/compiler evidence
must be reassessed before another shader rewrite. Actual parent archive admission,
independent Linux saved-result review and separate live closure pass.
Application, stage and approved Illustrative Earth appearance remain unchanged.

The [surface-unroll controls](SURFACE_UNROLL_20261105.md) preserve the final
candidate's sampled bits and captured material pixels across three backends, but
reject its two-body specialization design: Linux/Subzero material timing is about
15% slower and every paired block regresses. Windows helper gains do not establish
an application improvement. Earlier native bit failures remain preserved. Actual
Linux archive/source review and separate live closure pass; no production shader
change follows. Its shared-path follow-up is recorded above, with all quality
settings and original gates retained.

The [matched Earth appearance comparison](EARTH_APPEARANCE_COMPARISON_20261105.md)
reproduces the user's soft/crisp difference between Source-qualified and the
approved Illustrative default. Native Adreno and software captures preserve the
same camera, epoch, positions and canvas. Actual v7 exposure/cloud uniforms and
readiness are checked. Earlier failed attempts and the close-pose blue-ocean
assertion failure remain recorded; no public gate is changed or qualified.

The [matched material diagnostic](MATCHED_MATERIAL_COST_20261105.md) now captures
an actual Earth draw on Windows software/native and restored Linux/Subzero, with
zero original-program/clone raw RGBA differences, 24 retained ABBA queries per
run and tracked GL restoration. The admitted Linux archive and separate live
closure retain exact source/input identities. Private controller PID-reuse and
compound-failure defects are corrected and checked before execution. Inactive
direct fallback is labeled explicitly; no causal cost partition, application
speedup or production shader change follows. Equivalent interpolation work and
original acceptance remain open; the approved Illustrative appearance is preserved.

The [surface-log investigation](SURFACE_LOG_FIELD_20261105.md) records a lower
consumer median in one Linux helper cohort, with all 90 configured comparisons
bitwise equal there and on Windows SwiftShader. Native Adreno retains 27 strict
comparison failures, so the candidate remains private and unqualified. Its bit
guard rejects the tested malformed inputs. Actual full-producer, physical and
application qualification remain open; helper timings establish no application
speedup. The later matched-material diagnostic above supplies Windows and Linux
controls; equivalent interpolation and full application qualification remain next.
Product/stage/model bytes are unchanged.

The [surface-consumer controls](SURFACE_CONSUMER_CONTROLS_20261105.md) reject two
private shortcuts as production optimizations. Single-layer interpolation retains
the tested binary32 outputs and actual Linux/Windows helper readbacks, but its
Linux timing control shows no improvement. Three Windows application prefixes
pass original spin and return usable query cohorts without establishing an
application speedup. Private experiment cleanup/admission defects are corrected;
the actual Linux packet and clean process closure are retained. Application,
shader, model and staged bytes are unchanged. Surface-log field investigation
and the full Linux rendering gate remain open.

The [image-pair state correction](RENDER_PAIR_STATE_20261104.md) closes the verified
camera-image gate precondition gap. The current full Windows/SwiftShader command,
1,491 web tests and fresh 97.55% combined runtime line coverage pass, with the
original image/spin thresholds and System deadline retained. Application/shader/
model bytes are unchanged. The [Linux phase-ledger replay](GPU_PHASE_LEDGER_20261104.md)
now supplies 113 usable query envelopes after a preserved failed image gate; its
largest group is the Earth physical-surface source. It does not qualify the old
gate or establish a causal speedup. Equivalent consumer optimization and the full
Linux pass remain next.

The preceding [bounded GPU-query control](GPU_DRAW_TIMING_20261104.md) passes its private
Windows preflight with completed, non-disjoint query results and exact source
pairs. Its first Linux attempt fails the older frozen mobile fixture before any
spin/GPU result; saved bytes, source closure and cleanup pass admission. The
current-fixture Linux control reaches System and fails the original image gate
before spin/query capture; its actual images and packet are admitted as failed.
Source review identifies an image-gate readiness/state-evidence gap without
proving the actual mismatch's cause. The final guarded control passes the image
gate, reproduces the one-draw spin failure and reaches its separate 25-second
query deadline without an observation. Its saved packet/source/assertions and
cleanup pass admission. Both guarded Windows paths and 51 focused tests pass;
that guarded attempt supplies no usable Linux GPU timing or rendering
qualification. The later phase-ledger result above supplies a separately scoped
observation while retaining every earlier failed outcome.

The [mobile update fixture correction](MOBILE_UPDATE_FIXTURE_20261104.md) closes
a reproduced shared-control race and stale restoration in test tooling. The
current complete Windows browser run, 1,465 Node tests and 124-file typecheck pass;
combined runtime line coverage remains 97.55%. The old disclosure failure remains
preserved without asserting its specific cause. Application/release-client code,
models and staged assets are unchanged.

The [Linux callsite capture](GL_CALLSITE_TIMING_20261104.md) identifies all five
long waits at the entry error check before current scattering generation. All
50 checks return zero; the original one-draw assertion still fails. Its saved
packet/source/cleanup and independent interpretation pass admission. No causal
queued pass or GPU duration is established; bounded GPU/pass timing is next,
with every correctness check, quality setting and original gate retained.

The earlier [passive Linux API timing](PASSIVE_API_TIMING_20261104.md) narrows the current
Earth failure to long waits observed inside existing `getError` calls. Recorded
slow-call intervals occupy at least 4,839.7 ms of the nominal five-second admission
window (96.794%). The original assertion remains failed with one accepted draw;
the saved nonqualifying packet, source identity and cleanup pass independent
admission. These are synchronization-site observations, not GPU timings or a
proven causal pass. Caller/queued-work attribution is next; no error check,
rendering setting, model or acceptance gate changes.

The [startup and rendering controls](WORKER_STARTUP_CONTROL_20261104.md) separate
intermittent intercepted module-delivery stalls from a current Linux rendering
failure. The fresh original full-browser command passes Sun/Sky and reaches
System/WebGL on Chrome 157 / SwiftShader Subzero, then fails the unchanged Earth
gate with one accepted draw inside five seconds. Its actual saved packet,
604 source mappings, cleanup and source postchecks pass independent admission;
the rendering result remains failed. A separate P2 frame-cost classifier defect
is corrected and tested against serialized generic/Earth/Mars sources. All 1,456
Node tests and the 124-file typecheck pass; combined runtime line coverage stays
97.55%. Current per-pass bottleneck attribution and a passing Linux replay remain
open.

The [accuracy record attribution](ACCURACY_RECORDS_20261104.md) identifies Uranus
for both quoted geometric and seasonal maxima, separates radial/directional
error and records exact epochs and paired residuals. Signed monthly plots and
source inspection guide controlled reduction tests. No model, tolerance or
precision guarantee is changed by this analysis.

The [Linux browser replay ledger](LINUX_BROWSER_20261104.md) preserves the earlier
failed attempts as well. The first stopped during browser acquisition. The second uses
the verified supplied Chrome archive, launches Chrome 157 and admits the exact
stage, then fails the existing My Sky readiness check with a worker wall-deadline
error. Both original archives are saved and hash-admitted locally; cleanup and
source postchecks pass for the second run. A saved six-run raw-WASM diagnostic
isolates repeatable Debugger-associated computation overhead (about 13 seconds
versus 6 seconds with no Debugger), with identical full outputs. Profiler-only
source retrieval fails explicitly. The later collector correction and actual
full-browser replay above supersede those next-step proposals; none of the
diagnostics overrides an original failed gate. No Linux or hosted pass is inferred.

The [current standalone package verification](PACKAGE_CURRENT_20261104.md)
records the actual 39-file archive after the event and seasonal additions.
Cargo's extracted package passes all 72 standalone tests and its documentation
build; independent file/source/include/metadata review passes. The dirty-source
and upstream notice/distribution holds remain. No publication occurred.

The [seasonal observer follow-up](SEASONAL_OBSERVER_20261104.md) passes 2,160
comparisons from 432 monthly 2026 observations and 48 actual current original-CLI
snapshots. Independent raw/native reconstruction and the new Rust regression
pass. All 224 Rust tests and 729 repository/39 provider Python tests pass; aggregate
Python coverage is 90.319592% across the expanded 50-module scope. Fresh Rust
workspace coverage is 95.821058%. Rebuilt qualification WASM bytes are unchanged.
The [native minimum-compiler follow-up](SEASONAL_MSRV_20261104.md) passes the
current 224 tests, 109,900 model checks and 2,160 original-CLI seasonal checks on
Linux Rust 1.85.0, with actual configured-target WASM correspondence. The saved
archive/current sources are admitted; independent scientific evidence review
recomputes all metrics and passes. These are sampled results; continuous accuracy, UI and release
eligibility remain unpromoted.

The [observer report preservation fix](OBSERVER_REPORT_20261104.md) closes the
main Horizons validator's existing-file overwrite path using the shared report
guard. Actual current native replay and early-rejection checks pass; no-report
behavior and numerical/transport helpers remain unchanged.

The [canvas keyboard-focus correction](CANVAS_FOCUS_20261104.md) fixes a clipped
focus outline in the Solar System viewport. The settled original/candidate
controls reproduce failure and pass respectively. The exact new artifact passes
the complete browser scenario,22 native Adreno checks including context recovery
and390px reflow,1,428 Node tests and97.54% whole-web line coverage. A live narrow
Tab check confirms visible focus and keyboard camera input. The only UI source
change is the canvas outline inset; rebuilt Windows WASM bytes are unchanged.
The manual/platform/WCAG and broader scientific/release holds remain explicit.

The [current validator follow-up](PYTHON_SCOPE_VALIDATORS_20261104.md) corrects a
moon-reference NaN false pass, reconciles the Python inventory/import closure,
protects scientific report publication and closes generator/HTTP response
lifecycles. All710 repository and39 provider Python tests pass; aggregate
statement/branch coverage is90.115824% across the expanded49-module scope at
the unchanged90% floor. The fresh109,900-check orbit replay passes with identical
comparison bytes. Four actual pinned native Linux runs, including two strict
qualified-state repeats, pass the unchanged moon tables/budgets;
[current-source canonical qualification](CANONICAL_MOON_REFRESH_20261104.md)
has independent review and an immutable fixture ledger. Earlier failed runs and
historical packets remain preserved. No hosted/release/production status is promoted.

The latest [fine Sun/Moon event reference follow-up](FINE_EVENTS_20261104.md)
adds 32 passing selected configured-model timing comparisons, with a conservative
maximum endpoint difference of 1.436001s against the fixed 10s control. It retains
all 32 original fine-grid replies and a reproducible offline/native regression.
Independent review closes copied-source attribution, marker-sharpening and
manifest-size findings. All 223 Rust tests and the fresh 109,900-check model replay
pass; the qualification-compiler WASM bytes remain identical. Production numerical
and rendering functions are unchanged. Continuous physical/observer/event,
whole-day absence and broader release/platform qualification remain open.
At that stage, Python suites passed643 repository and39 provider tests, with
90.500061% in the former26-module profile and98% separately measured for the new
offline event-reference module. The49-module follow-up above supersedes that
coverage scope. No new staged browser/GPU or hosted run is claimed by either follow-up.

The latest [WASM staging and minimum-compiler follow-up](WASM_STAGING_MSRV_20261104.md)
fixes a verified P1 stale-output defect when Cargo uses a configured target
directory. It also preserves compiler diagnostics and closes a string-literal
decoy bypass in the new CI policy guard. Native Linux Rust1.85.0 passes222 Rust
tests and109,900 model comparisons; the actual minimum-compiler modules pass36
worker cases/576 comparisons and the complete browser scenario. Whole-web line
coverage remains97.54%; final governed Python coverage is90.500061% across636
repository and39 provider tests. Rust1.96.0 remains the qualification compiler,
and its final local build retains the prior exact WASM bytes. No hosted run or
release was triggered.

The historical [package notice inventory](PACKAGE_NOTICE_AUDIT_20261104.md)
verifies that point-in-time 37-file offline diagnostic crate and its coefficient bytes.
It records dirty source and the absence of the retained complete upstream license
text, while recognizing the README's LGPL provenance mention. A separate draft
notice bundle is reviewable outside the product package. Licensing is unchanged;
distribution correspondence and publication remain held. The later
[39-file inventory](PACKAGE_CURRENT_20261104.md) refreshes the package-content
facts after the event/seasonal additions; the historical file count is not a
claim about the current candidate package.

The latest [Earth-orientation and boundary follow-up](EOP_HISTORY_20261104.md)
adds 20,031 admitted daily Bulletin A rows, leap-safe interpolation, precise
atomic-offset ΔT and matching live v3 clock checks. It also corrects periodic
angle serialization and tiny-negative remainder endpoints. All 69,180 retained
Sun/Moon observer/clock diagnostics and 109,900 approved-window model checks
pass their unchanged limits. The final artifact passes 36 strict worker
snapshots, the complete browser scenario and 20 native Adreno checks including
context restoration and physical Mars animation. Current local coverage is
97.54% whole-web, 95.837946% Rust and 90.420503% governed Python.
Measured EOP coverage is limited to1973-01-02–2027-11-05, observed through
2026-10-29; it does not guarantee Earth rotation throughout1900–2200.
All broader platform, independent continuous-accuracy and release holds remain.

The latest [native Linux EOP verification](NATIVE_EOP_20261104.md) repeats the
current candidate on fresh Google Cloud Shell x86-64:222 Rust tests,40 focused
Python controls,36 original observer observations,6 public-reader cases and all
109,900 model checks pass. Both EOP reconstructions and solar repeats match
Windows bytes. Fresh current-WASM reconstruction accounts for the differing
host hashes without numerical/data/address/ABI changes. The exact Linux-built
artifact passes36 strict worker cases, the full browser scenario and20 native
Adreno checks including context restoration and physical Mars animation.
Three research-harness P2 findings are independently reproduced and corrected;
the frozen successful VM run is admitted explicitly rather than relabeled.
No application source, cloud project, hosted release or production system changed
in that verification follow-up.

The [1900–2200 precision follow-up](PRECISION_WINDOW_20261104.md) records the
owner-approved target, retained approximate years 1–9999, 3,925 fixed model
epochs and a VSOP-only coefficient increase that clears all 109,900 sampled
geometric/apparent/range comparisons. The repeatable offline tool records exact
source/data/reference identities. Final qualification and UI evidence status
remain pending; older full-calendar counts below describe their normal-profile
baseline. The same follow-up corrects scientific fingerprint admission for the
two optical runtime modules; evidence must bind a newly staged artifact.

That earlier precision artifact passes original native/public-API parity,34 real staged
worker snapshots,22 responsive/date-policy cases, and20 native Adreno GPU
integration checks including context restoration and animated physical Mars
terrain. Current local Rust coverage is95.634646% at the unchanged 90% floor.
These are bounded local results; complete platform/protected-release acceptance
and observer/event qualification remain separate.

The same candidate's complete SwiftShader browser scenario and coverage gates
now pass:97.54% whole-web,95.634646% Rust and90.644192% at the existing
governed Python statement/branch floor. The full independent precision replay
is configured as a blocking step in the required web CI job; no hosted run or
artifact upload was triggered. Exact commands, versions, hashes and remaining
holds are in the precision follow-up.

The [native Linux follow-up](NATIVE_PRECISION_20261104.md) adds 205 passing Rust
tests and all 109,900 passing independent numerical checks on Google Cloud Shell
x86-64, plus cross-platform solar repeatability. Cross-host WASM hashes differ;
complete reconstruction explains the inspected differences as index numbering
and diagnostic paths. Actual Linux-built worker, complete browser and 20-check
native Adreno rendering checks pass, including context restoration. Qualification now
explicitly pins released Rust 1.96.0 and rejects compiler drift in build evidence.
Hosted CI and production acceptance remain pending.

The [event-quantity follow-up](EVENT_QUANTITIES_20261104.md) corrects Sky's
visible `transits` label to `peak altitude`, matching the existing v3/AC-08
altitude-maximum contract. The new stage passes all1,423 Node tests, full browser
execution,97.54% whole-web coverage and narrow/wide facts/tooltip checks.
Separate retained JPL diagnostics pass51,876 direction/altitude comparisons,
but every fixed3ms DUT1 check failed in that retained predecessor at explicitly
degraded native dates. The later EOP follow-up above clears these same sampled
controls without changing the limits. No evidence status or production
qualification was promoted.

The [2026-11-03 production readiness investigation](PRODUCTION_READINESS_20261103.md)
records a verified catalogue-moon time-scale correction, fresh local test and
rendering evidence, and remaining qualification holds. It does not establish a
fully qualified production release.
The [native optical-program follow-up](NATIVE_OPTICS_20261103.md) records the
source-bound Earth/Mars specialization and its numerical/native validation scope.
The [astronomy reference follow-up](ASTRONOMY_REFERENCE_20261103.md) adds a raw,
hashed 36-sample Horizons observer corpus, offline/native regressions and stricter
evidence gates. Continuous vector/range/event accuracy remains unqualified.
The [extended rendering matrix](RENDERING_MATRIX_20261103.md) records seven
additional passing local shader, terrain, appearance and gallery validators
against the same final optical candidate.
The [coefficient recovery](COEFFICIENT_RECOVERY_20261103.md) reproduces every byte
of the three analytic tables from pinned upstream files twice locally. The
matching upstream root notice is LGPL-3.0; distribution correspondence remains
held and project licensing was preserved.
The [lunar range correction](LUNAR_RANGE_20261103.md) restores Earth's motion
during lunar light time. All 72 retained range samples pass the predeclared
budget; native observer-range and continuous-accuracy limitations remain explicit.
The [Rust coverage follow-up](RUST_COVERAGE_20261103.md) passes the existing local
90% line gate at 95.32% across all 196 tests using the installed Rust LLD linker.
Hosted CI remains a separate qualification step.
The [native canonical moon follow-up](CANONICAL_MOON_20261103.md) closes the
current moon-asset generation hold using two exact-image runs and independent
review. Source tables, model, serialization and numerical limits are unchanged.

Updated: 2026-11-04. Scope: inspected local implementation, not production activation.

## Implementation versus qualification

RFC 0002 remains **Accepted**. Local completion of a bounded task does not mean every
acceptance case has passed, the change is merged, or an artifact is deployable.
The existing public website and previously published crate are separate, unverified
artifacts for this status update.

See [the earlier implementation ledger](LOCAL_IMPLEMENTATION.md) and the current
[scientific workspace ledger](plans/2026-09-12-scientific-workspace/README.md) for exact
candidate evidence and open gates. The earlier Node coverage failure was resolved by
the observation candidate; its recorded Node 90/90/90 and whole-web line gates passed.
Subsequent candidates require their own fresh source-bound checks. Review PRs and
production promotion are distinct: missing scientific/manual qualification holds promotion,
while a scoped, tested implementation can be submitted for code review.

## Current architecture

- Static native ES-module UI; deterministic Rust solar and ephemeris engines through raw WASM.
- Live solar v3, ephemeris v3 and System v1 contracts. Strict schema/semantic validation,
  sparse-array and duplicate-key rejection where applicable, immutable publication and
  explicit historical v2 inspection.
- Solar scalar activity uncertainty is illustrative; magnetic uncertainty unavailable.
  Region birth and current model anchor are separate. No current image-registration
  assessment permits compositing.
- Ephemeris separates geocentric/observer ranges, mean-solar-day event occurrence from
  calculation status, supported compute bounds from accuracy claims, and source parity
  from independent references.
- Bounded latest-intent workers for solar solving, Sky events/tracks and System metadata;
  stale replies cannot publish. The System position fast path is fixed at nine bodies.
- Transactional source and derived data bundles. Local readers resolve a pointer once;
  staged readers resolve their immutable release's bundle. Validation completes before
  one coherent store publication; failure retains the prior valid bundle.

## User-visible behavior implemented locally

Sun, My Sky and Solar System expose selected non-canvas facts, native object controls,
visible mode/source/epoch/limitations and bounded lists. The timeline distinguishes
idealized cycle frames from observed data and treats missing frames as gaps.
Observed imagery and synthetic model presentation are separate.
The default Sun is a preserved NASA observation. Sky and System have concise scene cards,
explicit task entry, native disclosures and source-qualified archive previews. Sky cards use
the retained snapshot observer and actual provider after a failed request. Planetary
global-map qualifications remain held; the evidence and next steps are recorded in
[asset qualification](plans/2026-09-12-scientific-workspace/ASSET_QUALIFICATION.md).

Sky uses geometric altitude greater than zero for above-horizon groups, not refracted
altitude. Invalid observer/time inputs retain valid state. Device civil timezone is
disclosed and is not inferred from location. Remote configuration requires fresh
recipient-specific consent; denial sends no health or snapshot request; redirects fail
before another destination is contacted. Provider failure has explicit recovery without
silent local fallback. Share/export requires a captured-data preview.

The retained star, constellation, geography and moon catalogues have their own provenance
and approximation limits. Display orbit/size inflation never changes the underlying
physical quantities. Historical interpolation measurements are not a new v3 accuracy
qualification.

## Validation observed, with bounded scope

Task reports retain exact commands and source/artifact hashes. Local targeted Rust,
Python and Node tests, strict contract corpora, staged Chromium worker/interaction tests
and synthetic release-policy/transaction fixtures have been exercised. Sky's redirect
correction additionally used two local origins: zero destination requests, retained valid
snapshot and no hidden fallback. These are bounded regression observations, not blanket
coverage or browser certification.

Required coverage floors remain 90% for the configured Rust/Python/whole-web denominators
and 90% Node lines/branches/functions. Every hand-written worker remains in the runtime
denominator. The current local Rust gate passes at 95.63%, including the
grazing-event correction. Python selected-scope and Node/whole-web gates passed
for the earlier range runtime as recorded in the linked reports. These
source-bound local results do not establish a complete hosted CI or platform
qualification run for the latest artifact.

## Held qualification and release work

The [matched-TT apparent-coordinate characterization](APPARENT_EPOCHS_20261104.md)
adds144 independent geocentric directions and retains27 normal-profile baseline failures. Separate
diagnostics identify material target-theory and aggregate long-term rotation
differences. An isolated TOP-target switch still fails 27 samples; no product
formula or accuracy budget was changed. The full supported calendar remains.

The [2026-11-04 geometric-vector investigation](GEOMETRIC_VECTORS_20261104.md)
measures29 normal-profile baseline failures among160 DE441 vectors at the unchanged intended budget.
Independent evaluation confirms agreement with the retained normal-tier source;
an isolated higher-tier experiment still fails 19 samples. Deep-time accuracy
remains held, with full residuals and immutable references retained.
The same follow-up refreshes local Rust coverage at 95.54% and verifies both
rebuilt WASM binaries are byte-identical to the previously tested range artifact.

The later [grazing-event correction](GRAZING_EVENTS_20261104.md) changes the
ephemeris runtime: it recovers short rise/set intervals, rejects zero-valued
tangencies and preserves exact boundary roots. It has its own rebuilt artifact
and worker evidence; the vector follow-up's byte-identity statement applies
only to that earlier build. Physical event accuracy remains held.

- Independent astronomical qualification for current v3 ranges/apparent place/events;
  separate raw corpora now support sampled pointing and range regressions.
  The eight current registry records remain TOP2013 source-parity samples.
- Upstream coefficient data/code notice applicability and distribution/package
  correspondence. Exact input/serializer/output reconstruction now passes locally;
  [provenance and remaining gaps](COEFFICIENT_PROVENANCE.md) retain the separate hold.
- Preserve canonical moon source/model/output/image correspondence and enforce
  both required pinned-image CI jobs. Current native generation is qualified;
  diagnostic ARM runs remain outside that acceptance scope.
- Full acceptance/failure matrix, cross-platform performance and physical mobile/browser
  checks; manual screen-reader, focus, contrast and complete accessibility evidence.
- Real-image registration and empirical magnetic/forecast uncertainty calibration.
- Hosted job metadata/settings, protected profile/acceptance evidence, registry, served
  bytes, returning-client transitions and executed production rollback.

The local release path builds one immutable candidate, then verifies its exact artifact
rather than rebuilding during promotion. Missing protected settings or accepted evidence
holds promotion; see [delivery](RELEASE_DELIVERY.md). No local report grants deployment,
registry publication, scheduling or external data-acquisition authority.

## Operational boundary

`space_weather_operational` is false. Fields are normalized, transport is reduced,
meridional circulation is not implemented, and no operational warning, navigation or
mission-safety use is supported. Research/learning intent does not itself establish a
qualified release. See [SPEC](SPEC.md), [validation](VALIDATION_PLAN.md) and
[RFC alignment](RFC_ALIGNMENT.md).

## Approved Sun integration candidate

The owner-approved Sun Surface Lab v2 is integrated in a PR candidate with a 1K default, 2K/4K controls, optional prominences off and a 4K README reference capture. It preserves the separate AIA and visible modes. See [RFC 0010](rfcs/0010-approved-sun-look.md). This entry does not establish merge, deployment, or physical mobile qualification.
