import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b19.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, loadFonts,
  Figure, P, Pose, chestAt, headAt, Captions, Heart, Mat, Mosque, Phone, Trophy, Sack, Crown, Blocks, House, Letter, Cross, Cloth, Chain,
  Bubble, Glyph, Lantern, Bulb, Tree, PraiseWaves, moodAt, Sky, Ground, Cam, camTransform, stroll, settle, walkByDistance, PhraseWords,
} from './kit';

// =====================================================================================
// Track B · 19 · أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللهُ (Ashhadu an la ilaha illa Allah), kit v2, growth-sprint build (sprint-v2)
// From "My Prayer" by Yasser Fares, Ch.1 "The Two Testimonies: Devotion and Following", printed p.18–19:
//   "The takbir clears the heart of false greatness; the testimony fills it with tawhid. If Allah is greater than all things, then He
//   alone deserves worship. Nothing should compete with Him for final authority over the conscience, for the deepest love and
//   surrender, or for the ultimate hope of the heart. The words 'I bear witness' are not cold information. They are presence,
//   acknowledgement and commitment. You declare what you believe and build your life upon it … and I will not turn my own desire into
//   a hidden god whose commands I obey even when they oppose the command of my Lord. … The testimony called out by the muezzin asks
//   knowledge to become response."
// Phrase Arabic: trackb/phrases.json "shahada" only. Not Qur'an: no verse window. Not used: the second testimony and the hadith quoted
//   on p.19 ("Pray as you have seen me pray"); nothing here quotes or paraphrases the Prophet ﷺ.
// Hook (GROWTH SPRINT rule 3; subject-first: what the book says the phrase does; 9 words): "The takbir clears the heart. The testimony
//   fills it." (hookscore 39.2, logged only, not rewritten). Last line (sendable, said and shown large): "When you bear witness, nothing
//   else gets the last word." (p.18, "final authority over the conscience").
//
// WORLD (one road, x): his start 0 · where he stops 160 · the foundation (blocks, house) 180 · the floating letter 200 · the idols on
//   pedestals 280/375/470/565 (line 2) · his place in line 6–8: 380 · the covered, crowned phone 600 · the mat 650 · the mosque 960
//   (minaret 1096) · the person who has an opinion 250 and the phone 1050 (line 4) · houses -900/-1300 and trees -520/-1700/1400/1750/2100
//   that grow on the pull-back (line 3).
// CAMERA: walking with him (slow drift) → PUSH-IN on the phrase → drift onto the idols → BIG PULL-BACK on "greater than everything" (zoom
//   0.3, night, the whole world small, he walks to the mat and bows down) → down on the mat at night → follows him left to the
//   foundation → the crowned phone → travels with him back to the mat → PUSH-IN #2 on the callback → eases out for the last line →
//   follows him back along the road, he turns, and the last frames are the frame-0 framing (loop).
// MOODS: dawn (hook) → gold (the phrase, the idols) → night (greater than everything, the heart's last word, love, hope) → dawn
//   (not cold information, the commitment) → dusk (the hidden god) → gold (the adhan, the answer, the callback) → dawn (last line, end).
//
// STORYBOARD (line → picture → what it says)
//  0  "The takbir clears the heart. The testimony fills it." → frame 0: he is already walking right toward a mosque, no text; on "The
//        takbir" a big glowing phone, a trophy and a money sack pop up on his road; on "clears" they shrink away to nothing and he stops;
//        on "heart" a small, dim heart shows in his chest; on "fills" he puts his hand on his chest, the heart swells and glows, a ring
//        of light goes out from it                                       → false greatness cleared, the heart filled
//  1  "Ashhadu an la ilaha illa Allah." → PUSH-IN; he looks up at the minaret; soft call-waves rise from it; the phrase drops in large,
//        word by word, with the voice                                    → the testimony in the adhan
//  2  "I bear witness: none is worthy of worship but Allah." → four small idols rise on stone pedestals along his road (phone, trophy,
//        sack, crown); on "but Allah" they all shrink into the ground and he raises his hands (takbir) → none is worthy of worship but Allah
//  3  "If Allah is greater than everything, He alone deserves worship." → night; BIG PULL-BACK (zoom 0.3): stars, the whole road, the
//        town, trees growing everywhere, everything small; he walks to the mat; "He alone": takbir; "deserves worship": sujud
//  4  "Nothing competes with Him for the last word in your conscience." → down on the mat; he sits; his heart rises above him; a teal
//        person and a glowing phone send speech bubbles at it; on "last word" the bubbles burst before they reach it and the heart
//        pulses                                                          → nothing else gets the final say over the conscience
//  5  "Not for your deepest love. Not for your final hope." → "love": the heart swells and glows; "hope": a lantern lights beside it;
//        then the heart returns to his chest
//  6  "'I bear witness' is not cold information." → dawn; he walks left; a pale, cold envelope floats in the air, shivering; on "not"
//        an orange cross strikes it and it drops to the ground          → not a piece of information
//  7  "It is a commitment you build your life on." → stone blocks drop one on another where the envelope fell (a foundation); on
//        "life" a small house lands on top; he reaches toward it        → a commitment you build on
//  8  "It says: my desire will not become a hidden god, giving orders against my Lord." → dusk; behind him a glowing phone rises from
//        the ground wearing a crown ("desire"); he turns to face it; on "hidden" a cloth drops over it, only the crown peeks out; on
//        "giving orders" speech bubbles fly from it and a chain lays itself from it to him and pulls him; on "against my Lord" the chain
//        snaps, an orange cross strikes the crown, he stands upright and raises his hands
//  9  "So when the adhan says it today, don't only know it." → gold; he walks back to the mat; call-waves rise from the minaret; on
//        "know" a light bulb lights above his head                       → knowledge
// 10  "Let it become your answer." → the bulb drops into his chest and his heart flares; he raises his hands (takbir) → knowledge
//        becomes response
// 11  "Ashhadu an la ilaha illa Allah." → PUSH-IN #2; hands folded on the mat; the phrase drops in again, larger, climbs and glows;
//        the minaret glows; the heart glows                              → the callback, now meaning more
// 12  LAST LINE "When you bear witness, nothing else gets the last word." → dawn; the line types in large; he stands tall, hand on
//        chest; on "nothing else" the phone, trophy, sack and crown pop up tiny at his feet; on "last word" his heart pulses
// 13  "One phrase from your prayer, every day." + book line → he walks back along the road, turns, and walks toward the mosque again;
//        the foundation and the tiny things fade; the last frames are the frame-0 picture (him walking right, no text) for a seamless loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const PH = 'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللهُ'.split(' ');   // trackb/phrases.json: shahada, entered word by word

const AR = [
  'التكبيرُ يُخلي القلب، والشهادةُ تملؤه.', '', 'أشهدُ: لا يستحقُّ العبادةَ إلا الله.', 'إن كان اللهُ أكبرَ من كلِّ شيء، فهو وحده يستحقُّ العبادة.',
  'لا شيءَ ينازعه الكلمةَ الأخيرةَ في ضميرك.', 'ولا في أعمقِ حبِّك، ولا في آخرِ رجائك.', '«أشهدُ» ليست معلومةً باردة.',
  'إنها التزامٌ تبني عليه حياتك.', 'تقول: لن يصيرَ هوايَ إلهًا خفيًّا، يأمرني بخلافِ أمرِ ربي.', 'فإذا قالها الأذانُ اليوم، فلا تكتفِ بأن تعرفها.',
  'اجعلها جوابَك.', '', '', 'كلَّ يوم، عبارةٌ من صلاتك.',
];
const KEY_EN = [['takbir', 'testimony', 'fills'], [], ['witness', 'allah'], ['greater', 'alone'], ['last', 'conscience'], ['love', 'hope'], ['cold'],
  ['commitment', 'life'], ['desire', 'hidden', 'god'], ['know'], ['answer'], [], [], ['every', 'day']];
const KEY_AR = [['التكبيرُ', 'الشهادةُ'], [], ['إلا الله'], ['أكبرَ', 'وحده'], ['الكلمةَ الأخيرةَ'], ['أعمقِ حبِّك', 'آخرِ رجائك'], ['باردة'],
  ['التزامٌ'], ['إلهًا خفيًّا'], ['تعرفها'], ['جوابَك'], [], [], ['كلَّ يوم']];

const HS = 1.35;
const X = {start: 0, stop: 160, found: 200, letter: 210, home: 380, cloth: 600, mat: 650, mosque: 960, other: 250, phone4: 1050};
const MINARET = [X.mosque + 194 * 0.7, GROUND - 590 * 0.7 + 6];
const IDOLS = [280, 375, 470, 565];
const HOUSES = [-900, -1300], TREES = [-520, -1700, 1400, 1750, 2100];

// poses
const STAND: Pose = P.stand;
const LOOK: Pose = {...P.lookup, head: -22};
const CHEST: Pose = {...P.proud, head: -10};
const TASH: Pose = {lean: 4, head: -10, aL: [30, 62], aR: [36, 68], lL: [86, -88], lR: [90, -86], seat: 1};   // sitting, looking up
const T = {
  takbir0: wt(0, 'takbir'), clears0: wt(0, 'clears'), heart0: wt(0, 'heart'), fills0: wt(0, 'fills'),
  worthy2: wt(2, 'worthy'), but2: wt(2, 'but'), allah2: wt(2, 'allah'), every3: wt(3, 'everything'), he3: wt(3, 'he'), deserves3: wt(3, 'deserves'),
  competes4: wt(4, 'competes'), last4: wt(4, 'last'), love5: wt(5, 'love'), hope5: wt(5, 'hope'), final5: wt(5, 'final'),
  not6: wt(6, 'not'), cold6: wt(6, 'cold'), commit7: wt(7, 'commitment'), build7: wt(7, 'build'), life7: wt(7, 'life'),
  desire8: wt(8, 'desire'), hidden8: wt(8, 'hidden'), giving8: wt(8, 'giving'), against8: wt(8, 'against'), lord8: wt(8, 'lord'),
  adhan9: wt(9, 'adhan'), know9: wt(9, 'know'), answer10: wt(10, 'answer'), allah11: wt(11, 'allah'),
  nothing12: wt(12, 'nothing'), last12: wt(12, 'last'),
};
const E1 = L[1].words.map((w) => w[1]);
const E11 = L[11].words.map((w) => w[1]);
const HOOKW = 1.8;                                        // hook walk: 0 → 160 with an ease-out; speed at frame 0 = the final walk's speed
const FINALV = (2 * (X.stop - X.start)) / HOOKW;
const WALK3 = [ST[3] + 0.1, T.he3 - 0.25] as const;        // to the mat under the pull-back
const WALK6 = [ST[6] + 0.15, ST[6] + 1.75] as const;       // left to his place
const WALK9 = [ST[9] + 0.1, T.adhan9 + 1.1] as const;      // back to the mat
const WALK13 = [ST[13] + 0.05, 51.0] as const;            // back along the road
const TURN13 = 51.2;                                      // final walk: edge → start, constant speed, ends at x = 0 (loop)
const EDGE = X.start - FINALV * (TOTAL - TURN13);

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.stop, pose: Pose = STAND, flip = false;
  if (t < WALK3[0]) {   // 0–2: walking from frame 0; stops; hand on chest; looks up; takbir on "Allah"
    if (t < HOOKW) {const u = clamp(t / HOOKW); x = X.start + (X.stop - X.start) * (1 - (1 - u) * (1 - u)); pose = walkByDistance(STAND, x - X.start, HS, clamp((HOOKW - t) / 0.6));}
    if (t > T.fills0 - 0.2) pose = settle(STAND, CHEST, t, T.fills0 - 0.2, 0.5);
    if (t > ST[1] - 0.2) pose = settle(CHEST, LOOK, t, ST[1] - 0.2, 0.55);
    if (t > ST[2] - 0.1) pose = settle(LOOK, {...STAND, head: 6}, t, ST[2] - 0.1, 0.5);
    if (t > T.allah2 - 0.2) pose = settle({...STAND, head: 6}, P.takbir, t, T.allah2 - 0.2, 0.45);
  } else if (t < ST[4] - 0.1) {   // 3: walks to the mat under the pull-back; takbir; sujud
    const w = stroll(t, WALK3[0], WALK3[1], X.stop, X.mat, STAND, HS); x = w.x; pose = t < WALK3[0] + 0.3 ? settle(P.takbir, w.pose, t, WALK3[0], 0.3) : w.pose;
    if (t > T.he3 - 0.15) pose = settle(STAND, P.takbir, t, T.he3 - 0.15, 0.45);
    if (t > T.deserves3 - 0.25) pose = settle(P.takbir, P.sujud, t, T.deserves3 - 0.25, 0.65);
  } else if (t < ST[6] + 0.1) {   // 4–5: sits on the mat, looking up at his heart
    x = X.mat; pose = settle(P.sujud, TASH, t, ST[4] - 0.1, 0.6);
  } else if (t < ST[8] - 0.1) {   // 6–7: stands, walks left to his place, reaches toward the foundation
    pose = settle(TASH, STAND, t, ST[6] + 0.1, 0.4); x = X.mat;
    if (t > WALK6[0]) {const w = stroll(t, WALK6[0], WALK6[1], X.mat, X.home, STAND, HS); x = w.x; pose = w.pose; flip = true;}
    if (t > WALK6[1]) pose = settle(STAND, {...STAND, head: -8}, t, WALK6[1], 0.4);
    if (t > T.build7 - 0.25) pose = settle({...STAND, head: -8}, {...P.reach, head: -12}, t, T.build7 - 0.25, 0.5);
  } else if (t < ST[9]) {   // 8: turns to the crowned phone; pulled; the chain snaps; upright; takbir
    x = X.home; flip = t < T.desire8 - 0.25;
    pose = settle({...P.reach, head: -12}, STAND, t, ST[8] - 0.1, 0.45);
    if (t > T.giving8 - 0.05) pose = settle(STAND, P.pulled, t, T.giving8 - 0.05, 0.5);
    if (t > T.against8 + 0.1) pose = settle(P.pulled, STAND, t, T.against8 + 0.1, 0.4);
    if (t > T.lord8 - 0.15) pose = settle(STAND, P.takbir, t, T.lord8 - 0.15, 0.45);
  } else if (t < ST[12] - 0.1) {   // 9–11: walks to the mat; thinks; takbir on "answer"; hands folded for the callback
    const w = stroll(t, WALK9[0], WALK9[1], X.home, X.mat, STAND, HS); x = w.x; pose = t < WALK9[0] + 0.3 ? settle(P.takbir, w.pose, t, WALK9[0], 0.3) : w.pose;
    if (t > T.know9 - 0.25) pose = settle(STAND, P.think, t, T.know9 - 0.25, 0.5);
    if (t > T.answer10 - 0.2) pose = settle(P.think, P.takbir, t, T.answer10 - 0.2, 0.45);
    if (t > ST[11] - 0.1) pose = settle(P.takbir, P.folded, t, ST[11] - 0.1, 0.5);
  } else if (t < WALK13[0]) {   // 12: stands tall, hand on chest
    x = X.mat; pose = settle(P.folded, CHEST, t, ST[12] - 0.1, 0.55);
  } else if (t < TURN13 - 0.12) {   // 13: back along the road
    const w = stroll(t, WALK13[0], WALK13[1], X.mat, EDGE, STAND, HS); x = w.x; pose = t < WALK13[0] + 0.3 ? settle(CHEST, w.pose, t, WALK13[0], 0.3) : w.pose; flip = true;
  } else if (t < TURN13) {   // turns round
    x = EDGE; pose = STAND;
  } else {   // walks toward the mosque at constant speed; at TOTAL he is where frame 0 starts
    const d = (t - TURN13) * FINALV; x = EDGE + d; pose = walkByDistance(STAND, d, HS, clamp((t - TURN13) / 0.25));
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
const hookF = (x: number): C3 => at(x + 560, GROUND, 0.78, 1440);   // the frame-0 framing, relative to him
const HOOKV = hookF(X.start), HOOK2 = at(520, GROUND, 0.82, 1445), PHV = at(560, GROUND, 0.92, 1460), IDV = at(470, GROUND, 0.88, 1450);
const WIDE3 = at(450, GROUND, 0.3, 1250), NIGHTV = at(650, GROUND, 0.95, 1450), V6 = at(330, GROUND, 0.9, 1450), V8 = at(430, GROUND, 0.86, 1445);
const MATV = at(700, GROUND, 0.9, 1450), CLOSE = at(680, GROUND, 1.12, 1470), LASTV = at(620, GROUND, 0.84, 1445);
const pairL = (x: number): C3 => at(x - 90, GROUND, 0.9, 1450);
const camAtT = (t: number): Cam => {
  if (t < ST[1] - 0.2) return go(HOOKV, HOOK2, k(t, 0, ST[1] - 0.2, inOut));
  if (t < ST[2] - 0.2) return go(HOOK2, PHV, k(t, ST[1] - 0.2, 1.4, inOut));                     // PUSH-IN on the phrase
  if (t < ST[3] - 0.1) return go(PHV, IDV, k(t, ST[2] - 0.2, 1.2, inOut));
  if (t < 15.6) return go(IDV, WIDE3, k(t, ST[3] - 0.1, 1.9, inOut));                            // BIG PULL-BACK: greater than everything
  if (t < ST[6] + 0.1) return go(WIDE3, NIGHTV, k(t, 15.6, 1.4, inOut));
  if (t < ST[8] - 0.1) return go(NIGHTV, V6, k(t, ST[6] + 0.05, 1.2, inOut));                      // follows him left
  if (t < ST[9]) return go(V6, V8, k(t, ST[8] - 0.1, 1.0, inOut));
  if (t < ST[11] - 0.15) return go(V8, MATV, k(t, ST[9], 1.6, inOut));                            // travels with him back to the mat
  if (t < ST[12] - 0.1) return go(MATV, CLOSE, k(t, ST[11] - 0.15, 1.3, inOut));                  // PUSH-IN #2: the callback
  if (t < WALK13[0]) return go(CLOSE, LASTV, k(t, ST[12] - 0.1, 1.0, inOut));
  if (t < TURN13 - 0.2) return go(LASTV, pairL(heroRaw(t).x), k(t, WALK13[0], 0.8, inOut));        // follows him back along the road
  return go(pairL(EDGE), hookF(heroRaw(t).x), k(t, TURN13 - 0.2, 1.0, inOut));                     // turns into the frame-0 framing
};

// ---------------- the heart (the through-line) ----------------
type HP = {x: number; y: number; r: number; glow: number; o: number};
const lerp2 = (a: number[], b: number[], p: number, arc = 0) => [mix(a[0], b[0], p), mix(a[1], b[1], p) - arc * Math.sin(Math.PI * clamp(p))];
const ABOVE = [X.mat + 10, GROUND - 400];
const heartAt = (t: number, h: Hero): HP => {
  const ch = chestAt(h.x, h.pose, h.s, h.y, h.flip);
  const fade = 1 - k(t, 52.4, 0.8, inOut);
  if (t < T.heart0 - 0.1) return {x: ch[0], y: ch[1], r: 0, glow: 0, o: 0};
  if (t < ST[4] - 0.1) {   // shows small and dim; fills and glows on "fills"
    const f = k(t, T.fills0 - 0.05, 0.5, outBack);
    return {x: ch[0], y: ch[1], r: 9 * k(t, T.heart0 - 0.1, 0.3, outBack) + 8 * f, glow: 0.15 + 0.85 * f, o: 0.55 + 0.45 * k(t, T.fills0 - 0.05, 0.3)};
  }
  if (t < ST[6] - 0.1) {   // rises above him; swells on "love"
    const p = k(t, ST[4] - 0.1, 0.6, inOut); const [x, y] = lerp2(ch, ABOVE, p, 40);
    const pulse = win(t, T.last4 - 0.05, T.last4 + 0.7, 0.15, 0.5), love = win(t, T.love5 - 0.3, ST[6] - 0.2, 0.4, 0.5);
    return {x, y: y + 6 * Math.sin(t * 2.4) * p, r: 17 + 13 * p + 8 * pulse + 14 * love, glow: 0.8 + 0.7 * pulse + 0.6 * love, o: 1};
  }
  if (t < ST[8]) {const p = k(t, ST[6] - 0.1, 0.55, inOut); const [x, y] = lerp2(ABOVE, ch, p, -30);
    return {x, y, r: mix(30, 17, p), glow: 1.0, o: 1};}
  const dim = win(t, T.giving8 - 0.05, T.against8 + 0.3, 0.3, 0.3);
  const flare = win(t, T.answer10 - 0.05, ST[11] + 0.6, 0.2, 0.6) + 0.6 * win(t, T.allah11 - 0.1, ST[12] + 0.3, 0.3, 0.4)
    + 0.7 * win(t, T.last12 - 0.1, T.last12 + 0.9, 0.2, 0.5);
  return {x: ch[0], y: ch[1], r: 17 + 9 * flare - 4 * dim, glow: 1.0 - 0.8 * dim + 0.8 * flare, o: fade};
};

// the last line, large (screen space): types in with the voice and stays to the end
const LastLine: React.FC<{t: number; o: number; ink: string; inkAr: string}> = ({t, o, ink, inkAr}) => {
  if (o <= 0.001) return null;
  const ws = L[12].words; const arIn = k(t, T.nothing12 + 0.1, 0.4);
  const brk = ws.findIndex(([w]) => /^nothing/i.test(w));
  const span = (w: string, s: number, n: number) => {const p = k(t, s - 0.08, 0.2); const key = /witness|last|word/i.test(w);
    return <span key={n} style={{display: 'inline-block', marginRight: '0.24em', opacity: p, transform: `translateY(${(1 - p) * 18}px)`, color: key ? C.acc : ink}}>{w}</span>;};
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: o}}>
      <div style={{fontFamily: FT.enB, fontSize: 66, lineHeight: 1.14, textAlign: 'center', color: ink, letterSpacing: -1}}>
        <div>{ws.slice(0, brk).map(([w, s], n) => span(w, s, n))}</div>
        <div style={{marginTop: 10}}>{ws.slice(brk).map(([w, s], n) => span(w, s, n + 100))}</div>
      </div>
      <div dir="rtl" lang="ar" style={{fontFamily: FT.arB, fontSize: 50, lineHeight: 1.55, color: inkAr, opacity: arIn, textAlign: 'center'}}>
        حين <span style={{color: C.acc}}>تشهد</span>، لا يبقى لغيره <span style={{color: C.acc}}>الكلمةُ الأخيرة</span>.
      </div>
    </div>
  );
};

export const B19: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second: no text, the frame-0 picture
  const textO = 1 - loopIn;
  const m = moodAt(t, [[0, 'dawn'], [ST[1] - 0.1, 'gold'], [ST[3] - 0.1, 'night'], [ST[6] - 0.1, 'dawn'], [ST[8] - 0.1, 'dusk'],
    [ST[9] - 0.1, 'gold'], [ST[12] - 0.1, 'dawn']]);
  const night = win(t, ST[3] - 0.3, ST[6] + 0.1, 0.6, 0.6);
  const cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y) + Math.abs(H0.pose.lean - Hp.pose.lean) * 0.6 + Math.abs(H0.pose.head - Hp.pose.head) * 0.15;
  const ink = m.ink;
  const wideO = win(t, ST[3], ST[4], 0.6, 0.6);
  const sunPos = [cam.x + 330 / cam.z, cam.y + 140 / cam.z];
  const endFade = k(t, ST[13] + 0.3, 1.6, inOut);   // the world goes quiet for the loop
  const hp = heartAt(t, H0);
  const ch = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const hd = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);

  // 0 the big things on his road, cleared on "clears"; the ring when the heart fills
  const big = (n: number) => outBack(k(t, T.takbir0 - 0.15 + n * 0.1, 0.4, (q) => clamp(q))) * (1 - k(t, T.clears0 + n * 0.12, 0.6, inOut));
  const ring0 = k(t, T.fills0, 0.9, (q) => clamp(q)), ring0O = (1 - ring0) * (t > T.fills0 ? 1 : 0);
  // 2 idols on pedestals; they shrink into the ground on "but Allah"
  const idolUp = (n: number) => k(t, ST[2] + 0.3 + n * 0.28, 0.5, outBack);
  const idolDown = (n: number) => k(t, T.but2 + n * 0.08, 0.55, inOut);
  const ring2 = k(t, T.allah2, 1.1, (q) => clamp(q)), ring2O = (1 - ring2) * (t > T.allah2 ? 1 : 0);
  // 3 the world on the pull-back
  const treeP = (n: number) => k(t, T.every3 - 0.2 + n * 0.15, 1.0, inOut);
  // 4 the person and the phone, the bubbles that burst
  const src4 = outBack(k(t, ST[4] + 0.2, 0.45, (q) => clamp(q))) * (1 - k(t, ST[5] + 0.3, 0.5));
  const bub = (n: number) => k(t, T.competes4 + n * 0.25, 1.0, inOut);
  const burst = k(t, T.last4 - 0.05, 0.3, (q) => clamp(q));
  // 5 the lantern of hope
  const lantern = outBack(k(t, T.final5 - 0.1, 0.45, (q) => clamp(q))) * (1 - k(t, ST[6] - 0.1, 0.5));
  // 6 the cold envelope, struck, dropped
  const letIn = outBack(k(t, ST[6] + 0.05, 0.45, (q) => clamp(q))), letX = k(t, T.not6 - 0.05, 0.35, (q) => clamp(q)), letFall = k(t, T.cold6 + 0.25, 0.6, (q) => clamp(q) * clamp(q));
  const letO = 1 - k(t, ST[7] - 0.1, 0.4);
  // 7 the foundation and the house (stay until the loop fade)
  const blocks = clamp((t - (T.commit7 - 0.15)) / 0.32, 0, 3);
  const houseIn = outBack(k(t, T.life7 - 0.15, 0.45, (q) => clamp(q)));
  const foundO = 1 - endFade;
  // 8 the crowned phone, covered; orders; the chain; the cross
  const desire = outBack(k(t, T.desire8 - 0.2, 0.5, (q) => clamp(q))), clothD = k(t, T.hidden8 - 0.15, 0.7, (q) => clamp(q));
  const ord = (n: number) => k(t, T.giving8 + n * 0.3, 0.8, inOut);
  const ordO = win(t, T.giving8, T.against8 + 0.2, 0.15, 0.25);
  const chainP = k(t, T.giving8 - 0.05, 0.45, inOut), chainB = k(t, T.against8, 0.8, (q) => clamp(q));
  const cross8 = k(t, T.against8 + 0.05, 0.35, (q) => clamp(q));
  const out8 = 1 - k(t, ST[9] + 0.2, 0.6);
  // 9–10 the bulb of knowing, dropping into the heart on "answer"
  const bulbIn = outBack(k(t, T.know9 - 0.1, 0.4, (q) => clamp(q))), bulbDrop = k(t, T.answer10 - 0.25, 0.45, inOut);
  // 12 the tiny things at his feet
  const tiny = (n: number) => outBack(k(t, T.nothing12 + n * 0.1, 0.4, (q) => clamp(q))) * (1 - k(t, ST[13] + 0.1, 0.5));

  // ---------------- the phrase (screen space) ----------------
  const out1 = k(t, ST[2] - 0.2, 0.45);
  const climb11 = k(t, T.allah11 - 0.3, 1.0, inOut), out11 = k(t, ST[12] - 0.45, 0.4);

  const bulbPos = lerp2([hd[0], hd[1] - 120], ch, bulbDrop, 20);

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(1 - night) ** 3 * (1 - wideO * 0.7)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          {/* the wide world (seen on the pull-back) */}
          {HOUSES.map((x, n) => <House key={n} x={x} s={0.8} ink={C.ink} />)}
          {TREES.map((x, n) => <Tree key={n} x={x} p={treeP(n)} s={0.9 + 0.1 * (n % 2)} t={t + n} />)}
          <Mosque x={X.mosque} s={0.7} glow={0.6 * win(t, ST[11] - 0.1, ST[12] + 0.2, 0.3, 0.6) + 0.3 * win(t, T.he3, ST[4], 0.4, 0.6)} ink={C.ink} />
          <PraiseWaves x={MINARET[0]} y={MINARET[1]} t={t} t0={ST[1] - 0.2} t1={ST[2]} every={0.5} rise={200} life={1.6} />
          <PraiseWaves x={MINARET[0]} y={MINARET[1]} t={t} t0={T.adhan9 - 0.1} t1={ST[10]} every={0.45} rise={180} life={1.6} />
          <Mat x={X.mat} w={320} />
          {/* 0 the big things, cleared */}
          {big(0) > 0.01 && <Phone x={420} y={GROUND - 430} s={0.95 * big(0)} t={t} rot={-8} />}
          {big(1) > 0.01 && <Trophy x={640} y={GROUND} s={0.95 * big(1)} t={t} />}
          {big(2) > 0.01 && <Sack x={860} y={GROUND} s={1.2 * big(2)} ink={C.ink} />}
          {/* 2 the idols on their pedestals */}
          {IDOLS.map((x, n) => {const s = idolUp(n) * (1 - idolDown(n)); if (s < 0.01) return null; const top = GROUND - 52 * s;
            return <g key={n} opacity={clamp(s * 2)}>
              <Blocks x={x} n={2} s={0.45 * s} />
              {n === 0 && <Phone x={x} y={top - 58 * s} s={0.42 * s} t={t} />}
              {n === 1 && <Trophy x={x} y={top} s={0.42 * s} t={t} />}
              {n === 2 && <Sack x={x} y={top} s={0.55 * s} ink={C.ink} />}
              {n === 3 && <Crown x={x} y={top} s={0.5 * s} />}
            </g>;})}
          {/* 4 the person with an opinion, the phone; their bubbles burst before the heart */}
          {src4 > 0.01 && <>
            <Figure x={X.other} pose={{...P.stand, aR: [70, 40]}} s={1.2 * src4} c={C.teal} o={clamp(src4)} />
            <Phone x={X.phone4} y={GROUND - 360} s={0.5 * src4} t={t} rot={10} />
          </>}
          {[[X.other + 30, GROUND - 330], [X.phone4 - 40, GROUND - 400], [X.other + 60, GROUND - 230]].map(([sx, sy], n) => {
            const p = bub(n); if (p <= 0 || burst >= 1) return null;
            const tx = ABOVE[0] + (n === 1 ? 150 : -150), ty = ABOVE[1] + (n === 2 ? 90 : -40);
            const bx = mix(sx, tx, p), by = mix(sy, ty, p) - 60 * Math.sin(Math.PI * p);
            return <g key={n} opacity={1 - burst} transform={`translate(${bx} ${by}) scale(${(1 + burst * 0.6) * clamp(p * 4)}) translate(${-bx} ${-by})`}>
              <Bubble x={bx} y={by} r={44}><Glyph kind="chat" s={0.8} /></Bubble></g>;})}
          {burst > 0 && burst < 1 && [0, 1, 2].map((n) => <circle key={n} cx={ABOVE[0] + [-150, 150, -150][n]} cy={ABOVE[1] + [-40, -40, 90][n]} r={44 + 60 * burst} fill="none" stroke={C.acc} strokeWidth={6} opacity={1 - burst} />)}
          {/* 5 hope */}
          {lantern > 0.01 && <Lantern x={ABOVE[0] + 190} y={ABOVE[1] + 60} s={0.8 * lantern} glow={1.2} t={t} />}
          {/* 6 the cold envelope */}
          {letIn > 0.01 && letO > 0.01 && <g opacity={letO}>
            <Letter x={X.letter + 3 * Math.sin(t * 40) * (1 - letX)} y={mix(GROUND - 430, GROUND - 56, letFall)} s={0.9 * letIn} rot={-6 + 84 * letFall} />
            <Cross x={X.letter} y={mix(GROUND - 430, GROUND - 56, letFall)} r={95} p={letX} o={1 - letFall} />
          </g>}
          {/* 7 the foundation and the house */}
          {blocks > 0 && <Blocks x={X.found} n={blocks} s={0.9} o={foundO} />}
          {houseIn > 0.01 && <g transform={`translate(0 ${-58 * 0.9 * 3})`}><g transform={`translate(${X.found} ${GROUND}) scale(${houseIn}) translate(${-X.found} ${-GROUND})`}>
            <House x={X.found} s={0.48} o={foundO} ink={C.ink} /></g></g>}
          {/* 8 desire, crowned and covered; its orders and its chain */}
          {desire > 0.01 && out8 > 0.01 && <g opacity={out8}>
            <Phone x={X.cloth} y={GROUND - 62} s={0.5 * desire} t={t} />
            <Crown x={X.cloth} y={GROUND - 138 * desire} s={0.5 * desire} glow={0.4} />
            <Cloth x={X.cloth} drop={clothD} w={240} h={150} />
            <Cross x={X.cloth} y={GROUND - 150} r={90} p={cross8} />
          </g>}
          {ordO > 0.01 && [0, 1].map((n) => {const p = ord(n); const bx = mix(X.cloth - 20, hd[0] + 40, p), by = mix(GROUND - 220, hd[1] - 110 + n * 70, p);
            return <g key={n} opacity={ordO * clamp(p * 5)}><Bubble x={bx} y={by} r={40} fill="#f6d9c4"><Glyph kind="chat" s={0.7} c={C.acc} /></Bubble></g>;})}
          {t > T.giving8 - 0.1 && chainB < 1 && <Chain x0={X.cloth - 40} y0={GROUND - 90} x1={ch[0] + 14} y1={ch[1] + 24} bow={70} p={chainP} broken={chainB} n={9} />}
          {/* 12 the tiny things at his feet */}
          {tiny(0) > 0.01 && <Phone x={X.mat - 250} y={GROUND - 40} s={0.2 * tiny(0)} t={t} />}
          {tiny(1) > 0.01 && <Trophy x={X.mat - 160} y={GROUND} s={0.24 * tiny(1)} t={t} />}
          {tiny(2) > 0.01 && <Sack x={X.mat + 170} y={GROUND} s={0.3 * tiny(2)} ink={C.ink} />}
          {tiny(3) > 0.01 && <Crown x={X.mat + 250} y={GROUND} s={0.24 * tiny(3)} />}
          {/* rings of light */}
          <circle cx={ch[0]} cy={ch[1]} r={20 + 240 * ring0} fill="none" stroke={C.acc} strokeWidth={8} opacity={0.8 * ring0O} />
          <circle cx={ch[0]} cy={ch[1] - 60} r={30 + 380 * ring2} fill="none" stroke={C.acc} strokeWidth={8} opacity={0.7 * ring2O} />
          {/* motion trail */}
          {speed > 7 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={ink} flip={H0.flip} />
          {/* the bulb of knowing */}
          {bulbIn > 0.01 && bulbDrop < 1 && <Bulb x={bulbPos[0]} y={bulbPos[1]} s={0.75 * bulbIn * (1 - 0.7 * bulbDrop)} glow={0.9} o={1 - bulbDrop * bulbDrop} />}
          {/* his heart */}
          {hp.o > 0.01 && hp.r > 0.5 && <Heart x={hp.x} y={hp.y} r={hp.r} o={hp.o} glow={hp.glow} />}
        </g>
      </svg>

      <PhraseWords words={PH} enter={E1.map((e) => e - 0.08)} t={t} y={760} size={64} glow={0.3} out={out1} o={t > ST[1] - 0.3 && t < ST[2] + 0.6 ? 1 : 0} />
      {t > ST[11] - 0.3 && t < ST[12] && <PhraseWords words={PH} enter={E11.map((e) => e - 0.08)} t={t} y={800 - 40 * climb11} size={70} scale={1 + 0.06 * climb11} glow={0.3 + 0.8 * climb11} out={out11} />}

      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={textO} size={50} top={300} ink={m.cap} inkAr={m.capAr} hide={(i) => i === 12} />
      <LastLine t={t} o={(t > ST[12] - 0.2 ? 1 : 0) * textO * (1 - k(t, TOTAL - 1.4, 0.6))} ink={m.cap} inkAr={m.capAr} />
      {t > ST[13] - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: k(t, ST[13] - 0.2, 0.4) * textO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
