import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b10.json';
import EX from '../excerpts.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, loadFonts,
  Figure, P, lerpPose, Pose, headAt, Captions, SeriesLabel, Bubble, Glyph, Lantern, Books, Door,
  Mat, moodAt, Sky, Ground, Cam, camTransform, stroll, settle, PhraseWords, Plaque, Compass, RoadGlow, Shield, GuardPost,
} from './kit';

// =====================================================================================
// Track B · 10 · غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ (ghayr al-maghdubi 'alayhim wa la al-dallin), kit v2
// From "My Prayer" by Yasser Fares, Ch.5 "Al-Fatihah - The Conversation That Maps the Way through Life",
// section "Not the path of those who incurred anger, nor of those who went astray", printed p.38.
// Hook (hookscore 79.3 → 93.8, 3 rounds): "Lost, but sure you're doing well? Al-Fatihah ends with two guards."
// Qur'an: 1:7 words 4–8 from quran/verse.py only (EX['1:7b'], both sources agree).
// VERSE windows = line 1 and line 10 (the verse): no music there, calm motion (whooshes only).
// The book does not say who "those who incurred anger" or "those who went astray" are; the episode names no group.
// The two guards are drawn as stone posts carrying shields (no figures as guards).
//
// WORLD (one road, x): 540 the mat (hook, verse) · guard post 1 at 1050 · 1250 he stands before the truth (a lantern hanging
//   at 1550) · guard post 2 at 2050 · 1850 he loses the way and turns back · he walks fast LEFT to 1150, away from the goal ·
//   the goal = a lit door at 3700 at the end of the road · "others" (two teal figures) at 760 / 880 · 1150 the mat at night
//   (books of knowledge at 1360) · he walks right between the shields to 2300 (the question).
// MOODS: dawn (hook) → gold (the verse) → dawn (two guards) → dusk (reject, pride, lost, moving away) → gold (judge others?
//   pray for yourself) → night (next prayer) → dawn (the verse) → gold (every rak'ah) → dawn (question, end).
//
// STORYBOARD (line → picture → what it says)
//  0  hook → dawn; he stands on the mat, hands folded (the posture of al-Fatihah); the phrase large; on "Lost" a compass bubble
//        pops with its needle spinning; on "sure… doing well" a ✓ bubble pops and his chin lifts; on "two guards" two orange
//        shields (1, 2) drop in on either side of him                     → lost while sure of yourself; two guards
//  1  the verse (Arabic) → gold; a column of light; the bubbles go; the phrase drops in word by word; the shields glow calmly;
//        guard post 1 rises on the road to the right                                             (calm, no music)
//  2  "Two guards stand on your road." → dawn; he walks the road (trail, planted feet); PULL-BACK: the two posts on the road;
//        the shields fly from his side onto their posts                  → the two guards stand on the road itself
//  3  "One: you know the truth, then reject it, or grow proud." → he stops; on "truth" a lantern lights over the road ahead;
//        on "reject" dusk, he turns his back on it, chin up; on "grow proud" he swells to a giant (proud pose); post 1's shield
//        glows, a PRIDE plaque drops above it                                      → guard one: against pride
//  4  "Two: you lose the way, and think you're doing well." → he shrinks back and walks on to post 2; on "lose the way" the
//        compass bubble spins; on "think you're doing well" he turns round, proud, a ✓ bubble; post 2 glows, LOST plaque
//  5  "Moving fast, in a direction that never arrives." → he strides fast to the LEFT (trail); BIG PULL-BACK: the whole road,
//        the lit door (the goal) far to the right, behind him; his ✓ still bobbing             → fast, and away from the goal
//  6  "Before you judge others with this verse," → gold; two teal figures rise ahead of him; on "judge" he points at them
//  7  "make it a prayer for yourself." → the others fade; hand on his chest; the two shields fly back to his sides
//  8  "Next prayer, ask: My Lord, don't let my knowledge become evidence against me." → night; a mat unrolls; he turns to the
//        door's side, hands folded; PUSH-IN; on "ask" hands open; on "knowledge" books stack up beside him; on "against me"
//        shield 1 glows bright between him and the books                    → guard one, as a prayer for yourself
//  9  "Don't let me drift from You, thinking I'm coming closer." → on "drift" a faint copy of him slides away left and fades;
//        shield 2 glows; on "closer" light falls on him from above            → guard two, as a prayer for yourself
// 10  the verse (Arabic) → dawn; column of light; the phrase drops in word by word; both shields glow    (calm, no music)
// 11  "Two guards you need, every rak'ah, every day." → gold; he walks right on the glowing road with a shield on each side
//        (they keep pace); PULL-BACK over the road to the lit door and the rising sun
// 12  END QUESTION → two pictures pop as named: PRIDE (a giant proud figure) and LOST (a figure, a spinning compass); he thinks
// 13  "One word below." → the two pictures bob
// 14–15 end card → series promise + follow + book line; the last half second returns to the frame-1 picture (folded on the mat,
//        the phrase large, the hook caption) for the loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const VERSE: string = (EX as any)['1:7b'];
const VW = VERSE.split(' ');

const AR = [
  'تائهٌ وأنت واثقٌ أنك على خير؟ الفاتحة تُختَم بحارسَين.', VERSE, 'حارسان يقفان على طريقك.',
  'الأول: أن تعرف الحق، ثم ترفضه أو تتكبّر عليه.', 'الثاني: أن تضلّ الطريق، وتظنّ أنك على خير.', 'تُسرع، في اتجاهٍ لا يبلغ الغاية أبدًا.',
  'قبل أن تحكم بهذه الآية على غيرك،', 'اجعلها دعاءً لنفسك.', 'في صلاتك القادمة، اسأل: يا ربّ، لا تجعل علمي حجّةً عليّ.',
  'ولا تدَعني أبتعد عنك وأنا أظنّ أني أقترب.', `«${VERSE}».`, 'حارسان تحتاجهما في كل ركعة، كل يوم.',
  'أيّهما تحتاج أكثر: حارسًا من الكِبر، أم من الضياع؟', 'كلمة واحدة في التعليقات.', 'كلَّ يوم، عبارةٌ من صلاتك.', 'تابعنا للعبارة القادمة.',
];
const KEY_EN = [['lost', 'sure', 'two', 'guards'], [], ['two', 'guards'], ['truth', 'reject', 'proud'], ['lose', 'well'], ['fast', 'never'],
  ['judge', 'others'], ['prayer', 'yourself'], ['ask', 'knowledge', 'evidence'], ['drift', 'closer'], [],
  ['guards', 'every'], ['pride', 'lost'], ['word'], ['every', 'day'], ['follow']];
const KEY_AR = [['تائهٌ', 'واثقٌ', 'بحارسَين'], [], ['حارسان'], ['الحق', 'ترفضه', 'تتكبّر'], ['تضلّ', 'على خير'], ['تُسرع', 'لا يبلغ'],
  ['تحكم', 'غيرك'], ['دعاءً', 'لنفسك'], ['اسأل', 'علمي', 'حجّةً'], ['أبتعد', 'أقترب'], [],
  ['حارسان', 'كل ركعة'], ['الكِبر', 'الضياع'], ['كلمة'], ['كلَّ يوم'], ['تابعنا']];

const HS = 1.35, BIG = 1.85;
const X = {mat: 540, post1: 900, stop3: 1350, lamp: 1650, post2: 2150, stop4: 1950, stop5: 1450, oth1: 1060, oth2: 1190, books: 1680, door: 3400, top: 2600};
const POSTS = [X.post1, X.post2];
const POST_TOP = GROUND - 322 - 92;

// poses
const LOOK: Pose = {lean: 4, head: -8, aL: [-10, -6], aR: [128, -92], lL: [-5, -3], lR: [5, 3], seat: 0};
const LOOKR: Pose = {...P.stand, head: -6, aR: [62, 82]};
const SHRUG: Pose = {lean: -2, head: 14, aL: [-38, -100], aR: [38, 100], lL: [-6, -3], lR: [6, 3], seat: 0};
const CHINUP: Pose = {...P.folded, head: -16};
const TURNED: Pose = {...P.stand, lean: -6, head: -24, aL: [-20, -8], aR: [14, 6]};    // back turned, chin up
const POINT: Pose = {lean: 6, head: -4, aL: [-12, -6], aR: [96, 92], lL: [-6, -3], lR: [8, 4], seat: 0};
const CHEST: Pose = {lean: 6, head: 16, aL: [-10, -6], aR: [36, -150], lL: [-5, -3], lR: [5, 3], seat: 0};

const T = {sure: wt(0, 'sure'), two0: wt(0, 'two'), guards0: wt(0, 'guards'),
  truth: wt(3, 'truth'), then3: wt(3, 'then'), reject: wt(3, 'reject'), grow: wt(3, 'grow'), proud: wt(3, 'proud'),
  lose: wt(4, 'lose'), think: wt(4, 'think'), well4: wt(4, 'well'), fast: wt(5, 'fast'), never: wt(5, 'never'),
  judge: wt(6, 'judge'), others: wt(6, 'others'), make: wt(7, 'make'), yourself: wt(7, 'yourself'),
  ask: wt(8, 'ask'), knowledge: wt(8, 'knowledge'), against: wt(8, 'against'),
  drift: wt(9, 'drift'), closer: wt(9, 'closer'), guards11: wt(11, 'guards'), rakah: wt(11, 'rak'), day11: wt(11, 'day')};
const W2a = ST[2] + 0.05, W2b = ST[3] - 0.1;
const W4a = ST[4] + 0.08, W4b = T.lose + 0.35;
const W5a = ST[5] - 0.05, W5b = T.never + 0.25;
const W11a = T.guards11 - 0.05, W11b = ST[12] - 0.2;

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.mat, pose: Pose = P.folded, flip = false, s = HS;
  if (t < ST[1] - 0.15) {   // hook: folded; chin lifts on "sure"
    pose = t < T.sure - 0.1 ? P.folded : settle(P.folded, CHINUP, t, T.sure - 0.1, 0.5);
  } else if (t < W2a) {   // the verse: folded, calm
    pose = settle(CHINUP, P.folded, t, ST[1] - 0.15, 0.6);
  } else if (t < ST[4]) {   // walks the road; the truth; turns his back; grows proud
    const w = stroll(t, W2a, W2b, X.mat, X.stop3, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W2a + 0.25) pose = lerpPose(P.folded, pose, k(t, W2a, 0.25));
    if (t > W2b) pose = settle(P.stand, LOOKR, t, W2b, 0.45);
    if (t > T.truth - 0.2) pose = settle(LOOKR, LOOK, t, T.truth - 0.2, 0.45);
    if (t > T.reject - 0.15) {flip = true; pose = settle(LOOK, TURNED, t, T.reject - 0.15, 0.45);}
    if (t > T.grow - 0.15) {pose = settle(TURNED, P.proud, t, T.grow - 0.15, 0.5); s = mix(HS, BIG, k(t, T.grow - 0.15, 0.7, outBack));}
  } else if (t < ST[5] - 0.05) {   // shrinks back; walks on to post 2; loses the way; turns round, proud
    s = mix(BIG, HS, k(t, ST[4] - 0.1, 0.4, inOut));
    if (t < W4a) {x = X.stop3; flip = t < ST[4] + 0.05; pose = lerpPose(P.proud, P.stand, k(t, ST[4] - 0.1, 0.3));}
    else {const w = stroll(t, W4a, W4b, X.stop3, X.stop4, P.stand, HS); x = w.x; pose = w.pose;}
    if (t > W4b) {const p = settle(P.stand, SHRUG, t, W4b, 0.45); pose = {...p, head: p.head + 22 * Math.sin((t - W4b) * 5) * (1 - k(t, T.think - 0.2, 0.3))};}
    if (t > T.think - 0.15) {flip = true; pose = settle(SHRUG, P.proud, t, T.think - 0.15, 0.5);}
  } else if (t < ST[6]) {   // moving fast, the wrong way
    const w = stroll(t, W5a, W5b, X.stop4, X.stop5, {...P.stand, head: -14}, HS); x = w.x; pose = w.pose; flip = true;
    if (t < W5a + 0.25) pose = lerpPose(P.proud, pose, k(t, W5a, 0.25));
    if (t > W5b) pose = settle(P.stand, P.proud, t, W5b, 0.45);
  } else if (t < ST[7] - 0.1) {   // judge others: points at them
    x = X.stop5; flip = true; pose = t < T.judge - 0.2 ? settle(P.proud, P.stand, t, ST[6], 0.4) : settle(P.stand, POINT, t, T.judge - 0.2, 0.45);
  } else if (t < ST[8] - 0.15) {   // a prayer for yourself: hand on chest
    x = X.stop5; flip = true; pose = settle(POINT, CHEST, t, ST[7] - 0.1, 0.5);
  } else if (t < ST[10] - 0.1) {   // next prayer: folded; ask; the prayer
    x = X.stop5; pose = settle(CHEST, P.folded, t, ST[8] - 0.15, 0.55);
    if (t > T.ask - 0.1) pose = settle(P.folded, P.dua, t, T.ask - 0.1, 0.55);
  } else if (t < W11a) {   // the verse
    x = X.stop5; pose = settle(P.dua, P.folded, t, ST[10] - 0.1, 0.6);
  } else if (t < ST[12] - 0.1) {   // two guards, every rak'ah: walks on between them
    const w = stroll(t, W11a, W11b, X.stop5, X.top, P.stand, HS); x = w.x; pose = w.pose;
    if (t < W11a + 0.25) pose = lerpPose(P.folded, pose, k(t, W11a, 0.25));
    if (t > W11b) pose = settle(P.stand, LOOKR, t, W11b, 0.4);
  } else if (t < ST[14] + 0.4) {   // the question
    x = X.top; pose = settle(LOOKR, P.think, t, ST[12] - 0.1, 0.5);
  } else {
    x = X.top; pose = settle(P.think, P.folded, t, ST[14] + 0.4, 0.6);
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
const HOOKV = at(X.mat + 30, GROUND, 1), VERSEV = at(X.mat + 100, GROUND, 0.95, 1500), ROADV = at(1520, GROUND, 0.52, 1330);
const L3V = at(1420, GROUND, 0.82, 1440), PROUDV = at(1390, GROUND, 0.7, 1470), L4V = at(1980, GROUND, 0.82, 1440);
const WIDE = at(2400, GROUND, 0.32, 1300), JUDGEV = at(1290, GROUND, 0.82, 1440);
const MATV = at(X.stop5 + 60, GROUND, 0.9), PRAYIN = at(X.stop5 + 60, GROUND, 1.25, 1560), VERSE2V = at(X.stop5 + 120, GROUND, 0.92, 1500);
const WIDE2 = at(2520, GROUND, 0.5, 1360), QV = at(X.top, GROUND, 0.85, 1430);
const follow = (t: number, z: number, ahead = 150, sy = 1440) => at(heroRaw(t).x + ahead, GROUND, z, sy);
const camAtT = (t: number): Cam => {
  if (t < ST[1] - 0.2) return {...HOOKV, z: 1 + 0.03 * k(t, 0, ST[1], (q) => q)};
  if (t < W2a) return go({...HOOKV, z: 1.03}, VERSEV, k(t, ST[1] - 0.2, 1.6, inOut));                    // small push on the verse
  if (t < ST[3] - 0.3) return go(VERSEV, ROADV, k(t, W2a, 1.1, inOut));                                    // PULL-BACK: the road, two posts
  if (t < T.grow - 0.2) return go(ROADV, L3V, k(t, ST[3] - 0.3, 0.9, inOut));
  if (t < ST[4]) return go(L3V, PROUDV, k(t, T.grow - 0.2, 0.7, inOut));
  if (t < ST[5] - 0.15) return go(PROUDV, L4V, k(t, ST[4], 1.3, inOut));
  if (t < ST[6] - 0.3) return go(L4V, WIDE, k(t, ST[5] - 0.15, 1.6, inOut));                              // BIG PULL-BACK: away from the goal
  if (t < ST[8] - 0.15) return go(WIDE, JUDGEV, k(t, ST[6] - 0.3, 1.1, inOut));
  if (t < ST[8] + 0.6) return go(JUDGEV, MATV, k(t, ST[8] - 0.15, 0.7, inOut));
  if (t < ST[10] - 0.2) return go(MATV, PRAYIN, k(t, ST[8] + 0.6, ST[10] - 0.8 - ST[8], inOut));         // PUSH-IN
  if (t < W11a) return go(PRAYIN, VERSE2V, k(t, ST[10] - 0.2, 1.2, inOut));
  if (t < ST[12] - 0.2) return go(VERSE2V, WIDE2, k(t, W11a, W11b - W11a + 0.2, inOut));                  // pull-back over the road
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

// where each shield is (world), as a function of time
const SIDE = 225, SY = GROUND - 330;
const sidePos = (t: number, i: number): [number, number] => {const h = heroRaw(t - 0.15); return [h.x + (i === 0 ? -SIDE : SIDE), SY + 8 * Math.sin(t * 2.4 + i * 1.6)];};
const postPos = (t: number, i: number): [number, number] => [POSTS[i], POST_TOP + 5 * Math.sin(t * 2 + i)];
const shieldAt = (t: number, i: number) => {
  const drop = outBack(k(t, (i === 0 ? T.two0 : T.guards0) - 0.12, 0.45, (q) => q));
  const toPost = k(t, ST[2] + 0.1 + i * 0.15, 1.0, inOut), back = k(t, T.make - 0.1 + i * 0.15, 0.9, inOut);
  let [x, y] = sidePos(t, i);
  if (toPost > 0 && back <= 0) {const a = sidePos(Math.min(t, ST[2] + 0.1), i), b = postPos(t, i); x = mix(a[0], b[0], toPost); y = mix(a[1], b[1], toPost) - 160 * Math.sin(Math.PI * toPost);}
  if (back > 0) {const a = postPos(t, i), b = sidePos(t, i); x = mix(a[0], b[0], back); y = mix(a[1], b[1], back) - 160 * Math.sin(Math.PI * back);}
  if (toPost <= 0) y -= (1 - drop) * 420;
  const s = 0.95 * (toPost > 0 && back <= 0 ? mix(1, 0.88, toPost) : 1);
  const o = clamp(drop * 2) * (1 - k(t, ST[12] - 0.3, 0.4));
  return {x, y, s, o};
};

export const B10: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second becomes frame 1 (seamless loop)
  const m = moodAt(t, [[0, 'dawn'], [ST[1] - 0.1, 'gold'], [W2a + 0.2, 'dawn'], [T.then3 - 0.05, 'dusk'], [ST[6] - 0.1, 'gold'],
    [ST[8] - 0.1, 'night'], [ST[10] - 0.2, 'dawn'], [W11a + 0.1, 'gold'], [ST[12] - 0.2, 'dawn']]);
  const night = win(t, ST[8] - 0.4, ST[10], 0.6, 0.6);
  let cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  if (loopIn > 0) {const f = at(hx + 30, GROUND, 1); cam = {x: mix(cam.x, f.x, loopIn), y: mix(cam.y, f.y, loopIn), z: mix(cam.z, 1, loopIn)};}
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y) + Math.abs(H0.s - Hp.s) * 400;
  const head = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const fadeEnd = 1 - loopIn;
  const sunPos = t > ST[10] ? [X.door + 380, mix(GROUND - 40, GROUND - 620, k(t, W11a, 2.6, inOut))] : [cam.x + 330 / cam.z, cam.y + 140 / cam.z];

  // hook bubbles: compass (lost) and ✓ (sure you're doing well)
  const comp0 = win(t, 0.12, ST[1] - 0.1, 0.25, 0.3);
  const tick0 = win(t, T.sure - 0.12, ST[1] - 0.1, 0.25, 0.3);
  // line 4/5: lost, and sure: compass then ✓ over his head
  const comp4 = win(t, T.lose - 0.15, T.think + 0.1, 0.25, 0.25);
  const tick4 = win(t, T.well4 - 0.25, ST[6] + 0.2, 0.25, 0.35);
  // 1 the verse: column; posts rise
  const col1 = win(t, ST[1] - 0.25, W2a + 0.3, 0.4, 0.4);
  const vE = L[1].words.map((w) => w[1] - 0.08);
  const postP = (i: number) => k(t, (i === 0 ? L[1].words[2][1] : L[1].words[4][1]) - 0.1, 0.6, (q) => q);
  // 3 the truth lantern, pride
  const lampO = clamp(k(t, T.truth - 0.25, 0.4)) * (1 - k(t, ST[6] - 0.3, 0.5));
  const lampGlow = k(t, T.truth - 0.1, 0.4) * (1 - 0.6 * k(t, T.reject, 0.5));
  // shield glows and plaques
  const sGlow = [
    Math.max(win(t, T.proud - 0.1, ST[5], 0.3, 0.5), win(t, T.against - 0.15, ST[9] + 0.2, 0.3, 0.5), 0.5 * win(t, ST[10] - 0.1, ST[12], 0.4, 0.4), 0.25 * win(t, ST[1], ST[2] + 0.4, 0.5, 0.4)),
    Math.max(win(t, T.lose - 0.1, ST[6], 0.3, 0.5), win(t, T.drift - 0.15, ST[10] + 0.2, 0.3, 0.5), 0.5 * win(t, ST[10] - 0.1, ST[12], 0.4, 0.4), 0.25 * win(t, ST[1], ST[2] + 0.4, 0.5, 0.4)),
  ];
  const plaqueP = [outBack(k(t, T.proud - 0.1, 0.4, (q) => q)) * (1 - k(t, ST[6] - 0.4, 0.4)), outBack(k(t, T.lose - 0.1, 0.4, (q) => q)) * (1 - k(t, ST[6] - 0.4, 0.4))];
  // 6–7 others
  const othP = outBack(k(t, T.others - 0.35, 0.45, (q) => q)) * (1 - k(t, T.yourself - 0.1, 0.5));
  const othSmall = k(t, T.judge + 0.1, 0.4);
  // 8–9 the mat, books, the drifting copy, light
  const matP = k(t, ST[8] - 0.3, 0.5, outBack);
  const booksN = 4 * clamp(k(t, T.knowledge - 0.15, 0.9, (q) => q));
  const booksO = 1 - k(t, W11a - 0.1, 0.5);
  const drift = k(t, T.drift - 0.1, 1.2, inOut);
  const driftO = win(t, T.drift - 0.1, T.closer + 0.3, 0.2, 0.5) * 0.32;
  const col9 = win(t, T.closer - 0.2, ST[10] + 0.2, 0.4, 0.4);
  const col10 = win(t, ST[10] - 0.25, W11a + 0.3, 0.4, 0.4);
  const v2E = L[10].words.map((w) => w[1] - 0.08);
  const road11 = k(t, W11a - 0.2, 1.2, inOut);

  // the question
  const qPop = (w: string) => outBack(k(t, wt(12, w) - 0.12, 0.4, (q) => q));
  const qOut = k(t, ST[14] - 0.15, 0.4, inOut);
  const qBob = (n: number) => 10 * Math.sin(t * 4 + n * 1.3) * win(t, ST[13] - 0.1, ST[14], 0.3, 0.3);
  const QP = [{w: 'pride', label: 'PRIDE'}, {w: 'lost', label: 'LOST'}];

  // ---------------- the phrase (screen space) ----------------
  const hookSw = VW.map((_, i) => (i === 1 || i === 4 ? 0.05 : 0.02) * win(t, T.two0 - 0.1, ST[1] - 0.2, 0.15, 0.3));
  const hookOut = k(t, ST[1] - 0.35, 0.4);
  const vSw = vE.map((e, i) => (i === 1 || i === 4 ? 0.08 : 0.04) * win(t, e + 0.08, e + 0.8, 0.15, 0.4));
  const vOut = k(t, ST[2] - 0.3, 0.5);
  const cbSw = 0.08 * win(t, v2E[0], v2E[0] + 0.8, 0.15, 0.5);
  const cbOut = k(t, ST[11] + 0.05, 0.45);
  const endO = k(t, ST[14] - 0.2, 0.4) * (1 - loopIn);

  const shields = [0, 1].map((i) => shieldAt(t, i));
  const TickBubble: React.FC<{o: number; dx: number; dy: number}> = ({o, dx, dy}) => o <= 0 ? null : (
    <g opacity={o}><Bubble x={head[0] + dx} y={head[1] + dy} r={60} from={[head[0] + dx * 0.3, head[1] + dy * 0.2]}><Glyph kind="check" s={1.25} /></Bubble></g>
  );

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(1 - night)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          <rect x={-4000} y={GROUND + 2390} width={13000} height={6000} fill={m.ground} />
          {/* the goal at the end of the road, and the road lit towards it (11) */}
          <Door x={X.door} open={1} light={0.9} ink={m.ink} o={fadeEnd} />
          <RoadGlow x0={X.stop5 + 60} x1={X.door - 120} p={road11} o={fadeEnd * (1 - k(t, ST[14], 0.5))} />
          <RoadGlow x0={X.stop4 + 40} x1={X.door - 120} p={1} o={0.75 * win(t, ST[5] - 0.1, ST[6] - 0.2, 0.5, 0.5) * (t < W11a ? 1 : 0)} />
          {/* the two guard posts */}
          {POSTS.map((px, i) => <GuardPost key={i} x={px} p={postP(i)} lit={sGlow[i] * (t < T.make ? 1 : 0)} ink={m.ink} o={fadeEnd} />)}
          {[0, 1].map((i) => <Plaque key={i} x={POSTS[i]} y={POST_TOP - 380} text={i === 0 ? 'PRIDE' : 'LOST'} s={plaqueP[i]} o={clamp(plaqueP[i] * 2) * fadeEnd} lit={0.6} size={56} />)}
          {/* the truth, known (3) */}
          {lampO > 0 && <g opacity={lampO}><line x1={X.lamp} x2={X.lamp} y1={GROUND - 900} y2={GROUND - 600} stroke={m.ink} strokeWidth={5} opacity={0.6} />
            <Lantern x={X.lamp} y={GROUND - 480} s={1.25} t={t} glow={lampGlow} /></g>}
          {/* others (6) */}
          {othP > 0.001 && [X.oth1, X.oth2].map((ox, i) => <Figure key={i} x={ox} pose={lerpPose({...P.stand, head: 4 * i}, P.small, othSmall)} s={1.2 * othP} c={C.teal} o={clamp(othP * 2)} />)}
          {/* beams */}
          <Column x={X.mat} top={-300} bottom={GROUND} w0={110} w1={260} o={col1} t={t} id="b10c1" />
          <Column x={X.stop5} top={-300} bottom={GROUND} w0={110} w1={260} o={Math.max(col9 * 0.8, col10)} t={t} id="b10c10" />
          {/* mats */}
          <Mat x={X.mat} o={1 - k(t, W2a + 0.6, 0.4)} />
          <Mat x={X.stop5} p={matP} o={(t < ST[8] - 0.3 ? 0 : 1) * (1 - k(t, W11a + 0.4, 0.5))} />
          {/* knowledge (8) */}
          <Books x={X.books} n={booksN} s={0.8} o={booksO * (booksN > 0 ? 1 : 0)} />
          {/* the drifting copy (9) */}
          {driftO > 0.001 && <Figure x={hx - 260 * drift} pose={P.dua} s={HS} c={m.ink} o={driftO * (1 - drift * 0.6)} flip />}
          {/* motion trail */}
          {speed > 9 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={m.ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={m.ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={m.ink} flip={H0.flip} />
          {/* the two shields */}
          {shields.map((sh, i) => <Shield key={i} x={sh.x} y={sh.y} s={sh.s} o={sh.o * fadeEnd} glow={sGlow[i]} mark={String(i + 1)} ink={C.ink} />)}
          {/* bubbles */}
          {comp0 > 0 && <g opacity={comp0}><Bubble x={head[0] - 190} y={head[1] - 40} r={64} from={[head[0] - 60, head[1] - 10]}>
            <Compass x={0} y={0} r={44} angle={(t - 0.1) * 760} /></Bubble></g>}
          <TickBubble o={tick0} dx={190} dy={-40} />
          {comp4 > 0 && <g opacity={comp4}><Bubble x={head[0] - 150} y={head[1] - 150} r={64} from={[head[0] - 40, head[1] - 40]}>
            <Compass x={0} y={0} r={44} angle={(t - T.lose) * 820} /></Bubble></g>}
          <TickBubble o={tick4} dx={H0.flip ? -170 : 170} dy={-150 + 8 * Math.sin(t * 4)} />
          {/* the loop: the frame-1 set around him again */}
          {loopIn > 0 && <Mat x={hx} o={loopIn} />}
        </g>
        {/* 12–13 the two choices (screen space) */}
        {t > wt(12, 'pride') - 0.15 && qOut < 1 && QP.map((q, n) => {const p = qPop(q.w); if (p <= 0) return null; const cx = 330 + n * 420, cy = 800 + qBob(n);
          return <g key={n} opacity={clamp(p * 2) * (1 - qOut)} transform={`translate(${cx} ${cy}) scale(${p * (1 - 0.3 * qOut)})`}>
            <defs><clipPath id={`b10q${n}`}><circle r={119} /></clipPath></defs>
            <circle r={125} fill={C.white} stroke={m.ink} strokeWidth={6} />
            <g clipPath={`url(#b10q${n})`}><g transform={`translate(0 92) scale(0.42) translate(0 ${-GROUND})`}>
              {n === 0 && <Figure x={-20} y={GROUND + 20} pose={P.proud} s={1.32} c={C.ink} />}
              {n === 1 && <><Figure x={-60} pose={SHRUG} s={1.1} c={C.ink} /><g transform={`translate(150 ${GROUND - 420})`}><Compass x={0} y={0} r={70} angle={t * 700} /></g></>}
            </g></g>
            <text y={168} textAnchor="middle" fontFamily={FT.enB} fontSize={26} letterSpacing={3} fill={m.ink}>{q.label}</text>
          </g>;})}
      </svg>

      <PhraseWords words={VW} enter={VW.map(() => -1)} t={t} y={760} size={84} glow={0.25} out={hookOut} o={(t < ST[2] ? 1 : 0) * (1 - loopIn)} font={FT.quran} swell={hookSw} stroke={1.2} />
      {t > ST[1] - 0.3 && t < ST[3] && <PhraseWords words={VW} enter={vE} t={t} y={770} size={88} glow={0.4 + 0.4 * k(t, vE[4], 0.6)} out={vOut} font={FT.quran} swell={vSw} stroke={1.3} />}
      {t > ST[10] - 0.3 && t < ST[12] && <PhraseWords words={VW} enter={v2E} t={t} y={780} size={90} glow={0.35 + cbSw * 4} out={cbOut} font={FT.quran} swell={VW.map((_, i) => cbSw * (i === 1 || i === 4 ? 1 : 0.6))} o={1 - loopIn} stroke={1.4} />}
      {loopIn > 0 && <PhraseWords words={VW} enter={VW.map(() => -1)} t={t} y={760} size={84} glow={0.25} o={loopIn} font={FT.quran} stroke={1.2} />}

      <SeriesLabel text="MY PRAYER · 10" o={1 - endO * 0.6} c={night > 0.5 ? '#8e98ad' : C.mute} />
      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={1 - loopIn} size={50} top={300} ink={m.cap} inkAr={m.capAr} quranParts={[VERSE]} />
      {loopIn > 0 && <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} force={0} o={loopIn} size={50} top={300} ink={C.ink} inkAr="#4a4540" quranParts={[VERSE]} />}
      {endO > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: endO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
