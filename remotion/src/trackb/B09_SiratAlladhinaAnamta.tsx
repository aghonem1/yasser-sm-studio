import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b09.json';
import EX from '../excerpts.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, loadFonts, lerpColor,
  Figure, P, lerpPose, Pose, headAt, Captions, SeriesLabel, Bubble, Sack, House, Briefcase, Gift,
  Mat, moodAt, Sky, Ground, Cam, camTransform, stroll, settle, walkByDistance, walk, PhraseWords,
  RoadGlow, LampPost, Footprints, Compass, Plaque,
} from './kit';

// =====================================================================================
// Track B · 09 · صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ (sirat alladhina an'amta 'alayhim, "The path of those You have blessed"), kit v2
// From "My Prayer" by Yasser Fares, Ch.5 "Al-Fatihah - The Conversation That Maps the Way through Life",
// section "The path of those You have blessed", printed p.38.
// Hook (hookscore 80.8 → 85.6, 3 rounds): "Have everything except direction? You're still missing one of the greatest gifts."
// Qur'an: 1:7 words 0–3 from quran/verse.py only (EX['1:7'], both sources agree).
// VERSE windows = line 1 (the verse) and line 10 (the verse): no music there, calm motion (whooshes only).
// The four (prophets, truthful, witnesses, righteous) are NEVER drawn as people: four lamps with word plaques only.
//
// WORLD (one road, x): 540 the mat and the hook set (money sack 230, briefcase 780, house 940) · the road 600→3700 with
//   footprints pressed into it (drawn on the verse) · 1000 he stops and looks ahead · four lamps 1900 / 2400 / 2900 / 3400
//   (PROPHETS, TRUTHFUL, WITNESSES, RIGHTEOUS) · 1300 the second stop (the gift, money / home / plans, no direction,
//   the gift again, the prayer mat at night, the verse) · he walks the prints to 2150 (the question).
// MOODS: dawn (hook) → gold (the verse) → dawn (a road already walked; the four) → gold (their gift) → dusk (money, home,
//   plans, no direction) → gold (guidance, the greatest gift) → night (next prayer) → dawn (the verse) → gold (walk it too)
//   → dawn (question, end).
//
// STORYBOARD (line → picture → what it says)
//  0  hook → dawn; he stands on the mat, hands open; around him a money sack, a briefcase, a house (he has everything);
//        on "everything" they bounce; on "direction" a compass bubble pops over his head and its needle spins; on "missing"
//        a pale gift box appears beside him, unopened, faint; on "greatest gifts" it pulses   → he has all of it, not the gift
//  1  the verse (Arabic) → gold; a column of light; the things sink away; the phrase drops in word by word; a glowing road
//        draws itself from his feet to the right, with footprints already pressed into it            (calm, no music)
//  2  "You're not asking for a road no one has walked." → dawn; he walks the road (trail, planted feet); the prints run on
//        ahead of him                                               → this road is not new: it has prints in it
//  3  "Others walked it before you:" → the prints light up one after another, from his feet far ahead; BIG PULL-BACK:
//        the long road, four unlit lamps far ahead
//  4  "the prophets, the truthful, the witnesses, the righteous." → the camera travels along the lamps; on each name its
//        lamp lights and a plaque drops: PROPHETS · TRUTHFUL · WITNESSES · RIGHTEOUS (no figures)  → those who walked it
//  5  "Their gift: knowing the road, and being able to walk it." → gold; the camera flies back to him; on "gift" a glowing
//        gift pops over the road; on "knowing" hand at his brow, the road ahead brightens; on "walk" he walks on (trail)
//  6  "You can have money, a home, big plans," → dusk; the gift lifts away; on each word a thing pops up around him, big:
//        sack, house, briefcase; he stands proud                                         → the means of worldly life
//  7  "and still have no direction." → the road and its prints fade under him; the compass bubble pops, the needle spins;
//        he shrugs, head turning                                                 → everything, and no direction
//  8  "Al-Fatihah calls guidance one of the greatest gifts." → gold; on "guidance" the gift comes down, big and glowing; the
//        sack, house and briefcase shrink and fade; the needle settles, pointing ahead; the road and prints light again;
//        he reaches up to it                                  → guidance outweighs all of them
//  9  "Next prayer, ask to walk where they walked." → night; a mat unrolls under him; he stands folded; PUSH-IN; on "ask"
//        hands open; on "where they walked" the prints light ahead of him one by one towards the first lamp
// 10  the verse (Arabic) → dawn; a column of light; the phrase drops in word by word; the road lights from his feet to the lamps
// 11  "A road already walked. Ask to walk it too." → gold; on "already walked" every print glows; on "walk" he steps into the
//        prints and walks on (trail); the lamps light one by one; PULL-BACK over the lit road to the sunrise, plaques back
// 12  END QUESTION → two pictures pop as named: KNOWING (a figure, hand at brow, a glowing road) and WALKING (a figure
//        walking on glowing footprints); he thinks
// 13  "One word below." → the two pictures bob
// 14–15 end card → series promise + follow + book line; the last half second returns to the frame-1 picture (hands open on the
//        mat, the sack, briefcase and house around him, the phrase large, the hook caption) for the loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const VERSE: string = (EX as any)['1:7'];
const VW = VERSE.split(' ');

const AR = [
  'تملك كلَّ شيء إلا الاتجاه؟ ما زالت تنقصك واحدةٌ من أعظم العطايا.', VERSE, 'أنت لا تطلب طريقًا لم يسلكه أحد.',
  'سلكه آخرون قبلك:', 'الأنبياء، والصدّيقون، والشهداء، والصالحون.', 'عطيّتهم: أن يعرفوا الطريق، وأن يقدروا على السير فيه.',
  'قد تملك المال، والبيت، والخطط الكبيرة،', 'ومع ذلك لا تعرف وجهتك.', 'والفاتحة تجعل الهداية من أعظم العطايا.',
  'في صلاتك القادمة، اطلب أن تسير حيث ساروا.', `«${VERSE}».`, 'طريقٌ سُلِك من قبل. اطلب أن تسلكه أنت أيضًا.',
  'أيّهما أصعب عليك: أن تعرف الطريق، أم أن تسير فيه؟', 'كلمة واحدة في التعليقات.', 'كلَّ يوم، عبارةٌ من صلاتك.', 'تابعنا للعبارة القادمة.',
];
const KEY_EN = [['everything', 'direction', 'greatest'], [], ['road', 'no'], ['others', 'before'], ['prophets', 'truthful', 'witnesses', 'righteous'],
  ['gift', 'knowing', 'walk'], ['money', 'home', 'plans'], ['no', 'direction'], ['guidance', 'greatest'], ['ask', 'walked'], [],
  ['already', 'too'], ['knowing', 'walking'], ['word'], ['every', 'day'], ['follow']];
const KEY_AR = [['كلَّ شيء', 'الاتجاه', 'أعظم العطايا'], [], ['لم يسلكه أحد'], ['آخرون', 'قبلك'], ['الأنبياء', 'والصدّيقون', 'والشهداء', 'والصالحون'],
  ['عطيّتهم', 'يعرفوا', 'السير'], ['المال', 'والبيت', 'والخطط'], ['لا تعرف', 'وجهتك'], ['الهداية', 'أعظم العطايا'], ['اطلب', 'ساروا'], [],
  ['من قبل', 'أيضًا'], ['تعرف', 'تسير'], ['كلمة'], ['كلَّ يوم'], ['تابعنا']];

const HS = 1.35;
const X = {mat: 540, sack0: 230, brief0: 780, house0: 940, stop2: 1000, stop5: 1300, sack6: 1080, brief6: 1530, house6: 1760, top: 2150, roadEnd: 3700};
const LAMPS = [1900, 2400, 2900, 3400];
const NAMES = ['PROPHETS', 'TRUTHFUL', 'WITNESSES', 'RIGHTEOUS'];

// poses
const OPEN: Pose = {...P.dua, head: -22};
const LOOK: Pose = {lean: 4, head: -8, aL: [-10, -6], aR: [128, -92], lL: [-5, -3], lR: [5, 3], seat: 0};      // hand at the brow, looking ahead
const LOOKR: Pose = {...P.stand, head: -6, aR: [62, 82]};
const SHRUG: Pose = {lean: -2, head: 14, aL: [-38, -100], aR: [38, 100], lL: [-6, -3], lR: [6, 3], seat: 0};
const REACH: Pose = {...P.reach, head: -26};

const T = {every: wt(0, 'everything'), dir0: wt(0, 'direction'), missing: wt(0, 'missing'), greatest0: wt(0, 'greatest'),
  road2: wt(2, 'road'), noone: wt(2, 'no'), walked2: wt(2, 'walked'), others: wt(3, 'others'),
  names: [wt(4, 'prophets'), wt(4, 'truthful'), wt(4, 'witnesses'), wt(4, 'righteous')],
  gift5: wt(5, 'gift'), knowing5: wt(5, 'knowing'), able: wt(5, 'able'), walk5: wt(5, 'walk'),
  money: wt(6, 'money'), home: wt(6, 'home'), plans: wt(6, 'plans'), dir7: wt(7, 'direction'), no7: wt(7, 'no'),
  guidance: wt(8, 'guidance'), greatest8: wt(8, 'greatest'), ask9: wt(9, 'ask'), where9: wt(9, 'where'),
  already: wt(11, 'already'), ask11: wt(11, 'ask'), too: wt(11, 'too')};
const W2a = ST[2] + 0.05, W2b = T.walked2 + 0.25;
const W5a = T.able - 0.15, W5b = ST[6] - 0.05;
const W11a = T.ask11 - 0.1, W11b = ST[12] - 0.15;

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.mat, y = GROUND, pose: Pose = P.dua; const flip = false;
  if (t < ST[1] - 0.15) {   // hook: hands open; head turns looking for a direction
    pose = {...P.dua, head: P.dua.head + 16 * Math.sin((t - T.dir0) * 6) * win(t, T.dir0, T.missing, 0.3, 0.3)};
  } else if (t < W2a) {   // the verse: hands open
    pose = settle(P.dua, OPEN, t, ST[1] - 0.15, 0.5);
  } else if (t < ST[5]) {   // walks the road; looks ahead
    const w = stroll(t, W2a, W2b, X.mat, X.stop2, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W2a + 0.25) pose = lerpPose(OPEN, pose, k(t, W2a, 0.25));
    if (t > W2b) pose = settle(P.stand, LOOKR, t, W2b, 0.45);
  } else if (t < W5a) {   // their gift; knowing the road
    x = X.stop2; pose = t < T.knowing5 - 0.15 ? LOOKR : settle(LOOKR, LOOK, t, T.knowing5 - 0.15, 0.45);
  } else if (t < ST[6] + 0.1) {   // and being able to walk it
    const w = stroll(t, W5a, W5b, X.stop2, X.stop5, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W5a + 0.25) pose = lerpPose(LOOK, pose, k(t, W5a, 0.25));
    if (t > W5b) pose = settle(P.stand, P.proud, t, W5b, 0.5);
  } else if (t < ST[7] - 0.1) {   // money, a home, big plans: proud
    x = X.stop5; pose = settle(P.stand, P.proud, t, W5b, 0.5);
  } else if (t < T.guidance - 0.15) {   // no direction: shrug, head turning
    x = X.stop5; const p = settle(P.proud, SHRUG, t, ST[7] - 0.1, 0.45);
    pose = {...p, head: p.head + 22 * Math.sin((t - ST[7]) * 5) * k(t, ST[7], 0.4) * (1 - k(t, ST[8], 0.3))};
  } else if (t < ST[9] - 0.1) {   // the gift of guidance: he reaches up
    x = X.stop5; pose = settle(SHRUG, REACH, t, T.guidance - 0.15, 0.55);
  } else if (t < W11a) {   // next prayer: folded; ask; the verse
    x = X.stop5; pose = settle(REACH, P.folded, t, ST[9] - 0.1, 0.55);
    if (t > T.ask9 - 0.1) pose = settle(P.folded, OPEN, t, T.ask9 - 0.1, 0.55);
  } else if (t < ST[12] - 0.1) {   // walk it too: into the prints
    const w = stroll(t, W11a, W11b, X.stop5, X.top, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W11a + 0.25) pose = lerpPose(OPEN, pose, k(t, W11a, 0.25));
    if (t > W11b) pose = settle(P.stand, LOOKR, t, W11b, 0.4);
  } else if (t < ST[14] + 0.4) {   // the question
    x = X.top; pose = settle(LOOKR, P.think, t, ST[12] - 0.1, 0.5);
  } else {
    x = X.top; pose = settle(P.think, P.dua, t, ST[14] + 0.4, 0.6);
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
const HOOKV = at(X.mat + 30, GROUND, 1), VERSEV = at(X.mat + 120, GROUND, 0.95, 1500), WIDE = at(2150, GROUND, 0.34, 1300);
const PAN0 = at(2150, GROUND, 0.6, 1300), PAN1 = at(3150, GROUND, 0.6, 1300);
const SETV = at(1400, GROUND, 0.78), CONFV = at(1330, GROUND, 0.95, 1490), SETV2 = at(1420, GROUND, 0.8, 1420);
const MATV = at(X.stop5 + 40, GROUND, 0.9), PRAYIN = at(X.stop5 + 30, GROUND, 1.3, 1560), VERSE2V = at(X.stop5 + 180, GROUND, 0.92, 1500);
const WIDE2 = at(2700, GROUND, 0.42, 1330), QV = at(X.top, GROUND, 0.85, 1430);
const follow = (t: number, z: number, ahead = 150, sy = 1440) => at(heroRaw(t).x + ahead, GROUND, z, sy);
const panAt = (t: number) => go(PAN0, PAN1, k(t, T.names[0] - 0.25, T.names[3] - T.names[0] + 0.7, inOut));
const camAtT = (t: number): Cam => {
  if (t < ST[1] - 0.2) return {...HOOKV, z: 1 + 0.03 * k(t, 0, ST[1], (q) => q)};
  if (t < W2a) return go({...HOOKV, z: 1.03}, VERSEV, k(t, ST[1] - 0.2, 1.6, inOut));                       // small push on the verse
  if (t < ST[3] - 0.15) return go(VERSEV, follow(t, 0.9, 200), k(t, W2a, 0.7, inOut));                    // travel with him
  if (t < ST[4] - 0.15) return go(follow(ST[3] - 0.15, 0.9, 200), WIDE, k(t, ST[3] - 0.15, 1.2, inOut));  // BIG PULL-BACK: the road, the lamps
  if (t < ST[5] - 0.3) return go(WIDE, panAt(t), k(t, ST[4] - 0.15, 0.6, inOut));                         // along the four lamps
  if (t < ST[6] - 0.2) return go(panAt(ST[5] - 0.3), follow(t, 0.85, 220), k(t, ST[5] - 0.3, 1.1, inOut)); // fly back to him
  if (t < ST[7] - 0.1) return go(follow(ST[6] - 0.2, 0.85, 220), SETV, k(t, ST[6] - 0.2, 0.8, inOut));
  if (t < ST[8] - 0.1) return go(SETV, CONFV, k(t, ST[7] - 0.1, 0.8, inOut));
  if (t < ST[9] - 0.1) return go(CONFV, SETV2, k(t, ST[8] - 0.1, 0.9, inOut));
  if (t < ST[9] + 0.6) return go(SETV2, MATV, k(t, ST[9] - 0.1, 0.7, inOut));
  if (t < ST[10] - 0.2) return go(MATV, PRAYIN, k(t, ST[9] + 0.6, ST[10] - 0.8 - ST[9], inOut));         // PUSH-IN
  if (t < W11a) return go(PRAYIN, VERSE2V, k(t, ST[10] - 0.2, 1.2, inOut));
  if (t < ST[12] - 0.2) return go(VERSE2V, WIDE2, k(t, W11a, W11b - W11a + 0.2, inOut));                  // pull-back over the lit road
  return go(WIDE2, QV, k(t, ST[12] - 0.2, 0.8, inOut));
};

// light column helper (world)
const Column: React.FC<{x: number; top: number; bottom: number; w0: number; w1: number; o: number; t: number; id: string}> = ({x, top, bottom, w0, w1, o, t, id}) => o <= 0.001 ? null : (
  <g opacity={o}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4dc" stopOpacity={0} /><stop offset="0.3" stopColor="#fff4dc" stopOpacity={0.55} /><stop offset="1" stopColor="#fff1d2" stopOpacity={0.45} /></linearGradient></defs>
    <path d={`M${x - w0} ${top} L${x + w0} ${top} L${x + w1} ${bottom} L${x - w1} ${bottom} Z`} fill={`url(#${id})`} />
    {Array.from({length: 6}).map((_, n) => {const ph = (t * 0.45 + n / 6) % 1; return <circle key={n} cx={x - w1 * 0.6 + n * w1 * 0.24 + 10 * Math.sin(t + n)} cy={mix(top + 300, bottom - 120, ph)} r={7} fill={C.white} opacity={Math.sin(Math.PI * ph) * 0.8} />;})}
  </g>
);

// the hook set: money, plans, a home (drawn around the mat; reused for the loop at the hero's last place)
const HookSet: React.FC<{dx: number; t: number; o: number; bounce: number; sink: number}> = ({dx, t, o, bounce, sink}) => {
  if (o <= 0.001 || sink >= 1) return null;
  const b = (n: number) => 1 + 0.12 * Math.sin(Math.PI * clamp(bounce * 1.2 - n * 0.12)) ;
  const s = 1 - sink;
  return (
    <g opacity={o * (1 - sink * 0.6)}>
      <Sack x={X.sack0 + dx} y={GROUND + 4} s={0.95 * s * b(0)} />
      <Briefcase x={X.brief0 + dx} y={GROUND + 2} s={0.78 * s * b(1)} />
      <House x={X.house0 + dx} s={0.58 * s * b(2)} />
    </g>
  );
};

export const B09: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second becomes frame 1 (seamless loop)
  const m = moodAt(t, [[0, 'dawn'], [ST[1] - 0.1, 'gold'], [W2a + 0.2, 'dawn'], [ST[5] - 0.1, 'gold'], [ST[6] - 0.1, 'dusk'], [T.guidance - 0.1, 'gold'],
    [ST[9] - 0.1, 'night'], [ST[10] - 0.2, 'dawn'], [W11a + 0.1, 'gold'], [ST[12] - 0.2, 'dawn']]);
  const night = win(t, ST[9] - 0.4, ST[10], 0.6, 0.6);
  let cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  if (loopIn > 0) {const f = at(hx + 30, H0.y, 1); cam = {x: mix(cam.x, f.x, loopIn), y: mix(cam.y, f.y, loopIn), z: mix(cam.z, 1, loopIn)};}
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y);
  const head = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const sunO = 1 - night;
  const sunPos = t > ST[10] ? [LAMPS[3] + 420, mix(GROUND - 40, GROUND - 620, k(t, W11a, 2.2, inOut))] : [cam.x + 330 / cam.z, cam.y + 140 / cam.z];
  const fadeEnd = 1 - loopIn;

  // hook
  const bounce0 = k(t, T.every - 0.1, 0.7, (q) => q);
  const sink0 = k(t, ST[1] - 0.2, 0.9, inOut);
  const comp0 = win(t, T.dir0 - 0.15, ST[1] - 0.1, 0.25, 0.3);
  const gift0 = win(t, T.missing - 0.15, ST[1] - 0.1, 0.3, 0.35);
  const gift0Pulse = win(t, T.greatest0 - 0.1, ST[1], 0.25, 0.4);
  // 1 the verse: column, road and prints from his feet
  const col1 = win(t, ST[1] - 0.25, W2a + 0.3, 0.4, 0.4);
  const vE = (() => {const w = L[1].words; return [w[0][1], w[1][1], w[2][1], w[2][1] + (w[2][2] - w[2][1]) * 0.55].map((x) => x - 0.08);})();
  const road1 = k(t, vE[0], (L[1].end - vE[0]) + 0.6, inOut);
  const roadDim = 1 - 0.8 * win(t, T.no7 - 0.15, T.guidance + 0.1, 0.4, 0.5);
  const roadNight = 1 - 0.6 * night;
  const road10 = k(t, ST[10] - 0.05, (L[10].end - ST[10]) + 0.5, inOut);
  // footprints lighting
  const wave = (x: number, t0: number, xa: number, xb: number, dur: number) => k(t, t0 + ((x - xa) / (xb - xa)) * dur, 0.3);
  const printLit = (x: number) => {
    const a = wave(x, ST[3] - 0.1, X.stop2, X.roadEnd, 1.3) * (1 - k(t, ST[5] + 0.2, 0.6)) * 0.95;                // others walked it before you
    const b = win(t, T.guidance, ST[9] - 0.1, 0.5, 0.4) * 0.7;                                                     // lit again with guidance
    const c = wave(x, T.where9 - 0.1, X.stop5, LAMPS[0], 0.8) * (x < LAMPS[0] + 40 ? 1 : 0) * (1 - k(t, ST[10], 0.4) * 0.3); // where they walked
    const d = k(t, T.already - 0.1, 0.6);                                                                          // a road already walked
    return Math.max(a, b, c, d) * fadeEnd;
  };
  // lamps and plaques
  const lampLit = (i: number) => Math.max(k(t, T.names[i] - 0.1, 0.35) * (1 - 0.35 * k(t, ST[5], 0.6)), k(t, T.already + 0.3 + i * 0.25, 0.35));
  const plaqueP = (i: number) => outBack(k(t, T.names[i] - 0.1, 0.4, (q) => q)) * (1 - k(t, ST[5] + 0.4, 0.4)) + outBack(k(t, T.already + 0.3 + i * 0.25, 0.4, (q) => q)) * (1 - k(t, ST[12] - 0.3, 0.4));
  // 5–8 the gift; the things; the compass
  const giftIn = outBack(k(t, T.gift5 - 0.1, 0.45, (q) => q));
  const giftUp = k(t, ST[6] - 0.1, 0.8, inOut);
  const giftDown = k(t, T.guidance - 0.2, 0.8, outBack);
  const giftOut = k(t, ST[9] - 0.1, 0.5);
  const thingP = (tt: number) => outBack(k(t, tt - 0.12, 0.45, (q) => q));
  const shrink8 = k(t, T.guidance - 0.05, 0.7, inOut), thingsOut = 1 - k(t, ST[9] - 0.15, 0.5);
  const comp7 = win(t, T.no7 - 0.2, ST[9] - 0.1, 0.25, 0.4);
  const settleN = k(t, T.guidance - 0.05, 0.9, outBack);
  const compAngle = (tt: number, spinFrom: number) => (tt - spinFrom) * 820;
  // 9 the mat at night
  const matP = k(t, ST[9] - 0.3, 0.5, outBack);
  const col10 = win(t, ST[10] - 0.25, W11a + 0.3, 0.4, 0.4);
  const v2E = (() => {const w = L[10].words; return [w[0][1], w[1][1], w[2][1], w[2][1] + (w[2][2] - w[2][1]) * 0.55].map((x) => x - 0.08);})();

  // the question
  const qPop = (w: string) => outBack(k(t, wt(12, w) - 0.12, 0.4, (q) => q));
  const qOut = k(t, ST[14] - 0.15, 0.4, inOut);
  const qBob = (n: number) => 10 * Math.sin(t * 4 + n * 1.3) * win(t, ST[13] - 0.1, ST[14], 0.3, 0.3);
  const QP = [{w: 'knowing', label: 'KNOWING'}, {w: 'walking', label: 'WALKING'}];

  // ---------------- the phrase (screen space) ----------------
  const hookSw = VW.map((_, i) => (i === 0 ? 0.06 : 0.03) * win(t, T.greatest0 - 0.1, ST[1] - 0.2, 0.15, 0.3));
  const hookOut = k(t, ST[1] - 0.35, 0.4);
  const vSw = [0.08 * win(t, vE[0] + 0.08, vE[0] + 0.7, 0.15, 0.4), 0.04 * win(t, vE[1] + 0.08, vE[1] + 0.7, 0.15, 0.4), 0.1 * win(t, vE[2] + 0.08, vE[3] + 0.9, 0.15, 0.4), 0.06 * win(t, vE[3] + 0.08, vE[3] + 0.9, 0.15, 0.4)];
  const vOut = k(t, ST[2] - 0.3, 0.5);
  const cbSw = 0.1 * win(t, v2E[0], v2E[0] + 0.8, 0.15, 0.5);
  const cbOut = k(t, ST[11] + 0.05, 0.45);
  const endO = k(t, ST[14] - 0.2, 0.4) * (1 - loopIn);

  // gift position (world): over the road ahead (5), lifts away (6), comes down beside him (8)
  const gx = mix(X.stop2 + 280, hx + 250, giftDown), gy = GROUND - 430 - 900 * giftUp * (1 - giftDown) + mix(0, -90, giftDown) + 10 * Math.sin(t * 3);
  const giftO = clamp(giftIn * 2) * (1 - giftUp * (1 - giftDown)) * (1 - giftOut);

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(sunO)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          <rect x={-4000} y={GROUND + 2390} width={13000} height={6000} fill={m.ground} />
          {/* the road and the prints already in it: drawn on the verse (1), dim with no direction (7), again from the mat (10) */}
          <RoadGlow x0={X.mat + 60} x1={X.roadEnd} p={road1} o={roadDim * roadNight * (t < ST[10] ? 1 : 0) * fadeEnd} />
          <RoadGlow x0={X.stop5 + 60} x1={X.roadEnd} p={road10} o={fadeEnd} />
          <Footprints x0={X.mat + 90} x1={X.roadEnd} p={road1} lit={printLit} o={Math.max(roadDim, 0.35) * fadeEnd} />
          {/* the four lamps and their plaques (no figures) */}
          {LAMPS.map((lx, i) => <LampPost key={i} x={lx} lit={lampLit(i)} t={t} o={clamp(k(t, ST[1], 0.5)) * fadeEnd} />)}
          {LAMPS.map((lx, i) => <Plaque key={i} x={lx} y={GROUND - 660} text={NAMES[i]} s={plaqueP(i)} o={clamp(plaqueP(i) * 2) * fadeEnd} lit={lampLit(i) * 0.6} size={56} />)}
          {/* beams */}
          <Column x={X.mat} top={-300} bottom={GROUND} w0={110} w1={260} o={col1} t={t} id="b09c1" />
          <Column x={X.stop5} top={-300} bottom={GROUND} w0={110} w1={270} o={col10} t={t} id="b09c10" />
          {/* mats */}
          <Mat x={X.mat} o={1 - k(t, W2a + 0.6, 0.4)} />
          <Mat x={X.stop5} p={matP} o={(t < ST[9] - 0.3 ? 0 : 1) * (1 - k(t, W11a + 0.4, 0.5))} />
          {/* hook: money, plans, a home around him; they sink on the verse */}
          <HookSet dx={0} t={t} o={1} bounce={bounce0} sink={sink0} />
          {gift0 > 0 && <Gift x={X.brief0 + 30} y={GROUND - 150} s={0.7 * (1 + 0.08 * gift0Pulse)} o={0.38 * gift0 + 0.25 * gift0Pulse} glow={0.35 * gift0Pulse} />}
          {/* 6–8 money, a home, big plans; they shrink when guidance comes */}
          {t > T.money - 0.2 && <g opacity={thingsOut * (1 - 0.45 * shrink8)}>
            <Sack x={X.sack6} y={GROUND + 4} s={1.3 * thingP(T.money) * (1 - 0.5 * shrink8)} />
            <House x={X.house6} s={0.85 * thingP(T.home) * (1 - 0.5 * shrink8)} />
            <Briefcase x={X.brief6} y={GROUND + 2} s={1.15 * thingP(T.plans) * (1 - 0.5 * shrink8)} />
          </g>}
          {/* the gift (5, 8) */}
          {giftO > 0.001 && <Gift x={gx} y={gy} s={giftIn * mix(0.85, 1.15, giftDown)} o={giftO} glow={0.7 + 0.3 * giftDown} />}
          {/* motion trail */}
          {speed > 9 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={m.ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={m.ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={m.ink} flip={H0.flip} />
          {/* the compass bubble: no direction (hook, 7), then it points ahead (8) */}
          {comp0 > 0 && <g opacity={comp0}><Bubble x={head[0] - 200} y={head[1] + 10} r={66} from={[head[0] - 60, head[1] + 10]}>
            <Compass x={0} y={0} r={46} angle={compAngle(t, T.dir0) * (1 - 0.6 * k(t, T.missing, 0.8))} /></Bubble></g>}
          {comp7 > 0 && <g opacity={comp7}><Bubble x={head[0] - 190} y={head[1] - 120} r={66} from={[head[0] - 50, head[1] - 30]}>
            <Compass x={0} y={0} r={46} angle={mix(compAngle(Math.min(t, T.guidance), T.no7), 90 + 360 * Math.round(compAngle(T.guidance, T.no7) / 360), settleN)} glow={0.8 * settleN} /></Bubble></g>}
          {/* the loop: the frame-1 set around him again */}
          {loopIn > 0 && <><Mat x={hx} o={loopIn} /><HookSet dx={hx - X.mat} t={t} o={loopIn} bounce={0} sink={0} /></>}
        </g>
        {/* 12–13 the two choices (screen space) */}
        {t > wt(12, 'knowing') - 0.15 && qOut < 1 && QP.map((q, n) => {const p = qPop(q.w); if (p <= 0) return null; const cx = 330 + n * 420, cy = 800 + qBob(n);
          return <g key={n} opacity={clamp(p * 2) * (1 - qOut)} transform={`translate(${cx} ${cy}) scale(${p * (1 - 0.3 * qOut)})`}>
            <defs><clipPath id={`b09q${n}`}><circle r={119} /></clipPath></defs>
            <circle r={125} fill={C.white} stroke={m.ink} strokeWidth={6} />
            <g clipPath={`url(#b09q${n})`}><g transform={`translate(0 80) scale(0.4) translate(0 ${-GROUND})`}>
              {n === 0 && <><RoadGlow x0={-60} x1={300} p={1} /><Figure x={-110} pose={LOOK} s={1.05} c={C.ink} /></>}
              {n === 1 && <><Footprints x0={-300} x1={300} gap={80} lit={1} /><Figure x={0} pose={walk(P.stand, t * 7, 1)} s={1.05} c={C.ink} /></>}
            </g></g>
            <text y={168} textAnchor="middle" fontFamily={FT.enB} fontSize={26} letterSpacing={3} fill={m.ink}>{q.label}</text>
          </g>;})}
      </svg>

      <PhraseWords words={VW} enter={[-1, -1, -1, -1]} t={t} y={760} size={92} glow={0.25} out={hookOut} o={(t < ST[2] ? 1 : 0) * (1 - loopIn)} font={FT.quran} swell={hookSw} stroke={1.2} />
      {t > ST[1] - 0.3 && t < ST[3] && <PhraseWords words={VW} enter={vE} t={t} y={720} size={96} glow={0.4 + 0.4 * k(t, vE[3], 0.6)} out={vOut} font={FT.quran} swell={vSw} stroke={1.3} />}
      {t > ST[10] - 0.3 && t < ST[12] && <PhraseWords words={VW} enter={v2E} t={t} y={740} size={100} glow={0.35 + cbSw * 4} out={cbOut} font={FT.quran} swell={[cbSw, cbSw * 0.6, cbSw * 0.8, cbSw * 0.6]} o={1 - loopIn} stroke={1.4} />}
      {loopIn > 0 && <PhraseWords words={VW} enter={[-1, -1, -1, -1]} t={t} y={760} size={92} glow={0.25} o={loopIn} font={FT.quran} stroke={1.2} />}

      <SeriesLabel text="MY PRAYER · 09" o={1 - endO * 0.6} c={night > 0.5 ? '#8e98ad' : C.mute} />
      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={1 - loopIn} size={50} top={300} ink={m.cap} inkAr={m.capAr} quranParts={[VERSE]} />
      {loopIn > 0 && <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} force={0} o={loopIn} size={50} top={300} ink={C.ink} inkAr="#4a4540" quranParts={[VERSE]} />}
      {endO > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: endO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
