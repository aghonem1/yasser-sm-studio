import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b11.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, loadFonts,
  Figure, P, lerpPose, Pose, headAt, chestAt, figureJoints, Captions, SeriesLabel, Bubble, Glyph, Heart, Books, Door, Dumbbell, Gift, Blocks,
  Mat, moodAt, Sky, Ground, Cam, camTransform, stroll, settle, PhraseWords, Tag,
} from './kit';

// =====================================================================================
// Track B · 11 · سُبْحَانَ رَبِّيَ الْعَظِيمِ (Subhana Rabbi al-'Azim), kit v2
// From "My Prayer" by Yasser Fares, Ch.7 "Bowing and Rising - Humility Followed by Praise", printed p.40–41
// ("The purpose is not for the body to bend while the heart remains upright in pride. … Your strength, knowledge and
// position all stand beneath His majesty. Part of the courtesy of bowing is not to present worship as though we were doing
// Allah a favour. We stand as servants honoured with permission to worship … Remain in the bow long enough for tranquillity
// to be present. Do not turn it into a hurried transition. Give the heart time to catch up with the body and understand what
// the tongue is saying: My Lord is Magnificent, and I am His needy servant. When bowing becomes true in the heart, its effect
// appears after the prayer. One who bows before the Magnificent has less need to stand above the weak.")
// Hook (hookscore 63.8 → 93.8, 2 rounds): "Bowing, but still proud? Subhana Rabbi al-'Azim isn't only for your back."
// Phrase Arabic: trackb/phrases.json "ruku" only. Not Qur'an: no verse window (music may play).
// Pride is drawn as a faint orange copy of him that stays upright (the "heart upright in pride"); no other person stands for it.
//
// WORLD (one road, x): 540 the first mat (hook, lines 1–2) · he walks to 950 · strength (dumbbell) 1240, knowledge (books)
//   1460, position (a stone pedestal) 1690 · the door of permission at 1380 · the night mat at 1150 (lines 6–8) · a pedestal
//   with his proud copy on top at 2030 · a small teal figure sitting at 2300 (the weak) · he kneels at 2170 · question at 2170.
// MOODS: dawn (hook, the phrase) → dusk (the heart upright in pride) → gold (all beneath His majesty) → dawn (no favour) →
//   gold (honoured to worship) → night (next prayer: don't rush, stay) → gold (the callback) → dawn (after prayer, question, end).
//
// STORYBOARD (line → picture → what it says)
//  0  hook → dawn; frame 1: he is bowed in ruku' on the mat, the phrase large in Arabic, the hook caption; he settles deeper
//        (first motion); on "still proud" a faint orange copy of him rises out of his back and stands upright, chin up;
//        on "your back" an orange arc lights along his back                → the body bows, the pride can stay standing
//  1  "Your back bends, and you say: Glory be to my Lord, the Magnificent." → he straightens, then on "bends" bows again with
//        overshoot; slow PUSH-IN; the phrase drops in word by word as he says it                → the words of the bow
//  2  "The point isn't a bowing body with a heart still upright in pride." → dusk; small pull-back; on "heart" his heart glows;
//        on "upright" the proud copy rises again, holding the heart, and on "pride" swells to a giant     → what ruku' is NOT
//  3  "Your strength, your knowledge, your position: all stand beneath His majesty." → the copy fades; he walks right (trail,
//        planted feet); a dumbbell, a stack of books and a stone pedestal rise on the road as each is named (tags);
//        on "all" BIG PULL-BACK (zoom ≈ 0.3): gold, a huge sun rises over the tiny road and its three tiny things; rays
//                                                                  → everything you have is small beneath His majesty
//  4  "And you're not doing Him a favour." → back in; he lifts a wrapped gift high, chin up; on "not" it shrinks away and he
//        lowers his head                                          → worship is not a favour you hand over
//  5  "You're a servant, honoured to be allowed to worship." → gold; a door rises on the road; on "honoured" it opens and light
//        pours out; on "allowed" he walks into the light                 → permission to worship is the honour
//  6  "Next prayer, don't rush the bow." → night; a mat unrolls; on "don't rush" he bobs up and down fast (trail) and his heart
//        is left behind, drifting off to the left; on "bow" he settles into a slow, still ruku'      → the hurried bow
//  7  "Stay until your heart catches up with your body." → PUSH-IN; he holds still; on "heart" the heart glides back along a soft
//        curve and lands in his chest on "body"                          → give the heart time to catch up
//  8  "Subhana Rabbi al-'Azim: my Lord is Magnificent, and I'm His needy servant." → gold; a column of light over him; the phrase
//        drops in word by word, climbs and glows on "Magnificent"; on "needy servant" his heart glows      → the callback
//  9  "A true bow shows after prayer: less need to stand above the weak." → dawn; he rises and walks on; a stone pedestal builds
//        with his proud copy on top, looking down on a small teal figure; on "need" the pedestal crumbles and the copy fades;
//        he walks to the small figure and kneels beside him on "weak"          → the bow carried into life
// 10  END QUESTION → three pictures pop as named: STRENGTH (dumbbell), KNOWLEDGE (books), POSITION (a figure on a pedestal);
//        he stands and thinks
// 11  "One word below." → the three pictures bob
// 12–13 end card → series promise + follow + book line; he bows again; the last half second returns to the frame-1 picture
//        (ruku' on the mat, the phrase large, the hook caption) for the loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const PH = ['سُبْحَانَ', 'رَبِّيَ', 'الْعَظِيمِ'];   // trackb/phrases.json: ruku, entered word by word
const PHS = PH.join(' ');

const AR = [
  `تنحني، وما زال فيك كِبر؟ ${PHS} ليست لظهرك فقط.`, `ينحني ظهرك، وتقول: ${PHS}.`, 'ليس المقصود أن ينحني الجسد والقلبُ منتصبٌ بالكِبر.',
  'قوّتك، وعلمك، ومكانتك: كلّها تحت جلاله.', 'ولستَ تتفضّل عليه بعبادتك.', 'أنت عبدٌ، شرّفه أن يُؤذَن له بالعبادة.',
  'في صلاتك القادمة، لا تستعجل الركوع.', 'ابقَ حتى يلحق قلبُك بجسدك.', `${PHS}: ربّي عظيم، وأنا عبده الفقير إليه.`,
  'الركوع الصادق يظهر بعد الصلاة: حاجةٌ أقلّ إلى التعالي على الضعيف.', 'ما الأصعب أن تُحنيه: قوّتك، أم علمك، أم مكانتك؟',
  'كلمة واحدة في التعليقات.', 'كلَّ يوم، عبارةٌ من صلاتك.', 'تابعنا للعبارة القادمة.',
];
const KEY_EN = [['bowing', 'proud', 'subhana', 'rabbi', 'al'], ['bends', 'glory', 'to', 'the'], ['heart', 'upright', 'pride'], ['strength', 'knowledge', 'position', 'majesty'],
  ['not', 'favour'], ['servant', 'honoured', 'allowed'], ['rush', 'bow'], ['heart', 'catches', 'body'], ['subhana', 'rabbi', 'al', 'magnificent', 'needy'],
  ['true', 'stand', 'weak'], ['strength', 'knowledge', 'position'], ['word'], ['every', 'day'], ['follow']];
const KEY_AR = [['تنحني', 'كِبر', PHS], [PHS], ['القلبُ منتصبٌ', 'بالكِبر'], ['قوّتك', 'علمك', 'مكانتك', 'جلاله'],
  ['تتفضّل'], ['عبدٌ', 'شرّفه', 'يُؤذَن'], ['لا تستعجل'], ['قلبُك', 'بجسدك'], [PHS, 'عظيم', 'الفقير'],
  ['الصادق', 'التعالي', 'الضعيف'], ['قوّتك', 'علمك', 'مكانتك'], ['كلمة'], ['كلَّ يوم'], ['تابعنا']];

const HS = 1.35, BIG = 1.9;
const X = {mat: 540, walk3: 950, dumb: 1240, books: 1460, ped3: 1690, door: 1380, mat2: 1150, ped9: 2030, weak: 2340, kneel: 2170, stop9: 1830};

// poses
const RUKU0: Pose = lerpPose(P.stand, P.ruku, 0.8);
const OFFER: Pose = {lean: -6, head: -18, aL: [150, 172], aR: [162, 182], lL: [-5, -3], lR: [5, 3], seat: 0};   // a gift held high, chin up
const HUMBLE: Pose = {...P.stand, lean: 4, head: 26, aL: [-6, -2], aR: [6, 2]};
const LOOKUP: Pose = {...P.lookup, head: -34};

const T = {proud: wt(0, 'proud'), back0: wt(0, 'back'), bends: wt(1, 'bends'), heart2: wt(2, 'heart'), upright: wt(2, 'upright'), pride: wt(2, 'pride'),
  strength: wt(3, 'strength'), knowledge: wt(3, 'knowledge'), position: wt(3, 'position'), all: wt(3, 'all'), majesty: wt(3, 'majesty'),
  not: wt(4, 'not'), favour: wt(4, 'favour'), servant: wt(5, 'servant'), honoured: wt(5, 'honoured'), allowed: wt(5, 'allowed'),
  dont: wt(6, 'don'), rush: wt(6, 'rush'), bow6: wt(6, 'bow'), heart7: wt(7, 'heart'), body7: wt(7, 'body'),
  magn: wt(8, 'magnificent'), needy: wt(8, 'needy'), shows: wt(9, 'shows'), less: wt(9, 'less'), need: wt(9, 'need'), stand9: wt(9, 'stand'), weak: wt(9, 'weak')};
const W3a = ST[3] - 0.1, W3b = T.position + 0.1;
const W5a = T.allowed - 0.15, W5b = ST[6] - 0.25;
const W9a = ST[9] + 0.2, W9b = T.less - 0.1, W9c = T.need + 0.15, W9d = T.weak - 0.25;
const RUSHa = T.dont - 0.05, RUSHb = T.bow6 - 0.1;

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.mat, pose: Pose = P.ruku, flip = false;
  const s = HS;
  if (t < ST[1] - 0.1) {   // hook: bowed; settles deeper (first motion)
    pose = settle(RUKU0, P.ruku, t, 0.05, 0.55);
  } else if (t < ST[3] - 0.35) {   // straightens, then bows again on "bends"
    pose = t < T.bends - 0.25 ? settle(P.ruku, P.stand, t, ST[1] - 0.1, 0.45) : settle(P.stand, P.ruku, t, T.bends - 0.25, 0.55);
  } else if (t < ST[4] - 0.1) {   // rises, walks on as the three things rise; looks up at the majesty
    if (t < W3a) pose = settle(P.ruku, P.stand, t, ST[3] - 0.35, 0.3);
    else {const w = stroll(t, W3a, W3b, X.mat, X.walk3, P.stand, HS); x = w.x; pose = w.pose;}
    if (t > T.all - 0.2) pose = settle(P.stand, LOOKUP, t, T.all - 0.2, 0.5);
  } else if (t < ST[5] - 0.1) {   // the gift held high; on "not" lowered, head down
    x = X.walk3; pose = t < T.not - 0.1 ? settle(LOOKUP, OFFER, t, ST[4] - 0.1, 0.45) : settle(OFFER, HUMBLE, t, T.not - 0.1, 0.5);
  } else if (t < ST[6] - 0.2) {   // a servant; honoured; walks into the light
    x = X.walk3; pose = settle(HUMBLE, {...P.stand, head: 6}, t, ST[5] - 0.1, 0.5);
    if (t > T.honoured - 0.1) pose = settle({...P.stand, head: 6}, P.lookup, t, T.honoured - 0.1, 0.45);
    if (t > W5a) {const w = stroll(t, W5a, W5b, X.walk3, X.mat2, P.stand, HS); x = w.x; pose = w.pose;}
  } else if (t < ST[9] - 0.1) {   // next prayer: rushing, then a still ruku'
    x = X.mat2; pose = settle(P.stand, P.folded, t, ST[6] - 0.2, 0.5);
    if (t > RUSHa && t < RUSHb) {const ph = (t - RUSHa) / 0.42; pose = lerpPose(P.stand, P.ruku, 0.5 - 0.5 * Math.cos(2 * Math.PI * ph));}
    if (t >= RUSHb) {const ph0 = (RUSHb - RUSHa) / 0.42; const from = lerpPose(P.stand, P.ruku, 0.5 - 0.5 * Math.cos(2 * Math.PI * ph0)); pose = lerpPose(from, P.ruku, k(t, RUSHb, 0.9, inOut));}
    if (t > T.needy - 0.1) pose = {...pose, head: pose.head + 6 * k(t, T.needy - 0.1, 0.6, inOut)};
  } else if (t < ST[10] - 0.1) {   // after prayer: walks on; the pedestal falls; walks to the small figure and kneels
    if (t < W9a) {pose = settle(P.ruku, P.stand, t, ST[9] - 0.1, 0.35); x = X.mat2;}
    else if (t < W9c) {const w = stroll(t, W9a, W9b, X.mat2, X.stop9, P.stand, HS); x = w.x; pose = w.pose;}
    else {const w = stroll(t, W9c, W9d, X.stop9, X.kneel, P.stand, HS); x = w.x; pose = w.pose;
      if (t > W9d) pose = settle(P.stand, P.kneel, t, W9d, 0.5);}
  } else if (t < ST[13] - 0.1) {   // the question: stands, thinks
    x = X.kneel; pose = t < ST[10] + 0.4 ? settle(P.kneel, P.stand, t, ST[10] - 0.1, 0.45) : settle(P.stand, P.think, t, ST[10] + 0.4, 0.5);
  } else {   // bows again: back to the frame-1 picture
    x = X.kneel; pose = settle(P.think, P.ruku, t, ST[13] - 0.1, 0.6);
  }
  pose = {...pose, lean: pose.lean + 0.9 * Math.sin(t * 1.7)};   // breathing
  return {x, y: GROUND, pose, s, flip};
};
const hero = (t: number): Hero => {
  const h = heroRaw(t), lag = heroRaw(t - 0.08);
  return {...h, pose: {...h.pose, head: mix(h.pose.head, lag.pose.head, 0.5)}};
};

// ---------------- camera ----------------
const lg = Math.log;
const zl = (a: number, b: number, p: number) => Math.exp(mix(lg(a), lg(b), p));
type C3 = {x: number; y: number; z: number};
const go = (a: C3, b: C3, p: number): Cam => ({x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), z: zl(a.z, b.z, p)});
const at = (x: number, gy: number, z: number, sy = 1440): C3 => ({x, y: gy - (sy - 960) / z, z});
const HOOKV = at(X.mat + 30, GROUND, 1), PUSH1 = at(X.mat + 30, GROUND, 1.16, 1490), PRIDEV = at(X.mat + 20, GROUND, 0.86, 1450);
const WALK3 = at(1200, GROUND, 0.72, 1420), WIDE = at(1350, GROUND, 0.3, 1250), FAVV = at(X.walk3 + 40, GROUND, 0.95, 1440);
const DOORV = at(1150, GROUND, 0.74, 1430), NIGHTV = at(X.mat2 + 20, GROUND, 0.92, 1440), PRAYIN = at(X.mat2 + 10, GROUND, 1.28, 1560);
const CBV = at(X.mat2 + 20, GROUND, 0.98, 1480), ROAD9 = at(1720, GROUND, 0.66, 1400), PEDV = at(2140, GROUND, 0.78, 1440), QV = at(X.kneel, GROUND, 0.86, 1440);
const camAtT = (t: number): Cam => {
  if (t < ST[1]) return {...HOOKV, z: 1 + 0.02 * k(t, 0, ST[1], (q) => q)};
  if (t < ST[2] - 0.2) return go({...HOOKV, z: 1.02}, PUSH1, k(t, ST[1], ST[2] - ST[1], inOut));                 // PUSH-IN on the phrase
  if (t < ST[3] - 0.3) return go(PUSH1, PRIDEV, k(t, ST[2] - 0.2, 1.1, inOut));
  if (t < T.all - 0.25) return go(PRIDEV, WALK3, k(t, ST[3] - 0.3, 1.6, inOut));
  if (t < ST[4] - 0.3) return go(WALK3, WIDE, k(t, T.all - 0.25, 1.5, inOut));                                    // BIG PULL-BACK: beneath His majesty
  if (t < ST[5] - 0.2) return go(WIDE, FAVV, k(t, ST[4] - 0.3, 1.0, inOut));
  if (t < ST[6] - 0.3) return go(FAVV, DOORV, k(t, ST[5] - 0.2, 1.0, inOut));
  if (t < ST[7] - 0.1) return go(DOORV, NIGHTV, k(t, ST[6] - 0.3, 1.0, inOut));
  if (t < ST[8] - 0.2) return go(NIGHTV, PRAYIN, k(t, ST[7] - 0.1, ST[8] - ST[7] - 0.2, inOut));                   // PUSH-IN: stay
  if (t < ST[9] + 0.1) return go(PRAYIN, CBV, k(t, ST[8] - 0.2, 1.0, inOut));
  if (t < T.less - 0.2) return go(CBV, ROAD9, k(t, ST[9] + 0.1, 1.4, inOut));
  if (t < ST[10] - 0.2) return go(ROAD9, PEDV, k(t, T.less - 0.2, 1.1, inOut));
  return go(PEDV, QV, k(t, ST[10] - 0.2, 0.8, inOut));
};

// light column helper (world)
const Column: React.FC<{x: number; top: number; bottom: number; w0: number; w1: number; o: number; t: number; id: string}> = ({x, top, bottom, w0, w1, o, t, id}) => o <= 0.001 ? null : (
  <g opacity={o}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4dc" stopOpacity={0} /><stop offset="0.3" stopColor="#fff4dc" stopOpacity={0.55} /><stop offset="1" stopColor="#fff1d2" stopOpacity={0.45} /></linearGradient></defs>
    <path d={`M${x - w0} ${top} L${x + w0} ${top} L${x + w1} ${bottom} L${x - w1} ${bottom} Z`} fill={`url(#${id})`} />
    {Array.from({length: 6}).map((_, n) => {const ph = (t * 0.45 + n / 6) % 1; return <circle key={n} cx={x - w1 * 0.6 + n * w1 * 0.24 + 10 * Math.sin(t + n)} cy={mix(top + 300, bottom - 120, ph)} r={7} fill={C.white} opacity={Math.sin(Math.PI * ph) * 0.8} />;})}
  </g>
);

const handAt = (h: Hero) => {const j = figureJoints(h.pose); const a = j.AL.hand, b = j.AR.hand; return [h.x + ((a[0] + b[0]) / 2) * h.s * (h.flip ? -1 : 1), h.y + (j.hipY + (a[1] + b[1]) / 2) * h.s];};

export const B11: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second becomes frame 1 (seamless loop)
  const m = moodAt(t, [[0, 'dawn'], [ST[2] - 0.1, 'dusk'], [T.all - 0.1, 'gold'], [ST[4] - 0.1, 'dawn'], [ST[5] - 0.1, 'gold'],
    [ST[6] - 0.2, 'night'], [ST[8] - 0.15, 'gold'], [ST[9] + 0.1, 'dawn']]);
  const night = win(t, ST[6] - 0.5, ST[8] + 0.05, 0.6, 0.6);
  let cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  if (loopIn > 0) {const f = HOOKV; const dx = hx - X.mat; cam = {x: mix(cam.x, f.x + dx, loopIn), y: mix(cam.y, f.y, loopIn), z: mix(cam.z, 1, loopIn)};}
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y) + Math.abs(H0.pose.lean - Hp.pose.lean) * 0.6;
  const fadeEnd = 1 - loopIn;
  const chest = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);

  // sun: the majesty sun rises over the wide road (3); otherwise it sits low behind the hills
  const bigSun = win(t, T.all - 0.3, ST[4] + 0.4, 0.5, 0.6);
  const sunRise = k(t, T.all - 0.1, 1.9, inOut);
  const sunPos = bigSun > 0.01 ? [1350, mix(GROUND + 100, GROUND - 1900, sunRise)] : [cam.x + 330 / cam.z, cam.y + 140 / cam.z];
  const rays = win(t, T.majesty - 0.6, ST[4] - 0.1, 0.6, 0.5);

  // 0–2 pride: the upright copy
  const ghost0 = win(t, T.proud - 0.1, ST[1] + 0.2, 0.35, 0.35);
  const ghost2 = win(t, T.upright - 0.15, ST[3] - 0.2, 0.3, 0.4);
  const ghostRise = (t < ST[1] + 0.3 ? k(t, T.proud - 0.1, 0.6, outBack) : k(t, T.upright - 0.15, 0.6, outBack));
  const ghostS = HS * (t > ST[2] ? mix(1, BIG / HS, k(t, T.pride - 0.12, 0.6, outBack)) : 1);
  const backArc = win(t, T.back0 - 0.1, ST[1] - 0.05, 0.25, 0.3);
  const heart2 = win(t, T.heart2 - 0.15, ST[3] - 0.2, 0.3, 0.4);

  // 3 the three things
  const pop = (w: number) => outBack(k(t, w - 0.15, 0.45, (q) => q));
  const thingsO = (t < ST[3] ? 0 : 1) * (1 - k(t, ST[4] + 0.2, 0.5));
  const shrink3 = 1 - 0.35 * k(t, T.majesty - 0.4, 1.0, inOut);
  const dumbP = pop(T.strength), booksN = 4 * clamp(k(t, T.knowledge - 0.15, 0.8, (q) => q)), pedN = 3 * clamp(k(t, T.position - 0.15, 0.6, (q) => q));

  // 4 the gift
  const hand = handAt(H0);
  const giftS = (t < ST[4] - 0.1 ? 0 : outBack(k(t, ST[4] - 0.05, 0.4, (q) => q))) * (1 - k(t, T.not - 0.05, 0.6, inOut)) * 0.9;

  // 5 the door
  const doorO = win(t, ST[5] - 0.25, ST[6] + 0.4, 0.3, 0.5);
  const doorRise = k(t, ST[5] - 0.25, 0.5, outBack);
  const doorOpen = k(t, T.honoured - 0.15, 0.7, inOut);

  // 6–8 the night mat, the heart left behind and coming home
  const matP = k(t, ST[6] - 0.3, 0.5, outBack);
  const LAG: [number, number] = [X.mat2 - 400, GROUND - 330];
  const leave = k(t, RUSHa + 0.2, 0.9, inOut);
  const home = k(t, T.heart7 - 0.1, T.body7 - T.heart7 + 0.25, inOut);
  const hp = leave * (1 - home);
  const ctrl = [mix(chest[0], LAG[0], 0.5), Math.min(chest[1], LAG[1]) - 170];
  const bez = (u: number) => [(1 - u) ** 2 * chest[0] + 2 * (1 - u) * u * ctrl[0] + u * u * LAG[0], (1 - u) ** 2 * chest[1] + 2 * (1 - u) * u * ctrl[1] + u * u * LAG[1]];
  const hPos = bez(hp);
  const heartO = win(t, RUSHa + 0.1, ST[9] - 0.05, 0.3, 0.4);
  const heartGlow = 0.6 + 0.8 * win(t, T.needy - 0.15, ST[9], 0.3, 0.4) + 0.5 * win(t, T.body7 - 0.1, T.body7 + 0.6, 0.1, 0.4);
  const clockO = win(t, T.rush - 0.2, ST[7] + 0.1, 0.2, 0.3);
  const col8 = win(t, ST[8] - 0.3, ST[9] + 0.3, 0.4, 0.5);

  // 9 the pedestal and the weak
  const ped9N = 4 * clamp(k(t, W9a, T.shows + 0.6 - W9a, (q) => q));
  const crumble = k(t, T.need - 0.1, 0.9, inOut);
  const ghost9 = clamp(k(t, T.shows - 0.1, 0.4)) * (1 - k(t, T.need, 0.45));
  const weakO = clamp(k(t, ST[9] + 0.3, 0.5)) * (1 - k(t, ST[12] - 0.1, 0.5));
  const ped9O = (1 - k(t, ST[12] - 0.1, 0.5));

  // the question
  const qPop = (w: string) => outBack(k(t, wt(10, w) - 0.12, 0.4, (q) => q));
  const qOut = k(t, ST[12] - 0.15, 0.4, inOut);
  const qBob = (n: number) => 10 * Math.sin(t * 4 + n * 1.3) * win(t, ST[11] - 0.1, ST[12], 0.3, 0.3);
  const QP = [{w: 'strength', label: 'STRENGTH'}, {w: 'knowledge', label: 'KNOWLEDGE'}, {w: 'position', label: 'POSITION'}];

  // ---------------- the phrase (screen space) ----------------
  const hookOut = k(t, ST[1] - 0.35, 0.35);
  const e1 = L[1].words.slice(6, 9).map((w) => w[1] - 0.08);
  const sw1 = e1.map((e, i) => (i === 2 ? 0.1 : 0.05) * win(t, e + 0.08, e + 0.8, 0.15, 0.4));
  const out1 = k(t, ST[2] + 0.1, 0.5);
  const e8 = L[8].words.slice(0, 3).map((w) => w[1] - 0.08);
  const climb8 = k(t, T.magn - 0.15, 0.9, inOut);
  const out8 = k(t, ST[9] + 0.05, 0.45);
  const endO = k(t, ST[12] - 0.2, 0.4) * (1 - loopIn);
  const phraseC = night > 0.5 ? C.accL : C.acc;

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(1 - night)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          <rect x={-4000} y={GROUND + 2390} width={13000} height={6000} fill={m.ground} />
          {/* rays of the majesty sun (3) */}
          {rays > 0 && <g opacity={rays * 0.8}>{Array.from({length: 22}).map((_, n) => {const a = (n / 22) * Math.PI * 2 + t * 0.08; const r0 = 520, r1 = 1300 + 160 * Math.sin(n * 2.3);
            return <line key={n} x1={sunPos[0] + Math.cos(a) * r0} y1={sunPos[1] + Math.sin(a) * r0} x2={sunPos[0] + Math.cos(a) * r1} y2={sunPos[1] + Math.sin(a) * r1} stroke={C.accL} strokeWidth={26} strokeLinecap="round" opacity={0.45} />;})}</g>}
          {/* 1st mat (hook, 1–2) */}
          <Mat x={X.mat} w={340} o={1 - k(t, W3a + 0.5, 0.4)} />
          {/* 3 the three things */}
          {thingsO > 0 && <g opacity={thingsO}>
            {dumbP > 0 && <g transform={`translate(${X.dumb} ${GROUND}) scale(${shrink3}) translate(${-X.dumb} ${-GROUND})`}>
              <Dumbbell x={X.dumb} y={GROUND - 48 - (1 - dumbP) * 40} s={dumbP * 1.05} />
              <Tag x={X.dumb} y={GROUND - 150} text="STRENGTH" c={m.ink} size={32} o={clamp(dumbP)} /></g>}
            {booksN > 0 && <g transform={`translate(${X.books} ${GROUND}) scale(${shrink3}) translate(${-X.books} ${-GROUND})`}>
              <Books x={X.books} n={booksN} s={0.85} />
              <Tag x={X.books} y={GROUND - 210} text="KNOWLEDGE" c={m.ink} size={32} o={clamp(booksN - 1)} /></g>}
            {pedN > 0 && <g transform={`translate(${X.ped3} ${GROUND}) scale(${shrink3}) translate(${-X.ped3} ${-GROUND})`}>
              <Blocks x={X.ped3} n={pedN} s={0.8} />
              <Tag x={X.ped3} y={GROUND - 190} text="POSITION" c={m.ink} size={32} o={clamp(pedN - 1)} /></g>}
          </g>}
          {/* 5 the door of permission */}
          {doorO > 0 && <g transform={`translate(0 ${(1 - doorRise) * 420})`}><Door x={X.door} open={doorOpen} o={doorO * (1 - night)} ink={m.ink} /></g>}
          {/* 6–8 the night mat and the column */}
          <Mat x={X.mat2} p={matP} w={340} o={(t < ST[6] - 0.3 ? 0 : 1) * (1 - k(t, W9a + 0.3, 0.5))} />
          <Column x={X.mat2} top={-400} bottom={GROUND} w0={110} w1={270} o={col8} t={t} id="b11c8" />
          {/* 9 the pedestal with the proud copy; the small figure */}
          {ped9N > 0 && <g opacity={ped9O}>
            <Blocks x={X.ped9} n={ped9N} crumble={crumble} s={0.9} />
            {ghost9 > 0.01 && <Figure x={X.ped9} y={GROUND - 4 * 58 * 0.9} pose={{...P.proud, head: 12}} s={HS * mix(0.85, 1, k(t, T.shows - 0.1, 0.5, outBack))} c={C.acc} o={0.55 * ghost9} flip={false} />}
          </g>}
          {weakO > 0 && <Figure x={X.weak} pose={{...P.sit, head: 16}} s={1.05} c={C.teal} o={weakO} flip />}
          {/* motion trail */}
          {speed > 8 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={m.ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={m.ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* 0–2 the upright copy (pride) rising out of his back */}
          {Math.max(ghost0, ghost2) > 0.01 && (() => {const g = Math.max(ghost0, ghost2);
            return <g opacity={g} transform={`translate(0 ${(1 - ghostRise) * 140})`}>
              <Figure x={hx - 20} pose={{...P.proud, head: -24}} s={ghostS} c={C.acc} o={0.5} heart={heart2 * 0.9} />
            </g>;})()}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={m.ink} flip={H0.flip} />
          {/* "your back": an arc along his back */}
          {backArc > 0 && (() => {const j = figureJoints(H0.pose); const n = j.neck; const s = H0.s; const p0 = [hx, GROUND + j.hipY * s - 26], p1 = [hx + n[0] * s, GROUND + (j.hipY + n[1]) * s - 26];
            return <path d={`M${p0[0]} ${p0[1]} Q ${(p0[0] + p1[0]) / 2} ${Math.min(p0[1], p1[1]) - 46} ${p1[0]} ${p1[1]}`} stroke={C.acc} strokeWidth={10} fill="none" strokeLinecap="round" opacity={backArc} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k(t, T.back0 - 0.1, 0.4)} />;})()}
          {/* 2 his heart (dusk): glows at the chest */}
          {heart2 > 0 && t < ST[3] && <Heart x={chest[0]} y={chest[1]} r={16} o={heart2} glow={0.8} />}
          {/* 4 the gift held high */}
          {giftS > 0.01 && <Gift x={hand[0]} y={hand[1] + 34} s={giftS} glow={0.6 * (1 - k(t, T.not, 0.3))} />}
          {/* 6 the clock bubble (rushing) */}
          {clockO > 0 && (() => {const hd = headAt(hx, H0.pose, H0.s, H0.y, H0.flip); return <g opacity={clockO}><Bubble x={X.mat2 + 170} y={GROUND - 470} r={60} from={[hd[0] + 40, hd[1] - 40]} fill={C.white} ink={C.ink}><Glyph kind="clock" s={1.1} /></Bubble></g>;})()}
          {/* 6–8 the heart: left behind, then home */}
          {heartO > 0 && <>
            {home > 0.02 && home < 0.98 && [0.15, 0.3, 0.45].map((f, n) => {const q = bez(clamp(hp + f * 0.3)); return <circle key={n} cx={q[0]} cy={q[1]} r={6} fill={C.acc} opacity={0.35 * (1 - f)} />;})}
            <Heart x={hPos[0]} y={hPos[1] + (hp > 0.95 ? 8 * Math.sin(t * 3) : 0)} r={18 + 3 * Math.sin(t * 5) * (1 - hp)} o={heartO} glow={heartGlow} />
          </>}
          {/* the loop: the frame-1 mat around him again */}
          {loopIn > 0 && <Mat x={hx} w={340} o={loopIn} />}
        </g>
        {/* 10–11 the three choices (screen space) */}
        {t > wt(10, 'strength') - 0.15 && qOut < 1 && QP.map((q, n) => {const p = qPop(q.w); if (p <= 0) return null; const cx = 230 + n * 310, cy = 800 + qBob(n);
          return <g key={n} opacity={clamp(p * 2) * (1 - qOut)} transform={`translate(${cx} ${cy}) scale(${p * (1 - 0.3 * qOut)})`}>
            <defs><clipPath id={`b11q${n}`}><circle r={113} /></clipPath></defs>
            <circle r={118} fill={C.white} stroke={m.ink} strokeWidth={6} />
            <g clipPath={`url(#b11q${n})`}>
              {n === 0 && <Dumbbell x={0} y={0} s={1.15} rot={-12} />}
              {n === 1 && <g transform={`translate(0 92) scale(0.7) translate(0 ${-GROUND})`}><Books x={0} n={4} /></g>}
              {n === 2 && <g transform={`translate(0 100) scale(0.4) translate(0 ${-GROUND})`}><Blocks x={0} n={3} /><Figure x={0} y={GROUND - 174} pose={P.proud} s={1.25} c={C.ink} /></g>}
            </g>
            <text y={160} textAnchor="middle" fontFamily={FT.enB} fontSize={26} letterSpacing={3} fill={m.ink}>{q.label}</text>
          </g>;})}
      </svg>

      <PhraseWords words={PH} enter={PH.map(() => -1)} t={t} y={770} size={98} glow={0.25} out={hookOut} o={(t < ST[2] ? 1 : 0) * (1 - loopIn)} />
      {t > ST[1] && t < ST[3] && <PhraseWords words={PH} enter={e1} t={t} y={760} size={96} glow={0.3 + 0.5 * k(t, e1[2], 0.6)} out={out1} swell={sw1} />}
      {t > ST[8] - 0.3 && t < ST[10] && <PhraseWords words={PH} enter={e8} t={t} y={765 - 40 * climb8} size={92} scale={1 + 0.12 * climb8} glow={0.35 + 0.8 * climb8} out={out8} c={phraseC} />}
      {loopIn > 0 && <PhraseWords words={PH} enter={PH.map(() => -1)} t={t} y={770} size={98} glow={0.25} o={loopIn} />}

      <SeriesLabel text="MY PRAYER · 11" o={1 - endO * 0.6} c={night > 0.5 ? '#8e98ad' : C.mute} />
      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={1 - loopIn} size={50} top={300} ink={m.cap} inkAr={m.capAr} />
      {loopIn > 0 && <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} force={0} o={loopIn} size={50} top={300} ink={C.ink} inkAr="#4a4540" />}
      {endO > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: endO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
