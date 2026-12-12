import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b17.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, loadFonts,
  Figure, P, Pose, headAt, chestAt, figureJoints, Captions, Heart, Mat, Bubble, Crown, Sack, Dome, Lantern, Blocks, Cloud, Rain,
  moodAt, Sky, Ground, Cam, camTransform, stroll, settle, PhraseWords, Cross, Ripple,
} from './kit';

// =====================================================================================
// Track B · 17 · السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ (As-salamu ʿalaykum wa rahmatullah), kit v2, growth-sprint build (sprint-v2)
// From "My Prayer" by Yasser Fares, Ch.11 "From the Salam Back into Life - Carry the Light of Prayer", printed p.52–53, and
// "Peace in the Gaze, the Word and the Deed", p.54 ("Then you complete the prayer with the salam … As-salamu 'alaykum wa rahmat Allah -
// Peace and the mercy of Allah be upon you. The movements of the prayer have ended, but its message has not. … For a few moments you
// stepped away from people to stand before Allah; now you return to them with a word of safety and mercy. How beautiful that the first
// thing the believer carries back into the world after intimate worship is peace. Between "Allahu Akbar" and "al-salamu 'alaykum", the
// human being is rebuilt. Between "al-salamu 'alaykum" and the next "Allahu Akbar", the effect of that rebuilding is tested in life." ·
// p.54: peace in the gaze (no pride or contempt), in speech (further from lying, backbiting and wounding), in action (people safe from
// your hand); "The salam is not merely a word spoken at the end; it is a responsibility the tongue carries beyond the prayer.")
// Phrase Arabic: trackb/phrases.json "taslim" (and "takbir" for the last line) only. Not Qur'an: no verse window. The book's 29:45 quote
// (p.55) is outside the cited section and is not used.
// Hook (GROWTH SPRINT rule 3; subject-first: what the book says the salam does; 10 words): "The first thing you carry out of prayer is
//   peace." (hookscore 52.2, logged only, not rewritten). Last line (sendable, said and shown large): "Between Allahu Akbar and the salam,
//   you're rebuilt. After it, you're tested." (p.53)
//
// WORLD (one road, x): 540 the mat (lines 0–3) · people met on the way back: A at 1760 (gaze), B at 2540 (words), C at 3300 with a sack
//   of his own at 3410 (hands); two more far left at -560 / -260 · his stops 1500 · 2280 · 3040 · the second mat at 3040 (lines 9–12) ·
//   a stack of blocks at 2800 (line 11).
// CAMERA: rest on the mat (slow drift) → PUSH-IN on the phrase → BIG PULL-BACK at night (zoom 0.25: he is alone in light, the people far
//   away along the road) → back in, travel with him stop to stop → push-in on "the message hasn't" → night, still → BIG PULL-BACK #2 on
//   "first word back to people" (the ring runs along the whole road) → fly back down for the last line → frame-0 framing (loop).
// MOODS: dawn (hook) → gold ("peace", the phrase) → night (stepped away, before Allah) → dawn (back to people, the message) → dusk (the
//   three tests: gaze, words, hands) → night (next prayer) → gold (callback) → dawn (last line, end).
//
// STORYBOARD (line → picture → what it says)
//  0  "The first thing you carry out of prayer is peace." → frame 0: he sits on the mat, head bowed, no text; from 0.05 s his head lifts
//        (overshoot); on "carry out" he leans forward a little, as if to rise; on "peace" a ring of light spreads from him (gold)
//                                                                                 → prayer ends by sending peace out
//  1  "As-salamu ʿalaykum wa rahmatullah." → PUSH-IN; the phrase drops in large, word by word with the voice; he nods on each word
//  2  "Peace and the mercy of Allah be upon you." → "Peace": the first word swells and a soft ring goes out; "mercy": the third word
//        swells and a heart rises out of his chest and stays lit there (the through-line: what he carries)
//  3  "You stepped away from people to stand before Allah." → night; BIG PULL-BACK: he is alone on the mat in a column of light; on
//        "people" small teal figures pop up far away along the road on both sides; on "stand" he stands, then folds his hands in prayer
//  4  "Now you turn back to them with a word of safety and mercy." → dawn; the camera comes back down; he walks right (planted feet,
//        trail) to A; on "safety" he raises his hand in greeting and a ring reaches A, whose heart lights; "mercy": both hearts glow
//  5  "The movements have ended. The message hasn't." → four small prayer poses (takbir, bowing, sujud, sitting) pop above him in a row;
//        on "ended" they shrink and vanish one by one; on "message" PUSH-IN, his heart swells and glows: it is still with him
//  6  "It stays in how you look at people: no pride, no contempt." → dusk; a dotted line of sight from his head to A; "pride": his chin
//        goes up, a crown pops above his head and A shrinks under his look; an orange cross strikes the crown and it drops away;
//        "contempt": A grows back to his full height, eye to eye, his heart lights   → the gaze without pride or contempt
//  7  "In your words: further from lying and wounding." → he walks on to B; a dark speech bubble with jagged lines pops between them;
//        "further": it slides back and shrinks; "lying": crossed out; "wounding": it bursts and a white bubble with a heart takes its place
//  8  "In your hands: people are safe from them." → he walks on to C, who has a sack of his own; his hand stretches toward the sack, then
//        pulls back to his chest; "safe": a dome of light draws itself over C and his sack   → people safe from your hand
//  9  "Next prayer, say your salam as a responsibility you carry out." → night; a mat unrolls under him and he sits; "salam": a small
//        ring of light; "responsibility": a lantern lights on the ground in front of him; "carry out": he stands with it in his hand
// 10  "As-salamu ʿalaykum. Your prayer's last word. Your first word back to people." → gold; the phrase drops in word by word and
//        climbs; "first word back to people": BIG PULL-BACK #2: a ring runs out from him along the whole road and every person's heart
//        lights as it passes                                                       → the callback: the salam reaches people
// 11  LAST LINE "Between Allahu Akbar and the salam, you're rebuilt. After it, you're tested." → dawn; the camera flies back down to
//        him; the line types in large under the caption zone; "Allahu Akbar": he raises his hands; "salam": he lowers them; "rebuilt":
//        a stack of blocks builds up beside him, block by block; "tested": a small cloud rains on it and it holds   → the line to send
// 12  "One phrase from your prayer, every day." + book line → the last line stays; the lantern goes down, the blocks, cloud and people
//        fade, he sits back on the mat and bows his head: the last half second is the frame-0 picture (no text) for a seamless loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const PH = ['السَّلَامُ', 'عَلَيْكُمْ', 'وَرَحْمَةُ', 'اللهِ'];   // trackb/phrases.json: taslim, entered word by word
const PH2 = PH.slice(0, 2);
const TAKBIR = 'اللهُ أَكْبَرُ';                              // trackb/phrases.json: takbir

const AR = [
  'أوّلُ ما تحملُه من الصلاة هو السلام.', '', 'أي: سلامُ الله ورحمتُه عليكم.', 'ابتعدتَ عن الناس لتقف بين يدي الله.',
  'والآن تعود إليهم بكلمةِ أمانٍ ورحمة.', 'انتهت الحركات، ولم تنتهِ الرسالة.', 'تبقى في نظرتك إلى الناس: بلا كِبرٍ ولا احتقار.',
  'وفي كلامك: أبعدَ عن الكذب والإيذاء.', 'وفي يديك: يأمنُ الناسُ منهما.', 'في صلاتك القادمة، قُل السلام مسؤوليةً تحملها معك.',
  'السَّلَامُ عَلَيْكُمْ: آخرُ كلمةٍ في صلاتك، وأولُ كلمةٍ تعود بها إلى الناس.', '', 'كلَّ يوم، عبارةٌ من صلاتك.',
];
const KEY_EN = [['first', 'peace'], ['assalamu', '’alaykum', 'wa', 'rahmatullah'], ['peace', 'mercy'], ['away', 'before'], ['back', 'safety', 'mercy'],
  ['ended', 'message'], ['look', 'pride', 'contempt'], ['words', 'lying', 'wounding'], ['hands', 'safe'], ['salam', 'responsibility'],
  ['assalamu', '’alaykum', 'last', 'first'], [], ['every', 'day']];
const KEY_AR = [['أوّلُ', 'السلام'], [], ['سلامُ', 'ورحمتُه'], ['ابتعدتَ', 'بين يدي الله'], ['تعود', 'أمانٍ', 'ورحمة'], ['انتهت', 'الرسالة'],
  ['نظرتك', 'كِبرٍ', 'احتقار'], ['كلامك', 'الكذب', 'والإيذاء'], ['يديك', 'يأمنُ'], ['السلام', 'مسؤوليةً'], ['السَّلَامُ عَلَيْكُمْ', 'آخرُ', 'وأولُ'], [], ['كلَّ يوم']];

const HS = 1.35;
const X = {mat: 540, s1: 1240, s2: 1840, s3: 2440, A: 1500, B: 2100, Cc: 2700, sack: 2810, blocks: 2290};
const FAR = [-420, -170];

// poses
const TASH: Pose = {lean: 4, head: 10, aL: [30, 62], aR: [36, 68], lL: [86, -88], lR: [90, -86], seat: 1};   // sitting at the end of prayer
const TLOW: Pose = {...TASH, head: 34};
const TUP: Pose = {...TASH, head: -6};
const TFWD: Pose = {...TASH, lean: 14, head: 0};
const TDUA: Pose = {...TASH, head: 2, aL: [40, 112], aR: [52, 122]};
const STAND: Pose = P.stand;
const GREET: Pose = {...P.stand, head: -4, aR: [150, 172]};
const CHEST: Pose = {...P.proud, lean: 0, head: 8};
const PROUD: Pose = {...P.stand, lean: -9, head: -26, aL: [-20, -10], aR: [20, 10]};
const REACHL: Pose = {...P.stand, lean: 14, head: 12, aR: [74, 84], lR: [16, 8], lL: [-10, -4]};
const CARRY: Pose = {...P.stand, head: 2, aR: [44, 70]};
const SUJ: Pose = P.sujud;

const T = {
  carry0: wt(0, 'carry'), peace0: wt(0, 'peace'), peace2: wt(2, 'peace'), mercy2: wt(2, 'mercy'), upon2: wt(2, 'upon'),
  people3: wt(3, 'people'), stand3: wt(3, 'stand'), before3: wt(3, 'before'), turn4: wt(4, 'turn'), safety4: wt(4, 'safety'), mercy4: wt(4, 'mercy'),
  ended5: wt(5, 'ended'), message5: wt(5, 'message'), look6: wt(6, 'look'), pride6: wt(6, 'pride'), contempt6: wt(6, 'contempt'),
  words7: wt(7, 'words'), further7: wt(7, 'further'), lying7: wt(7, 'lying'), wounding7: wt(7, 'wounding'),
  hands8: wt(8, 'hands'), people8: wt(8, 'people'), safe8: wt(8, 'safe'),
  prayer9: wt(9, 'prayer'), salam9: wt(9, 'salam'), resp9: wt(9, 'responsibility'), carry9: wt(9, 'carry'),
  last10: wt(10, 'last'), first10: wt(10, 'first'), people10: wt(10, 'people'),
  allahu11: wt(11, 'allahu'), salam11: wt(11, 'salam'), rebuilt11: wt(11, 'rebuilt'), tested11: wt(11, 'tested'),
};
const E1 = L[1].words.map((w) => w[1]);
const E10 = [L[10].words[0][1], L[10].words[1][1]];
const WALK1 = [T.turn4 + 0.05, T.safety4 - 0.25] as const;
const WALK2 = [ST[7] - 0.15, T.further7 - 0.25] as const;
const WALK3 = [ST[8] - 0.2, T.hands8 + 0.45] as const;
const SIT12 = ST[12] + 0.15, BOW12 = TOTAL - 1.3;

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const nod = (t: number, starts: number[]) => {let n = 0; for (const s of starts) {const d = t - s + 0.05; if (d > 0 && d < 0.45) n = Math.max(n, Math.sin((Math.PI * d) / 0.45));} return n;};
const heroRaw = (t: number): Hero => {
  let x = X.mat, pose: Pose = TLOW; const flip = false;
  if (t < ST[3] - 0.1) {   // 0–2: head lifts (moving by 0.3 s), leans on "carry out", nods on the phrase, hands open on "upon you"
    pose = settle(TLOW, TUP, t, 0.05, 0.6);
    if (t > T.carry0 - 0.1) pose = settle(TUP, TFWD, t, T.carry0 - 0.1, 0.5);
    if (t > T.peace0 - 0.1) pose = settle(TFWD, TASH, t, T.peace0 - 0.1, 0.5);
    if (t > T.upon2 - 0.2) pose = settle(TASH, TDUA, t, T.upon2 - 0.2, 0.55);
    pose = {...pose, head: pose.head + 8 * nod(t, E1)};
  } else if (t < ST[4] - 0.05) {   // 3: stands before Allah, hands folded
    pose = TDUA;
    if (t > T.stand3 - 0.3) pose = settle(TDUA, STAND, t, T.stand3 - 0.3, 0.5);
    if (t > T.before3) pose = settle(STAND, P.folded, t, T.before3, 0.5);
  } else if (t < ST[5] - 0.1) {   // 4: walks back to people; greets on "safety"
    pose = settle(P.folded, STAND, t, ST[4] - 0.05, 0.45);
    if (t > WALK1[0]) {const w = stroll(t, WALK1[0], WALK1[1], X.mat, X.s1, STAND, HS); x = w.x; pose = w.pose;}
    if (t > T.safety4 - 0.15) pose = settle(STAND, GREET, t, T.safety4 - 0.15, 0.45);
  } else if (t < ST[6] - 0.1) {   // 5: hand comes down; hand on the chest on "message"
    x = X.s1; pose = settle(GREET, STAND, t, ST[5] - 0.1, 0.45);
    if (t > T.message5 - 0.15) pose = settle(STAND, CHEST, t, T.message5 - 0.15, 0.5);
  } else if (t < WALK2[0]) {   // 6: chin up on "pride", level again after the crown falls
    x = X.s1; pose = settle(CHEST, STAND, t, ST[6] - 0.1, 0.45);
    if (t > T.pride6 - 0.2) pose = settle(STAND, PROUD, t, T.pride6 - 0.2, 0.4);
    if (t > T.pride6 + 0.45) pose = settle(PROUD, {...STAND, head: 10}, t, T.pride6 + 0.45, 0.55);
  } else if (t < WALK3[0]) {   // 7: walks to B
    const w = stroll(t, WALK2[0], WALK2[1], X.s1, X.s2, {...STAND, head: 10}, HS); x = w.x; pose = w.pose;
  } else if (t < ST[9] - 0.1) {   // 8: walks to C; the hand stretches toward the sack, then comes back to his chest
    const w = stroll(t, WALK3[0], WALK3[1], X.s2, X.s3, STAND, HS); x = w.x; pose = w.pose;
    if (t > WALK3[1]) pose = settle(STAND, REACHL, t, WALK3[1], 0.5);
    if (t > T.people8 + 0.05) pose = settle(REACHL, CHEST, t, T.people8 + 0.05, 0.5);
  } else if (t < ST[11] - 0.1) {   // 9–10: sits on the new mat, stands with the lantern on "carry out"
    x = X.s3; pose = settle(CHEST, STAND, t, ST[9] - 0.1, 0.4);
    if (t > T.prayer9 - 0.1) pose = settle(STAND, TASH, t, T.prayer9 - 0.1, 0.6);
    if (t > T.carry9 - 0.2) pose = settle(TASH, CARRY, t, T.carry9 - 0.2, 0.55);
  } else if (t < SIT12) {   // 11: takbir on "Allahu Akbar", hands down on "salam"
    x = X.s3; pose = CARRY;
    if (t > T.allahu11 - 0.15) pose = settle(CARRY, P.takbir, t, T.allahu11 - 0.15, 0.45);
    if (t > T.salam11 - 0.15) pose = settle(P.takbir, STAND, t, T.salam11 - 0.15, 0.5);
  } else {   // 12: sits back down on the mat and bows his head: the frame-0 picture
    x = X.s3; pose = settle(STAND, TASH, t, SIT12, 0.65);
    if (t > BOW12) pose = settle(TASH, TLOW, t, BOW12, 0.6);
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
const HOOKV = at(X.mat + 80, GROUND, 1), HOOK2 = at(X.mat + 70, GROUND, 1.05, 1445), PHV = at(X.mat + 60, GROUND, 1.25, 1470);
const WIDE = at(1200, GROUND, 0.3, 1250), BACKV = at(X.mat + 150, GROUND, 0.86, 1440);
const pairV = (x: number): C3 => at(x + 130, GROUND, 0.86, 1440);
const MSGV = at(X.s1 + 40, GROUND, 1.12, 1460);
const NIGHTV = at(X.s3 + 80, GROUND, 1.0, 1450), WIDE2 = at(1250, GROUND, 0.3, 1250);
const LASTV = at(X.s3 - 70, GROUND, 1.0, 1450), LASTV2 = at(X.s3 - 50, GROUND, 1.1, 1460);
const follow = (t: number): C3 => pairV(heroRaw(t).x);
const camAtT = (t: number): Cam => {
  if (t < ST[1] - 0.2) return go(HOOKV, HOOK2, k(t, 0, ST[1] - 0.2, inOut));
  if (t < ST[3] - 0.15) return go(HOOK2, PHV, k(t, ST[1] - 0.2, 2.2, inOut));                                    // PUSH-IN on the phrase
  if (t < T.stand3 + 0.2) return go(PHV, WIDE, k(t, ST[3] - 0.15, 1.5, inOut));                                   // BIG PULL-BACK: alone, people far off
  if (t < WALK1[0]) return go(WIDE, BACKV, k(t, T.stand3 + 0.2, ST[4] - T.stand3 + 0.4, inOut));
  if (t < ST[5]) {const p = k(t, WALK1[0], 0.6, inOut); return go(BACKV, follow(t), p);}                        // travel with him
  if (t < T.message5 - 0.3) return go(pairV(X.s1), pairV(X.s1), 0);
  if (t < ST[6] - 0.2) return go(pairV(X.s1), MSGV, k(t, T.message5 - 0.3, 0.9, inOut));                         // PUSH-IN: the message stays
  if (t < WALK2[0]) return go(MSGV, pairV(X.s1), k(t, ST[6] - 0.2, 0.8, inOut));
  if (t < ST[9] - 0.1) return go(pairV(X.s1), follow(t), 1);
  if (t < T.first10 - 0.1) return go(pairV(X.s3), NIGHTV, k(t, ST[9] - 0.1, 0.9, inOut));
  if (t < ST[11] - 0.15) return go(NIGHTV, WIDE2, k(t, T.first10 - 0.1, 1.3, inOut));                              // BIG PULL-BACK #2: the ring runs out
  if (t < ST[12]) return go(WIDE2, LASTV, k(t, ST[11] - 0.15, 1.1, inOut));
  return go(LASTV, LASTV2, k(t, ST[12], TOTAL - ST[12] - 0.6, inOut));
};

// ---------------- small local pictures ----------------
const Column: React.FC<{x: number; top: number; bottom: number; w0: number; w1: number; o: number; t: number; id: string}> = ({x, top, bottom, w0, w1, o, t, id}) => o <= 0.001 ? null : (
  <g opacity={o}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4dc" stopOpacity={0} /><stop offset="0.3" stopColor="#fff4dc" stopOpacity={0.55} /><stop offset="1" stopColor="#fff1d2" stopOpacity={0.45} /></linearGradient></defs>
    <path d={`M${x - w0} ${top} L${x + w0} ${top} L${x + w1} ${bottom} L${x - w1} ${bottom} Z`} fill={`url(#${id})`} />
    {Array.from({length: 6}).map((_, n) => {const ph = (t * 0.45 + n / 6) % 1; return <circle key={n} cx={x - w1 * 0.6 + n * w1 * 0.24 + 10 * Math.sin(t + n)} cy={mix(top + 300, bottom - 120, 1 - ph)} r={7} fill={C.white} opacity={Math.sin(Math.PI * ph) * 0.8} />;})}
  </g>
);
const Sparks: React.FC<{x: number; y: number; o: number; c?: string}> = ({x, y, o, c = C.acc}) => o <= 0 ? null : (
  <g opacity={o}>{Array.from({length: 8}).map((_, j) => {const a = (j / 8) * Math.PI * 2; const r = 40 + 90 * (1 - o);
    return <line key={j} x1={x + Math.cos(a) * r * 0.6} y1={y + Math.sin(a) * r * 0.6} x2={x + Math.cos(a) * r} y2={y + Math.sin(a) * r} stroke={c} strokeWidth={7} strokeLinecap="round" />;})}</g>
);
// jagged lines inside a dark bubble (wounding words)
const Thorns: React.FC<{t: number}> = ({t}) => (
  <g stroke={C.white} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[-22, 18].map((yy, i) => {const j = 5 * Math.sin(t * 24 + i * 2); return <path key={i} d={`M-48 ${yy} l16 ${-18 + j} l16 ${30 - j} l16 ${-30 + j} l16 ${30 - j} l16 ${-18 + j}`} />;})}
  </g>
);
// where the hero's right hand is (world)
const handAt = (x: number, pose: Pose, s: number) => {const j = figureJoints(pose); return [x + j.AR.hand[0] * s, GROUND + (j.hipY + j.AR.hand[1]) * s];};

// the last line, large (screen space): types in with the voice and stays to the end
const LastLine: React.FC<{t: number; o: number; ink: string; inkAr: string}> = ({t, o, ink, inkAr}) => {
  if (o <= 0.001) return null;
  const ws = L[11].words; const arIn = k(t, T.rebuilt11 + 0.1, 0.4);
  const brk = ws.findIndex(([w]) => /^After/.test(w));
  const span = (w: string, s: number, n: number) => {const p = k(t, s - 0.08, 0.2); const key = /rebuilt|tested|allahu|akbar|salam/i.test(w);
    return <span key={n} style={{display: 'inline-block', marginRight: '0.24em', opacity: p, transform: `translateY(${(1 - p) * 18}px)`, color: key ? C.acc : ink}}>{w}</span>;};
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: o}}>
      <div style={{fontFamily: FT.enB, fontSize: 66, lineHeight: 1.14, textAlign: 'center', color: ink, letterSpacing: -1}}>
        <div>{ws.slice(0, brk).map(([w, s], n) => span(w, s, n))}</div>
        <div>{ws.slice(brk).map(([w, s], n) => span(w, s, n + 100))}</div>
      </div>
      <div dir="rtl" lang="ar" style={{fontFamily: FT.arB, fontSize: 50, lineHeight: 1.55, color: inkAr, opacity: arIn, textAlign: 'center'}}>
        بين «<span style={{color: C.acc}}>{TAKBIR}</span>» و<span style={{color: C.acc}}>السلام</span> تُبنى من جديد. وبعده <span style={{color: C.acc}}>تُختبَر</span>.
      </div>
    </div>
  );
};

export const B17: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second becomes frame 0 (seamless loop, no text)
  const textO = 1 - loopIn;
  const m = moodAt(t, [[0, 'dawn'], [T.peace0 - 0.1, 'gold'], [ST[3] - 0.1, 'night'], [ST[4] - 0.1, 'dawn'], [ST[6] - 0.1, 'dusk'],
    [ST[9] - 0.1, 'night'], [ST[10] - 0.1, 'gold'], [ST[11] - 0.1, 'dawn']]);
  const night = Math.max(win(t, ST[3] - 0.4, ST[4] + 0.1, 0.6, 0.6), win(t, ST[9] - 0.4, ST[10] + 0.1, 0.6, 0.6));
  let cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  if (loopIn > 0) {const f = HOOKV; const dx = hx - X.mat; cam = {x: mix(cam.x, f.x + dx, loopIn), y: mix(cam.y, f.y, loopIn), z: zl(cam.z, 1, loopIn)};}
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y) + Math.abs(H0.pose.lean - Hp.pose.lean) * 0.6 + Math.abs(H0.pose.head - Hp.pose.head) * 0.15;
  const head = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const chest = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const ink = m.ink;
  const tealC = night > 0.5 ? C.tealL : C.teal;
  const wideO = Math.max(win(t, ST[3] - 0.1, ST[4] + 0.2, 0.6, 0.6), win(t, T.first10 - 0.1, ST[11] + 0.3, 0.6, 0.6));
  const sunPos = [cam.x + 330 / cam.z, cam.y + 140 / cam.z];
  const endFade = k(t, ST[12] + 0.3, 1.6, inOut);   // the world goes quiet for the loop

  // 0 the ring on "peace"; 2 the ring on "Peace"
  const ring0 = k(t, T.peace0 - 0.05, 1.8, (q) => q), ring0O = (1 - ring0) * (t > T.peace0 - 0.05 ? 1 : 0);
  const ring2 = k(t, T.peace2 - 0.05, 1.5, (q) => q), ring2O = (1 - ring2) * (t > T.peace2 - 0.05 ? 1 : 0) * 0.8;
  // his heart (what he carries): rises on "mercy" and stays
  const heartIn = k(t, T.mercy2 - 0.05, 0.5, outBack);
  const heartLift = (1 - k(t, T.mercy2 + 0.1, 0.7, inOut)) * 60 * (t > T.mercy2 - 0.05 ? 1 : 0);
  const heartBig = win(t, T.message5 - 0.1, ST[6] + 0.2, 0.3, 0.4) + win(t, T.first10 - 0.1, ST[11], 0.3, 0.4) * 0.6;
  const heartO = (t > T.mercy2 - 0.05 ? clamp(heartIn * 2) : 0) * (1 - endFade);
  // 3 the light column on the mat; the people pop up far away
  const col3 = win(t, ST[3] - 0.2, ST[4] + 0.1, 0.5, 0.5);
  const popP = (n: number) => outBack(k(t, T.people3 - 0.1 + n * 0.09, 0.45, (q) => q));
  const peopleO = 1 - endFade;
  // 4 the greeting ring reaches A
  const ring4 = k(t, T.safety4 - 0.05, 0.9, (q) => q), ring4O = (1 - ring4) * (t > T.safety4 - 0.05 ? 1 : 0);
  // 5 the movements that ended
  const GH: Pose[] = [P.takbir, P.ruku, SUJ, TASH];
  const ghIn = (n: number) => outBack(k(t, ST[5] - 0.1 + n * 0.12, 0.4, (q) => q));
  const ghOut = (n: number) => k(t, T.ended5 + n * 0.12, 0.3, inOut);
  // 6 the gaze: line of sight, the crown, A shrinks and grows back
  const sight = win(t, T.look6 - 0.1, WALK2[0], 0.3, 0.3);
  const crownIn = outBack(k(t, T.pride6 - 0.15, 0.4, (q) => q)), crossP = k(t, T.pride6 + 0.25, 0.3, (q) => clamp(q));
  const crownFall = k(t, T.pride6 + 0.55, 0.5, (q) => q * q);
  const aShrink = k(t, T.pride6 - 0.1, 0.4, inOut) * (1 - k(t, T.contempt6 - 0.15, 0.6, outBack));
  const aS = HS * (1 - 0.3 * aShrink);
  // 7 words: dark bubble → crossed → a kind word
  const bub7 = {x: (X.s2 + X.B) / 2 + 30, y: GROUND - 650};
  const darkIn = outBack(k(t, T.words7 + 0.35, 0.4, (q) => q)), darkBack = k(t, T.further7 - 0.05, 0.7, inOut), darkPop = k(t, T.wounding7, 0.15, inOut);
  const cross7 = k(t, T.lying7 - 0.05, 0.3, (q) => clamp(q));
  const kindIn = outBack(k(t, T.wounding7 + 0.05, 0.45, (q) => q)), kindOut = k(t, ST[8] + 0.2, 0.4);
  // 8 hands: the dome over C
  const dome8 = k(t, T.safe8 - 0.1, 0.8, inOut);
  // 9 the second mat, the small ring, the lantern
  const mat2 = k(t, ST[9] - 0.2, 0.6, outBack);
  const ring9 = k(t, T.salam9 - 0.05, 1.2, (q) => q), ring9O = (1 - ring9) * (t > T.salam9 - 0.05 ? 1 : 0);
  const lanIn = outBack(k(t, T.resp9 - 0.1, 0.45, (q) => q));
  const hold = k(t, T.carry9 - 0.1, 0.55, inOut) * (1 - k(t, SIT12 - 0.1, 0.5, inOut));
  const hand = handAt(hx, H0.pose, H0.s);
  const lanGround = [X.s3 + 140, GROUND], lanDown = [X.s3 + 140, GROUND];
  const lanBase = t < SIT12 ? lanGround : lanDown;
  const lanPos = [mix(lanBase[0], hand[0], hold), mix(lanBase[1], hand[1] + 118, hold)];
  const lanO = (t > T.resp9 - 0.1 ? 1 : 0) * (1 - endFade);
  // 10 the ring along the whole road
  const ring10 = k(t, T.first10 - 0.05, 1.7, (q) => q) * 4600, ring10O = win(t, T.first10 - 0.05, ST[11] + 0.1, 0.1, 0.5);
  const lit10 = (px: number) => clamp((ring10 - Math.abs(px - X.s3)) / 200) * (t < ST[11] + 1.5 ? 1 : 1 - k(t, ST[11] + 1.5, 0.6));
  // 11 rebuilt and tested
  const blocksN = 4 * k(t, T.rebuilt11 - 0.3, 0.9, (q) => clamp(q));
  const cloud11 = win(t, T.tested11 - 0.3, SIT12 + 0.6, 0.4, 0.6);
  const shake = 3 * Math.sin(t * 38) * win(t, T.tested11, T.tested11 + 0.6, 0.1, 0.2);
  // people's hearts
  const heartA = Math.max(k(t, T.safety4 + 0.3, 0.3) * (1 - k(t, T.pride6 - 0.1, 0.25)), t > T.contempt6 ? k(t, T.contempt6 + 0.2, 0.3) : 0, lit10(X.A));
  const heartB = Math.max(kindIn * (1 - kindOut), lit10(X.B));
  const heartC = Math.max(dome8 * (1 - k(t, ST[9] + 0.3, 0.5)), lit10(X.Cc));

  // ---------------- the phrase (screen space) ----------------
  const pY = 720;
  const sw1 = [0.14 * win(t, T.peace2 - 0.05, T.peace2 + 0.6, 0.15, 0.4), 0, 0.14 * win(t, T.mercy2 - 0.05, T.mercy2 + 0.6, 0.15, 0.4), 0];
  const out1 = k(t, ST[3] - 0.25, 0.45);
  const climb10 = k(t, T.first10 - 0.2, 0.9, inOut), out10 = k(t, ST[11] - 0.4, 0.4);

  const People: React.FC = () => <>
    {FAR.map((px, n) => {const p = popP(n); if (p <= 0.01) return null; return <g key={n} opacity={clamp(p * 1.5) * peopleO}>
      <g transform={`translate(${px} ${GROUND}) scale(${0.85 + 0.15 * p}) translate(${-px} ${-GROUND})`}><Figure x={px} pose={{...STAND, head: 4 * Math.sin(t * 2 + n)}} s={HS} c={tealC} flip={n === 0} /></g>
      {lit10(px) > 0.01 && <Heart x={chestAt(px, STAND, HS)[0]} y={chestAt(px, STAND, HS)[1]} r={15} o={lit10(px)} glow={0.9} />}
    </g>;})}
    {[{x: X.A, s: aS, h: heartA, n: 2}, {x: X.B, s: HS, h: heartB, n: 3}, {x: X.Cc, s: HS, h: heartC, n: 4}].map((q) => {const p = popP(q.n); if (p <= 0.01) return null;
      const c2 = chestAt(q.x, STAND, q.s, GROUND, true);
      return <g key={q.n} opacity={clamp(p * 1.5) * peopleO}>
        <g transform={`translate(${q.x} ${GROUND}) scale(${0.85 + 0.15 * p}) translate(${-q.x} ${-GROUND})`}><Figure x={q.x} pose={{...STAND, head: 3 * Math.sin(t * 1.6 + q.n)}} s={q.s} c={tealC} flip /></g>
        {q.h > 0.01 && <Heart x={c2[0]} y={c2[1]} r={15} o={q.h} glow={0.9} />}
      </g>;})}
    {popP(4) > 0.01 && <Sack x={X.sack} y={GROUND} s={0.75 * clamp(popP(4))} o={peopleO} ink={C.ink} />}
  </>;

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(1 - night) ** 3 * (1 - wideO * 0.7)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          <Column x={X.mat + 40} top={GROUND - 1200} bottom={GROUND} w0={90} w1={250} o={col3} t={t} id="b17c3" />
          <Mat x={X.mat + 60} w={380} />
          <Mat x={X.s3 + 60} w={380} p={clamp(mat2)} />
          <Ripple x={X.mat} r={60 + 900 * ring0} o={ring0O} />
          <Ripple x={X.mat} r={60 + 650 * ring2} o={ring2O} sw={8} />
          <Ripple x={X.s1} r={60 + 320 * ring4} o={ring4O} sw={8} />
          <Ripple x={X.s3} r={50 + 420 * ring9} o={ring9O} sw={8} />
          <Ripple x={X.s3} r={ring10} o={ring10O * 0.9} sw={14} />
          <People />
          {/* 8 the dome over C and his sack */}
          {dome8 > 0 && <Dome x={(X.Cc + X.sack) / 2} r={230} p={dome8} o={(1 - k(t, ST[9] + 0.3, 0.5)) * peopleO} />}
          {/* 11 the blocks, the cloud and its rain */}
          {blocksN > 0 && <g transform={`translate(${shake} 0)`}><Blocks x={X.blocks} n={blocksN} s={0.8} o={1 - endFade} /></g>}
          {cloud11 > 0 && <Cloud x={X.blocks} y={GROUND - 430} s={0.55 * cloud11} o={cloud11 * (1 - endFade)} t={t} />}
          <Rain t={t} xa={X.blocks - 110} xb={X.blocks + 120} y0={GROUND - 380} o={win(t, T.tested11 - 0.1, SIT12 + 0.4, 0.3, 0.5) * (1 - endFade)} c="#59626d" n={20} />
          {/* 6 line of sight */}
          {sight > 0 && (() => {const ha = headAt(X.A, STAND, aS, GROUND, true); return <line x1={head[0] + 30} y1={head[1]} x2={ha[0] - 30} y2={ha[1]} stroke={C.acc} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" opacity={0.75 * sight} />;})()}
          {/* motion trail */}
          {speed > 7 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={ink} flip={H0.flip} />
          {heartO > 0.01 && <Heart x={chest[0]} y={chest[1] - heartLift} r={16 + 8 * heartBig} o={heartO} glow={0.8 + 0.6 * heartBig} />}
          {/* 6 the crown of pride, struck */}
          {crownIn > 0.01 && t < ST[7] && <g opacity={1 - crownFall}>
            <Crown x={head[0]} y={head[1] - 60 + 260 * crownFall} s={0.55 * crownIn} rot={25 * crownFall} />
            <Cross x={head[0]} y={head[1] - 95 + 260 * crownFall} r={62} p={crossP} />
          </g>}
          {/* 7 the wounding word, crossed; the kind word */}
          {darkIn > 0.01 && darkPop < 1 && (() => {const bx = bub7.x - 50 * darkBack, by = bub7.y - 30 * darkBack; const sc = darkIn * (1 - 0.2 * darkBack) * (1 - darkPop);
            return <g transform={`translate(${bx} ${by}) scale(${sc}) translate(${-bx} ${-by})`}>
              <Bubble x={bx} y={by} r={95} from={[mix(head[0], bx, 0.2), head[1] - 40]} fill={C.dark} ink={C.ink}><Thorns t={t} /></Bubble>
              <Cross x={bx} y={by} r={72} p={cross7} />
            </g>;})()}
          {t > T.wounding7 && <Sparks x={bub7.x - 50} y={bub7.y - 30} o={win(t, T.wounding7, T.wounding7 + 0.45, 0.05, 0.3)} />}
          {kindIn > 0.01 && kindOut < 1 && <g transform={`translate(${bub7.x} ${bub7.y}) scale(${kindIn * (1 - kindOut)}) translate(${-bub7.x} ${-bub7.y})`}>
            <Bubble x={bub7.x} y={bub7.y} r={95} from={[mix(head[0], bub7.x, 0.2), head[1] - 40]} fill={C.white} ink={C.ink}><Heart x={0} y={4} r={34} glow={0} /></Bubble>
          </g>}
          {/* 9–12 the lantern */}
          {lanO > 0.01 && lanIn > 0.01 && <Lantern x={lanPos[0]} y={lanPos[1]} s={0.8 * lanIn} t={t} glow={1} o={lanO} />}
          {/* 12 the loop: the frame-0 mat stays under him */}
        </g>
        {/* 5 the movements that ended (screen space, above him) */}
        {t > ST[5] - 0.15 && t < ST[6] + 0.3 && GH.map((ps, n) => {const p = ghIn(n), q = ghOut(n); if (p <= 0.01 || q >= 0.99) return null; const gx = 270 + n * 180, gy = 860;
          return <g key={n} opacity={clamp(p * 2) * (1 - q)} transform={`translate(${gx} ${gy}) scale(${(0.5 + 0.5 * p) * (1 - 0.8 * q)}) translate(${-gx} ${-gy})`}>
            <circle cx={gx} cy={gy - 82} r={80} fill={C.white} opacity={0.75} stroke={ink} strokeWidth={4} />
            <Figure x={gx} y={gy - 28} pose={ps} s={0.36} c={ink} />
          </g>;})}
      </svg>

      <PhraseWords words={PH} enter={E1.map((e) => e - 0.08)} t={t} y={pY} size={74} glow={0.3} swell={sw1} out={out1} o={t > ST[1] - 0.3 && t < ST[3] + 0.5 ? 1 : 0} />
      {t > ST[10] - 0.3 && t < ST[11] && <PhraseWords words={PH2} enter={E10.map((e) => e - 0.08)} t={t} y={790 - 30 * climb10} size={108} scale={1 + 0.1 * climb10} glow={0.3 + 0.8 * climb10} out={out10} />}

      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={textO} size={50} top={300} ink={m.cap} inkAr={m.capAr} hide={(i) => i === 11} />
      <LastLine t={t} o={(t > ST[11] - 0.2 ? 1 : 0) * textO} ink={m.cap} inkAr={m.capAr} />
      {t > ST[12] - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: k(t, ST[12] - 0.2, 0.4) * textO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
