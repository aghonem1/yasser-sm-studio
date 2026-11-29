import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b04.json';
import EX from '../excerpts.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, outCubic, loadFonts,
  Figure, P, lerpPose, Pose, chestAt, headAt, figureJoints, Heart, Cloud, Rain, Captions, SeriesLabel, Boulder,
  moodAt, Sky, Ground, camTransform, Cam, stroll, settle, PhraseWords, Sprout, Dome, Door, Tower, Lantern, Mat, Worlds,
  BrokenHeart, Scale, CurveArrow,
} from './kit';

// =====================================================================================
// Track B · 04 · ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ (Al-Rahman al-Rahim), kit v2
// From "My Prayer" by Yasser Fares, Ch.5 "Al-Fatihah - The Conversation That Maps the Way through Life",
// section "The Entirely Merciful, the Especially Merciful", printed p.35.
// Hook (hookscore 61.2 → 88.0): "Ar-Rahman ar-Rahim isn't only a feeling. It brings you back after a mistake."
// Qur'an: 1:3 from quran/verse.py only (EX['1:3']); "Lord of all worlds" = EX['1:2-rabb'] (verse.py 1:2, saved 28 Nov).
// VERSE windows = the hook's ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ, line 1 ("Lord of all worlds", Arabic caption رَبِّ ٱلۡعَٰلَمِينَ), line 4 (the verse)
// and line 13 (the verse): no music there, calm motion (whooshes only).
//
// WORLD (one road, x): 210 the first door · 540 the mat · 1250 the worlds → the heart (mercy after lordship) · 2150 the cold
//                      tower on its hill, then the sun that rises in its place · 1900–2700 the walk of care: sprout (preserves),
//                      lantern (guides), dome in the rain (protects) · 3020 the door back · 3450 the scale in the night sky ·
//                      3700 the prayer mat · 4150 the door of repentance.
// MOODS: dawn (hook) → gold (mercy after lordship) → dusk (what kind of Lord? bare authority) → gold (lordship joined to mercy;
//        the verse; care that acts) → dusk (the fall) → gold (the door opens) → night (prayer: sin, brokenness, fear; the
//        account; the door of repentance; next prayer) → dawn (callback, open door, question, end).
//
// STORYBOARD (line → picture → what it says)
//  0  hook → dawn; he stands on his mat, hands folded, the phrase large above him; on "feeling" a small heart beats at
//        his chest (a feeling); on "brings you back" a door drops in behind him and opens, warm light pours on him and
//        he turns to it                                                    → mercy is not a mood, it brings you back
//  1  "Mercy comes right after 'Lord of all worlds,'" → he walks right, the camera travels; a big heart pops on "Mercy";
//        on "Lord of all worlds" small worlds pop to its LEFT and an arrow runs worlds → heart       → mercy comes after
//  2  "so you know what kind of Lord you're facing." → dusk; camera pulls back to the right: far off a cold tower on a
//        hill; he turns to it, hand to chin, a "?" over him                → which Lord am I facing?
//  3  "Not bare authority. Lordship joined to mercy." → cold wind round the tower, he shrinks; on "Lordship" the tower
//        sinks into its hill and a warm sun rises in its place; gold; he lifts his head    → power joined to care
//  4  the verse (Arabic, word by word) → BIG PULL-BACK over the road: door, mat, worlds and heart, the sun (calm)
//  5  "His mercy is care that acts:" → camera flies down; he walks on; a column of warm light comes down on him
//  6  "it preserves, guides, protects," → he walks right, the camera follows: a sprout grows (preserves), a lantern drops
//        ahead and lights the road (guides), rain starts and a dome draws over him (protects)
//  7  "and opens the door back after a mistake." → dusk; he trips and falls to his knees; PUSH-IN: a door drops in ahead
//        and swings open, gold light washes over him; he looks up into it                  → the way back is open
//  8  "You may stand in prayer carrying sin," → night; he runs on to a prayer mat (trail), stands, then bends as a
//        boulder drops onto his back on "sin"
//  9  "brokenness, or fear." → PUSH-IN on his chest: a cracked heart, split a little; ease back: a small storm cloud
//        settles over his head
// 10  "The One who will call you to account" → camera pulls back into the night sky: a balance comes down among the stars
//        (the account) and glows; he looks up at it
// 11  "is the same Lord who opened the door of repentance." → on "same" a dotted arc runs from the balance to a door on
//        the right; on "opened" the door opens and warm light falls on him            → the Judge is the One who opened it
// 12  "Next prayer, remember who you're facing." → he sets the boulder down, the cloud thins, he stands folded on his
//        mat facing the lit door; slow push-in
// 13  "Ar-Rahman ar-Rahim." (Arabic) → dawn; the phrase drops in word by word (calm, no music)
// 14  "The door is open." → the door swings wide, the light floods the road; he reaches toward it
// 15  END QUESTION → three small pictures pop as named: boulder SIN, cracked heart BROKENNESS, cloud FEAR; he thinks
// 16  "One word below." → the three pictures bob
// 17–18 end card → series promise + follow + book line; the last half second is the frame-1 picture (loop)
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const VERSE: string = (EX as any)['1:3'];
const RABB: string = (EX as any)['1:2-rabb'];
const VW = VERSE.split(' ');

const AR = [
  `«${VERSE}» ليست شعورًا فقط. إنها تُعيدك بعد الخطأ.`, `تأتي الرحمة مباشرةً بعد «${RABB}»،`, 'لتعرف أيَّ ربٍّ تقف أمامه.',
  'ليست سلطةً مجرَّدة، بل ربوبيةٌ مقرونةٌ بالرحمة.', VERSE, 'رحمتُه رعايةٌ تعمل:', 'تحفظ، وتهدي، وتحمي،', 'وتفتح باب العودة بعد الخطأ.',
  'قد تقف في الصلاة حاملًا ذنبًا،', 'أو انكسارًا، أو خوفًا.', 'الذي سيحاسبك', 'هو الربُّ نفسه الذي فتح باب التوبة.',
  'في صلاتك القادمة، تذكَّر مَن تقف أمامه.', `«${VERSE}».`, 'الباب مفتوح.', 'ماذا تحمل إلى الصلاة أكثر: الذنب، أم الانكسار، أم الخوف؟',
  'كلمة واحدة في التعليقات.', 'كلَّ يوم، عبارةٌ من صلاتك.', 'تابعنا للعبارة القادمة.',
];
const KEY_EN = [['arra', 'feeling', 'back'], ['mercy', 'lord', 'worlds'], ['kind'], ['bare', 'mercy'], ['the'], ['care', 'acts'],
  ['preserves', 'guides', 'protects'], ['door', 'back'], ['sin'], ['brokenness', 'fear'], ['account'], ['same', 'repentance'], ['remember'],
  ['arra'], ['open'], ['sin', 'brokenness', 'fear'], ['word'], ['every', 'day'], ['follow']];
const KEY_AR = [['شعورًا', 'تُعيدك'], ['الرحمة'], ['أيَّ ربٍّ'], ['مجرَّدة', 'بالرحمة'], [], ['رعايةٌ', 'تعمل'], ['تحفظ', 'وتهدي', 'وتحمي'],
  ['باب العودة'], ['ذنبًا'], ['انكسارًا', 'خوفًا'], ['سيحاسبك'], ['نفسه', 'باب التوبة'], ['تذكَّر'], [], ['مفتوح'],
  ['الذنب', 'الانكسار', 'الخوف'], ['كلمة'], ['كلَّ يوم'], ['تابعنا']];

const HS = 1.35;
const X = {door0: 215, start: 540, mercy: 1250, tower: 2150, care: 1900, dome: 2700, door7: 3020, scale: 3430, pray: 3700, door2: 4150};
const AWE: Pose = {...P.lookup, head: -24, aL: [-40, -30], aR: [40, 30]};
const FALLEN: Pose = {lean: 26, head: -8, aL: [62, 18], aR: [72, 26], lL: [14, -92], lR: [22, -88], seat: 0};   // on his knees, hands down
const LOAD: Pose = {...P.carry, lean: 34, head: 8};
const LOAD_UP: Pose = {...P.carry, lean: 26, head: -14};
const REACH: Pose = {...P.reach, head: -10, aR: [110, 120]};
const T = {feel: wt(0, 'feeling'), brings: wt(0, 'brings'), back0: wt(0, 'back'), lord1: wt(1, 'lord'), worlds1: wt(1, 'worlds'), kind: wt(2, 'kind'),
  lordship: wt(3, 'lordship'), care: wt(5, 'care'), pres: wt(6, 'preserves'), guides: wt(6, 'guides'), prot: wt(6, 'protects'),
  opens: wt(7, 'opens'), door7: wt(7, 'door'), mist7: wt(7, 'mistake'), carrying: wt(8, 'carrying'), sin8: wt(8, 'sin'), brok: wt(9, 'brokenness'),
  fear9: wt(9, 'fear'), acct: wt(10, 'account'), same: wt(11, 'same'), opened: wt(11, 'opened'), rem: wt(12, 'remember'), open14: wt(14, 'open')};
const W5a = ST[5] - 0.25, W5b = ST[5] + 1.1;     // walk toward the sun
const W6a = ST[6] - 0.15, W6b = ST[7] - 0.25;    // the walk of care
const W8a = ST[8] - 0.45, W8b = ST[8] + 0.55;    // run on to the mat
const fallAt = ST[7] - 0.1;
const setDown = ST[12] - 0.1;

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.start, y = GROUND, pose: Pose = P.folded, s = 1, flip = false;
  if (t < ST[1] - 0.3) {   // hook: folded; turns to the door's light
    if (t > T.brings - 0.15) {pose = settle(P.folded, AWE, t, T.brings - 0.15, 0.45); flip = true;}
  } else if (t < ST[2] - 0.1) {   // walk under the worlds and the heart
    const w = stroll(t, ST[1] - 0.3, ST[1] + 0.9, X.start, X.mercy, P.stand, HS); x = w.x; pose = w.pose;
    if (t > ST[1] + 0.9) pose = settle(P.stand, P.lookup, t, ST[1] + 0.9, 0.45);
  } else if (t < ST[3] - 0.1) {   // what kind of Lord?
    x = X.mercy; pose = settle(P.lookup, P.think, t, ST[2] - 0.1, 0.5);
  } else if (t < ST[5] - 0.25) {   // bare authority → mercy; awe in the verse
    x = X.mercy; pose = settle(P.think, P.small, t, ST[3] - 0.1, 0.45);
    if (t > T.lordship - 0.2) pose = settle(P.small, P.lookup, t, T.lordship - 0.2, 0.55);
    if (t > ST[4] + 0.1) pose = lerpPose(pose, AWE, k(t, ST[4] + 0.1, 0.9, inOut));
  } else if (t < W6a) {   // walk toward the sun, then receive the light
    const w = stroll(t, W5a, W5b, X.mercy, X.care, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W5a + 0.25) pose = lerpPose(AWE, pose, k(t, W5a, 0.25));
    if (t > W5b) pose = settle(P.stand, {...P.dua, head: -20}, t, W5b, 0.45);
  } else if (t < fallAt) {   // the walk of care
    const w = stroll(t, W6a, W6b, X.care, X.dome, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W6a + 0.2) pose = lerpPose({...P.dua, head: -20}, pose, k(t, W6a, 0.2));
    if (t > W6b) pose = settle(P.stand, P.lookup, t, W6b, 0.4);
  } else if (t < W8a) {   // falls, then looks up into the door's light
    x = X.dome; const f = k(t, fallAt, 0.28, (q) => clamp(q) * clamp(q));
    pose = f < 1 ? lerpPose(P.lookup, {...FALLEN, lean: 40}, f) : settle({...FALLEN, lean: 40}, FALLEN, t, fallAt + 0.28, 0.6);
    if (t > T.door7) pose = settle(FALLEN, {...FALLEN, head: -34, lean: 8, aL: [40, 60], aR: [52, 70]}, t, T.door7, 0.5);
  } else if (t < setDown) {   // to the mat; prayer with what he carries; the account; the door of repentance
    const w = stroll(t, W8a, W8b, X.dome, X.pray, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W8a + 0.2) pose = lerpPose(FALLEN, pose, k(t, W8a, 0.2));
    if (t > W8b) pose = settle(P.stand, P.folded, t, W8b, 0.4);
    if (t > T.carrying - 0.1) pose = settle(P.folded, LOAD, t, T.carrying - 0.1, 0.4);
    if (t > T.sin8 + 0.15) pose = settle({...LOAD, lean: 44}, LOAD, t, T.sin8 + 0.15, 0.35);   // the weight lands
    if (t > ST[10] - 0.1) pose = settle(LOAD, LOAD_UP, t, ST[10] - 0.1, 0.5);
  } else if (t < ST[14] - 0.1) {   // sets it down; stands folded facing the door
    x = X.pray; pose = settle(LOAD_UP, P.folded, t, setDown, 0.55);
  } else if (t < ST[15] - 0.15) {   // the door is open
    x = X.pray; pose = settle(P.folded, REACH, t, ST[14] - 0.1, 0.5);
  } else if (t < ST[17] + 0.4) {   // the question
    x = X.pray; pose = settle(REACH, P.think, t, ST[15] - 0.15, 0.5);
    pose = {...pose, head: pose.head - 10 * win(t, wt(15, 'sin') - 0.1, wt(15, 'fear') + 0.6, 0.3, 0.4)};
  } else {
    x = X.pray; pose = settle(P.think, P.folded, t, ST[17] + 0.4, 0.6);
  }
  pose = {...pose, lean: pose.lean + 0.9 * Math.sin(t * 1.7)};   // breathing
  return {x, y, pose, s: s * HS, flip};
};
const hero = (t: number): Hero => {
  const h = heroRaw(t), lag = heroRaw(t - 0.08);
  return {...h, pose: {...h.pose, head: mix(h.pose.head, lag.pose.head, 0.5)}};
};
const xS = heroRaw(T.pres).x + 150, xL = heroRaw(T.guides).x + 260;

// ---------------- camera ----------------
const follow = (tt: number) => {const a = heroRaw(tt + 0.1).x, b = heroRaw(tt).x; return mix(b, a, 0.6) + 40;};
const lg = Math.log;
const zl = (a: number, b: number, p: number) => Math.exp(mix(lg(a), lg(b), p));
const TOWERV = {x: 1720, y: 760, z: 0.6}, WIDE = {x: 1620, y: 260, z: 0.31}, DOORV = {x: 2860, y: 1140, z: 1.22}, SKY = {x: 3640, y: 720, z: 0.55};
const chestW = (() => {const h = heroRaw(T.brok + 0.2); return chestAt(h.x, h.pose, h.s, h.y);})();
const camAtT = (t: number): Cam => {
  if (t < ST[1] - 0.3) return {x: X.start, y: 960, z: 1 + 0.06 * k(t, 0, ST[1], (q) => q)};
  if (t < ST[2] - 0.2) {const p = k(t, ST[1] - 0.3, 0.6, inOut); return {x: follow(t), y: mix(960, 900, p), z: mix(1.06, 1, p)};}
  if (t < ST[4] - 0.45) {   // pull back to the right: the tower; a slow push on "Not bare authority"
    const p = k(t, ST[2] - 0.2, 0.9, inOut);
    return {x: mix(follow(ST[2] - 0.2), TOWERV.x, p), y: mix(900, TOWERV.y, p), z: zl(1, TOWERV.z, p) * (1 + 0.06 * win(t, ST[3], T.lordship + 0.6, 0.6, 0.6))};
  }
  if (t < ST[5] - 0.3) {   // big pull-back (settles before the first Arabic word)
    const p = k(t, ST[4] - 0.45, 0.85, inOut);
    return {x: mix(TOWERV.x, WIDE.x, p) + 30 * k(t, ST[4] + 0.3, 1.4, inOut), y: mix(TOWERV.y, WIDE.y, p), z: zl(TOWERV.z, WIDE.z, p)};
  }
  if (t < fallAt - 0.1) {   // fly down, then follow the walk of care
    const p = k(t, ST[5] - 0.3, 1.0, inOut);
    return {x: mix(WIDE.x + 30, follow(t), p), y: mix(WIDE.y, 930, p), z: zl(WIDE.z, 0.92, p)};
  }
  if (t < W8a) {   // push-in on the fall and the door
    const p = k(t, fallAt - 0.1, 0.8, inOut);
    return {x: mix(follow(fallAt - 0.1), DOORV.x, p), y: mix(930, DOORV.y, p), z: zl(0.92, DOORV.z, p)};
  }
  if (t < T.brok - 0.25) {   // follow the run to the mat
    const p = k(t, W8a, 0.9, inOut);
    return {x: mix(DOORV.x, follow(t), p), y: mix(DOORV.y, 960, p), z: zl(DOORV.z, 1, p)};
  }
  if (t < ST[10] - 0.15) {   // push in on the heart, ease back for the cloud
    const p = k(t, T.brok - 0.25, 0.55, inOut) * (1 - k(t, T.fear9 - 0.25, 0.55, inOut));
    const fx = follow(ST[9]);
    return {x: mix(fx, chestW[0], p), y: mix(960, chestW[1] + 30, p) - 60 * k(t, T.fear9 - 0.25, 0.55, inOut), z: zl(1, 1.6, p)};
  }
  if (t < ST[12] - 0.1) {   // pull back into the night sky: the balance, then the door
    const p = k(t, ST[10] - 0.15, 1.0, inOut), q = k(t, T.same - 0.2, 0.9, inOut);
    return {x: mix(follow(ST[9]), SKY.x, p) + 230 * q, y: mix(900, SKY.y, p) + 40 * q, z: zl(1, SKY.z, p) * (1 + 0.05 * q)};
  }
  const p = k(t, ST[12] - 0.1, 1.1, inOut);   // push in: he and the lit door
  return {x: mix(SKY.x + 230, X.pray + 250, p), y: mix(SKY.y + 40, 950, p), z: zl(SKY.z * 1.05, 0.92, p) * (1 + 0.04 * win(t, ST[13], ST[15], 1, 0.6))};
};

export const B04: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second becomes frame 1 (seamless loop)
  const m = moodAt(t, [[0, 'dawn'], [ST[1] - 0.2, 'gold'], [ST[2] - 0.1, 'dusk'], [T.lordship - 0.05, 'gold'], [fallAt, 'dusk'], [T.door7 - 0.1, 'gold'],
    [ST[8] - 0.2, 'night'], [ST[13] - 0.25, 'dawn']]);
  const night = win(t, ST[8] - 0.4, ST[13], 0.6, 0.6);
  let cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  if (loopIn > 0) cam = {x: mix(cam.x, hx, loopIn), y: mix(cam.y, 960, loopIn), z: mix(cam.z, 1, loopIn)};
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y);
  const chest = chestAt(hx, H0.pose, H0.s, H0.y);
  const head = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);

  // sun: low at dawn; rises where the tower was; low again at dawn at the end
  const sunRise = k(t, T.lordship - 0.1, 1.4, inOut);
  const sunO = (1 - k(t, ST[1] - 0.5, 0.6)) * (t < ST[2] ? 1 : 0) + (t >= ST[2] ? sunRise * (1 - k(t, fallAt - 0.2, 0.5)) : 0) + k(t, ST[13] - 0.25, 0.8);
  const sunPos = t < ST[2] ? [X.start + 260, 1300] : t < ST[8] ? [X.tower, mix(GROUND + 150, GROUND - 760, sunRise)] : [X.pray + 300, 1300];
  const sunBoost = 1 + 0.5 * win(t, T.brings - 0.1, ST[1], 0.3, 0.4);

  // 0 the first door and the small heart
  const door0In = k(t, T.brings - 0.3, 0.35, (q) => clamp(q) * clamp(q));
  const door0Open = k(t, T.back0 - 0.15, 0.5, inOut);
  const door0O = t < T.brings - 0.3 ? 0 : 1;
  const feelP = outBack(k(t, T.feel - 0.12, 0.35, (q) => q));
  const feelO = t < T.feel - 0.12 ? 0 : 1 - k(t, ST[1] - 0.35, 0.3);
  // 1 worlds → heart
  const heartP = outBack(k(t, ST[1] - 0.05, 0.45, (q) => q));
  const wP = k(t, T.lord1 - 0.1, 0.9, (q) => clamp(q));
  const arrP = k(t, T.worlds1 + 0.05, 0.5, inOut);
  const mO = 1 - k(t, ST[5] + 0.2, 0.5);
  const WL: [number, number, number, string, boolean][] = [[X.mercy - 300, GROUND - 760, 56, C.teal, true], [X.mercy - 170, GROUND - 860, 40, '#c9a24a', false],
    [X.mercy - 190, GROUND - 640, 34, C.accL, false]];
  // 2–3 the tower and its wind; the question mark
  const towerO = k(t, ST[2] - 0.3, 0.5) * (1 - k(t, ST[5] + 0.4, 0.4));
  const sink = k(t, T.lordship - 0.2, 1.2, inOut);
  const qmP = outBack(k(t, T.kind - 0.2, 0.4, (q) => q)), qmO = t < T.kind - 0.2 ? 0 : 1 - k(t, ST[3] + 0.2, 0.3);
  // 5 column of light; 6 sprout, lantern, rain, dome
  const column = win(t, W5b - 0.3, W6a + 0.4, 0.4, 0.5);
  const sproutP = k(t, T.pres - 0.15, 0.9, outCubic), sproutO = 1 - k(t, ST[8] - 0.3, 0.4);
  const lanD = k(t, T.guides - 0.35, 0.5, outCubic), lanO = t < T.guides - 0.35 ? 0 : 1 - k(t, ST[8] - 0.3, 0.4);
  const rainO = win(t, T.prot - 0.25, fallAt + 0.3, 0.25, 0.4);
  const domeP = k(t, T.prot - 0.1, 0.6, inOut), domeO = 1 - k(t, fallAt, 0.35);
  // 7 the door back
  const d7In = k(t, ST[7] + 0.05, 0.35, (q) => clamp(q) * clamp(q));
  const d7Bounce = (() => {const l = t - (ST[7] + 0.4); return l > 0 && l < 0.22 ? 14 * Math.sin((l / 0.22) * Math.PI) : 0;})();
  const d7Open = k(t, T.door7 - 0.1, 0.55, inOut);
  const d7O = t < ST[7] + 0.05 ? 0 : 1 - k(t, W8a + 0.3, 0.4);
  // 8–9 what he carries
  const matP = k(t, ST[8] - 0.4, 0.4, outBack);
  const bDrop = k(t, T.sin8 - 0.2, 0.35, (q) => clamp(q) * clamp(q));
  const backW = (() => {const j = figureJoints(H0.pose); return [hx + (j.AL.hand[0] + j.AR.hand[0]) * 0.5 * H0.s, H0.y + (j.hipY + (j.AL.hand[1] + j.AR.hand[1]) * 0.5) * H0.s + 26];})();   // resting on his raised hands
  const settleB = k(t, setDown, 0.55, inOut);
  const bXY = [mix(backW[0], X.pray - 260, settleB), mix(mix(backW[1] - 700, backW[1], bDrop), GROUND, settleB)];
  const bO = t < T.sin8 - 0.2 ? 0 : 1 - k(t, ST[15] - 0.3, 0.35);
  const bhP = outBack(k(t, T.brok - 0.1, 0.4, (q) => q)), bhSplit = k(t, T.brok + 0.3, 0.5, outBack);
  const bhO = t < T.brok - 0.1 ? 0 : 1 - k(t, setDown, 0.5);
  const clIn = k(t, T.fear9 - 0.2, 0.45, outCubic), clO = t < T.fear9 - 0.2 ? 0 : 1 - k(t, setDown, 0.6);
  // 10–11 the balance and the door of repentance
  const scIn = k(t, ST[10] - 0.05, 0.8, outCubic), scO = t < ST[10] - 0.05 ? 0 : 1 - k(t, ST[12] - 0.2, 0.4);
  const scGlow = win(t, T.acct - 0.1, ST[12], 0.4, 0.5);
  const arcP = k(t, T.same - 0.1, 0.8, inOut), arcO = 1 - k(t, ST[12] + 0.2, 0.5);
  const d2In = k(t, T.same - 0.25, 0.35, (q) => clamp(q) * clamp(q));
  const d2Open = 0.45 * k(t, T.opened - 0.05, 0.6, inOut) + 0.55 * k(t, T.open14 - 0.25, 0.6, inOut);
  const d2O = (t < T.same - 0.25 ? 0 : 1) * (1 - loopIn);
  const lightOn = k(t, T.opened, 0.6, inOut);

  // question pictures
  const qPop = (w: string) => outBack(k(t, wt(15, w) - 0.12, 0.4, (q) => q));
  const qOut = k(t, ST[17] - 0.15, 0.4, inOut);
  const qBob = (n: number) => 10 * Math.sin(t * 4 + n * 1.3) * win(t, ST[16] - 0.1, ST[17], 0.3, 0.3);

  // ---------------- the phrase (screen space) ----------------
  let A = {enter: [-1, -1], y: 760, scale: 1, glow: 0.2, out: k(t, ST[1] - 0.3, 0.55), o: 1,
    swell: VW.map(() => 0.08 * win(t, 0, wt(0, 'isn'), 0.12, 0.4))};
  if (t >= ST[4] - 0.4 && t < ST[13] - 0.3) {
    const we = L[4].words.map((w) => w[1] - 0.1);
    A = {enter: we, y: 720, scale: 1.05, glow: 0.3 + 0.7 * k(t, we[1], 1.0), out: k(t, ST[5] - 0.35, 0.5), o: 1,
      swell: we.map((e, i) => 0.1 * win(t, e + 0.05, e + 0.7, 0.15, 0.45) * (i === 0 ? 1 : 0.8))};
  } else if (t >= ST[13] - 0.3) A = {...A, o: 0};
  const cbE = L[13].words.map((w) => w[1] - 0.08);
  const cbOut = k(t, ST[14] + 0.5, 0.45);
  const cbSw = 0.12 * win(t, cbE[1], cbE[1] + 0.8, 0.15, 0.5);

  // ---------------- end card ----------------
  const endO = k(t, ST[17] - 0.2, 0.4) * (1 - loopIn);
  const QP = [{w: 'sin', label: 'SIN'}, {w: 'brokenness', label: 'BROKENNESS'}, {w: 'fear', label: 'FEAR'}];

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(sunO) * sunBoost} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          {/* 2–3 the cold tower (sinks into its hill) */}
          <defs><clipPath id="b04above"><rect x={-4000} y={-6000} width={14000} height={6000 + GROUND} /></clipPath></defs>
          {towerO > 0 && <g opacity={towerO} clipPath="url(#b04above)"><Tower x={X.tower} sink={0.14 + 0.86 * sink} t={t} o={1} /></g>}
          {towerO > 0 && <g opacity={towerO * (1 - sink)}>{[0, 1, 2, 3].map((i) => {const ph = ((t * 0.55 + i * 0.25) % 1); const yy = GROUND - 1000 + i * 150;
            return <path key={i} d={`M${X.mercy + 650 - ph * 900} ${yy} q 70 -22 140 0 t 140 0`} stroke="#aab4bd" strokeWidth={10} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * ph) * win(t, ST[3] - 0.2, T.lordship, 0.3, 0.3)} />;})}</g>}
          {/* 0 the first door */}
          {door0O > 0 && <g clipPath="url(#b04above)" opacity={1 - k(t, ST[5] + 0.4, 0.4)}><g transform={`translate(0 ${(1 - outCubic(door0In)) * 420})`}><Door x={X.door0} open={door0Open} ink={m.ink} /></g></g>}
          {/* mats */}
          <Mat x={X.start} o={1 - k(t, ST[5], 0.4)} />
          <Mat x={X.pray} p={matP} o={t < ST[8] - 0.4 ? 0 : 1} />
          {/* 1 worlds → heart */}
          {mO > 0 && <g opacity={mO}>
            <Worlds p={wP} t={t} list={WL} />
            {t > ST[1] - 0.05 && <Heart x={X.mercy + 200} y={GROUND - 760 + 8 * Math.sin(t * 2)} r={62 * heartP} glow={0.7} />}
            <CurveArrow x0={X.mercy - 110} y0={GROUND - 790} x1={X.mercy + 110} y1={GROUND - 790} bow={70} p={arrP} c={m.ink} />
          </g>}
          {/* 5 column of light from the sun */}
          {column > 0 && <g opacity={column}>
            <defs><linearGradient id="b04col" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4dc" stopOpacity={0} /><stop offset="0.3" stopColor="#fff4dc" stopOpacity={0.6} /><stop offset="1" stopColor="#fff1d2" stopOpacity={0.45} /></linearGradient></defs>
            <path d={`M${X.care - 60} 420 L${X.care + 60} 420 L${X.care + 190} ${GROUND} L${X.care - 190} ${GROUND} Z`} fill="url(#b04col)" />
            {Array.from({length: 6}).map((_, n) => {const ph = ((t - W5b) * 0.5 + n / 6) % 1; return <circle key={n} cx={X.care + (n % 2 ? -50 : 60) + 12 * Math.sin(t + n)} cy={mix(560, GROUND - 100, ph)} r={8} fill={C.white} opacity={Math.sin(Math.PI * Math.max(0, ph)) * 0.8} />;})}
          </g>}
          {/* 6 preserves · guides · protects */}
          <g opacity={sproutO}><Sprout x={xS} p={sproutP} h={150} c={m.ink} /><Sprout x={xS + 70} p={sproutP * 0.9 - 0.1} h={95} leaf="#7fa877" c={m.ink} /></g>
          {lanO > 0 && <Lantern x={xL} y={mix(GROUND - 900, GROUND, lanD)} s={1.2} o={lanO} t={t} glow={0.6 + 0.6 * k(t, T.guides + 0.15, 0.4)} />}
          <Rain t={t} xa={X.dome - 520} xb={X.dome - 250} y0={GROUND - 900} o={rainO} />
          <Rain t={t} xa={X.dome + 250} xb={X.dome + 520} y0={GROUND - 900} o={rainO} />
          <Rain t={t} xa={X.dome - 250} xb={X.dome + 250} y0={GROUND - 900} o={rainO * (1 - k(t, T.prot - 0.1, 0.3))} n={14} />
          {domeO > 0 && <Dome x={X.dome} r={250} p={domeP} o={domeO} />}
          {/* 7 the door back */}
          {d7O > 0 && <g clipPath="url(#b04above)" opacity={d7O}><g transform={`translate(0 ${(1 - outCubic(d7In)) * 420 - d7Bounce * 0.5})`}><Door x={X.door7} open={d7Open} ink={m.ink} /></g></g>}
          {/* 10–11 the balance in the night sky; the arc to the door of repentance */}
          {scO > 0 && <Scale x={X.scale} y={mix(GROUND - 1700, GROUND - 1180, scIn)} s={0.95} tilt={6 * Math.sin(t * 1.3) * (1 - scGlow * 0.6)} o={scO} glow={scGlow} ink={C.ink} />}
          {arcO > 0 && arcP > 0 && <g opacity={arcO}>
            {Array.from({length: 26}).map((_, i) => {const q = i / 25; if (q > arcP) return null;
              const x0 = X.scale + 60, y0 = GROUND - 1150, mx = (X.scale + X.door2) / 2 + 120, my = GROUND - 1450, x1 = X.door2, y1 = GROUND - 430;
              const px = (1 - q) * (1 - q) * x0 + 2 * (1 - q) * q * mx + q * q * x1, py = (1 - q) * (1 - q) * y0 + 2 * (1 - q) * q * my + q * q * y1;
              return <circle key={i} cx={px} cy={py} r={9} fill="#f3cf98" opacity={0.9} />;})}
          </g>}
          {d2O > 0 && <g clipPath="url(#b04above)" opacity={d2O}><g transform={`translate(0 ${(1 - outCubic(d2In)) * 420})`}><Door x={X.door2} open={d2Open} light={1 - 0.45 * night} ink={night > 0.5 ? "#f1e6d2" : m.ink} /></g></g>}
          {lightOn > 0 && t < ST[17] && <path d={`M${X.door2 - 110} ${GROUND - 380} L${X.door2 - 110} ${GROUND} L${X.pray - 160} ${GROUND} Z`} fill={C.sun} opacity={0.22 * lightOn * (1 - loopIn)} />}
          {/* the boulder (on his back, then set down) */}
          {bO > 0 && <Boulder x={bXY[0]} y={bXY[1]} s={0.36} o={bO} />}
          {/* motion trail */}
          {speed > 5 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={m.ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={m.ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={m.ink} flip={H0.flip} />
          {feelO > 0 && <Heart x={chest[0]} y={chest[1]} r={14 * feelP * (1 + 0.12 * Math.sin(t * 9))} o={feelO} glow={0.5 + 0.6 * door0Open} />}
          {bhO > 0 && <BrokenHeart x={chest[0]} y={chest[1]} r={24 * bhP} split={bhSplit} o={bhO} />}
          {clO > 0 && <Cloud x={head[0] + 10} y={mix(head[1] - 700, head[1] - 230, clIn)} s={0.42} o={clO * 0.95} t={t} />}
          {qmO > 0 && <text x={head[0] + 40} y={head[1] - 70} fontFamily={FT.enB} fontSize={130 * qmP} fill={C.acc} textAnchor="middle" opacity={qmO}>?</text>}
        </g>
        {/* 15–16 the three choices (screen space) */}
        {t > wt(15, 'sin') - 0.15 && qOut < 1 && QP.map((q, n) => {const p = qPop(q.w); if (p <= 0) return null; const cx = 250 + n * 290, cy = 800 + qBob(n);
          return <g key={n} opacity={clamp(p * 2) * (1 - qOut)} transform={`translate(${cx} ${cy}) scale(${p * (1 - 0.3 * qOut)})`}>
            <circle r={105} fill={C.white} stroke={m.ink} strokeWidth={6} />
            {n === 0 && <Boulder x={0} y={52} s={0.36} />}
            {n === 1 && <BrokenHeart x={0} y={4} r={46} split={0.6} glow={0} />}
            {n === 2 && <Cloud x={0} y={-6} s={0.33} t={t} />}
            <text y={150} textAnchor="middle" fontFamily={FT.enB} fontSize={26} letterSpacing={3} fill={m.ink}>{q.label}</text>
          </g>;})}
      </svg>

      <PhraseWords words={VW} enter={A.enter} t={t} y={A.y} size={104} scale={A.scale} glow={A.glow} out={A.out} o={A.o * (1 - loopIn)} font={FT.quran} swell={A.swell} stroke={1.2} />
      {loopIn > 0 && <PhraseWords words={VW} enter={[-1, -1]} t={t} y={760} size={104} glow={0.2} o={loopIn} font={FT.quran} stroke={1.2} />}
      {t > ST[13] - 0.2 && <PhraseWords words={VW} enter={cbE} t={t} y={760} size={120} glow={0.35 + cbSw * 4} out={cbOut} font={FT.quran} swell={[cbSw, cbSw]} o={1 - loopIn} stroke={1.4} />}

      <SeriesLabel text="MY PRAYER · 04" o={1 - endO * 0.6} c={night > 0.5 ? '#8e98ad' : C.mute} />
      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={1 - loopIn} size={50} top={300} ink={m.cap} inkAr={m.capAr} quranParts={[VERSE, RABB]} />
      {loopIn > 0 && <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} force={0} o={loopIn} size={50} top={300} ink={C.ink} inkAr="#4a4540" quranParts={[VERSE, RABB]} />}
      {endO > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: endO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
