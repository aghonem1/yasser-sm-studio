import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b15.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, loadFonts,
  Figure, P, Pose, headAt, chestAt, Captions, SeriesLabel, Heart, Mat, Bubble, Glyph,
  moodAt, Sky, Ground, Cam, camTransform, stroll, settle, PhraseWords, Cross, Wall, Ripple, Letter, Palm, Hands,
} from './kit';

// =====================================================================================
// Track B · 15 · التَّحِيَّاتُ لِلَّهِ (At-tahiyyatu lillah), kit v2
// From "My Prayer" by Yasser Fares, Ch.10 "The Tashahhud - All Greetings Belong to Allah, and the Covenant Is Renewed", printed p.49–51
// ("After the second rak'ah, you sit for the tashahhud. … 'All greetings, prayers and pure words belong to Allah. …' The tashahhud begins
// with honouring and magnifying Allah. … Then you send peace upon the Prophet (peace and blessings be upon him), through whom the message
// reached you … Then you say: 'Peace be upon us and upon the righteous servants of Allah.' The prayer does not close you in upon yourself.
// Your salam reaches every righteous servant in the heavens and the earth. The prayer in which you were alone with your Lord reconnects
// you to the community of His servants. … Do not hurry through these final moments of intimate speech. They are a place of supplication,
// and how quickly the world will return with its noise.")
// Hook (hookscore 80.0 → 93.8, 3 rounds): "Prayed alone? Still not shut in. Your salam reaches every righteous servant."
// Phrase Arabic: trackb/phrases.json "tahiyyat" only (opening words). Not Qur'an: no verse window. The rest of the tashahhud is NOT shown
// in Arabic (it is hadith wording, not in phrases.json); the Arabic caption lines are plain MSA paraphrases of the English lines.
// Not used: the two testimonies, "servant before Messenger", the Abrahamic prayer (one idea per reel). Nothing drawn for the Prophet ﷺ:
// only a ribbon of light to the horizon and a sealed letter (the message) coming back along it.
//
// WORLD (one road, x): 540 the first mat (lines 0–3) with two brick walls either side (hook) and two faint teal servants at ±650 ·
//   the horizon glow at 1540, 650 px up (line 3) · he walks to the row at 1500 (line 4) · a row of teal servants on mats every 380 px
//   from -780 to 3780, seen in the pull-back (line 5) · lines 6–14 at 1500.
// MOODS: dawn (hook) → dusk ("shut in") → gold ("salam") → dawn (line 1) → gold ("say") → dawn (the Prophet, the message) → gold (us and
//   the servants) → night (the heavens and the earth; alone with your Lord) → dawn ("brought back") → dusk (don't rush) → gold (dua) →
//   dusk (the world's noise) → gold (callback) → dawn (question, end).
//
// STORYBOARD (line → picture → what it says)
//  0  hook → frame 1: he sits on the mat in the tashahhud, the phrase large in Arabic, the hook caption. "alone": his head drops. "Still":
//        two brick walls rise either side of him (dusk). "not shut in": the walls tip outward and fall flat with a bounce. "salam": a ring
//        of light spreads from him along the road (gold), camera eases back; "every righteous servant": two teal figures pop up sitting
//        far away on both sides and glow when the ring reaches them                → praying alone doesn't close you in
//  1  "After the second rak'ah you sit and say: At-tahiyyatu lillah." → he goes down into sujud, rises to sit on "sit" (overshoot); PUSH-IN;
//        gold on "say"; the phrase drops in word by word
//  2  "All greetings, prayers and pure words belong to Allah." → three bubbles pop around him as named: a raised hand (greetings), a
//        figure in sujud (prayers), a speech bubble with a heart (pure words); on "belong" they rise into a column of light above and
//        melt into it; the phrase climbs and glows                                 → all of it is His
//  3  "Then peace on the Prophet, peace be upon him, who brought you the message." → dawn; the camera turns to the horizon: a glow; on
//        "peace" a ribbon of light draws itself from his heart to the horizon (no figure drawn); on "brought" a sealed letter travels
//        back along the ribbon into his open hands                                 → peace to the one through whom the message came
//  4  "Then on us, and on Allah's righteous servants." → gold; he stands; on "us" his heart glows; he walks right (planted feet, trail),
//        teal servants pop up sitting on mats ahead and behind; he sits among them on "servants"
//  5  "It reaches them in the heavens and the earth." → BIG PULL-BACK (zoom ≈ 0.3), night, stars: a long row of servants on mats;
//        a ring of light spreads from him along the whole road and up into the sky; each servant's heart lights as it passes
//  6  "Alone with your Lord, you're brought back to His servants." → PUSH-IN; the row fades: he sits alone in a column of light;
//        "brought back": dawn, the four nearest servants slide back in beside him  → alone with Him, then back with them
//  7  "Next prayer, don't rush the last sitting." → dusk; a bubble with a racing clock; he half-rises to leave; "don't rush": an orange
//        cross strikes the clock, he settles back down
//  8  "It's a place of dua. The world's noise returns fast." → gold; his hands open, light comes down; "noise": dusk, four bubbles
//        (phone, chat, bill, clock) rush in from the sides with jagged noise lines and hover close
//  9  "At-tahiyyatu lillah: Allah first, then His servants." → gold; the noise bubbles pop; the phrase drops in word by word; "first":
//        a column of light and the phrase climbs and glows; "servants": the servants beside him glow   → the callback
// 10  END QUESTION → dawn; he stands and thinks; three pictures pop as named: GREETING (raised hand), SALAM (ring with two servants),
//        DUA (open hands)
// 11  "One word below." → the pictures bob
// 12–13 end card → series promise + follow + book line; he sits back down; the last half second returns to the frame-1 picture
//        (sitting on the mat, the phrase large, the hook caption) for the loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const PH = ['التَّحِيَّاتُ', 'لِلَّهِ'];   // trackb/phrases.json: tahiyyat, entered word by word
const PHS = PH.join(' ');

const AR = [
  'صلّيتَ وحدك؟ لستَ منغلقًا على نفسك. سلامُك يبلغ كلَّ عبدٍ صالح.', `بعد الركعة الثانية تجلس وتقول: ${PHS}.`, 'كلُّ التحيات والصلوات والكلمات الطيبة لله.',
  'ثم تُسلِّم على النبي ﷺ، الذي بلّغك الرسالة.', 'ثم علينا نحن، وعلى الصالحين من عباد الله.', 'ويبلغهم جميعًا، في السماوات والأرض.',
  'خلوتَ بربّك، ثم تعود بك الصلاة إلى عباده.', 'في صلاتك القادمة، لا تستعجل الجلسة الأخيرة.', 'إنها موضعُ دعاء، وضجيجُ الدنيا يعود سريعًا.',
  `${PHS}: اللهُ أولًا، ثم عبادُه.`, 'ما الذي تستعجله أكثر: التحية، أم السلام، أم الدعاء؟', 'كلمة واحدة في التعليقات.', 'كلَّ يوم، عبارةٌ من صلاتك.', 'تابعنا للعبارة القادمة.',
];
const KEY_EN = [['alone', 'shut', 'salam', 'righteous'], ['sit', 'attahiyyatu', 'lillah'], ['greetings', 'prayers', 'pure', 'allah'], ['peace', 'message'],
  ['us', 'righteous', 'servants'], ['heavens', 'earth'], ['alone', 'brought', 'back'], ['rush', 'last'], ['dua', 'noise'],
  ['attahiyyatu', 'lillah', 'first', 'servants'], ['greeting', 'salam', 'dua'], ['word'], ['every', 'day'], ['follow']];
const KEY_AR = [['وحدك', 'منغلقًا', 'سلامُك', 'صالح'], ['تجلس', PHS], ['التحيات', 'الصلوات', 'الطيبة', 'لله'], ['تُسلِّم', 'الرسالة'],
  ['علينا', 'الصالحين'], ['السماوات', 'والأرض'], ['خلوتَ', 'تعود'], ['لا تستعجل', 'الأخيرة'], ['دعاء', 'ضجيجُ'],
  [PHS, 'أولًا', 'عبادُه'], ['التحية', 'السلام', 'الدعاء'], ['كلمة'], ['كلَّ يوم'], ['تابعنا']];

const HS = 1.35;
const X = {mat: 540, row: 1500, sun: 1540};
const SUNY = GROUND - 650;
const ROW = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6];   // servants on mats, j · 380 from the row centre
const RX = (j: number) => X.row + j * 380;

// poses
const TASH: Pose = {lean: 4, head: 10, aL: [30, 62], aR: [36, 68], lL: [86, -88], lR: [90, -86], seat: 1};   // sitting for the tashahhud
const TDUA: Pose = {...TASH, head: 2, aL: [40, 112], aR: [52, 122]};                                         // sitting, hands open
const TLOW: Pose = {...TASH, head: 30};
const TUP: Pose = {...TASH, head: -16};
const HALF: Pose = {lean: 24, head: 4, aL: [-14, -6], aR: [18, 8], lL: [44, -40], lR: [58, -28], seat: 0.55};   // half up, about to leave
const SUJ: Pose = P.sujud;
const STAND: Pose = P.stand;

const T = {
  alone0: wt(0, 'alone'), still0: wt(0, 'still'), not0: wt(0, 'not'), salam0: wt(0, 'salam'), every0: wt(0, 'every'), servant0: wt(0, 'servant'),
  sit: wt(1, 'sit'), say: wt(1, 'say'), greet: wt(2, 'greetings'), prayers: wt(2, 'prayers'), pure: wt(2, 'pure'), belong: wt(2, 'belong'),
  peace3: wt(3, 'peace'), who: wt(3, 'who'), brought3: wt(3, 'brought'), message: wt(3, 'message'),
  us: wt(4, 'us'), allahs: wt(4, 'allah'), servants4: wt(4, 'servants'), reaches5: wt(5, 'reaches'), heavens: wt(5, 'heavens'), earth: wt(5, 'earth'),
  lord: wt(6, 'lord'), brought6: wt(6, 'brought'), prayer7: wt(7, 'prayer'), dont: wt(7, 'don'), rush7: wt(7, 'rush'),
  dua8: wt(8, 'dua'), noise: wt(8, 'noise'), fast: wt(8, 'fast'), first: wt(9, 'first'), then9: wt(9, 'then'), servants9: wt(9, 'servants'),
  greetQ: wt(10, 'greeting'), salamQ: wt(10, 'salam'), duaQ: wt(10, 'dua'),
};
const E1 = [L[1].words[8][1], L[1].words[9][1]];
const E9 = [L[9].words[0][1], L[9].words[1][1]];
const WALK0 = ST[4] + 0.35, WALK1 = T.servants4 + 0.05;

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.mat, pose: Pose = TASH; const flip = false;
  if (t < ST[1] - 0.35) {   // hook: sits; head drops on "alone"; lifts on "not"
    pose = TASH;
    if (t > T.alone0 - 0.1) pose = settle(TASH, TLOW, t, T.alone0 - 0.1, 0.5);
    if (t > T.not0 + 0.15) pose = settle(TLOW, TUP, t, T.not0 + 0.15, 0.55);
  } else if (t < ST[2] - 0.1) {   // 1: sujud, rises to sit on "sit"
    pose = settle(TUP, SUJ, t, ST[1] - 0.35, 0.5);
    if (t > T.sit - 0.2) pose = settle(SUJ, TASH, t, T.sit - 0.2, 0.65);
  } else if (t < ST[3] - 0.15) {   // 2: looks up as the things rise
    pose = TASH; if (t > T.belong - 0.2) pose = settle(TASH, TUP, t, T.belong - 0.2, 0.5);
  } else if (t < ST[4] - 0.15) {   // 3: hands open to receive the message
    pose = settle(TUP, TDUA, t, ST[3] - 0.15, 0.55);
  } else if (t < WALK1 + 0.05) {   // 4: stands, walks to the row
    pose = settle(TDUA, STAND, t, ST[4] - 0.15, 0.5);
    if (t > WALK0) {const w = stroll(t, WALK0, WALK1, X.mat, X.row, STAND, HS); x = w.x; pose = w.pose;}
  } else if (t < ST[7] - 0.1) {   // 4–6: sits among them; alone; brought back
    x = X.row; pose = settle(STAND, TASH, t, WALK1 + 0.05, 0.6);
    if (t > ST[6] - 0.1) pose = settle(TASH, TLOW, t, ST[6] - 0.1, 0.6);
    if (t > T.brought6 - 0.15) pose = settle(TLOW, TUP, t, T.brought6 - 0.15, 0.5);
  } else if (t < ST[8] - 0.15) {   // 7: half-rises to leave, settles back on "don't rush"
    x = X.row; pose = settle(TUP, TASH, t, ST[7] - 0.1, 0.4);
    if (t > T.prayer7 - 0.1) {pose = settle(TASH, HALF, t, T.prayer7 - 0.1, 0.45); x += 3 * Math.sin(t * 40) * win(t, T.prayer7 + 0.3, T.dont, 0.1, 0.1);}
    if (t > T.dont + 0.1) pose = settle(HALF, TASH, t, T.dont + 0.1, 0.6);
  } else if (t < ST[10] - 0.1) {   // 8–9: hands open in dua; looks up on "first"
    x = X.row; pose = settle(TASH, TDUA, t, ST[8] - 0.15, 0.55);
    if (t > ST[9] - 0.1) pose = settle(TDUA, TASH, t, ST[9] - 0.1, 0.5);
    if (t > T.first - 0.2) pose = settle(TASH, TUP, t, T.first - 0.2, 0.5);
  } else if (t < ST[12] + 0.2) {   // the question: stands and thinks
    x = X.row; pose = settle(TUP, P.think, t, ST[10] - 0.1, 0.7);
  } else {   // back to the frame-1 picture
    x = X.row; pose = settle(P.think, TASH, t, ST[12] + 0.2, 0.8);
  }
  pose = {...pose, lean: pose.lean + 0.9 * Math.sin(t * 1.7)};   // breathing
  return {x, y: GROUND, pose, s: HS, flip};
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
const HOOKV = at(X.mat + 80, GROUND, 1), SALV = at(X.mat + 40, GROUND, 0.62, 1400), SITV = at(X.mat + 120, GROUND, 1.3, 1470);
const UPV = at(X.mat + 70, GROUND, 0.9, 1460), SUNV = at(X.mat + 420, GROUND, 0.74, 1430);
const ROWV = at(X.row + 60, GROUND, 0.8, 1440), WIDE = at(X.row + 200, GROUND, 0.3, 1300), PRESV = at(X.row + 110, GROUND, 1.15, 1460);
const BACKV = at(X.row + 70, GROUND, 0.82, 1440), SITV2 = at(X.row + 90, GROUND, 1.05, 1450), NOISEV = at(X.row + 40, GROUND, 0.88, 1445);
const CBV = at(X.row + 80, GROUND, 1.0, 1445), QV = at(X.row + 40, GROUND, 0.9, 1440);
const follow = (t: number): C3 => ({...ROWV, x: heroRaw(t).x + 60});
const camAtT = (t: number): Cam => {
  if (t < T.salam0 - 0.2) return go(HOOKV, HOOKV, 0);
  if (t < ST[1] - 0.3) return go(HOOKV, SALV, k(t, T.salam0 - 0.2, 1.0, inOut));                                // eases back: the ring spreads
  if (t < ST[2] - 0.2) return go(SALV, SITV, k(t, ST[1] - 0.3, 1.6, inOut));                                    // PUSH-IN: you sit
  if (t < ST[3] - 0.1) return go(SITV, UPV, k(t, ST[2] - 0.2, 0.9, inOut));
  if (t < ST[4] - 0.1) return go(UPV, SUNV, k(t, ST[3] - 0.1, 1.0, inOut));                                     // turn to the horizon
  if (t < WALK1 + 0.2) {const p = k(t, ST[4] - 0.1, 0.8, inOut); const f = follow(t); return go(SUNV, f, p);}   // travel with him
  if (t < ST[5] - 0.25) return go(follow(WALK1 + 0.2), ROWV, k(t, WALK1 + 0.2, 0.4, inOut));
  if (t < ST[6] - 0.1) return go(ROWV, WIDE, k(t, ST[5] - 0.25, 1.0, inOut));                                   // BIG PULL-BACK
  if (t < T.brought6 - 0.3) return go(WIDE, PRESV, k(t, ST[6] - 0.1, 1.2, inOut));                              // PUSH-IN: alone with your Lord
  if (t < ST[7] - 0.1) return go(PRESV, BACKV, k(t, T.brought6 - 0.3, 0.8, inOut));
  if (t < ST[8] - 0.1) return go(BACKV, SITV2, k(t, ST[7] - 0.1, 0.8, inOut));
  if (t < T.noise - 0.3) return go(SITV2, SITV2, 0);
  if (t < ST[9] - 0.1) return go(SITV2, NOISEV, k(t, T.noise - 0.3, 0.6, inOut));
  if (t < ST[10] - 0.1) return go(NOISEV, CBV, k(t, ST[9] - 0.1, 0.8, inOut));
  return go(CBV, QV, k(t, ST[10] - 0.1, 0.9, inOut));
};

// light column (world)
const Column: React.FC<{x: number; top: number; bottom: number; w0: number; w1: number; o: number; t: number; id: string}> = ({x, top, bottom, w0, w1, o, t, id}) => o <= 0.001 ? null : (
  <g opacity={o}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4dc" stopOpacity={0} /><stop offset="0.3" stopColor="#fff4dc" stopOpacity={0.55} /><stop offset="1" stopColor="#fff1d2" stopOpacity={0.45} /></linearGradient></defs>
    <path d={`M${x - w0} ${top} L${x + w0} ${top} L${x + w1} ${bottom} L${x - w1} ${bottom} Z`} fill={`url(#${id})`} />
    {Array.from({length: 6}).map((_, n) => {const ph = (t * 0.45 + n / 6) % 1; return <circle key={n} cx={x - w1 * 0.6 + n * w1 * 0.24 + 10 * Math.sin(t + n)} cy={mix(top + 300, bottom - 120, 1 - ph)} r={7} fill={C.white} opacity={Math.sin(Math.PI * ph) * 0.8} />;})}
  </g>
);
const Sparks: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => o <= 0 ? null : (
  <g opacity={o}>{Array.from({length: 8}).map((_, j) => {const a = (j / 8) * Math.PI * 2; const r = 40 + 90 * (1 - o);
    return <line key={j} x1={x + Math.cos(a) * r * 0.6} y1={y + Math.sin(a) * r * 0.6} x2={x + Math.cos(a) * r} y2={y + Math.sin(a) * r} stroke={C.acc} strokeWidth={7} strokeLinecap="round" />;})}</g>
);
// jagged noise lines beside a bubble
const Zig: React.FC<{x: number; y: number; o: number; t: number; side: number; ink: string}> = ({x, y, o, t, side, ink}) => o <= 0.01 ? null : (
  <g opacity={o} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[0, 1].map((i) => {const yy = y - 30 + i * 60, x0 = x + side * 110; const j = 8 * Math.sin(t * 30 + i * 2);
      return <path key={i} d={`M${x0} ${yy} l${side * 22} ${-14 + j} l${side * 22} ${28 - j} l${side * 22} ${-28 + j} l${side * 22} ${14}`} />;})}
  </g>
);

export const B15: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second becomes frame 1 (seamless loop)
  const m = moodAt(t, [[0, 'dawn'], [T.still0 - 0.1, 'dusk'], [T.salam0 - 0.1, 'gold'], [ST[1] - 0.1, 'dawn'], [T.say - 0.1, 'gold'], [ST[3] - 0.1, 'dawn'],
    [ST[4] - 0.1, 'gold'], [ST[5] - 0.2, 'night'], [T.brought6 - 0.2, 'dawn'], [ST[7] - 0.1, 'dusk'], [ST[8] - 0.1, 'gold'], [T.noise - 0.2, 'dusk'],
    [ST[9] - 0.1, 'gold'], [ST[10] - 0.1, 'dawn']]);
  const night = win(t, ST[5] - 0.5, T.brought6 - 0.1, 0.6, 0.6);
  let cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  if (loopIn > 0) {const f = HOOKV; const dx = hx - X.mat; cam = {x: mix(cam.x, f.x + dx, loopIn), y: mix(cam.y, f.y, loopIn), z: mix(cam.z, 1, loopIn)};}
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y) + Math.abs(H0.pose.lean - Hp.pose.lean) * 0.6;
  const head = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const chest = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const ink = m.ink;
  const tealC = night > 0.5 ? C.tealL : C.teal;
  const wideO = win(t, ST[5] - 0.3, ST[6] + 0.6, 0.4, 0.6);
  // sun: near him at dawn, the horizon glow in line 3, hidden at night
  const horizon = win(t, ST[3] - 0.3, ST[4] + 0.6, 0.4, 0.6);
  const sunBase = [cam.x + 330 / cam.z, cam.y + 140 / cam.z];
  const sunPos = [mix(sunBase[0], X.sun, horizon), mix(sunBase[1], SUNY, horizon)];

  // 0 the walls, the ring, the two far servants
  const wallRise = k(t, T.still0 - 0.25, 0.5, (q) => q), wallFall = k(t, T.not0 + 0.1, 0.6, (q) => q), wallO = 1 - k(t, T.salam0 + 0.2, 0.5);   // the fallen walls clear before the far servants appear
  const ring0 = k(t, T.salam0 - 0.05, 2.0, (q) => q), ring0O = (1 - ring0) * (t > T.salam0 - 0.05 ? 1 : 0);
  const farP = (d: number) => outBack(k(t, T.every0 - 0.1 + d, 0.45, (q) => q)) * (1 - k(t, ST[1] - 0.2, 0.4));
  const farLit = k(t, T.salam0 + 0.35 * 2.0, 0.3);
  // 1 dust puff on sujud
  // 2 the three things that belong to Him
  const thing = (w: number) => outBack(k(t, w - 0.15, 0.45, (q) => q));
  const upP = k(t, T.belong - 0.1, 1.0, inOut), thingsO = 1 - k(t, T.belong + 0.55, 0.4);
  const col2 = win(t, T.belong - 0.3, ST[3] + 0.1, 0.35, 0.4);
  // 3 the ribbon to the horizon and the letter back
  const ribbon = k(t, T.peace3 - 0.05, 1.1, inOut), ribbonO = 1 - k(t, ST[4] + 0.1, 0.5);
  const letP = k(t, T.who - 0.1, 1.1, inOut), letO = (t > T.who - 0.1 ? 1 : 0) * (1 - k(t, ST[4] + 0.1, 0.4));
  const ch3 = chestAt(X.mat, TDUA, HS);
  const rib0 = [ch3[0] + 10, ch3[1] - 10], rib1 = [X.sun, SUNY], ribC = [mix(rib0[0], rib1[0], 0.5), Math.min(rib0[1], rib1[1]) - 260];
  const bez = (u: number) => [(1 - u) ** 2 * rib0[0] + 2 * (1 - u) * u * ribC[0] + u * u * rib1[0], (1 - u) ** 2 * rib0[1] + 2 * (1 - u) * u * ribC[1] + u * u * rib1[1]];
  const letPos = bez(1 - letP);
  // 4–6, 9 the servants on the row
  const rowIn = (j: number) => {
    const a = j === 1 ? T.us : j === 2 ? T.allahs : j === -1 ? T.servants4 : ST[5] - 0.2 + (Math.abs(j) - 1) * 0.1 + (j < 0 ? 0.05 : 0);
    return outBack(k(t, a - 0.1, 0.45, (q) => q));
  };
  const near = (j: number) => Math.abs(j) <= 2;
  const aloneOut = k(t, ST[6] - 0.15, 0.5, inOut);
  const backIn = k(t, T.brought6 - 0.15, 0.7, inOut);
  const rowEnd = k(t, ST[10] - 0.2, 0.5);
  const rowO = (j: number) => clamp(rowIn(j) * 1.5) * (near(j) ? (t < T.brought6 - 0.15 ? 1 - aloneOut : backIn) : 1 - aloneOut) * (1 - rowEnd);
  const rowDX = (j: number) => (near(j) && t > T.brought6 - 0.15 ? Math.sign(j) * 520 * (1 - backIn) : 0);
  const ring5 = k(t, ST[5] + 0.05, 1.9, (q) => q) * 3300, ring5O = win(t, ST[5] + 0.05, ST[6] + 0.1, 0.1, 0.5);
  const lit5 = (j: number) => clamp((ring5 - Math.abs(RX(j) - X.row)) / 200) * (1 - aloneOut);
  const lit9 = (j: number) => (near(j) ? win(t, T.servants9 - 0.15, ST[10] - 0.1, 0.3, 0.3) : 0);
  const mat1O = 1 - k(t, WALK0 + 0.3, 0.4);
  const mat2O = k(t, WALK1 - 0.4, 0.4);
  // 6 alone with your Lord: the column; 9 "first": the column
  const col6 = win(t, ST[6] - 0.1, T.brought6 + 0.2, 0.5, 0.5);
  const col9 = win(t, T.first - 0.3, ST[10] + 0.1, 0.35, 0.5);
  const col8 = win(t, ST[8] - 0.1, T.noise - 0.1, 0.4, 0.4);
  const heartGlow = Math.max(win(t, T.us - 0.1, ST[5] + 0.2, 0.3, 0.3), win(t, ST[5], ST[6], 0.3, 0.3), win(t, T.dua8 - 0.2, T.noise, 0.3, 0.3), col9);
  // 7 the racing clock, struck
  const b7 = outBack(k(t, T.prayer7 - 0.2, 0.45, (q) => q)), b7out = k(t, ST[8] - 0.3, 0.3), cross7 = k(t, T.dont, 0.35, (q) => clamp(q));
  const clockA = t * 900;
  // 8 the world's noise
  const NOISE: {dx: number; dy: number; kind: 'phone' | 'chat' | 'bill' | 'clock'; d: number}[] = [
    {dx: -330, dy: -400, kind: 'phone', d: 0}, {dx: 400, dy: -420, kind: 'chat', d: 0.12}, {dx: -360, dy: -170, kind: 'bill', d: 0.24}, {dx: 420, dy: -190, kind: 'clock', d: 0.36}];
  const popN = (n: number) => ST[9] + 0.05 + n * 0.12;
  const nz = (n: number) => {const q = NOISE[n]; const inn = k(t, T.noise - 0.15 + q.d, 0.55, outBack); const pop = k(t, popN(n), 0.18, inOut);
    return {o: clamp(inn * 3) * (1 - pop) * (t > T.noise - 0.2 ? 1 : 0), s: (0.6 + 0.4 * inn) * (1 + 0.12 * k(t, T.fast - 0.1, 0.3) * (1 - pop)) * (1 - 0.8 * pop),
      x: X.row + q.dx * mix(2.6, 1, inn) + 6 * Math.sin(t * 9 + n), y: GROUND - 240 + q.dy + 6 * Math.cos(t * 11 + n)};};
  // the question
  const qPop = (w: number) => outBack(k(t, w - 0.12, 0.4, (q) => q));
  const qOut = k(t, ST[12] - 0.15, 0.4, inOut);
  const qBob = (n: number) => 10 * Math.sin(t * 4 + n * 1.3) * win(t, ST[11] - 0.1, ST[12], 0.3, 0.3);
  const QP = [{w: T.greetQ, label: 'GREETING'}, {w: T.salamQ, label: 'SALAM'}, {w: T.duaQ, label: 'DUA'}];

  // ---------------- the phrase (screen space) ----------------
  const hookOut = k(t, T.still0 - 0.25, 0.35);
  const climb2 = k(t, T.belong - 0.2, 0.8, inOut);
  const out2 = k(t, ST[3] - 0.2, 0.4);
  const climb9 = k(t, T.first - 0.2, 0.9, inOut);
  const out9 = k(t, ST[10] + 0.05, 0.45);
  const endO = k(t, ST[12] - 0.2, 0.4) * (1 - loopIn);
  const pY = 720;

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(1 - night) ** 3 * (1 - wideO * 0.7) * (0.75 + 0.25 * horizon)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          {/* light columns */}
          <Column x={X.mat + 40} top={GROUND - 1250} bottom={GROUND} w0={90} w1={250} o={col2} t={t} id="b15c2" />
          <Column x={X.row + 40} top={GROUND - 1100} bottom={GROUND} w0={80} w1={240} o={col6} t={t} id="b15c6" />
          <Column x={X.row + 40} top={GROUND - 1100} bottom={GROUND} w0={90} w1={250} o={Math.max(col8 * 0.8, col9)} t={t} id="b15c9" />
          {/* mats */}
          <Mat x={X.mat + 60} w={380} o={mat1O} />
          <Mat x={X.row + 60} w={380} o={mat2O} />
          {/* 0 the far servants and the ring */}
          {[-1, 1].map((s, n) => {const p = farP(n * 0.12); if (p <= 0.01) return null; const xx = X.mat + s * 650;
            return <g key={n} opacity={clamp(p * 1.5)}>
              <Mat x={xx + 60} w={340} p={clamp(p)} />
              <Figure x={xx} pose={TASH} s={HS * 0.95} c={tealC} />
              {farLit > 0 && <Heart x={chestAt(xx, TASH, HS * 0.95)[0]} y={chestAt(xx, TASH, HS * 0.95)[1]} r={14} o={farLit * clamp(p)} glow={0.9} />}
            </g>;})}
          <Ripple x={X.mat} r={60 + 900 * ring0} o={ring0O} />
          {/* 0 the walls */}
          {wallO > 0 && <>
            <Wall x={X.mat - 250} side={-1} rise={wallRise} fall={wallFall} o={wallO} ink={ink} />
            <Wall x={X.mat + 300} side={1} rise={wallRise} fall={wallFall} o={wallO} ink={ink} />
          </>}
          {/* 3 the horizon ribbon and the letter */}
          {ribbon > 0 && ribbonO > 0 && <path d={`M${rib0[0]} ${rib0[1]} Q ${ribC[0]} ${ribC[1]} ${rib1[0]} ${rib1[1]}`} stroke={C.accL} strokeWidth={12} fill="none" strokeLinecap="round"
            pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ribbon} opacity={0.8 * ribbonO} />}
          {horizon > 0 && <circle cx={X.sun} cy={SUNY} r={70 + 10 * Math.sin(t * 3)} fill={C.white} opacity={0.75 * horizon} />}
          {letO > 0 && <Letter x={letPos[0]} y={letPos[1]} s={0.55 + 0.25 * letP} rot={-12 + 12 * letP} o={letO} glow={0.5} ink={ink} />}
          {/* 4–9 the row of servants */}
          {ROW.map((j) => {const o = rowO(j); if (o <= 0.01) return null; const xx = RX(j) + rowDX(j); const p = clamp(rowIn(j));
            const glow = Math.max(lit5(j), lit9(j)); const c2 = chestAt(xx, TASH, HS);
            return <g key={j} opacity={o}>
              <Mat x={xx + 60} w={380} p={p} />
              <g transform={`translate(${xx} ${GROUND}) scale(${0.85 + 0.15 * p}) translate(${-xx} ${-GROUND})`}><Figure x={xx} pose={TASH} s={HS} c={tealC} /></g>
              {glow > 0.01 && <Heart x={c2[0]} y={c2[1]} r={15} o={glow} glow={0.9} />}
            </g>;})}
          <Ripple x={X.row} r={ring5} o={ring5O * 0.9} sw={14} />
          {/* motion trail */}
          {speed > 8 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={ink} flip={H0.flip} />
          {heartGlow > 0.01 && <Heart x={chest[0]} y={chest[1]} r={16} o={heartGlow} glow={0.9} />}
          {/* 2 the three things: a raised hand, a figure in sujud, a good word — rising into the light */}
          {t > T.greet - 0.2 && thingsO > 0 && [{w: T.greet, dx: -330, dy: -330}, {w: T.prayers, dx: 0, dy: -470}, {w: T.pure, dx: 330, dy: -330}].map((q, n) => {
            const p = thing(q.w); if (p <= 0.01) return null; const bx = X.mat + 40 + q.dx * (1 - 0.85 * upP), by = GROUND + q.dy - 520 * upP; const sc = p * (1 - 0.6 * upP);
            return <g key={n} opacity={thingsO} transform={`translate(${bx} ${by}) scale(${sc}) translate(${-bx} ${-by})`}>
              <Bubble x={bx} y={by} r={100} from={upP < 0.1 ? [mix(head[0], bx, 0.25), head[1] - 40] : undefined} ink={C.ink}>
                {n === 0 && <Palm x={-4} y={52} s={0.62} rot={8 * Math.sin(t * 6)} />}
                {n === 1 && <Figure x={-8} y={40} pose={SUJ} s={0.34} c={C.ink} />}
                {n === 2 && <><Glyph kind="chat" s={1.9} /><Heart x={0} y={-12} r={15} /></>}
              </Bubble>
            </g>;})}
          {/* 7 the racing clock, struck */}
          {b7 > 0.01 && b7out < 1 && <g transform={`translate(${head[0] + 160} ${head[1] - 240}) scale(${b7 * (1 - b7out)}) translate(${-(head[0] + 160)} ${-(head[1] - 240)})`}>
            <Bubble x={head[0] + 160} y={head[1] - 240} r={105} from={[head[0] + 30, head[1] - 60]} ink="#25221f">
              <circle r={48} fill="none" stroke={C.ink} strokeWidth={8} />
              <line x1={0} y1={0} x2={0} y2={-34} stroke={C.acc} strokeWidth={8} strokeLinecap="round" transform={`rotate(${clockA * (1 - cross7)})`} />
              <line x1={0} y1={0} x2={22} y2={0} stroke={C.ink} strokeWidth={8} strokeLinecap="round" transform={`rotate(${clockA * 0.08 * (1 - cross7)})`} />
            </Bubble>
            <Cross x={head[0] + 160} y={head[1] - 240} r={78} p={cross7} />
          </g>}
          {/* 8 the world's noise; 9 it pops */}
          {t > T.noise - 0.2 && t < ST[10] && NOISE.map((q, n) => {const z = nz(n); if (z.o <= 0.001) return null;
            return <g key={n}>
              <g transform={`translate(${z.x} ${z.y}) scale(${z.s}) translate(${-z.x} ${-z.y})`}>
                <Bubble x={z.x} y={z.y} r={80} o={z.o} fill={C.white} ink={C.ink}><Glyph kind={q.kind} s={1.2} /></Bubble>
              </g>
              <Zig x={z.x} y={z.y} o={z.o * 0.8} t={t} side={Math.sign(q.dx)} ink={ink} />
            </g>;})}
          {t > ST[9] && t < ST[9] + 1.2 && NOISE.map((q, n) => {const o = win(t, popN(n), popN(n) + 0.45, 0.05, 0.3); const z = nz(n); return <Sparks key={'s' + n} x={X.row + q.dx} y={z.y} o={o} />;})}
          {/* the loop: the frame-1 mat under him again */}
          {loopIn > 0 && <Mat x={hx + 60} w={380} o={loopIn} />}
        </g>
        {/* 10–11 the three choices (screen space) */}
        {t > T.greetQ - 0.15 && qOut < 1 && QP.map((q, n) => {const p = qPop(q.w); if (p <= 0) return null; const cx = 230 + n * 310, cy = 820 + qBob(n);
          return <g key={n} opacity={clamp(p * 2) * (1 - qOut)} transform={`translate(${cx} ${cy}) scale(${p * (1 - 0.3 * qOut)})`}>
            <circle r={125} fill={C.white} stroke={ink} strokeWidth={6} />
            {n === 0 && <Palm x={-6} y={62} s={0.85} rot={8 * Math.sin(t * 6)} />}
            {n === 1 && <g>
              <ellipse cx={0} cy={40} rx={95} ry={12} fill="none" stroke={C.acc} strokeWidth={7} />
              <path d="M-95 40 A 95 85 0 0 1 95 40" fill="none" stroke={C.acc} strokeWidth={5} opacity={0.6} />
              <Figure x={-42} y={40} pose={TASH} s={0.42} c={C.teal} /><Figure x={46} y={40} pose={TASH} s={0.42} c={C.teal} />
            </g>}
            {n === 2 && <Hands x={0} y={62} s={0.78} />}
            <text y={170} textAnchor="middle" fontFamily={FT.enB} fontSize={28} letterSpacing={3} fill={ink}>{q.label}</text>
          </g>;})}
      </svg>

      <PhraseWords words={PH} enter={PH.map(() => -1)} t={t} y={pY} size={108} glow={0.25} out={hookOut} o={(t < ST[1] ? 1 : 0) * (1 - loopIn)} />
      {t > ST[1] + 0.5 && t < ST[4] && <PhraseWords words={PH} enter={E1.map((e) => e - 0.08)} t={t} y={pY - 40 * climb2} size={104} scale={1 + 0.1 * climb2} glow={0.3 + 0.8 * climb2} out={out2} />}
      {t > ST[9] - 0.3 && t < ST[11] && <PhraseWords words={PH} enter={E9.map((e) => e - 0.08)} t={t} y={pY - 40 * climb9} size={102} scale={1 + 0.1 * climb9} glow={0.35 + 0.8 * climb9} out={out9} />}
      {loopIn > 0 && <PhraseWords words={PH} enter={PH.map(() => -1)} t={t} y={pY} size={108} glow={0.25} o={loopIn} />}

      <SeriesLabel text="MY PRAYER · 15" o={1 - endO * 0.6} c={night > 0.5 ? '#8e98ad' : C.mute} />
      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={1 - loopIn} size={50} top={300} ink={m.cap} inkAr={m.capAr} />
      {loopIn > 0 && <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} force={0} o={loopIn} size={50} top={300} ink={C.ink} inkAr="#4a4540" />}
      {endO > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: endO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
