# #269 — Sign-in artwork replacement proposal

**Status:** proposal for owner review, prepared 2026-12-09. **Nothing is wired in:** `SignInScreen` still shows `splash-poster.jpg` and `splashv1.mp4`, as the issue requires until a replacement is reviewed.
**Authority:** design proposal only, subordinate to `PRODUCT.md` (Brand Personality, Anti-references), `DESIGN.md`/`DESIGN.json` and issue [#269](https://github.com/BenWassa/argus/issues/269).

## Proposal

[`assets/issue-269/signin-index-proposal.svg`](assets/issue-269/signin-index-proposal.svg) is an original flat vector (1280 × 720, about 2 KB) drawn only in Signal on Slate token colours:

- **Ground:** `surface-2`, the colour of the existing `.signin-media` frame, so `object-fit: contain` letterboxing is invisible at every aspect ratio.
- **Subject:** a closed index (cover `surface-4`, spine and page block in the muted/line ramp) carrying a plain eye mark. The eye refers to Argus without the shield, badge or "field manual" lettering of the current art.
- **Accent:** one signal-yellow (`action`) ribbon marker: the single yellow element, as in the app.
- **Readout:** "ARGUS" in International Morse (`·− ·−· −−· ··− ···`) as solid rounded dits and dahs, tying the entry to the app's Morse core.

It has no text, no generator mark, no texture, gradient, glow, translucency, shield or military iconography.

## Captures

These are Chromium captures of the real `tokens.css`, `global.css` and `SignInScreen.css`, with the proposal SVG in place of the poster and the regrade filter removed. The Google mark is a placeholder in these captures only.

| Width | Capture |
| --- | --- |
| 320 × 640 | [320](assets/issue-269/signin-proposal-320.png) |
| 390 × 844 | [390](assets/issue-269/signin-proposal-390.png) |
| Desktop 1280 × 800 | [desktop](assets/issue-269/signin-proposal-desktop.png) |
| Short landscape 844 × 390 | [landscape](assets/issue-269/signin-proposal-landscape.png) |

At 320px "Continue with Google" used to wrap onto two lines. A small-screen padding rule (2026-12-09, in production CSS) now keeps it on one line; it can still wrap under large text.

## Owner decisions needed

1. **Accept or reject the treatment.**
2. **Video.** The proposal is static. The recommendation is to drop `splashv1.mp4` (about 800 KB of offline footprint), so the poster, reduced-motion fallback, media-error fallback and "video end frame" are all the same image. The alternative is to commission a matching animation, for example the Morse readout lighting once.
3. **Regrade filter.** The `grayscale/contrast/brightness` filter exists only to cool the old sepia photograph. The SVG is already in token colours, so the filter should be removed when it ships.

## Wiring (once accepted)

Change `poster` to the SVG under `public/media/`, remove the `<video>` element and `onError`/`videoReady` states if the video is dropped, and delete the filter rule. Sign-in, focus, restoring/busy/error states and the auth boundary are unaffected because the media is `aria-hidden` presentation. Update `SignInScreen.test.tsx` media assertions, the build-size report and asset provenance (original work, drawn in this repository).
