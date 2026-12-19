import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b24.json';
import EX from '../excerpts.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, loadFonts, figureJoints, JALSA,
  Figure, P, Pose, lerpPose, chestAt, headAt, Captions, Heart, Mat, Bubble, Glyph, Cross, Sack, Hands, Chain, Thread,
  RoadGlow, Ripple, moodAt, Sky, Ground, Cam, camTransform, settle, walkByDistance, PhraseWords,
} from './kit';

// =====================================================================================
// Track B · 24 · إِيَّاكَ نَعۡبُدُ between two prayers (the promise), kit v2, growth-sprint build (sprint-v2)
// From "My Prayer" by Yasser Fares, Ch.11 "Between Two Prayers: Carry the Light", printed p.56:
//   "The aim is not to remain in the prayer space all day, but to let something of the prayer remain in your heart as you move through
//   the day. Prayer is provision for the road, and the distance between one prayer and the next is where that provision is spent.
//   When you make a promise, remember: "You alone we worship" - keeping faith is part of worship. … If you find that your prayer has
//   not changed some part of your conduct, do not make that a door to despair or to abandoning the prayer. Let it become an honest
//   question: Where did the connection break between what I said and what I did? Then return to prayer repentant and seeking help…"
// Qur'an: 1:5 words 0–1 from quran/verse.py only (EX['1:5'], both sources agree). VERSE windows = line 1 (the verse and its English),
//   "You alone we worship" in line 5, and the verse in line 9: no music, calm motion, whooshes only (scripts/episodes/b24_audio.py).
// Not used (other rows of the same page: B25–B30): the decision, success, failure, being wronged; p.57 (family, colleagues).
// Hook (GROWTH SPRINT rule 3; subject-first, a small story; 12 words): "He gave his word at noon. His prayer had already named it."
// Last line (sendable, said and shown large; the book's "keeping faith is part of worship"): "Keeping your word is part of worship."
//
// WORLD (one road, x): the mat of the last prayer at -450 · his spot 300 · A, the man he gives his word to (teal), at 740 · the mat of
//   the next prayer at 1500 (line 4) · the sack of provision drops at 120 (line 4).
// THROUGH-LINE: his word, a gold thread from his hand to A's hand. It grows on "gave his word", glows on the verse, sags grey when his
//   conduct has not changed, stretches across the road when he returns to the mat, and is taut and bright on the last line.
// CAMERA: frame-0 framing (him walking up to A at noon) → PUSH-IN on the verse → pans left and out to the mat → BIG PULL-BACK (zoom 0.36)
//   on "spent between two prayers": the whole road, mat to mat → back in to him and A → close on him (dusk) → follows his walk back to the
//   mat (night) → PUSH-IN #2 on the verse → eases out along the thread to A → back to the frame-0 framing as he walks to A again (loop).
// MOODS: gold (noon, hook) → dawn (the verse; the mat; the heart) → gold (provision, the road; the promise) → dusk (conduct unchanged,
//   the broken chain) → night (return to prayer) → gold (callback) → dawn (last line) → gold (the loop back to frame 0).
//
// STORYBOARD (line → picture → what it says)
//  0  "He gave his word at noon. His prayer had already named it." → frame 0: he is already walking up to A under a high sun, no text;
//        "word": he holds out his hand, A holds out his, a gold thread grows between their hands; "noon": the sun swells; "His prayer":
//        a thought bubble pops above him with a small figure standing in prayer, hands folded   → the promise was named in prayer
//  1  "Iyyaka na'budu. You alone we worship." → dawn; PUSH-IN; he folds his hands; the verse drops in word by word, swells on na'budu;
//        the thread glows (VERSE window: calm)
//  2  "Prayer isn't meant to keep you on the mat all day." → the camera pans out left to the mat: a faint ghost of him sitting there,
//        a clock in a bubble turning; "all day": an orange cross over the ghost   → not staying on the mat
//  3  "Something of it should stay in your heart." → a small light rises from the mat and travels along the road into his chest; his heart
//        lights   → what stays
//  4  "Prayer is provision for the road, spent between two prayers." → gold; "provision": a sack drops beside him with a bounce; "spent
//        between two prayers": BIG PULL-BACK, the next mat rises far right, the road glows from mat to mat while the sack shrinks   → spent
//        on the way
//  5  "When you make a promise, remember: You alone we worship." → back in to him and A; "promise": hands out again, the thread re-forms
//        and tightens; "remember": the prayer bubble pops again; "You alone we worship": the thread glows gold, his heart lights (VERSE)
//  6  "If your prayer hasn't changed your conduct yet, don't despair." → dusk; "changed … conduct": the thread sags and turns grey, he
//        droops, head down; "don't despair": he lifts his head, a light rises in his chest
//  7  "Ask honestly: where did it break, between what I said and what I did?" → he puts a hand to his chin; above him a speech bubble
//        (said) on the left and two open hands (did) on the right, joined by a chain; "break": the chain breaks and its links drop; "said"
//        and "did" pulse in turn   → the honest question
//  8  "Then return to prayer. Say it again, and mean it." → night; he turns and walks back to the mat (planted feet, trail), the thread
//        stretching behind him to A; on the mat he folds his hands; "Say it": a ring of light; "mean it": his heart lights
//  9  "Iyyaka na'budu. Even in a promise made at noon." → gold; PUSH-IN #2; the verse large, word by word (VERSE window); "promise made at
//        noon": the camera eases out along the thread, mat to A, and it glows end to end
// 10  LAST LINE "Keeping your word is part of worship." → dawn; the line types in large; the thread pulls taut and bright; both hearts light
// 11  "One phrase from your prayer, every day." + book line → he turns and walks back toward A, the thread fades, the camera returns to
//        the frame-0 framing; the last half second has no text and he is walking up to A exactly as on frame 0 (seamless loop)
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const VERSE: string = (EX as any)['1:5'];          // إِيَّاكَ نَعۡبُدُ — quran/verse.py 1:5 0 1 only
const VW = VERSE.split(' ');

const AR = [
  'أعطى كلمتَه عند الظهر. وكانت صلاتُه قد سمّتها من قبل.', VERSE,
  'ليست الغايةُ أن تبقى على سجّادة الصلاة طوال اليوم.', 'بل أن يبقى شيءٌ منها في قلبك.',
  'الصلاةُ زادٌ للطريق، يُنفَق بين صلاتين.', `إذا وعدتَ وعدًا، فتذكّر: ${VERSE}`,
  'وإن لم تُغيّر صلاتُك شيئًا من سلوكك بعد، فلا تيأس.', 'اسأل بصدق: أين انقطعت الصلة بين ما قلتُ وما فعلتُ؟',
  'ثم عُد إلى الصلاة. قُلها من جديد، واقصِدها.', `${VERSE}. حتى في وعدٍ قطعتَه عند الظهر.`,
  '', 'كلَّ يوم، عبارةٌ من صلاتك.',
];
const KEY_EN = [['word', 'prayer'], ['alone'], ['mat', 'all'], ['heart'], ['provision', 'between'], ['promise', 'alone'], ['changed', 'despair'],
  ['break', 'said', 'did'], ['return', 'mean'], ['promise', 'noon'], [], ['every', 'day']];
const KEY_AR = [['كلمتَه', 'صلاتُه'], [], ['طوال اليوم'], ['قلبك'], ['زادٌ', 'بين صلاتين'], ['وعدتَ'], ['سلوكك', 'فلا تيأس'],
  ['انقطعت', 'قلتُ', 'فعلتُ'], ['عُد', 'واقصِدها'], ['وعدٍ', 'الظهر'], [], ['كلَّ يوم']];

const HS = 1.35;
const X = {mat: -450, me: 300, A: 740, mat2: 1500, sack: 120, start: 150};

// poses
const STAND: Pose = P.stand;
const FOLD: Pose = P.folded;
const GIVE: Pose = {...P.stand, head: -2, aR: [72, 84]};                        // holds out his hand
const DROOP: Pose = {...P.small, head: 34};
const LIFT: Pose = {...P.stand, head: -10};
const THINK: Pose = {...P.think, head: -6};

const T = {
  gave0: wt(0, 'gave'), word0: wt(0, 'word'), noon0: wt(0, 'noon'), prayer0: L[0].words[7][1], named0: wt(0, 'named'),
  iy1: L[1].words[0][1], na1: L[1].words[1][1], alone1: wt(1, 'alone'), worship1: wt(1, 'worship'),
  mat2: wt(2, 'mat'), all2: wt(2, 'all'), day2: wt(2, 'day'),
  stay3: wt(3, 'stay'), heart3: wt(3, 'heart'),
  prov4: wt(4, 'provision'), road4: wt(4, 'road'), spent4: wt(4, 'spent'), two4: wt(4, 'two'), prayers4: wt(4, 'prayers'),
  promise5: wt(5, 'promise'), remember5: wt(5, 'remember'), you5: L[5].words[6][1], worship5: wt(5, 'worship'),
  changed6: wt(6, 'changed'), conduct6: wt(6, 'conduct'), dont6: wt(6, 'dont'), despair6: wt(6, 'despair'),
  ask7: wt(7, 'ask'), where7: wt(7, 'where'), break7: wt(7, 'break'), said7: wt(7, 'said'), did7: L[7].words[13][1],
  return8: wt(8, 'return'), say8: wt(8, 'say'), again8: wt(8, 'again'), mean8: wt(8, 'mean'),
  iy9: L[9].words[0][1], na9: L[9].words[1][1], even9: wt(9, 'even'), promise9: wt(9, 'promise'), noon9: wt(9, 'noon'),
  keep10: wt(10, 'keeping'), word10: wt(10, 'word'), worship10: wt(10, 'worship'),
};
const WALK0 = [-0.6, 1.15] as const;                         // frame 0: walking up to his spot (already moving)
const WALK8 = [ST[8] - 0.05, T.say8 - 0.25] as const;         // back to the mat
const WALK11 = [ST[11] + 0.1, TOTAL] as const;                 // the loop: mat → frame-0 start, still walking
const V0 = (X.me - X.start) / (WALK0[1] - WALK0[0]);

// a walk with planted feet between two times (eased), any base pose
const seg = (t: number, t0: number, t1: number, x0: number, x1: number, base: Pose, ease = inOut) => {
  const p = ease(clamp((t - t0) / (t1 - t0))); const x = mix(x0, x1, p); const moving = t > t0 && t < t1;
  const amt = moving ? Math.min(1, Math.sin(Math.PI * clamp((t - t0) / (t1 - t0))) * 1.6) : 0;
  return {x, pose: moving ? walkByDistance(base, Math.abs(x - x0), HS, amt) : base};
};
// frame 0 / loop walk: constant speed in, eased to a stop at his spot
const walk0 = (t: number) => {
  const u = clamp((t - WALK0[0]) / (WALK0[1] - WALK0[0]));
  const p = u < 0.5 ? u * 1.1 : 0.55 + 0.45 * (1 - Math.pow(1 - (u - 0.5) / 0.5, 2));
  const x = mix(X.start - V0 * 0.6, X.me, p);
  const amt = u < 1 ? Math.min(1, (1 - u) * 3) : 0;
  return {x, pose: walkByDistance(STAND, x - (X.start - V0 * 0.6), HS, amt), d: x - (X.start - V0 * 0.6)};
};
const LOOP0 = walk0(0);   // where frame 0 has him (position and walked distance), for the seamless loop
// prayer pose changes: eased, no overshoot (QA.md §1)
const ease = (a: Pose, b: Pose, t: number, t0: number, d = 0.5) => lerpPose(a, b, k(t, t0, d, inOut));

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.me, pose: Pose = STAND, flip = false;
  if (t < ST[1] - 0.1) {   // 0: walking up to A; holds out his hand on "word"
    const w = walk0(t); x = w.x; pose = w.pose;
    // the hand goes out while the legs keep walking (arms only, small overshoot), then he looks up at the bubble
    const g = t > T.word0 - 0.35 ? outBack(clamp((t - T.word0 + 0.35) / 0.45)) : 0;
    pose = {...pose, aR: [mix(pose.aR[0], GIVE.aR[0], g), mix(pose.aR[1], GIVE.aR[1], g)], head: mix(pose.head, GIVE.head, clamp(g))};
    if (t > T.prayer0 - 0.1) pose = {...pose, head: mix(pose.head, -14, k(t, T.prayer0 - 0.1, 0.4, inOut))};
  } else if (t < ST[2] - 0.1) {   // 1: hands folded for the verse
    pose = ease({...GIVE, head: -14}, FOLD, t, ST[1] - 0.1, 0.55);
  } else if (t < ST[4] - 0.1) {   // 2–3: stands; looks back at the mat; the light comes to his chest
    pose = ease(FOLD, STAND, t, ST[2] - 0.1, 0.5);
    if (t > T.mat2 - 0.2) pose = settle(pose, {...STAND, head: 10}, t, T.mat2 - 0.2, 0.45);
    if (t > T.stay3 - 0.1) pose = ease({...STAND, head: 10}, {...STAND, head: 18}, t, T.stay3 - 0.1, 0.5);
    flip = t > T.mat2 - 0.25 && t < T.stay3 + 0.4;
  } else if (t < ST[5] - 0.1) {   // 4: looks up as the sack drops; looks along the road
    pose = settle({...STAND, head: 18}, {...STAND, head: -12}, t, ST[4] - 0.1, 0.45);
    if (t > T.spent4 - 0.2) pose = ease({...STAND, head: -12}, STAND, t, T.spent4 - 0.2, 0.5);
  } else if (t < ST[6] - 0.1) {   // 5: holds out his hand again
    pose = settle(STAND, GIVE, t, T.promise5 - 0.4, 0.45);
  } else if (t < ST[7] - 0.1) {   // 6: droops, then lifts his head
    pose = ease(GIVE, DROOP, t, T.changed6 - 0.2, 0.6);
    if (t > T.dont6 - 0.15) pose = ease(DROOP, LIFT, t, T.dont6 - 0.15, 0.55);
  } else if (t < WALK8[0]) {   // 7: hand to chin
    pose = ease(LIFT, THINK, t, ST[7] - 0.1, 0.5);
  } else if (t < WALK8[1]) {   // 8: walks back to the mat
    const w = seg(t, WALK8[0], WALK8[1], X.me, X.mat, STAND); x = w.x; flip = true;
    pose = t < WALK8[0] + 0.3 ? lerpPose(THINK, w.pose, k(t, WALK8[0], 0.3)) : w.pose;
  } else if (t < WALK11[0]) {   // 8–10: on the mat, hands folded; stands for the last line
    x = X.mat; flip = true; pose = ease(STAND, FOLD, t, WALK8[1], 0.5);
    if (t > T.mean8 - 0.2) pose = ease(FOLD, {...FOLD, head: 16}, t, T.mean8 - 0.2, 0.4);
    if (t > ST[9] - 0.1) pose = ease({...FOLD, head: 16}, FOLD, t, ST[9] - 0.1, 0.4);
    if (t > T.promise9 - 0.2) {flip = false; pose = ease(FOLD, STAND, t, T.promise9 - 0.2, 0.5);}
    if (t > T.keep10 - 0.2) pose = settle(STAND, {...GIVE, head: -4}, t, T.keep10 - 0.2, 0.5);
  } else {   // 11: walks back toward A (the loop)
    // accelerates off the mat, arrives at exactly the frame-0 position and stride phase at TOTAL (the walk continues into frame 0)
    const u = clamp((t - WALK11[0]) / (WALK11[1] - WALK11[0]));
    const x0 = LOOP0.x; x = mix(X.mat, x0, u < 0.25 ? 2 * u * u : 0.125 + (u - 0.25) * (0.875 / 0.75));
    pose = walkByDistance(STAND, x - x0 + LOOP0.d, HS, Math.min(1, (t - WALK11[0]) / 0.35));
    if (t < WALK11[0] + 0.3) pose = lerpPose({...GIVE, head: -4}, pose, k(t, WALK11[0], 0.3));
  }
  pose = {...pose, lean: pose.lean + 0.9 * Math.sin(t * 1.7)};   // breathing
  return {x, y: GROUND, pose, s: HS, flip};
};
const hero = (t: number): Hero => {
  const h = heroRaw(t), lag = heroRaw(t - 0.08);
  return {...h, pose: {...h.pose, head: mix(h.pose.head, lag.pose.head, 0.5)}};   // the head follows a beat late
};
const handAt = (x: number, pose: Pose, s: number, flip: boolean, side: 'L' | 'R') => {
  const j = figureJoints(pose); const p = side === 'R' ? j.AR.hand : j.AL.hand;
  return [x + (flip ? -1 : 1) * p[0] * s, GROUND + (j.hipY + p[1]) * s];
};

// ---------------- camera ----------------
const zl = (a: number, b: number, p: number) => Math.exp(mix(Math.log(a), Math.log(b), p));
type C3 = {x: number; y: number; z: number};
const go = (a: C3, b: C3, p: number): Cam => ({x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), z: zl(a.z, b.z, p)});
const at = (x: number, gy: number, z: number, sy = 1440): C3 => ({x, y: gy - (sy - 960) / z, z});
const HOOKV = at(480, GROUND, 0.78, 1440), VERSEV = at(330, GROUND, 1.0, 1500);
const MATV = at(-60, GROUND, 0.55, 1380), PROVV = at(240, GROUND, 0.74, 1440), WIDE = at(520, GROUND, 0.36, 1280);
const PAIRV = at(510, GROUND, 0.8, 1440), CLOSE = at(330, GROUND, 0.92, 1470), CHAINV = at(320, GROUND, 0.82, 1450);
const WALKV = (x: number) => at(x - 80, GROUND, 0.8, 1450);
const MATC = at(X.mat + 40, GROUND, 1.0, 1500), THREADV = at(150, GROUND, 0.52, 1380), LASTV = at(160, GROUND, 0.54, 1400);
const camAtT = (t: number): Cam => {
  if (t < ST[1] - 0.2) return go(HOOKV, HOOKV, 0);
  if (t < ST[2] - 0.2) return go(HOOKV, VERSEV, k(t, ST[1] - 0.2, 1.4, inOut));                       // PUSH-IN on the verse
  if (t < ST[4] - 0.1) return go(VERSEV, MATV, k(t, ST[2] - 0.2, 1.4, inOut));                        // out and left to the mat
  if (t < T.spent4 - 0.4) return go(MATV, PROVV, k(t, ST[4] - 0.35, 0.9, inOut));                   // in on the sack
  if (t < ST[5] - 0.2) return go(PROVV, WIDE, k(t, T.spent4 - 0.4, 1.5, inOut));                     // BIG PULL-BACK: mat to mat
  if (t < ST[6] - 0.2) return go(WIDE, PAIRV, k(t, ST[5] - 0.2, 1.2, inOut));                         // back in: him and A
  if (t < ST[7] - 0.2) return go(PAIRV, CLOSE, k(t, ST[6] - 0.2, 1.4, inOut));
  if (t < WALK8[0]) return go(CLOSE, CHAINV, k(t, ST[7] - 0.2, 0.9, inOut));
  if (t < ST[9] - 0.25) return go(CHAINV, WALKV(heroRaw(t).x), k(t, WALK8[0], 0.9, inOut));          // follows his walk
  if (t < T.promise9 - 0.3) return go(WALKV(X.mat), MATC, k(t, ST[9] - 0.25, 1.0, inOut));            // PUSH-IN #2 on the verse
  if (t < ST[10] - 0.1) return go(MATC, THREADV, k(t, T.promise9 - 0.3, 1.3, inOut));                 // out along the thread
  if (t < WALK11[0]) return go(THREADV, LASTV, k(t, ST[10] - 0.1, 1.6, inOut));
  return go(LASTV, HOOKV, k(t, WALK11[0], TOTAL - WALK11[0], inOut));                                // back to the frame-0 framing
};

// the last line, large (screen space): types in with the voice and stays to the end
const LastLine: React.FC<{t: number; o: number; ink: string; inkAr: string}> = ({t, o, ink, inkAr}) => {
  if (o <= 0.001) return null;
  const ws = L[10].words; const arIn = k(t, T.worship10 - 0.2, 0.4);
  const brk = ws.findIndex(([w]) => /^is$/i.test(w));
  const span = (w: string, s: number, n: number) => {const p = k(t, s - 0.08, 0.2); const key = /word|worship/i.test(w);
    return <span key={n} style={{display: 'inline-block', marginRight: '0.24em', opacity: p, transform: `translateY(${(1 - p) * 18}px)`, color: key ? C.acc : ink}}>{w}</span>;};
  return (
    <div data-qa="text:last" style={{position: 'absolute', left: 60, right: 60, top: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: o}}>
      <div style={{fontFamily: FT.enB, fontSize: 72, lineHeight: 1.12, textAlign: 'center', color: ink, letterSpacing: -1}}>
        <div>{ws.slice(0, brk).map(([w, s], n) => span(w, s, n))}</div>
        <div style={{marginTop: 8}}>{ws.slice(brk).map(([w, s], n) => span(w, s, n + 100))}</div>
      </div>
      <div dir="rtl" lang="ar" style={{fontFamily: FT.arB, fontSize: 50, lineHeight: 1.55, color: inkAr, opacity: arIn, textAlign: 'center'}}>
        <span style={{color: C.acc}}>الوفاءُ بالكلمة</span> جزءٌ من <span style={{color: C.acc}}>العبادة</span>.
      </div>
    </div>
  );
};

export const B24: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second: no text, the frame-0 picture
  const textO = 1 - loopIn;
  const m = moodAt(t, [[0, 'gold'], [ST[1] - 0.1, 'dawn'], [ST[4] - 0.1, 'gold'], [ST[6] - 0.1, 'dusk'], [ST[8] - 0.1, 'night'],
    [ST[9] - 0.1, 'gold'], [ST[10] - 0.1, 'dawn'], [ST[11] + 0.4, 'gold']]);
  const night = win(t, ST[8] - 0.3, ST[9] + 0.1, 0.6, 0.6);
  const cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y) + Math.abs(H0.pose.lean - Hp.pose.lean) * 0.6 + Math.abs(H0.pose.head - Hp.pose.head) * 0.15;
  const ink = m.ink;
  const noonSun = 1 + 0.25 * win(t, T.noon0 - 0.1, T.noon0 + 0.9, 0.25, 0.5);
  const sunPos = [cam.x + 300 / cam.z, cam.y - 230 / cam.z];
  const ch = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const hd = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const myHand = handAt(hx, H0.pose, H0.s, H0.flip, 'R');
  const endFade = 1 - k(t, ST[11] + 0.1, 1.2, inOut);

  // A, the man he gives his word to: faces him (flip), holds out his hand while the promise is made
  const aGive = Math.max(k(t, T.word0 - 0.3, 0.5, inOut) * (1 - k(t, ST[2] - 0.2, 0.6, inOut)), win(t, T.promise5 - 0.4, ST[6] + 0.3, 0.5, 0.6),
    win(t, T.promise9 - 0.3, ST[11] + 0.4, 0.5, 0.6));
  const poseA: Pose = {...lerpPose(STAND, GIVE, aGive), lean: 0.8 * Math.sin(t * 1.5 + 1)};
  const aHand = handAt(X.A, poseA, HS, true, 'R');
  const heartA = win(t, T.word10 - 0.1, ST[11] + 0.6, 0.3, 0.5);
  const heartMe = Math.max(win(t, T.heart3 - 0.1, ST[5] - 0.2, 0.3, 0.5), win(t, T.worship5 - 0.1, ST[6] + 0.2, 0.3, 0.4),
    win(t, T.mean8 - 0.05, ST[9] + 0.4, 0.3, 0.4), win(t, T.word10 - 0.1, ST[11] + 0.6, 0.3, 0.5), 0.7 * win(t, T.despair6, ST[7] + 0.2, 0.3, 0.4));

  // the thread (his word): grows on "word"; glows on the verse; fades out 2–4; re-forms on "promise"; sags grey; stretches; taut and bright
  const thrP = Math.max(k(t, T.word0 - 0.05, 0.7, inOut), t > ST[5] ? k(t, T.promise5 - 0.1, 0.7, inOut) : 0);
  const thrO = (1 - k(t, ST[2] + 0.1, 0.5) * (1 - k(t, T.promise5 - 0.15, 0.3))) * (1 - k(t, ST[11] + 0.6, 0.9));
  const sag = 0.55 * k(t, T.changed6 - 0.1, 0.9, inOut) * (1 - k(t, T.return8 - 0.2, 0.8, inOut)) + 0.12 * win(t, WALK8[0], ST[9] + 0.3, 0.3, 0.6);
  const grey = k(t, T.changed6, 0.6) * (1 - k(t, ST[9] - 0.2, 0.6));
  const thrGlow = Math.max(win(t, T.iy1 - 0.1, ST[2] + 0.2, 0.3, 0.4), win(t, T.you5 - 0.1, ST[6] + 0.1, 0.3, 0.4), win(t, T.promise9 - 0.1, TOTAL, 0.4, 0.3)) * (1 - grey);
  const thrCol = grey > 0.01 ? (grey > 0.5 ? '#8f877c' : '#c9a464') : '#e6a93b';
  const showThread = t > T.word0 - 0.1 && thrO > 0.01 && !(t > ST[2] + 0.6 && t < T.promise5 - 0.15);
  // thought bubble: a small figure in prayer (hook, "remember")
  const thinkB = outBack(k(t, T.prayer0 - 0.15, 0.4, (q) => clamp(q))) * (1 - k(t, ST[1] + 0.3, 0.35, inOut))
    + outBack(k(t, T.remember5 - 0.15, 0.4, (q) => clamp(q))) * (1 - k(t, ST[6] - 0.2, 0.35, inOut)) * (t > ST[5] ? 1 : 0);
  const thinkXY = [hd[0] - 200, hd[1] - 230];
  // 2 the ghost on the mat, the clock, the cross
  const ghostO = win(t, ST[2] + 0.2, ST[4] - 0.1, 0.4, 0.4);
  const clockB = outBack(k(t, T.mat2 - 0.1, 0.4, (q) => clamp(q))) * (1 - k(t, ST[3] - 0.1, 0.35, inOut));
  const crossG = k(t, T.all2 - 0.05, 0.3, (q) => clamp(q));
  // 3 the light from the mat to his chest
  const lightRun = k(t, T.stay3 - 0.3, T.heart3 - T.stay3 + 0.3, inOut);
  const lightO = win(t, T.stay3 - 0.35, T.heart3 + 0.25, 0.2, 0.25);
  // 4 the sack (provision) drops, then shrinks as it is spent; the next mat rises; the road glows mat to mat
  const sackDrop = outBack(k(t, T.prov4 - 0.15, 0.45, (q) => clamp(q)));
  const sackS = 1.1 * (1 - 0.55 * k(t, T.spent4, T.prayers4 - T.spent4 + 0.8, inOut));
  const sackO = k(t, T.prov4 - 0.15, 0.2) * (1 - k(t, ST[5] + 0.3, 0.5));
  const mat2P = outBack(k(t, T.two4 - 0.2, 0.45, (q) => clamp(q)));
  const mat2O = k(t, T.two4 - 0.2, 0.3) * (1 - k(t, ST[6], 0.6));
  const roadP = k(t, T.spent4 - 0.05, T.prayers4 - T.spent4 + 0.7, inOut);
  const roadO = 1 - k(t, ST[5] + 0.3, 0.6);
  // 7 the chain between said and did
  const chainO = win(t, ST[7] - 0.05, WALK8[0] + 0.3, 0.4, 0.3);
  const chainP = k(t, ST[7] - 0.05, 0.7, inOut);
  const chainBreak = k(t, T.break7 - 0.05, 0.9, inOut);
  const saidB = outBack(k(t, T.where7 - 0.4, 0.4, (q) => clamp(q))) * (1 + 0.12 * win(t, T.said7 - 0.1, T.said7 + 0.5, 0.15, 0.3));
  const didB = outBack(k(t, T.where7 - 0.2, 0.4, (q) => clamp(q))) * (1 + 0.12 * win(t, T.did7 - 0.1, T.did7 + 0.5, 0.15, 0.3));
  const chY = GROUND - 680, chL = [X.me - 300, chY], chR = [X.me + 300, chY];
  // 8 the ring on "Say it again"
  const ring8 = k(t, T.say8 - 0.05, 0.9); const ring8O = t > T.say8 - 0.05 && t < ST[9] ? (1 - ring8) * 0.9 : 0;
  const despairRise = win(t, T.despair6 - 0.1, ST[7], 0.2, 0.4);

  // ---------------- the verse (screen space) ----------------
  const out1 = k(t, ST[2] - 0.05, 0.45);
  const out9 = k(t, T.even9 + 0.15, 0.4);

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(1 - night) ** 3 * noonSun} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          {/* 4 the road between two prayers */}
          {roadO > 0.01 && <RoadGlow x0={X.mat + 150} x1={X.mat2 - 150} p={roadP} o={roadO} />}
          <Mat x={X.mat} w={300} />
          {mat2O > 0.01 && <g transform={`translate(${X.mat2} ${GROUND}) scale(${mat2P}) translate(${-X.mat2} ${-GROUND})`}><Mat x={X.mat2} w={300} o={mat2O} /></g>}
          {/* 2 the ghost on the mat, crossed */}
          {ghostO > 0.01 && <g opacity={ghostO}>
            <Figure x={X.mat} pose={{...JALSA, lean: JALSA.lean + 0.8 * Math.sin(t * 1.6)}} s={HS} c={ink} o={0.3} />
            <Cross x={X.mat} y={GROUND - 170} r={110} p={crossG} />
          </g>}
          {clockB > 0.01 && <g transform={`translate(${X.mat} ${GROUND - 600}) scale(${clockB}) translate(${-X.mat} ${-(GROUND - 600)})`}>
            <Bubble x={X.mat} y={GROUND - 600} r={110}><g transform={`rotate(${(t - T.mat2) * 90})`}><Glyph kind="clock" s={1.8} /></g></Bubble></g>}
          {/* 8 the ring when he says it again */}
          {ring8O > 0.01 && <Ripple x={X.mat} r={110 + 420 * ring8} o={ring8O} sw={9} />}
          {/* 4 the sack of provision */}
          {sackO > 0.01 && <Sack x={X.sack} y={GROUND - 260 * (1 - sackDrop)} s={sackS} o={sackO} ink={ink} glow={0.4 * win(t, T.prov4, T.prayers4 + 0.5, 0.2, 0.4)} />}
          {/* the thread: his word */}
          {showThread && <Thread x0={myHand[0]} y0={myHand[1]} x1={mix(myHand[0], aHand[0], 1)} y1={aHand[1]} p={thrP} sag={sag} glow={thrGlow}
            o={thrO * endFade} t={t} c={thrCol} />}
          {/* A */}
          <Figure x={X.A} pose={poseA} s={HS} c={C.teal} flip heart={clamp(heartA)} />
          {/* 3 the light that travels from the mat into his chest */}
          {lightO > 0.01 && <g opacity={lightO}>
            <circle cx={mix(X.mat, ch[0], lightRun)} cy={mix(GROUND - 120, ch[1], lightRun) - 120 * Math.sin(Math.PI * lightRun)} r={38} fill={C.sun} opacity={0.6} />
            <circle cx={mix(X.mat, ch[0], lightRun)} cy={mix(GROUND - 120, ch[1], lightRun) - 120 * Math.sin(Math.PI * lightRun)} r={14} fill={C.white} />
          </g>}
          {/* 6 a small light rising in his chest on "don't despair" */}
          {despairRise > 0.01 && <circle cx={ch[0]} cy={ch[1] - 30 * despairRise} r={40} fill={C.sun} opacity={0.45 * despairRise} />}
          {/* motion trail */}
          {speed > 7 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={ink} flip={H0.flip} heart={clamp(heartMe)} />
          {/* thought bubble: standing in prayer */}
          {thinkB > 0.01 && <g transform={`translate(${thinkXY[0]} ${thinkXY[1]}) scale(${thinkB}) translate(${-thinkXY[0]} ${-thinkXY[1]})`}>
            <Bubble x={thinkXY[0]} y={thinkXY[1]} r={115} from={[hd[0] - 40, hd[1] - 50]} />
            <g transform={`translate(${thinkXY[0]} ${thinkXY[1] + 86})`}><Figure x={0} y={0} pose={FOLD} s={0.52} /></g>
          </g>}
          {/* 7 said ↔ did, joined by a chain that breaks */}
          {chainO > 0.01 && <g opacity={chainO}>
            <Chain x0={chL[0] + 100} y0={chL[1]} x1={chR[0] - 100} y1={chR[1]} bow={-60} p={chainP} broken={chainBreak} n={12} />
            <g transform={`translate(${chL[0]} ${chL[1]}) scale(${saidB}) translate(${-chL[0]} ${-chL[1]})`}>
              <Bubble x={chL[0]} y={chL[1]} r={104}><Glyph kind="chat" s={1.6} /></Bubble></g>
            <g transform={`translate(${chR[0]} ${chR[1]}) scale(${didB}) translate(${-chR[0]} ${-chR[1]})`}>
              <Bubble x={chR[0]} y={chR[1]} r={104}><Hands x={0} y={58} s={0.68} /></Bubble></g>
          </g>}
        </g>
      </svg>

      <PhraseWords words={VW} enter={[T.iy1 - 0.08, T.na1 - 0.08]} t={t} y={720} size={112} glow={0.35} out={out1} font={FT.quran} stroke={1.2}
        o={t > T.iy1 - 0.3 && t < ST[2] + 1.0 ? 1 : 0} swell={[0, 0.07 * win(t, T.na1, T.alone1 + 0.4, 0.2, 0.4)]} />
      <PhraseWords words={VW} enter={[T.iy9 - 0.08, T.na9 - 0.08]} t={t} y={720} size={130} glow={0.5} out={out9} font={FT.quran} stroke={1.4}
        o={t > T.iy9 - 0.3 && t < T.even9 + 1.2 ? 1 : 0} swell={[0, 0.06 * win(t, T.na9, T.even9, 0.2, 0.3)]} />

      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={textO} size={50} top={300} ink={m.cap} inkAr={m.capAr} hide={(i) => i === 10} quranParts={[VERSE]} />
      <LastLine t={t} o={(t > ST[10] - 0.2 ? 1 : 0) * textO * (1 - k(t, TOTAL - 1.4, 0.6))} ink={m.cap} inkAr={m.capAr} />
      {t > ST[11] - 0.2 && <div data-qa="text:book" style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: k(t, ST[11] - 0.2, 0.4) * textO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
