import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b12.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, outCubic, loadFonts,
  Figure, P, lerpPose, Pose, headAt, chestAt, figureJoints, Captions, SeriesLabel, Heart, Gift, Star, Cloud, Rain, Sprout, RoadGlow,
  Mat, Padlock, PraiseWaves, hillAt, moodAt, Sky, Ground, Cam, camTransform, stroll, settle, PhraseWords,
} from './kit';

// =====================================================================================
// Track B · 12 · سَمِعَ اللهُ لِمَنْ حَمِدَهُ · رَبَّنَا وَلَكَ الْحَمْدُ (Sami'a Allahu liman hamidah · Rabbana wa laka al-hamd), kit v2
// From "My Prayer" by Yasser Fares, Ch.7 "Rising: Standing in Praise after Humility", printed p.42–43
// ("You rise from bowing saying: Sami'a Allahu liman hamidah - Allah hears the one who praises Him. Then … you say: Rabbana
// wa laka al-hamd - Our Lord, to You belongs all praise. Hearing here is more than the fact that no sound is hidden from Allah.
// The words carry the meaning of hearing with acceptance and response: Allah hears the praise of the one who praises Him and
// rewards it. … Praise Him for what He has given and what He has withheld … Praise in ease comes easily to the self; praise in
// trial requires a heart that knows the wisdom of its Lord is wider than its own limited vision. You stand upright after
// bending, as though learning that the one who humbles himself before Allah is raised by Him …")
// Hook (hookscore 78.0 → 81.6, 3 rounds): "Sami'a Allahu liman hamidah isn't only "Allah hears." Your praise never goes unanswered."
// Phrase Arabic: trackb/phrases.json "rafa" and "tahmid" only. Not Qur'an: no verse window (music may play).
//
// WORLD (one road, x): 540 the first mat (hook, lines 1–3) · he walks to 1100: the GIFT (what He gave) drops at 1250 ·
//   he steps to 1360: the LOCKED gift (what He withheld) drops at 1520 · line 5 at 1360 (sprouts, sun) · he walks to 1900:
//   the storm cloud and rain over 1900 (the trial) · beyond it the road runs on to 3500 (lit road, sprouts at 2500–3100,
//   a rising sun at 3100): only seen in the pull-back · the night mat at 1900 (lines 7–9) · a hill rises under him at 1900
//   (raised by Him) · question at 1900.
// MOODS: dawn (hook) → gold (accepted, rewarded) → dawn (Rabbana wa laka al-hamd) → gold (gave) → dusk (withheld) →
//   gold (ease) → dusk (trial) → gold (His wisdom is wider: the pull-back) → night (next prayer; raised) → gold (callback) → dawn.
//
// STORYBOARD (line → picture → what it says)
//  0  hook → dawn; frame 1: he stands on the mat just rising from the bow, the phrase large in Arabic, the hook caption; he
//        straightens (first motion); on "Allah hears" orange praise-waves rise from him into the sky; on "unanswered" a warm
//        column of light comes down onto him and his heart glows                    → praise goes up, an answer comes down
//  1  "Rising from the bow, you say: Allah hears the one who praises Him." → on "bow" he bends into ruku', on "say" he rises;
//        the phrase drops in word by word as he says it; slow PUSH-IN                → the words said while rising
//  2  "More than hearing: He accepts your praise, and rewards it." → gold; small pull-back; on "hearing" سَمِعَ swells; waves
//        rise; on "accepts" the sun above flares as the waves reach it; on "rewards" small stars fall softly around him and he
//        opens his hands                                                            → heard with acceptance and reward
//  3  "Then you say: Our Lord, to You belongs all praise." → dawn; gentle push-in; رَبَّنَا وَلَكَ الْحَمْدُ drops in word by word
//  4  "Praise Him for what He gave, and for what He withheld." → he walks right (trail, planted feet); on "gave" a gift drops,
//        bounces and glows (gold), he reaches; he steps on; on "withheld" a grey gift with a padlock drops (dusk), he thinks
//  5  "Praise in ease is easy." → gold; sprouts pop up; he throws both arms up                → easy praise
//  6  "A trial needs a heart that knows His wisdom is wider than your view." → dusk; he walks into a storm cloud and rain at
//        1900 and grows small; on "heart" his heart glows; on "knows" a dashed circle (his view) draws around him; on "wider"
//        BIG PULL-BACK (zoom ≈ 0.3): gold, the circle and the storm are tiny; the road runs on, lit, past sprouts to a rising sun
//                                                                                   → His wisdom sees what your view cannot
//  7  "Next prayer, as you rise, praise Him for something He withheld." → night; back in; a mat unrolls; on "prayer" he bows,
//        on "rise" he rises; on "withheld" the locked gift appears beside him; on "praise" waves rise   → the practice
//  8  "The one who humbles himself before Allah is raised by Him." → PUSH-IN; on "humbles" he bows low; on "raised" a hill grows
//        under his feet and lifts him; a column of light                               → raised by Him
//  9  "Sami'a Allahu liman hamidah: He hears that praise too." → gold; the phrase drops in word by word, climbs and glows; on
//        "hears" waves rise from him and a soft light answers; his heart glows        → the callback
// 10  END QUESTION → two pictures pop as named: GAVE (an open, glowing gift), WITHHELD (a grey gift with a padlock); he thinks
// 11  "One word below." → the pictures bob
// 12–13 end card → series promise + follow + book line; he bends a little; the last half second returns to the frame-1
//        picture (on the mat, rising, the phrase large, the hook caption) for the loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const PH = ['سَمِعَ', 'اللهُ', 'لِمَنْ', 'حَمِدَهُ'];   // trackb/phrases.json: rafa, entered word by word
const PH2 = ['رَبَّنَا', 'وَلَكَ', 'الْحَمْدُ'];       // trackb/phrases.json: tahmid
const PHS = PH.join(' '), PH2S = PH2.join(' ');

const AR = [
  `${PHS} ليست فقط «اللهُ يسمع». حمدُك لا يبقى بلا جواب.`, `وأنت ترفع من الركوع تقول: ${PHS}.`, 'أكثرُ من مجرّد السمع: إنه يقبل حمدك، ويجزيك عليه.',
  `ثم تقول: ${PH2S}.`, 'احمده على ما أعطى، وعلى ما منع.', 'الحمدُ في الرخاء سهل.',
  'أمّا البلاء فيحتاج قلبًا يعلم أنّ حكمته أوسعُ من نظرك.', 'في صلاتك القادمة، وأنت ترفع، احمده على شيءٍ منعه عنك.',
  'الذي يتواضع أمام الله، يرفعه الله.', `${PHS}: يسمع هذا الحمد أيضًا.`, 'ما الأصعب أن تحمده عليه: ما أعطى، أم ما منع؟',
  'كلمة واحدة في التعليقات.', 'كلَّ يوم، عبارةٌ من صلاتك.', 'تابعنا للعبارة القادمة.',
];
const KEY_EN = [['sami', 'allahu', 'liman', 'hamidah', 'unanswered'], ['allah', 'the', 'who', 'him'], ['accepts', 'rewards'], ['our', 'to', 'all'],
  ['gave', 'withheld'], ['ease', 'easy'], ['trial', 'heart', 'wider'], ['rise', 'praise', 'withheld'], ['humbles', 'raised'],
  ['sami', 'allahu', 'liman', 'hamidah', 'hears'], ['gave', 'withheld'], ['word'], ['every', 'day'], ['follow']];
const KEY_AR = [[PHS, 'بلا جواب'], [PHS], ['يقبل', 'ويجزيك'], [PH2S], ['أعطى', 'منع'], ['الرخاء', 'سهل'], ['البلاء', 'قلبًا', 'أوسعُ'],
  ['ترفع', 'احمده', 'منعه'], ['يتواضع', 'يرفعه'], [PHS, 'يسمع'], ['أعطى', 'منع'], ['كلمة'], ['كلَّ يوم'], ['تابعنا']];

const HS = 1.35;
const X = {mat: 540, w4: 1100, gift: 1250, w4b: 1360, lock: 1520, trial: 1900, sun: 3100};
const HILL_H = 170;

// poses
const RISE0: Pose = lerpPose(P.stand, P.ruku, 0.3);                      // frame 1: just coming up from the bow
const UP: Pose = {...P.stand, head: -16};
const OPEN: Pose = {...P.dua, head: -14};                                // hands open, receiving
const SMALLR: Pose = {...P.small, head: 26};

const T = {
  hears0: L[0].words[6][1] - 0.05, unans: wt(0, 'unanswered'), bow1: wt(1, 'bow'), say1: wt(1, 'say'), hearing: wt(2, 'hearing'),
  accepts: wt(2, 'accepts'), rewards: wt(2, 'rewards'), gave: wt(4, 'gave'), withheld: wt(4, 'withheld'), ease: wt(5, 'ease'),
  heart6: wt(6, 'heart'), knows: wt(6, 'knows'), wider: wt(6, 'wider'), prayer7: wt(7, 'prayer'), rise7: wt(7, 'rise'), praise7: wt(7, 'praise'),
  wh7: wt(7, 'withheld'), humbles: wt(8, 'humbles'), raised: wt(8, 'raised'), hears9: wt(9, 'hears'), gaveQ: wt(10, 'gave'), whQ: wt(10, 'withheld'),
};
const W4a = ST[4] - 0.2, W4b = T.gave - 0.1, W4c = T.gave + 0.45, W4d = T.withheld - 0.05;
const W6a = ST[6] - 0.3, W6b = T.heart6 - 0.05;
const hillP = (t: number) => k(t, T.raised - 0.2, 0.9, outBack) * (1 - k(t, ST[10] - 0.1, 0.8, inOut));
const hill = (t: number) => hillAt(X.trial, 520, HILL_H * hillP(t));

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.mat, pose: Pose = P.stand; const flip = false;
  if (t < ST[1] - 0.3) {   // hook: rises from the bow (first motion), then looks up as the praise rises
    pose = settle(RISE0, P.stand, t, 0.08, 0.6);
    if (t > T.hears0) pose = settle(P.stand, UP, t, T.hears0, 0.5);
  } else if (t < ST[2] - 0.15) {   // bows on "bow", rises on "say"
    pose = t < T.say1 - 0.15 ? settle(UP, P.ruku, t, T.bow1 - 0.4, 0.55) : settle(P.ruku, P.stand, t, T.say1 - 0.15, 0.55);
  } else if (t < ST[3] - 0.15) {   // looks up; opens his hands to receive
    pose = t < T.rewards - 0.15 ? settle(P.stand, UP, t, T.accepts - 0.3, 0.5) : settle(UP, OPEN, t, T.rewards - 0.15, 0.5);
  } else if (t < W4a) {
    pose = settle(OPEN, {...P.stand, head: -6}, t, ST[3] - 0.15, 0.5);
  } else if (t < ST[5] - 0.15) {   // walks to the gift, reaches; steps on; looks at the locked gift
    if (t < W4b) {const w = stroll(t, W4a, W4b, X.mat, X.w4, P.stand, HS); x = w.x; pose = w.pose;}
    else if (t < W4c) {x = X.w4; pose = settle(P.stand, P.reach, t, W4b, 0.45);}
    else {const w = stroll(t, W4c, W4d, X.w4, X.w4b, P.stand, HS); x = w.x; pose = w.pose;
      if (t > W4d) pose = settle(P.stand, P.think, t, W4d, 0.5);}
  } else if (t < W6a) {   // praise in ease: arms up
    x = X.w4b; pose = settle(P.think, P.rejoice, t, ST[5] - 0.15, 0.5);
  } else if (t < ST[7] - 0.2) {   // walks into the storm, grows small; looks up at the reveal
    if (t < W6b) {const w = stroll(t, W6a, W6b, X.w4b, X.trial, P.stand, HS); x = w.x; pose = w.pose;}
    else {x = X.trial; pose = settle(P.stand, SMALLR, t, W6b, 0.5); if (t > T.wider - 0.2) pose = settle(SMALLR, P.lookup, t, T.wider - 0.2, 0.6);}
  } else if (t < ST[8] - 0.1) {   // next prayer: bows, rises, praises
    x = X.trial; pose = settle(P.lookup, P.stand, t, ST[7] - 0.2, 0.5);
    if (t > T.prayer7 - 0.25) pose = settle(P.stand, P.ruku, t, T.prayer7 - 0.25, 0.55);
    if (t > T.rise7 - 0.2) pose = settle(P.ruku, P.stand, t, T.rise7 - 0.2, 0.55);
    if (t > T.praise7 - 0.1) pose = settle(P.stand, UP, t, T.praise7 - 0.1, 0.5);
  } else if (t < ST[9] - 0.1) {   // humbles himself (bows low), then is raised
    x = X.trial; pose = settle(UP, P.ruku, t, T.humbles - 0.15, 0.6);
    if (t > T.raised - 0.3) pose = settle(P.ruku, UP, t, T.raised - 0.3, 0.6);
  } else if (t < ST[10] - 0.1) {   // callback: looks up; opens his hands when "He hears"
    x = X.trial; pose = t < T.hears9 - 0.15 ? UP : settle(UP, OPEN, t, T.hears9 - 0.15, 0.5);
  } else if (t < ST[13] - 0.1) {   // the question: thinks
    x = X.trial; pose = settle(OPEN, P.think, t, ST[10] - 0.1, 0.55);
  } else {   // back to the frame-1 picture: bends a little, as if just rising from the bow
    x = X.trial; pose = settle(P.think, RISE0, t, ST[13] - 0.1, 0.7);
  }
  pose = {...pose, lean: pose.lean + 0.9 * Math.sin(t * 1.7)};   // breathing
  return {x, y: hill(t)(x), pose, s: HS, flip};
};
const hero = (t: number): Hero => {
  const h = heroRaw(t), lag = heroRaw(t - 0.08);
  return {...h, pose: {...h.pose, head: mix(h.pose.head, lag.pose.head, 0.5)}};   // the head follows a beat late
};

// ---------------- camera ----------------
const zl = (a: number, b: number, p: number) => Math.exp(mix(Math.log(a), Math.log(b), p));
type C3 = {x: number; y: number; z: number};
const go = (a: C3, b: C3, p: number): Cam => ({x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), z: zl(a.z, b.z, p)});
const at = (x: number, gy: number, z: number, sy = 1440): C3 => ({x, y: gy - (sy - 960) / z, z});
const HOOKV = at(X.mat + 30, GROUND, 1), PUSH1 = at(X.mat + 30, GROUND, 1.18, 1500), UPV = at(X.mat + 30, GROUND, 0.78, 1440);
const RABV = at(X.mat + 30, GROUND, 1.06, 1470), G4 = at(1160, GROUND, 0.76, 1420), G4B = at(1400, GROUND, 0.8, 1430), G5 = at(1400, GROUND, 0.88, 1440);
const TRIALV = at(X.trial + 20, GROUND, 0.95, 1440), TRIALIN = at(X.trial + 20, GROUND, 1.08, 1460), WIDE = at(2550, GROUND, 0.3, 1260);
const NIGHTV = at(X.trial + 20, GROUND, 0.95, 1440), PRAYIN = at(X.trial + 10, GROUND - HILL_H * 0.6, 1.18, 1500);
const CBV = at(X.trial + 20, GROUND - HILL_H * 0.8, 0.9, 1440), QV = at(X.trial, GROUND, 0.88, 1440);
const camAtT = (t: number): Cam => {
  if (t < ST[1]) return {...HOOKV, z: 1 + 0.02 * k(t, 0, ST[1], (q) => q)};
  if (t < ST[2] - 0.2) return go({...HOOKV, z: 1.02}, PUSH1, k(t, ST[1], ST[2] - ST[1], inOut));               // PUSH-IN on the phrase
  if (t < ST[3] - 0.2) return go(PUSH1, UPV, k(t, ST[2] - 0.2, 1.2, inOut));                                     // up to the sky
  if (t < W4a) return go(UPV, RABV, k(t, ST[3] - 0.2, 1.0, inOut));
  if (t < W4c) return go(RABV, G4, k(t, W4a, 1.4, inOut));
  if (t < ST[5] - 0.1) return go(G4, G4B, k(t, W4c, 0.9, inOut));
  if (t < W6a) return go(G4B, G5, k(t, ST[5] - 0.1, ST[6] - ST[5], inOut));
  if (t < T.wider - 0.35) return t < W6b + 0.3 ? go(G5, TRIALV, k(t, W6a, W6b - W6a + 0.3, inOut)) : go(TRIALV, TRIALIN, k(t, W6b + 0.3, T.wider - W6b - 0.65, inOut));
  if (t < ST[7] - 0.2) return go(TRIALIN, WIDE, k(t, T.wider - 0.35, 1.4, inOut));                               // BIG PULL-BACK: wider than your view
  if (t < ST[8] - 0.1) return go(WIDE, NIGHTV, k(t, ST[7] - 0.2, 1.1, inOut));
  if (t < ST[9] - 0.1) return go(NIGHTV, PRAYIN, k(t, ST[8] - 0.1, ST[9] - ST[8], inOut));                        // PUSH-IN: raised by Him
  if (t < ST[10] - 0.1) return go(PRAYIN, CBV, k(t, ST[9] - 0.1, 1.0, inOut));
  return go(CBV, QV, k(t, ST[10] - 0.1, 0.9, inOut));
};

// light column (world)
const Column: React.FC<{x: number; top: number; bottom: number; w0: number; w1: number; o: number; t: number; id: string}> = ({x, top, bottom, w0, w1, o, t, id}) => o <= 0.001 ? null : (
  <g opacity={o}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4dc" stopOpacity={0} /><stop offset="0.3" stopColor="#fff4dc" stopOpacity={0.55} /><stop offset="1" stopColor="#fff1d2" stopOpacity={0.45} /></linearGradient></defs>
    <path d={`M${x - w0} ${top} L${x + w0} ${top} L${x + w1} ${bottom} L${x - w1} ${bottom} Z`} fill={`url(#${id})`} />
    {Array.from({length: 6}).map((_, n) => {const ph = (t * 0.45 + n / 6) % 1; return <circle key={n} cx={x - w1 * 0.6 + n * w1 * 0.24 + 10 * Math.sin(t + n)} cy={mix(top + 300, bottom - 120, ph)} r={7} fill={C.white} opacity={Math.sin(Math.PI * ph) * 0.8} />;})}
  </g>
);
const LockedGift: React.FC<{x: number; y: number; s: number; o?: number; ink?: string}> = ({x, y, s, o = 1, ink = C.ink}) => s <= 0.001 ? null : (
  <g opacity={o}><Gift x={x} y={y} s={s} c="#a7adb3" /><Padlock x={x} y={y - 52 * s} s={0.9 * s} ink={ink} /></g>
);

export const B12: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second becomes frame 1 (seamless loop)
  const m = moodAt(t, [[0, 'dawn'], [ST[2] - 0.1, 'gold'], [ST[3] - 0.1, 'dawn'], [T.gave - 0.1, 'gold'], [T.withheld - 0.1, 'dusk'], [ST[5] - 0.1, 'gold'],
    [ST[6] - 0.2, 'dusk'], [T.wider - 0.1, 'gold'], [ST[7] - 0.15, 'night'], [ST[9] - 0.1, 'gold'], [ST[10] - 0.1, 'dawn']]);
  const night = win(t, ST[7] - 0.5, ST[9] + 0.05, 0.6, 0.6);
  let cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  if (loopIn > 0) {const f = HOOKV; const dx = hx - X.mat; cam = {x: mix(cam.x, f.x + dx, loopIn), y: mix(cam.y, f.y, loopIn), z: mix(cam.z, 1, loopIn)};}
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y) + Math.abs(H0.pose.lean - Hp.pose.lean) * 0.6;
  const head = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const chest = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);

  // sun: low behind the hills; the "wider" sun rises far down the road in the pull-back; the sky sun flares on "accepts"
  const wideSun = win(t, T.wider - 0.4, ST[7] + 0.2, 0.5, 0.5);
  const sunPos = wideSun > 0.01 ? [X.sun, mix(GROUND + 80, GROUND - 620, k(t, T.wider - 0.2, 1.6, inOut))] : t > ST[2] - 0.3 && t < ST[3] ? [X.mat + 330, GROUND - 900] : [cam.x + 330 / cam.z, cam.y + 140 / cam.z];
  const flare = win(t, T.accepts - 0.2, ST[3] - 0.1, 0.3, 0.5);

  // praise waves (from his head) and the answer coming down
  const wavesO = 1 - night * 0.2;
  const ans0 = win(t, T.unans - 0.25, ST[1] + 0.3, 0.35, 0.45);
  const ans9 = win(t, T.hears9 - 0.1, ST[10] + 0.1, 0.35, 0.5);
  const heartGlow = Math.max(ans0, ans9, win(t, T.heart6 - 0.1, T.wider, 0.3, 0.3), win(t, T.rewards - 0.1, ST[3] + 0.3, 0.3, 0.4));

  // 2 stars falling (reward)
  const starsO = win(t, T.rewards - 0.1, ST[3] + 0.9, 0.2, 0.5);
  const STARS = [[-260, 0], [-150, 0.25], [190, 0.1], [300, 0.35], [-60, 0.5], [90, 0.6]];

  // 4–5 the gift and the locked gift
  const drop = (t0: number, h = 520) => {const p = clamp((t - t0) / 0.4); const land = t - (t0 + 0.4);
    return {o: t > t0 ? 1 : 0, y: GROUND - (1 - p * p) * h - (land > 0 && land < 0.3 ? 16 * Math.sin((land / 0.3) * Math.PI) : 0)};};
  const thingsO = 1 - k(t, W6a + 0.4, 0.5);
  const g1 = drop(T.gave - 0.35), g2 = drop(T.withheld - 0.35);
  const giftGlow = k(t, T.gave + 0.1, 0.4) * (1 - 0.5 * k(t, T.withheld - 0.1, 0.4)) + win(t, ST[5] - 0.1, W6a, 0.3, 0.3) * 0.6;
  const sprouts = (i: number) => k(t, ST[5] - 0.05 + i * 0.18, 0.7, (q) => q) * thingsO;

  // 6 the trial: cloud and rain, his view circle, the road beyond
  const stormO = win(t, W6a + 0.2, ST[7] + 0.4, 0.5, 0.6);
  const cloudS = outBack(k(t, W6a + 0.2, 0.7, (q) => q)) * 1.0;
  const viewP = k(t, T.knows - 0.1, 0.6, inOut), viewO = win(t, T.knows - 0.15, ST[7] + 0.1, 0.2, 0.4);
  const beyond = k(t, T.wider - 0.25, 1.2, inOut) * (1 - k(t, ST[7] + 0.3, 0.6));
  const beyondSprout = (i: number) => k(t, T.wider + 0.1 + i * 0.15, 0.6, (q) => q) * (1 - k(t, ST[7] + 0.3, 0.6));

  // 7 the night mat, the locked gift beside him
  const matP = k(t, ST[7] - 0.2, 0.5, outBack), mat2O = (t < ST[7] - 0.2 ? 0 : 1) * (1 - k(t, ST[10] - 0.1, 0.5));
  const lock7 = outBack(k(t, T.wh7 - 0.2, 0.45, (q) => q)) * (1 - k(t, ST[8] + 0.2, 0.5));
  const col8 = win(t, T.raised - 0.3, ST[10] + 0.2, 0.4, 0.6);

  // the question
  const qPop = (w: number) => outBack(k(t, w - 0.12, 0.4, (q) => q));
  const qOut = k(t, ST[12] - 0.15, 0.4, inOut);
  const qBob = (n: number) => 10 * Math.sin(t * 4 + n * 1.3) * win(t, ST[11] - 0.1, ST[12], 0.3, 0.3);
  const QP = [{w: T.gaveQ, label: 'GAVE'}, {w: T.whQ, label: 'WITHHELD'}];

  // ---------------- the phrase (screen space) ----------------
  const hookOut = k(t, ST[1] - 0.35, 0.35);
  const e1 = L[1].words.slice(6, 10).map((w) => w[1] - 0.08);
  const sw1 = PH.map((_, i) => (i === 0 ? 0.14 : 0) * win(t, T.hearing - 0.1, T.hearing + 0.8, 0.15, 0.4));
  const out1 = k(t, T.accepts - 0.2, 0.5);
  const e3 = L[3].words.slice(3, 6).map((w) => w[1] - 0.08);
  const out3 = k(t, ST[4] + 0.1, 0.45);
  const e9 = L[9].words.slice(0, 4).map((w) => w[1] - 0.08);
  const climb9 = k(t, T.hears9 - 0.15, 0.9, inOut);
  const out9 = k(t, ST[10] + 0.05, 0.45);
  const endO = k(t, ST[12] - 0.2, 0.4) * (1 - loopIn);
  const phraseC = night > 0.5 ? C.accL : C.acc;
  const ink = m.ink;

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(1 - night) ** 3 * (1 + 0.4 * flare)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          {/* flare of the sky sun as the praise reaches it (2) */}
          {flare > 0 && <g opacity={flare}>{Array.from({length: 18}).map((_, n) => {const a = (n / 18) * Math.PI * 2 + t * 0.1; const r0 = 170, r1 = 330 + 40 * Math.sin(n * 2.3);
            return <line key={n} x1={sunPos[0] + Math.cos(a) * r0} y1={sunPos[1] + Math.sin(a) * r0} x2={sunPos[0] + Math.cos(a) * r1} y2={sunPos[1] + Math.sin(a) * r1} stroke={C.accL} strokeWidth={16} strokeLinecap="round" opacity={0.5} />;})}</g>}
          {/* the road beyond the storm (6, pull-back) */}
          {beyond > 0 && <g opacity={beyond}>{Array.from({length: 16}).map((_, n) => {const a = (n / 16) * Math.PI * 2 + t * 0.08; const r0 = 360, r1 = 900 + 120 * Math.sin(n * 2.1);
            return <line key={n} x1={sunPos[0] + Math.cos(a) * r0} y1={sunPos[1] + Math.sin(a) * r0} x2={sunPos[0] + Math.cos(a) * r1} y2={sunPos[1] + Math.sin(a) * r1} stroke={C.accL} strokeWidth={26} strokeLinecap="round" opacity={0.4} />;})}</g>}
          <Ground m={m} />
          <rect x={-4000} y={GROUND + 2390} width={13000} height={6000} fill={m.ground} />
          {beyond > 0 && <RoadGlow x0={X.trial + 330} x1={3500} p={beyond} o={beyond} />}
          {[2450, 2700, 2950, 3250].map((sx, i) => <Sprout key={sx} x={sx} p={beyondSprout(i)} h={190} c={ink} />)}
          {/* the hill that raises him (8) */}
          {hillP(t) > 0.001 && (() => {const y = hill(t); const pts: string[] = []; for (let x = X.trial - 520; x <= X.trial + 520; x += 20) pts.push(`${x},${y(x).toFixed(1)}`);
            return <g><path d={`M${X.trial - 520} ${GROUND} L${pts.join(' L')} L${X.trial + 520} ${GROUND} Z`} fill={m.ground2} /><path d={`M${pts.join(' L')}`} fill="none" stroke={ink} strokeOpacity={0.3} strokeWidth={3} /></g>;})()}
          {/* columns of light: the answer (0, 9) and raised (8) */}
          <Column x={X.mat + 10} top={GROUND - 950} bottom={GROUND} w0={90} w1={240} o={ans0} t={t} id="b12c0" />
          <Column x={X.trial + 10} top={GROUND - 1000} bottom={GROUND} w0={100} w1={260} o={Math.max(col8, ans9)} t={t} id="b12c8" />
          {/* 1st mat */}
          <Mat x={X.mat} w={340} o={1 - k(t, W4a + 0.5, 0.4)} />
          {/* 4–5 the gift, the locked gift, sprouts */}
          {thingsO > 0 && <g opacity={thingsO}>
            {g1.o > 0 && <Gift x={X.gift} y={g1.y} s={1.05} glow={giftGlow} />}
            {g2.o > 0 && <LockedGift x={X.lock} y={g2.y} s={1.05} ink={ink} />}
            {[1180, 1300, 1440, 1600].map((sx, i) => <Sprout key={sx} x={sx} p={sprouts(i)} h={110} c={ink} />)}
          </g>}
          {/* 6 the storm over him */}
          {stormO > 0 && <g opacity={stormO * (1 - beyond * 0.25)}>
            <Cloud x={X.trial + 10} y={GROUND - 760 + (1 - cloudS) * -200} s={cloudS * 0.95} t={t} />
            <Rain t={t} xa={X.trial - 200} xb={X.trial + 230} y0={GROUND - 640} o={stormO * (1 - night)} c="#59626d" />
          </g>}
          {/* 7–8 the night mat */}
          <Mat x={X.trial} p={matP} w={340} o={mat2O * (1 - hillP(t))} />
          {lock7 > 0.01 && <LockedGift x={X.trial + 250} y={GROUND} s={lock7 * 0.85} ink={ink} />}
          {/* his view: a dashed circle around him (6) */}
          {viewO > 0 && <g transform={`translate(${X.trial} ${GROUND - 170}) scale(${mix(0.55, 1, viewP)})`} opacity={viewO}>
            <circle r={300} fill={C.sun} opacity={0.12} /><circle r={300} fill="none" stroke={C.acc} strokeWidth={8} strokeDasharray="22 18" /></g>}
          {/* 2 stars falling around him */}
          {starsO > 0 && STARS.map(([dx, d], n) => {const p = clamp((t - T.rewards - d) / 0.9); if (p <= 0) return null;
            return <Star key={n} x={X.mat + 30 + dx} y={mix(GROUND - 900, GROUND - 40 - (n % 3) * 30, outCubic(p))} r={20} o={starsO} glow={0.6} />;})}
          {/* motion trail */}
          {speed > 8 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={ink} flip={H0.flip} />
          {heartGlow > 0.01 && <Heart x={chest[0]} y={chest[1]} r={16} o={heartGlow} glow={0.9} />}
          {/* praise rising from him: hook, line 1, line 2, line 7, line 9 */}
          <PraiseWaves x={head[0]} y={head[1] - 60} t={t} t0={T.hears0} t1={T.unans - 0.3} rise={120} life={1.2} o={wavesO} />
          <PraiseWaves x={head[0]} y={head[1] - 60} t={t} t0={e1[0]} t1={T.accepts - 0.2} rise={120} life={1.2} o={wavesO} />
          <PraiseWaves x={head[0]} y={head[1] - 60} t={t} t0={T.praise7} t1={ST[8] - 0.2} rise={240} life={1.4} o={1} c={C.accL} />
          <PraiseWaves x={head[0]} y={head[1] - 60} t={t} t0={e9[0]} t1={T.hears9 + 0.3} rise={110} life={1.2} o={1} />
          {/* the loop: the frame-1 mat under him again */}
          {loopIn > 0 && <Mat x={hx} w={340} o={loopIn} />}
        </g>
        {/* 10–11 the two choices (screen space) */}
        {t > T.gaveQ - 0.15 && qOut < 1 && QP.map((q, n) => {const p = qPop(q.w); if (p <= 0) return null; const cx = 340 + n * 400, cy = 800 + qBob(n);
          return <g key={n} opacity={clamp(p * 2) * (1 - qOut)} transform={`translate(${cx} ${cy}) scale(${p * (1 - 0.3 * qOut)})`}>
            <circle r={130} fill={C.white} stroke={ink} strokeWidth={6} />
            {n === 0 ? <Gift x={0} y={62} s={0.95} glow={0.8} /> : <LockedGift x={0} y={62} s={0.95} />}
            <text y={178} textAnchor="middle" fontFamily={FT.enB} fontSize={28} letterSpacing={3} fill={ink}>{q.label}</text>
          </g>;})}
      </svg>

      <PhraseWords words={PH} enter={PH.map(() => -1)} t={t} y={770} size={96} glow={0.25} out={hookOut} o={(t < ST[2] ? 1 : 0) * (1 - loopIn)} />
      {t > ST[1] && t < ST[3] && <PhraseWords words={PH} enter={e1} t={t} y={760} size={94} glow={0.3 + 0.5 * k(t, e1[3], 0.6)} out={out1} swell={sw1} />}
      {t > ST[3] - 0.2 && t < ST[5] && <PhraseWords words={PH2} enter={e3} t={t} y={765} size={100} glow={0.3 + 0.4 * k(t, e3[2], 0.6)} out={out3} />}
      {t > ST[9] - 0.3 && t < ST[11] && <PhraseWords words={PH} enter={e9} t={t} y={765 - 40 * climb9} size={92} scale={1 + 0.1 * climb9} glow={0.35 + 0.8 * climb9} out={out9} c={phraseC} />}
      {loopIn > 0 && <PhraseWords words={PH} enter={PH.map(() => -1)} t={t} y={770} size={96} glow={0.25} o={loopIn} />}

      <SeriesLabel text="MY PRAYER · 12" o={1 - endO * 0.6} c={night > 0.5 ? '#8e98ad' : C.mute} />
      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={1 - loopIn} size={50} top={300} ink={m.cap} inkAr={m.capAr} />
      {loopIn > 0 && <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} force={0} o={loopIn} size={50} top={300} ink={C.ink} inkAr="#4a4540" />}
      {endO > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: endO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
