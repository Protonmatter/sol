# RFC 0012: My Sky location and peak altitude

- Status: Draft
- Authors: Codex
- Created: 2026-12-13
- Target: My Sky
- Requirements: `SOL-UX-005`, `SOL-UX-002`, `SOL-UX-003`, `SOL-PRIV-001`, `SOL-ARCH-001`

## Summary

Show where and when the map applies, select an object and jump to its calculated
peak altitude without opening the scientific inspector. Make location storage opt-in.

## Context

On a phone, the example observer and search action were below the map. Setting a
location or changing providers saved coordinates automatically. This change adds no
place lookup, time zone resolver, visibility prediction or new ephemeris calculation.

## Requirements

SOL-UX-005 requires that My Sky MUST show the displayed observer and time zone above
the map, offer direct object search, jump only to an available validated peak and
return to live time. Coordinates MUST be saved only by explicit choice and MUST be
removable. ADR 0003 still governs device civil time and remote consent.

## Design

Use the last admitted snapshot for the observer, clock and selected direction.
Take the event time and geometric altitude from the selected body's transit for
the observer mean-solar day. Submit the exact instant through existing Sky requests.
Display direction from the resulting snapshot. Retain the prior sky through ordinary
errors. Forgetting a location discards that sky and any pending share preview.

## UX and accessibility

A compact strip above the dome offers local name matching, a location shortcut,
peak and Now. The existing date shortcut and full catalogue remain available.
Native controls support keyboard and touch. Keep feedback visible on failure.

## Security and privacy

Validate stored, typed, linked and device coordinates. Use once leaves any prior
save intact. Keep the existing storage key and allow storage errors without
claiming persistence or deletion. Changing location returns to on-device calculation.
Provider preferences and shared links cannot authorize storage or transmission.

## Alternatives

A second event solver would duplicate the engine. Inferring a civil zone from
longitude would be misleading near borders and daylight-saving changes.

## Risks

Peak altitude can occur in daylight or below the horizon. Show geometric values
and preserve visibility limits. Disable jumps during updates or after failure.

## Acceptance criteria

- At 320 and 390 pixels the example, time zone and actions precede the map.
- Search for Saturn, jump to its event, read its direction and return to Now.
- Missing events, invalid input and stale results cannot move the clock to a guessed time.
- Manual edits cancel pending device results. Validation feedback survives sky
  updates and replaces any earlier save confirmation.
- A live refresh preserves focus on the peak button and blocks stale activation.
- Reload restores only an explicit save. Forget clears the save and restores the example.

## Validation

Node regressions cover request identity, time, storage and consent. Chromium with
staged WASM exercises responsive layout, keyboard search, peak and reload behavior.
Use the existing coverage gates and inspect phone and desktop captures.

## Rollout and rollback

Ship with the static web build. Review CI browser evidence and storage errors.
Revert the UI change if needed, accounting for the prior version's automatic saves.
No new service, telemetry, stored format or schema migration is required.

## Documentation

Update README, specification, traceability, instructions and UX guidance together.
