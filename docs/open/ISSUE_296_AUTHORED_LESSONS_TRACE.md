# Issue #296 — Authored lessons: source trace

> **Status: Wave 1 authored and registered; Greek Alphabet and Vessel Day Shapes added 2026-11-03; Radio Procedure added 2026-11-06; SI Prefixes, CAF Rank Equivalencies, Beaufort Scale, Compass Bearings, NATO Alphabet and Radio Numbers drafted, unregistered, 2026-12-09; Pixel acceptance pending.** Provenance for each hand-authored curriculum. It records where each step's content comes from and adds no source, convention or subject authority of its own. Scope and gate: [ISSUE_296_AUTHORED_LESSONS.md](ISSUE_296_AUTHORED_LESSONS.md).
> **Authority:** the existing topic scope, Learn content and sources in [`bearingTopics.ts`](../../src/domain/navigation/bearingTopics.ts) and the scored banks in [`bearingBanks.ts`](../../src/domain/navigation/bearingBanks.ts), and for OODA Loop and Greek Alphabet the topics in [`catalogSeed.ts`](../../src/domain/library/catalogSeed.ts). For Vessel Day Shapes, authority is the existing maritime topic, scored bank and cited Collision Regulations linked below. For Radio Procedure it is [radioTopics.ts](../../src/domain/radio/radioTopics.ts) and the RIC-22 record in [ISSUE_150_RADIO_TEXT_PROGRAMME.md](ISSUE_150_RADIO_TEXT_PROGRAMME.md). Argus notation and exercise conventions keep their editorial status.

## OODA Loop (`ooda-loop`)

Every step restates the four scored stage/function answers or the topic's own "How the stages connect" bullets (orientation shaped by experience, culture and heritage; a decision is a hypothesis; action is the test and its result is new information; the circle is a mnemonic for order and feedback runs between stages). Nothing else is claimed. Source: Boyd, *A Discourse on Winning and Losing* (Air University Press); USMC OCS Academic Preparation Guide, as already cited by the topic.

## Whole-Circle Bearings

Curriculum: [whole-circle-bearings.ts](../../src/domain/learning/authored/whole-circle-bearings.ts). Verification: [whole-circle-bearings.test.ts](../../src/domain/learning/authored/whole-circle-bearings.test.ts).

Topic/item authority: [bearingTopics.ts](../../src/domain/navigation/bearingTopics.ts), `wholeCircleLearn` and the `whole-circle-bearings` scope; [bearingBanks.ts](../../src/domain/navigation/bearingBanks.ts), `A1_READ_BEARINGS`, `A1_FIND_BEARINGS`, `readBearingItems()` and `findBearingItems()`. The topic already cites NOAA — Navigation Training Manual and NRCan — Using a compass. No sources are added.

All item numbers below use the full prefix `whole-circle-bearings-item-`. Every listed item is asked directly and repeated in its stage's final checkpoint.

| Stage ID / Title | Scored items | Instruction and feedback traced | Existing Learn / bank source |
| --- | --- | --- | --- |
| `reading-the-dial` / Reading the Dial | `01`, `02`, `03` (037°T, 128°T, 205°T) | Clockwise from true north; three digits and T suffix; cardinal anchors; quadrant check; errors from counting anticlockwise, changing the origin or reading the opposite end. | “Reading a bearing” bullets and 037°T visual; “Quadrant check” paragraph and table; first three A1 read cases and `misreadings()`. |
| `close-to-north` / Close to North | `04`, `05`, `06` (291°T, 005°T, 355°T) | North-west reading; 005° just east and 355° just west of north; 10° separation; 360° written 000°; confusion between the two sides. | “Reading a bearing” notation bullet; “Quadrant check” north-west row; “Close to north” paragraph and visual; remaining A1 read cases. |
| `finding-the-ray` / Finding the Ray | `07`, `08`, `09` (072°T → A, 163°T → B, 250°T → C) | Start at true north, check the quadrant, count clockwise to the lettered ray; feedback identifies anticlockwise and wrong-origin readings. | “Reading a bearing”; “Quadrant check”; first three A1 find cases and their computed ray distractors. |
| `checking-the-quadrant` / Checking the Quadrant | `10`, `11`, `12` (344°T → D, 135°T → E, 270°T → F) | North-west, south-east and due-west checks; feedback identifies the specific mirrored ray or wrong quadrant. | “Reading a bearing” west anchor; “Quadrant check” table; final three A1 find cases and their computed ray distractors. |

Shown dials use the scored item's existing figure. Their authored `altText` describes that figure's actual ray angles and labels; it does not substitute the Learn example's different figure. The test checks each shown ray against the real figure data. Every answer and all four options are checked against the banks; numeric answers and selected ray bearings are also checked with `formatBearing()` / `normalize()` from [bearings.ts](../../src/domain/navigation/bearings.ts). The 005°/355° separation and full-turn notation are verified with `angularSeparation()` and `formatBearing()`.

Ray-finding uses `complete` so the target bearing remains visible beside the lettered figure: the current runner replaces a pictured `choose` prompt with “Which one is this?”. No runner change is included. Scope remains visual dial reading and ray finding; no declination, reciprocal calculations, compass handling or field navigation is added.

## Reciprocal Bearings

Curriculum: [reciprocal-bearings.ts](../../src/domain/learning/authored/reciprocal-bearings.ts). Verification: [reciprocal-bearings.test.ts](../../src/domain/learning/authored/reciprocal-bearings.test.ts).

Topic/item authority: [bearingTopics.ts](../../src/domain/navigation/bearingTopics.ts), `reciprocalLearn` and the `reciprocal-bearings` scope; [bearingBanks.ts](../../src/domain/navigation/bearingBanks.ts), `A2_CASES` and `reciprocalItems()`. The topic already cites NOAA — Navigation Training Manual. No sources are added.

All item numbers below use the full prefix `reciprocal-bearings-item-`. Every listed item is asked directly and repeated in its stage's final checkpoint.

| Stage ID / Title | Scored items | Instruction and feedback traced | Existing Learn / bank source |
| --- | --- | --- | --- |
| `adding-a-half-turn` / Adding a Half Turn | `01`, `02`, `03` (037°T → 217°T, 112°M → 292°M, 146°G → 326°G) | Opposite direction on the same line and north reference; add 180°; distinguish mirror readings and 90° turns. | Overview; “The rule” steps, 037°T example and straight-line visual caption; first three A2 cases and their mirrored/quarter-turn distractors. |
| `wrapping-the-turn` / Wrapping the Turn | `04`, `05`, `06` (203°T → 023°T, 264°M → 084°M, 350°T → 170°T) | Add 180°, then subtract 360° at or above 360°; worked sums 383°, 444°, 530°; distinguish unwrapped sums from mirrors. | “The rule” steps and 225°/350° wrap examples; A2 cases 4–6. Unwrapped choices expose omission of the existing normalization step. |
| `checking-the-return` / Checking the Return | `07`, `08`, `09` (183°G → 003°G, 357°M → 177°M, 000°T → 180°T) | Wrap near north; keep three digits; take the reciprocal again to return to the start; exact 000°/180° boundary. | “The rule” steps and 000°/180° table rows; “Two checks” reciprocal-of-answer bullet; A2 cases 7–9. |
| `reversing-the-ray` / Reversing the Ray | `10`, `11`, `12` (225°M → 045°M, 071°T → 251°T, 295°G → 115°G) | Below 180° add, otherwise subtract 180°; back along the same diagrammed line; preserve T/M/G; conversion is a separate step. | Overview; “The rule” shortcut, 225° example and straight-line visual caption; north-reference limitation; final three A2 cases, including the two diagram cases. |

The numeric practice examples are the existing A2 inputs, using only the rule already taught in Learn. Every `choose` / `complete` answer is checked against `reciprocal()`, `formatBearing()` and `reciprocalItems()`. Tests also verify the intermediate sums, wrapping, shortcut examples, 180° separation, and return to the original bearing. Both diagram `show` steps retain the existing scored figure's exact alternative text. Diagram questions use `complete` to keep “from B back to A” visible in the current runner.

Scope remains one north reference per reciprocal. There are no declination values, reference conversions, new north definitions or field-navigation claims. The source's existing limitations remain in Reference. No `AUTHORED` registry wiring is included in this content draft.


## True & Magnetic North (`north-references-declination`)

Data: [`north-references-declination.ts`](../../src/domain/learning/authored/north-references-declination.ts). Verification: [`north-references-declination.test.ts`](../../src/domain/learning/authored/north-references-declination.test.ts).

Item numbers below are the suffixes of the actual `north-references-declination-item-NN` ids returned by `bearingTopics()`. All 16 items are asked before their stage's final checkpoint. No grid conversions are introduced in this topic.

| Stage id / title | Scored items | Teaching and feedback trace | Existing source authority |
|---|---|---|---|
| `naming-the-norths` / Naming the Norths | 02, 04 | `northReferencesLearn` → **Three norths**: true north points toward the geographic North Pole; magnetic north follows the local horizontal magnetic field; a compass needle aligns with it; grid north follows the vertical map grid. T/M/G names reuse those definitions. Choices distinguish the pole, field and grid. Bank: `northConceptItems()` entries 2 and 4. | Topic's NRCan **Magnetic components** and **Using a compass** sources; T/M/G notation is the stated Argus convention. |
| `signing-declination` / Signing Declination | 01, 03 | **Three norths** defines D between true and magnetic north, positive east and negative west. **Why declination is always supplied** states location/time dependence and the need for a current authoritative local value. Topic limitations state that practice offsets are invented. Wrong choices confuse the pair, reverse the sign or assume a fixed value/threshold. Bank: `northConceptItems()` entries 1 and 3. | Topic's NRCan **Magnetic components** and **Magnetic declination** sources; invented practice offsets are explicitly editorial. |
| `true-to-magnetic` / True to Magnetic | 05–08 | **Converting true and magnetic bearings** gives M = T − D and the 090°T / +10° and 070°T / −12° examples. All four exercises are exactly `A3_CASES[0..3]`. Wrong choices add instead of subtracting D, drop the west sign, or omit conversion. | Same existing NRCan definitions and east-positive convention, expressed using the topic's Argus notation and exercise bank. |
| `magnetic-to-true` / Magnetic to True | 09–12 | The same Learn table gives T = M + D. Examples and questions use only `A3_CASES[4..7]`, including signed west values. Wrong choices subtract instead of adding D, drop the west sign, or omit conversion. | Same existing sources and Argus exercise convention; numerical examples are bank cases. |
| `wrapping-through-north` / Wrapping Through North | 13–16 | **Converting true and magnetic bearings** explicitly normalizes to 000°–359°, including 365° → 005° and −5° → 355°. Exercises are exactly `A3_CASES[8..11]`. Wrong choices retain an unnormalized number or reverse the sign/operation. Three digits and T/M suffixes reuse the stated Argus convention. | Existing Learn normalization rule, topic scope and A3 exercise bank; no local declination is asserted. |

The test builds the topic through `bearingTopics()`, passes full coverage and figure ids to `checkCurriculum`, checks unique stage/step ids and checkpoint membership, and recomputes all 12 arithmetic `choose`/`complete` answers with `convert` and `formatBearing`. It also checks the six worked `show` bodies against real conversion/normalization results. The topic has no scored figure items; its Learn-only north schematic is not copied into a new scored item. Compass handling, field navigation and current local declination remain outside these lessons' scored boundary, as in the topic scope.

## Grid North & Map Bearings (`grid-north-map-bearings`)

Data: [`grid-north-map-bearings.ts`](../../src/domain/learning/authored/grid-north-map-bearings.ts). Verification: [`grid-north-map-bearings.test.ts`](../../src/domain/learning/authored/grid-north-map-bearings.test.ts).

Item numbers below are the suffixes of the actual `grid-north-map-bearings-item-NN` ids returned by `bearingTopics()`. All 12 items are asked before their stage's final checkpoint. The four figure items have authored text equivalents on their `show` steps.

| Stage id / title | Scored items | Teaching and feedback trace | Existing source authority |
|---|---|---|---|
| `reading-north-diagrams` / Reading North Diagrams | 01–04 | `gridNorthLearn` → **Three angles, three names** defines magnetic declination, grid declination and convergence. Its visual caption names solid/dashed/dotted north lines and warns against measuring exaggerated angles. Limitations require the printed values and date. **One rule for every conversion** supplies the signed C convention. The east/west positions and clockwise order come from `A4_DIAGRAMS[0..3]`; alt text describes those actual rays without treating the drawn angle as a margin value. Wrong choices reverse side, confuse coincident lines or select the wrong pair of norths. | Topic's existing NRCan **Magnetic declination**, **Orienting a Topographic Map**, **Using a compass** and **Magnetic components** sources. Signed C is explicitly the topic's Argus convention. |
| `using-the-map-margin` / Using the Map Margin | 05–08 | **One rule for every conversion** gives M = G − g and G = M + g for MN east of GN. Its signed-offset rule covers west as negative. Cases are exactly `A4_DIRECT_CASES[0..3]`, including 004°M with g = −7°, which wraps to 357°G. Wrong choices reverse conversion, omit it, drop the west sign or omit normalization. | Existing grid/magnetic relation and Argus signed-offset practice bank; no current margin value is supplied. |
| `using-signed-offsets` / Using Signed Offsets | 09–10 | **One rule for every conversion**: offsets T = 0°, M = D, G = C; add the starting offset and subtract the target offset. The Learn table gives M = G + C − D and G = M + D − C. Exercises and the signed-C worked example are exactly `A4_MIXED_CASES[0..1]`. Wrong choices swap offsets, omit C or drop C's west sign. The ordered steps apply the existing general rule. | Existing NRCan distinctions; the signed-convergence arithmetic and exercise values are stated Argus conventions. |
| `converting-a-back-bearing` / Converting a Back Bearing | 11–12 | **A margin relation and a back bearing** supplies the 060°G → 050°M → 230°M trace and the reciprocal-first 240°G → 230°M check. **One rule for every conversion** says both routes must agree. Second case is exactly `A4_TWO_STEP_CASES[1]`: 330°M → 320°G → 140°G. The first gap asks the intermediate conversion of item 11; its final choice and checkpoint ask the scored back bearing. Wrong choices omit conversion, omit the reciprocal or reverse the offset signs. | Existing Learn case study, topic's combined-conversion scope and `A4_TWO_STEP_CASES`; normalization/reciprocal arithmetic uses the existing bearing functions. |

The test builds the topic through `bearingTopics()`, supplies all four scored figure ids and full coverage to `checkCurriculum`, checks stage/step identity and local checkpoint membership, and compares the clockwise order to the actual diagram bank. All nine arithmetic `choose`/`complete` answers are verified with `convert`, `gridDeclination`, `reciprocal` and `formatBearing`, including the intermediate forward conversion. Six worked `show` bodies are verified against the same real functions; both reciprocal/conversion routes are checked for both combined cases. No plotting, coordinates, resection or field competence is added. Direct T↔G numeric exercises are not added because the existing scored bank has none; the existing general offset rule still names T, M and G.

## Greek Alphabet (`greek-alphabet`)

Curriculum: [greek-alphabet.ts](../../src/domain/learning/authored/greek-alphabet.ts). Verification: [greek-alphabet.test.ts](../../src/domain/learning/authored/greek-alphabet.test.ts). Registered with owner approval on 2026-11-03.

Topic/item authority: [catalogSeed.ts](../../src/domain/library/catalogSeed.ts), `GREEK_LETTERS` and the Greek topic's overview, “Where letters are easy to confuse”, limitations and existing Unicode 18.0 Greek and Coptic source. The curriculum's nameslist URL is another presentation of that cited Unicode source. Glyph-outline cues describe the shipped prompts, not an added writing or pronunciation convention.

All item numbers below use the prefix `greek-alphabet-item-`. Each new item is shown and asked directly, then repeated in its stage's final checkpoint. Review items retain their original identities and answers.

| Stage ID / Title | Scored items (new; review) | Instruction and feedback traced | Existing Learn / bank source |
| --- | --- | --- | --- |
| `familiar-shapes` / Familiar Shapes | 01, 02, 05, 09 | Alpha Α α, Beta Β β, Epsilon Ε ε, Iota Ι ι; Latin-like capitals and distinctive small forms; Beta/Epsilon contrast. | Exact glyph/name pairs in `GREEK_LETTERS`; overview's small-form distinction and Latin-like capitals bullet. Outline cues describe those glyphs. |
| `distinctive-outline` / Distinctive Outlines | 04, 11, 16, 24; 01, 02 | Delta Δ δ triangle versus Lambda Λ λ; Pi Π π versus Omega Ω ω; use both case forms. | Exact bank pairs and overview; closed triangle, legs and case-form comparisons describe the shipped glyphs. Omicron/Omega names and forms are bank entries 15/24. |
| `similar-capitals` / Similar Capitals | 03, 07, 12, 13; 04, 11 | Gamma Γ γ, Eta Η η, Mu Μ μ, Nu Ν ν; right-angle outline; Eta/Nu and Mu/Nu contrasts; Greek small letters are not Latin n/u/v. | Bank pairs; Latin-like capitals/small forms bullets. U+03BC is Unicode's Greek small mu, matching item 12; visual stroke cues describe the actual prompts. |
| `deceptive-lookalikes` / Deceptive Lookalikes | 10, 15, 17, 19; 07, 13 | Kappa Κ κ, Omicron Ο ο, Rho Ρ ρ, Tau Τ τ; Latin lookalikes do not determine names; Rho/Kappa and Omicron/Omega contrasts. | Bank pairs, Unicode code points and Latin-like capitals/small forms bullets; Tau's stroke cue describes τ. |
| `easily-confused` / Easily Confused | 06, 14, 18, 20; 13, 17 | Zeta Ζ ζ versus Xi Ξ ξ; Nu Ν ν versus Upsilon Υ υ; Sigma Σ σ ς is one letter with a final small form. | Exact bank pairs; Learn's ζ/ξ and ν/υ comparison bullet and final-sigma bullet; Unicode final sigma U+03C2. The scope fixes 24 letters, not 25. |
| `finish-and-mix` / Finish and Mix | 08, 21, 22, 23; 14, 18 | Theta Θ θ horizontal stroke versus Phi Φ φ vertical stroke; Chi Χ χ versus Psi Ψ ψ centre stem/arms; voluntary review and optional Test limited to glyph pair → English name. | Exact bank pairs and their visible outlines; Latin-like capital/small Chi bullets; topic scope and limitations. Optional Test and voluntary review are existing learning-path behavior, not subject claims. |

All four-choice answers and contrast keys reuse those bank names and prompts. Summaries restate the same visual distinctions. Tests check all 24 exact Unicode prompts/answers, objective coverage, unique options, readable stage ids, title-case titles of at most 40 characters, six stages of at most 16 steps, earlier-letter reviews and final checkpoints. No arithmetic is present. No scored item, topic id or item id changes; no glyph production, alphabetical-order assessment, word reading or pronunciation is added.

Feedback timing follows the owner decision of 2026-11-03 for every lesson: first miss shows colour, a visual cue and styled “Try again” without explanation; explanation appears after a second miss. Registration uses the existing wave-1 progress policy without migration: generated ticks do not carry into authored stages, while Test history, evidence and completion remain untouched.

## Vessel Day Shapes (`vessel-day-shapes`)

Curriculum: [vessel-day-shapes.ts](../../src/domain/learning/authored/vessel-day-shapes.ts). Verification: [vessel-day-shapes.test.ts](../../src/domain/learning/authored/vessel-day-shapes.test.ts).

Topic/item authority: [maritimeTopics.ts](../../src/domain/maritime/maritimeTopics.ts), `shapesLearn`, `shapeEntries` and the topic scope; [maritimeBanks.ts](../../src/domain/maritime/maritimeBanks.ts), `dayShapeItems()`; [statuses.ts](../../src/domain/maritime/statuses.ts), `DAY_SHAPE_STATUS_ORDER`, `shapeState()` and the canonical shape stacks. Existing source: [Collision Regulations, Schedule 1](https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.%2C_c._1416/FullText.html), Rules 26, 27 and 30 and Annex I §6. No new source or scored content is added.

All item numbers below use the full prefix `vessel-day-shapes-item-`. Each of the five items is asked directly and repeated in a checkpoint. Every stage puts its summary before its final checkpoint.

| Stage ID / Title | Scored items | Instruction and feedback traced | Existing Learn / bank source |
| --- | --- | --- | --- |
| `shape-ball-count` / Count the Balls | `01`, `02`, `04` | One ball identifies anchor, two vertical balls identify not under command, three vertical balls identify aground. Shows, choices, explanations and summary contrast these counts. | “Five arrangements” entries and count/order paragraph; item 01 / Rule 30(a)(i), item 02 / Rule 27(a)(ii), item 04 / Rule 30(d)(ii). Black shapes: Learn overview and Annex I §6(a). |
| `shape-middle-diamond` / Check the Middle | `03`, `04` | Ball–diamond–ball identifies restricted ability to manoeuvre; the middle diamond distinguishes it from three round balls. Two-option contrast and feedback reuse the same two canonical figures and full answers. | “Five arrangements” entries and contrast paragraph; item 03 / Rule 27(b)(ii), item 04 / Rule 30(d)(ii). |
| `shape-fishing-cones` / Points Together | `05`, `03` | Two cones meet at their points; this shared fishing shape covers trawling and other fishing. Contrast and feedback distinguish these cones from ball–diamond–ball, without inferring fishing type. | Fishing entry note and contrast paragraph; item 05 / Rules 26(b)(i) and 26(c)(i), item 03 / Rule 27(b)(ii). |
| `shape-mixed-signals` / Mix the Five Displays | `01`–`05` | Recap only: count balls, check middle shape, identify cones meeting at their points. All five canonical items appear in the checkpoint. Summary describes the separate optional Test, an app flow rather than a maritime claim. | Same five entries and Learn overview/contrast paragraph; existing separate Test behavior. |

Authored show alternative text describes only the actual canonical geometry and does not name the answer. Choose/checkpoint steps use the shipped stimulus alternatives. Answer strings and distractors are exact shipped answers; original scored options and all topic/item ids are unchanged. No signal absence, universal carriage requirement, collision avoidance or operational competence is inferred; existing Learn limitations remain in Reference.

Source check recorded 2026-11-03: the above five mappings and geometry were checked against the shipped bank, Learn and the existing Canadian Collision Regulations source (Rules 26/27/30 and Annex I §6). The owner accepted this check instead of a separate maritime reviewer for this topic only; all other wave 2 topics keep their human review gate. Feedback timing follows the owner decision: first miss has colour, a visual cue and styled “Try again” without explanation; explanations appear after the second miss in every lesson. No runner changes are included here.

## Radio Procedure (`radio-procedure`)

Curriculum: [radio-procedure.ts](../../src/domain/learning/authored/radio-procedure.ts). Verification: [radio-procedure.test.ts](../../src/domain/learning/authored/radio-procedure.test.ts). Browser: [authoredLessons.spec.ts](../../e2e/authoredLessons.spec.ts).

Topic/item authority: [radioTopics.ts](../../src/domain/radio/radioTopics.ts), `SCORED_PROWORDS`, `radioProcedureItems` (items 01–12 words, 13–15 call orders) and `radioProcedureLearn` (call-order table, “never REPEAT” bullet, limitations). Existing source: ISED RIC-22 Appendix A and §§4.8, 4.10, 4.13 and 4.14, as recorded in [ISSUE_150_RADIO_TEXT_PROGRAMME.md](ISSUE_150_RADIO_TEXT_PROGRAMME.md). No marine, aeronautical or operating guidance, and no new scored content, is added.

All item numbers use the prefix `radio-procedure-item-` (01 ACKNOWLEDGE, 02 AFFIRMATIVE, 03 CORRECTION, 04 GO AHEAD, 05 NEGATIVE, 06 OUT, 07 OVER, 08 READ BACK, 09 ROGER, 10 SAY AGAIN, 11 STAND BY, 12 WILCO, 13 one-station call, 14 ALL STATIONS call, 15 message handling). Meanings and orders are read from the shipped items; every option is another shipped meaning. Each call order is asked once, by building it from blocks, and again in the checkpoint; the option-choice form is what the optional Test asks.

| Stage ID / Title | Scored items | Instruction and feedback traced | Existing Learn / bank source |
| --- | --- | --- | --- |
| `words-that-agree` / Words That Agree | 09, 12, 01, 02, 05 | ROGER, WILCO, ACKNOWLEDGE, AFFIRMATIVE and NEGATIVE shown with the shipped meaning and asked; a word-from-meaning contrast of ROGER, WILCO and ACKNOWLEDGE. Explanations recombine the shipped meanings of the words compared. | Learn “Scored words”; RIC-22 Appendix A. |
| `ending-and-turns` / Ending and Turns | 07, 06, 04, 11 | OVER, OUT, GO AHEAD and STAND BY shown and asked; OVER versus OUT contrast. STAND BY feedback follows the shipped meaning (the sender pauses and will call). | Learn “Scored words”; RIC-22 Appendix A. |
| `fixing-mistakes` / Fixing Mistakes | 10, 08, 03 | SAY AGAIN, READ BACK and CORRECTION shown and asked; “never REPEAT” shown; SAY AGAIN versus READ BACK contrast. | Learn “Scored words” and the call-order bullet “Use SAY AGAIN or READ BACK, never REPEAT”; RIC-22 §4.13 for SAY AGAIN. |
| `call-order` / Call Order | 13, 14, 15 | The three published orders shown, then built by tapping blocks (called station, THIS IS, calling station, invitation to reply; ALL STATIONS first; call, addressee reply, message, acknowledgement or ending). | Learn “Call order” table and “The called station is always named first”; RIC-22 §§4.8, 4.10, 4.14. |
| `putting-it-together` / Putting It Together | 01–15 | Learn limitation (recall only, not radio training, an operator certificate or permission to transmit), two contrasts (OVER/OUT, SAY AGAIN/READ BACK), summary and a checkpoint of all fifteen. | Learn limitations; the same items. |

Source check accepted 2026-11-06: the owner accepted this source check instead of a separate radio reviewer for this topic only; Signal Flags and the other wave 2 topics keep their review gate.

**Cannot be verified from repo-recorded sources.** The repo records the RIC-22 check of every key as done by the implementer only; the independent ROC-M reviewer worksheet ([ISSUE_150_HUMAN_REVIEW.md](ISSUE_150_HUMAN_REVIEW.md)) is blank, and SAY AGAIN is a composition from §4.13, not a quotation of Appendix A. RIC-22 itself was not re-read in this pass. Three explanation lines are paraphrases rather than quotations and should be read by the reviewer: GO AHEAD (“tells the other station to proceed with its message”, direction implied by the call), STAND BY (“wait and I will call you”), and the stage 4 summary (“Name who you call first, then THIS IS, then yourself, then invite a reply”, a paraphrase of the Learn table). The Learn “Broadcast” row and the 12 unscored Appendix A words are not taught.

## SI Prefixes (`si-prefixes`) — drafted, not registered

Curriculum: [si-prefixes.ts](../../src/domain/learning/authored/si-prefixes.ts). Verification: [si-prefixes.test.ts](../../src/domain/learning/authored/si-prefixes.test.ts) and the runner walkthrough [DraftedCurriculaWalkthrough.test.tsx](../../src/features/learn/stage/DraftedCurriculaWalkthrough.test.tsx). **Not in `AUTHORED`**; the app still serves generated SI lessons. Drafted 2026-12-09 from the #325 specification.

Topic/item authority: `SI_PREFIXES` and the `si-prefixes` Learn content in [`catalogSeed.ts`](../../src/domain/library/catalogSeed.ts), which cites the BIPM SI Brochure (9th edition). No source is added. The test checks all 24 power → "name (symbol)" strings against the catalog and, independently, the 24 exponents against the BIPM table order; it also checks that micro uses the micro sign U+00B5 and that Greek mu U+03BC never appears.

All item numbers use the prefix `si-prefixes-item-`.

| Stage ID / Title | New items | Instruction and contrasts traced | Existing Learn source |
| --- | --- | --- | --- |
| `everyday-anchors` / Everyday Anchors | `10` kilo, `09` mega, `15` milli, `16` micro | M vs m; micro vs milli | "Symbols are case-sensitive … M (mega) differs from m (milli)"; "micro uses Greek mu (µ)"; "multiples use capitals except da, h, k" |
| `increasing-magnitudes` / Increasing Magnitudes | `08` giga, `07` tera, `06` peta, `05` exa | Adjacent 10³ steps | "Above kilo and below milli, steps are 10³" |
| `largest-multiples` / Largest Multiples | `04` zetta, `03` yotta, `02` ronna, `01` quetta | Q vs R; Y vs Z | Overview: "Ronna, quetta, ronto and quecto were added in 2022" |
| `small-submultiples` / Small Submultiples | `17` nano, `18` pico, `19` femto, `20` atto | p vs P (only after pico is introduced); a vs f | 10³-step and case bullets |
| `smallest-submultiples` / Smallest Submultiples | `21` zepto, `22` yocto, `23` ronto, `24` quecto | q vs Q; r vs R | 2022 overview; case bullet |
| `near-the-base` / Near the Base | `12` deca, `11` hecto, `13` deci, `14` centi | da vs d; c vs h | "Between them, hecto, deca, deci and centi step by one power"; "Deca alone has two letters (da)" |
| `mixed-magnitudes` / Mixed Magnitudes | none | Mixed review of the case pairs and micro | All of the above |

Every choice uses four catalog answers, answer-first in the data; the runner shuffles. Explanations restate the item's own power and answer, plus the show cue. There is no conversion, unit-writing or reverse-recall exercise; the topic's limitations exclude these. The spec's log-scale renderer is not included because it needs #296-owned UI primitives and separate sign-off; lessons render as text.

**To register:** after owner approval, add `'si-prefixes': siPrefixesCurriculum` to `AUTHORED`, add the id to `registry.test.ts`, and flip the "is not served yet" assertion in `si-prefixes.test.ts`.

## CAF Rank Equivalencies (`caf-rank-equivalencies`) — drafted, not registered

Curriculum: [caf-rank-equivalencies.ts](../../src/domain/learning/authored/caf-rank-equivalencies.ts). Verification: [caf-rank-equivalencies.test.ts](../../src/domain/learning/authored/caf-rank-equivalencies.test.ts) and [DraftedCurriculaWalkthrough.test.tsx](../../src/features/learn/stage/DraftedCurriculaWalkthrough.test.tsx). **Not in `AUTHORED`.** Drafted 2026-12-09 from the #325 specification.

Topic/item authority: `CAF_RANK_LEVELS` and `cafRankEquivalenciesTopic()` in [`cafRankTopic.ts`](../../src/domain/military/cafRankTopic.ts), which cite QR&O 3.01/3.08, CAFMPI 01/26 and the CAF military ranks page. The curriculum reads every prompt, answer and option from the topic's own 38 items at load time. It does not retype them.

| Stage ID / Title | Levels | Contrast and note traced | Existing source |
| --- | --- | --- | --- |
| `junior-ranks` / Junior Ranks | 19, 18, 17, 16 | Master Sailor vs Sailor 1st Class; appointment note | Learn bullets "MCpl/MS is an appointment…" and "…splits the one Private/Aviator rank into Basic and Trained" |
| `sergeants-to-chiefs` / Sergeants to Chiefs | 15, 14, 13, 12 | CPO2 vs CPO1 | Ladder table |
| `cadets-and-junior-officers` / Cadets and Junior Officers | 11, 10, 9, 8 | Sub-Lieutenant vs Lieutenant(N) | Ladder table |
| `senior-officers` / Senior Officers | 7, 6, 5 | Captain(N) is Colonel, not Captain (spec key for `item-05`) | Ladder table |
| `general-and-flag-officers` / General and Flag Officers | 4, 3, 2, 1 | Rear-Admiral vs Commodore | Ladder table |
| `mixed-hierarchy` / Mixed Hierarchy | 5, 8, 9, 16, 17, 18, 13, 3 | Sailor 2nd vs 3rd Class | Learn bullet "QR&O 3.01 defines 17 statutory ranks…" |

Each level is shown as one text row (Army, RCAF, RCN with abbreviations) and asked in both directions. Distractors are known traps first (Colonel/Captain, MCpl/Cpl, Basic/Trained), then the nearest levels in the same direction. The spec's parallel-ladder primitive is not included because it needs #296-owned UI. There are no insignia or images (#178 licence closed), and no command, seniority or qualification claim.

**To register:** add `'caf-rank-equivalencies': cafRankEquivalenciesCurriculum` to `AUTHORED`, add the id to `registry.test.ts`, and flip the "is not served yet" assertion.

## Beaufort Scale (`beaufort-wind-scale`) — drafted, not registered

Curriculum: [beaufort-wind-scale.ts](../../src/domain/learning/authored/beaufort-wind-scale.ts). Verification: [beaufort-wind-scale.test.ts](../../src/domain/learning/authored/beaufort-wind-scale.test.ts) and [DraftedCurriculaWalkthrough.test.tsx](../../src/features/learn/stage/DraftedCurriculaWalkthrough.test.tsx). **Not in `AUTHORED`.** Drafted 2026-12-09 from the #322 ledger ([step keys](ISSUE_322_AUTHORED_STEP_KEYS.md#beaufort--detailed-exercise-and-remediation-map)).

Authority: `BEAUFORT`, `BEAUFORT_AT_SEA` and `BEAUFORT_ON_LAND` in [`catalogSeed.ts`](../../src/domain/library/catalogSeed.ts), now exported and read directly (ECCC table; force 12 as 64 knots or more per WMO/Met Office). Pictures are the four approved #129 panels via `beaufortPanel()` in [`weatherVisuals.ts`](../../src/domain/library/weatherVisuals.ts), unchanged; the Learn guide renders from the same rows. No source or asset is added.

| Stage ID / Title | Forces | Content traced |
| --- | --- | --- |
| `calm-to-gentle` / Calm to Gentle | 0–3 | Force → term and range; ECCC sea/land effects verbatim; panel 0–3; contrast Gentle vs Light breeze |
| `breeze-builds` / Breeze Builds | 4–6 | As above, panel 4–6; measured 17 kt → Force 5 and 22 kt → Force 6 (ledger's teaching examples) |
| `gale-and-storm` / Gale and Storm | 7–12 | As above, panels 7–9 and 10–12; contrast Strong gale vs Strong breeze |
| `thresholds` / Thresholds | 3–12 | Measured knots either side of 10/11, 16/17, 27/28, 33/34, 40/41, 63/64; one force per speed |
| `mixed-wind-scale` / Mixed Wind Scale | mixed | Interleaved force → answer; summary restates the topic limitation (not a forecast) |

Every pictured show says the picture illustrates a range and "a still image cannot diagnose an exact force" (Learn guide wording). No choose step carries a picture. Measured-knot questions are formative teaching of the scored bands; the test parses the bands from the scored answers independently and checks every threshold. The topic's Test, item ids and answers are unchanged. The ledger's "can one photograph prove Force 8?" item and text-observation intervals are not included: the runner has no item-free choice step, and the observation intervals would need new keyed judgements.

**To register:** add `'beaufort-wind-scale': beaufortWindScaleCurriculum` to `AUTHORED`, add the id to `registry.test.ts`, and flip the "is not served yet" assertion.

## Compass Bearings (`cardinal-bearings`) — drafted, not registered

Curriculum: [cardinal-bearings.ts](../../src/domain/learning/authored/cardinal-bearings.ts). Verification: [cardinal-bearings.test.ts](../../src/domain/learning/authored/cardinal-bearings.test.ts) and [DraftedCurriculaWalkthrough.test.tsx](../../src/features/learn/stage/DraftedCurriculaWalkthrough.test.tsx). **Not in `AUTHORED`.** Drafted 2026-12-09 from the #323 lesson outline (anchors → diagonals → read the ray and mixed rounds → wrap to 000°).

Authority: the `cardinal-bearings` topic in [`catalogSeed.ts`](../../src/domain/library/catalogSeed.ts): eight point → degree items, the overview ("measured clockwise from north", "spaced by 45°", "0° for north; 360° represents the same direction … outside the chosen eight-value boundary") and its NOAA source. Dials use the existing `angle-dial` figure.

| Stage ID / Title | Items | Content traced |
| --- | --- | --- |
| `four-anchors` / Four Anchors | 01 North, 03 East, 05 South, 07 West | Clockwise from north; East vs West contrast |
| `between-the-anchors` / Between the Anchors | 02, 04, 06, 08 | 45° spacing; Southeast vs Southwest contrast |
| `around-the-rose` / Around the Rose | all | Read four rays back to a point (formative); four degree recalls; 360° is north, written 0° |

The test checks each point's degrees against the scored answer and as index × 45°, and checks every dial pointer against its item's bearing. Dial-reading questions never name the answer in the picture's alt text. Point-from-dial is the inverse the #323 issue says needs review *as a scored Test*; here it is formative only and adds no item.

**To register:** add `'cardinal-bearings': cardinalBearingsCurriculum` to `AUTHORED`, add the id to `registry.test.ts`, and flip the "is not served yet" assertion.

## NATO Alphabet (`nato-phonetic`) and Radio Numbers (`radiotelephony-numbers`) — drafted, not registered

Curricula: [nato-phonetic.ts](../../src/domain/learning/authored/nato-phonetic.ts) and [radiotelephony-numbers.ts](../../src/domain/learning/authored/radiotelephony-numbers.ts). Verification: [communications.test.ts](../../src/domain/learning/authored/communications.test.ts) and [DraftedCurriculaWalkthrough.test.tsx](../../src/features/learn/stage/DraftedCurriculaWalkthrough.test.tsx). **Not in `AUTHORED`.** Ported 2026-12-09 from draft PR #332 and rebuilt to the current rules: summary before the final checkpoint, title-case stage titles, explanation only after a second miss, and no claim taken from a source the topic does not cite. #332's two marine curricula stay there, gated on the #150 radio review; these two topics need no outside review.

**NATO Alphabet.** Authority: the catalog's `NATO` list and the topic overview ("one standardized code word to each letter … The official spellings include Alfa and Juliett"), citing NATO. Six packets (A–E, F–J, K–N, O–R, S–V, W–Z), each shown and asked, with two review letters from the previous packet. "Alpha" and "Juliet" are distractors because the overview names the official forms. #332's RAMN "Juliet" note is dropped: RAMN is not a source of this topic. A final **Spell It Out** stage orders code words for MAP, RADIO, WINDY, QUICK, FOX and JUMP, as written practice only.

**Radio Numbers.** Authority: the catalog's `RADIOTELEPHONY_NUMBERS` (ISED RIC-22 §4.3, printed spelling) and the topic's "How numbers are said on air" bullets. Four packets (0–3, 4–6, 7–9, markers), with the ordinary English word (THREE, FIVE, NINE…) as the usual wrong option. **Digits on Air** asks the four worked examples from the Learn bullets (75, 5,800, 11,000, 121.5); the test checks that each example appears in the topic's Learn text. No hearing or speaking claim is made.

**To register:** add each curriculum to `AUTHORED`, add the ids to `registry.test.ts`, and flip the "is not served yet" assertions.
