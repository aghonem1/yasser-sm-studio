# Reel quality gate (Ahmed, 15 Dec 2026: "how do we ensure the quality of output?")

Written after the first format tests (fx1–fx6) shipped to Ahmed with text overlaps and a prayer sitting pose that read as "bent backwards". Cause: poses were reused without being looked at, and the work was reviewed on 150-pixel thumbnails. A reel may only be delivered or published once it passes all five steps below.

## 1. Poses: only from the checked library
- `remotion/src/qa/PoseSheet.tsx` (composition `qa-poses`) draws every pose large. Render it (`npx remotion still src/index.ts qa-poses out/poses.png --browser-executable=/usr/bin/google-chrome`) and look at it before using a pose that is new to a reel.
- Prayer: stand, takbir, folded, ruku, sujud from `P`; **sitting in prayer = `jalsa`** in PoseSheet (hips above the heels, thighs sloping to the knees, shins flat behind, `seat: 0`). **Never `P.sit`** for prayer: it is sitting on the floor with the legs out in front.
- Big pose changes ease with no overshoot (`lerpPose` + `inOut`, never `settle` with `outBack`). Standing → sujud goes down through the heels (see `moveTo` in `remotion/src/fx/FX.tsx`).
- Check every pose change at full size: stills at +0.2, +0.4, +0.6, +0.8 s into each change, cropped to the figure, looked at. Feet stay on the floor, knees bend forward, nothing bends backwards.

## 2. Layout: the automatic overlap check
- Every text block carries `data-qa="text:<name>"`; figures and props `data-qa="fig:<name>"`; cards meant to sit over dimmed art `data-qa="over:<name>"`. Put `<QAProbe />` (from `remotion/src/qa/QAProbe.tsx`) inside the composition's root.
- Run `cd remotion && node qa_layout.mjs <comp>[,<comp>] 0.5`. It renders a frame every 0.5 s, measures every tagged element, and **fails** on:
  - TEXT-OVERLAP: two visible text blocks overlap
  - TEXT-ON-FIGURE: text over a figure or prop
  - OUTSIDE-SAFE-AREA: text left of x 40, right of x 1040, above y 110 or below y 1575 (Instagram's header and caption zone)
  - UNDER-IG-BUTTONS: text in the like/comment/share column (x > 945, y > 1050)
  - TEXT-ON-FRAME-0: any text on the first frame
- Tag the lines inside a block separately when they could collide (number, phrase, transliteration, meaning).
- Fix and re-run until it prints PASS for every composition.

## 3. Full-size review
- After rendering, a 1-frame-every-2–3-s sheet at 270 px per frame (not smaller), plus full-width crops of every pose change and every verse card. Looked at, line by line: Arabic marks, cut-off words, figures readable against the background (silhouettes need a rim light on dark scenes).

## 4. Sound
- −14 LUFS, true peak ≤ −1 dB; music and SFX silent under every Qur'an verse and dhikr reading (the audio script prints the peak inside each window); Arabic words and Yasser's name checked with `tools/asr.py`.

## 5. Ahmed signs off the first reel of every new format
- The first reel of a format goes to Ahmed before any scheduled task makes that format. Later reels of an approved format go out after steps 1–4.
