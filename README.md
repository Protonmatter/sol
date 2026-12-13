# Sol — solar and sky research explorer

Sol is a local-first research and learning application: a reduced solar-surface model,
an observer's sky, and a Solar System view. The static browser uses native ES modules
and audited Rust engines through raw WebAssembly. No runtime framework or bundler is required.

![Earth rendered in SOL's Illustrative look, with blue oceans, land, cloud layers and a thin atmospheric limb](docs/images/earth-illustrative-look.png)

*Earth rendered by SOL in [PR #115](https://github.com/Protonmatter/sol/pull/115),
captured from the GitHub-built `0c0c2a1` candidate. NASA July 2004 surface imagery
with historical cloud/night layers and illustrative lighting and cloud depth.
See [Earth appearance and provenance](docs/rfcs/0009-sites-earth-v7.md).*

![Approved illustrative Sun at 4K, with boiling surface cells, textured dark regions, bright active regions and a feathery corona](docs/images/sun-approved-look-4k.png)

*Actual 4096 × 4096 WebGL export from the approved Sun Surface Lab v2, at time zero
with optional prominences off. The Solar System integration defaults to **1K**, with
**2K** and **4K** selectable in the Sun controls. This image records the approved
appearance reference; it does not claim a deployed release. See
[Sun appearance, controls and provenance](docs/rfcs/0010-approved-sun-look.md).*

## Current state

The September 2026 correctness/experience changes are **implemented locally, not released
or fully qualified**. RFC 0002 remains Accepted. Existing public site/crate versions are
separate artifacts and have not been revalidated as matching this checkout. Passing local
tests do not establish hosted CI, accepted scientific/manual evidence or production approval.

Live contracts are [solar-state-snapshot.v3](docs/solar-state-snapshot-v3.schema.json),
[ephemeris-snapshot.v4](docs/ephemeris-snapshot-v4.schema.json), and
`system-snapshot.v1`. Historical ephemeris v3 and v2 remain separately inspectable; live readers reject
unsupported versions rather than silently relabelling data.

## What the application does

- **Sun:** an original NASA SDO/AIA observation with archival capture time and credits opens
  the experience. Research mode provides reduced Carrington-frame transport and illustrative
  cycle examples. The observation and model retain separate source identities. Current model
  region anchors are distinct from immutable birth positions. Activity variance is an
  illustrative scalar proxy; magnetic uncertainty is unavailable and confidence is a
  heuristic score, not a calibrated probability.
- **My Sky** shows the observing location and clock above the horizon map. Start with
  the New York example or change location. Find an object, jump to its peak altitude
  and use **Now** to resume live updates. Peak altitude can occur in daylight or below
  the horizon. Choose device time or UTC in **Date & time**.
- **Solar System:** WebGL2 and map views, catalogue-backed stars, body selection and
  independently selectable display scales. Display inflation is not physical distance.
  Moon interpolation is withheld outside its documented window; it is not a navigation
  or mutual-event ephemeris.
- **Explore first:** concise Sky/System cards show accepted scene facts. Search, location,
  time and detailed tools open on intent. Camera shortcuts use the existing physical centers;
  body selection does not open the full control panel. Verified NASA/mission archive previews
  remain separate from the 3-D appearance; unsupported sphere textures stay disabled.
- **Planet looks (candidate):** Solar System → View → Planet appearance
  offers attributed Solar System Scope maps for Mercury, Venus, Mars, Jupiter, Saturn,
  Uranus and Neptune. These artistic reconstructions appear by default in fresh
  sessions; Source-qualified remains selectable. See [RFC 0007](docs/rfcs/0007-illustrative-planet-looks.md) for review
  status and limits, and the [rollout review](docs/PLANET_ROLLOUT_REVIEW_20260925.md)
  for local evidence and outstanding delivery steps.
  Saturn's Illustrative look keeps the recovered Look Lab color response and defaults
  to sunlight shared with its rings and moons. Shadows follow the modeled Sun as the
  camera moves. Its body card also offers an explicit Look Lab inspection light to
  reveal polar colors, with moon-transit shadows disabled in that mode.
- **Earth Look Lab appearance (candidate):** the latest published Sites Earth
  joins Illustrative look: NASA July 2004 surface, dark-ocean grading, 1.6 display
  exposure, and the recovered cloud-volume/texture-lighting recipe. Source-qualified
  restores the existing Earth; daily swaths, sea ice and HDR retain that path.
  See [RFC 0009](docs/rfcs/0009-sites-earth-v7.md) for provenance and limits.
- **Sun appearance (candidate):** Solar System uses the approved illustrative Sun
  at 1K by default. Select The Sun to choose 2K/4K, pause surface evolution or
  enable optional moving prominences. AIA 171 and Visible-light approximation remain
  selectable; the separate Sun observation/research workspace is unchanged.
- **Sources and limits:** persistent presentation metadata identifies the displayed
  epoch, source/provider and degraded/unavailable state. An observed image is not a
  registered model overlay: current registration assessment never permits compositing.

Full solar solving, Sky events/tracks and System metadata run in bounded workers.
Latest-intent scheduling cancels obsolete work and validates engine/schema/ABI/release/
generation identities before publication. The System view retains a fixed nine-body,
27-f64 position fast path; a local microprofile is not a cross-device performance guarantee.

**Use once** and **Use device location once** keep the location in memory for this
visit. **Save on this device** stores the entered coordinates in this browser.
**Forget location** removes that save and restores the example. Changing location
returns to on-device calculation.

Remote Sky is optional and requires an explicitly configured recipient and session-only
consent before either health or location/time requests. Redirects are rejected before
transmission to another recipient. Failure retains the last valid snapshot with visible
status; local recovery is explicit. Share/export previews disclose the captured exact
location/time before copying or downloading.

## Run a local preview

Use an existing locked Rust toolchain with the WASM target, Python 3.11+, and Node 22.12+
with this repository's pinned development tooling. Building is offline once dependencies
and toolchains are installed. New output directories prevent accidental replacement.

```powershell
$candidateSha = git rev-parse HEAD
python tools/build_wasm.py --locked --out-root build/wasm-review
python tools/build_web.py --wasm-dir build/wasm-review --out-root build/site-review --release-id local-review-1 --source-sha $candidateSha --repository OWNER/REPOSITORY --run-id 1
python -m http.server 8000 --bind 127.0.0.1 --directory build/site-review
```

Replace the repository placeholder with the actual candidate identity. Open the loopback
preview in a browser. A dirty checkout's HEAD is lineage only, not exact source attestation.
Do not serve the source tree as a production artifact or hand-edit cache tokens.

See [instructions](docs/INSTRUCTIONS.md), [operations](docs/OPERATIONS.md) and
[artifact delivery](docs/RELEASE_DELIVERY.md) for validation, immutable namespaces,
explicit update/rollback and held promotion policy.

## Data and evidence

Public source acquisition is separately authorized network work. Default validation uses
committed fixtures and references. Acquisition retains original bytes in immutable source
bundles; derivation validates a complete research bundle before atomically selecting its
pointer. Snapshot, observations, feed status and cycle frames cannot be mixed across
bundle identities. Freshly generated does not mean freshly observed or published.

- [Current specification](docs/SPEC.md) and [status/holds](docs/STATUS.md)
- [Solar v3 semantics](docs/SOLAR_V3_MIGRATION.md) and [ephemeris v3 semantics](docs/EPHEMERIS_V3.md)
- [Coefficient provenance and regeneration gaps](docs/COEFFICIENT_PROVENANCE.md)
- [Canonical generation](docs/CANONICAL_GENERATION.md) and [data sources](docs/DATA_SOURCES.md)
- [Validation plan](docs/VALIDATION_PLAN.md), [accuracy contract](docs/ACCURACY_CONTRACT.md)
  and [requirements](docs/REQUIREMENTS.md)

The three analytic coefficient blobs now have pinned upstream identities and an offline
reconstruction path that reproduces the shipped bytes. A clean checkout still needs
separately acquired, hash-matching upstream inputs; distribution/notice clearance and
independent continuous-accuracy qualification remain held. See
[coefficient provenance and reconstruction](docs/COEFFICIENT_PROVENANCE.md).
The eight TOP2013 registry records prove source-theory parity at recorded samples only,
not independent pointing/range/event accuracy. The separate
[canonical moon asset contract](docs/CANONICAL_GENERATION.md) is qualified for its pinned
Linux x86_64 image and exact current sources; Windows ARM64 regeneration is diagnostic
and may differ. Those results do not qualify the full production release.

## Development checks

```powershell
cargo test --workspace --locked
cargo clippy --workspace --all-targets --locked -- -D warnings
npm test
python tools/typecheck_web.py
python tools/validate_sdlc.py
python tools/validate_docs.py
python tools/validate_ux_contract.py
```

Run the risk-specific Python, contract, staged-browser and coverage commands in the
validation plan as well. Existing 90% coverage floors are requirements, not a claim that
this local tree currently passes every coverage/platform gate. No full accessibility
conformance or operational forecast authority is claimed.

Sol is not for navigation, occultation prediction, mission safety or operational
space-weather warnings. `space_weather_operational` remains false. The application's
original code retains MIT OR Apache-2.0 terms. The
[solar-ephemeris component](crates/solar-ephemeris/NOTICE-EPHEMERIS.md) is declared
LGPL-3.0-only and includes its complete notices and preferred coefficient inputs.
Third-party visual/data notices retain their own scope. See the
[component source and delivery work](docs/LGPL_COMPONENT_20261106.md) for current
engineering verification and distribution limits.
