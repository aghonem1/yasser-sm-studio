import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b18.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, loadFonts,
  Figure, P, Pose, chestAt, Captions, Heart, Mat, Mosque, Door, RoadGlow, Sprout, Gift, Scale, Compass, Desk, Sack, Coins, Phone, Footprints,
  PraiseWaves, Ripple, Cross, Tree, Armchair, moodAt, Sky, Ground, Cam, camTransform, stroll, settle, walkByDistance, PhraseWords,
} from './kit';

// =====================================================================================
// Track B · 18 · حَيَّ عَلَى الْفَلَاحِ (Hayya ʿala al-falah), kit v2, growth-sprint build (sprint-v2)
// From "My Prayer" by Yasser Fares, Ch.1 "Come to Prayer; Come to Flourishing", printed p.20–21:
//   "Come, approach, answer. … Let the heart arrive before the feet do. The body may reach the prayer space while the heart remains in
//   the market, the office or the phone. A fuller response is for body and heart to face the same direction. You do not leave the world
//   because the world is evil. You step away because, in this moment, you are being called to what can return you to the world in a
//   better state … then you return to responsibility with a clearer heart and a more just scale. Then comes the promise: Hayya 'ala
//   al-falah - Come to true flourishing. The call does not say, 'Come to comfort,' although prayer contains tranquillity. Nor does it say
//   only, 'Come to reward,' although its reward is immense. It says falah: a flourishing that joins soundness in this life with a good end.
//   Prayer leads towards falah because it returns the human being to Allah, brings the heart upright, protects direction …"
// Phrase Arabic: trackb/phrases.json "falah" only. Not Qur'an: no verse window. The 29:45 quote on p.21 and the clause that
//   paraphrases it ("restrains indecency and wrongdoing") are not used, so nothing here reads or paraphrases a verse.
// Hook (GROWTH SPRINT rule 3; subject-first: what the book says the call does; 12 words): "The call to prayer never says 'come to
//   comfort.' It says falah." (hookscore 39.4, logged only, not rewritten). Last line (sendable, said and shown large): "You don't leave
//   the world because it's evil. You step away to come back better." (p.20)
//
// WORLD (one road, x): the town on the left (desk -620, market sack -360, phone -120; they appear in line 7) · his start 0 · where he
//   stops 200 · the armchair 430 · the tree 470 · the gift 590 · the mat 650 · the mosque 1080 (minaret at 1216) · the lit door of "a good
//   end" far right at 2500 · more trees at -950, 160, 1300, 1600, 1950 (line 9).
// CAMERA: walking with him toward the mosque (slow drift) → PUSH-IN on the phrase → BIG PULL-BACK on "a sound life here, and a good end"
//   (zoom 0.3: the whole road, the door lit at its end) → down on the mat at night → follows him back to town → wide on the town (his heart
//   wanders) → PUSH-IN on the mat (the heart arrives first) → BIG PULL-BACK #2 on "flourishing" (trees along the road) → down for the last
//   line → follows him into town, he turns, and the last frames are the frame-0 framing (loop).
// MOODS: dawn (hook) → gold (the phrase, the promise, the road) → night (prayer) → dawn (sent back) → dusk (the heart elsewhere) →
//   gold (heart first, callback) → dawn (last line, end).
//
// STORYBOARD (line → picture → what it says)
//  0  "The call to prayer never says 'come to comfort.' It says falah." → frame 0: he is already walking right toward a mosque, no text;
//        soft call-waves rise from the minaret; on "comfort" a soft armchair pops up in his path; on "It says" an orange cross strikes it and
//        it shrinks away; on "falah" a young tree sprouts where it stood                 → the call promises something else than comfort
//  1  "Hayya ʿala al-falah." → PUSH-IN; he stops and looks up; the phrase drops in large, word by word; the minaret pulses with each word
//  2  "Come to true flourishing." → the tree grows into its full crown and fruit; he opens his hands to it
//  3  "More than comfort. More than reward." → "comfort": a small armchair pops beside the tree and the tree grows taller than it;
//        "reward": a gift pops on the other side and the tree grows taller again, glowing  → falah is bigger than both
//  4  "Falah: a sound life here, and a good end." → BIG PULL-BACK: he walks on toward the mosque; "life here": a heart lights in his chest
//        and sprouts pop along his road; "good end": far along the road a door opens with light and a glow runs along the road to it
//  5  "Prayer turns you back to Allah, sets your heart upright, and guards your direction." → night, camera down on the mat; "turns":
//        takbir; "Allah": sujud; "heart": his heart rises above him, tilted, and on "upright" it swings upright and glows; "guards": a
//        compass appears, its needle spins and locks toward the mosque on "direction"
//  6  "Then it sends you back with a clearer heart and a fairer scale." → dawn; he stands and walks back toward town (trail, planted feet);
//        "clearer heart": the heart comes back into his chest, brighter; "fairer scale": a tilted scale levels out
//  7  "But your feet can reach the prayer while your heart stays at the office, the market, or on your phone." → dusk; he hurries back to
//        the mat (trail) and folds his hands; the camera pulls wide; on "heart" his heart slips out and drifts back to town on a dashed
//        thread: a desk pops ("office") and the heart sits on it, a sack and coins ("market"), a glowing phone ("phone")
//  8  "Next prayer, let your heart arrive before your feet." → gold; PUSH-IN; he steps back off the mat; "heart … arrive": the heart flies
//        from the phone straight to the mat and lands there with a ring of light; "before your feet": he steps onto the mat after it and
//        the heart returns to his chest
//  9  "Hayya ʿala al-falah. Come, heart and body, to flourishing." → the phrase drops in again, larger, climbs and glows; the minaret
//        pulses; "Come": takbir; "heart and body": the heart swells in his chest; "flourishing": BIG PULL-BACK #2: trees grow up all along
//        the road, the town included                                                    → the callback
// 10  LAST LINE "You don't leave the world because it's evil. You step away to come back better." → dawn; camera down; the line types in
//        large; he sits on the mat ("step away"), then on "come back" he rises and walks back to town, lit footprints behind him, heart
//        glowing on "better"
// 11  "One phrase from your prayer, every day." + book line → he turns at the edge of town and walks toward the mosque again; trees, town
//        and heart fade; the last frames are the frame-0 picture (him walking right, the mosque ahead, no text) for a seamless loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const PH = ['حَيَّ', 'عَلَى', 'الْفَلَاحِ'];   // trackb/phrases.json: falah, entered word by word

const AR = [
  'الأذانُ لا يقول: «تعالَوا إلى الراحة». بل يقول: الفلاح.', '', 'تعالَوا إلى الفلاحِ الحقيقي.', 'أكثرُ من الراحة. أكثرُ من الأجر.',
  'الفلاح: صلاحٌ في هذه الحياة، وحُسنُ عاقبة.', 'الصلاةُ تُعيدك إلى الله، وتُقيم قلبك، وتحفظ وجهتك.', 'ثم تُعيدك بقلبٍ أصفى، وميزانٍ أعدل.',
  'قد تصل قدماك إلى الصلاة، وقلبُك ما زال في المكتب أو السوق أو على هاتفك.', 'في صلاتك القادمة، ليصلْ قلبُك قبل قدميك.',
  'حَيَّ عَلَى الْفَلَاحِ: تعالَ بقلبك وجسدك إلى الفلاح.', '', 'كلَّ يوم، عبارةٌ من صلاتك.',
];
const KEY_EN = [['comfort', 'falah'], ['hayya', '’ala', 'alfalah'], ['flourishing'], ['comfort', 'reward'], ['falah', 'life', 'end'],
  ['allah', 'upright', 'direction'], ['clearer', 'fairer'], ['feet', 'heart', 'phone'], ['heart', 'before'], ['hayya', '’ala', 'alfalah', 'heart', 'body'],
  [], ['every', 'day']];
const KEY_AR = [['الراحة', 'الفلاح'], [], ['الفلاحِ'], ['الراحة', 'الأجر'], ['صلاحٌ', 'حُسنُ عاقبة'], ['الله', 'تُقيم قلبك', 'وجهتك'], ['أصفى', 'أعدل'],
  ['قدماك', 'وقلبُك', 'هاتفك'], ['قلبُك', 'قبل'], ['حَيَّ عَلَى الْفَلَاحِ', 'بقلبك وجسدك'], [], ['كلَّ يوم']];

const HS = 1.35;
const X = {start: 0, stop: 200, chair: 430, tree: 470, chair3: 330, gift: 590, mat: 650, mosque: 1080, door: 2500, back: 300, off: 480,
  desk: -620, sack: -360, coins: -270, phone: -120, edge: -388};
const MINARET = [X.mosque + 194 * 0.7, GROUND - 590 * 0.7 + 6];
const TREES = [-950, 160, 1300, 1600, 1950];

// poses
const STAND: Pose = P.stand;
const LOOK: Pose = {...P.lookup, head: -22};
const OPEN: Pose = {...P.dua, head: -14};
const TASH: Pose = {lean: 4, head: 10, aL: [30, 62], aR: [36, 68], lL: [86, -88], lR: [90, -86], seat: 1};   // sitting in prayer
const EMPTY: Pose = {...P.folded, head: 22};

const T = {
  come0: wt(0, 'come'), it0: wt(0, 'it'), falah0: wt(0, 'falah'), flour2: wt(2, 'flourishing'), comfort3: wt(3, 'comfort'),
  more3b: L[3].words[3][1], reward3: wt(3, 'reward'), life4: wt(4, 'life'), good4: wt(4, 'good'), turns5: wt(5, 'turns'), allah5: wt(5, 'allah'),
  heart5: wt(5, 'heart'), upright5: wt(5, 'upright'), guards5: wt(5, 'guards'), dir5: wt(5, 'direction'), clearer6: wt(6, 'clearer'),
  fairer6: wt(6, 'fairer'), scale6: wt(6, 'scale'), prayer7: wt(7, 'prayer'), heart7: wt(7, 'heart'), office7: wt(7, 'office'),
  market7: wt(7, 'market'), phone7: wt(7, 'phone'), let8: wt(8, 'let'), arrive8: wt(8, 'arrive'), before8: wt(8, 'before'), feet8: wt(8, 'feet'),
  come9: wt(9, 'come'), heart9: wt(9, 'heart'), flour9: wt(9, 'flourishing'), step10: wt(10, 'step'), come10: wt(10, 'come'), better10: wt(10, 'better'),
};
const E1 = L[1].words.map((w) => w[1]);
const E9 = L[9].words.slice(0, 3).map((w) => w[1]);
const HOOKW = 4.3;                                         // hook walk: 0 → 200 with an ease-out; speed at frame 0 = the final walk's speed
const WALK4 = [ST[4] + 0.35, 14.4] as const;              // on to the mat
const WALK6 = [ST[6] + 0.45, T.fairer6 - 0.3] as const;   // back toward town
const WALK7 = [ST[7] + 0.08, T.prayer7 - 0.05] as const;  // hurrying back to the mat
const WALK8a = [ST[8] + 0.1, T.let8 - 0.1] as const;       // a step back off the mat
const WALK8b = [T.before8 - 0.15, T.feet8 + 0.05] as const; // onto the mat after his heart
const WALK10 = [T.step10 + 0.3, 46.8] as const;            // back into town
const TURN11 = 46.98;                                      // final walk: edge → start, constant speed, ends at x = 0 (loop)
const FINALV = (X.start - X.edge) / (TOTAL - TURN11);

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.stop, pose: Pose = STAND, flip = false;
  if (t < WALK4[0]) {   // 0–3: walking from frame 0, stops, looks up at the phrase, opens his hands to the tree
    if (t < HOOKW) {const u = clamp(t / HOOKW); x = X.start + (X.stop - X.start) * (1 - (1 - u) * (1 - u)); pose = walkByDistance(STAND, x - X.start, HS, clamp((HOOKW - t) / 0.7));}
    if (t > ST[1] - 0.25) pose = settle(STAND, LOOK, t, ST[1] - 0.25, 0.55);
    if (t > T.flour2 - 0.25) pose = settle(LOOK, OPEN, t, T.flour2 - 0.25, 0.55);
    if (t > ST[3] - 0.1) pose = settle(OPEN, {...STAND, head: -14}, t, ST[3] - 0.1, 0.5);
    if (t > T.reward3 - 0.1) pose = settle({...STAND, head: -14}, LOOK, t, T.reward3 - 0.1, 0.5);
  } else if (t < ST[6] - 0.05) {   // 4–5: walks to the mat; takbir; sujud
    const w = stroll(t, WALK4[0], WALK4[1], X.stop, X.mat, STAND, HS); x = w.x; pose = w.pose;
    if (t > T.turns5 - 0.15) pose = settle(STAND, P.takbir, t, T.turns5 - 0.15, 0.45);
    if (t > T.allah5 - 0.25) pose = settle(P.takbir, P.sujud, t, T.allah5 - 0.25, 0.65);
  } else if (t < ST[7]) {   // 6: rises, walks back toward town
    x = X.mat; pose = settle(P.sujud, STAND, t, ST[6] - 0.05, 0.6);
    if (t > WALK6[0]) {const w = stroll(t, WALK6[0], WALK6[1], X.mat, X.back, STAND, HS); x = w.x; pose = w.pose; flip = true;}
  } else if (t < ST[8]) {   // 7: hurries back to the mat, hands folded, head low (the heart is elsewhere)
    const w = stroll(t, WALK7[0], WALK7[1], X.back, X.mat, STAND, HS); x = w.x; pose = w.pose;
    if (t > WALK7[1]) pose = settle(STAND, P.folded, t, WALK7[1], 0.45);
    if (t > T.heart7 + 0.2) pose = settle(P.folded, EMPTY, t, T.heart7 + 0.2, 0.6);
  } else if (t < ST[9] - 0.05) {   // 8: steps back off the mat, waits, steps on after his heart
    x = X.mat; pose = settle(EMPTY, STAND, t, ST[8] - 0.1, 0.4);
    if (t > WALK8a[0]) {const w = stroll(t, WALK8a[0], WALK8a[1], X.mat, X.off, STAND, HS); x = w.x; pose = w.pose; flip = t < WALK8a[1];}
    if (t > WALK8a[1]) pose = settle(STAND, {...STAND, head: -12}, t, WALK8a[1], 0.4);
    if (t > WALK8b[0]) {const w = stroll(t, WALK8b[0], WALK8b[1], X.off, X.mat, STAND, HS); x = w.x; pose = w.pose;}
  } else if (t < ST[10] - 0.1) {   // 9: takbir on "Come", hands open on "flourishing"
    x = X.mat; pose = STAND;
    if (t > T.come9 - 0.15) pose = settle(STAND, P.takbir, t, T.come9 - 0.15, 0.45);
    if (t > T.flour9 - 0.2) pose = settle(P.takbir, OPEN, t, T.flour9 - 0.2, 0.55);
  } else if (t < TURN11 - 0.18) {   // 10: sits on the mat; rises on "step away" and walks back into town
    x = X.mat; pose = settle(OPEN, TASH, t, ST[10] - 0.1, 0.65);
    if (t > T.step10 - 0.25) pose = settle(TASH, STAND, t, T.step10 - 0.25, 0.5);
    if (t > WALK10[0]) {const w = stroll(t, WALK10[0], WALK10[1], X.mat, X.edge, STAND, HS); x = w.x; pose = w.pose; flip = true;}
  } else if (t < TURN11) {   // turns round
    x = X.edge; pose = STAND;
  } else {   // 11: walks toward the mosque at constant speed; at TOTAL he is where frame 0 starts
    const d = (t - TURN11) * FINALV; x = X.edge + d; pose = walkByDistance(STAND, d, HS, clamp((t - TURN11) / 0.25));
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
const HOOKV = hookF(X.start), HOOK2 = at(580, GROUND, 0.8, 1445), PHV = at(620, GROUND, 0.88, 1460);
const WIDE4 = at(1000, GROUND, 0.3, 1250), NIGHTV = at(800, GROUND, 0.96, 1450);
const pairL = (x: number): C3 => at(x - 90, GROUND, 0.9, 1450);
const WIDE7 = at(40, GROUND, 0.58, 1380), MATV = at(640, GROUND, 1.0, 1450), WIDE9 = at(420, GROUND, 0.33, 1250), LASTV = pairL(X.mat);
const camAtT = (t: number): Cam => {
  if (t < ST[1] - 0.2) return go(HOOKV, HOOK2, k(t, 0, ST[1] - 0.2, inOut));
  if (t < ST[4] - 0.1) return go(HOOK2, PHV, k(t, ST[1] - 0.2, 1.4, inOut));                                   // PUSH-IN on the phrase
  if (t < 14.6) return go(PHV, WIDE4, k(t, ST[4] - 0.1, 1.8, inOut));                                          // BIG PULL-BACK: the road and its end
  if (t < WALK6[0]) return go(WIDE4, NIGHTV, k(t, 14.6, 1.1, inOut));
  if (t < ST[7] - 0.1) return go(NIGHTV, pairL(heroRaw(t).x), k(t, WALK6[0], 0.9, inOut));                      // travel with him
  if (t < T.let8) return go(pairL(X.back), WIDE7, k(t, ST[7] - 0.1, 1.6, inOut));                               // wide on the town
  if (t < ST[9]) return go(WIDE7, MATV, k(t, T.let8, 1.4, inOut));                                             // PUSH-IN: the heart arrives first
  if (t < ST[10] - 0.1) return go(MATV, WIDE9, k(t, T.flour9 - 0.25, 1.3, inOut));                               // BIG PULL-BACK #2: trees everywhere
  if (t < WALK10[0]) return go(WIDE9, LASTV, k(t, ST[10] - 0.1, 1.2, inOut));
  if (t < TURN11 - 0.2) return go(LASTV, pairL(heroRaw(t).x), 1);                                              // follows him into town
  return go(pairL(X.edge), hookF(heroRaw(t).x), k(t, TURN11 - 0.2, 1.0, inOut));                                 // turns into the frame-0 framing
};

// ---------------- the heart (the through-line) ----------------
type HP = {x: number; y: number; r: number; glow: number; o: number; rot: number; out: number};
const lerp2 = (a: number[], b: number[], p: number, arc = 0) => [mix(a[0], b[0], p), mix(a[1], b[1], p) - arc * Math.sin(Math.PI * clamp(p))];
const heartAt = (t: number, h: Hero): HP => {
  const ch = chestAt(h.x, h.pose, h.s, h.y, h.flip);
  const ABOVE = [X.mat + 40, GROUND - 330], DESK = [X.desk, GROUND - 300], SACKP = [X.sack, GROUND - 260], PHONEP = [X.phone, GROUND - 400];
  const MATP = [X.mat + 10, GROUND - 70];
  const fade = 1 - k(t, 46.9, 0.8, inOut);
  if (t < T.life4 - 0.05) return {x: ch[0], y: ch[1], r: 15, glow: 0, o: 0, rot: 0, out: 0};
  if (t < T.heart5 - 0.1) return {x: ch[0], y: ch[1], r: 15 * outBack(k(t, T.life4 - 0.05, 0.4, (q) => q)), glow: 0.7, o: 1, rot: 0, out: 0};
  if (t < T.clearer6 - 0.1) {const p = k(t, T.heart5 - 0.1, 0.45, inOut); const [x, y] = lerp2(ch, ABOVE, p, 60);
    const up = k(t, T.upright5 - 0.1, 0.55, outBack);
    return {x, y, r: 15 + 13 * p, glow: 0.4 + 0.9 * up, o: 1, rot: -48 * (1 - up) * p, out: p};}
  if (t < T.heart7 - 0.05) {const p = k(t, T.clearer6 - 0.1, 0.5, inOut); const [x, y] = lerp2(ABOVE, ch, p, -30);
    return {x, y, r: mix(28, 18, p), glow: 1.3, o: 1, rot: 0, out: 1 - p};}
  if (t < 33.1) {   // 7: it slips out and wanders back to town: desk, market, phone
    const ks: [number, number[]][] = [[T.heart7 - 0.05, ch], [T.office7 + 0.25, DESK], [T.market7 + 0.25, SACKP], [T.phone7 + 0.2, PHONEP]];
    let pos = PHONEP;
    for (let i = 0; i < ks.length - 1; i++) if (t < ks[i + 1][0]) {pos = lerp2(ks[i][1], ks[i + 1][1], k(t, ks[i][0], ks[i + 1][0] - ks[i][0], inOut), i === 0 ? 160 : 90); break;}
    return {x: pos[0], y: pos[1] + 6 * Math.sin(t * 3), r: 16, glow: 0.25, o: 1, rot: 8 * Math.sin(t * 2.2), out: 1};}
  if (t < T.arrive8 + 0.05) {const p = k(t, 33.1, T.arrive8 + 0.05 - 33.1, inOut); const [x, y] = lerp2(PHONEP, MATP, p, 260);
    return {x, y, r: 16 + 4 * p, glow: 0.4 + 0.6 * p, o: 1, rot: 0, out: 1};}
  if (t < T.feet8 - 0.05) return {x: MATP[0], y: MATP[1] - 4 * Math.sin(t * 4), r: 20, glow: 1.4, o: 1, rot: 0, out: 1};
  const p = k(t, T.feet8 - 0.05, 0.4, inOut); const [x, y] = lerp2(MATP, ch, p, 40);
  const big = win(t, T.heart9 - 0.1, ST[10] + 0.6, 0.3, 0.5) + 0.7 * win(t, T.better10 - 0.2, 46.6, 0.3, 0.5);
  return {x, y, r: mix(20, 15, p) + 8 * big, glow: 0.9 + 0.7 * big, o: fade, rot: 0, out: 1 - p};
};

// the last line, large (screen space): types in with the voice and stays to the end
const LastLine: React.FC<{t: number; o: number; ink: string; inkAr: string}> = ({t, o, ink, inkAr}) => {
  if (o <= 0.001) return null;
  const ws = L[10].words; const arIn = k(t, wt(10, 'evil') + 0.1, 0.4);
  const brk = ws.findIndex(([w], i) => i > 0 && /^You/.test(w));
  const span = (w: string, s: number, n: number) => {const p = k(t, s - 0.08, 0.2); const key = /step|away|better/i.test(w);
    return <span key={n} style={{display: 'inline-block', marginRight: '0.24em', opacity: p, transform: `translateY(${(1 - p) * 18}px)`, color: key ? C.acc : ink}}>{w}</span>;};
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: o}}>
      <div style={{fontFamily: FT.enB, fontSize: 64, lineHeight: 1.14, textAlign: 'center', color: ink, letterSpacing: -1}}>
        <div>{ws.slice(0, brk).map(([w, s], n) => span(w, s, n))}</div>
        <div style={{marginTop: 10}}>{ws.slice(brk).map(([w, s], n) => span(w, s, n + 100))}</div>
      </div>
      <div dir="rtl" lang="ar" style={{fontFamily: FT.arB, fontSize: 48, lineHeight: 1.55, color: inkAr, opacity: arIn, textAlign: 'center'}}>
        لا تترك الدنيا لأنها شرّ. <span style={{color: C.acc}}>تبتعد</span> قليلًا <span style={{color: C.acc}}>لتعود إليها أفضل</span>.
      </div>
    </div>
  );
};

export const B18: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second: no text, the frame-0 picture
  const textO = 1 - loopIn;
  const m = moodAt(t, [[0, 'dawn'], [ST[1] - 0.1, 'gold'], [ST[5] - 0.1, 'night'], [ST[6] - 0.1, 'dawn'], [ST[7] - 0.1, 'dusk'],
    [ST[8] - 0.1, 'gold'], [ST[10] - 0.1, 'dawn']]);
  const night = win(t, ST[5] - 0.4, ST[6] + 0.1, 0.6, 0.6);
  const cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y) + Math.abs(H0.pose.lean - Hp.pose.lean) * 0.6 + Math.abs(H0.pose.head - Hp.pose.head) * 0.15;
  const ink = m.ink;
  const wideO = Math.max(win(t, ST[4], ST[5], 0.6, 0.6), win(t, T.flour9 - 0.2, ST[10] + 0.6, 0.6, 0.6));
  const sunPos = [cam.x + 330 / cam.z, cam.y + 140 / cam.z];
  const endFade = k(t, ST[11] + 0.3, 1.6, inOut);   // the world goes quiet for the loop
  const hp = heartAt(t, H0);
  const ch = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);

  // 0 the armchair, struck; the tree
  const chairIn = outBack(k(t, T.come0 - 0.1, 0.45, (q) => q)), chairX = k(t, T.it0 - 0.1, 0.3, (q) => clamp(q)), chairOut = k(t, T.falah0 - 0.2, 0.45, inOut);
  const treeP = Math.min(0.55, k(t, T.falah0 - 0.1, 0.9, (q) => q) * 0.55) + 0.45 * k(t, T.flour2 - 0.2, 1.0, inOut);
  const treeS = 0.8 + 0.15 * k(t, T.comfort3, 0.5, outBack) + 0.15 * k(t, T.reward3, 0.5, outBack);
  const treeO = (1 - k(t, ST[5] - 0.3, 0.6)) + k(t, T.flour9 - 0.1, 0.6) * (1 - endFade);
  const treeG = 0.6 * win(t, T.flour2 - 0.1, ST[4] + 0.5, 0.4, 0.6) + 0.5 * win(t, T.reward3, ST[4] + 0.5, 0.3, 0.6);
  // 3 the small chair and the gift
  const c3 = outBack(k(t, ST[3] - 0.05, 0.45, (q) => q)), g3 = outBack(k(t, T.more3b - 0.05, 0.45, (q) => q)), out3 = k(t, ST[4] + 0.1, 0.5, inOut);
  // 4 sprouts along his road; the door of a good end and the glow to it
  const spr = (n: number) => k(t, T.life4 - 0.1 + n * 0.12, 0.8, (q) => q);
  const doorO = 1 - k(t, ST[5] + 0.2, 0.6), doorP = k(t, T.good4 - 0.1, 0.7, inOut), road = k(t, T.good4, 0.9, inOut);
  // 5 the compass
  const compIn = outBack(k(t, T.guards5 - 0.15, 0.4, (q) => q)), lock = k(t, T.dir5 - 0.05, 0.6, outBack), compO = 1 - k(t, ST[6] + 0.3, 0.4);
  const needle = 90 + (1 - lock) * 320 * Math.sin(t * 7.5);
  // 6 the scale
  const scIn = outBack(k(t, T.fairer6 - 0.25, 0.45, (q) => q)), level = k(t, T.scale6 - 0.1, 0.6, outBack), scO = 1 - k(t, ST[7] + 0.4, 0.5);
  // 7 the town (it stays: it is the world he returns to)
  const desk = outBack(k(t, T.office7 - 0.15, 0.45, (q) => q)), sack = outBack(k(t, T.market7 - 0.15, 0.45, (q) => q)), phone = outBack(k(t, T.phone7 - 0.15, 0.45, (q) => q));
  const townO = 1 - endFade;
  const tether = win(t, T.heart7, 33.2, 0.3, 0.3);
  // 8 ring when the heart lands on the mat
  const ring8 = k(t, T.arrive8 + 0.02, 1.1, (q) => q), ring8O = (1 - ring8) * (t > T.arrive8 + 0.02 ? 1 : 0);
  // 9 trees all along the road
  const trees = (n: number) => k(t, T.flour9 - 0.15 + n * 0.12, 1.1, inOut);
  // 10 lit footprints behind him on the way back
  const prints = t > WALK10[0] ? clamp((X.mat - hx) / (X.mat - X.edge)) : 0;
  const printsO = win(t, WALK10[0], TOTAL, 0.2, 0.01) * (1 - endFade);

  // ---------------- the phrase (screen space) ----------------
  const sw1 = [0, 0, 0.14 * win(t, T.flour2 - 0.05, T.flour2 + 0.7, 0.15, 0.4)];
  const out1 = k(t, ST[4] - 0.2, 0.45);
  const climb9 = k(t, T.come9 - 0.1, 1.0, inOut), out9 = k(t, ST[10] - 0.45, 0.4);

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(1 - night) ** 3 * (1 - wideO * 0.7)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          {/* far: the door of a good end and the road glowing to it */}
          <RoadGlow x0={X.mat + 60} x1={X.door - 110} p={road} o={doorO * (t > T.good4 - 0.1 ? 1 : 0)} />
          <Door x={X.door} open={doorP} o={doorO * (t > ST[4] ? 1 : 0)} ink={ink} />
          <Mosque x={X.mosque} s={0.7} glow={0.6 * win(t, ST[9] - 0.1, ST[10], 0.3, 0.6)} ink={C.ink} />
          <PraiseWaves x={MINARET[0]} y={MINARET[1]} t={t} t0={0.05} t1={ST[2]} every={0.5} rise={230} life={1.6} />
          <PraiseWaves x={MINARET[0]} y={MINARET[1]} t={t} t0={ST[9] - 0.1} t1={ST[9] + 1.5} every={0.45} rise={130} life={1.6} />
          {/* the town */}
          {desk > 0.01 && <g transform={`translate(${X.desk} ${GROUND}) scale(${desk}) translate(${-X.desk} ${-GROUND})`}><Desk x={X.desk} s={0.9} o={townO} ink={C.ink} /></g>}
          {sack > 0.01 && <g transform={`translate(${X.sack} ${GROUND}) scale(${sack}) translate(${-X.sack} ${-GROUND})`}>
            <Sack x={X.sack} y={GROUND} s={0.8} o={townO} ink={C.ink} /><Coins x={X.coins} n={3} s={0.6} o={townO} /></g>}
          {phone > 0.01 && <Phone x={X.phone} y={GROUND - 330 + 8 * Math.sin(t * 2)} s={0.55 * phone} o={townO} t={t} rot={-10} />}
          {/* trees */}
          {TREES.map((tx, n) => <Tree key={n} x={tx} p={trees(n)} s={0.85 + 0.1 * (n % 2)} o={1 - endFade} t={t + n} />)}
          <Tree x={X.tree} p={treeP} s={treeS} o={clamp(treeO)} glow={treeG} t={t} />
          {[260, 360, 560].map((sx, n) => <Sprout key={n} x={sx} p={spr(n) * (1 - k(t, ST[5] - 0.3, 0.5))} h={90} />)}
          {/* 0 the armchair, struck */}
          {chairIn > 0.01 && chairOut < 1 && <g opacity={1 - chairOut}>
            <Armchair x={X.chair} s={0.6 * chairIn * (1 - 0.6 * chairOut)} rot={-14 * chairOut} />
            <Cross x={X.chair} y={GROUND - 100} r={90} p={chairX} />
          </g>}
          {/* 3 comfort and reward, smaller than the tree */}
          {c3 > 0.01 && <Armchair x={X.chair3} s={0.42 * c3} o={1 - out3} />}
          {g3 > 0.01 && <Gift x={X.gift} y={GROUND} s={0.5 * g3} o={1 - out3} glow={0.5} />}
          <Mat x={X.mat} w={320} />
          <Ripple x={X.mat} r={50 + 420 * ring8} o={ring8O} sw={8} />
          {/* lit footprints back to town */}
          <g transform="scale(-1 1)"><Footprints x0={-X.mat} x1={-X.edge} p={prints} lit={1} o={printsO} gap={80} ink={ink} /></g>
          {/* 6 the scale */}
          {scIn > 0.01 && <Scale x={60} y={GROUND - 330} s={0.6 * scIn} tilt={24 * (1 - level)} o={scO} glow={0.6 * level} ink={C.ink} />}
          {/* 5 the compass */}
          {compIn > 0.01 && <Compass x={470} y={GROUND - 470} r={58 * compIn} angle={needle} o={compO} glow={0.8 * lock} ink={C.ink} />}
          {/* 7 the thread from his chest to his wandering heart */}
          {tether > 0.01 && <path d={`M${ch[0]} ${ch[1]} Q ${(ch[0] + hp.x) / 2} ${Math.min(ch[1], hp.y) - 160} ${hp.x} ${hp.y}`} stroke={ink} strokeWidth={5} strokeDasharray="6 16" strokeLinecap="round" fill="none" opacity={0.6 * tether} />}
          {/* motion trail */}
          {speed > 7 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={ink} flip={H0.flip} />
          {/* his heart */}
          {hp.o > 0.01 && <g transform={`rotate(${hp.rot} ${hp.x} ${hp.y})`}><Heart x={hp.x} y={hp.y} r={hp.r} o={hp.o} glow={hp.glow} /></g>}
        </g>
      </svg>

      <PhraseWords words={PH} enter={E1.map((e) => e - 0.08)} t={t} y={740} size={86} glow={0.3} swell={sw1} out={out1} o={t > ST[1] - 0.3 && t < ST[4] + 0.6 ? 1 : 0} />
      {t > ST[9] - 0.3 && t < ST[10] && <PhraseWords words={PH} enter={E9.map((e) => e - 0.08)} t={t} y={800 - 40 * climb9} size={104} scale={1 + 0.08 * climb9} glow={0.3 + 0.8 * climb9} out={out9} />}

      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={textO} size={50} top={300} ink={m.cap} inkAr={m.capAr} hide={(i) => i === 10} />
      <LastLine t={t} o={(t > ST[10] - 0.2 ? 1 : 0) * textO * (1 - k(t, TOTAL - 1.4, 0.6))} ink={m.cap} inkAr={m.capAr} />
      {t > ST[11] - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: k(t, ST[11] - 0.2, 0.4) * textO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
