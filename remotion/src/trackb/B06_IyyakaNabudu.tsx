import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b06.json';
import EX from '../excerpts.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, outCubic, loadFonts,
  Figure, P, lerpPose, Pose, chestAt, headAt, figureJoints, Captions, SeriesLabel, Briefcase, Bubble, Glyph, Cloud, Heart, Lantern,
  moodAt, Sky, Ground, camTransform, Cam, stroll, settle, PhraseWords, Mat, Rise, Scale, Sack, House, Mosque, Desk,
} from './kit';

// =====================================================================================
// Track B · 06 · إِيَّاكَ نَعۡبُدُ (Iyyaka na'budu, "You alone we worship"), kit v2
// From "My Prayer" by Yasser Fares, Ch.5 "Al-Fatihah - The Conversation That Maps the Way through Life",
// section "You alone we worship", printed p.36.
// Hook (hookscore 80.0 → 84.2, 3 rounds): "Iyyaka na'budu isn't only the mosque. Your truth at work is worship too."
// Qur'an: 1:5 words 0–1 from quran/verse.py only (EX['1:5'], both sources agree).
// VERSE windows = the hook's إِيَّاكَ نَعۡبُدُ, line 3 (the verse) and line 12 (the verse): no music there, calm motion
// (whooshes only).
//
// WORLD (one road, x): 300 the briefcase that drops in (hook) · 540 the mat · 830 the mosque · 1400 truth at work (desk 1600,
//   a teal colleague 1800) · 2100 anger (a teal man 2330, the storm cloud, the balance) · 2800 kindness and mercy (parents
//   2975/3100 and the house 3110, a child 2895) · 3500 the unlawful (a sack on a crate 3700) · 4150 "we" (four teal people
//   rise beside him) · 4850 the prayer mat at night, the second mosque 5140 · a lantern over every station (lit when the
//   line says "worship") · the big dome over the whole road (in the mosque, and outside it).
// MOODS: dawn (hook) → gold (the surah turns; you speak to Him; You alone; the verse) → dawn (worship in the day) → dusk
//   (anger) → dawn (justice, kindness, mercy, refusing) → gold ("we"; the road to Allah) → night (next prayer) → dawn
//   (callback) → gold (in the mosque and outside it, big pull-back) → dawn (question, end).
//
// STORYBOARD (line → picture → what it says)
//  0  hook → dawn; he stands folded on his mat in front of a mosque, the phrase large above him; on "mosque" the mosque
//        glows; on "work" a briefcase drops in beside him with a bounce; on "worship too" an arc of light draws over BOTH
//        the mosque and the briefcase                                → worship covers your work as well
//  1  "Here the surah turns: now you speak to Him." → a speech bubble beside him (talking about); on "turns" it swings up
//        above him, he lifts his face, the sun rises, gold                      → from speaking about Him to speaking to Him
//  2  "The word order means: You alone." → the phrase drops in word by word; on "You" إِيَّاكَ swells and glows; a column
//        of light comes down on him; small push-in                                  → the word order: Him alone
//  3  the verse (Arabic) → the phrase holds and glows word by word (calm, gold)
//  4  "Worship isn't only movements in a mosque." → he does the movements (takbir on "Worship", bowing on "movements"),
//        stands; BIG PULL-BACK on the whole road: the mosque is one small place; the stations of his day wait ahead with
//        unlit lanterns; he walks out (trail)
//  5  "Truth at work is worship." → camera flies down to the desk; a bubble with a tick from him to his colleague; on
//        "worship" a spark rises from him and the station's lantern lights
//  6  "Justice when you're angry is worship." → he walks on (trail); dusk; a storm cloud grows over his head, he clenches
//        a fist at a teal man; on "is" a balance drops in between them level, the cloud shrinks away, he calms; dawn;
//        on "worship" the lantern lights
//  7  "Kindness to parents. Mercy in the family." → he walks on to a house; he offers a heart that floats to his two
//        elderly parents; on "Mercy" a child pops up and gets a heart too; on "family" the lantern lights
//  8  "Refusing the unlawful you could take." → he walks on to a sack on a crate, nobody around; on "unlawful" he leans and
//        reaches; on "could" he turns away, palm back at it, the sack goes dull; on "take" the lantern lights
//  9  "And it says 'we', not 'I'." → gold; he walks on; on "we" four teal people rise up beside him, hand to hand
// 10  "The road to Allah keeps your bond with people." → they walk together toward a second mosque, which glows on
//        "Allah"; on "bond" the joined hands glow
// 11  "Next prayer, mean it: my life bears witness I am Your servant." → night; the others step back; a mat unrolls, he
//        stands folded; PUSH-IN; on "life" a balance and on "witness" a briefcase rise beside him (his day as witnesses);
//        on "servant" a heart lights in his chest, he bows his head
// 12  "Iyyaka na'budu." (Arabic) → dawn; camera eases back; the phrase drops in word by word (calm, no music)
// 13  "In the mosque, and outside it." → BIG PULL-BACK over the whole road: both mosques glow on "mosque", every lantern
//        glows on "outside", a great arc of light draws over the whole road
// 14  END QUESTION → three pictures pop as named: briefcase AT WORK, storm cloud WHEN ANGRY, house WITH FAMILY; he thinks
// 15  "One word below." → the three pictures bob
// 16–17 end card → series promise + follow + book line; the last half second is the frame-1 picture (loop)
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const VERSE: string = (EX as any)['1:5'];
const VW = VERSE.split(' ');

const AR = [
  `«${VERSE}» ليست في المسجد فقط. صِدقُك في عملك عبادةٌ أيضًا.`, 'هنا تنعطف السورة: الآن أنت تخاطبه.', 'ترتيبُ الكلمات يعني: أنتَ وحدك.',
  VERSE, 'العبادة ليست حركاتٍ في المسجد فقط.', 'الصدقُ في العمل عبادة.', 'العدلُ وأنت غاضبٌ عبادة.', 'البِرُّ بالوالدين. والرحمةُ في الأسرة.',
  'أن ترفض الحرامَ وأنت قادرٌ على أخذه.', 'وهي تقول «نحن»، لا «أنا».', 'الطريقُ إلى الله يحفظ صلتَك بالناس.',
  'في صلاتك القادمة، اقصِدها: حياتي تشهد أني عبدُك.', `«${VERSE}».`, 'في المسجد، وخارجه.',
  'أين يصعب ذلك عليك أكثر: في العمل، أم عند الغضب، أم مع الأسرة؟', 'كلمة واحدة في التعليقات.', 'كلَّ يوم، عبارةٌ من صلاتك.', 'تابعنا للعبارة القادمة.',
];
const KEY_EN = [['mosque', 'truth', 'worship'], ['turns', 'him'], ['order', 'alone'], ['you', 'we'], ['only', 'movements'], ['truth', 'worship'],
  ['justice', 'angry'], ['kindness', 'mercy'], ['refusing', 'unlawful'], ['we', 'i’'], ['road', 'bond', 'people'], ['witness', 'servant'],
  ['iyyaka', 'na’budu'], ['mosque', 'outside'], ['work', 'angry', 'family'], ['word'], ['every', 'day'], ['follow']];
const KEY_AR = [['في المسجد فقط', 'عبادةٌ أيضًا'], ['تنعطف', 'تخاطبه'], ['ترتيبُ', 'وحدك'], [], ['حركاتٍ'], ['الصدقُ', 'عبادة'], ['العدلُ', 'غاضبٌ'],
  ['البِرُّ', 'والرحمةُ'], ['ترفض الحرامَ'], ['«نحن»', '«أنا»'], ['صلتَك بالناس'], ['تشهد', 'عبدُك'], [], ['المسجد', 'وخارجه'],
  ['العمل', 'الغضب', 'الأسرة'], ['كلمة'], ['كلَّ يوم'], ['تابعنا']];

const HS = 1.35;
const X = {case0: 300, start: 540, mos1: 830, work: 1400, desk: 1600, cow: 1800, anger: 2100, foe: 2330, home: 2800, par1: 3010, par2: 3150,
  house: 3200, kid: 2905, unl: 3500, crate: 3700, we: 4150, pray: 4850, mos2: 5140};
const OFF = [-400, -200, 200, 400];   // the four who join him
const UPF: Pose = {...P.folded, head: -20, lean: -3};          // folded, face lifted (speaking to Him)
const TALK: Pose = {...P.stand, head: -4, aR: [72, 112]};       // hand out, speaking
const ANGRY: Pose = {lean: 12, head: -2, aL: [-30, 30], aR: [70, 160], lL: [-12, -6], lR: [14, 8], seat: 0};
const FOE: Pose = {...P.stand, lean: -6, head: -10, aL: [-22, -14], aR: [24, 18]};   // the other man, chin up
const CALM: Pose = {...P.stand, lean: -3, head: 4};
const GIVE: Pose = {...P.dua, lean: 8, head: -2};
const REACHD: Pose = {lean: 30, head: 14, aL: [-20, -10], aR: [64, 40], lL: [-8, -6], lR: [12, 8], seat: 0};
const REFUSE: Pose = {lean: -4, head: 8, aL: [-80, -150], aR: [10, 6], lL: [-5, -3], lR: [5, 3], seat: 0};   // flipped: palm back at it
const HOLD: Pose = {...P.stand, aL: [-40, -34], aR: [40, 34]};
const BOW: Pose = {...P.folded, head: 24, lean: 4};
const ELDER: Pose = {lean: 16, head: 12, aL: [6, 14], aR: [18, 26], lL: [-6, -2], lR: [6, 4], seat: 0};
const T = {mosque0: wt(0, 'mosque'), work0: wt(0, 'work'), wor0: wt(0, 'worship'), turns: wt(1, 'turns'), him: wt(1, 'him'),
  word2: wt(2, 'word'), order: wt(2, 'order'), you2: wt(2, 'you'), mov: wt(4, 'movements'), mosq4: wt(4, 'mosque'), wor5: wt(5, 'worship'),
  when6: wt(6, 'when'), angry: wt(6, 'angry'), is6: wt(6, 'is'), wor6: wt(6, 'worship'), par: wt(7, 'parents'), mercy: wt(7, 'mercy'),
  fam: wt(7, 'family'), unl: wt(8, 'unlawful'), could: wt(8, 'could'), take: wt(8, 'take'), we: L[9].words[3][1], allah: wt(10, 'allah'),
  bond: wt(10, 'bond'), life: wt(11, 'life'), witness: wt(11, 'witness'), servant: wt(11, 'servant'), mosq13: wt(13, 'mosque'),
  outside: wt(13, 'outside')};
const W5a = T.mosq4 + 0.2, W5b = ST[5] + 0.45;
const W6a = ST[6] - 0.35, W6b = ST[6] + 0.45;
const W7a = ST[7] - 0.3, W7b = ST[7] + 0.45;
const W8a = ST[8] - 0.3, W8b = ST[8] + 0.45;
const W9a = T.take + 0.3, W9b = ST[9] + 0.55;
const W10a = ST[10] + 0.05, W10b = ST[10] + 2.3, X10 = 4480;
const W11a = ST[11] - 0.35, W11b = ST[11] + 0.45;   // he steps forward alone onto the mat

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.start, pose: Pose = P.folded, flip = false;
  if (t < T.turns - 0.1) {   // hook: folded on the mat
    if (t > T.work0 - 0.1) pose = settle(P.folded, {...P.folded, head: 2, lean: -2}, t, T.work0 - 0.1, 0.4);
  } else if (t < ST[3] - 0.1) {   // the surah turns: he lifts his face
    pose = settle({...P.folded, head: 2, lean: -2}, UPF, t, T.turns - 0.1, 0.55);
  } else if (t < ST[4] - 0.1) {   // the verse: calm
    pose = settle(UPF, P.folded, t, ST[3] - 0.1, 0.5);
  } else if (t < T.mov - 0.1) {   // the movements: takbir …
    pose = settle(P.folded, P.takbir, t, ST[4] - 0.1, 0.4);
  } else if (t < T.mosq4 - 0.1) {   // … bowing …
    pose = settle(P.takbir, P.ruku, t, T.mov - 0.1, 0.45);
  } else if (t < W6a) {   // … stands, walks out to work; speaks the truth
    pose = settle(P.ruku, P.stand, t, T.mosq4 - 0.1, 0.4);
    if (t > W5a) {const w = stroll(t, W5a, W5b, X.start, X.work, P.stand, HS); x = w.x; pose = w.pose;}
    if (t > W5b) pose = settle(P.stand, TALK, t, W5b, 0.4);
    if (t > T.wor5 - 0.05) pose = settle(TALK, P.stand, t, T.wor5 - 0.05, 0.45);
  } else if (t < W7a) {   // to anger; the fist; calm
    const w = stroll(t, W6a, W6b, X.work, X.anger, P.stand, HS); x = w.x; pose = w.pose;
    if (t > T.angry - 0.2) pose = settle(P.stand, ANGRY, t, T.angry - 0.2, 0.4);
    if (t > T.is6 - 0.1) pose = settle(ANGRY, CALM, t, T.is6 - 0.1, 0.5);
  } else if (t < W8a) {   // to his parents; he offers a heart
    const w = stroll(t, W7a, W7b, X.anger, X.home, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W7a + 0.2) pose = lerpPose(CALM, pose, k(t, W7a, 0.2));
    if (t > W7b) pose = settle(P.stand, GIVE, t, W7b, 0.45);
    if (t > T.fam + 0.2) pose = settle(GIVE, P.stand, t, T.fam + 0.2, 0.45);
  } else if (t < W9a) {   // to the sack; he reaches, then turns away from it
    const w = stroll(t, W8a, W8b, X.home, X.unl, P.stand, HS); x = w.x; pose = w.pose;
    if (t > T.unl - 0.2) pose = settle(P.stand, REACHD, t, T.unl - 0.2, 0.7);
    if (t > T.could - 0.15) {flip = true; pose = settle(REACHD, REFUSE, t, T.could - 0.15, 0.4);}
  } else if (t < W10a) {   // on to "we"
    const w = stroll(t, W9a, W9b, X.unl, X.we, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W9a + 0.2) pose = lerpPose(REFUSE, pose, k(t, W9a, 0.2));
    if (t > W9b) pose = settle(P.stand, HOLD, t, W9b, 0.5);
  } else if (t < W11a) {   // together on the road
    const w = stroll(t, W10a, W10b, X.we, X10, HOLD, HS); x = w.x; pose = {...w.pose, aL: HOLD.aL, aR: HOLD.aR};
  } else if (t < ST[12] - 0.2) {   // next prayer: he steps onto the mat, folded; bows on "servant"
    const w = stroll(t, W11a, W11b, X10, X.pray, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W11a + 0.2) pose = lerpPose(HOLD, pose, k(t, W11a, 0.2));
    if (t > W11b) pose = settle(P.stand, P.folded, t, W11b, 0.5);
    if (t > T.servant - 0.1) pose = settle(P.folded, BOW, t, T.servant - 0.1, 0.55);
  } else if (t < ST[14] - 0.1) {   // callback; the big view
    x = X.pray; pose = settle(BOW, {...P.folded, head: -8}, t, ST[12] - 0.2, 0.55);
  } else if (t < ST[16] + 0.4) {   // the question
    x = X.pray; pose = settle({...P.folded, head: -8}, P.think, t, ST[14] - 0.1, 0.5);
  } else {
    x = X.pray; pose = settle(P.think, P.folded, t, ST[16] + 0.4, 0.6);
  }
  pose = {...pose, lean: pose.lean + 0.9 * Math.sin(t * 1.7)};   // breathing
  return {x, y: GROUND, pose, s: HS, flip};
};
const hero = (t: number): Hero => {
  const h = heroRaw(t), lag = heroRaw(t - 0.08);
  return {...h, pose: {...h.pose, head: mix(h.pose.head, lag.pose.head, 0.5)}};
};

// ---------------- the four who join him (teal) ----------------
const groupFig = (t: number, n: number) => {
  const born = T.we - 0.12 + [0.12, 0, 0.04, 0.16][n];
  const grow = outBack(k(t, born, 0.5, (q) => q));
  let x = X.we + OFF[n], pose: Pose = HOLD;
  if (t > W10a) {const w = stroll(t, W10a + n * 0.04, W10b + n * 0.04, X.we + OFF[n], X10 + OFF[n], HOLD, HS); x = w.x; pose = {...w.pose, aL: HOLD.aL, aR: HOLD.aR};}
  const o = t < born ? 0 : clamp(k(t, born, 0.5, (q) => q) * 2.5) * (1 - k(t, W11a - 0.15, 0.5));
  return {x, pose: {...pose, lean: pose.lean + 0.8 * Math.sin(t * 1.6 + n)}, s: HS * [0.95, 0.9, 0.93, 0.97][n] * (0.55 + 0.45 * grow), o};
};

// ---------------- camera ----------------
const follow = (tt: number) => {const a = heroRaw(tt + 0.1).x, b = heroRaw(tt).x; return mix(b, a, 0.6) + 40;};
const lg = Math.log;
const zl = (a: number, b: number, p: number) => Math.exp(mix(lg(a), lg(b), p));
const HOOKV = {x: X.start, y: 960, z: 1}, TURNV = {x: X.start, y: 920, z: 1}, ALONEV = {x: X.start, y: 980, z: 1.12};
const WIDE = {x: 2780, y: 151, z: 0.225};
const WORKV = {x: 1610, y: 960, z: 0.95}, ANGV = {x: 2230, y: 960, z: 0.95}, HOMEV = {x: 3000, y: 960, z: 0.92}, UNLV = {x: 3610, y: 960, z: 1};
const WEV = {x: 4150, y: 930, z: 0.8}, PRAY0 = {x: X.pray + 40, y: 940, z: 0.85}, PRAYIN = {x: X.pray, y: 1130, z: 1.4}, CBV = {x: X.pray, y: 960, z: 1};
const WIDE2 = {x: 2880, y: 122, z: 0.22}, QV = {x: X.pray, y: 860, z: 0.85};
type C3 = {x: number; y: number; z: number};
const go = (a: C3, b: C3, p: number): Cam => ({x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), z: zl(a.z, b.z, p)});
const camAtT = (t: number): Cam => {
  if (t < ST[1]) return {...HOOKV, z: 1 + 0.03 * k(t, 0, ST[1], (q) => q)};
  if (t < ST[2] - 0.2) return go({...HOOKV, z: 1.03}, TURNV, k(t, T.turns - 0.1, 1.2, inOut));
  if (t < T.mov - 0.1) return go(TURNV, ALONEV, k(t, ST[2] - 0.2, 2.2, inOut));
  if (t < W5a + 0.15) return go(ALONEV, WIDE, k(t, T.mov - 0.1, 1.1, inOut));          // BIG PULL-BACK: the whole road
  if (t < W6a - 0.05) return go(WIDE, WORKV, k(t, W5a + 0.15, 1.05, inOut));           // fly down to work
  if (t < W7a - 0.05) return go(WORKV, ANGV, k(t, W6a - 0.05, 0.95, inOut));
  if (t < W8a - 0.05) return go(ANGV, HOMEV, k(t, W7a - 0.05, 0.95, inOut));
  if (t < W9a - 0.05) {const c = go(HOMEV, UNLV, k(t, W8a - 0.05, 0.95, inOut)); return {...c, z: c.z * (1 + 0.07 * win(t, T.unl - 0.2, W9a, 0.6, 0.3))};}
  if (t < W10a) return go(UNLV, WEV, k(t, W9a - 0.05, 0.95, inOut));
  if (t < ST[11] - 0.3) {const fx = follow(t) - 40; return {x: mix(WEV.x, fx, k(t, W10a, 0.5, inOut)), y: WEV.y, z: WEV.z};}
  if (t < ST[11] + 0.5) return go({x: follow(ST[11] - 0.3) - 40, y: WEV.y, z: WEV.z}, PRAY0, k(t, ST[11] - 0.3, 0.8, inOut));
  if (t < ST[12] - 0.45) return go(PRAY0, PRAYIN, k(t, ST[11] + 0.5, T.servant + 0.4 - (ST[11] + 0.5), inOut));   // PUSH-IN
  if (t < ST[13] - 0.15) return go(PRAYIN, CBV, k(t, ST[12] - 0.45, 0.6, inOut));
  if (t < ST[14] - 0.25) return go(CBV, WIDE2, k(t, ST[13] - 0.15, 1.0, inOut));        // BIG PULL-BACK: in the mosque and outside it
  return go(WIDE2, QV, k(t, ST[14] - 0.25, 0.95, inOut));
};

// lanterns over the stations: x, y (bottom), the time each is lit
const LAN = [{x: X.desk, y: GROUND - 560, at: T.wor5}, {x: 2445, y: GROUND - 600, at: T.wor6}, {x: X.house, y: GROUND - 610, at: T.fam},
  {x: X.crate, y: GROUND - 560, at: T.take + 0.15}];

export const B06: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second becomes frame 1 (seamless loop)
  const m = moodAt(t, [[0, 'dawn'], [T.turns - 0.15, 'gold'], [ST[4] - 0.2, 'dawn'], [T.when6 - 0.1, 'dusk'], [T.is6 - 0.1, 'dawn'], [ST[9] - 0.1, 'gold'],
    [ST[11] - 0.3, 'night'], [ST[12] - 0.25, 'dawn'], [ST[13] - 0.1, 'gold'], [ST[14] - 0.2, 'dawn']]);
  const night = win(t, ST[11] - 0.5, ST[12], 0.6, 0.6);
  let cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  if (loopIn > 0) cam = {x: mix(cam.x, hx, loopIn), y: mix(cam.y, 960, loopIn), z: mix(cam.z, 1, loopIn)};
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y);
  const chest = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const head = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);

  // sun: low behind the mat, rises when the surah turns; then it travels with the day (at infinity); none at night
  const sunO = 1 - night;
  const sunPos = t < ST[4] - 0.2 ? [X.start - 260, mix(1330, 700, k(t, T.turns, 1.6, inOut))] : [cam.x + 330 / cam.z, cam.y + 120 / cam.z];

  // 0 the briefcase, the arc over the mosque and the briefcase
  const caseIn = k(t, T.work0 - 0.35, 0.32, (q) => clamp(q) * clamp(q));
  const caseBounce = (() => {const l = t - (T.work0 - 0.03); return l > 0 && l < 0.25 ? 12 * Math.sin((l / 0.25) * Math.PI) : 0;})();
  const caseY = GROUND - (1 - outCubic(caseIn)) * 900 - caseBounce;
  const arc0 = k(t, T.wor0 - 0.15, 0.7, inOut), arc0O = 1 - k(t, ST[2] - 0.4, 0.5);
  const mos1Glow = 0.7 * win(t, T.mosque0 - 0.15, ST[2], 0.3, 0.6) + 0.8 * win(t, T.mosq13 - 0.1, ST[14] - 0.1, 0.3, 0.4);
  // 1 the speech bubble that turns up
  const bubO = win(t, ST[1] + 0.05, ST[2] - 0.1, 0.25, 0.35);
  const bubP = k(t, T.turns - 0.05, 0.7, inOut);
  const bubX = mix(X.start + 250, X.start + 30, bubP), bubY = mix(GROUND - 560, GROUND - 720, bubP);
  // 2 the column of light
  const column = win(t, T.you2 - 0.2, ST[4] - 0.15, 0.4, 0.4);
  // 5 truth bubble; the colleague nods
  const truthO = win(t, W5b - 0.1, W6a + 0.1, 0.25, 0.3);
  const nod = 8 * win(t, W5b + 0.2, T.wor5 + 0.3, 0.2, 0.3);
  // 6 anger: the cloud, the balance
  const cloudP = k(t, T.when6 - 0.1, 0.55, outBack) * (1 - k(t, T.is6, 0.6, inOut));
  const balIn = k(t, T.is6 - 0.25, 0.32, (q) => clamp(q) * clamp(q)), balO = 1 - k(t, W7a + 0.2, 0.4);
  const balTilt = 14 * (1 - k(t, T.is6 + 0.05, 0.6, outBack));
  const foePose: Pose = t > T.angry - 0.2 && t < T.is6 ? settle(P.stand, FOE, t, T.angry - 0.2, 0.45) : settle(FOE, CALM, t, T.is6, 0.5);
  // 7 hearts to the parents and the child
  const h1 = k(t, T.par - 0.25, 0.6, inOut), h2 = k(t, T.mercy + 0.1, 0.55, inOut);
  const kidGrow = outBack(k(t, T.mercy - 0.15, 0.45, (q) => q)), kidO = t < T.mercy - 0.15 ? 0 : clamp(k(t, T.mercy - 0.15, 0.45, (q) => q) * 2.5);
  const homeO = 1 - k(t, ST[9] + 0.6, 0.5);
  // 8 the sack on the crate
  const sackDull = k(t, T.could - 0.1, 0.45);
  const sackO = 1 - k(t, ST[9] - 0.2, 0.4);
  // 10 the bond; the second mosque lights
  const bondO = k(t, T.bond - 0.15, 0.4) * (1 - k(t, W11a - 0.2, 0.35));
  const mos2Glow = 0.8 * k(t, T.allah - 0.1, 0.6) * (1 - night);
  // 11 the mat, the witnesses, the heart
  const matP = k(t, ST[11] - 0.1, 0.5, outBack);
  const wit = (a: number) => outBack(k(t, a - 0.1, 0.5, (q) => q));
  const witO = t < T.life - 0.1 ? 0 : 1 - k(t, ST[12] - 0.35, 0.4);
    const heartIn = k(t, T.servant - 0.1, 0.5) * (1 - k(t, ST[13] - 0.2, 0.4));
  // 13 the great arc of light, every lantern glowing
  const arcBig = k(t, T.mosq13 - 0.15, 1.1, inOut), arcBigO = 1 - k(t, ST[14] - 0.3, 0.5);
  const halo = (i: number) => win(t, T.outside - 0.2 + i * 0.12, ST[14] - 0.2, 0.25, 0.4);

  // question pictures
  const qPop = (w: string) => outBack(k(t, wt(14, w) - 0.12, 0.4, (q) => q));
  const qOut = k(t, ST[16] - 0.15, 0.4, inOut);
  const qBob = (n: number) => 10 * Math.sin(t * 4 + n * 1.3) * win(t, ST[15] - 0.1, ST[16], 0.3, 0.3);

  // ---------------- the phrase (screen space) ----------------
  let A = {enter: [-1, -1], y: 760, scale: 1, glow: 0.2, out: k(t, ST[1] - 0.3, 0.55), o: 1,
    swell: VW.map((_, i) => (i === 0 ? 0.1 : 0.06) * win(t, 0, wt(0, 'isn'), 0.12, 0.4))};
  if (t >= ST[2] - 0.3 && t < ST[12] - 0.3) {
    const we = [T.word2 - 0.1, T.order - 0.1];
    const sw0 = 0.3 * win(t, T.you2 - 0.1, ST[3] + 0.1, 0.25, 0.5);
    const read = L[3].words.map((w) => w[1]);
    A = {enter: we, y: 740, scale: 1.05, glow: 0.3 + 0.6 * k(t, T.you2, 0.6), out: k(t, ST[4] - 0.3, 0.5), o: 1,
      swell: [sw0 + 0.08 * win(t, read[0], read[0] + 0.6, 0.15, 0.4), 0.08 * win(t, read[1], read[1] + 0.6, 0.15, 0.4)]};
  } else if (t >= ST[12] - 0.3) A = {...A, o: 0};
  const cbE = L[12].words.map((w) => w[1] - 0.08);
  const cbOut = k(t, ST[13] + 0.05, 0.45);
  const cbSw = 0.12 * win(t, cbE[1], cbE[1] + 0.8, 0.15, 0.5);

  // ---------------- end card ----------------
  const endO = k(t, ST[16] - 0.2, 0.4) * (1 - loopIn);
  const QP = [{w: 'work', label: 'AT WORK'}, {w: 'angry', label: 'WHEN ANGRY'}, {w: 'family', label: 'WITH FAMILY'}];
  const sw = 1 / cam.z;   // keep the big arc's line visible when the camera is far back

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(sunO)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          {/* 13 the great arc of light (behind everything on the road) */}
          {arcBig > 0 && arcBigO > 0 && <g opacity={arcBigO}>
            <path d={`M${2985 - 2380} ${GROUND} A 2380 ${2380 * 1.1} 0 0 1 ${2985 + 2380} ${GROUND}`} fill={C.sun} fillOpacity={0.22 * clamp(arcBig * 2 - 1)} stroke={C.acc}
              strokeWidth={6 * sw} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - arcBig} strokeLinecap="round" />
          </g>}
          {/* 0 the arc over the mosque and the briefcase */}
          {arc0 > 0 && arc0O > 0 && <g opacity={arc0O}>
            <path d={`M${570 - 500} ${GROUND} A 500 550 0 0 1 ${570 + 500} ${GROUND}`} fill={C.sun} fillOpacity={0.25 * clamp(arc0 * 2 - 1)} stroke={C.acc}
              strokeWidth={8} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - arc0} strokeLinecap="round" />
          </g>}
          <Ground m={m} />
          <rect x={-4000} y={GROUND + 2390} width={13000} height={6000} fill={m.ground} />   {/* deeper ground for the far pull-backs */}
          {/* the two mosques */}
          <Mosque x={X.mos1} s={0.85} glow={mos1Glow} ink={C.ink} />
          <Mosque x={X.mos2} s={0.85} glow={mos2Glow + 0.8 * win(t, T.mosq13 - 0.1, ST[14] - 0.1, 0.3, 0.4)} ink={C.ink} />
          {/* 2 the column of light */}
          {column > 0 && <g opacity={column}>
            <defs><linearGradient id="b06col" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4dc" stopOpacity={0} /><stop offset="0.3" stopColor="#fff4dc" stopOpacity={0.55} /><stop offset="1" stopColor="#fff1d2" stopOpacity={0.45} /></linearGradient></defs>
            <path d={`M${X.start - 120} 200 L${X.start + 120} 200 L${X.start + 300} ${GROUND} L${X.start - 300} ${GROUND} Z`} fill="url(#b06col)" />
            {Array.from({length: 6}).map((_, n) => {const ph = ((t - T.you2) * 0.45 + n / 6) % 1; return <circle key={n} cx={X.start - 180 + n * 72 + 10 * Math.sin(t + n)} cy={mix(500, GROUND - 120, Math.max(0, ph))} r={7} fill={C.white} opacity={Math.sin(Math.PI * Math.max(0, ph)) * 0.8} />;})}
          </g>}
          {/* the hook's mat and briefcase */}
          <Mat x={X.start} />
          {caseIn > 0 && <Briefcase x={X.case0} y={caseY} s={1.15} glow={0.7 * arc0 * arc0O} />}
          {/* 5 work: the desk and the colleague */}
          <Desk x={X.desk} />
          <Figure x={X.cow} pose={{...P.stand, head: nod}} s={HS * 0.95} c={C.teal} flip />
          {/* 6 anger: the other man */}
          <Figure x={X.foe} pose={foePose} s={HS * 0.97} c={C.teal} flip />
          {balIn > 0 && balO > 0 && <Scale x={2240} y={GROUND - 700 - (1 - outCubic(balIn)) * 220} o={balO * clamp(balIn * 2.5)} s={0.35} tilt={balTilt} glow={0.5 * (1 - Math.abs(balTilt) / 14)} ink={C.ink} />}
          {/* 7 the house, the parents, the child */}
          <House x={X.house} s={0.8} ink={C.ink} o={homeO} />
          <Figure x={X.par1} pose={ELDER} s={HS * 0.92} c={C.teal} flip o={homeO} heart={h1 >= 1 ? 1 : 0} />
          <Figure x={X.par2} pose={{...ELDER, head: 18}} s={HS * 0.9} c={C.teal} flip o={homeO} heart={h1 >= 1 ? 1 : 0} />
          {kidO > 0 && <Figure x={X.kid} pose={{...P.stand, head: -14}} s={HS * 0.55 * (0.6 + 0.4 * kidGrow)} c={C.teal} flip o={kidO * homeO} heart={h2 >= 1 ? 1 : 0} />}
          {h1 > 0 && h1 < 1 && (() => {const a = [X.home + 120, GROUND - 330], b = chestAt(X.par1, ELDER, HS * 0.92, GROUND, true); return <Heart x={mix(a[0], b[0], h1)} y={mix(a[1], b[1], h1) - 90 * Math.sin(Math.PI * h1)} r={22} />;})()}
          {h2 > 0 && h2 < 1 && (() => {const a = [X.home + 120, GROUND - 330], b = chestAt(X.kid, P.stand, HS * 0.55, GROUND, true); return <Heart x={mix(a[0], b[0], h2)} y={mix(a[1], b[1], h2) - 70 * Math.sin(Math.PI * h2)} r={18} />;})()}
          {/* 8 the sack on the crate */}
          {sackO > 0 && <g opacity={sackO}>
            <rect x={X.crate - 80} y={GROUND - 90} width={160} height={90} fill="#b9773f" stroke={C.ink} strokeWidth={6} />
            <path d={`M${X.crate - 80} ${GROUND - 45} L${X.crate + 80} ${GROUND - 45} M${X.crate - 30} ${GROUND - 90} L${X.crate - 30} ${GROUND}`} stroke={C.ink} strokeWidth={4} opacity={0.5} />
            <Sack x={X.crate} y={GROUND - 90} s={0.52} glow={0.6 * (1 - sackDull)} o={1 - 0.45 * sackDull} ink={C.ink} />
          </g>}
          {/* lanterns over the stations */}
          {LAN.map((l, i) => {const lit = k(t, l.at - 0.05, 0.4); const pop = 1 + 0.25 * Math.sin(Math.PI * clamp((t - l.at) / 0.35)) * (t > l.at ? 1 : 0);
            const big = halo(i + 1);
            return <g key={i} opacity={1 - 0.6 * night}>
              {big > 0 && <circle cx={l.x} cy={l.y - 60} r={520} fill={C.sun} opacity={0.75 * big} />}
              <Lantern x={l.x} y={l.y} s={0.8 * pop} t={t} glow={lit + big} o={0.45 + 0.55 * Math.max(lit, big)} />
            </g>;})}
          {/* rising sparks: "worship" lights each lantern */}
          {LAN.map((l, i) => {const p = k(t, l.at - 0.4, 0.45, inOut); if (p <= 0 || p >= 1) return null; const src = i === 0 ? [X.work + 40, GROUND - 330] : i === 1 ? [X.anger + 40, GROUND - 330] : i === 2 ? [X.home + 40, GROUND - 330] : [X.unl + 40, GROUND - 330];
            return <Rise key={i} x={mix(src[0], l.x, p)} y={mix(src[1], l.y - 60, p) - 80 * Math.sin(Math.PI * p)} r={15} />;})}
          {/* 11 the prayer mat */}
          <Mat x={X.pray} p={matP} o={t < ST[11] - 0.1 ? 0 : 1} />
          {/* the four who join him; their joined hands */}
          {[0, 1, 2, 3].map((n) => {const g = groupFig(t, n); return <Figure key={n} x={g.x} pose={g.pose} s={g.s} c={C.teal} o={g.o} />;})}
          {bondO > 0 && (() => {
            const gs = [groupFig(t, 0), groupFig(t, 1), {x: hx, pose: H0.pose, s: H0.s}, groupFig(t, 2), groupFig(t, 3)];
            const hand = (g: {x: number; pose: Pose; s: number}, side: 'AL' | 'AR') => {const j = figureJoints(g.pose); return [g.x + j[side].hand[0] * g.s, GROUND + (j.hipY + j[side].hand[1]) * g.s];};
            return gs.slice(0, 4).map((g, i) => {const a = hand(g, 'AR'), b = hand(gs[i + 1], 'AL'); const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
              return <g key={i} opacity={bondO}><circle cx={mx} cy={my} r={60} fill={C.sun} opacity={0.75} /><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.acc} strokeWidth={14} strokeLinecap="round" /><circle cx={mx} cy={my} r={16} fill={C.acc} /></g>;});
          })()}
          {/* motion trail */}
          {speed > 9 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={m.ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={m.ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={m.ink} flip={H0.flip} heart={heartIn} />
          {heartIn > 0 && <circle cx={chest[0]} cy={chest[1]} r={42 * heartIn} fill={C.acc} opacity={0.25 * heartIn} />}
          {/* 1 the speech bubble */}
          {bubO > 0 && <g opacity={bubO}>
            {bubP > 0.6 && <circle cx={bubX} cy={bubY} r={110} fill={C.sun} opacity={0.5 * k(t, T.him - 0.2, 0.4)} />}
            <Bubble x={bubX} y={bubY} r={62} from={[head[0] + 20, head[1] - 30]}><Glyph kind="chat" s={1.1} c={C.acc} /></Bubble>
          </g>}
          {/* 5 the truth bubble (a tick) */}
          {truthO > 0 && <g opacity={truthO}><Bubble x={X.work + 210} y={GROUND - 600} r={58} from={[head[0] + 30, head[1] - 20]}>
            <path d="M-24 2 L-6 20 L26 -18" stroke={C.acc} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Bubble></g>}
          {/* 6 the storm cloud over his head */}
          {cloudP > 0.01 && <Cloud x={X.anger - 20} y={GROUND - 650} s={0.5 * cloudP} t={t} o={clamp(cloudP * 1.5)} />}
          {/* 11 his day as witnesses */}
          {witO > 0 && <>
            <Scale x={X.pray - 240} y={GROUND - 470 + (1 - wit(T.life)) * 300} s={0.36 * wit(T.life)} o={witO * clamp(wit(T.life) * 2)} ink={C.ink} glow={0.0} />
            <Briefcase x={X.pray + 240} y={GROUND - 380 + (1 - wit(T.witness)) * 300} s={0.8 * wit(T.witness)} o={witO * clamp(wit(T.witness) * 2)} />
          </>}
        </g>
        {/* 14–15 the three choices (screen space) */}
        {t > wt(14, 'work') - 0.15 && qOut < 1 && QP.map((q, n) => {const p = qPop(q.w); if (p <= 0) return null; const cx = 220 + n * 320, cy = 800 + qBob(n);
          return <g key={n} opacity={clamp(p * 2) * (1 - qOut)} transform={`translate(${cx} ${cy}) scale(${p * (1 - 0.3 * qOut)})`}>
            <circle r={115} fill={C.white} stroke={m.ink} strokeWidth={6} />
            {n === 0 && <Briefcase x={0} y={52} s={0.85} />}
            {n === 1 && <Cloud x={8} y={-22} s={0.36} t={t} />}
            {n === 2 && <g transform={`translate(0 72) scale(0.42) translate(0 ${-GROUND})`}><House x={0} ink={C.ink} /></g>}
            <text y={162} textAnchor="middle" fontFamily={FT.enB} fontSize={26} letterSpacing={3} fill={m.ink}>{q.label}</text>
          </g>;})}
      </svg>

      <PhraseWords words={VW} enter={A.enter} t={t} y={A.y} size={104} scale={A.scale} glow={A.glow} out={A.out} o={A.o * (1 - loopIn)} font={FT.quran} swell={A.swell} stroke={1.2} />
      {loopIn > 0 && <PhraseWords words={VW} enter={[-1, -1]} t={t} y={760} size={104} glow={0.2} o={loopIn} font={FT.quran} stroke={1.2} />}
      {t > ST[12] - 0.2 && <PhraseWords words={VW} enter={cbE} t={t} y={760} size={116} glow={0.35 + cbSw * 4} out={cbOut} font={FT.quran} swell={[cbSw * 0.8, cbSw]} o={1 - loopIn} stroke={1.4} />}

      <SeriesLabel text="MY PRAYER · 06" o={1 - endO * 0.6} c={night > 0.5 ? '#8e98ad' : C.mute} />
      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={1 - loopIn} size={50} top={300} ink={m.cap} inkAr={m.capAr} quranParts={[VERSE]} />
      {loopIn > 0 && <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} force={0} o={loopIn} size={50} top={300} ink={C.ink} inkAr="#4a4540" quranParts={[VERSE]} />}
      {endO > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: endO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
