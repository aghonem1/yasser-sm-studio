# Reel quality gate (Ahmed, 15 Dec 2026: "how do we ensure the quality of output?")

Written after the first format tests (fx1–fx6) shipped to Ahmed with text overlaps and a prayer sitting pose that read as "bent backwards". Cause: poses were reused without being looked at, and the work was reviewed on 150-pixel thumbnails. A reel may only be delivered or published once it passes all five steps below.

## 1. Poses: only from the checked library
- `remotion/src/qa/PoseSheet.tsx` (composition `qa-poses`) draws every pose large. Render it (`npx remotion still src/index.ts qa-poses out/poses.png --browser-executable=/usr/bin/google-chrome`) and look at it before using a pose that is new to a reel.
- Prayer: stand, takbir, folded, ruku, sujud from `P`; **sitting in prayer = `P.jalsa`** (exported as `JALSA` from `remotion/src/trackb/kit.tsx`, also on PoseSheet) (hips above the heels, thighs sloping to the knees, shins flat behind, `seat: 0`). **Never `P.sit`** for prayer: it is sitting on the floor with the legs out in front.
- Big pose changes ease with no overshoot (`lerpPose` + `inOut`, never `settle` with `outBack`). Standing → sujud goes down through the heels (see `moveTo` in `remotion/src/fx/FX.tsx`).
- Check every pose change at full size: stills at +0.2, +0.4, +0.6, +0.8 s into each change, cropped to the figure, looked at. Feet stay on the floor, knees bend forward, nothing bends backwards.

## 2. Layout: the automatic overlap check
- Every composition is wrapped with `withQA` in `remotion/src/Root.tsx`, so the probe runs in every reel; nothing to add per episode. Register new compositions the same way (`component={withQA(X)}`).
- The kits are already tagged: Track B (`Captions` text:cap, `BigArabic` text:big, `PhraseWords` text:phrase, `Tag` text:tag, `Figure` fig:figure), One Word (every absolutely placed text block, text:oNNN), The List (text:lNNN, `Words`, the sketch fig:sketch), the quiz (text:qNNN). New text or figures drawn in an episode outside the kit get their own `data-qa="text:<name>"` / `"fig:<name>"` / `"over:<name>"` tag.
- Run `cd remotion && node qa_layout.mjs <comp>[,<comp>] 0.5`. It renders a frame every 0.5 s (no images, about 10 s per 30 s of reel), measures every tagged element (text by its visible glyphs only), and **fails** on:
  - TEXT-OVERLAP: two visible text blocks overlap (boxes trimmed 20% top and bottom, since font line boxes are taller than the ink)
  - TEXT-ON-FIGURE: text over a figure or prop
  - OUTSIDE-SAFE-AREA: text left of x 40, right of x 1040, above y 110 or below y 1575 (Instagram's header and caption zone)
  - UNDER-IG-BUTTONS: text in the like/comment/share column (x > 945, y > 1100)
  - TEXT-ON-FRAME-0: any text on the first frame
  - A box crossing an edge or the buttons for one sample only (text sliding through a transition) is printed as `warn`, not a fail.
- One Word runs its own zone check as well: `COMP=epNN node qa_oneword.mjs 5` must print QA PASSED **and** `qa_layout.mjs` must print PASS.
- Fix and re-run until it prints PASS for every composition. No scheduled task publishes a reel that has not passed.
- Baseline, 15 Dec: b17–b20, l07, l08, q03 and fx1–fx6 pass. ep27 (already posted) fails one stage label under the buttons at 16.5–19 s; q02 (pre-sprint) shows text on frame 0. Kit fixes made that day: One Word caption rows shrink to stay inside x 135–945; List quote and end banner narrowed, sketch 6% smaller; quiz options and reveal line pulled in from the right.

## 3. Full-size review
- `cd remotion && node stills_at.mjs out/stills <comp>@<sec>,<comp>@<sec>` writes full-size JPEG stills at chosen moments (use it for every pose change and every moment `qa_layout` warned about).
- After rendering, a 1-frame-every-2–3-s sheet at 270 px per frame (not smaller), plus full-width crops of every pose change and every verse card. Looked at, line by line: Arabic marks, cut-off words, figures readable against the background (silhouettes need a rim light on dark scenes).

## 4. Sound
- −14 LUFS, true peak ≤ −1 dB; music and SFX silent under every Qur'an verse and dhikr reading (the audio script prints the peak inside each window); Arabic words and Yasser's name checked with `tools/asr.py`.

## 5. Ahmed signs off the first reel of every new format
- The first reel of a format goes to Ahmed before any scheduled task makes that format. Later reels of an approved format go out after steps 1–4.
