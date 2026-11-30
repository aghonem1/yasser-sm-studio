import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b05.json';
import EX from '../excerpts.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, outCubic, loadFonts,
  Figure, P, lerpPose, Pose, chestAt, headAt, figureJoints, Captions, SeriesLabel, Briefcase,
  moodAt, Sky, Ground, camTransform, Cam, stroll, settle, PhraseWords, Dome, Mat, Rain, Rise,
  Scale, Sack, House, MineTag, Key, Crown,
} from './kit';

// =====================================================================================
// Track B · 05 · مَٰلِكِ يَوۡمِ ٱلدِّينِ (Maliki yawm al-din), kit v2
// From "My Prayer" by Yasser Fares, Ch.5 "Al-Fatihah - The Conversation That Maps the Way through Life",
// section "Master of the Day of Judgement", printed p.36.
// Hook (hookscore 77.8 → 85.6, 3 rounds): "Maliki yawm al-din: not only a warning. Your lost right isn't lost."
// Qur'an: 1:4 from quran/verse.py only (EX['1:4'], both sources agree).
// VERSE windows = the hook's مَٰلِكِ يَوۡمِ ٱلدِّينِ, line 4 (the verse) and line 12 (the verse): no music there, calm motion
// (whooshes only).
//
// WORLD (one road, x): 380 his sack · 540 the mat · 850 the small balance (hook) · 1600 the great balance of the Day ·
//                      2060 his house and 2540 his briefcase, each tagged MINE · 3150 the road where his sack (3310) is taken ·
//                      2840/2960 two people who look away (facing left) · 3480 the balance in the sky (nothing is lost), the key and the
//                      crown above it · the dome over 2150–5050 (nothing escapes) · 4930 the runner stopped at its wall ·
//                      3150 the prayer mat at night.
// MOODS: dawn (hook) → dusk (the Day of account; "mine" falls away) → gold (the verse, big pull-back) → dusk (the
//        oppressor escapes, the right looks lost) → gold (the scale of the heart restored; nothing lost; ownership and
//        sovereignty; nothing escapes) → night (next prayer) → dawn (callback, question, end).
//
// STORYBOARD (line → picture → what it says)
//  0  hook → dawn; he stands folded on his mat, his sack beside him, the phrase large above him; on "warning" a balance
//        drops in with a thud and tips hard (the account); on "lost right" his sack fades to a dashed empty outline; on
//        "isn't lost" a glow rises from it into the balance's pan, a glowing sack sits there and the balance levels
//                                                                       → judgement is also the place nothing is lost
//  1  "It names the Day of account and recompense." → dusk; he walks right (camera travels); a great balance rises out of
//        the ground; on "recompense" its pans swing; camera eases back to show it whole; he looks up at it
//  2  "That Day, the illusion of owning anything on your own falls away." → he walks on (trail) to his house and his
//        briefcase and stands proud; on "owning"/"anything" a MINE tag pops on each; on "falls away" the tags drop off
//        and he shrinks                                                   → "mine" was an illusion
//  3  "The whole affair belongs to Allah." → a column of soft light comes down over him and his things; he bows his head
//  4  the verse (Arabic, word by word) → BIG PULL-BACK over the whole road: mat, small balance, great balance, house (calm,
//        gold); he walks slowly on toward the road
//  5  "In this world, an oppressor may escape people's judgement." → dusk; camera flies down to the road; his sack beside
//        him; a teal figure runs in from the right (trail), snatches the sack, turns and runs off right while two people
//        behind him look away                                                              → he got away with it here
//  6  "A right may look lost." → push-in; he drops to his knees; where the sack stood, only a dashed outline; rain
//  7  "This verse restores the scale of your heart:" → PUSH-IN on his chest: a small balance there, tipped hard; on
//        "scale" it rights itself; the rain stops; gold
//  8  "nothing is lost with Allah." → camera pulls back up into the sky: the dashed outline lifts as a glow up into the pan
//        of a great balance in the sky, a glowing sack sits there, level; he stands and looks up
//  9  "Its recognised readings join complete ownership and complete sovereignty." → a key flies in from the left
//        ("ownership"), a crown from the right ("sovereignty"); they meet above the balance and glow as one
// 10  "Nothing escapes His dominion or His judgement." → BIG PULL-BACK: a dome draws over the whole road; far right the
//        runner, still running with the sack, hits its wall and stops        → nothing escapes
// 11  "Next prayer, when you reach it, let it set your heart's scale right." → night; camera flies down; a mat unrolls
//        under him, he stands folded; the small balance at his chest tips on "reach", levels on "right"; slow push-in
// 12  "Maliki yawm al-din." (Arabic) → dawn; the phrase drops in word by word (calm, no music)
// 13  "Nothing is lost." → a small glowing balance with the glowing sack in its pan floats in beside him, level
// 14  END QUESTION → two pictures pop as named: balance THE ACCOUNT, sack A LOST RIGHT; he thinks
// 15  "One word below." → the two pictures bob
// 16–17 end card → series promise + follow + book line; the last half second is the frame-1 picture (loop)
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const VERSE: string = (EX as any)['1:4'];
const VW = VERSE.split(' ');

const AR = [
  `«${VERSE}» ليست تحذيرًا فقط. حقُّك الضائع ليس ضائعًا.`, 'إنها تُسمّي يومَ الحساب والجزاء.', 'في ذلك اليوم، يسقط وهمُ أنك تملك شيئًا وحدك.',
  'والأمرُ كلُّه لله.', VERSE, 'في هذه الدنيا، قد يفلت الظالم من حكم الناس.', 'وقد يبدو الحقُّ ضائعًا.', 'هذه الآية تُعيد ميزانَ قلبك:',
  'لا يضيع شيءٌ عند الله.', 'قراءاتُها المعتبرة تجمع كمالَ المِلك وكمالَ السيادة.', 'لا شيءَ يخرج عن سلطانه ولا عن حكمه.',
  'في صلاتك القادمة، حين تبلغها، دَعها تُقيم ميزانَ قلبك.', `«${VERSE}».`, 'لا شيءَ يضيع.',
  'ما الذي يخطر ببالك أولًا: الحساب، أم حقٌّ ضاع منك؟', 'كلمة واحدة في التعليقات.', 'كلَّ يوم، عبارةٌ من صلاتك.', 'تابعنا للعبارة القادمة.',
];
const KEY_EN = [['warning', 'right', 'isn'], ['account', 'recompense'], ['illusion', 'falls', 'away'], ['whole', 'allah'], ['master', 'of'],
  ['oppressor', 'escape'], ['lost'], ['restores', 'scale', 'heart'], ['nothing', 'lost'], ['ownership', 'sovereignty'], ['nothing', 'escapes'],
  ['scale', 'right'], ['maliki', 'yawm', 'al'], ['nothing', 'lost'], ['account', 'right'], ['word'], ['every', 'day'], ['follow']];
const KEY_AR = [['تحذيرًا', 'ليس ضائعًا'], ['الحساب', 'والجزاء'], ['يسقط', 'وهمُ'], ['كلُّه لله'], [], ['الظالم', 'يفلت'], ['ضائعًا'], ['ميزانَ قلبك'],
  ['لا يضيع'], ['كمالَ المِلك', 'كمالَ السيادة'], ['لا شيءَ يخرج'], ['ميزانَ قلبك'], [], ['يضيع'], ['الحساب', 'حقٌّ ضاع'], ['كلمة'], ['كلَّ يوم'], ['تابعنا']];

const HS = 1.35;
const X = {bag0: 380, start: 540, hs: 850, day: 1080, bigS: 1600, mine: 2300, house: 2060, kase: 2540, road: 3150, bag: 3310,
  by1: 2840, by2: 2960, sky: 3480, dome: 3600, wall: 4930};
const AWE: Pose = {...P.lookup, head: -24, aL: [-40, -30], aR: [40, 30]};
const STARTLE: Pose = {...P.folded, head: 16, lean: -4};
const BOW: Pose = {...P.folded, head: 24, lean: 4};
const FALLEN: Pose = {lean: 26, head: -8, aL: [62, 18], aR: [72, 26], lL: [14, -92], lR: [22, -88], seat: 0};   // on his knees, hands down
const RUN: Pose = {...P.stand, lean: 16, head: -4, aL: [-40, -70], aR: [44, 86]};
const T = {warn: wt(0, 'warning'), lost0: wt(0, 'lost'), isnt: wt(0, 'isn'), day1: wt(1, 'day'), recomp: wt(1, 'recompense'),
  owning: wt(2, 'owning'), anything: wt(2, 'anything'), falls: wt(2, 'falls'), whole: wt(3, 'whole'), oppr: wt(5, 'oppressor'),
  escape: wt(5, 'escape'), peoples: wt(5, 'people'), right6: wt(6, 'right'), restores: wt(7, 'restores'), scale7: wt(7, 'scale'),
  heart7: wt(7, 'heart'), lost8: wt(8, 'lost'), owner: wt(9, 'ownership'), sov: wt(9, 'sovereignty'), esc10: wt(10, 'escapes'),
  reach11: wt(11, 'reach'), set11: wt(11, 'set'), right11: wt(11, 'right')};
const W1a = ST[1] - 0.15, W1b = ST[1] + 1.0;     // walk to the great balance
const W2a = ST[2] - 0.2, W2b = ST[2] + 0.8;      // walk to his things
const W4a = ST[4] - 0.35, W4b = ST[5] + 0.15;    // slow walk to the road during the verse
const fallAt = ST[6] - 0.05;
const rise8 = ST[8] - 0.15;

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.start, pose: Pose = P.folded, flip = false;
  if (t < W1a) {   // hook: startled by the balance, then looks at the level pan
    if (t > T.warn - 0.1) pose = settle(P.folded, STARTLE, t, T.warn - 0.1, 0.4);
    if (t > T.isnt - 0.1) pose = settle(STARTLE, {...P.lookup, head: -12}, t, T.isnt - 0.1, 0.5);
  } else if (t < W2a) {   // to the great balance
    const w = stroll(t, W1a, W1b, X.start, X.day, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W1a + 0.25) pose = lerpPose({...P.lookup, head: -12}, pose, k(t, W1a, 0.25));
    if (t > W1b) pose = settle(P.stand, AWE, t, W1b, 0.5);
  } else if (t < ST[3] - 0.1) {   // to his things; proud; the tags fall, he shrinks
    const w = stroll(t, W2a, W2b, X.day, X.mine, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W2a + 0.2) pose = lerpPose(AWE, pose, k(t, W2a, 0.2));
    if (t > W2b) pose = settle(P.stand, P.proud, t, W2b, 0.45);
    if (t > T.falls - 0.1) pose = settle(P.proud, P.small, t, T.falls - 0.1, 0.45);
  } else if (t < W4a) {   // the light: he bows his head
    x = X.mine; pose = settle(P.small, BOW, t, ST[3] - 0.1, 0.55);
  } else if (t < T.escape) {   // slow walk to the road (verse), then the runner comes from behind
    const w = stroll(t, W4a, W4b, X.mine, X.road, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W4a + 0.3) pose = lerpPose(BOW, pose, k(t, W4a, 0.3));
    if (t > T.oppr - 0.25) pose = settle(P.stand, {...P.stand, head: 10, lean: -6}, t, T.oppr - 0.25, 0.35);
  } else if (t < fallAt) {   // he reaches after him
    x = X.road; pose = settle({...P.stand, head: 10, lean: -6}, P.reach, t, T.escape, 0.4);
  } else if (t < rise8) {   // to his knees
    x = X.road; const f = k(t, fallAt, 0.28, (q) => clamp(q) * clamp(q));
    pose = f < 1 ? lerpPose(P.reach, {...FALLEN, lean: 40}, f) : settle({...FALLEN, lean: 40}, FALLEN, t, fallAt + 0.28, 0.6);
    if (t > T.scale7) pose = settle(FALLEN, {...FALLEN, head: -14, lean: 14}, t, T.scale7, 0.6);
  } else if (t < ST[11] - 0.2) {   // stands and looks up into the sky
    x = X.road; pose = settle({...FALLEN, head: -14, lean: 14}, AWE, t, rise8, 0.6);
  } else if (t < ST[14] - 0.1) {   // next prayer: folded on the mat
    x = X.road; pose = settle(AWE, P.folded, t, ST[11] - 0.2, 0.55);
    if (t > ST[13] - 0.05) pose = settle(P.folded, {...P.folded, head: -14}, t, ST[13] - 0.05, 0.5);
  } else if (t < ST[16] + 0.4) {   // the question
    x = X.road; pose = settle({...P.folded, head: -14}, P.think, t, ST[14] - 0.1, 0.5);
    pose = {...pose, head: pose.head - 10 * win(t, wt(14, 'account') - 0.1, wt(14, 'lost') + 0.6, 0.3, 0.4)};
  } else {
    x = X.road; pose = settle(P.think, P.folded, t, ST[16] + 0.4, 0.6);
  }
  pose = {...pose, lean: pose.lean + 0.9 * Math.sin(t * 1.7)};   // breathing
  return {x, y: GROUND, pose, s: HS, flip};
};
const hero = (t: number): Hero => {
  const h = heroRaw(t), lag = heroRaw(t - 0.08);
  return {...h, pose: {...h.pose, head: mix(h.pose.head, lag.pose.head, 0.5)}};
};

// ---------------- the runner (teal), as a function of time ----------------
const runner = (t: number): {x: number; pose: Pose; flip: boolean; o: number} => {
  if (t < T.oppr - 0.7) return {x: 4300, pose: RUN, flip: true, o: 0};
  if (t < T.escape) {const w = stroll(t, T.oppr - 0.7, T.escape, 4300, X.bag + 70, RUN, HS); return {x: w.x, pose: w.pose, flip: true, o: 1};}
  if (t < ST[10] - 0.5) {const w = stroll(t, T.escape, T.peoples + 1.0, X.bag + 70, 4700, RUN, HS); return {x: w.x, pose: w.pose, flip: false, o: 1};}
  if (t < T.esc10) {const w = stroll(t, ST[10] - 0.5, T.esc10, 4700, X.wall, RUN, HS); return {x: w.x, pose: w.pose, flip: false, o: 1};}
  return {x: X.wall - 18 * outBack(k(t, T.esc10, 0.35, (q) => q)), pose: settle(RUN, {...P.small, lean: -10}, t, T.esc10, 0.4), flip: false, o: 1 - k(t, ST[11] - 0.4, 0.4)};
};

// ---------------- camera ----------------
const follow = (tt: number) => {const a = heroRaw(tt + 0.1).x, b = heroRaw(tt).x; return mix(b, a, 0.6) + 40;};
const lg = Math.log;
const zl = (a: number, b: number, p: number) => Math.exp(mix(lg(a), lg(b), p));
const DAYV = {x: 1380, y: 860, z: 0.78}, WIDE = {x: 1820, y: 260, z: 0.31}, ROADV = {x: 3300, y: 950, z: 0.95}, KNEEV = {x: 3200, y: 1150, z: 1.3},
  SKYV = {x: 3420, y: 560, z: 0.58}, SKYV2 = {x: 3470, y: 400, z: 0.74}, WIDE2 = {x: 3600, y: 660, z: 0.3}, PRAYV = {x: 3230, y: 950, z: 0.95};
const chestW = (() => {const h = heroRaw(T.scale7 + 0.2); return chestAt(h.x, h.pose, h.s, h.y);})();
const camAtT = (t: number): Cam => {
  if (t < W1a) return {x: X.start, y: 960, z: 1 + 0.05 * k(t, 0, ST[1], (q) => q)};
  if (t < W2a - 0.1) {   // follow, then ease back to show the great balance
    const p = k(t, ST[1] + 0.5, 1.0, inOut);
    return {x: mix(follow(t), DAYV.x, p), y: mix(960, DAYV.y, p), z: zl(1.05, DAYV.z, p)};
  }
  if (t < ST[3] + 0.2) {   // follow the walk to his things; a small push on "falls away"
    const p = k(t, W2a - 0.1, 0.9, inOut);
    return {x: mix(DAYV.x, follow(t), p), y: mix(DAYV.y, 930, p), z: zl(DAYV.z, 1, p) * (1 + 0.06 * win(t, T.falls - 0.2, ST[3] + 0.6, 0.4, 0.5))};
  }
  if (t < ST[4] - 0.5) {const p = k(t, ST[3] + 0.2, 1.4, inOut); return {x: X.mine + 40, y: mix(930, 860, p), z: zl(1, 0.9, p)};}
  if (t < ST[5] - 0.2) {   // big pull-back over the road (settles before the first Arabic word)
    const p = k(t, ST[4] - 0.5, 0.85, inOut);
    return {x: mix(X.mine + 40, WIDE.x, p) + 40 * k(t, ST[4] + 0.3, 1.2, inOut), y: mix(860, WIDE.y, p), z: zl(0.9, WIDE.z, p)};
  }
  if (t < fallAt - 0.1) {   // fly down to the road; drift right with the runner
    const p = k(t, ST[5] - 0.2, 1.0, inOut);
    return {x: mix(WIDE.x + 40, ROADV.x, p) + 200 * k(t, T.escape, 1.1, inOut), y: mix(WIDE.y, ROADV.y, p), z: zl(WIDE.z, ROADV.z, p)};
  }
  if (t < T.restores - 0.35) {const p = k(t, fallAt - 0.1, 0.8, inOut); return {x: mix(ROADV.x + 200, KNEEV.x, p), y: mix(ROADV.y, KNEEV.y, p), z: zl(ROADV.z, KNEEV.z, p)};}
  if (t < rise8) {   // push in on the scale of his heart
    const p = k(t, T.restores - 0.35, 0.6, inOut);
    return {x: mix(KNEEV.x, chestW[0] + 60, p), y: mix(KNEEV.y, chestW[1] + 20, p), z: zl(KNEEV.z, 1.6, p)};
  }
  if (t < ST[9] - 0.2) {const p = k(t, rise8, 1.0, inOut); return {x: mix(chestW[0] + 60, SKYV.x, p), y: mix(chestW[1] + 20, SKYV.y, p), z: zl(1.6, SKYV.z, p)};}
  if (t < ST[10] - 0.35) {const p = k(t, ST[9] - 0.2, 1.2, inOut); return {x: mix(SKYV.x, SKYV2.x, p), y: mix(SKYV.y, SKYV2.y, p), z: zl(SKYV.z, SKYV2.z, p)};}
  if (t < ST[11] - 0.3) {const p = k(t, ST[10] - 0.35, 0.9, inOut); return {x: mix(SKYV2.x, WIDE2.x, p), y: mix(SKYV2.y, WIDE2.y, p), z: zl(SKYV2.z, WIDE2.z, p)};}
  const p = k(t, ST[11] - 0.3, 1.1, inOut);   // fly down to the prayer; slow push-in
  return {x: mix(WIDE2.x, PRAYV.x, p), y: mix(WIDE2.y, PRAYV.y, p), z: zl(WIDE2.z, PRAYV.z, p) * (1 + 0.06 * k(t, ST[11] + 0.6, 4, inOut))};
};

// balance pan surface (world), d = -1 left / +1 right
const panAt = (x: number, y: number, s: number, tilt: number, d: number) => {const a = (tilt * Math.PI) / 180; return [x + d * 170 * Math.cos(a) * s, y + d * 170 * Math.sin(a) * s + 150 * s];};

export const B05: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second becomes frame 1 (seamless loop)
  const m = moodAt(t, [[0, 'dawn'], [ST[1] - 0.2, 'dusk'], [ST[4] - 0.3, 'gold'], [ST[5] - 0.1, 'dusk'], [T.scale7, 'gold'], [ST[11] - 0.3, 'night'], [ST[12] - 0.25, 'dawn']]);
  const night = win(t, ST[11] - 0.5, ST[12], 0.6, 0.6);
  let cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  if (loopIn > 0) cam = {x: mix(cam.x, hx, loopIn), y: mix(cam.y, 960, loopIn), z: mix(cam.z, 1, loopIn)};
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y);
  const chest = chestAt(hx, H0.pose, H0.s, H0.y);
  const R0 = runner(t), Rp = runner(t - 1 / 30), Rpp = runner(t - 2 / 30);
  const rHand = (() => {const j = figureJoints(R0.pose); return [R0.x + j.AR.hand[0] * HS, GROUND + (j.hipY + j.AR.hand[1]) * HS];})();

  // sun
  const sunO = (1 - k(t, ST[1] - 0.4, 0.6)) + win(t, ST[4] - 0.4, ST[5] - 0.1, 0.5, 0.5) + win(t, T.scale7, ST[11] - 0.3, 0.6, 0.6) + k(t, ST[12] - 0.25, 0.8);
  const sunPos = t < ST[3] ? [X.start + 300, 1300] : t < ST[6] ? [1900, GROUND - 420] : t < ST[12] - 0.3 ? [X.sky + 520, GROUND - 420] : [X.road + 320, 1300];

  // 0 the small balance, the sack
  const hsIn = k(t, T.warn - 0.35, 0.32, (q) => clamp(q) * clamp(q));
  const hsBounce = (() => {const l = t - (T.warn - 0.03); return l > 0 && l < 0.25 ? 14 * Math.sin((l / 0.25) * Math.PI) : 0;})();
  const hsTilt = 16 * k(t, T.warn - 0.1, 0.4, outBack) * (1 - k(t, T.isnt + 0.15, 0.6, outBack));
  const hsY = GROUND - 300 * 0.7 - (1 - outCubic(hsIn)) * 900 + hsBounce;
  const lost0 = k(t, T.lost0 - 0.1, 0.35);
  const rise0 = k(t, T.isnt - 0.2, 0.45, inOut);
  const pan0 = panAt(X.hs, hsY, 0.7, hsTilt, -1);
  const sack0In = outBack(k(t, T.isnt + 0.2, 0.4, (q) => q));
  // 1 the great balance
  const bigIn = k(t, ST[1] + 0.55, 0.9, outCubic);
  const bigTilt = 9 * Math.sin((t - T.recomp) * 4) * win(t, T.recomp - 0.1, ST[2] + 0.6, 0.2, 0.6);
  // 2 MINE tags
  const tagP = (a: number) => k(t, a - 0.1, 0.4, (q) => q);
  const tagF = (a: number) => k(t, a, 0.9, (q) => q);
  // 3 the light
  const column = win(t, ST[3] - 0.2, ST[4] - 0.25, 0.4, 0.5);
  // 5–6 the road
  const bagHere = t < T.escape - 0.02;
  const byO = win(t, ST[5] - 0.1, ST[7] - 0.2, 0.4, 0.4);
  const outlineO = t < T.escape ? 0 : 1 - k(t, rise8 + 0.4, 0.4);
  const rainO = win(t, ST[6] - 0.15, T.scale7 + 0.3, 0.3, 0.4);
  // 7 the scale of the heart (and again in 11)
  const hScaleO = win(t, T.restores - 0.25, rise8 + 0.2, 0.25, 0.3) + win(t, T.reach11 - 0.3, ST[12] - 0.1, 0.3, 0.4);
  const hTilt = t < ST[11] ? 26 * (1 - k(t, T.scale7, 0.8, outBack)) : 22 * k(t, T.reach11 - 0.2, 0.4, outBack) * (1 - k(t, T.right11 - 0.15, 0.7, outBack));
  // 8–9 the balance in the sky, the key and the crown
  const skyIn = k(t, ST[8] - 0.35, 0.8, outCubic), skyO = t < ST[8] - 0.35 ? 0 : 1 - k(t, ST[11] - 0.2, 0.5);
  const skyY = mix(GROUND - 1700, GROUND - 1100, skyIn);
  const skyPan = panAt(X.sky, skyY, 1, 0, -1);
  const up8 = k(t, rise8 + 0.05, 0.75, inOut);
  const sack8In = outBack(k(t, T.lost8 - 0.15, 0.4, (q) => q));
  const keyP = k(t, T.owner - 0.35, 0.6, outCubic), crownP = k(t, T.sov - 0.35, 0.6, outCubic);
  const joinP = k(t, T.sov + 0.35, 0.5, inOut);
  const kcO = t < T.owner - 0.35 ? 0 : 1 - k(t, ST[11] - 0.3, 0.5);
  const kcGlow = 0.3 + 0.7 * joinP;
  // 10 the dome
  const domeP = k(t, ST[10] - 0.1, 1.1, inOut), domeO = 1 - k(t, ST[11] - 0.1, 0.5);
  // 11 the mat; 13 the small glowing balance
  const matP = k(t, ST[11] - 0.25, 0.5, outBack);
  const sb13 = k(t, ST[13] + 0.3, 0.6, outCubic), sb13O = t < ST[13] + 0.3 ? 0 : 1 - k(t, ST[14] - 0.1, 0.35);
  const sbY = mix(GROUND - 900, GROUND - 640, sb13);

  // question pictures
  const qPop = (w: string) => outBack(k(t, wt(14, w) - 0.12, 0.4, (q) => q));
  const qOut = k(t, ST[16] - 0.15, 0.4, inOut);
  const qBob = (n: number) => 10 * Math.sin(t * 4 + n * 1.3) * win(t, ST[15] - 0.1, ST[16], 0.3, 0.3);

  // ---------------- the phrase (screen space) ----------------
  let A = {enter: [-1, -1, -1], y: 760, scale: 1, glow: 0.2, out: k(t, ST[1] - 0.3, 0.55), o: 1,
    swell: VW.map((_, i) => (i === 0 ? 0.1 : 0.06) * win(t, 0, wt(0, 'not'), 0.12, 0.4))};
  if (t >= ST[4] - 0.4 && t < ST[12] - 0.3) {
    const we = L[4].words.map((w) => w[1] - 0.1);
    A = {enter: we, y: 720, scale: 1.05, glow: 0.3 + 0.7 * k(t, we[2], 0.9), out: k(t, ST[5] - 0.3, 0.5), o: 1,
      swell: we.map((e, i) => 0.1 * win(t, e + 0.05, e + 0.7, 0.15, 0.45) * (i === 0 ? 1 : 0.8))};
  } else if (t >= ST[12] - 0.3) A = {...A, o: 0};
  const cbE = L[12].words.map((w) => w[1] - 0.08);
  const cbOut = k(t, ST[13] + 0.05, 0.45);
  const cbSw = 0.12 * win(t, cbE[2], cbE[2] + 0.8, 0.15, 0.5);

  // ---------------- end card ----------------
  const endO = k(t, ST[16] - 0.2, 0.4) * (1 - loopIn);
  const QP = [{w: 'account', label: 'THE ACCOUNT'}, {w: 'right', label: 'A LOST RIGHT'}];

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(sunO)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <defs><clipPath id="b05above"><rect x={-4000} y={-6000} width={14000} height={6000 + GROUND} /></clipPath></defs>
          {/* 10 the dome (behind everything on the road) */}
          {domeO > 0 && domeP > 0 && <g opacity={domeO}><circle cx={X.dome} cy={GROUND - 600} r={1300} fill={C.sun} opacity={0.12 * domeP} /></g>}
          <Ground m={m} />
          {/* 3 the column of light */}
          {column > 0 && <g opacity={column}>
            <defs><linearGradient id="b05col" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4dc" stopOpacity={0} /><stop offset="0.3" stopColor="#fff4dc" stopOpacity={0.55} /><stop offset="1" stopColor="#fff1d2" stopOpacity={0.45} /></linearGradient></defs>
            <path d={`M${X.mine - 200} 300 L${X.mine + 200} 300 L${X.mine + 520} ${GROUND} L${X.mine - 520} ${GROUND} Z`} fill="url(#b05col)" />
            {Array.from({length: 7}).map((_, n) => {const ph = ((t - ST[3]) * 0.45 + n / 7) % 1; return <circle key={n} cx={X.mine - 300 + n * 100 + 12 * Math.sin(t + n)} cy={mix(500, GROUND - 120, Math.max(0, ph))} r={8} fill={C.white} opacity={Math.sin(Math.PI * Math.max(0, ph)) * 0.8} />;})}
          </g>}
          {/* 1 the great balance (rises out of the ground) */}
          {bigIn > 0 && <g clipPath="url(#b05above)"><Scale x={X.bigS} y={GROUND - 450 + (1 - bigIn) * 700} s={1.5} tilt={bigTilt} ink={m.ink} glow={0.3 * win(t, ST[4] - 0.4, ST[5], 0.5, 0.5)} /></g>}
          {/* 2 his house and briefcase, tagged MINE */}
          <House x={X.house} s={0.9} ink={m.ink} />
          <Briefcase x={X.kase} y={GROUND} s={1.3} />
          <MineTag x={X.house + 110} y={GROUND - 172} s={1.1} p={tagP(T.owning)} fall={tagF(T.falls)} t={t} />
          <MineTag x={X.kase} y={GROUND - 172} s={1.1} p={tagP(T.anything)} fall={tagF(T.falls + 0.15)} t={t} />
          {/* 0 the mat, the sack, the small balance */}
          <Mat x={X.start} />
          <Sack x={X.bag0} y={GROUND} s={0.55} lost={lost0} ink={m.ink} />
          {hsIn > 0 && <Scale x={X.hs} y={hsY} s={0.7} tilt={hsTilt} ink={m.ink} glow={0.6 * sack0In} />}
          {rise0 > 0 && rise0 < 1 && <Rise x={mix(X.bag0, pan0[0], rise0)} y={mix(GROUND - 60, pan0[1] - 40, rise0) - 120 * Math.sin(Math.PI * rise0)} r={16} />}
          {sack0In > 0 && <Sack x={pan0[0]} y={pan0[1]} s={0.36 * sack0In} glow={0.7} />}
          {/* 5–6 the road: his sack, the two who look away, the dashed outline */}
          {bagHere && <Sack x={X.bag} y={GROUND} s={0.55} o={k(t, ST[4] - 0.4, 0.5)} ink={m.ink} />}
          {outlineO > 0 && <Sack x={X.bag} y={GROUND} s={0.55} lost={1} o={outlineO * (1 - up8)} ink={m.ink} />}
          {byO > 0 && <><Figure x={X.by1} pose={{...P.stand, head: -8}} s={HS * 0.95} c={C.teal} o={byO} flip /><Figure x={X.by2} pose={{...P.think, head: -6}} s={HS * 0.92} c={C.teal} o={byO} flip /></>}
          <Rain t={t} xa={X.road - 520} xb={X.road + 520} y0={GROUND - 1000} o={rainO} />
          {/* 8–9 the balance in the sky; the right rises into its pan; the key and the crown */}
          {skyO > 0 && <Scale x={X.sky} y={skyY} s={1} tilt={0} o={skyO} glow={0.4 + 0.5 * sack8In} ink={C.ink} />}
          {up8 > 0 && up8 < 1 && <Rise x={mix(X.bag, skyPan[0], up8)} y={mix(GROUND - 60, skyPan[1] - 50, up8)} r={18} />}
          {sack8In > 0 && skyO > 0 && <Sack x={skyPan[0]} y={skyPan[1]} s={0.5 * sack8In} glow={0.8} o={skyO} />}
          {kcO > 0 && <>
            {joinP > 0 && <circle cx={X.sky} cy={skyY - 160} r={150 * joinP} fill={C.sun} opacity={0.55 * joinP * kcO} />}
            <Key x={mix(X.sky - 900, X.sky - 110, keyP)} y={skyY - 150} s={1.3} rot={-10 * (1 - keyP)} o={kcO * clamp(keyP * 3)} glow={kcGlow} />
            <Crown x={mix(X.sky + 900, X.sky + 120, crownP)} y={skyY - 100} s={1.1} rot={10 * (1 - crownP)} o={kcO * clamp(crownP * 3)} glow={kcGlow} />
          </>}
          {/* 10 the dome over the whole road */}
          {domeO > 0 && <Dome x={X.dome} r={1450} p={domeP} o={domeO} />}
          {/* 11 the prayer mat */}
          <Mat x={X.road} p={matP} o={t < ST[11] - 0.25 ? 0 : 1} />
          {/* 13 the small glowing balance with the sack in its pan */}
          {sb13O > 0 && <><Scale x={X.road + 330} y={sbY} s={0.55} o={sb13O} glow={0.8} ink={m.ink} />
            <Sack x={panAt(X.road + 330, sbY, 0.55, 0, -1)[0]} y={panAt(X.road + 330, sbY, 0.55, 0, -1)[1]} s={0.3} glow={0.7} o={sb13O} /></>}
          {/* the runner (teal) and the sack he carries */}
          {R0.o > 0 && <>
            {t < T.esc10 + 0.1 && <><Figure x={Rpp.x} pose={Rpp.pose} s={HS} c={C.teal} o={0.1 * R0.o} flip={Rpp.flip} /><Figure x={Rp.x} pose={Rp.pose} s={HS} c={C.teal} o={0.22 * R0.o} flip={Rp.flip} /></>}
            <Figure x={R0.x} pose={R0.pose} s={HS} c={C.teal} o={R0.o} flip={R0.flip} />
            {!bagHere && <Sack x={rHand[0] + 10} y={rHand[1] + 70} s={0.42} rot={-8} o={R0.o} ink={m.ink} />}
          </>}
          {/* motion trail */}
          {speed > 9 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={m.ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={m.ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={m.ink} flip={H0.flip} />
          {hScaleO > 0 && <Scale x={chest[0] + 95} y={chest[1] - 60} s={0.32} tilt={hTilt} o={clamp(hScaleO)} glow={0.6 * (1 - Math.abs(hTilt) / 26)} ink={C.ink} />}
        </g>
        {/* 14–15 the two choices (screen space) */}
        {t > wt(14, 'account') - 0.15 && qOut < 1 && QP.map((q, n) => {const p = qPop(q.w); if (p <= 0) return null; const cx = 360 + n * 360, cy = 800 + qBob(n);
          return <g key={n} opacity={clamp(p * 2) * (1 - qOut)} transform={`translate(${cx} ${cy}) scale(${p * (1 - 0.3 * qOut)})`}>
            <circle r={115} fill={C.white} stroke={m.ink} strokeWidth={6} />
            {n === 0 && <Scale x={0} y={-58} s={0.36} />}
            {n === 1 && <Sack x={0} y={52} s={0.62} lost={0.55} />}
            <text y={162} textAnchor="middle" fontFamily={FT.enB} fontSize={26} letterSpacing={3} fill={m.ink}>{q.label}</text>
          </g>;})}
      </svg>

      <PhraseWords words={VW} enter={A.enter} t={t} y={A.y} size={104} scale={A.scale} glow={A.glow} out={A.out} o={A.o * (1 - loopIn)} font={FT.quran} swell={A.swell} stroke={1.2} />
      {loopIn > 0 && <PhraseWords words={VW} enter={[-1, -1, -1]} t={t} y={760} size={104} glow={0.2} o={loopIn} font={FT.quran} stroke={1.2} />}
      {t > ST[12] - 0.2 && <PhraseWords words={VW} enter={cbE} t={t} y={760} size={116} glow={0.35 + cbSw * 4} out={cbOut} font={FT.quran} swell={[cbSw * 0.6, cbSw * 0.6, cbSw]} o={1 - loopIn} stroke={1.4} />}

      <SeriesLabel text="MY PRAYER · 05" o={1 - endO * 0.6} c={night > 0.5 ? '#8e98ad' : C.mute} />
      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={1 - loopIn} size={50} top={300} ink={m.cap} inkAr={m.capAr} quranParts={[VERSE]} />
      {loopIn > 0 && <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} force={0} o={loopIn} size={50} top={300} ink={C.ink} inkAr="#4a4540" quranParts={[VERSE]} />}
      {endO > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: endO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
