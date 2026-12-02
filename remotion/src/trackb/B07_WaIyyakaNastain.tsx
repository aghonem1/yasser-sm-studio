import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b07.json';
import EX from '../excerpts.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, outCubic, loadFonts,
  Figure, P, lerpPose, Pose, chestAt, headAt, figureJoints, Captions, SeriesLabel, Bubble, Cloud, Lantern, Boulder, Door, Sprout, Gift, Star,
  Blocks, Dome, MineTag, Mat, moodAt, Sky, Ground, Cam, camTransform, stroll, settle, PhraseWords, Shovel, Bulb, Hill, hillAt,
} from './kit';

// =====================================================================================
// Track B · 07 · وَإِيَّاكَ نَسۡتَعِينُ (wa iyyaka nasta'in, "and You alone we ask for help"), kit v2
// From "My Prayer" by Yasser Fares, Ch.5 "Al-Fatihah - The Conversation That Maps the Way through Life",
// section "And You alone we ask for help", printed p.37.
// Hook (hookscore 72.1 → 82.3, 3 rounds): "Wa iyyaka nasta'in: not 'do it for me.' You work, and still need Him."
// Qur'an: 1:5 words 2–3 from quran/verse.py only (EX['1:5b'], both sources agree; EX['1:5'] stays B06's words 0–1).
// VERSE windows = the hook's وَإِيَّاكَ نَسۡتَعِينُ, line 3 (the verse) and line 14 (the verse): no music there, calm motion
// (whooshes only).
//
// WORLD (one road, x): 540 the mat (hook, the promise, the weight) · 800 where he sinks under the weight · 1300 the field
//   (he digs; the seed 1430; the door 1660) · 2200 the two diseases (the pedestal of stones, the TRUST tag) · 2900 the prayer
//   mat at night · the hill 3050–4250 (top 3650, 460 high) with the lantern on top = the end of the road, seen from the start.
// MOODS: dawn (hook) → gold (the promise) → dusk (your strength alone can't keep it) → gold (the verse) → dawn (work, the
//   gifts) → gold ("all gifts from Allah", pull-back) → dawn (two diseases) → dusk (pride, giving up) → night (next prayer)
//   → dawn (callback) → gold (the climb, the lantern lights) → dawn (question, end).
//
// STORYBOARD (line → picture → what it says)
//  0  hook → dawn; he stands on the mat, hands open (asking), the phrase large above him; on "do it for me" he slumps down to
//        sit, idle; on "work" he springs up with a shovel and digs; on "need Him" he looks up, a beam of light comes down and
//        a heart lights in his chest                                   → asking for help = the hands work, the heart needs
//  1  "First, you promise to worship Him alone." → gold; the shovel goes; hand on his chest; PULL-BACK: the road ahead and
//        far away, on a hill, a lantern lights on "worship"                         → the promise = a long road to Him
//  2  "Then you ask His help: your strength alone can't keep it." → dusk; back to him; a boulder drops onto his back on
//        "help"; he walks with it, slower and slower; on "can't" he sinks to his knees  → your own strength is not enough
//  3  the verse (Arabic) → gold; a column of light; the phrase drops in word by word; he rises, still carrying the load,
//        now upright                                                 → with His help you carry it (calm, no music)
//  4  "You're told to work and take the means." → dawn; he sets the load down and walks on to a field (trail); on "work"
//        he digs; on "means" a seed drops into the hole                          → do your part
//  5  "But your mind, your ability," → on "mind" a bubble with a lit bulb over his head; on "ability" he flexes, a star
//  6  "your chance, the result:" → on "chance" a door rises from the ground and opens with light; on "result" the seed grows
//  7  "all gifts from Allah." → on "gifts" a gift box pops onto each of the four (bulb, arm, door, plant); on "Allah" a cone
//        of light comes down from the sky over the field; BIG PULL-BACK: the whole road, the lantern far on the hill
//  8  "His help guards your heart from two diseases." → camera flies down as he walks on (trail); on "guards" a dome draws
//        over him; on "heart" his heart lights; on "two diseases" two dark clouds wait outside the dome
//  9  "Pride that thinks it stands alone." → dusk; the dome fades; stones stack under him, he rises on them chin up, hand
//        on chest; the first cloud moves over his head                                 → pride
// 10  "And giving up, calling it 'trust.'" → the stones crumble, he drops and sits, the shovel on the ground; on "trust" a
//        paper tag that says TRUST drops in on a string over him and swings          → giving up, labelled trust
// 11  "Next prayer, let your heart say:" → night; the tag falls away; he walks to the prayer mat, stands folded; PUSH-IN;
//        on "heart" his heart lights
// 12  "'I'll work with what You gave me," → a bubble with the shovel and the bulb
// 13  "but I can't finish without Your help.'" → camera eases back to the hill; on "without" lights come on one by one along
//        the road up to the hilltop; on "help" he bows his head
// 14  "Wa iyyaka nasta'in." (Arabic) → dawn; hands open; the phrase drops in word by word (calm, no music)
// 15  "Movement in the limbs, need in the heart." → gold; on "Movement" he climbs the hill (planted feet, trail); on "need" his
//        heart lights; on "heart" he reaches the top, hands open, the lantern lights big; pull-back over the lit road
// 16  END QUESTION → two pictures pop as named: the stone pedestal (PRIDE) and the figure sitting by his shovel (GIVING UP);
//        he thinks
// 17  "One word below." → the two pictures bob
// 18–19 end card → series promise + follow + book line; the last half second returns to the frame-1 picture (hands open,
//        the phrase large, the hook caption) for the loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const VERSE: string = (EX as any)['1:5b'];
const VW = VERSE.split(' ');

const AR = [
  `«${VERSE}» ليست «افعلها عنّي». أنت تعمل، وتبقى محتاجًا إليه.`, 'أولًا، تَعِدُه أن تعبده وحده.', 'ثم تطلب عونه: قوتك وحدها لا تفي بالعهد.',
  VERSE, 'أُمِرتَ أن تعمل وتأخذ بالأسباب.', 'لكنّ عقلك، وقدرتك،', 'وفرصتك، والنتيجة:', 'كلها هِباتٌ من الله.',
  'عونُه يحمي قلبك من داءين.', 'كِبرٌ يظنّ أنه يقف وحده.', 'والاستسلام، ثم تسميتُه «توكّلًا».', 'في صلاتك القادمة، ليقل قلبك:',
  '«سأعمل بما أعطيتني،', 'لكني لا أُتمّ الطريق إلا بعونك».', `«${VERSE}».`, 'حركةٌ في الجوارح، وافتقارٌ في القلب.',
  'أيّهما يتسلّل إليك: الكِبر، أم الاستسلام؟', 'كلمة واحدة في التعليقات.', 'كلَّ يوم، عبارةٌ من صلاتك.', 'تابعنا للعبارة القادمة.',
];
const KEY_EN = [['waiyyaka', 'nasta', 'work', 'need'], ['promise', 'alone'], ['help', 'strength'], ['and', 'we'], ['work', 'means'],
  ['mind', 'ability'], ['chance', 'result'], ['gifts', 'allah'], ['guards', 'heart', 'diseases'], ['pride', 'alone'], ['giving', 'up', 'trust'],
  ['heart'], ['work', 'gave'], ['without', 'help'], ['waiyyaka', 'nasta'], ['movement', 'need'], ['pride', 'giving', 'up'], ['word'], ['every', 'day'], ['follow']];
const KEY_AR = [['«افعلها عنّي»', 'محتاجًا إليه'], ['تَعِدُه', 'وحده'], ['عونه', 'قوتك وحدها'], [], ['تعمل', 'بالأسباب'], ['عقلك', 'وقدرتك'],
  ['وفرصتك', 'والنتيجة'], ['هِباتٌ', 'الله'], ['يحمي', 'قلبك', 'داءين'], ['كِبرٌ', 'وحده'], ['والاستسلام', '«توكّلًا»'], ['قلبك'],
  ['سأعمل', 'أعطيتني'], ['إلا بعونك'], [], ['حركةٌ', 'وافتقارٌ'], ['الكِبر', 'الاستسلام'], ['كلمة'], ['كلَّ يوم'], ['تابعنا']];

const HS = 1.35;
const X = {mat: 540, sink: 800, field: 1300, seed: 1430, door: 1660, dis: 2200, mat2: 2900, top: 3650};
const HILL = {cx: 3650, half: 600, h: 460};
const hillY = hillAt(HILL.cx, HILL.half, HILL.h);
const TOPY = GROUND - HILL.h;

// poses
const SLUMP: Pose = {...P.sit, head: 26, lean: 2, aL: [-40, -20], aR: [-30, -14]};
const DIG: Pose = {lean: 34, head: 16, aL: [40, 70], aR: [52, 80], lL: [-14, -6], lR: [18, 8], seat: 0};
const UPS: Pose = {lean: 2, head: -26, aL: [-12, -6], aR: [40, 62], lL: [-6, -3], lR: [6, 3], seat: 0};   // looks up, hand on the shovel
const PROMISE: Pose = {...P.proud, lean: 0, head: -16};
const KNEELC: Pose = {...P.kneel, lean: 30, aL: P.carry.aL, aR: P.carry.aR};
const CARRYUP: Pose = {...P.carry, lean: 14, head: -8};
const LOOKR: Pose = {...P.stand, head: -6, aR: [62, 82]};
const OPEN: Pose = {...P.dua, head: -22};
const PROUD: Pose = {...P.proud, head: -26, lean: -10};
const BOW: Pose = {...P.folded, head: 24, lean: 4};
const CLIMB: Pose = {...P.stand, lean: 10};
const BLOCKH = 174;   // three stones

const T = {doIt: wt(0, 'do'), work0: wt(0, 'work'), need0: wt(0, 'need'), promise: wt(1, 'promise'), wor1: wt(1, 'worship'),
  help2: wt(2, 'help'), cant2: wt(2, 'can'), work4: wt(4, 'work'), means: wt(4, 'means'), mind: wt(5, 'mind'), ability: wt(5, 'ability'),
  chance: wt(6, 'chance'), result: wt(6, 'result'), gifts: wt(7, 'gifts'), allah7: wt(7, 'allah'), guards: wt(8, 'guards'), heart8: wt(8, 'heart'),
  two: wt(8, 'two'), pride: wt(9, 'pride'), alone9: wt(9, 'alone'), giving: wt(10, 'giving'), trust: wt(10, 'trust'), heart11: wt(11, 'heart'),
  work12: wt(12, 'work'), gave: wt(12, 'gave'), without: wt(13, 'without'), help13: wt(13, 'help'), mov: wt(15, 'movement'), need15: wt(15, 'need'),
  heart15: wt(15, 'heart')};
const W2a = T.help2 + 0.15, W2b = T.cant2 - 0.05;
const W4a = ST[4] - 0.1, W4b = ST[4] + 0.75;
const W8a = ST[8] - 0.05, W8b = ST[8] + 0.95;
const W11a = ST[11] - 0.05, W11b = ST[11] + 0.8;
const W15a = ST[15] - 0.05, W15b = T.need15 + 0.15;

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.mat, y = GROUND, pose: Pose = P.dua;
  if (t < T.doIt - 0.1) {   // hook: hands open
    pose = P.dua;
  } else if (t < T.work0 - 0.12) {   // "do it for me": he slumps down
    pose = settle(P.dua, SLUMP, t, T.doIt - 0.1, 0.45);
  } else if (t < T.need0 - 0.1) {   // "you work": up, digging
    const p = settle(SLUMP, DIG, t, T.work0 - 0.12, 0.35); const d = Math.sin((t - T.work0) * 9) * win(t, T.work0 + 0.2, T.need0 - 0.1, 0.15, 0.15);
    pose = {...p, lean: p.lean + 7 * d, aR: [p.aR[0] + 8 * d, p.aR[1] + 6 * d]};
  } else if (t < ST[1] - 0.1) {   // "still need Him": looks up
    pose = settle(DIG, UPS, t, T.need0 - 0.1, 0.45);
  } else if (t < T.help2 - 0.1) {   // the promise
    pose = settle(UPS, PROMISE, t, ST[1] - 0.1, 0.5);
  } else if (t < W2b) {   // the boulder; he walks under it
    const w = stroll(t, W2a, W2b, X.mat, X.sink, P.carry, HS); x = w.x;
    pose = t < W2a ? settle(PROMISE, P.carry, t, T.help2 - 0.1, 0.35) : {...w.pose, aL: P.carry.aL, aR: P.carry.aR};
  } else if (t < ST[3] + 0.2) {   // he sinks to his knees
    x = X.sink; pose = settle(P.carry, KNEELC, t, W2b, 0.5);
  } else if (t < W4a) {   // the verse: up again, still carrying
    x = X.sink; pose = settle(KNEELC, CARRYUP, t, ST[3] + 0.2, 0.7);
  } else if (t < ST[5] - 0.1) {   // to the field; digs on "work"
    const w = stroll(t, W4a, W4b, X.sink, X.field, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W4a + 0.25) pose = lerpPose(CARRYUP, pose, k(t, W4a, 0.25));
    if (t > T.work4 - 0.15) {const p = settle(P.stand, DIG, t, T.work4 - 0.15, 0.35); const d = Math.sin((t - T.work4) * 9) * win(t, T.work4 + 0.15, ST[5] - 0.2, 0.15, 0.15);
      pose = {...p, lean: p.lean + 7 * d, aR: [p.aR[0] + 8 * d, p.aR[1] + 6 * d]};}
  } else if (t < ST[6] - 0.1) {   // mind; ability
    x = X.field; pose = settle(DIG, P.think, t, ST[5] - 0.1, 0.45);
    if (t > T.ability - 0.15) pose = settle(P.think, P.flex, t, T.ability - 0.15, 0.4);
  } else if (t < T.allah7 - 0.15) {   // chance; result; gifts
    x = X.field; pose = settle(P.flex, LOOKR, t, ST[6] - 0.1, 0.45);
  } else if (t < W8a) {   // "from Allah": hands open, face up
    x = X.field; pose = settle(LOOKR, OPEN, t, T.allah7 - 0.15, 0.5);
  } else if (t < ST[9] - 0.05) {   // to the two diseases; the dome
    const w = stroll(t, W8a, W8b, X.field, X.dis, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W8a + 0.25) pose = lerpPose(OPEN, pose, k(t, W8a, 0.25));
    if (t > W8b) pose = settle(P.stand, {...P.stand, head: -6}, t, W8b, 0.4);
  } else if (t < T.giving - 0.1) {   // pride: up on the stones
    x = X.dis; y = GROUND - BLOCKH * k(t, T.pride - 0.2, 0.6, outBack);
    pose = settle(P.stand, PROUD, t, ST[9] - 0.05, 0.5);
  } else if (t < W11a - 0.25) {   // giving up: the stones crumble, he sits
    x = X.dis; const f = k(t, T.giving - 0.1, 0.4, (q) => clamp(q) * clamp(q)); y = GROUND - BLOCKH * (1 - f);
    pose = settle(PROUD, SLUMP, t, T.giving - 0.1, 0.5);
  } else if (t < ST[12] - 0.1) {   // next prayer: up, to the mat, folded
    const w = stroll(t, W11a, W11b, X.dis, X.mat2, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W11a) pose = lerpPose(SLUMP, P.stand, k(t, W11a - 0.25, 0.25));
    if (t > W11b) pose = settle(P.stand, P.folded, t, W11b, 0.5);
  } else if (t < ST[14] - 0.15) {   // "I'll work…"; bows on "help"
    x = X.mat2; pose = t > T.help13 - 0.1 ? settle(P.folded, BOW, t, T.help13 - 0.1, 0.55) : P.folded;
  } else if (t < W15a) {   // callback: hands open
    x = X.mat2; pose = settle(BOW, P.dua, t, ST[14] - 0.15, 0.55);
  } else if (t < ST[16] - 0.1) {   // the climb; hands open at the top
    const w = stroll(t, W15a, W15b, X.mat2, X.top, CLIMB, HS); x = w.x; pose = w.pose; y = hillY(x);
    if (t < W15a + 0.25) pose = lerpPose(P.dua, pose, k(t, W15a, 0.25));
    if (t > W15b) pose = settle(CLIMB, OPEN, t, W15b, 0.5);
  } else if (t < ST[18] + 0.4) {   // the question
    x = X.top; y = TOPY; pose = settle(OPEN, P.think, t, ST[16] - 0.1, 0.5);
  } else {
    x = X.top; y = TOPY; pose = settle(P.think, P.dua, t, ST[18] + 0.4, 0.6);
  }
  pose = {...pose, lean: pose.lean + 0.9 * Math.sin(t * 1.7)};   // breathing
  return {x, y, pose, s: HS, flip: false};
};
const hero = (t: number): Hero => {
  const h = heroRaw(t), lag = heroRaw(t - 0.08);
  return {...h, pose: {...h.pose, head: mix(h.pose.head, lag.pose.head, 0.5)}};
};
const handAt = (h: Hero, side: 'AL' | 'AR') => {const j = figureJoints(h.pose); return [h.x + j[side].hand[0] * h.s, h.y + (j.hipY + j[side].hand[1]) * h.s];};

// ---------------- camera ----------------
const lg = Math.log;
const zl = (a: number, b: number, p: number) => Math.exp(mix(lg(a), lg(b), p));
type C3 = {x: number; y: number; z: number};
const go = (a: C3, b: C3, p: number): Cam => ({x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), z: zl(a.z, b.z, p)});
const at = (x: number, gy: number, z: number, sy = 1440): C3 => ({x, y: gy - (sy - 960) / z, z});   // world ground gy shown at screen y sy
const HOOKV = at(X.mat + 30, GROUND, 1), WIDE0 = at(2250, GROUND, 0.25, 1270), SINKV = at(700, GROUND, 1), VERSEV = at(X.sink + 30, GROUND, 1.0, 1540);
const FIELDV = at(1450, GROUND, 0.92), WIDE = at(2250, GROUND, 0.245, 1260), DISV = at(X.dis, GROUND, 0.95), PRIDEV = at(X.dis, GROUND, 0.95, 1500);
const MAT2V = at(X.mat2 + 40, GROUND, 0.9), PRAYIN = at(X.mat2, GROUND, 1.35, 1560), HILLV = at(3300, GROUND, 0.62, 1380);
const HILLW = at(3250, GROUND, 0.42, 1330), QV = at(X.top, TOPY, 0.85, 1430);
const camAtT = (t: number): Cam => {
  if (t < ST[1]) return {...HOOKV, z: 1 + 0.03 * k(t, 0, ST[1], (q) => q)};
  if (t < T.help2 - 0.3) return go({...HOOKV, z: 1.03}, WIDE0, k(t, T.promise - 0.2, 1.1, inOut));       // PULL-BACK: the road and the far lantern
  if (t < ST[3] - 0.2) return go(WIDE0, SINKV, k(t, T.help2 - 0.3, 0.9, inOut));
  if (t < W4a) return go(SINKV, VERSEV, k(t, ST[3] - 0.2, 1.4, inOut));                                     // small push-in on the verse
  if (t < T.allah7 - 0.15) return go(VERSEV, FIELDV, k(t, W4a, 0.9, inOut));
  if (t < W8a + 0.15) return go(FIELDV, WIDE, k(t, T.allah7 - 0.15, 0.8, inOut));                          // BIG PULL-BACK: all gifts from Allah
  if (t < ST[9]) return go(WIDE, DISV, k(t, W8a + 0.15, 1.0, inOut));                                       // fly down
  if (t < T.giving) return go(DISV, PRIDEV, k(t, T.pride - 0.2, 0.6, inOut));
  if (t < W11a) return go(PRIDEV, DISV, k(t, T.giving - 0.1, 0.5, inOut));
  if (t < W11b + 0.1) return go(DISV, MAT2V, k(t, W11a, 0.85, inOut));
  if (t < T.without - 0.25) return go(MAT2V, PRAYIN, k(t, W11b + 0.1, T.without - 0.25 - (W11b + 0.1), inOut));   // PUSH-IN
  if (t < W15a) return go(PRAYIN, HILLV, k(t, T.without - 0.25, 0.9, inOut));
  if (t < T.heart15) {const h = heroRaw(t); const f = at(h.x + 80, h.y, 0.8, 1420); return go(HILLV, f, k(t, W15a, 0.5, inOut));}   // follow the climb
  if (t < ST[16] - 0.2) {const f = at(X.top + 80, TOPY, 0.8, 1420); return go(f, HILLW, k(t, T.heart15, 0.8, inOut));}   // pull-back over the lit road
  return go(HILLW, QV, k(t, ST[16] - 0.2, 0.8, inOut));
};

// light column helper (world)
const Column: React.FC<{x: number; top: number; bottom: number; w0: number; w1: number; o: number; t: number; id: string}> = ({x, top, bottom, w0, w1, o, t, id}) => o <= 0.001 ? null : (
  <g opacity={o}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4dc" stopOpacity={0} /><stop offset="0.3" stopColor="#fff4dc" stopOpacity={0.55} /><stop offset="1" stopColor="#fff1d2" stopOpacity={0.45} /></linearGradient></defs>
    <path d={`M${x - w0} ${top} L${x + w0} ${top} L${x + w1} ${bottom} L${x - w1} ${bottom} Z`} fill={`url(#${id})`} />
    {Array.from({length: 6}).map((_, n) => {const ph = (t * 0.45 + n / 6) % 1; return <circle key={n} cx={x - w1 * 0.6 + n * w1 * 0.24 + 10 * Math.sin(t + n)} cy={mix(top + 300, bottom - 120, ph)} r={7} fill={C.white} opacity={Math.sin(Math.PI * ph) * 0.8} />;})}
  </g>
);

const DOTS = Array.from({length: 12}).map((_, i) => {const x = 2990 + i * 60; return {x, y: hillY(x) - 16};});

export const B07: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second becomes frame 1 (seamless loop)
  const m = moodAt(t, [[0, 'dawn'], [ST[1] - 0.1, 'gold'], [T.help2 - 0.15, 'dusk'], [ST[3] - 0.1, 'gold'], [W4a, 'dawn'], [T.allah7 - 0.15, 'gold'],
    [W8a + 0.3, 'dawn'], [ST[9] - 0.1, 'dusk'], [W11a, 'night'], [ST[14] - 0.2, 'dawn'], [W15a + 0.4, 'gold'], [ST[16] - 0.2, 'dawn']]);
  const night = win(t, W11a - 0.3, ST[14], 0.6, 0.6);
  let cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  if (loopIn > 0) {const f = at(hx, H0.y, 1); cam = {x: mix(cam.x, f.x, loopIn), y: mix(cam.y, f.y, loopIn), z: mix(cam.z, 1, loopIn)};}
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y);
  const head = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const chest = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);

  // sun: low behind the hill at the start; travels with the camera in the day; rises behind the hill for the climb
  const sunO = 1 - night;
  const sunPos = t > ST[14] - 0.3 ? [X.top + 260, mix(GROUND - 80, TOPY - 360, k(t, W15a, 2.2, inOut))] : [cam.x + 330 / cam.z, cam.y + 140 / cam.z];

  // hook: beam on "need Him", heart
  const beam0 = win(t, T.need0 - 0.15, ST[1] + 0.3, 0.35, 0.45);
  const heart0 = win(t, T.need0, ST[1] + 0.4, 0.3, 0.4);
  // the shovel in his hands
  const shovelO = win(t, T.work0 - 0.15, ST[1] + 0.1, 0.12, 0.3) + win(t, T.work4 - 0.2, ST[5] - 0.05, 0.12, 0.25);
  // 1 the lantern on the hill
  const lanternLit = Math.max(win(t, T.wor1 - 0.1, ST[3] - 0.3, 0.4, 0.6) * 0.8, k(t, T.heart15 - 0.1, 0.4));
  // 2 the boulder
  const bIn = k(t, T.help2 - 0.35, 0.3, (q) => clamp(q) * clamp(q)), bOut = k(t, W4a - 0.05, 0.3);
  // 3 the verse column
  const col3 = win(t, ST[3] - 0.25, W4a + 0.2, 0.4, 0.4);
  // 4–7 the field
  const seed = k(t, T.means - 0.1, 0.35, (q) => clamp(q) * clamp(q));
  const sproutP = t < T.means + 0.2 ? 0 : 0.28 * k(t, T.means + 0.2, 0.3) + 0.72 * k(t, T.result - 0.1, 0.9, outCubic);
  const bulbO = win(t, T.mind - 0.15, W8a + 0.1, 0.25, 0.3);
  const starP = outBack(k(t, T.ability - 0.05, 0.4, (q) => q)) * (1 - k(t, W8a - 0.1, 0.3));
  const doorUp = outBack(k(t, T.chance - 0.2, 0.45, (q) => q)), doorOpen = k(t, T.chance + 0.25, 0.6, inOut), doorO = 1 - k(t, W8a + 0.3, 0.4);
  const giftP = (i: number) => outBack(k(t, T.gifts - 0.1 + i * 0.1, 0.4, (q) => q)) * (1 - k(t, W8a + 0.6, 0.4));
  const cone = win(t, T.allah7 - 0.2, ST[8] + 0.4, 0.4, 0.5);
  // 8–10 the dome, the clouds, the stones, the tag
  const domeP = k(t, T.guards - 0.15, 0.7, inOut), domeO = 1 - k(t, ST[9] - 0.05, 0.4);
  const heart8 = win(t, T.heart8 - 0.1, ST[9], 0.3, 0.3);
  const cloudIn = outBack(k(t, T.two - 0.1, 0.5, (q) => q)), cloudOut = k(t, W11a - 0.2, 0.5);
  const c1 = k(t, T.pride, 0.7, inOut), c2 = k(t, T.giving, 0.7, inOut);
  const stones = 3 * k(t, T.pride - 0.2, 0.6, (q) => clamp(q)), crumble = k(t, T.giving - 0.1, 0.8, inOut);
  const tagP = k(t, T.trust - 0.2, 0.4, (q) => clamp(q)), tagFall = k(t, ST[11] - 0.1, 0.8, (q) => clamp(q));
  const groundShovel = win(t, T.giving + 0.1, W11a + 0.3, 0.3, 0.3);
  // 11–13 prayer at night
  const matP = k(t, W11b - 0.3, 0.5, outBack);
  const heart11 = Math.max(win(t, T.heart11 - 0.1, ST[14] - 0.1, 0.3, 0.4), win(t, T.need15 - 0.1, ST[16], 0.3, 0.4));
  const bub12 = win(t, T.work12 - 0.15, ST[13] + 0.6, 0.25, 0.35);
  const dot = (i: number) => k(t, T.without - 0.1 + i * 0.07, 0.25);

  // the question
  const qPop = (w: string) => outBack(k(t, wt(16, w) - 0.12, 0.4, (q) => q));
  const qOut = k(t, ST[18] - 0.15, 0.4, inOut);
  const qBob = (n: number) => 10 * Math.sin(t * 4 + n * 1.3) * win(t, ST[17] - 0.1, ST[18], 0.3, 0.3);
  const QP = [{w: 'pride', label: 'PRIDE'}, {w: 'giving', label: 'GIVING UP'}];

  // ---------------- the phrase (screen space) ----------------
  const hookSw = VW.map((_, i) => (i === 1 ? 0.1 : 0.06) * win(t, 0, wt(0, 'not'), 0.12, 0.4));
  const hookOut = k(t, ST[1] - 0.3, 0.55);
  const vE = L[3].words.map((w) => w[1] - 0.08);
  const vSw = [0.08 * win(t, vE[0] + 0.08, vE[0] + 0.7, 0.15, 0.4), 0.12 * win(t, vE[1] + 0.08, vE[1] + 0.8, 0.15, 0.4)];
  const vOut = k(t, ST[4] - 0.3, 0.5);
  const cbE = L[14].words.map((w) => w[1] - 0.08);
  const cbSw = 0.12 * win(t, cbE[1], cbE[1] + 0.8, 0.15, 0.5);
  const cbOut = k(t, ST[15] + 0.05, 0.45);

  const endO = k(t, ST[18] - 0.2, 0.4) * (1 - loopIn);
  const boulderPos = [head[0] - 40, head[1] + 12];

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(sunO)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          {/* 7 the cone of light over the field (from the sky) */}
          {cone > 0 && <g opacity={cone}>
            <defs><linearGradient id="b07cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4dc" stopOpacity={0.9} /><stop offset="1" stopColor="#fff1d2" stopOpacity={0.15} /></linearGradient></defs>
            <path d={`M${1440 - 260} -1600 L${1440 + 260} -1600 L${1440 + 560} ${GROUND} L${1440 - 560} ${GROUND} Z`} fill="url(#b07cone)" opacity={0.75} />
          </g>}
          <Ground m={m} />
          <rect x={-4000} y={GROUND + 2390} width={13000} height={6000} fill={m.ground} />
          <Hill cx={HILL.cx} half={HILL.half} h={HILL.h} m={m} />
          {/* the lantern on the hilltop (the end of the road) */}
          <g>
            {lanternLit > 0 && <circle cx={X.top + 210} cy={TOPY - 160} r={560} fill={C.sun} opacity={0.45 * lanternLit} />}
            <rect x={X.top + 204} y={TOPY - 300} width={12} height={300} fill={m.ink} opacity={0.85} />
            <Lantern x={X.top + 210} y={TOPY - 300} s={1.3} t={t} glow={lanternLit} o={0.55 + 0.45 * lanternLit} />
          </g>
          {/* 13 lights along the road up the hill */}
          {DOTS.map((d, i) => {const p = dot(i); return p > 0 && <g key={i} opacity={p * (1 - loopIn)}><circle cx={d.x} cy={d.y} r={34} fill={C.sun} opacity={0.5} /><circle cx={d.x} cy={d.y} r={10} fill="#fff4dc" /></g>;})}
          {/* hook beam and the verse column */}
          <Column x={X.mat} top={-200} bottom={GROUND} w0={110} w1={260} o={beam0} t={t} id="b07c0" />
          <Column x={X.sink} top={-200} bottom={GROUND} w0={120} w1={300} o={col3} t={t} id="b07c3" />
          {/* mats */}
          <Mat x={X.mat} o={1 - k(t, W4a + 0.5, 0.4) + loopIn * 0} />
          <Mat x={X.mat2} p={matP} o={t < W11b - 0.3 ? 0 : 1} />
          {/* 6 the door; 4–6 the seed and the plant */}
          {doorUp > 0 && doorO > 0 && <g transform={`translate(${X.door} ${GROUND}) scale(${0.85 * doorUp}) translate(${-X.door} ${-GROUND})`}><Door x={X.door} open={doorOpen} o={doorO} ink={C.ink} /></g>}
          {seed > 0 && seed < 1 && <circle cx={X.seed} cy={mix(GROUND - 260, GROUND - 8, seed)} r={11} fill="#8a6a4a" stroke={C.ink} strokeWidth={4} />}
          {t > T.means - 0.1 && t < ST[9] + 0.4 && <ellipse cx={X.seed} cy={GROUND + 2} rx={44} ry={12} fill="#8a6a4a" opacity={0.7 * (1 - k(t, ST[9], 0.4))} />}
          <g opacity={1 - k(t, ST[9], 0.4)}><Sprout x={X.seed} p={sproutP} h={190} /></g>
          {/* 9–10 the stones */}
          {stones > 0 && <Blocks x={X.dis} n={stones} crumble={crumble} o={1 - k(t, W11a, 0.3)} />}
          {groundShovel > 0 && <Shovel x={X.dis - 190} y={GROUND - 22} rot={-90} o={groundShovel} />}
          {/* 8 the dome */}
          <Dome x={X.dis} r={300} p={domeP} o={domeO} />
          {/* motion trail */}
          {speed > 9 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={m.ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={m.ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          {(heart0 + heart8 + heart11) > 0 && <circle cx={chest[0]} cy={chest[1]} r={48} fill={C.acc} opacity={0.22 * clamp(heart0 + heart8 + heart11)} />}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={m.ink} flip={H0.flip} heart={clamp(heart0 + heart8 + heart11)} />
          {/* the shovel in his hand */}
          {shovelO > 0 && (() => {const [sx, sy] = handAt(H0, 'AR'); const digging = t < ST[1] ? (t < T.need0 - 0.1 ? 1 : 1 - k(t, T.need0 - 0.1, 0.4)) : 1;
            const rot = mix(-6, -26 + 6 * Math.sin((t - T.work0) * 9), digging);
            return <Shovel x={sx} y={sy} rot={rot} s={1.05} o={clamp(shovelO)} ink={m.ink === C.ink ? C.ink : C.ink} />;})()}
          {/* 2–3 the boulder on his back */}
          {bIn > 0 && bOut < 1 && <g opacity={1 - bOut}>
            <Boulder x={boulderPos[0]} y={mix(boulderPos[1] - 700, boulderPos[1], outCubic(bIn))} s={0.36} />
            {col3 > 0 && <circle cx={boulderPos[0]} cy={boulderPos[1] - 50} r={110} fill={C.sun} opacity={0.35 * col3} />}
          </g>}
          {/* 5 the bulb; the star at his arm */}
          {bulbO > 0 && <g opacity={bulbO}><Bubble x={head[0] + 170} y={head[1] - 190} r={70} from={[head[0] + 40, head[1] - 40]}>
            <Bulb x={0} y={-6} s={0.95} glow={k(t, T.mind, 0.4)} /></Bubble></g>}
          {starP > 0 && (() => {const [ax, ay] = handAt(H0, 'AR'); return <Star x={ax + 20} y={ay - 30} r={30 * starP} o={clamp(starP * 2)} />;})()}
          {/* 7 the four gifts */}
          {[[head[0] + 260, head[1] - 270], (() => {const [ax, ay] = handAt(H0, 'AR'); return [ax + 70, ay - 60];})(), [X.door + 150, GROUND - 470], [X.seed + 70, GROUND - 230]].map(([gx, gy], i) => {
            const p = giftP(i); return p > 0 && <Gift key={i} x={gx} y={gy} s={0.42 * p} glow={0.6} o={clamp(p * 2)} />;})}
          {/* 8–10 the two clouds */}
          {cloudIn > 0 && cloudOut < 1 && <>
            <Cloud x={mix(X.dis - 380, X.dis - 10, c1)} y={mix(GROUND - 540, GROUND - BLOCKH - 700, c1) + c2 * 220} s={0.3 * cloudIn * (1 - 0.3 * c2)} t={t} o={(1 - cloudOut) * (1 - 0.6 * c2)} />
            <Cloud x={mix(X.dis + 380, X.dis + 20, c2)} y={mix(GROUND - 540, GROUND - 600, c2)} s={0.3 * cloudIn} t={t} o={1 - cloudOut} />
          </>}
          {/* 10 the TRUST tag */}
          {tagP > 0 && <g opacity={1 - k(t, ST[11] + 0.3, 0.4)}>
            {tagFall < 0.05 && <line x1={X.dis + 120} y1={GROUND - 900} x2={X.dis + 120} y2={GROUND - 900 + 360 * tagP} stroke={m.ink} strokeWidth={4} />}
            <MineTag x={X.dis + 120} y={GROUND - 900 + 360 * tagP} s={1.5} p={tagP} fall={tagFall} t={t} text="TRUST" />
          </g>}
          {/* 12 the bubble: work with what You gave me */}
          {bub12 > 0 && <g opacity={bub12}><Bubble x={head[0] + 190} y={head[1] - 170} r={84} from={[head[0] + 40, head[1] - 40]}>
            <Shovel x={-30} y={-62} rot={18} s={0.5} /><Bulb x={30} y={-6} s={0.55} glow={0.5} />
            {k(t, T.gave - 0.1, 0.3) > 0 && <Gift x={22} y={58} s={0.28 * outBack(k(t, T.gave - 0.1, 0.4, (q) => q))} />}</Bubble></g>}
        </g>
        {/* 16–17 the two choices (screen space) */}
        {t > wt(16, 'pride') - 0.15 && qOut < 1 && QP.map((q, n) => {const p = qPop(q.w); if (p <= 0) return null; const cx = 330 + n * 420, cy = 800 + qBob(n);
          return <g key={n} opacity={clamp(p * 2) * (1 - qOut)} transform={`translate(${cx} ${cy}) scale(${p * (1 - 0.3 * qOut)})`}>
            <circle r={125} fill={C.white} stroke={m.ink} strokeWidth={6} />
            <g transform={`translate(0 92) scale(0.48) translate(0 ${-GROUND})`}>
              {n === 0 && <><Blocks x={0} n={3} s={0.8} /><Figure x={0} y={GROUND - BLOCKH * 0.8} pose={PROUD} s={0.7} c={C.ink} /></>}
              {n === 1 && <><Figure x={-70} pose={SLUMP} s={1.05} c={C.ink} /><Shovel x={-20} y={GROUND - 22} rot={-90} s={0.85} /></>}
            </g>
            <text y={168} textAnchor="middle" fontFamily={FT.enB} fontSize={26} letterSpacing={3} fill={m.ink}>{q.label}</text>
          </g>;})}
      </svg>

      <PhraseWords words={VW} enter={[-1, -1]} t={t} y={760} size={104} glow={0.25} out={hookOut} o={(t < ST[2] ? 1 : 0) * (1 - loopIn)} font={FT.quran} swell={hookSw} stroke={1.2} />
      {t > ST[3] - 0.3 && t < ST[5] && <PhraseWords words={VW} enter={vE} t={t} y={700} size={104} glow={0.4 + 0.4 * k(t, vE[1], 0.6)} out={vOut} font={FT.quran} swell={vSw} stroke={1.3} />}
      {t > ST[14] - 0.3 && t < ST[16] && <PhraseWords words={VW} enter={cbE} t={t} y={760} size={116} glow={0.35 + cbSw * 4} out={cbOut} font={FT.quran} swell={[cbSw * 0.8, cbSw]} o={1 - loopIn} stroke={1.4} />}
      {loopIn > 0 && <PhraseWords words={VW} enter={[-1, -1]} t={t} y={760} size={104} glow={0.25} o={loopIn} font={FT.quran} stroke={1.2} />}

      <SeriesLabel text="MY PRAYER · 07" o={1 - endO * 0.6} c={night > 0.5 ? '#8e98ad' : C.mute} />
      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={1 - loopIn} size={50} top={300} ink={m.cap} inkAr={m.capAr} quranParts={[VERSE]} />
      {loopIn > 0 && <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} force={0} o={loopIn} size={50} top={300} ink={C.ink} inkAr="#4a4540" quranParts={[VERSE]} />}
      {endO > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: endO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
