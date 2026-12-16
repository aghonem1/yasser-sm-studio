import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b21.json';
import EX from '../excerpts.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, loadFonts, figureJoints,
  Figure, P, Pose, lerpPose, chestAt, headAt, Captions, Heart, Mat, Mosque, Cloud, Bubble, Glyph, Cross, Crown, Blocks,
  House, Tree, moodAt, Sky, Ground, Cam, camTransform, settle, walkByDistance, PhraseWords, Thread,
} from './kit';

// =====================================================================================
// Track B · 21 · Niyyah (the intention), kit v2, growth-sprint build (sprint-v2)
// From "My Prayer" by Yasser Fares, Ch.2 "Answering the Call - Intention and Response", printed p.22–23:
//   "Niyyah is not a difficult sentence for the worshipper to construct. It is the heart knowing what it is doing and turning to Allah
//   alone in worship. If you rise knowing which prayer you are offering and intending obedience to your Lord, the intention is present."
//   "The deeper question of sincerity is: For whom am I standing? I do not stand to appear righteous in the eyes of people, nor so that I
//   may admire myself. I stand because Allah deserves worship and because I am poor in need of His guidance and mercy. Whenever awareness
//   of people enters the heart, return it gently to its direction: 'You alone we worship, and You alone we ask for help.'"
//   "Human beings remember, worry and wander. The difference between heedlessness and presence is that the present heart returns whenever
//   it notices it has wandered. Intention is not only a moment at the beginning; it is a thread you take hold of again throughout the prayer."
// Arabic: phrases.json has no "niyyah", so the word is shown in transliteration only (backlog B21). The phrase the book itself gives for
//   turning the heart back is Al-Fatihah 1:5, from quran/verse.py only (EX['1:5-full'], both sources agree): VERSE window = lines 9–10
//   (no music). Not used: p.22 "excessive repetition can open the door to anxiety", p.22 "answering the call is itself a gift", p.23 the
//   preparation (closing doors of disturbance).
// Hook (GROWTH SPRINT rule 3; subject-first: the moment before prayer; 12 words): "Before prayer, the heart asks one question: who am I
//   standing for?" (the book's "deeper question of sincerity"; hookscore logged only). Last line (sendable, said and shown large):
//   "Intention isn't only a moment at the start. It's a thread you take hold of again." (p.23 almost word for word).
//
// WORLD (one road, x): his start 0 · the hook stop 260 · the word-tower 480 · the mat 450 · the mosque 760 (minaret 896) · the light
//   of the qibla above it at (910, GROUND-600), where the thread ends · the onlookers 200 / 90 / -20 (line 3) · the watcher 170 (line 6) ·
//   the crowd that creeps in from -1500 (line 8) · houses and trees far out, seen on the pull-back.
// THROUGH-LINE: the golden thread of intention, from his heart to the light. It is drawn on "it's there", glows on "Allah", carries
//   mercy down on "mercy", goes slack and slips off his heart while his mind wanders, flies back on "returns", is tugged toward the crowd
//   and swung back on "turn it back", glows through the verse, and on the last line he reaches up and takes hold of it again.
// CAMERA: frame-0 framing (him walking right, the mosque ahead at the right edge) → PUSH-IN on "Niyyah" → eases out to him, the mat,
//   the mosque and the light (the thread) → onto the onlookers → back to the thread → a slow drift at night while the mind wanders →
//   BIG PULL-BACK (zoom 0.32) on "when people creep into your heart": the whole road, the crowd creeping in → PUSH-IN #2 on the verse →
//   eases out for the last line → follows him back along the road, he turns, the last frames are the frame-0 framing (loop).
// MOODS: dawn (hook, the simple niyyah) → gold (it's there) → dusk (people, the self) → gold (Allah deserves worship) → night (the mind
//   wanders) → dawn (it returns; the pull-back) → gold (the verse) → dawn (last line, end).
//
// STORYBOARD (line → picture → what it says)
//  0  "Before prayer, the heart asks one question: who am I standing for?" → frame 0: he is already walking right toward the mosque, no
//        text; on "heart" a small heart lights in his chest; on "question" a bubble with an orange question mark pops over his head; on
//        "who" three teal onlookers rise behind him and he turns to look at them; on "for" he turns to the mosque and looks up, the light
//        over it glows                                             → the one question: for people, or for Allah?
//  1  "Niyyah isn't a hard sentence to build." → PUSH-IN; "Niyyah" drops in large; on "hard" a tall tower of grey blocks stacks up
//        beside him (a sentence being built), he puts a hand to his chin; on "build" an orange cross strikes it and it crumbles
//                                                                   → no tower of words to construct
//  2  "Know which prayer you're offering, mean to obey your Lord, and it's there." → gold; he walks to the mat; a clock bubble on
//        "which prayer"; hand on chest on "obey"; on "there" the golden thread draws itself from his heart up to the light
//                                                                   → knowing + meaning obedience = the intention is present
//  3  "Not to look righteous to people." → dusk; the onlookers rise on his left, he turns to them chin up; on "people" a cross strikes
//        them and they sink                                         → not for their eyes
//  4  "Not to admire yourself." → a crown pops onto his head as he flexes; on "yourself" a cross strikes it and it falls
//                                                                   → not for self-admiration
//  5  "Because Allah deserves worship, and you need His mercy." → gold; the light and the mosque glow, he looks up; on "need" his
//        hands open (du'a); on "mercy" a bright drop of light runs down the thread into his heart   → for Allah, out of need
//  6  "Then, mid-prayer, the mind wanders. A memory. A worry. Someone watching." → night; takbir, then hands folded on the mat; on
//        "wanders" the thread goes slack and its end slips off his heart and drifts; one bubble per thought: a picture (memory), a small
//        rain cloud (worry), an eye beside a teal figure at his side (someone watching); his head turns to each, he shrinks a little
//  7  "The present heart doesn't stay lost. It notices, and it returns." → on "heart" the heart in his chest pulses; on "notices" the
//        bubbles pop away; on "returns" the loose end flies back to his heart and the thread pulls taut and glows; dawn
//  8  "In your next prayer, when people creep into your heart, turn it back, gently." → BIG PULL-BACK: the whole road; a line of teal
//        people creeps in from the left; the thread is tugged toward them; on "turn it back" it swings back to the light; on "gently"
//        the people fade and the light warms                         → return the heart to its direction, gently
//  9  "Iyyaka na'budu wa-iyyaka nasta'in." (Arabic, 1:5) → PUSH-IN #2; gold; the verse drops in word by word in two rows; music off
// 10  "You alone we worship, and You alone we ask for help." → the verse stays and glows; the thread glows; the English meaning types in
// 11  LAST LINE "Intention isn't only a moment at the start. It's a thread you take hold of again." → dawn; the line types in large;
//        he ends the prayer and stands; on "thread" the thread flares; on "take hold" he reaches up and takes hold of it
// 12  "One phrase from your prayer, every day." + book line → he lets go and walks back along the road, turns, and walks right again;
//        the thread fades; the last frames are the frame-0 picture (walking right toward the mosque, no text) for a seamless loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const VERSE = ((EX as any)['1:5-full'] as string).split(' ');   // quran/verse.py 1:5 words 0–3
const ROW1 = VERSE.slice(0, 2), ROW2 = VERSE.slice(2, 4);

const AR = [
  'قبل الصلاة، يسألُ القلبُ سؤالًا واحدًا: لمن أقف؟', 'النيّةُ ليست جملةً صعبةً تُبنى.',
  'اعرف أيَّ صلاةٍ تصلّي، وانوِ طاعةَ ربك، فالنيّةُ حاضرة.', 'لا لتبدوَ صالحًا في أعين الناس.', 'ولا لتُعجَبَ بنفسك.',
  'بل لأن الله يستحقُّ العبادة، وأنت محتاجٌ إلى رحمته.', 'ثم في أثناء الصلاة يشرد الذهن. ذكرى. همّ. أحدٌ يراك.',
  'القلبُ الحاضر لا يبقى تائهًا. ينتبه، ثم يعود.', 'في صلاتك القادمة، إذا تسلّل الناسُ إلى قلبك، فرُدَّه برفق.', '', '', '',
  'كلَّ يوم، عبارةٌ من صلاتك.',
];
const KEY_EN = [['heart', 'who', 'standing'], ['niyyah', 'hard'], ['know', 'obey', 'there'], ['righteous', 'people'], ['admire'],
  ['deserves', 'mercy'], ['wanders', 'memory', 'worry', 'watching'], ['notices', 'returns'], ['people', 'turn', 'gently'], [], ['alone'], [], ['every', 'day']];
const KEY_AR = [['القلبُ', 'لمن أقف'], ['النيّةُ', 'صعبةً'], ['اعرف', 'طاعةَ ربك', 'حاضرة'], ['صالحًا', 'الناس'], ['تُعجَبَ'],
  ['يستحقُّ', 'رحمته'], ['يشرد', 'ذكرى', 'همّ', 'يراك'], ['ينتبه', 'يعود'], ['الناسُ', 'فرُدَّه', 'برفق'], [], [], [], ['كلَّ يوم']];

const HS = 1.35;
const X = {start: 0, stop: 260, tower: 500, mat: 450, mosque: 760, watcher: 170};
const LIGHT = [X.mosque + 150, GROUND - 600] as const;
const ONLOOK = [60, -60, -180];
const HOUSES = [-1300, 1500], TREES = [-800, -1700, 1250, 1750];

// poses
const STAND: Pose = P.stand;
const LOOK: Pose = {...P.lookup, head: -24};
const CHEST: Pose = {...P.proud, head: -10};
const PROUD: Pose = {...P.proud, head: -26, lean: -10};
const FOLD: Pose = P.folded;
// takbir with the left forearm written as 188° (= -172°), so the hands travel up in front and come down to the chest in front
const TAKB: Pose = {...P.takbir, aL: [-118, 188]};
const T = {
  heart0: wt(0, 'heart'), question0: wt(0, 'question'), who0: wt(0, 'who'), for0: wt(0, 'for'),
  niy1: wt(1, 'niyyah'), hard1: wt(1, 'hard'), build1: wt(1, 'build'),
  which2: wt(2, 'which'), offering2: wt(2, 'offering'), obey2: wt(2, 'obey'), there2: wt(2, 'there'),
  look3: wt(3, 'look'), people3: wt(3, 'people'),
  admire4: wt(4, 'admire'), yourself4: wt(4, 'yourself'),
  allah5: wt(5, 'allah'), need5: wt(5, 'need'), mercy5: wt(5, 'mercy'),
  then6: wt(6, 'then'), mid6: wt(6, 'mid'), wanders6: wt(6, 'wanders'), memory6: wt(6, 'memory'), worry6: wt(6, 'worry'), watching6: wt(6, 'someone'),
  heart7: wt(7, 'heart'), notices7: wt(7, 'notices'), returns7: wt(7, 'returns'),
  people8: wt(8, 'people'), creep8: wt(8, 'creep'), turn8: wt(8, 'turn'), gently8: wt(8, 'gently'),
  alone10: wt(10, 'alone'), help10: wt(10, 'help'),
  thread11: wt(11, 'thread'), take11: wt(11, 'take'), again11: wt(11, 'again'),
};
const E9 = L[9].words.map((w) => w[1]);
const HOOKW = 2.4;                                        // hook walk: 0 → 260 with an ease-out; speed at frame 0 = the final walk's speed
const FINALV = (2 * (X.stop - X.start)) / HOOKW;
const WALK2 = [ST[2] + 0.1, T.offering2 + 0.3] as const;   // to the mat
const WALK12 = [ST[12] + 0.05, TOTAL - 2.0] as const;      // back along the road
const EDGE = -388;                                        // two full strides from 0, so the legs loop too
const TURN12 = TOTAL - (X.start - EDGE) / FINALV;          // final walk: edge → start, constant speed, ends at x = 0 (loop)

// a walk with planted feet between two times (eased), any base pose
const seg = (t: number, t0: number, t1: number, x0: number, x1: number, base: Pose) => {
  const p = inOut((t - t0) / (t1 - t0)); const x = mix(x0, x1, p); const moving = t > t0 && t < t1;
  const amt = moving ? Math.min(1, Math.sin(Math.PI * clamp((t - t0) / (t1 - t0))) * 1.6) : 0;
  return {x, pose: moving ? walkByDistance(base, Math.abs(x - x0), HS, amt) : base};
};
// prayer pose changes: eased, no overshoot (QA.md §1)
const ease = (a: Pose, b: Pose, t: number, t0: number, d = 0.5) => lerpPose(a, b, k(t, t0, d, inOut));

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const WANDER = [T.memory6, T.worry6, T.watching6];
const heroRaw = (t: number): Hero => {
  let x = X.mat, pose: Pose = STAND, flip = false, s = HS;
  if (t < ST[2]) {   // 0–1: walking from frame 0; looks back at the onlookers; up at the light; the tower
    x = X.stop;
    if (t < HOOKW) {const u = clamp(t / HOOKW); x = X.start + (X.stop - X.start) * (1 - (1 - u) * (1 - u)); pose = walkByDistance(STAND, x - X.start, HS, clamp((HOOKW - t) / 0.6));}
    if (t > T.who0 - 0.15) {pose = settle(STAND, {...STAND, head: -6}, t, T.who0 - 0.15, 0.4); flip = true;}
    if (t > T.for0 - 0.15) {pose = settle({...STAND, head: -6}, LOOK, t, T.for0 - 0.15, 0.5); flip = false;}
    if (t > ST[1] - 0.1) pose = settle(LOOK, {...STAND, head: 6}, t, ST[1] - 0.1, 0.45);
    if (t > T.hard1 - 0.1) pose = settle({...STAND, head: 6}, {...P.think, head: -14}, t, T.hard1 - 0.1, 0.5);
    if (t > T.build1 + 0.1) pose = settle({...P.think, head: -14}, STAND, t, T.build1 + 0.1, 0.45);
  } else if (t < ST[3] - 0.1) {   // 2: walks to the mat; hand on chest; looks up as the thread is drawn
    const w = seg(t, WALK2[0], WALK2[1], X.stop, X.mat, STAND); x = w.x; pose = w.pose;
    if (t > T.obey2 - 0.15) pose = settle(STAND, CHEST, t, T.obey2 - 0.15, 0.5);
    if (t > T.there2 - 0.1) pose = settle(CHEST, LOOK, t, T.there2 - 0.1, 0.5);
  } else if (t < ST[5] - 0.1) {   // 3–4: turns to the onlookers chin up; turns back; flexes under the crown
    pose = settle(LOOK, PROUD, t, ST[3] - 0.1, 0.5); flip = t < T.people3 + 0.15;
    if (t > T.people3 + 0.15) pose = settle(PROUD, STAND, t, T.people3 + 0.15, 0.45);
    if (t > T.admire4 - 0.2) pose = settle(STAND, P.flex, t, T.admire4 - 0.2, 0.5);
    if (t > T.yourself4 + 0.1) pose = settle(P.flex, STAND, t, T.yourself4 + 0.1, 0.45);
  } else if (t < ST[6] - 0.1) {   // 5: looks up; hands open
    pose = settle(STAND, LOOK, t, T.allah5 - 0.2, 0.5);
    if (t > T.need5 - 0.2) pose = settle(LOOK, P.dua, t, T.need5 - 0.2, 0.5);
  } else if (t < ST[11] - 0.1) {   // 6–10: the prayer: takbir, hands folded; the head wanders and returns
    pose = ease(P.dua, STAND, t, ST[6] - 0.45, 0.3);
    if (t > ST[6] - 0.12) pose = ease(STAND, TAKB, t, ST[6] - 0.12, 0.4);
    if (t > T.mid6 - 0.1) pose = ease(TAKB, FOLD, t, T.mid6 - 0.1, 0.55);
    const heads = [-16, 26, -4]; const leans = [-3, 4, -5];
    let hd = FOLD.head, ln = FOLD.lean;
    WANDER.forEach((tw, n) => {const p = k(t, tw - 0.15, 0.4, inOut); hd = mix(hd, heads[n], p); ln = mix(ln, leans[n], p);});
    const back = k(t, T.notices7 - 0.1, 0.5, inOut);
    if (t > T.wanders6 - 0.2) pose = {...pose, head: mix(mix(pose.head, 18, k(t, T.wanders6 - 0.2, 0.4, inOut)) + (hd - FOLD.head), FOLD.head, back), lean: mix(ln, FOLD.lean, back)};
    s = HS * mix(1, 0.9, k(t, T.wanders6, 0.8, inOut) * (1 - back));
  } else if (t < WALK12[0]) {   // 11: ends the prayer and stands; looks up at the thread; reaches up and takes hold of it
    pose = ease(FOLD, STAND, t, ST[11] - 0.1, 0.5);
    if (t > T.thread11 - 0.3) pose = settle(STAND, LOOK, t, T.thread11 - 0.3, 0.5);
    if (t > T.take11 - 0.25) pose = settle(LOOK, P.reach, t, T.take11 - 0.25, 0.5);
  } else if (t < TURN12 - 0.12) {   // 12: back along the road
    const w = seg(t, WALK12[0], WALK12[1], X.mat, EDGE, STAND); x = w.x; pose = t < WALK12[0] + 0.3 ? settle(P.reach, w.pose, t, WALK12[0], 0.3) : w.pose; flip = true;
  } else if (t < TURN12) {   // turns round
    x = EDGE; pose = STAND;
  } else {   // walks right at constant speed; at TOTAL he is where frame 0 starts
    const d = (t - TURN12) * FINALV; x = EDGE + d; pose = walkByDistance(STAND, d, HS, clamp((t - TURN12) / 0.25));
  }
  pose = {...pose, lean: pose.lean + 0.9 * Math.sin(t * 1.7)};   // breathing
  return {x, y: GROUND, pose, s, flip};
};
const hero = (t: number): Hero => {
  const h = heroRaw(t), lag = heroRaw(t - 0.08);
  return {...h, pose: {...h.pose, head: mix(h.pose.head, lag.pose.head, 0.5)}};   // the head follows a beat late
};
const handAt = (h: Hero, side: 'L' | 'R') => {
  const j = figureJoints(h.pose); const p = side === 'R' ? j.AR.hand : j.AL.hand;
  return [h.x + (h.flip ? -1 : 1) * p[0] * h.s, h.y + (j.hipY + p[1]) * h.s];
};

// ---------------- camera ----------------
const zl = (a: number, b: number, p: number) => Math.exp(mix(Math.log(a), Math.log(b), p));
type C3 = {x: number; y: number; z: number};
const go = (a: C3, b: C3, p: number): Cam => ({x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), z: zl(a.z, b.z, p)});
const at = (x: number, gy: number, z: number, sy = 1440): C3 => ({x, y: gy - (sy - 960) / z, z});
const hookF = (x: number): C3 => at(x + 300, GROUND, 0.78, 1440);   // the frame-0 framing, relative to him
const HOOKV = hookF(X.start), HOOK2 = at(240, GROUND, 0.8, 1440), PHV = at(X.stop + 120, GROUND, 0.95, 1470);
const THREADV = at(560, GROUND, 0.72, 1440), PEOPLEV = at(330, GROUND, 0.8, 1440), CROWNV = at(450, GROUND, 0.88, 1450);
const NIGHTV = at(470, GROUND, 0.82, 1440), WIDE = at(-150, GROUND, 0.32, 1240), CLOSE = at(500, GROUND, 0.95, 1470), LASTV = at(480, GROUND, 0.8, 1450);
const pairL = (x: number): C3 => at(x + 120, GROUND, 0.82, 1445);
const camAtT = (t: number): Cam => {
  if (t < ST[1] - 0.3) return go(HOOKV, HOOK2, k(t, 0, ST[1] - 0.3, inOut));
  if (t < ST[2]) return go(HOOK2, PHV, k(t, ST[1] - 0.3, 1.2, inOut));                                   // PUSH-IN on "Niyyah"
  if (t < ST[3] - 0.2) return go(PHV, THREADV, k(t, ST[2], 1.6, inOut));                                // the mat, the mosque, the light
  if (t < T.admire4 - 0.3) return go(THREADV, PEOPLEV, k(t, ST[3] - 0.2, 0.8, inOut));                   // the onlookers
  if (t < ST[5] - 0.1) return go(PEOPLEV, CROWNV, k(t, T.admire4 - 0.3, 0.7, inOut));
  if (t < ST[6] - 0.1) return go(CROWNV, THREADV, k(t, ST[5] - 0.1, 1.0, inOut));                         // back to the thread
  if (t < ST[8] - 0.1) {const c = go(THREADV, NIGHTV, k(t, ST[6] - 0.1, 1.2, inOut));                    // a slow uneasy drift while he wanders
    const d = win(t, T.wanders6, T.returns7 + 0.3, 0.6, 0.6); return {...c, x: c.x + 26 * d * Math.sin(t * 1.3), y: c.y + 10 * d * Math.sin(t * 0.9)};}
  if (t < ST[9] - 0.2) return go(NIGHTV, WIDE, k(t, ST[8] - 0.1, 1.9, inOut));                            // BIG PULL-BACK
  if (t < ST[11] - 0.1) return go(WIDE, CLOSE, k(t, ST[9] - 0.2, 1.3, inOut));                            // PUSH-IN #2: the verse
  if (t < WALK12[0]) return go(CLOSE, LASTV, k(t, ST[11] - 0.1, 1.0, inOut));
  if (t < TURN12 - 0.2) return go(LASTV, pairL(heroRaw(t).x), k(t, WALK12[0], 0.9, inOut));              // follows him back
  return go(pairL(EDGE), hookF(heroRaw(t).x), k(t, TURN12 - 0.2, 1.0, inOut));                          // into the frame-0 framing
};

// the last line, large (screen space): types in with the voice and stays to the end
const LastLine: React.FC<{t: number; o: number; ink: string; inkAr: string}> = ({t, o, ink, inkAr}) => {
  if (o <= 0.001) return null;
  const ws = L[11].words; const arIn = k(t, T.thread11 + 0.1, 0.4);
  const brk = ws.findIndex(([w], n) => n > 0 && /^it/i.test(w) && /’s|'s/.test(w));
  const span = (w: string, s: number, n: number) => {const p = k(t, s - 0.08, 0.2); const key = /moment|thread|again/i.test(w);
    return <span key={n} style={{display: 'inline-block', marginRight: '0.24em', opacity: p, transform: `translateY(${(1 - p) * 18}px)`, color: key ? C.acc : ink}}>{w}</span>;};
  return (
    <div data-qa="text:last" style={{position: 'absolute', left: 60, right: 60, top: 540, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: o}}>
      <div style={{fontFamily: FT.enB, fontSize: 60, lineHeight: 1.14, textAlign: 'center', color: ink, letterSpacing: -1}}>
        <div>{ws.slice(0, brk).map(([w, s], n) => span(w, s, n))}</div>
        <div style={{marginTop: 10}}>{ws.slice(brk).map(([w, s], n) => span(w, s, n + 100))}</div>
      </div>
      <div dir="rtl" lang="ar" style={{fontFamily: FT.arB, fontSize: 46, lineHeight: 1.55, color: inkAr, opacity: arIn, textAlign: 'center'}}>
        النيّةُ ليست لحظةً في البداية فحسب. إنها <span style={{color: C.acc}}>خيطٌ</span> تمسكه من <span style={{color: C.acc}}>جديد</span>.
      </div>
    </div>
  );
};

export const B21: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second: no text, the frame-0 picture
  const textO = 1 - loopIn;
  const m = moodAt(t, [[0, 'dawn'], [ST[2] - 0.1, 'gold'], [ST[3] - 0.1, 'dusk'], [ST[5] - 0.1, 'gold'], [ST[6] - 0.1, 'night'],
    [T.returns7 - 0.1, 'dawn'], [ST[9] - 0.2, 'gold'], [ST[11] - 0.1, 'dawn']]);
  const night = win(t, ST[6] - 0.3, T.returns7 + 0.1, 0.6, 0.6);
  const cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y) + Math.abs(H0.pose.lean - Hp.pose.lean) * 0.6 + Math.abs(H0.pose.head - Hp.pose.head) * 0.15;
  const ink = m.ink;
  const wideO = win(t, ST[8], ST[9] + 0.6, 0.6, 0.6);
  const sunPos = [cam.x + 330 / cam.z, cam.y + 140 / cam.z];
  const endFade = 1 - k(t, ST[12] + 0.3, 1.6, inOut);   // the world goes quiet for the loop
  const ch = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const hd = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const rH = handAt(H0, 'R');

  // 0 the heart in his chest, the question
  const chestH = k(t, T.heart0 - 0.1, 0.4, outBack) * endFade;
  const pulse7 = win(t, T.heart7 - 0.1, T.heart7 + 0.6, 0.15, 0.4);
  const qB = outBack(k(t, T.question0 - 0.15, 0.4, (q) => clamp(q))) * (1 - k(t, ST[1] + 0.3, 0.35));
  // the onlookers: rise on "who" (behind him), again on line 3 (struck on "people")
  const look0 = outBack(k(t, T.who0 - 0.15, 0.4, (q) => clamp(q))) * (1 - k(t, T.for0 + 0.2, 0.4, inOut));
  const look3 = outBack(k(t, ST[3] - 0.2, 0.45, (q) => clamp(q))) * (1 - k(t, T.people3 + 0.5, 0.45, inOut));
  const lookS = Math.max(look0, look3);
  const strike3 = k(t, T.people3 - 0.05, 0.35, (q) => clamp(q)) * (t < ST[4] ? 1 : 0);
  // 1 the tower of words: stacks on "hard", struck and crumbles on "build"
  const towerN = 5 * k(t, T.hard1 - 0.2, 0.7, (q) => clamp(q));
  const towerX = k(t, T.build1 - 0.05, 0.35, (q) => clamp(q));
  const crumble = k(t, T.build1 + 0.25, 0.7, inOut);
  const towerO = 1 - k(t, ST[2] + 0.4, 0.3);
  // 2 the clock bubble
  const clockB = outBack(k(t, T.which2 - 0.15, 0.4, (q) => clamp(q))) * (1 - k(t, T.obey2, 0.35));
  // 4 the crown
  const crownIn = outBack(k(t, T.admire4 - 0.2, 0.4, (q) => clamp(q)));
  const crownX = k(t, T.yourself4 - 0.05, 0.3, (q) => clamp(q));
  const crownFall = k(t, T.yourself4 + 0.3, 0.6, (q) => clamp(q) * clamp(q));
  const crownO = 1 - k(t, ST[5] - 0.1, 0.3);
  // 6 the wandering thoughts; 7 they pop away on "notices"
  const thought = (n: number) => outBack(k(t, WANDER[n] - 0.15, 0.4, (q) => clamp(q))) * (1 - k(t, T.notices7 + n * 0.08, 0.3, inOut));
  const watcherO = outBack(k(t, T.watching6 - 0.2, 0.45, (q) => clamp(q))) * (1 - k(t, T.notices7 + 0.2, 0.4, inOut));
  // 8 the crowd creeping in, during the pull-back
  const creep = k(t, T.people8 - 0.3, T.turn8 - T.people8 + 0.3, inOut);
  const crowdO = win(t, T.people8 - 0.4, T.gently8 + 0.5, 0.4, 0.6);

  // ---------------- the thread ----------------
  const drawn = k(t, T.there2 - 0.1, 0.7, inOut);
  const slack = k(t, T.wanders6 - 0.1, 0.8, inOut) * (1 - k(t, T.returns7 - 0.1, 0.45, inOut));
  const slip = k(t, T.wanders6 + 0.3, 1.2, inOut) * (1 - k(t, T.returns7 - 0.1, 0.45, inOut));   // its lower end drifts off his heart
  const tug = k(t, T.creep8 - 0.2, 0.8, inOut) * (1 - k(t, T.turn8 - 0.1, 0.7, inOut));         // tugged toward the crowd
  const hold = k(t, T.take11 - 0.15, 0.5, inOut);                                                  // his hand takes hold
  let x0 = ch[0], y0 = ch[1];
  x0 = mix(x0, ch[0] - 160 + 30 * Math.sin(t * 1.1), slip); y0 = mix(y0, ch[1] - 260 + 20 * Math.sin(t * 1.4), slip);
  x0 = mix(x0, rH[0], hold); y0 = mix(y0, rH[1], hold);
  const tx = mix(LIGHT[0], hx - 900, tug), ty = mix(LIGHT[1], GROUND - 420, tug);
  const tGlow = 0.25 + 0.75 * win(t, T.allah5 - 0.1, T.mercy5 + 0.6, 0.3, 0.6) + 0.7 * win(t, T.returns7, T.returns7 + 0.9, 0.1, 0.6)
    + 0.6 * win(t, ST[9] - 0.2, ST[11], 0.4, 0.4) + 0.9 * win(t, T.thread11 - 0.1, ST[12] + 0.3, 0.2, 0.5);
  const threadO = endFade * (1 - k(t, ST[12] - 0.1, 0.5)) * (1 - 0.6 * k(t, T.wanders6 + 0.4, 0.6, inOut) * (1 - k(t, T.returns7 - 0.1, 0.3)));
  const lightG = drawn * (0.5 + 0.5 * win(t, T.allah5 - 0.1, T.mercy5 + 0.6, 0.3, 0.6) + 0.4 * win(t, ST[9] - 0.2, ST[11], 0.4, 0.4)) * endFade;
  // a drop of mercy runs down the thread on "mercy"
  const drop = k(t, T.mercy5 - 0.25, 0.7, inOut); const dropO = t > T.mercy5 - 0.25 && t < T.mercy5 + 0.6 ? 1 - k(t, T.mercy5 + 0.4, 0.2) : 0;

  // ---------------- the phrase (screen space) ----------------
  const outN = k(t, ST[2] + 0.4, 0.45);
  const verseO = t > ST[9] - 0.3 && t < ST[11] + 0.3 ? 1 : 0;
  const climb = k(t, ST[10], 1.0, inOut), outV = k(t, ST[11] - 0.4, 0.4);

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(1 - night) ** 3 * (1 - wideO * 0.5)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          {/* the wide world (seen on the pull-back) */}
          {HOUSES.map((x, n) => <House key={n} x={x} s={0.8} ink={C.ink} />)}
          {TREES.map((x, n) => <Tree key={n} x={x} p={k(t, ST[8] + 0.4 + n * 0.15, 1.0, inOut) * (1 - k(t, ST[11], 0.6))} s={0.9 + 0.1 * (n % 2)} t={t + n} />)}
          <Mosque x={X.mosque} s={0.7} glow={0.25 * k(t, T.for0, 0.5) * (1 - k(t, ST[1], 0.5)) + 0.7 * win(t, T.allah5 - 0.1, ST[6], 0.3, 0.5) + 0.5 * win(t, ST[9] - 0.2, ST[11], 0.4, 0.5)} ink={C.ink} />
          <Mat x={X.mat} w={260} />
          {/* the light above the qibla, where the thread ends */}
          {lightG > 0.01 && <g opacity={clamp(lightG)}>
            <circle cx={LIGHT[0]} cy={LIGHT[1]} r={120} fill={C.sun} opacity={0.35} />
            <circle cx={LIGHT[0]} cy={LIGHT[1]} r={46} fill={C.sun} opacity={0.6} />
            <circle cx={LIGHT[0]} cy={LIGHT[1]} r={30} fill="none" stroke={C.acc} strokeWidth={6} opacity={0.85} />
            <circle cx={LIGHT[0]} cy={LIGHT[1]} r={18} fill={C.white} />
          </g>}
          {/* 1 the tower of words, struck */}
          {towerN > 0.01 && towerO > 0.01 && <g opacity={towerO}>
            <Blocks x={X.tower} n={towerN} crumble={crumble} s={0.75} />
            <Cross x={X.tower} y={GROUND - 200} r={95} p={towerX} o={1 - crumble} />
          </g>}
          {/* 0 / 3 the onlookers */}
          {lookS > 0.01 && <g opacity={clamp(lookS * 2)}>
            {ONLOOK.map((ox, n) => <Figure key={n} x={ox} pose={{...P.stand, head: n === 1 ? -6 : 4}} s={1.15 * lookS * (n === 1 ? 1 : 0.92)} c={C.teal} />)}
            <Cross x={ONLOOK[1]} y={GROUND - 260} r={120} p={strike3} />
          </g>}
          {/* 6 someone watching */}
          {watcherO > 0.01 && <g opacity={clamp(watcherO * 2)}><Figure x={X.watcher} pose={{...P.stand, head: -4}} s={1.15 * watcherO} c={C.teal} /></g>}
          {/* 8 the crowd creeping in */}
          {crowdO > 0.01 && <g opacity={crowdO}>
            {[0, 1, 2, 3, 4].map((n) => {const cx = mix(-1700, -700, creep) - n * 170; const back = k(t, T.turn8 + n * 0.08, 0.6, inOut);
              return <Figure key={n} x={cx - 120 * back} pose={walkByDistance({...P.stand, head: 6}, cx, 1.1, creep < 1 && back < 0.5 ? 1 : 0)} s={1.1} c={C.teal} o={1 - 0.6 * back} />;})}
          </g>}
          {/* the thread of intention */}
          <Thread x0={x0} y0={y0} x1={tx} y1={ty} p={drawn} sag={0.55 * slack + 0.25 * tug} glow={clamp(tGlow)} o={threadO} t={t} />
          {dropO > 0.01 && <g opacity={dropO}>
            <circle cx={mix(LIGHT[0], x0, drop)} cy={mix(LIGHT[1], y0, drop)} r={34} fill={C.sun} opacity={0.6} />
            <circle cx={mix(LIGHT[0], x0, drop)} cy={mix(LIGHT[1], y0, drop)} r={13} fill={C.white} />
          </g>}
          {/* motion trail */}
          {speed > 7 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={ink} flip={H0.flip} />
          {chestH > 0.01 && <Heart x={ch[0]} y={ch[1]} r={14 * chestH * (1 + 0.4 * pulse7) * (1 - 0.3 * slip)} glow={0.3 + 0.5 * clamp(tGlow - 0.25) + 0.8 * pulse7} />}
          {/* 4 the crown */}
          {crownIn > 0.01 && crownO > 0.01 && <g opacity={crownO}>
            <Crown x={hd[0] + 30 * crownFall} y={hd[1] - 46 + 520 * crownFall} s={0.55 * crownIn} rot={70 * crownFall} />
            <Cross x={hd[0]} y={hd[1] - 80} r={70} p={crownX} o={1 - crownFall} />
          </g>}
          {/* bubbles: the question, which prayer, the wandering thoughts */}
          {qB > 0.01 && <g transform={`translate(${hd[0] + 40} ${hd[1] - 170}) scale(${qB}) translate(${-hd[0] - 40} ${-hd[1] + 170})`}>
            <Bubble x={hd[0] + 40} y={hd[1] - 170} r={58} from={[hd[0] + 10, hd[1] - 50]}><Glyph kind="question" s={1.1} /></Bubble></g>}
          {clockB > 0.01 && <g transform={`translate(${hd[0] + 60} ${hd[1] - 160}) scale(${clockB}) translate(${-hd[0] - 60} ${-hd[1] + 160})`}>
            <Bubble x={hd[0] + 60} y={hd[1] - 160} r={72}><Glyph kind="clock" s={1.25} /></Bubble></g>}
          {[0, 1, 2].map((n) => {const p = thought(n); if (p < 0.01) return null;
            const bx = [hd[0] - 40, hd[0] + 200, X.watcher - 10][n], by = [hd[1] - 250, hd[1] - 150, GROUND - 640][n];
            return <g key={n} transform={`translate(${bx} ${by}) scale(${p}) translate(${-bx} ${-by})`}>
              {n === 1 ? <Cloud x={bx} y={by} s={0.42} t={t} /> : <Bubble x={bx} y={by} r={56}><Glyph kind={n === 0 ? 'photo' : 'eye'} s={0.95} /></Bubble>}
            </g>;})}
        </g>
      </svg>

      <PhraseWords words={['Niyyah']} enter={[T.niy1 - 0.08]} t={t} y={700} size={120} font={FT.enB} glow={0.3} out={outN} o={t > ST[1] - 0.3 && t < ST[2] + 1.5 ? 1 : 0} />
      <PhraseWords words={ROW1} enter={[E9[0], E9[1]].map((e) => e - 0.08)} t={t} y={650 - 30 * climb} size={100} font={FT.quran} glow={0.3 + 0.6 * climb} out={outV} o={verseO} swell={[0.06 * win(t, T.alone10, T.alone10 + 0.8, 0.2, 0.4), 0]} />
      <PhraseWords words={ROW2} enter={[E9[2], E9[3]].map((e) => e - 0.08)} t={t} y={805 - 30 * climb} size={100} font={FT.quran} glow={0.3 + 0.6 * climb} out={outV} o={verseO} />

      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={textO} size={50} top={300} ink={m.cap} inkAr={m.capAr} hide={(i) => i === 9 || i === 11} />
      <LastLine t={t} o={(t > ST[11] - 0.2 ? 1 : 0) * textO * (1 - k(t, TOTAL - 1.4, 0.6))} ink={m.cap} inkAr={m.capAr} />
      {t > ST[12] - 0.2 && <div data-qa="text:book" style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: k(t, ST[12] - 0.2, 0.4) * textO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
