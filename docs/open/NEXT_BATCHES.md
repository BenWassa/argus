# Next batches — current Argus execution checkpoint

**Status:** active, updated 2026-12-09 after reconciling against GitHub (main at v1.8.0). **Authority:** operational queue and dependency map only. Product requirements remain in their owning issue, `PRODUCT.md`, `DESIGN.md`, [progress architecture](PROGRESS_ARCHITECTURE.md), [role decisions](ISSUE_197_ROLE_DECISION_RECORD.md) and the [offline-first contract](ISSUE_113_OFFLINE_FIRST_RUNTIME.md). This is not a release record or a substitute for real-device and domain review.

## Closed since the 2026-10-22 checkpoint

#276 (learning rule), #280 (shared haptics), #223/#274/#275/#277 (UI polish), #273 (CI scope) and its draft #278, and #214 (superseded; IndexedDB is canonical via #293). #279's domain and UI shipped in #285 and #292. The [previous checkpoint](../closed/NEXT_BATCHES_2026_10_22.md) is archived.

## Work that can proceed without a device

| Item | Current truth | Next action | Gate |
| --- | --- | --- | --- |
| [#113 offline-first](ISSUE_113_OFFLINE_FIRST_RUNTIME.md), draft [PR #310](https://github.com/BenWassa/argus/pull/310) | Merges cleanly with main at v1.8.0; typecheck and 2 274 unit tests pass on the merge result (checked 2026-12-09) | Owner review of the Profile "Pending sync"/"Sync conflicts" rows; then reconnect e2e and cloud recovery before fresh seed | Owner review; real Firebase and installed-PWA offline launch |
| [#279 Morse speed](morse/ISSUE_279_MORSE_SPEED.md) | Shipped; Slice 3 simulation review passed 2026-12-09 with no formula change | None in code. Optional round score and "Switch to Read" remain deliberately deferred | Pixel/Gboard/TalkBack under #281 |
| [#269 sign-in artwork](ISSUE_269_SIGNIN_ARTWORK.md) | Original SVG proposal and captures in the repo; not wired in | Owner accepts or rejects it and decides whether to keep the video | Owner review |
| Drafted authored curricula: SI Prefixes, CAF ranks (#325), Beaufort (#322), Compass Bearings (#323), NATO Alphabet and Radio Numbers (#324, ported from #332) | Written, audited against the catalog and played end to end in the real runner; **not registered** (generated lessons still served). See the [source trace](ISSUE_296_AUTHORED_LESSONS_TRACE.md) | Owner approves registration: one `AUTHORED` entry each, plus `registry.test.ts` | Owner approval only; no outside review is needed |
| Learning workstreams [#320](https://github.com/BenWassa/argus/issues/320)–[#326](https://github.com/BenWassa/argus/issues/326) | Drafts #327 (OODA/safety), #330 (Clouds), #332 (communications; its NATO and Numbers parts are now ported here, so only the marine parts remain) are clean against main. #344's Signal Flags curriculum is now ported here, unregistered, so #344 (which has merge conflicts and an older Radio Procedure copy) can be closed | Close #344 as superseded; register Signal Flags when the flag-plate review passes | Owner mock approval; qualified medical/firearm, radio/VHF and maritime review; Clouds needs ≥70 independently reviewed real photos |

## Device- or human-only gates (skipped in agent batches)

- Pixel acceptance: #225/#233 UI overhaul, #281 haptic calibration, #221 Morse consolidation, #188 send games, #193 Home, v1.5.0 Communicator, #296 authored lessons.
- Domain review: radio #150, maritime #147/#148, Analyst #197, SCUBA assets #132, badge art #192.
- External permission: CAF insignia #178 (written DND/CAF permission not yet requested).

Use the [consolidated checklist](HUMAN_ACCEPTANCE_CHECKLIST.md) for these. A green CI job, owner-approved mockup, merged PR and physical acceptance are **different evidence types**.
