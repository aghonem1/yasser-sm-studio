import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b08.json';
import EX from '../excerpts.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, outCubic, loadFonts, lerpColor,
  Figure, P, lerpPose, Pose, chestAt, headAt, Captions, SeriesLabel, Bubble, Boulder, Heart, Sack, Dumbbell, Mosque,
  Mat, moodAt, Sky, Ground, Cam, camTransform, stroll, settle, walkByDistance, PhraseWords, Bulb, CurveArrow,
  Signpost, RoadGlow, LampPost,
} from './kit';

// =====================================================================================
// Track B · 08 · ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ (ihdina al-sirat al-mustaqim, "Guide us to the straight path"), kit v2
// From "My Prayer" by Yasser Fares, Ch.5 "Al-Fatihah - The Conversation That Maps the Way through Life",
// section "Guide us to the straight path", printed p.37.
// Hook (hookscore 76.4 → 93.8, 3 rounds): "Already Muslim? You still ask for guidance in every rak'ah. Here's why."
// Qur'an: 1:6 words 0–2 from quran/verse.py only (EX['1:6'], both sources agree).
// VERSE windows = line 1 (the verse) and line 13 (the verse): no music there, calm motion (whooshes only).
//
// WORLD (one road, x): 540 the mat (hook, the verse) · 1200 the first lamp · 1720 the signpost (see, choose, stay; it spins
//   when a new situation confuses; he sits beside it) · 2130–2330 wealth and health set aside · the road 1950→5350 (pull-back)
//   · 2450 one small boulder (one problem) · five stations 3100–4300 pop as he walks (worship = mosque,
//   character = heart, money = sack, relationships = two teal figures, decisions = a signpost at 4300 that grows) · he stops at 4120;
//   he sprints the wrong way back to 3300 · 3300 the prayer mat at night, today's lamp at 3620 · lamps 4550,
//   4850, 5150 to the sunrise.
// MOODS: dawn (hook) → gold (the verse) → dawn (guidance again and again) → dusk (confusion, a weak heart, not following)
//   → gold (not wealth or health first: the road; pull-back) → dawn (not one problem; it directs everything) → dusk (fast,
//   the wrong way) → night (next prayer) → dawn (the verse) → gold (again, today) → dawn (question, end).
//
// STORYBOARD (line → picture → what it says)
//  0  hook → dawn; he stands on the mat, hands open (asking), the phrase large above him; on "Muslim" a tick badge pops over
//        his head (he already has it); on "guidance" a beam comes down; on "every rak'ah" he bows and rises (every rak'ah);
//        on "Here's why" hands open again                                      → you already believe, and you still ask
//  1  the verse (Arabic) → gold; a column of light; the phrase drops in word by word; a glowing road draws itself from his
//        feet to the right (the straight path)                                     (calm, no music)
//  2  "Guidance isn't given once." → dawn; he walks along the road (trail); on "once" the lamp ahead lights; as he passes
//        it, it dims behind him                                              → one light is not enough for the whole road
//  3  "You need to see the road, choose it, stay on it." → on "see" hand at his brow, the road ahead lights; on "choose" a
//        signpost pops, the straight arm glows, he walks to it; on "stay" a wind blows, he leans into it and holds
//  4  "A new situation can confuse you." → dusk; the signpost's arms spin; a "?" bubble; he shrugs, head turning
//  5  "Your heart can weaken." → his heart glows, then shrinks and greys; he sinks small
//  6  "And knowing the truth doesn't always mean following it." → he sits; on "knowing" a bulb lights over him; on "truth" the
//        signpost stops, the straight arm glows; on "following" a dashed arrow draws from his feet along the road and
//        fades: he stays sitting                                                   → knowing is not following
//  7  "You don't ask for wealth or health first." → gold; up and walking (trail); on "wealth" a money sack pops, on "health"
//        a dumbbell; on "first" both shrink and step aside (still there, not first)
//  8  "You ask for the road." → hands open; the road lights far ahead; BIG PULL-BACK: the whole road, lamps lighting far
//  9  "This road isn't for one problem." → dawn; camera flies down as he walks on (trail); on "one" a small boulder pops on
//        the road; he steps over it and keeps going                         → the road goes far past one problem
// 10  "It directs your worship, character, money, relationships, decisions." → he walks on (trail, planted feet), the camera
//        travels with him; on each word a station pops up just ahead on the lit road: mosque, heart, sack, two teal
//        figures, a small signpost                                                  → one road through all of life
// 11  "Moving fast is useless in the wrong direction." → dusk; the big signpost points on; he turns and sprints the other
//        way (trail, dust); on "useless" he slows, out of breath; on "wrong direction" the signpost's arm glows behind him
// 12  "Next prayer, ask like someone who needs today's road." → night; a mat unrolls under him; he stands folded; PUSH-IN;
//        on "ask" hands open; on "today's road" one lamp just ahead lights                → ask for today's step
// 13  the verse (Arabic) → dawn; a column of light; the phrase drops in word by word; the road lights again from his feet
// 14  "Guide us. Again, today." → gold; he turns to the road and walks; on "again" and "today" the lamps light one by one
//        to the sunrise; pull-back over the lit road
// 15  END QUESTION → two pictures pop as named: SEEING (a figure, hand at brow, a signpost) and STAYING (a figure leaning
//        into the wind on the road); he thinks
// 16  "One word below." → the two pictures bob
// 17–18 end card → series promise + follow + book line; the last half second returns to the frame-1 picture (hands open,
//        the phrase large, the hook caption) for the loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const VERSE: string = (EX as any)['1:6'];
const VW = VERSE.split(' ');

const AR = [
  'أنت مسلمٌ أصلًا؟ ومع ذلك تطلب الهداية في كل ركعة. إليك السبب.', VERSE, 'الهداية لا تُعطى مرةً واحدة.',
  'تحتاج أن ترى الطريق، وأن تختاره، وأن تثبت عليه.', 'قد يُربكك موقفٌ جديد.', 'وقد يضعف قلبك.', 'ومعرفة الحق لا تعني دائمًا اتّباعه.',
  'لا تطلب المال أو الصحة أولًا.', 'تطلب الطريق.', 'هذا الطريق ليس حلًّا لمشكلةٍ واحدة.',
  'إنه يوجّه عبادتك، وأخلاقك، ومالك، وعلاقاتك، وقراراتك.', 'السرعة لا تنفع في الاتجاه الخطأ.',
  'في صلاتك القادمة، اطلب كمن يحتاج طريق اليوم.', `«${VERSE}».`, 'أرشِدنا. من جديد، اليوم.',
  'أيّهما أصعب عليك: أن ترى الطريق، أم أن تثبت عليه؟', 'كلمة واحدة في التعليقات.', 'كلَّ يوم، عبارةٌ من صلاتك.', 'تابعنا للعبارة القادمة.',
];
const KEY_EN = [['muslim', 'guidance', 'every'], ['guide', 'straight'], ['once'], ['see', 'choose', 'stay'], ['new', 'confuse'], ['heart', 'weaken'],
  ['knowing', 'following'], ['wealth', 'health', 'first'], ['road'], ['one'], ['worship', 'character', 'money', 'relationships', 'decisions'],
  ['fast', 'wrong'], ['ask', 'today'], ['guide', 'straight'], ['again', 'today'], ['seeing', 'staying'], ['word'], ['every', 'day'], ['follow']];
const KEY_AR = [['مسلمٌ', 'الهداية', 'كل ركعة'], [], ['مرةً واحدة'], ['ترى', 'تختاره', 'تثبت'], ['جديد', 'يُربكك'], ['يضعف', 'قلبك'],
  ['ومعرفة', 'اتّباعه'], ['المال', 'الصحة', 'أولًا'], ['الطريق'], ['واحدة'], ['عبادتك', 'وأخلاقك', 'ومالك', 'وعلاقاتك', 'وقراراتك'],
  ['السرعة', 'الخطأ'], ['اطلب', 'طريق اليوم'], [], ['من جديد', 'اليوم'], ['ترى', 'تثبت'], ['كلمة'], ['كلَّ يوم'], ['تابعنا']];

const HS = 1.35;
const X = {mat: 540, lamp1: 1200, walk2: 1000, sign: 1720, stop3: 1420, wl: 2130, hl: 2330, stop7: 1950, rock: 2450, end10: 4120, mat2: 3300, today: 3620, top: 4100};
const LAMPS = [4550, 4850, 5150];
const STX = [3100, 3400, 3700, 3950, 4300];   // the five stations (worship, character, money, relationships, decisions)

// poses
const OPEN: Pose = {...P.dua, head: -22};
const LOOK: Pose = {lean: 4, head: -8, aL: [-10, -6], aR: [128, -92], lL: [-5, -3], lR: [5, 3], seat: 0};      // hand at the brow, looking ahead
const WIND: Pose = {lean: 24, head: 6, aL: [-40, -20], aR: [-30, -12], lL: [-24, -16], lR: [22, 10], seat: 0};  // leaning into the wind, holding
const SHRUG: Pose = {lean: -2, head: 14, aL: [-38, -100], aR: [38, 100], lL: [-6, -3], lR: [6, 3], seat: 0};
const SAD: Pose = {...P.small, head: 34};
const RUN: Pose = {lean: 22, head: 2, aL: [-20, -60], aR: [20, 60], lL: [-5, -3], lR: [5, 3], seat: 0};
const TIRED: Pose = {lean: 40, head: 20, aL: [30, 10], aR: [40, 16], lL: [-10, -2], lR: [12, 4], seat: 0};          // hands on knees
const LOOKR: Pose = {...P.stand, head: -6, aR: [62, 82]};

const T = {muslim: wt(0, 'muslim'), guid0: wt(0, 'guidance'), every: wt(0, 'every'), here: wt(0, 'here'), once: wt(2, 'once'),
  see: wt(3, 'see'), choose: wt(3, 'choose'), stay: wt(3, 'stay'), nw: wt(4, 'new'), confuse: wt(4, 'confuse'), heart5: wt(5, 'heart'),
  weaken: wt(5, 'weaken'), knowing: wt(6, 'knowing'), truth: wt(6, 'truth'), follow: wt(6, 'following'), wealth: wt(7, 'wealth'),
  health: wt(7, 'health'), first: wt(7, 'first'), road8: wt(8, 'road'), one: wt(9, 'one'), worship: wt(10, 'worship'),
  character: wt(10, 'character'), money: wt(10, 'money'), rel: wt(10, 'relationships'), dec: wt(10, 'decisions'),
  moving: wt(11, 'moving'), useless: wt(11, 'useless'), wrong: wt(11, 'wrong'), ask12: wt(12, 'ask'), today: wt(12, 'today'),
  guide14: wt(14, 'guide'), again: wt(14, 'again'), today14: wt(14, 'today')};
const W2a = ST[2] - 0.1, W2b = T.once + 0.15;
const W3a = T.choose - 0.1, W3b = T.stay - 0.05;
const W7a = ST[7] - 0.15, W7b = T.wealth - 0.05;
const W9a = ST[9] + 0.35, W9b = T.dec + 0.3;
const W11a = T.moving - 0.1, W11b = T.useless + 0.15;
const W14a = T.guide14 - 0.05, W14b = T.today14 + 0.35;
const STATIONS = [T.worship, T.character, T.money, T.rel, T.dec];

// the long walk of lines 9–10 (and the hop over the one boulder)
// near-constant speed with short ramps, so each station is just ahead of him when its word is spoken
const walk910 = (t: number) => {
  const D = W9b - W9a, ra = 0.5, tau = clamp(t - W9a, 0, D);
  const sd = tau < ra ? 0.5 * tau * tau / ra : tau < D - ra ? ra / 2 + (tau - ra) : ra / 2 + (D - 2 * ra) + ((tau - (D - ra)) - 0.5 * Math.pow(tau - (D - ra), 2) / ra);
  const x = mix(X.stop7, X.end10, sd / (D - ra)); const moving = t > W9a && t < W9b;
  const amt = moving ? Math.min(1, tau / ra, (D - tau) / ra) : 0;
  return {x, pose: moving ? walkByDistance(P.stand, x - X.stop7, HS, amt) : P.stand};
};
const hop = (x: number) => (x > X.rock - 90 && x < X.rock + 90 ? 115 * Math.sin((Math.PI * (x - X.rock + 90)) / 180) : 0);
const stationX = STX;

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.mat, y = GROUND, pose: Pose = P.dua, flip = false;
  if (t < T.every - 0.1) {   // hook: hands open
    pose = P.dua;
  } else if (t < T.here - 0.15) {   // every rak'ah: he bows and rises
    pose = t < T.every + 0.4 ? settle(P.dua, P.ruku, t, T.every - 0.1, 0.4) : settle(P.ruku, P.folded, t, T.every + 0.4, 0.4);
  } else if (t < W2a) {   // here's why; the verse: hands open
    pose = settle(P.folded, OPEN, t, T.here - 0.15, 0.5);
  } else if (t < T.see - 0.15) {   // walking on; the first lamp
    const w = stroll(t, W2a, W2b, X.mat, X.walk2, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W2a + 0.25) pose = lerpPose(OPEN, pose, k(t, W2a, 0.25));
  } else if (t < W3a) {   // see
    x = X.walk2; pose = settle(P.stand, LOOK, t, T.see - 0.15, 0.45);
  } else if (t < ST[4] - 0.1) {   // choose: to the signpost; stay: into the wind
    const w = stroll(t, W3a, W3b, X.walk2, X.stop3, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W3a + 0.25) pose = lerpPose(LOOK, pose, k(t, W3a, 0.25));
    if (t > W3b) {pose = settle(P.stand, WIND, t, W3b, 0.45); pose = {...pose, lean: pose.lean + 3 * Math.sin(t * 7)};}
  } else if (t < T.heart5 - 0.1) {   // confused: shrug, head turning
    x = X.stop3; const p = settle(WIND, SHRUG, t, ST[4] - 0.1, 0.45); pose = {...p, head: p.head + 22 * Math.sin((t - ST[4]) * 5) * k(t, ST[4], 0.4)};
  } else if (t < ST[6] - 0.1) {   // the heart weakens
    x = X.stop3; pose = settle(SHRUG, SAD, t, T.heart5 - 0.1, 0.6);
  } else if (t < W7a - 0.2) {   // sits: knowing is not following
    x = X.stop3; pose = settle(SAD, P.sit, t, ST[6] - 0.1, 0.55);
    if (t > T.follow - 0.1) pose = {...pose, lL: [pose.lL[0] - 10 * win(t, T.follow - 0.1, T.follow + 0.6, 0.2, 0.3), pose.lL[1]]};   // a foot lifts, stays
  } else if (t < T.road8 - 0.2) {   // up and on; wealth, health
    const w = stroll(t, W7a, W7b, X.stop3, X.stop7, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W7a) pose = lerpPose(P.sit, P.stand, k(t, W7a - 0.2, 0.25));
    if (t > W7b) pose = settle(P.stand, LOOKR, t, W7b, 0.45);
  } else if (t < W9a) {   // you ask for the road
    x = X.stop7; pose = settle(LOOKR, OPEN, t, T.road8 - 0.2, 0.5);
  } else if (t < W11a) {   // the long walk through all of life
    const w = walk910(t); x = w.x; pose = w.pose; y = GROUND - hop(x);
    if (t < W9a + 0.25) pose = lerpPose(OPEN, pose, k(t, W9a, 0.25));
    if (t > W9b) pose = settle(P.stand, LOOKR, t, W9b, 0.4);
  } else if (t < ST[12] - 0.1) {   // the wrong way, fast
    flip = true;
    const p = inOut(clamp((t - W11a) / (W11b - W11a))); x = mix(X.end10, X.mat2, p);
    const moving = t > W11a && t < W11b; const amt = moving ? Math.min(1.4, Math.sin(Math.PI * p) * 2.6) : 0;
    pose = moving ? walkByDistance(RUN, Math.abs(x - X.end10), HS, amt, 34) : RUN;
    if (t < W11a + 0.2) pose = lerpPose(LOOKR, pose, k(t, W11a, 0.2));
    if (t > W11b - 0.1) pose = settle(RUN, TIRED, t, W11b - 0.1, 0.45);
    if (t > W11b + 0.3) pose = {...pose, lean: pose.lean + 4 * Math.sin(t * 9)};   // out of breath
  } else if (t < ST[14] - 0.1) {   // next prayer: folded; ask; the verse
    x = X.mat2; flip = t < ST[12] + 0.3;
    pose = settle(TIRED, P.folded, t, ST[12] - 0.1, 0.55);
    if (t > T.ask12 - 0.1) pose = settle(P.folded, OPEN, t, T.ask12 - 0.1, 0.55);
  } else if (t < ST[15] - 0.1) {   // again, today: walks on to the sunrise
    const w = stroll(t, W14a, W14b, X.mat2, X.top, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W14a + 0.25) pose = lerpPose(OPEN, pose, k(t, W14a, 0.25));
    if (t > W14b) pose = settle(P.stand, OPEN, t, W14b, 0.5);
  } else if (t < ST[17] + 0.4) {   // the question
    x = X.top; pose = settle(OPEN, P.think, t, ST[15] - 0.1, 0.5);
  } else {
    x = X.top; pose = settle(P.think, P.dua, t, ST[17] + 0.4, 0.6);
  }
  pose = {...pose, lean: pose.lean + 0.9 * Math.sin(t * 1.7)};   // breathing
  return {x, y, pose, s: HS, flip};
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
const HOOKV = at(X.mat + 30, GROUND, 1), VERSEV = at(X.mat + 120, GROUND, 0.95, 1500), SIGNV = at(1380, GROUND, 0.88), CONFV = at(1500, GROUND, 1.0, 1490);
const SETV = at(2100, GROUND, 0.88), WIDE = at(3550, GROUND, 0.28, 1250), RUNV = at(3800, GROUND, 0.7), MAT2V = at(X.mat2 + 60, GROUND, 0.9);
const PRAYIN = at(X.mat2 + 40, GROUND, 1.3, 1560), VERSE2V = at(X.mat2 + 180, GROUND, 0.92, 1500), WIDE2 = at(4500, GROUND, 0.42, 1330);
const QV = at(X.top, GROUND, 0.85, 1430);
const follow = (t: number, z: number, ahead = 150, sy = 1440) => at(heroRaw(t).x + ahead, GROUND, z, sy);
const camAtT = (t: number): Cam => {
  if (t < ST[1] - 0.2) return {...HOOKV, z: 1 + 0.03 * k(t, 0, ST[1], (q) => q)};
  if (t < W2a) return go({...HOOKV, z: 1.03}, VERSEV, k(t, ST[1] - 0.2, 1.6, inOut));                       // small push on the verse
  if (t < T.see) return go(VERSEV, follow(t, 0.9, 200), k(t, W2a, 0.6, inOut));
  if (t < ST[4] - 0.1) return go(follow(T.see, 0.9, 200), SIGNV, k(t, T.see, 0.8, inOut));
  if (t < W7a) return go(SIGNV, CONFV, k(t, ST[4] - 0.1, 0.8, inOut));
  if (t < T.road8 - 0.5) return go(CONFV, SETV, k(t, W7a, 1.0, inOut));
  if (t < W9a) return go(SETV, WIDE, k(t, T.road8 - 0.5, 1.2, inOut));                                      // BIG PULL-BACK: the road
  if (t < W11a) return go(WIDE, follow(t, 0.78, 260), k(t, W9a, 1.1, inOut));                               // fly down, travel with him
  if (t < ST[12] - 0.1) return go(follow(W11a, 0.78, 260), RUNV, k(t, W11a, 0.6, inOut));
  if (t < ST[12] + 0.6) return go(RUNV, MAT2V, k(t, ST[12] - 0.1, 0.7, inOut));
  if (t < ST[13] - 0.2) return go(MAT2V, PRAYIN, k(t, ST[12] + 0.6, ST[13] - 0.8 - ST[12], inOut));        // PUSH-IN
  if (t < W14a) return go(PRAYIN, VERSE2V, k(t, ST[13] - 0.2, 1.2, inOut));
  if (t < ST[15] - 0.2) return go(VERSE2V, WIDE2, k(t, W14a, W14b - W14a + 0.2, inOut));                    // pull-back over the lit road
  return go(WIDE2, QV, k(t, ST[15] - 0.2, 0.8, inOut));
};

// light column helper (world)
const Column: React.FC<{x: number; top: number; bottom: number; w0: number; w1: number; o: number; t: number; id: string}> = ({x, top, bottom, w0, w1, o, t, id}) => o <= 0.001 ? null : (
  <g opacity={o}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4dc" stopOpacity={0} /><stop offset="0.3" stopColor="#fff4dc" stopOpacity={0.55} /><stop offset="1" stopColor="#fff1d2" stopOpacity={0.45} /></linearGradient></defs>
    <path d={`M${x - w0} ${top} L${x + w0} ${top} L${x + w1} ${bottom} L${x - w1} ${bottom} Z`} fill={`url(#${id})`} />
    {Array.from({length: 6}).map((_, n) => {const ph = (t * 0.45 + n / 6) % 1; return <circle key={n} cx={x - w1 * 0.6 + n * w1 * 0.24 + 10 * Math.sin(t + n)} cy={mix(top + 300, bottom - 120, ph)} r={7} fill={C.white} opacity={Math.sin(Math.PI * ph) * 0.8} />;})}
  </g>
);
// wind lines blowing from the right (world)
const Wind: React.FC<{x: number; y: number; o: number; t: number; c: string}> = ({x, y, o, t, c}) => o <= 0.001 ? null : (
  <g opacity={o}>{[0, 1, 2, 3, 4].map((i) => {const ph = (t * 0.9 + i * 0.23) % 1; const yy = y + i * 70;
    return <path key={i} d={`M${x + 420 - ph * 700} ${yy} q 60 -22 120 0 t 120 0`} stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.75 * Math.sin(Math.PI * ph)} />;})}</g>
);
const Tick: React.FC<{x: number; y: number; s: number; o: number; ink: string}> = ({x, y, s, o, ink}) => o <= 0.001 || s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={52} fill={C.white} stroke={ink} strokeWidth={6} />
    <path d="M-24 2 L-6 22 L28 -20" stroke={C.acc} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const B08: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second becomes frame 1 (seamless loop)
  const m = moodAt(t, [[0, 'dawn'], [ST[1] - 0.1, 'gold'], [W2a + 0.2, 'dawn'], [ST[4] - 0.1, 'dusk'], [W7a, 'gold'], [W9a + 0.3, 'dawn'],
    [W11a, 'dusk'], [ST[12] - 0.1, 'night'], [ST[13] - 0.2, 'dawn'], [W14a + 0.2, 'gold'], [ST[15] - 0.2, 'dawn']]);
  const night = win(t, ST[12] - 0.4, ST[13], 0.6, 0.6);
  let cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  if (loopIn > 0) {const f = at(hx, H0.y, 1); cam = {x: mix(cam.x, f.x, loopIn), y: mix(cam.y, f.y, loopIn), z: mix(cam.z, 1, loopIn)};}
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y);
  const head = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const chest = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);

  const sunO = 1 - night;
  const sunPos = t > ST[13] ? [LAMPS[2] + 300, mix(GROUND - 40, GROUND - 620, k(t, W14a, 2.4, inOut))] : [cam.x + 330 / cam.z, cam.y + 140 / cam.z];

  // hook
  const tickP = outBack(k(t, T.muslim - 0.1, 0.4, (q) => q)) * (1 - k(t, T.every - 0.2, 0.3));
  const beam0 = win(t, T.guid0 - 0.15, ST[1] + 0.2, 0.35, 0.45);
  // 1 the verse: the column, the road from his feet
  const col1 = win(t, ST[1] - 0.25, W2a + 0.3, 0.4, 0.4);
  const vE = L[1].words.map((w) => w[1] - 0.08);
  const road1 = k(t, vE[0], (L[1].end - vE[0]) + 0.3, inOut);
  const road1O = 1 - k(t, ST[4] - 0.2, 0.5);
  // 2–3 the lamp, see, choose, stay
  const lamp1 = win(t, T.once - 0.1, ST[3] + 0.6, 0.25, 0.6);
  const seeRoad = win(t, T.see - 0.1, ST[4], 0.35, 0.4);
  const signP = k(t, T.choose - 0.15, 0.45, (q) => q);
  const signGlow = Math.max(win(t, T.choose, ST[4] - 0.1, 0.3, 0.3), win(t, T.truth - 0.1, W7a + 0.2, 0.3, 0.4));
  const spin = k(t, T.nw - 0.1, 0.9, inOut) - k(t, T.truth - 0.2, 0.5, inOut) * 1;
  const signO = 1 - k(t, W7a + 0.6, 0.5);
  const wind3 = win(t, T.stay - 0.1, ST[4] + 0.2, 0.25, 0.4);
  // 4–6 confusion, the heart, knowing vs following
  const qBub = win(t, T.confuse - 0.15, ST[5] + 0.2, 0.25, 0.3);
  const heartGlow = win(t, T.heart5 - 0.1, ST[6] + 0.1, 0.25, 0.4), weak = k(t, T.weaken - 0.05, 0.8, inOut);
  const bulbO = win(t, T.knowing - 0.15, ST[7] - 0.1, 0.25, 0.3);
  const arrowP = k(t, T.follow - 0.05, 0.6), arrowO = 1 - k(t, T.follow + 0.65, 0.5);
  // 7–8 wealth, health, the road
  const wealthP = outBack(k(t, T.wealth - 0.1, 0.4, (q) => q)), healthP = outBack(k(t, T.health - 0.1, 0.4, (q) => q));
  const aside = k(t, T.first - 0.05, 0.6, inOut), setO = 1 - k(t, W9a + 0.4, 0.5);
  const road8 = k(t, T.road8 - 0.4, 1.2, inOut);
  const road8O = 1 - k(t, W11a, 0.5) * 0.85;   // dims for the wrong way, not gone
  // 9–10 the one boulder; the five stations
  const rockP = outBack(k(t, T.one - 0.1, 0.4, (q) => q)), rockO = 1 - k(t, ST[10] + 1.0, 0.5);
  const stP = (i: number) => outBack(k(t, STATIONS[i] - 0.12, 0.45, (q) => q)) * (i === 4 ? 1 : 1 - k(t, W11a + 0.1, 0.5));
  // 11 the wrong way: the big signpost points on
  const bigS = 0.6 + 0.5 * k(t, ST[11] - 0.3, 0.6, outBack), bigSignO = 1 - k(t, ST[12] + 0.2, 0.5);   // the 'decisions' signpost grows: it points on
  const bigGlow = win(t, T.wrong - 0.15, ST[12] + 0.3, 0.25, 0.4);
  const dust = W11a < t && t < W11b + 0.3;
  // 12–14 prayer, today's lamp, the road again, the lamps
  const matP = k(t, ST[12] - 0.3, 0.5, outBack);
  const todayLamp = Math.max(k(t, T.today - 0.1, 0.45), 0) * (1 - loopIn);
  const col13 = win(t, ST[13] - 0.25, W14a + 0.3, 0.4, 0.4);
  const v2E = L[13].words.map((w) => w[1] - 0.08);
  const road13 = k(t, v2E[0], (L[13].end - v2E[0]) + 0.4, inOut);
  const lampLit = (i: number) => Math.max(win(t, T.road8 + 0.3 + i * 0.2, W11a, 0.3, 0.5) * 0.85, k(t, T.again - 0.1 + i * 0.3, 0.35));
  const heartOn = Math.max(win(t, T.ask12 - 0.1, ST[14], 0.3, 0.4), 0);

  // the question
  const qPop = (w: string) => outBack(k(t, wt(15, w) - 0.12, 0.4, (q) => q));
  const qOut = k(t, ST[17] - 0.15, 0.4, inOut);
  const qBob = (n: number) => 10 * Math.sin(t * 4 + n * 1.3) * win(t, ST[16] - 0.1, ST[17], 0.3, 0.3);
  const QP = [{w: 'seeing', label: 'SEEING'}, {w: 'staying', label: 'STAYING'}];

  // ---------------- the phrase (screen space) ----------------
  const hookSw = VW.map((_, i) => (i === 0 ? 0.08 : 0.04) * win(t, T.guid0 - 0.1, T.every, 0.15, 0.4));
  const hookOut = k(t, ST[1] - 0.35, 0.4);
  const vSw = [0.1 * win(t, vE[0] + 0.08, vE[0] + 0.7, 0.15, 0.4), 0.05 * win(t, vE[1] + 0.08, vE[1] + 0.7, 0.15, 0.4), 0.1 * win(t, vE[2] + 0.08, vE[2] + 0.9, 0.15, 0.4)];
  const vOut = k(t, ST[2] - 0.3, 0.5);
  const cbSw = 0.1 * win(t, v2E[0], v2E[0] + 0.8, 0.15, 0.5);
  const cbOut = k(t, ST[14] + 0.05, 0.45);

  const endO = k(t, ST[17] - 0.2, 0.4) * (1 - loopIn);

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(sunO)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          <rect x={-4000} y={GROUND + 2390} width={13000} height={6000} fill={m.ground} />
          {/* the road: drawn on the verse (1), seen (3), lit far (8), again from the prayer mat (13) */}
          <RoadGlow x0={X.mat + 60} x1={X.sign + 120} p={road1} o={road1O * (1 - loopIn)} />
          {seeRoad > 0 && <rect x={X.walk2} y={GROUND - 60} width={X.sign + 120 - X.walk2} height={120} fill={C.sun} opacity={0.35 * seeRoad} />}
          <RoadGlow x0={X.stop7 + 40} x1={LAMPS[2] + 200} p={road8} o={road8O * (1 - k(t, ST[12] - 0.2, 0.4)) * (t < ST[13] ? 1 : 0)} />
          <RoadGlow x0={X.mat2 + 60} x1={LAMPS[2] + 200} p={road13} o={1 - loopIn} />
          {/* lamps */}
          <LampPost x={X.lamp1} lit={lamp1} t={t} o={1 - k(t, ST[4] + 0.5, 0.5)} ink={m.ink === C.ink ? C.ink : C.ink} />
          {LAMPS.map((lx, i) => <LampPost key={i} x={lx} lit={lampLit(i)} t={t} />)}
          {t > ST[12] - 0.5 && <LampPost x={X.today} lit={todayLamp} t={t} s={0.9} o={clamp(k(t, ST[12] - 0.5, 0.4)) * (1 - loopIn)} />}
          {/* beams */}
          <Column x={X.mat} top={-300} bottom={GROUND} w0={110} w1={260} o={Math.max(beam0, col1)} t={t} id="b08c0" />
          <Column x={X.mat2} top={-300} bottom={GROUND} w0={110} w1={270} o={col13} t={t} id="b08c13" />
          {/* mats */}
          <Mat x={X.mat} o={1 - k(t, W2a + 0.6, 0.4)} />
          <Mat x={X.mat2} p={matP} o={t < ST[12] - 0.3 ? 0 : 1} />
          {/* 3–6 the signpost */}
          <Signpost x={X.sign} p={signP} glow={signGlow} spin={spin} o={signO} />
          <Wind x={X.stop3 + 150} y={GROUND - 420} o={wind3} t={t} c={m.ink} />
          {arrowP > 0 && arrowO > 0 && <g opacity={0.8 * arrowO}><CurveArrow x0={X.stop3 + 90} y0={GROUND - 40} x1={X.sign + 260} y1={GROUND - 40} bow={60} p={arrowP} c={C.acc} sw={8} /></g>}
          {/* 7 wealth and health, set aside on "first" */}
          {wealthP > 0 && <Sack x={mix(X.wl, X.wl + 60, aside)} y={GROUND + 4} s={1.35 * wealthP * (1 - 0.45 * aside)} o={setO * (1 - 0.35 * aside)} glow={0.5 * (1 - aside)} />}
          {healthP > 0 && <Dumbbell x={mix(X.hl, X.hl + 140, aside)} y={GROUND - 60 * (1 - 0.45 * aside)} s={1.35 * healthP * (1 - 0.45 * aside)} o={setO * (1 - 0.35 * aside)} />}
          {/* 9 one small boulder on the road */}
          {rockP > 0 && <Boulder x={X.rock} y={GROUND + 2} s={0.26 * rockP} o={rockO} />}
          {/* 10 the five stations, just ahead of him */}
          {stP(0) > 0 && <g transform={`translate(${stationX[0]} ${GROUND}) scale(${stP(0)}) translate(${-stationX[0]} ${-GROUND})`}><Mosque x={stationX[0]} s={0.55} glow={0.4} /></g>}
          {stP(1) > 0 && <Heart x={stationX[1]} y={GROUND - 190} r={40 * stP(1)} glow={0.8} />}
          {stP(2) > 0 && <Sack x={stationX[2]} y={GROUND + 4} s={0.8 * stP(2)} glow={0.4} />}
          {stP(3) > 0 && <g transform={`translate(${stationX[3]} ${GROUND}) scale(${stP(3)}) translate(${-stationX[3]} ${-GROUND})`}>
            <Figure x={stationX[3] - 70} pose={{...P.stand, aR: [40, 70]}} s={0.95} c={C.teal} />
            <Figure x={stationX[3] + 70} pose={{...P.stand, aR: [40, 70]}} s={0.95} c={C.teal} flip /></g>}
          {/* 10–11 the 'decisions' signpost; it grows and points on while he runs the other way */}
          {stP(4) > 0 && <Signpost x={stationX[4]} s={bigS} p={stP(4)} glow={Math.max(0.6 * win(t, T.dec, W11a + 0.2, 0.2, 0.3), bigGlow)} o={bigSignO} />}
          {dust && [0, 1, 2, 3].map((i) => {const ph = ((t - W11a) * 3 + i * 0.25) % 1; return <circle key={i} cx={Hp.x + 60 + ph * 140 + i * 20} cy={GROUND - 20 - ph * 40} r={14 + ph * 26} fill={m.ground2} opacity={0.7 * (1 - ph)} />;})}
          {/* motion trail */}
          {speed > 9 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={m.ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={m.ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          {heartOn > 0 && <circle cx={chest[0]} cy={chest[1]} r={48} fill={C.acc} opacity={0.22 * heartOn} />}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={m.ink} flip={H0.flip} heart={heartOn} />
          {/* 5 the heart that weakens */}
          {heartGlow > 0 && <Heart x={chest[0]} y={chest[1]} r={30 * (1 - 0.45 * weak)} c={lerpColor(C.acc, '#8f877d', weak)} glow={0.9 * (1 - weak)} o={heartGlow} />}
          {/* hook: the tick badge */}
          <Tick x={head[0] + 150} y={head[1] - 60} s={tickP} o={clamp(tickP * 2)} ink={m.ink} />
          {/* 4 the question-mark bubble; 6 the bulb */}
          {qBub > 0 && <g opacity={qBub}><Bubble x={head[0] + 160} y={head[1] - 170} r={64} from={[head[0] + 40, head[1] - 40]}>
            <text x={0} y={26} textAnchor="middle" fontFamily={FT.enB} fontSize={78} fill={C.acc}>?</text></Bubble></g>}
          {bulbO > 0 && <g opacity={bulbO}><Bubble x={head[0] + 170} y={head[1] - 160} r={68} from={[head[0] + 40, head[1] - 30]}>
            <Bulb x={0} y={-6} s={0.9} glow={k(t, T.knowing, 0.4)} /></Bubble></g>}
        </g>
        {/* 15–16 the two choices (screen space) */}
        {t > wt(15, 'seeing') - 0.15 && qOut < 1 && QP.map((q, n) => {const p = qPop(q.w); if (p <= 0) return null; const cx = 330 + n * 420, cy = 800 + qBob(n);
          return <g key={n} opacity={clamp(p * 2) * (1 - qOut)} transform={`translate(${cx} ${cy}) scale(${p * (1 - 0.3 * qOut)})`}>
            <defs><clipPath id={`b08q${n}`}><circle r={119} /></clipPath></defs>
            <circle r={125} fill={C.white} stroke={m.ink} strokeWidth={6} />
            <g clipPath={`url(#b08q${n})`}><g transform={`translate(0 96) scale(0.5) translate(0 ${-GROUND})`}>
              {n === 0 && <><Figure x={-90} pose={LOOK} s={1.05} c={C.ink} /><Signpost x={120} s={0.85} glow={0.6} /></>}
              {n === 1 && <><RoadGlow x0={-260} x1={260} p={1} /><Figure x={-30} pose={WIND} s={1.05} c={C.ink} /><Wind x={-160} y={GROUND - 380} o={1} t={t} c={C.ink} /></>}
            </g></g>
            <text y={168} textAnchor="middle" fontFamily={FT.enB} fontSize={26} letterSpacing={3} fill={m.ink}>{q.label}</text>
          </g>;})}
      </svg>

      <PhraseWords words={VW} enter={[-1, -1, -1]} t={t} y={760} size={96} glow={0.25} out={hookOut} o={(t < ST[2] ? 1 : 0) * (1 - loopIn)} font={FT.quran} swell={hookSw} stroke={1.2} />
      {t > ST[1] - 0.3 && t < ST[3] && <PhraseWords words={VW} enter={vE} t={t} y={720} size={100} glow={0.4 + 0.4 * k(t, vE[2], 0.6)} out={vOut} font={FT.quran} swell={vSw} stroke={1.3} />}
      {t > ST[13] - 0.3 && t < ST[15] && <PhraseWords words={VW} enter={v2E} t={t} y={740} size={108} glow={0.35 + cbSw * 4} out={cbOut} font={FT.quran} swell={[cbSw, cbSw * 0.6, cbSw * 0.8]} o={1 - loopIn} stroke={1.4} />}
      {loopIn > 0 && <PhraseWords words={VW} enter={[-1, -1, -1]} t={t} y={760} size={96} glow={0.25} o={loopIn} font={FT.quran} stroke={1.2} />}

      <SeriesLabel text="MY PRAYER · 08" o={1 - endO * 0.6} c={night > 0.5 ? '#8e98ad' : C.mute} />
      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={1 - loopIn} size={50} top={300} ink={m.cap} inkAr={m.capAr} quranParts={[VERSE]} />
      {loopIn > 0 && <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} force={0} o={loopIn} size={50} top={300} ink={C.ink} inkAr="#4a4540" quranParts={[VERSE]} />}
      {endO > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: endO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
