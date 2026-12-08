import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b13.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, outCubic, loadFonts,
  Figure, P, lerpPose, Pose, headAt, chestAt, Captions, SeriesLabel, Heart, Star, Phone, Chain, Coins, Rise, Mat, PraiseWaves,
  hillAt, moodAt, Sky, Ground, Cam, camTransform, stroll, settle, PhraseWords,
} from './kit';

// =====================================================================================
// Track B · 13 · سُبْحَانَ رَبِّيَ الْأَعْلَى (Subhana Rabbi al-A'la), kit v2
// From "My Prayer" by Yasser Fares, Ch.8 "Prostration and the Pause Between - The Summit of Nearness", printed p.44–45
// ("You place the most honoured outward part of yourself - your face and forehead - upon the earth in submission to your
// Creator. Prostration before Allah is not humiliation that destroys human dignity. It is honour that frees. One who truly
// prostrates to Allah does not sell dignity to desire, money or another human being, because the forehead has learnt to whom
// absolute surrender belongs. … You are in the lowest posture of the prayer while glorifying your Lord, the Most High. … the
// more truthful the servant becomes in prostration before Allah, the more that prostration raises him. … Do not make sujud a
// hurried passage. … place before Him your weakness and need. You do not need polished language. Allah knows what is in the
// heart before the tongue gives it words.")
// Hook (hookscore 73.0 → 81.4, 3 rounds): "Rushing your sujud? Don't skip the moment that raises you."
// Phrase Arabic: trackb/phrases.json "sujud" only. Not Qur'an: no verse window (music may play).
// The hadith the section mentions (nearest in sujud) is NOT used: nothing is attributed to the Prophet ﷺ in this episode.
//
// WORLD (one road, x): 540 the first mat (hook, lines 1–4) · a star of light far above the mat at y GROUND−2100, only seen in
//   the pull-back (line 3) · he walks to 1050 (line 5) · desire (a glowing phone) 1350, money (a stack of coins) 1620, people
//   (a teal figure beckoning) 1900 rise on the road (line 6) · he walks past them to 2250, they sink as he passes (line 7) ·
//   a hill rises under him at 2250 (raised) · the night mat at 2250 (lines 8–9) · the hill again (line 10) · question at 2250.
// MOODS: dawn (hook) → gold (the Most High) → dawn (lowest) → gold (the pull-back) → dusk (humiliation) → gold (frees) →
//   dawn (the forehead that knows) → dusk (desire, money, people) → gold (raised) → night (next prayer) → gold (callback) → dawn.
//
// STORYBOARD (line → picture → what it says)
//  0  hook → dawn; frame 1: he is in sujud on the mat, the phrase large in Arabic, the hook caption; on "Rushing" he bobs up and
//        down fast (motion trail) = the hurried sujud; on "Don't skip" he settles still; on "raises" a column of light comes down
//        and soft dots of light rise from him                          → staying in sujud is what raises you
//  1  "Your forehead, the most honoured part of you, touches the earth." → he stands; on "forehead" an orange ring lights round
//        his head; on "honoured" a small gold star pops above it; on "touches" he goes down into sujud (overshoot), PUSH-IN,
//        a puff of dust where his forehead meets the earth                 → the most honoured part placed on the ground
//  2  "You say: Subhana Rabbi al-A'la. Glory be to my Lord, the Most High." → the phrase drops in word by word as he says it;
//        gold; on "Most High" the phrase climbs and glows; the camera eases back a little             → the words of sujud
//  3  "Body at its lowest. Words for the Highest." → dawn; on "lowest" the camera pushes in low on him, a dashed line along the
//        ground; on "Highest" BIG PULL-BACK (zoom ≈ 0.3): gold, a tall column of light rises from the tiny figure to a star far
//        above                                                           → the lowest posture, the Most High
//  4  "Not humiliation: an honour that frees." → back in; on "humiliation" (dusk) grey chains lay themselves over his back;
//        on "frees" (gold) they snap and fall away, his heart glows       → sujud frees, it does not humiliate
//  5  "A forehead that knows who it bows to" → dawn; he rises and walks right (trail, planted feet); on "knows" the ring lights
//        round his head again
//  6  "won't sell its dignity to desire, money, or people." → dusk; wide; a glowing phone (desire), a stack of coins (money) and
//        a teal figure beckoning (people) rise on the road as each is named and lean toward him; he stands upright, chin up,
//        his heart glows                                                → what a forehead that bows to Allah won't sell to
//  7  "The more truthful your sujud, the higher it raises you." → he walks on past them (they sink into the ground as he passes),
//        goes down into sujud on "sujud"; gold; on "higher" a hill grows under him and lifts him; PUSH-IN  → sujud raises you
//  8  "Next prayer, don't rush your sujud." → night; the hill sinks, a mat unrolls; on "rush" he bobs fast (trail); on "sujud"
//        he settles still                                                → the practice
//  9  "Bring Him your need, in plain words. He knows your heart." → PUSH-IN on him; on "need" soft waves rise from his head; on
//        "heart" his heart glows                                         → plain words, He knows
// 10  "Subhana Rabbi al-A'la: face on the earth, and raised." → gold; the phrase drops in word by word, climbs and glows; on
//        "raised" the hill lifts him again and the column of light returns  → the callback
// 11  END QUESTION → he rises and thinks; three pictures pop as named: DESIRE (phone), MONEY (coins), PEOPLE (teal figure)
// 12  "One word below." → the pictures bob
// 13–14 end card → series promise + follow + book line; he goes down into sujud; the last half second returns to the frame-1
//        picture (sujud on the mat, the phrase large, the hook caption) for the loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const PH = ['سُبْحَانَ', 'رَبِّيَ', 'الْأَعْلَى'];   // trackb/phrases.json: sujud, entered word by word
const PHS = PH.join(' ');

const AR = [
  'تستعجل في سجودك؟ لا تفوّت اللحظة التي ترفعك.', 'جبهتُك، أكرمُ ما فيك، تلامس الأرض.', `وتقول: ${PHS}.`,
  'جسدُك في أدنى موضع، وكلماتُك للأعلى.', 'ليس ذُلًّا، بل شرفٌ يُحرِّرك.', 'جبهةٌ تعرف لمن تسجد',
  'لا تبيع كرامتها لشهوةٍ، ولا لمالٍ، ولا لبشر.', 'كلّما صدق سجودك، رفعك أعلى.', 'في صلاتك القادمة، لا تستعجل في سجودك.',
  'قدِّم له حاجتك بكلماتٍ بسيطة. هو يعلم ما في قلبك.', `${PHS}: الوجه على الأرض، وأنت مرفوع.`,
  'ما الأصعب ألّا تخضع له: الشهوة، أم المال، أم الناس؟', 'كلمة واحدة في التعليقات.', 'كلَّ يوم، عبارةٌ من صلاتك.', 'تابعنا للعبارة القادمة.',
];
const KEY_EN = [['rushing', 'raises'], ['forehead', 'honoured', 'earth'], ['subhana', 'rabbi', 'al', 'most', 'high'], ['lowest', 'highest'],
  ['humiliation', 'frees'], ['knows', 'bows'], ['dignity', 'desire', 'money', 'people'], ['truthful', 'higher', 'raises'], ['rush'],
  ['need', 'plain', 'heart'], ['subhana', 'rabbi', 'al', 'raised'], ['desire', 'money', 'people'], ['word'], ['every', 'day'], ['follow']];
const KEY_AR = [['تستعجل', 'ترفعك'], ['جبهتُك', 'أكرمُ', 'الأرض'], [PHS], ['أدنى', 'للأعلى'], ['ذُلًّا', 'يُحرِّرك'], ['تعرف', 'تسجد'],
  ['كرامتها', 'لشهوةٍ', 'لمالٍ', 'لبشر'], ['صدق', 'رفعك'], ['لا تستعجل'], ['حاجتك', 'بسيطة', 'قلبك'], [PHS, 'مرفوع'],
  ['الشهوة', 'المال', 'الناس'], ['كلمة'], ['كلَّ يوم'], ['تابعنا']];

const HS = 1.35;
const X = {mat: 540, w5: 1050, desire: 1350, money: 1620, people: 1900, raise: 2250};
const STAR_Y = GROUND - 2100;
const HILL_H = 170;

// poses
const SUJ: Pose = P.sujud;
const RUSH: Pose = {...P.sujud, lean: 52, head: 6};                       // half up from sujud (the hurried bob)
const UP: Pose = {...P.stand, head: -16};
const FIRM: Pose = {...P.stand, lean: -3, head: -12};                      // upright, chin up: won't sell

const T = {
  rushing: wt(0, 'rushing'), dont0: wt(0, 'dont'), raises0: wt(0, 'raises'), forehead1: wt(1, 'forehead'), honoured: wt(1, 'honoured'),
  touches: wt(1, 'touches'), glory: wt(2, 'glory'), most: wt(2, 'most'), lowest: wt(3, 'lowest'), highest: wt(3, 'highest'),
  humil: wt(4, 'humiliation'), frees: wt(4, 'frees'), knows5: wt(5, 'knows'), wont: wt(6, 'wont'), dignity: wt(6, 'dignity'),
  desire: wt(6, 'desire'), money: wt(6, 'money'), people: wt(6, 'people'), sujud7: wt(7, 'sujud'), higher: wt(7, 'higher'),
  rush8: wt(8, 'rush'), sujud8: wt(8, 'sujud'), need: wt(9, 'need'), heart9: wt(9, 'heart'), raised10: wt(10, 'raised'),
  desireQ: wt(11, 'desire'), moneyQ: wt(11, 'money'), peopleQ: wt(11, 'people'),
};
const W5a = ST[5] + 0.35, W5b = ST[6] - 0.05;
const W7a = T.people + 0.45, W7b = T.higher - 0.85;
// the hill that raises him: line 7 and line 10
const hillP = (t: number) => Math.max(k(t, T.higher - 0.15, 0.9, outBack) * (1 - k(t, ST[8] - 0.1, 0.6, inOut)),
  k(t, T.raised10 - 0.25, 0.8, outBack) * (1 - k(t, ST[11] + 0.2, 0.8, inOut)));
const hill = (t: number) => hillAt(X.raise, 520, HILL_H * hillP(t));
// the hurried bob: up and down three times inside [a, b]
const bob = (t: number, a: number, b: number) => (t > a && t < b ? Math.abs(Math.sin(((t - a) / (b - a)) * Math.PI * 3)) * Math.sin(Math.PI * clamp((t - a) / (b - a))) ** 0.3 : 0);

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.mat, pose: Pose = SUJ; const flip = false;
  if (t < ST[1] - 0.15) {   // hook: hurried bobbing, then still
    pose = lerpPose(SUJ, RUSH, bob(t, 0.12, T.dont0 - 0.05));
  } else if (t < ST[2] - 0.2) {   // stands, then goes down on "touches"
    pose = settle(SUJ, P.stand, t, ST[1] - 0.15, 0.7);
    if (t > T.honoured) pose = settle(P.stand, UP, t, T.honoured, 0.5);
    if (t > T.touches - 0.35) pose = settle(UP, SUJ, t, T.touches - 0.35, 0.7);
  } else if (t < W5a) {   // 2–4: in sujud
    pose = SUJ;
    if (t > ST[5] - 0.2) pose = settle(SUJ, P.stand, t, ST[5] - 0.2, 0.55);
  } else if (t < W7a) {   // 5–6: walks to 1050, then stands firm
    if (t < W5b) {const w = stroll(t, W5a, W5b, X.mat, X.w5, P.stand, HS); x = w.x; pose = w.pose;}
    else {x = X.w5; pose = settle(P.stand, FIRM, t, W5b, 0.5);
      if (t > T.wont && t < T.wont + 0.7) pose = {...pose, head: pose.head + 9 * Math.sin((t - T.wont) * 18) * (1 - (t - T.wont) / 0.7)};}   // a small shake of the head
  } else if (t < ST[8] - 0.1) {   // 7: walks past them (from just after "people"), sujud before "higher", raised
    if (t < W7b) {const w = stroll(t, W7a, W7b, X.w5, X.raise, P.stand, HS); x = w.x; pose = w.pose;}
    else {x = X.raise; pose = settle(P.stand, SUJ, t, W7b, 0.7);}
  } else if (t < ST[11] - 0.1) {   // 8–10: in sujud; the hurried bob on "rush"
    x = X.raise; pose = lerpPose(SUJ, RUSH, bob(t, T.rush8 - 0.1, T.sujud8 + 0.05));
  } else if (t < ST[13] - 0.1) {   // the question: rises and thinks
    x = X.raise; pose = settle(SUJ, P.think, t, ST[11] - 0.1, 0.7);
  } else {   // back to the frame-1 picture
    x = X.raise; pose = settle(P.think, SUJ, t, ST[13] + 0.2, 0.8);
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
const HOOKV = at(X.mat + 80, GROUND, 1), STANDV = at(X.mat + 60, GROUND, 0.95, 1440), PUSH1 = at(X.mat + 140, GROUND, 1.25, 1470);
const SAYV = at(X.mat + 100, GROUND, 1.0, 1440), LOWV = at(X.mat + 140, GROUND, 1.32, 1400), WIDE = at(X.mat + 120, GROUND, 0.3, 1450);
const CHAINV = at(X.mat + 100, GROUND, 1.0, 1440), G5 = at(900, GROUND, 0.85, 1430), G6 = at(1480, GROUND, 0.6, 1430);
const G7 = at(X.raise + 80, GROUND, 0.9, 1440), RAISEIN = at(X.raise + 100, GROUND - HILL_H, 1.12, 1470);
const NIGHTV = at(X.raise + 90, GROUND, 0.95, 1440), PRAYIN = at(X.raise + 130, GROUND, 1.32, 1460);
const CBV = at(X.raise + 90, GROUND - HILL_H * 0.8, 0.88, 1440), QV = at(X.raise + 40, GROUND, 0.9, 1440);
const camAtT = (t: number): Cam => {
  if (t < ST[1] - 0.1) return {...HOOKV, z: 1 + 0.02 * k(t, 0, ST[1], (q) => q)};
  if (t < T.touches - 0.3) return go({...HOOKV, z: 1.02}, STANDV, k(t, ST[1] - 0.1, 0.8, inOut));
  if (t < ST[2] - 0.2) return go(STANDV, PUSH1, k(t, T.touches - 0.3, 1.1, inOut));                              // PUSH-IN: the forehead on the earth
  if (t < ST[3] - 0.2) return go(PUSH1, SAYV, k(t, T.most - 0.6, 1.2, inOut));
  if (t < T.highest - 0.9) return go(SAYV, LOWV, k(t, ST[3] - 0.2, T.lowest - ST[3] + 0.6, inOut));               // in low on "lowest"
  if (t < ST[4]) return go(LOWV, WIDE, k(t, T.highest - 0.9, 1.1, inOut));                                       // BIG PULL-BACK: the Highest
  if (t < W5a) return go(WIDE, CHAINV, k(t, ST[4], 0.8, inOut));
  if (t < W5b) return go(CHAINV, G5, k(t, W5a, W5b - W5a, inOut));
  if (t < W7a) return go(G5, G6, k(t, ST[6] - 0.2, 1.0, inOut));
  if (t < T.higher - 0.2) return go(G6, G7, k(t, W7a, W7b - W7a + 0.4, inOut));
  if (t < ST[8] - 0.15) return go(G7, RAISEIN, k(t, T.higher - 0.2, 1.0, inOut));                                // PUSH-IN: raised
  if (t < ST[9] - 0.1) return go(RAISEIN, NIGHTV, k(t, ST[8] - 0.15, 0.8, inOut));
  if (t < ST[10] - 0.15) return go(NIGHTV, PRAYIN, k(t, ST[9] - 0.1, ST[10] - ST[9], inOut));                     // PUSH-IN: plain words
  if (t < ST[11] - 0.1) return go(PRAYIN, CBV, k(t, ST[10] - 0.15, 1.0, inOut));
  return go(CBV, QV, k(t, ST[11] - 0.1, 0.9, inOut));
};

// light column (world)
const Column: React.FC<{x: number; top: number; bottom: number; w0: number; w1: number; o: number; t: number; id: string}> = ({x, top, bottom, w0, w1, o, t, id}) => o <= 0.001 ? null : (
  <g opacity={o}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4dc" stopOpacity={0} /><stop offset="0.3" stopColor="#fff4dc" stopOpacity={0.55} /><stop offset="1" stopColor="#fff1d2" stopOpacity={0.45} /></linearGradient></defs>
    <path d={`M${x - w0} ${top} L${x + w0} ${top} L${x + w1} ${bottom} L${x - w1} ${bottom} Z`} fill={`url(#${id})`} />
    {Array.from({length: 6}).map((_, n) => {const ph = (t * 0.45 + n / 6) % 1; return <circle key={n} cx={x - w1 * 0.6 + n * w1 * 0.24 + 10 * Math.sin(t + n)} cy={mix(top + 300, bottom - 120, ph)} r={7} fill={C.white} opacity={Math.sin(Math.PI * ph) * 0.8} />;})}
  </g>
);
// a ring of light round the head (the forehead that knows)
const HeadRing: React.FC<{x: number; y: number; o: number; t: number}> = ({x, y, o, t}) => o <= 0.001 ? null : (
  <g opacity={o}><circle cx={x} cy={y} r={70 + 4 * Math.sin(t * 5)} fill={C.sun} opacity={0.35} /><circle cx={x} cy={y} r={58} fill="none" stroke={C.acc} strokeWidth={7} /></g>
);
// dust puff where the forehead meets the earth
const Puff: React.FC<{x: number; p: number}> = ({x, p}) => p <= 0 || p >= 1 ? null : (
  <g opacity={1 - p}>{[-1, -0.4, 0.4, 1].map((d, i) => <circle key={i} cx={x + d * (30 + 70 * p)} cy={GROUND - 12 - 26 * p * (1 - Math.abs(d) * 0.4)} r={10 + 14 * p} fill={C.ground2} stroke={C.ink} strokeOpacity={0.25} strokeWidth={3} />)}</g>
);
// the three things he won't sell his dignity to
const Things: React.FC<{t: number; desire: number; money: number; people: number; lean: number; ink: string; sinkD: number; sinkM: number; sinkP: number}> = ({t, desire, money, people, lean, ink, sinkD, sinkM, sinkP}) => (
  <g>
    {desire > 0.001 && <g transform={`translate(${X.desire} ${GROUND + sinkD * 300}) rotate(${-lean * 10}) translate(${-X.desire} ${-GROUND})`} opacity={1 - sinkD}>
      <Phone x={X.desire} y={GROUND - 190 - 20 * Math.sin(t * 3)} s={0.95 * outBack(desire)} t={t} rot={-8} /></g>}
    {money > 0.001 && <g transform={`translate(${X.money} ${GROUND + sinkM * 300}) rotate(${-lean * 8}) translate(${-X.money} ${-GROUND})`} opacity={1 - sinkM}>
      <Coins x={X.money} n={money * 7} s={1.05} glow={0.6 * clamp(money)} /></g>}
    {people > 0.001 && <g transform={`translate(0 ${sinkP * 300})`} opacity={1 - sinkP}>
      <Figure x={X.people} y={GROUND + (1 - outBack(people)) * 120} pose={{...P.reach, lean: 6 + lean * 8, aR: [100 + 20 * Math.sin(t * 5), 120 + 25 * Math.sin(t * 5)]}} s={1.2} c={C.teal} flip o={clamp(people * 2)} /></g>}
  </g>
);

export const B13: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second becomes frame 1 (seamless loop)
  const m = moodAt(t, [[0, 'dawn'], [T.glory - 0.1, 'gold'], [ST[3] - 0.1, 'dawn'], [T.highest - 0.1, 'gold'], [T.humil - 0.1, 'dusk'], [T.frees - 0.1, 'gold'],
    [ST[5] - 0.1, 'dawn'], [T.dignity - 0.2, 'dusk'], [T.higher - 0.15, 'gold'], [ST[8] - 0.15, 'night'], [ST[10] - 0.1, 'gold'], [ST[11] - 0.1, 'dawn']]);
  const night = win(t, ST[8] - 0.5, ST[10] + 0.05, 0.6, 0.6);
  let cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  if (loopIn > 0) {const f = HOOKV; const dx = hx - X.mat; cam = {x: mix(cam.x, f.x + dx, loopIn), y: mix(cam.y, f.y, loopIn), z: mix(cam.z, 1, loopIn)};}
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y) + Math.abs(H0.pose.lean - Hp.pose.lean) * 0.6;
  const head = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const chest = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);

  // sun low behind the hills (screen-locked); in the pull-back the light far above
  const sunPos = [cam.x + 330 / cam.z, cam.y + 140 / cam.z];
  const wideO = win(t, T.highest - 0.1, ST[4] + 0.4, 0.4, 0.4);

  // 0 the answer: light comes down, dots rise; 3 the tall column to the star; 7/10 raised
  const col0 = win(t, T.raises0 - 0.2, ST[1] + 0.2, 0.3, 0.4);
  const colR = Math.max(win(t, T.higher - 0.2, ST[8] + 0.1, 0.4, 0.5), win(t, T.raised10 - 0.25, ST[11] + 0.2, 0.4, 0.5));
  const ringO = Math.max(win(t, T.forehead1 - 0.1, T.touches + 0.2, 0.25, 0.35), win(t, T.knows5 - 0.1, ST[6] + 0.3, 0.25, 0.4));
  const starTop = outBack(k(t, T.honoured - 0.05, 0.45, (q) => q)) * (1 - k(t, T.touches - 0.2, 0.3));
  const puff = (t - (T.touches + 0.25)) / 0.7;
  const lineLow = win(t, T.lowest - 0.15, ST[4] - 0.2, 0.3, 0.3);
  const heartGlow = Math.max(win(t, T.frees - 0.05, ST[5], 0.3, 0.4), win(t, T.dignity - 0.1, ST[7] + 0.2, 0.3, 0.4), win(t, T.heart9 - 0.1, ST[10] + 0.4, 0.3, 0.5));

  // 4 the chains
  const chainP = k(t, T.humil - 0.15, 0.55, inOut), chainB = k(t, T.frees - 0.1, 0.9, (q) => clamp(q)), chainO = t < ST[5] ? 1 : 0;

  // 6–7 the three things
  const lin = (q: number) => clamp(q);
  const desire = k(t, T.desire - 0.15, 0.45, lin), money = k(t, T.money - 0.15, 0.5, lin), people = k(t, T.people - 0.15, 0.5, lin);
  const pull = win(t, T.desire, W7a + 0.8, 0.5, 0.5);
  const sinkOf = (ix: number) => (t > W7a ? clamp((H0.x - (ix - 170)) / 140) : 0) + (t > ST[8] ? 1 : 0);

  // 8 the night mat
  const matP = k(t, ST[8] - 0.1, 0.5, outBack), mat2O = (t < ST[8] - 0.1 ? 0 : 1) * (1 - k(t, ST[11] + 0.1, 0.5));

  // the question
  const qPop = (w: number) => outBack(k(t, w - 0.12, 0.4, (q) => q));
  const qOut = k(t, ST[13] - 0.15, 0.4, inOut);
  const qBob = (n: number) => 10 * Math.sin(t * 4 + n * 1.3) * win(t, ST[12] - 0.1, ST[13], 0.3, 0.3);
  const QP = [{w: T.desireQ, label: 'DESIRE'}, {w: T.moneyQ, label: 'MONEY'}, {w: T.peopleQ, label: 'PEOPLE'}];

  // ---------------- the phrase (screen space) ----------------
  const hookOut = k(t, ST[1] - 0.35, 0.35);
  const e2 = L[2].words.slice(2, 5).map((w) => w[1] - 0.08);
  const climb2 = k(t, T.most - 0.15, 0.8, inOut);
  const out2 = k(t, ST[3] - 0.15, 0.4);
  const e10 = L[10].words.slice(0, 3).map((w) => w[1] - 0.08);
  const climb10 = k(t, T.raised10 - 0.3, 0.9, inOut);
  const out10 = k(t, ST[11] + 0.05, 0.45);
  const endO = k(t, ST[13] - 0.2, 0.4) * (1 - loopIn);
  const phraseC = night > 0.5 ? C.accL : C.acc;
  const ink = m.ink;
  const matX = (x: number) => x + 95;

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(1 - night) ** 3 * (1 - wideO * 0.7)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          {/* 3 the light far above: a star and rays (pull-back) */}
          {wideO > 0 && <g opacity={wideO}>
            {Array.from({length: 16}).map((_, n) => {const a = (n / 16) * Math.PI * 2 + t * 0.1; const r0 = 250, r1 = 470 + 60 * Math.sin(n * 2.1);
              return <line key={n} x1={X.mat + 120 + Math.cos(a) * r0} y1={STAR_Y + Math.sin(a) * r0} x2={X.mat + 120 + Math.cos(a) * r1} y2={STAR_Y + Math.sin(a) * r1} stroke={C.accL} strokeWidth={26} strokeLinecap="round" opacity={0.45} />;})}
            <Star x={X.mat + 120} y={STAR_Y} r={200 * outBack(k(t, T.highest - 0.05, 0.6, (q) => q))} glow={1} />
          </g>}
          <Column x={X.mat + 120} top={STAR_Y} bottom={GROUND} w0={60} w1={300} o={wideO * k(t, T.highest, 0.8)} t={t} id="b13cw" />
          <Ground m={m} />
          <rect x={-4000} y={GROUND + 2390} width={13000} height={6000} fill={m.ground} />
          {/* the hill that raises him (7, 10) */}
          {hillP(t) > 0.001 && (() => {const y = hill(t); const pts: string[] = []; for (let x = X.raise - 520; x <= X.raise + 520; x += 20) pts.push(`${x},${y(x).toFixed(1)}`);
            return <g><path d={`M${X.raise - 520} ${GROUND} L${pts.join(' L')} L${X.raise + 520} ${GROUND} Z`} fill={m.ground2} /><path d={`M${pts.join(' L')}`} fill="none" stroke={ink} strokeOpacity={0.3} strokeWidth={3} /></g>;})()}
          {/* columns of light: 0 and raised (7, 10) */}
          <Column x={X.mat + 100} top={GROUND - 950} bottom={GROUND} w0={90} w1={260} o={col0} t={t} id="b13c0" />
          <Column x={X.raise + 100} top={GROUND - HILL_H - 1000} bottom={GROUND - HILL_H * hillP(t)} w0={100} w1={270} o={colR} t={t} id="b13cr" />
          {/* 1st mat */}
          <Mat x={matX(X.mat)} w={380} o={1 - k(t, W5a + 0.5, 0.4)} />
          {/* 3 "lowest": a dashed line along the ground */}
          {lineLow > 0 && <line x1={X.mat - 260} x2={X.mat + 480} y1={GROUND + 18} y2={GROUND + 18} stroke={C.acc} strokeWidth={7} strokeDasharray="22 16" opacity={lineLow} />}
          {/* 6–7 the three things */}
          <Things t={t} desire={desire} money={money} people={people} lean={pull} ink={ink} sinkD={clamp(sinkOf(X.desire))} sinkM={clamp(sinkOf(X.money))} sinkP={clamp(sinkOf(X.people))} />
          {/* 8–9 the night mat */}
          <Mat x={matX(X.raise)} p={matP} w={380} o={mat2O * (1 - hillP(t))} />
          {/* 1 the puff where the forehead meets the earth */}
          <Puff x={headAt(X.mat, SUJ, HS)[0]} p={puff} />
          {/* motion trail */}
          {speed > 8 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={ink} flip={H0.flip} />
          <HeadRing x={head[0]} y={head[1]} o={ringO} t={t} />
          {starTop > 0.01 && <Star x={head[0]} y={head[1] - 110} r={30 * starTop} glow={0.8} />}
          {heartGlow > 0.01 && <Heart x={chest[0]} y={chest[1]} r={16} o={heartGlow} glow={0.9} />}
          {/* 4 the chains over his back */}
          {chainO > 0 && <>
            <Chain x0={X.mat - 170} y0={GROUND} x1={X.mat + 360} y1={GROUND} bow={-430} p={chainP} broken={chainB} />
            <Chain x0={X.mat - 110} y0={GROUND} x1={X.mat + 420} y1={GROUND} bow={-330} p={k(t, T.humil, 0.55, inOut)} broken={chainB} />
          </>}
          {/* 0 dots of light rising from him; 9 plain words rising */}
          {t > T.raises0 - 0.1 && t < ST[1] + 0.6 && [0, 1, 2, 3].map((n) => {const p = clamp((t - T.raises0 - n * 0.18) / 1.1); return p > 0 && p < 1 &&
            <Rise key={n} x={head[0] - 60 + n * 40} y={head[1] - 40 - p * 520} r={10} o={Math.sin(Math.PI * p)} />;})}
          <PraiseWaves x={head[0]} y={head[1] - 50} t={t} t0={T.need - 0.1} t1={T.heart9 - 0.2} rise={200} life={1.4} o={1} c={C.accL} />
          {/* the loop: the frame-1 mat under him again */}
          {loopIn > 0 && <Mat x={matX(hx)} w={380} o={loopIn} />}
        </g>
        {/* 11–12 the three choices (screen space) */}
        {t > T.desireQ - 0.15 && qOut < 1 && QP.map((q, n) => {const p = qPop(q.w); if (p <= 0) return null; const cx = 230 + n * 310, cy = 820 + qBob(n);
          return <g key={n} opacity={clamp(p * 2) * (1 - qOut)} transform={`translate(${cx} ${cy}) scale(${p * (1 - 0.3 * qOut)})`}>
            <circle r={125} fill={C.white} stroke={ink} strokeWidth={6} />
            {n === 0 && <Phone x={0} y={-5} s={0.5} t={t} rot={-8} />}
            {n === 1 && <Coins x={0} y={65} n={5} s={0.8} />}
            {n === 2 && <Figure x={-5} y={95} pose={{...P.reach, aR: [100, 120]}} s={0.52} c={C.teal} flip />}
            <text y={170} textAnchor="middle" fontFamily={FT.enB} fontSize={28} letterSpacing={3} fill={ink}>{q.label}</text>
          </g>;})}
      </svg>

      <PhraseWords words={PH} enter={PH.map(() => -1)} t={t} y={770} size={100} glow={0.25} out={hookOut} o={(t < ST[2] ? 1 : 0) * (1 - loopIn)} />
      {t > ST[2] - 0.2 && t < ST[4] && <PhraseWords words={PH} enter={e2} t={t} y={770 - 50 * climb2} size={98} scale={1 + 0.08 * climb2} glow={0.3 + 0.7 * climb2} out={out2} />}
      {t > ST[10] - 0.3 && t < ST[12] && <PhraseWords words={PH} enter={e10} t={t} y={770 - 40 * climb10} size={96} scale={1 + 0.1 * climb10} glow={0.35 + 0.8 * climb10} out={out10} c={phraseC} />}
      {loopIn > 0 && <PhraseWords words={PH} enter={PH.map(() => -1)} t={t} y={770} size={100} glow={0.25} o={loopIn} />}

      <SeriesLabel text="MY PRAYER · 13" o={1 - endO * 0.6} c={night > 0.5 ? '#8e98ad' : C.mute} />
      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={1 - loopIn} size={50} top={300} ink={m.cap} inkAr={m.capAr} />
      {loopIn > 0 && <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} force={0} o={loopIn} size={50} top={300} ink={C.ink} inkAr="#4a4540" />}
      {endO > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: endO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
