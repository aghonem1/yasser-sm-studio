import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b14.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, loadFonts,
  Figure, P, lerpPose, Pose, headAt, chestAt, Captions, SeriesLabel, Heart, Mat, Bubble, Glyph, LoopGlyph, Crown, Cloud, Rain, Dome, Door, Shield,
  moodAt, Sky, Ground, Cam, camTransform, stroll, settle, PhraseWords, Blot, Cloth, Cross,
} from './kit';

// =====================================================================================
// Track B · 14 · رَبِّ اغْفِرْ لِي (Rabbi-ghfir li), kit v2
// From "My Prayer" by Yasser Fares, Ch.8 "Between the Two Prostrations: Need for Forgiveness", printed p.46–47
// ("You raise your head with the takbir and sit in stillness. Among the established words are: Rabbi-ghfir li, Rabbi-ghfir li -
// My Lord, forgive me; my Lord, forgive me. … It is a short sitting between two prostrations, but it teaches that you never become
// independent of forgiveness, even in the heart of worship. The servant does not say: I have prayed, therefore I am without fault.
// The servant rises from prostration asking forgiveness and then returns to prostration again. Forgiveness is more than the erasure
// of punishment. It is concealment of sin, protection from its effects and the opening of a door towards repair. … Do not say: I did
// this only moments ago. The heart does not outgrow nearness and the servant does not outgrow another return. The posture repeats,
// but presence can always be renewed.")
// Hook (hookscore 80.0 → 100.0, 2 rounds): "Never outgrow forgiveness. Not even between your two sujuds."
// Phrase Arabic: trackb/phrases.json "jalsa" only. Not Qur'an: no verse window (music may play).
// Not used: the section's "other authentic forms" and the advice on praying for parents and the believers (kept to one idea).
//
// WORLD (one road, x): 540 the first mat (lines 0–4) · he walks to 1000 (line 5) · a dark stain on the road (the sin) at 1300 with a
//   storm cloud over it (punishment) (line 5) · the cloth drops on the stain, a dome over him against the rain, a door rises at 1680 and
//   opens (lines 6–7) · he walks through the door to the night mat at 2080 (line 8) · a row of mats with faint figures sitting the same
//   way, every 420 px from 400 to 3760, seen only in the pull-back (line 9) · callback, question and end at 2080.
// MOODS: dawn (hook) → gold ("say": the phrase) → dusk ("I'm without fault") → gold (ask, go back down) → dusk (the sin and the
//   punishment) → gold (covers, protects, the door) → night (next prayer) → dawn ("new") → gold (callback) → dawn (question).
//
// STORYBOARD (line → picture → what it says)
//  0  hook → dawn; frame 1: he sits between the prostrations on the mat, the phrase large in Arabic, the hook caption. On "outgrow" he
//        stands and grows too big (camera eases back); on "forgiveness" a column of light comes down on him and he shrinks back down
//        and sits ("Not even"); on "two sujuds" two faint figures in sujud appear either side of him = he sits BETWEEN them
//                                                                     → you never grow out of needing it, even here
//  1  "You rise from sujud, sit still, and say: Rabbi-ghfir li, Rabbi-ghfir li." → he goes down into sujud, rises to sit on "rise"
//        (overshoot); PUSH-IN on "sit still"; gold on "say"; the phrase drops in word by word, then pulses word by word on the repeat
//  2  "My Lord, forgive me." → his hands open; the phrase climbs and glows; light comes down; his heart glows   → the meaning
//  3  "You don't say: I've prayed, so I'm without fault." → dusk; he stands, chest out (proud); a bubble with a big tick pops over
//        him on "prayed"; a little crown lands on his head on "without fault"; on "fault" an orange cross strikes the bubble, the
//        crown falls off, he drops his head                             → praying doesn't make you faultless
//  4  "You ask, then go back down to sujud." → gold; he sits with open hands on "ask", goes down into sujud on "down" (dust puff)
//  5  "Forgiveness is more than erasing punishment:" → dusk; he rises and walks right (trail, planted feet); a dark stain lies on
//        the road ahead with a storm cloud over it; on "erasing" the cloud is wiped away; the stain stays  → more than that
//  6  "it covers the sin, protects you from its effects," → gold; on "covers" a cloth drops over the stain; on "protects" a dark
//        cloud rains over him and an orange dome draws itself over him: the rain stops at the dome      → covering, protection
//  7  "and opens a door to repair." → a door rises from the road and swings open, light pours out toward him; he reaches to it
//  8  "Next prayer, don't think: I did this a moment ago." → night; he walks through the door to a mat and sits; a thought bubble
//        with a clock and a loop arrow; on "ago" an orange cross strikes it                        → don't treat it as a repeat
//  9  "The posture repeats. Your presence can be new." → BIG PULL-BACK on "repeats" (zoom ≈ 0.3): a long row of mats, a faint
//        figure sitting the same way on each, popping in one after another; PUSH-IN back to him on "presence"; dawn breaks on "new",
//        his heart glows                                               → the same posture, a new presence
// 10  "Rabbi-ghfir li: you never outgrow another return." → gold; push-in; the phrase drops in word by word, climbs and glows; on
//        "return" he goes down into sujud again and light comes down            → the callback ("outgrow" echoes the hook)
// 11  END QUESTION → dawn; he rises and thinks; three pictures pop as named: COVER (the cloth on the stain), PROTECTION (a shield),
//        REPAIR (an open door)
// 12  "One word below." → the pictures bob
// 13–14 end card → series promise + follow + book line; he sits back down between the prostrations; the last half second returns to
//        the frame-1 picture (sitting on the mat, the phrase large, the hook caption) for the loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const PH = ['رَبِّ', 'اغْفِرْ', 'لِي'];   // trackb/phrases.json: jalsa, entered word by word
const PHS = PH.join(' ');

const AR = [
  'لا تستغنِ عن المغفرة أبدًا، ولا حتى بين سجدتيك.', `ترفع رأسك من السجود، وتجلس مطمئنًّا، وتقول: ${PHS}، ${PHS}.`, 'أي: يا ربّ، اغفر لي.',
  'لا تقول: صلّيتُ، إذن أنا بلا خطأ.', 'تطلب المغفرة، ثم تعود إلى السجود.', 'والمغفرة أكثر من محو العقوبة:', 'إنها سترٌ للذنب، ووقايةٌ من آثاره،',
  'وبابٌ يُفتح للإصلاح.', 'في صلاتك القادمة، لا تقل: فعلتُ هذا قبل لحظة.', 'الهيئة تتكرّر، وحضورك يمكن أن يتجدّد.',
  `${PHS}: لا تستغني أبدًا عن رجوعٍ جديد.`, 'أيّها تحتاج أكثر: السَّتر، أم الوقاية، أم الإصلاح؟', 'كلمة واحدة في التعليقات.', 'كلَّ يوم، عبارةٌ من صلاتك.', 'تابعنا للعبارة القادمة.',
];
const KEY_EN = [['outgrow', 'forgiveness'], ['still', 'rabbi', 'li'], ['forgive'], ['prayed', 'without', 'fault'], ['ask', 'sujud'],
  ['more', 'erasing', 'punishment'], ['covers', 'protects'], ['door', 'repair'], ['moment', 'ago'], ['repeats', 'new'],
  ['rabbi', 'li', 'outgrow', 'return'], ['cover', 'protection', 'repair'], ['word'], ['every', 'day'], ['follow']];
const KEY_AR = [['تستغنِ', 'المغفرة'], ['مطمئنًّا', PHS], ['اغفر لي'], ['صلّيتُ', 'بلا خطأ'], ['تطلب', 'السجود'], ['أكثر', 'محو العقوبة'],
  ['سترٌ', 'ووقايةٌ'], ['وبابٌ', 'للإصلاح'], ['لا تقل', 'قبل لحظة'], ['تتكرّر', 'يتجدّد'], [PHS, 'رجوعٍ'], ['السَّتر', 'الوقاية', 'الإصلاح'],
  ['كلمة'], ['كلَّ يوم'], ['تابعنا']];

const HS = 1.35;
const X = {mat: 540, stand: 1000, blot: 1300, door: 1680, night: 2080};
const ROW = [-4, -3, -2, -1, 1, 2, 3, 4];   // the repeating mats (j · 420 from the night mat)

// poses
const JALSA: Pose = {lean: 4, head: 10, aL: [30, 62], aR: [36, 68], lL: [86, -88], lR: [90, -86], seat: 1};   // sitting back on the heels
const JDUA: Pose = {...JALSA, head: 2, aL: [40, 112], aR: [52, 122]};                                          // sitting, hands open
const SUJ: Pose = P.sujud;
const STAND: Pose = P.stand;
const PROUD: Pose = P.proud;
const LOW: Pose = {...P.small, head: 26};

const T = {
  outgrow0: wt(0, 'outgrow'), forgive0: wt(0, 'forgiveness'), not0: wt(0, 'not'), two0: wt(0, 'two'), sujuds0: wt(0, 'sujuds'),
  rise: wt(1, 'rise'), sit: wt(1, 'sit'), still: wt(1, 'still'), say: wt(1, 'say'), forgive2: wt(2, 'forgive'),
  prayed: wt(3, 'prayed'), without: wt(3, 'without'), fault: wt(3, 'fault'), ask: wt(4, 'ask'), down: wt(4, 'down'),
  erasing: wt(5, 'erasing'), punish: wt(5, 'punishment'), covers: wt(6, 'covers'), protects: wt(6, 'protects'), effects: wt(6, 'effects'),
  opens: wt(7, 'opens'), door: wt(7, 'door'), repair: wt(7, 'repair'), think: wt(8, 'think'), ago: wt(8, 'ago'),
  repeats: wt(9, 'repeats'), presence: wt(9, 'presence'), new9: wt(9, 'new'), outgrow10: wt(10, 'outgrow'), return10: wt(10, 'return'),
  coverQ: wt(11, 'cover'), protQ: wt(11, 'protection'), repairQ: wt(11, 'repair'),
};
// the phrase: the merged display token "Rabbi‑ghfir" starts at رَبِّ; اغْفِرْ follows ~0.30 s later (spoken.json: 8.661 → 8.960, 36.682 → 37.109)
const w1 = L[1].words, w10 = L[10].words;
const E1 = [w1[8][1], w1[8][1] + 0.3, w1[9][1]], E1b = [w1[10][1], w1[10][1] + 0.3, w1[11][1]];
const E10 = [w10[0][1], w10[0][1] + 0.43, w10[1][1]];
const W5a = ST[5] + 0.45, W5b = T.erasing - 0.05;
const W8a = T.repair + 0.35, W8b = T.think - 0.1;
const grow = (t: number) => 1 + 0.22 * outBack(k(t, T.outgrow0 - 0.15, 0.6, (q) => q)) * (1 - k(t, T.not0 - 0.2, 0.55, inOut));

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.mat, pose: Pose = JALSA, s = HS; const flip = false;
  if (t < ST[1] - 0.35) {   // hook: sits; stands and grows on "outgrow"; shrinks back and sits on "Not even"
    pose = JALSA;
    if (t > T.outgrow0 - 0.3) pose = settle(JALSA, STAND, t, T.outgrow0 - 0.3, 0.6);
    if (t > T.not0 - 0.25) pose = settle(STAND, JALSA, t, T.not0 - 0.25, 0.65);
    s = HS * grow(t);
  } else if (t < ST[3] - 0.2) {   // 1–2: down into sujud, rises to sit on "rise"; hands open on "forgive"
    pose = settle(JALSA, SUJ, t, ST[1] - 0.35, 0.5);
    if (t > T.rise - 0.1) pose = settle(SUJ, JALSA, t, T.rise - 0.1, 0.65);
    if (t > ST[2] - 0.1) pose = settle(JALSA, JDUA, t, ST[2] - 0.1, 0.55);
  } else if (t < ST[4] - 0.2) {   // 3: stands, proud; head drops on "fault"
    pose = settle(JDUA, STAND, t, ST[3] - 0.2, 0.55);
    if (t > T.prayed - 0.2) pose = settle(STAND, PROUD, t, T.prayed - 0.2, 0.5);
    if (t > T.fault + 0.15) pose = settle(PROUD, LOW, t, T.fault + 0.15, 0.5);
  } else if (t < ST[5] - 0.1) {   // 4: sits with open hands, then sujud
    pose = settle(LOW, JDUA, t, ST[4] - 0.2, 0.6);
    if (t > T.down - 0.3) pose = settle(JDUA, SUJ, t, T.down - 0.3, 0.7);
  } else if (t < W8a) {   // 5–7: rises, walks to the stain; looks up under the dome; reaches to the door
    pose = settle(SUJ, STAND, t, ST[5] - 0.1, 0.5);
    if (t > W5a && t < W5b) {const w = stroll(t, W5a, W5b, X.mat, X.stand, STAND, HS); x = w.x; pose = w.pose;}
    else if (t >= W5b) {
      x = X.stand; pose = STAND;
      if (t > T.protects - 0.15) pose = settle(STAND, P.lookup, t, T.protects - 0.15, 0.5);
      if (t > T.door - 0.1) pose = settle(P.lookup, P.reach, t, T.door - 0.1, 0.5);
    }
  } else if (t < ST[11] - 0.1) {   // 8–10: walks through the door to the night mat, sits; sujud on "return"
    if (t < W8b) {const w = stroll(t, W8a, W8b, X.stand, X.night, STAND, HS); x = w.x; pose = w.pose;}
    else {
      x = X.night; pose = settle(STAND, JALSA, t, W8b, 0.6);
      if (t > T.new9 - 0.2) pose = settle(JALSA, {...JALSA, head: -8}, t, T.new9 - 0.2, 0.5);
      if (t > ST[10] - 0.2) pose = settle({...JALSA, head: -8}, JALSA, t, ST[10] - 0.2, 0.5);
      if (t > T.return10 - 0.35) pose = settle(JALSA, SUJ, t, T.return10 - 0.35, 0.7);
    }
  } else if (t < ST[13] + 0.2) {   // the question: rises and thinks
    x = X.night; pose = settle(SUJ, P.think, t, ST[11] - 0.1, 0.7);
  } else {   // back to the frame-1 picture
    x = X.night; pose = settle(P.think, JALSA, t, ST[13] + 0.2, 0.8);
  }
  const still = win(t, T.still - 0.1, ST[3] - 0.3, 0.3, 0.3);   // "sit still": the breath almost stops
  pose = {...pose, lean: pose.lean + 0.9 * (1 - 0.8 * still) * Math.sin(t * 1.7)};
  return {x, y: GROUND, pose, s, flip};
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
const HOOKV = at(X.mat + 80, GROUND, 1), GROWV = at(X.mat + 70, GROUND, 0.86, 1450), STILLV = at(X.mat + 130, GROUND, 1.3, 1470);
const SAYV = at(X.mat + 100, GROUND, 1.0, 1440), PROUDV = at(X.mat + 60, GROUND, 0.92, 1450), G5 = at(1250, GROUND, 0.72, 1430);
const G6 = at(1130, GROUND, 0.86, 1440), G7 = at(1360, GROUND, 0.74, 1430), NIGHTV = at(X.night + 80, GROUND, 1.0, 1440);
const WIDE = at(X.night, GROUND, 0.34, 1320), PRESV = at(X.night + 110, GROUND, 1.22, 1460), CBV = at(X.night + 100, GROUND, 1.05, 1450);
const QV = at(X.night + 40, GROUND, 0.9, 1440);
const camAtT = (t: number): Cam => {
  if (t < T.not0 - 0.25) return go(HOOKV, GROWV, k(t, T.outgrow0 - 0.3, 0.7, inOut));                         // eases back as he grows
  if (t < ST[1] - 0.3) return go(GROWV, HOOKV, k(t, T.not0 - 0.25, 0.7, inOut));
  if (t < T.say - 0.3) return go(HOOKV, STILLV, k(t, T.sit - 0.3, 1.1, inOut));                                // PUSH-IN: sit still
  if (t < ST[3] - 0.25) return go(STILLV, SAYV, k(t, T.say - 0.3, 1.0, inOut));
  if (t < ST[4] - 0.2) return go(SAYV, PROUDV, k(t, ST[3] - 0.25, 0.7, inOut));
  if (t < ST[5]) return go(PROUDV, SAYV, k(t, ST[4] - 0.2, 0.7, inOut));
  if (t < T.protects - 0.4) return go(SAYV, G5, k(t, ST[5], W5b - ST[5] + 0.2, inOut));
  if (t < ST[7] - 0.1) return go(G5, G6, k(t, T.protects - 0.4, 0.8, inOut));
  if (t < W8a) return go(G6, G7, k(t, ST[7] - 0.1, 0.8, inOut));
  if (t < T.repeats - 0.55) return go(G7, NIGHTV, k(t, W8a, W8b - W8a + 0.3, inOut));
  if (t < T.presence - 0.3) return go(NIGHTV, WIDE, k(t, T.repeats - 0.55, 1.0, inOut));                     // BIG PULL-BACK: the posture repeats
  if (t < ST[10] - 0.15) return go(WIDE, PRESV, k(t, T.presence - 0.3, 1.3, inOut));                           // PUSH-IN: a new presence
  if (t < ST[11] - 0.1) return go(PRESV, CBV, k(t, ST[10] - 0.15, 0.9, inOut));
  return go(CBV, QV, k(t, ST[11] - 0.1, 0.9, inOut));
};

// light column (world)
const Column: React.FC<{x: number; top: number; bottom: number; w0: number; w1: number; o: number; t: number; id: string}> = ({x, top, bottom, w0, w1, o, t, id}) => o <= 0.001 ? null : (
  <g opacity={o}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4dc" stopOpacity={0} /><stop offset="0.3" stopColor="#fff4dc" stopOpacity={0.55} /><stop offset="1" stopColor="#fff1d2" stopOpacity={0.45} /></linearGradient></defs>
    <path d={`M${x - w0} ${top} L${x + w0} ${top} L${x + w1} ${bottom} L${x - w1} ${bottom} Z`} fill={`url(#${id})`} />
    {Array.from({length: 6}).map((_, n) => {const ph = (t * 0.45 + n / 6) % 1; return <circle key={n} cx={x - w1 * 0.6 + n * w1 * 0.24 + 10 * Math.sin(t + n)} cy={mix(top + 300, bottom - 120, 1 - ph)} r={7} fill={C.white} opacity={Math.sin(Math.PI * ph) * 0.8} />;})}
  </g>
);
// dust puff where the forehead meets the earth
const Puff: React.FC<{x: number; p: number}> = ({x, p}) => p <= 0 || p >= 1 ? null : (
  <g opacity={1 - p}>{[-1, -0.4, 0.4, 1].map((d, i) => <circle key={i} cx={x + d * (30 + 70 * p)} cy={GROUND - 12 - 26 * p * (1 - Math.abs(d) * 0.4)} r={10 + 14 * p} fill={C.ground2} stroke={C.ink} strokeOpacity={0.25} strokeWidth={3} />)}</g>
);

export const B14: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second becomes frame 1 (seamless loop)
  const m = moodAt(t, [[0, 'dawn'], [T.say - 0.1, 'gold'], [ST[3] - 0.1, 'dusk'], [ST[4] - 0.1, 'gold'], [ST[5] - 0.1, 'dusk'], [T.covers - 0.15, 'gold'],
    [ST[8] - 0.15, 'night'], [T.new9 - 0.3, 'dawn'], [ST[10] - 0.1, 'gold'], [ST[11] - 0.1, 'dawn']]);
  const night = win(t, ST[8] - 0.5, T.new9 - 0.1, 0.6, 0.6);
  let cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  if (loopIn > 0) {const f = HOOKV; const dx = hx - X.mat; cam = {x: mix(cam.x, f.x + dx, loopIn), y: mix(cam.y, f.y, loopIn), z: mix(cam.z, 1, loopIn)};}
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y) + Math.abs(H0.pose.lean - Hp.pose.lean) * 0.6 + Math.abs(H0.s - Hp.s) * 300;
  const head = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const chest = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const ink = m.ink;
  const sunPos = [cam.x + 330 / cam.z, cam.y + 140 / cam.z];
  const wideO = win(t, T.repeats - 0.6, T.presence + 0.6, 0.4, 0.6);

  // light columns: hook "forgiveness", line 2 "forgive", line 10 "return"
  const col0 = win(t, T.forgive0 - 0.25, T.not0 + 0.6, 0.3, 0.5);
  const colF = win(t, T.forgive2 - 0.25, ST[3] - 0.05, 0.3, 0.3);
  const colR = win(t, T.return10 - 0.2, ST[11] + 0.3, 0.4, 0.5);
  const heartGlow = Math.max(win(t, T.forgive2 - 0.05, ST[3] - 0.1, 0.3, 0.3), win(t, T.new9 - 0.25, ST[10] + 0.6, 0.3, 0.5), win(t, T.return10, ST[11], 0.3, 0.4));
  // hook: the two prostrations either side of him
  const ghost = outBack(k(t, T.two0 - 0.15, 0.45, (q) => q)) * (1 - k(t, ST[1] - 0.4, 0.35));
  // 1 the dust puff on going down (line 4)
  const puff = (t - (T.down + 0.35)) / 0.7;
  // 3 the bubble, the tick, the crown, the cross
  const b3 = outBack(k(t, T.prayed - 0.35, 0.45, (q) => q)), b3out = k(t, ST[4] - 0.35, 0.3);
  const crownIn = outBack(k(t, T.without - 0.1, 0.4, (q) => q)), crownFall = k(t, T.fault + 0.25, 0.6, (q) => q * q);
  const cross3 = k(t, T.fault - 0.05, 0.35, (q) => clamp(q));
  // 5–7 the stain, the cloud (punishment) wiped on "erasing", the cloth, the rain + the dome, the door
  const stageO = 1 - k(t, ST[9] - 0.5, 0.5);
  const blotP = k(t, ST[5] - 0.2, 0.5, (q) => q);
  const cloud1 = k(t, ST[5] - 0.1, 0.5) * (1 - k(t, T.erasing - 0.05, 0.55, inOut));
  const clothD = k(t, T.covers - 0.2, 0.55, (q) => q);
  const rainO = win(t, T.protects - 0.25, ST[7] + 0.3, 0.3, 0.4);
  const domeP = k(t, T.protects - 0.05, 0.55, inOut), domeO = 1 - k(t, ST[7] + 0.25, 0.5);
  const doorUp = outBack(k(t, T.opens - 0.25, 0.55, (q) => q)), doorOpen = k(t, T.door - 0.05, 0.8, inOut);
  // 8 the thought bubble ("I did this a moment ago") and its cross
  const b8 = outBack(k(t, T.think - 0.1, 0.45, (q) => q)), b8out = k(t, ST[9] - 0.25, 0.3), cross8 = k(t, T.ago - 0.05, 0.35, (q) => clamp(q));
  // 9 the row of mats with figures sitting the same way
  const rowP = (j: number) => outBack(k(t, T.repeats - 0.45 + (Math.abs(j) - 1) * 0.12 + (j < 0 ? 0.05 : 0), 0.4, (q) => q)) * (1 - k(t, ST[10] - 0.3, 0.5));
  // the mats
  const mat1O = 1 - k(t, W5a + 0.4, 0.4);
  const mat2P = k(t, W8b - 0.4, 0.5, outBack), mat2O = t < W8b - 0.4 ? 0 : 1;
  const matX = (x: number) => x + 60;

  // the question
  const qPop = (w: number) => outBack(k(t, w - 0.12, 0.4, (q) => q));
  const qOut = k(t, ST[13] - 0.15, 0.4, inOut);
  const qBob = (n: number) => 10 * Math.sin(t * 4 + n * 1.3) * win(t, ST[12] - 0.1, ST[13], 0.3, 0.3);
  const QP = [{w: T.coverQ, label: 'COVER'}, {w: T.protQ, label: 'PROTECTION'}, {w: T.repairQ, label: 'REPAIR'}];

  // ---------------- the phrase (screen space) ----------------
  const hookOut = k(t, ST[1] - 0.35, 0.35);
  const bump = (d: number) => (d > 0 && d < 0.5 ? Math.sin((Math.PI * d) / 0.5) : 0);
  const swell1 = E1b.map((e) => 0.14 * bump(t - e + 0.05));
  const climb2 = k(t, T.forgive2 - 0.2, 0.8, inOut);
  const out2 = k(t, ST[3] - 0.2, 0.4);
  const climb10 = k(t, T.outgrow10 - 0.2, 0.9, inOut);
  const out10 = k(t, ST[11] + 0.05, 0.45);
  const endO = k(t, ST[13] - 0.2, 0.4) * (1 - loopIn);
  const phraseC = night > 0.5 ? C.accL : C.acc;

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(1 - night) ** 3 * (1 - wideO * 0.7)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <defs>
          <mask id="b14dome"><rect x={-4000} y={-4000} width={14000} height={10000} fill="white" />
            <path d={`M${X.stand - 240} ${GROUND + 5} A 240 ${264} 0 0 1 ${X.stand + 240} ${GROUND + 5} Z`} fill="black" opacity={clamp(domeP * 1.6 - 0.3)} /></mask>
        </defs>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          {/* light columns */}
          <Column x={X.mat + 40} top={GROUND - 1050} bottom={GROUND} w0={90} w1={250} o={col0} t={t} id="b14c0" />
          <Column x={X.mat + 60} top={GROUND - 1000} bottom={GROUND} w0={90} w1={250} o={colF} t={t} id="b14cf" />
          <Column x={X.night + 90} top={GROUND - 1000} bottom={GROUND} w0={90} w1={260} o={colR} t={t} id="b14cr" />
          {/* the first mat */}
          <Mat x={matX(X.mat)} w={380} o={mat1O} />
          {/* hook: the two prostrations either side of him */}
          {ghost > 0.01 && <>
            <Figure x={X.mat - 330} pose={SUJ} s={HS * 0.92} c={ink} o={0.26 * clamp(ghost)} />
            <Figure x={X.mat + 300} pose={SUJ} s={HS * 0.92} c={ink} o={0.26 * clamp(ghost)} />
          </>}
          {/* 5–7 the stain and its cloud, the cloth, the door */}
          {stageO > 0 && <g opacity={stageO}>
            <Blot x={X.blot} p={blotP} t={t} />
            {cloud1 > 0.01 && <g transform={`translate(${X.blot - 190 * (1 - cloud1)} ${GROUND - 620}) scale(${cloud1} ${0.6 + 0.4 * cloud1}) translate(${-X.blot} ${-(GROUND - 620)})`}>
              <Cloud x={X.blot} y={GROUND - 620} s={0.85} t={t} o={clamp(cloud1 * 1.5)} /></g>}
            {cloud1 > 0.05 && <Rain t={t} xa={X.blot - 170} xb={X.blot + 190} y0={GROUND - 530} o={0.8 * cloud1} c="#5d6670" n={16} />}
            <Cloth x={X.blot} drop={clothD} w={360} h={110} />
            {doorUp > 0.01 && <g transform={`translate(0 ${GROUND}) scale(1 ${doorUp}) translate(0 ${-GROUND})`}><Door x={X.door} open={doorOpen} ink={ink} light={clamp(1 - 1.2 * night)} o={1 - k(t, W8b, 0.6)} /></g>}
          </g>}
          {/* 6 the rain of its effects, stopped by the dome */}
          {rainO > 0 && <g mask="url(#b14dome)">
            <Rain t={t} xa={X.stand - 330} xb={X.stand + 330} y0={GROUND - 600} o={rainO} n={30} />
          </g>}
          {rainO > 0 && <Cloud x={X.stand} y={GROUND - 690} s={0.8} t={t} o={rainO} />}
          <Dome x={X.stand} r={240} p={domeP} o={domeO} />
          {/* 8–9 the night mat and the row of mats */}
          <Mat x={matX(X.night)} p={mat2P} w={380} o={mat2O} />
          {ROW.map((j) => {const p = rowP(j); if (p <= 0.01) return null; const xx = X.night + j * 420;
            return <g key={j} opacity={clamp(p * 1.5)}>
              <Mat x={matX(xx)} w={380} p={clamp(p)} />
              <g transform={`translate(${xx} ${GROUND}) scale(${0.85 + 0.15 * p}) translate(${-xx} ${-GROUND})`}><Figure x={xx} pose={JALSA} s={HS} c={ink} o={0.32} /></g>
            </g>;})}
          {/* 4 the puff where the forehead meets the earth */}
          <Puff x={headAt(X.mat, SUJ, HS)[0]} p={puff} />
          {/* motion trail */}
          {speed > 8 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={ink} flip={H0.flip} />
          {heartGlow > 0.01 && <Heart x={chest[0]} y={chest[1]} r={16} o={heartGlow} glow={0.9} />}
          {/* 3 the crown on "without fault" (falls off on "fault") */}
          {crownIn > 0.01 && crownFall < 1 && <Crown x={head[0] + 40 * crownFall} y={head[1] - 62 + 380 * crownFall} s={0.55 * crownIn} rot={60 * crownFall} o={1 - crownFall} />}
          {/* 3 the bubble with the tick, struck */}
          {b3 > 0.01 && b3out < 1 && <g transform={`translate(${head[0] + 170} ${head[1] - 230}) scale(${b3 * (1 - b3out)}) translate(${-(head[0] + 170)} ${-(head[1] - 230)})`}>
            <Bubble x={head[0] + 170} y={head[1] - 230} r={105} from={[head[0] + 40, head[1] - 60]} ink={ink}><Glyph kind="check" s={2.1} /></Bubble>
            <Cross x={head[0] + 170} y={head[1] - 230} r={78} p={cross3} />
          </g>}
          {/* 8 the thought bubble: the clock and the loop ("I did this a moment ago"), struck */}
          {b8 > 0.01 && b8out < 1 && <g transform={`translate(${head[0] + 150} ${head[1] - 250}) scale(${b8 * (1 - b8out)}) translate(${-(head[0] + 150)} ${-(head[1] - 250)})`}>
            <Bubble x={head[0] + 150} y={head[1] - 250} r={115} from={[head[0] + 30, head[1] - 60]} ink="#25221f">
              <g transform="translate(-34 0)"><Glyph kind="clock" s={1.25} /></g><g transform="translate(40 4)"><LoopGlyph s={1.05} /></g></Bubble>
            <Cross x={head[0] + 150} y={head[1] - 250} r={84} p={cross8} />
          </g>}
          {/* the loop: the frame-1 mat under him again */}
          {loopIn > 0 && <Mat x={matX(hx)} w={380} o={loopIn} />}
        </g>
        {/* 11–12 the three choices (screen space) */}
        {t > T.coverQ - 0.15 && qOut < 1 && QP.map((q, n) => {const p = qPop(q.w); if (p <= 0) return null; const cx = 230 + n * 310, cy = 820 + qBob(n);
          return <g key={n} opacity={clamp(p * 2) * (1 - qOut)} transform={`translate(${cx} ${cy}) scale(${p * (1 - 0.3 * qOut)})`}>
            <circle r={125} fill={C.white} stroke={ink} strokeWidth={6} />
            {n === 0 && <g transform={`translate(0 52) scale(0.5) translate(${-X.blot} ${-GROUND})`}><Blot x={X.blot} t={t} /><Cloth x={X.blot} drop={1} w={360} h={110} /></g>}
            {n === 1 && <Shield x={0} y={-4} s={0.95} glow={0.4} />}
            {n === 2 && <g transform={`translate(26 92) scale(0.42) translate(${-X.door} ${-GROUND})`}><Door x={X.door} open={1} light={0.6} /></g>}
            <text y={170} textAnchor="middle" fontFamily={FT.enB} fontSize={28} letterSpacing={3} fill={ink}>{q.label}</text>
          </g>;})}
      </svg>

      <PhraseWords words={PH} enter={PH.map(() => -1)} t={t} y={770} size={104} glow={0.25} out={hookOut} o={(t < ST[2] ? 1 : 0) * (1 - loopIn)} />
      {t > ST[1] + 0.5 && t < ST[4] && <PhraseWords words={PH} enter={E1.map((e) => e - 0.08)} swell={swell1} t={t} y={770 - 50 * climb2} size={100} scale={1 + 0.08 * climb2} glow={0.3 + 0.7 * climb2} out={out2} />}
      {t > ST[10] - 0.3 && t < ST[12] && <PhraseWords words={PH} enter={E10.map((e) => e - 0.08)} t={t} y={770 - 40 * climb10} size={98} scale={1 + 0.1 * climb10} glow={0.35 + 0.8 * climb10} out={out10} c={phraseC} />}
      {loopIn > 0 && <PhraseWords words={PH} enter={PH.map(() => -1)} t={t} y={770} size={104} glow={0.25} o={loopIn} />}

      <SeriesLabel text="MY PRAYER · 14" o={1 - endO * 0.6} c={night > 0.5 ? '#8e98ad' : C.mute} />
      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={1 - loopIn} size={50} top={300} ink={m.cap} inkAr={m.capAr} />
      {loopIn > 0 && <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} force={0} o={loopIn} size={50} top={300} ink={C.ink} inkAr="#4a4540" />}
      {endO > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: endO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
