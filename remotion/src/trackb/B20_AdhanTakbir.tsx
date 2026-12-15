import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b20.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, loadFonts, figureJoints,
  Figure, P, Pose, lerpPose, chestAt, headAt, Captions, Heart, Mat, Mosque, Phone, Briefcase, Desk, Sack, Armchair, Cloud, Rain, Door,
  Bubble, Glyph, Cross, House, Tree, PraiseWaves, moodAt, Sky, Ground, Cam, camTransform, settle, walkByDistance, PhraseWords,
} from './kit';

// =====================================================================================
// Track B · 20 · اللهُ أَكْبَرُ in the adhan (Allahu Akbar, the call), kit v2, growth-sprint build (sprint-v2)
// From "My Prayer" by Yasser Fares, Ch.1 "The Adhan - A Call That Puts the World Back in Its Place", printed p.15–17:
//   "The adhan does not begin by rebuking you for being busy … It begins with a truth that … loosens the grip of whatever is in your
//   hands and turns you towards your Lord: Allahu Akbar, Allahu Akbar." "Allah is greater than the work that has absorbed me, the money
//   I fear losing, the comfort I resist leaving … my fear." "The words are repeated four times at the beginning of the adhan, as though
//   they were knocking upon the door of the heart again and again … It hears and wakes, hears and remembers, hears and reorders its
//   priorities, then hears and prepares to answer." "Allahu Akbar is not an invitation to despise the world. Work is a trust. Family is
//   a trust … no created thing should become greater within the heart than the Creator." "Everything recovers its proper size."
// Phrase Arabic: trackb/phrases.json "takbir" only. Not Qur'an: no verse window. Not used: "Greater than what?" (B01 covered it) and
//   p.17's takbir through the postures.
// Hook (GROWTH SPRINT rule 3; subject-first: what the book says the adhan does; 12 words): "The adhan never scolds you for being busy.
//   It starts with this." (hookscore logged only, not rewritten). Last line (sendable, said and shown large): "The adhan doesn't take
//   your world away. It puts it back in its place." (the chapter title, and p.16 "not an invitation to despise the world").
//
// WORLD (one road, x): the mosque -260 (minaret -124) · the mat -20 · his start 0 · the hook stop 260 · the scolding figure 560 ·
//   where he stops on line 3: 1300, with the looming things dropped round him (comfort armchair 540, work desk 1000, money sack 1670)
//   and the storm cloud over him · the door of the heart 2250 · where he stands by it 2050 · the desk and the family that are a trust
//   2550 / 2800 (line 6) · houses and trees far out, seen on the pull-back.
// THROUGH-LINE: what is in his hands (a phone and a briefcase): they pop into his hands on "busy", swell on "in your hands", drop on
//   "loosen your grip", and are set down in their place on the last line.
// CAMERA: frame-0 framing (mosque at the left edge, he walks away from it) → PUSH-IN toward the minaret on the phrase → follows him
//   along the road as the things loom → the door at night → onto the open door and the trust → BIG PULL-BACK (zoom 0.3) on "nothing
//   created grows bigger than the Creator": the whole road, the things shrink, he walks back toward the mosque → down to him on "the
//   call rises" → PUSH-IN #2 on the callback → eases out for the last line → follows him past the mosque, he turns, and the last frames
//   are the frame-0 framing (loop).
// MOODS: dawn (hook) → gold (the phrase) → dusk (the things loom) → night (the door, the knocks) → dawn (the trust) → gold (the
//   Creator, the call, the callback) → dawn (last line, end).
//
// STORYBOARD (line → picture → what it says)
//  0  "The adhan never scolds you for being busy. It starts with this." → frame 0: he is already walking right, away from the mosque, no
//        text; on "scolds" a teal figure pops up ahead pointing at him, an orange cross strikes it and it sinks; on "busy" a phone and a
//        briefcase pop into his hands, he bends over the phone, bubbles (clock, chat, bill) pop round his head; on "It starts" he turns
//        back toward the minaret and looks up; call-waves rise from it          → the call does not scold; it calls
//  1  "Allahu Akbar, Allahu Akbar." → PUSH-IN; the phrase drops in twice, word by word, one row per call; a wave rises with each word
//  2  "Allah is greater. Greater than whatever is in your hands." → he turns back; the phrase lifts away; he walks along the road; on
//        "hands" he holds the phone and the briefcase out in front of him and they swell and glow        → what is in your hands
//  3  "Your work, your money, your comfort, your fear." → dusk; he stops, the camera eases back; one huge thing drops from the sky round
//        him on each word and lands with a bounce (a desk behind him, a money sack ahead, an armchair further back), each taller than
//        him; on "fear" a storm cloud rolls in over him, rain, he cowers and shrinks
//  4  "Four times, the call knocks on the door of the heart." → night, stars; a door rises from the ground ahead; four empty rings appear
//        over it on "Four times"; on "knocks" a knock ripples out from the door; on "heart" a heart glows on the door and a small one in
//        his chest                                                               → the call knocks on the heart
//  5  "The heart wakes, remembers, reorders, then gets ready to answer." → one knock on each verb: a ring lights, the door opens a
//        quarter more, light spills out; wakes: he lifts his head and grows back; remembers: hand to chin; reorders: hand on chest, and
//        he walks past the sack to the opening door; the cloud thins away     → wakes, remembers, reorders, answers
//  6  "It never asks you to despise your work or your family." → dawn; beside the open door a desk pops up on "work" and a teal family
//        (a parent and a child) on "family", each with a small heart over it  → work and family are a trust, not despised
//  7  "Only that nothing created grows bigger in you than the Creator." → gold; BIG PULL-BACK: the whole road; he walks back toward the
//        mosque; on "bigger" the desk, sack, armchair and cloud swell; on "Creator" they all shrink to a small, proper size, the sun rises
//        and the mosque glows                                                    → everything back to its size
//  8  "So when the call rises today, loosen your grip, and turn to your Lord." → down to him near the mosque; call-waves rise from the
//        minaret; he looks up; on "loosen your grip" his hands open and the phone and briefcase drop to the ground with a bounce; on
//        "turn to your Lord" he steps onto the mat facing the mosque and raises his hands (takbir) on "Lord"
//  9  "Allahu Akbar." → PUSH-IN #2; takbir; the phrase drops in large, climbs and glows; the mosque glows   → the callback
// 10  LAST LINE "The adhan doesn't take your world away. It puts it back in its place." → dawn; the line types in large; he turns round,
//        hand on chest; on "take … away" the phone and briefcase float up; on "back in its place" they come down side by side, neat and
//        small, in their place beside the mat
// 11  "One phrase from your prayer, every day." + book line → he walks back past the mosque, turns, and walks right again; the things
//        fade; the last frames are the frame-0 picture (him walking right, empty-handed, no text) for a seamless loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const PH = 'اللهُ أَكْبَرُ'.split(' ');   // trackb/phrases.json: takbir, entered word by word

const AR = [
  'الأذانُ لا يوبِّخك لأنك مشغول. بل يبدأ بهذا.', '', 'اللهُ أكبر. أكبرُ من كلِّ ما في يديك.', 'عملُك، مالُك، راحتُك، خوفُك.',
  'أربعَ مرات، يطرقُ النداءُ بابَ القلب.', 'فيستيقظُ القلب، ويتذكّر، ويرتّب أولوياته، ثم يتهيّأ للإجابة.',
  'لا يطلبُ منك أن تحتقرَ عملَك أو أهلَك.', 'بل ألّا يصيرَ في قلبك مخلوقٌ أكبرَ من الخالق.',
  'فإذا ارتفع النداءُ اليوم، فأرخِ قبضتَك، وتوجَّه إلى ربك.', '', '', 'كلَّ يوم، عبارةٌ من صلاتك.',
];
const KEY_EN = [['scolds', 'busy'], [], ['greater', 'hands'], ['work', 'money', 'comfort', 'fear'], ['four', 'knocks', 'heart'],
  ['wakes', 'remembers', 'reorders', 'answer'], ['despise'], ['bigger', 'creator'], ['loosen', 'grip', 'lord'], [], [], ['every', 'day']];
const KEY_AR = [['يوبِّخك', 'مشغول'], [], ['أكبرُ', 'يديك'], ['عملُك', 'مالُك', 'راحتُك', 'خوفُك'], ['أربعَ مرات', 'بابَ القلب'],
  ['يستيقظُ', 'يتذكّر', 'يرتّب', 'للإجابة'], ['تحتقرَ'], ['أكبرَ', 'الخالق'], ['أرخِ قبضتَك', 'ربك'], [], [], ['كلَّ يوم']];

const HS = 1.35;
const X = {mosque: -260, mat: -20, start: 0, stop: 260, scold: 560, stop3: 1300, door: 2250, home: 2050, desk2: 2550, family: 2800, pray: 120};
const MINARET = [X.mosque + 194 * 0.7, GROUND - 590 * 0.7 + 6];
const HOUSES = [-1250, 3000], TREES = [-700, -1600, 2850, 3300];

// poses
const STAND: Pose = P.stand;
const LOOK: Pose = {...P.lookup, head: -24};
const CHEST: Pose = {...P.proud, head: -10};
const PHONE: Pose = {lean: 6, head: 22, aL: [-10, -4], aR: [38, 150], lL: [-5, -3], lR: [5, 3], seat: 0};      // bent over the phone
const HOLD: Pose = {lean: 2, head: -4, aL: [38, 84], aR: [46, 96], lL: [-5, -3], lR: [5, 3], seat: 0};          // holding things out
const OPEN: Pose = {lean: 4, head: 14, aL: [26, 48], aR: [34, 56], lL: [-5, -3], lR: [5, 3], seat: 0};          // hands opened, let go
const POINT: Pose = {lean: -4, head: 4, aL: [-10, -4], aR: [96, 92], lL: [-5, -3], lR: [5, 3], seat: 0};       // the scolding figure
const T = {
  scolds0: wt(0, 'scolds'), busy0: wt(0, 'busy'), starts0: wt(0, 'starts'),
  greater2: wt(2, 'greater'), than2: wt(2, 'than'), hands2: wt(2, 'hands'),
  work3: wt(3, 'work'), money3: wt(3, 'money'), comfort3: wt(3, 'comfort'), fear3: wt(3, 'fear'),
  four4: wt(4, 'four'), knocks4: wt(4, 'knocks'), heart4: wt(4, 'heart'),
  wakes5: wt(5, 'wakes'), rem5: wt(5, 'remembers'), reord5: wt(5, 'reorders'), then5: wt(5, 'then'), answer5: wt(5, 'answer'),
  work6: wt(6, 'work'), family6: wt(6, 'family'),
  bigger7: wt(7, 'bigger'), creator7: wt(7, 'creator'),
  rises8: wt(8, 'rises'), loosen8: wt(8, 'loosen'), turn8: wt(8, 'turn'), lord8: wt(8, 'lord'),
  take10: wt(10, 'take'), away10: wt(10, 'away'), back10: wt(10, 'back'), place10: wt(10, 'place'),
};
const E1 = L[1].words.map((w) => w[1]);
const E9 = L[9].words.map((w) => w[1]);
const KNOCKS = [T.wakes5, T.rem5, T.reord5, T.answer5];
const HOOKW = 2.4;                                        // hook walk: 0 → 260 with an ease-out; speed at frame 0 = the final walk's speed
const FINALV = (2 * (X.stop - X.start)) / HOOKW;
const WALK2 = [ST[2] + 0.3, ST[3] - 0.05] as const;      // along the road, then the things drop round him
const WALK5 = [T.reord5 + 0.2, T.answer5 + 0.35] as const; // to the open door, hand on chest
const WALK7 = [ST[7] + 0.1, ST[8] + 1.2] as const;         // back toward the mosque, under the pull-back
const WALK8 = [T.turn8 - 0.1, T.lord8 - 0.12] as const;     // onto the mat
const WALK11 = [ST[11] + 0.05, 47.35] as const;            // back past the mosque
const EDGE = -388;                                        // two full strides from 0, so the legs loop too
const TURN11 = TOTAL - (X.start - EDGE) / FINALV;          // final walk: edge → start, constant speed, ends at x = 0 (loop)
const DROPT = T.loosen8 + 0.25;

// a walk with planted feet between two times (eased), any base pose
const seg = (t: number, t0: number, t1: number, x0: number, x1: number, base: Pose) => {
  const p = inOut((t - t0) / (t1 - t0)); const x = mix(x0, x1, p); const moving = t > t0 && t < t1;
  const amt = moving ? Math.min(1, Math.sin(Math.PI * clamp((t - t0) / (t1 - t0))) * 1.6) : 0;
  return {x, pose: moving ? walkByDistance(base, Math.abs(x - x0), HS, amt) : base};
};

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number; flip: boolean};
const heroRaw = (t: number): Hero => {
  let x = X.stop, pose: Pose = STAND, flip = false, s = HS;
  if (t < WALK2[0]) {   // 0–2: walking from frame 0; the phone on "busy"; turns to the minaret; turns back; holds things out
    if (t < HOOKW) {const u = clamp(t / HOOKW); x = X.start + (X.stop - X.start) * (1 - (1 - u) * (1 - u)); pose = walkByDistance(STAND, x - X.start, HS, clamp((HOOKW - t) / 0.6));}
    if (t > T.busy0 - 0.15) pose = settle(STAND, PHONE, t, T.busy0 - 0.15, 0.45);
    if (t > T.starts0 - 0.15) {pose = settle(PHONE, LOOK, t, T.starts0 - 0.15, 0.55); flip = true;}
    if (t > ST[2] - 0.1) {pose = settle(LOOK, {...STAND, head: 4}, t, ST[2] - 0.1, 0.45); flip = false;}
  } else if (t < ST[4] - 0.1) {   // 2–3: walks along the road; holds things out on "hands"; cowers under the cloud on "fear"
    const base = t < T.hands2 - 0.2 ? STAND : t < ST[3] + 0.1 ? settle(STAND, HOLD, t, T.hands2 - 0.2, 0.45) : lerpPose(HOLD, {...STAND, head: -14}, k(t, ST[3] + 0.1, 0.5));
    const w = seg(t, WALK2[0], WALK2[1], X.stop, X.stop3, base); x = w.x; pose = w.pose;
    if (t > T.fear3 - 0.05) {pose = settle(STAND, P.cower, t, T.fear3 - 0.05, 0.45); x += 2.5 * Math.sin(t * 45) * win(t, T.fear3 + 0.2, ST[4], 0.2, 0.3);}
    s = HS * mix(1, 0.8, k(t, T.fear3, 0.7, inOut));
  } else if (t < WALK7[0]) {   // 4–6: small under the cloud; the knocks wake him; walks to the open door; stands by it
    x = X.stop3; s = HS * mix(0.8, 1, k(t, T.wakes5 - 0.1, 0.7, inOut));
    pose = settle(P.cower, {...P.small, head: 34}, t, ST[4] - 0.1, 0.6);
    if (t > T.wakes5 - 0.15) pose = settle({...P.small, head: 34}, LOOK, t, T.wakes5 - 0.15, 0.5);
    if (t > T.rem5 - 0.15) pose = settle(LOOK, P.think, t, T.rem5 - 0.15, 0.5);
    if (t > T.reord5 - 0.15) pose = settle(P.think, CHEST, t, T.reord5 - 0.15, 0.5);
    if (t > WALK5[0]) {const w = seg(t, WALK5[0], WALK5[1], X.stop3, X.home, CHEST); x = w.x; pose = w.pose;}
    if (t > WALK5[1]) pose = settle(CHEST, {...STAND, head: -10}, t, WALK5[1], 0.4);
    if (t > T.work6 - 0.2) pose = settle({...STAND, head: -10}, {...STAND, head: 12}, t, T.work6 - 0.2, 0.45);
    if (t > T.family6 - 0.2) pose = settle({...STAND, head: 12}, CHEST, t, T.family6 - 0.2, 0.5);
  } else if (t < WALK8[0]) {   // 7–8: walks back toward the mosque; looks up at the call; lets go
    const w = seg(t, WALK7[0], WALK7[1], X.home, X.pray, STAND); x = w.x; pose = t < WALK7[0] + 0.3 ? settle(CHEST, w.pose, t, WALK7[0], 0.3) : w.pose; flip = true;
    if (t > WALK7[1]) pose = settle(STAND, STAND, t, WALK7[1], 0.3);
    if (t > T.rises8 + 0.05 && t > WALK7[1]) pose = settle(STAND, LOOK, t, Math.max(T.rises8 + 0.05, WALK7[1]), 0.5);
    if (t > T.loosen8 - 0.05) pose = settle(LOOK, OPEN, t, T.loosen8 - 0.05, 0.5);
  } else if (t < ST[10] - 0.05) {   // 8–9: steps onto the mat; takbir on "Lord"; holds it for the callback
    const w = seg(t, WALK8[0], WALK8[1], X.pray, X.mat, OPEN); x = w.x; pose = w.pose; flip = true;
    if (t > WALK8[1] - 0.05) pose = settle(OPEN, P.takbir, t, WALK8[1] - 0.05, 0.45);
  } else if (t < WALK11[0]) {   // 10: turns round, hand on chest
    x = X.mat; flip = t < ST[10] + 0.25;
    pose = settle(P.takbir, STAND, t, ST[10] - 0.05, 0.45);
    if (t > T.back10 - 0.2) pose = settle(STAND, CHEST, t, T.back10 - 0.2, 0.55);
  } else if (t < TURN11 - 0.12) {   // 11: back past the mosque
    const w = seg(t, WALK11[0], WALK11[1], X.mat, EDGE, STAND); x = w.x; pose = t < WALK11[0] + 0.3 ? settle(CHEST, w.pose, t, WALK11[0], 0.3) : w.pose; flip = true;
  } else if (t < TURN11) {   // turns round
    x = EDGE; pose = STAND;
  } else {   // walks right at constant speed; at TOTAL he is where frame 0 starts
    const d = (t - TURN11) * FINALV; x = EDGE + d; pose = walkByDistance(STAND, d, HS, clamp((t - TURN11) / 0.25));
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
// the looming things drop in round him where he stops: work behind him, money ahead, comfort further back
const THINGS = [X.stop3 - 300, X.stop3 + 370, X.stop3 - 760];
const CLOUDX = X.stop3;

// ---------------- camera ----------------
const zl = (a: number, b: number, p: number) => Math.exp(mix(Math.log(a), Math.log(b), p));
type C3 = {x: number; y: number; z: number};
const go = (a: C3, b: C3, p: number): Cam => ({x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), z: zl(a.z, b.z, p)});
const at = (x: number, gy: number, z: number, sy = 1440): C3 => ({x, y: gy - (sy - 960) / z, z});
const hookF = (x: number): C3 => at(x + 300, GROUND, 0.78, 1440);   // the frame-0 framing, relative to him
const HOOKV = hookF(X.start), HOOK2 = at(200, GROUND, 0.8, 1440), PHV = at(60, GROUND, 0.96, 1470);
const followV = (x: number): C3 => at(x + 220, GROUND, 0.78, 1440);
const L3V = at(1150, GROUND, 0.66, 1440), DOORV = at(1750, GROUND, 0.72, 1440), DOOR2 = at(1950, GROUND, 0.82, 1450), L6V = at(2350, GROUND, 0.85, 1440);
const WIDE = at(1250, GROUND, 0.3, 1250), L8V = at(220, GROUND, 0.9, 1450), CLOSE = at(-60, GROUND, 1.1, 1470), LASTV = at(150, GROUND, 0.82, 1450);
const pairL = (x: number): C3 => at(x + 120, GROUND, 0.82, 1445);
const camAtT = (t: number): Cam => {
  if (t < 3.7) return go(HOOKV, HOOK2, k(t, 0, 3.7, inOut));
  if (t < ST[2] + 1.2) return go(HOOK2, PHV, k(t, 3.7, 1.4, inOut));                                   // PUSH-IN on the phrase
  if (t < ST[3] - 0.2) return go(PHV, followV(heroRaw(t).x), k(t, ST[2] + 1.2, 1.2, inOut));            // follows him along the road
  if (t < ST[4] - 0.2) return go(followV(X.stop3), L3V, k(t, ST[3] - 0.2, 1.0, inOut));                 // eases back: the things loom
  if (t < ST[5]) return go(L3V, DOORV, k(t, ST[4] - 0.2, 1.2, inOut));                                  // the door at night
  if (t < ST[6] - 0.1) return go(DOORV, DOOR2, k(t, ST[5], 4.6, inOut));
  if (t < ST[7]) return go(DOOR2, L6V, k(t, ST[6] - 0.1, 1.0, inOut));
  if (t < ST[8] - 0.1) return go(L6V, WIDE, k(t, ST[7], 1.9, inOut));                                   // BIG PULL-BACK
  if (t < ST[9] - 0.2) return go(WIDE, L8V, k(t, ST[8] - 0.1, 1.7, inOut));                              // down to him near the mosque
  if (t < ST[10] - 0.1) return go(L8V, CLOSE, k(t, ST[9] - 0.2, 1.0, inOut));                            // PUSH-IN #2: the callback
  if (t < WALK11[0]) return go(CLOSE, LASTV, k(t, ST[10] - 0.1, 1.0, inOut));
  if (t < TURN11 - 0.2) return go(LASTV, pairL(heroRaw(t).x), k(t, WALK11[0], 0.9, inOut));              // follows him back
  return go(pairL(EDGE), hookF(heroRaw(t).x), k(t, TURN11 - 0.2, 1.0, inOut));                          // into the frame-0 framing
};

// ---------------- what is in his hands (the through-line) ----------------
type Item = {x: number; y: number; s: number; rot: number; o: number};
const ROW = [X.mat + 180, X.mat + 300];   // where they are set down on the last line (briefcase, phone)
const items = (t: number, H0: Hero, endFade: number): [Item, Item] => {
  const pop = outBack(k(t, T.busy0 - 0.15, 0.4, (q) => clamp(q)));
  const sw = 1 + 0.8 * win(t, T.hands2 - 0.1, ST[3] + 0.3, 0.25, 0.5);
  const lH = handAt(H0, 'L'), rH = handAt(H0, 'R');
  if (t < DROPT) return [
    {x: lH[0], y: lH[1] + 132 * 0.42 * pop * sw, s: 0.42 * pop * sw, rot: 0, o: clamp(pop * 3)},
    {x: rH[0], y: rH[1], s: 0.3 * pop * sw, rot: (H0.flip ? 8 : -8), o: clamp(pop * 3)},
  ];
  const hd = hero(DROPT); const lD = handAt(hd, 'L'), rD = handAt(hd, 'R');
  const f = k(t, DROPT, 0.38, (q) => clamp(q) * clamp(q));
  const since = t - (DROPT + 0.38); const bounce = since > 0 && since < 0.3 ? 16 * Math.sin((since / 0.3) * Math.PI) : 0;
  const floorB = {x: lD[0] - 30, y: GROUND - bounce}, floorP = {x: rD[0] + 20, y: GROUND - 58 * 0.3 - bounce};
  let b: Item = {x: mix(lD[0], floorB.x, f), y: mix(lD[1] + 132 * 0.42, floorB.y, f), s: 0.42, rot: 14 * f, o: 1};
  let p: Item = {x: mix(rD[0], floorP.x, f), y: mix(rD[1], floorP.y, f), s: 0.3, rot: mix(-8, 90, f), o: 1};
  // the last line: they float up on "take … away", and come down in their place on "back in its place"
  const lift = k(t, T.take10 - 0.1, 0.6, inOut);
  const land = (n: number) => k(t, T.back10 - 0.1 + n * 0.25, 0.5, inOut);
  const glow = win(t, T.take10, T.place10 + 0.4, 0.3, 0.4);
  b = {...b, x: mix(b.x, ROW[0], land(0)), y: mix(b.y - 120 * lift, GROUND, land(0)), rot: mix(b.rot, 0, Math.max(lift, land(0))), o: endFade, s: mix(0.42, 0.6, land(0))};
  p = {...p, x: mix(p.x, ROW[1], land(1)), y: mix(p.y - 150 * lift, GROUND - 100 * 0.42, land(1)), rot: mix(p.rot, 0, Math.max(lift, land(1))), o: endFade, s: mix(0.3, 0.42, land(1))};
  return [{...b, s: b.s * (1 + 0.1 * glow)}, {...p, s: p.s * (1 + 0.1 * glow)}];
};

// the last line, large (screen space): types in with the voice and stays to the end
const LastLine: React.FC<{t: number; o: number; ink: string; inkAr: string}> = ({t, o, ink, inkAr}) => {
  if (o <= 0.001) return null;
  const ws = L[10].words; const arIn = k(t, T.away10 + 0.1, 0.4);
  const brk = ws.findIndex(([w], n) => n > 0 && /^it$/i.test(w));
  const span = (w: string, s: number, n: number) => {const p = k(t, s - 0.08, 0.2); const key = /world|back|place/i.test(w);
    return <span key={n} style={{display: 'inline-block', marginRight: '0.24em', opacity: p, transform: `translateY(${(1 - p) * 18}px)`, color: key ? C.acc : ink}}>{w}</span>;};
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: o}}>
      <div style={{fontFamily: FT.enB, fontSize: 62, lineHeight: 1.14, textAlign: 'center', color: ink, letterSpacing: -1}}>
        <div>{ws.slice(0, brk).map(([w, s], n) => span(w, s, n))}</div>
        <div style={{marginTop: 10}}>{ws.slice(brk).map(([w, s], n) => span(w, s, n + 100))}</div>
      </div>
      <div dir="rtl" lang="ar" style={{fontFamily: FT.arB, fontSize: 48, lineHeight: 1.55, color: inkAr, opacity: arIn, textAlign: 'center'}}>
        الأذانُ لا يسلبُك <span style={{color: C.acc}}>دنياك</span>، بل يُعيدها إلى <span style={{color: C.acc}}>مكانها</span>.
      </div>
    </div>
  );
};

export const B20: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second: no text, the frame-0 picture
  const textO = 1 - loopIn;
  const m = moodAt(t, [[0, 'dawn'], [ST[1] - 0.1, 'gold'], [ST[3] - 0.1, 'dusk'], [ST[4] - 0.1, 'night'], [ST[6] - 0.1, 'dawn'],
    [ST[7] - 0.1, 'gold'], [ST[10] - 0.1, 'dawn']]);
  const night = win(t, ST[4] - 0.3, ST[6] + 0.1, 0.6, 0.6);
  const cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y) + Math.abs(H0.pose.lean - Hp.pose.lean) * 0.6 + Math.abs(H0.pose.head - Hp.pose.head) * 0.15;
  const ink = m.ink;
  const wideO = win(t, ST[7], ST[8] + 0.6, 0.6, 0.6);
  const rise7 = k(t, T.creator7 - 0.2, 1.4, inOut) * (1 - k(t, ST[10], 1.0));
  const sunPos = [cam.x + 330 / cam.z, cam.y + (140 - 160 * rise7) / cam.z];
  const endFade = 1 - k(t, ST[11] + 0.3, 1.6, inOut);   // the world goes quiet for the loop
  const ch = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const hd = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);

  // 0 the scolding figure, struck; the bubbles of a busy day
  const scold = outBack(k(t, T.scolds0 - 0.15, 0.4, (q) => clamp(q))) * (1 - k(t, T.busy0 - 0.1, 0.45, inOut));
  const scoldX = k(t, T.scolds0 + 0.3, 0.35, (q) => clamp(q));
  const bub = (n: number) => outBack(k(t, T.busy0 + n * 0.15, 0.4, (q) => clamp(q))) * (1 - k(t, ST[1] - 0.3, 0.4));
  // 3 the looming things; they swell on "bigger" and shrink to size on "Creator"
  const size7 = (1 + 0.18 * k(t, T.bigger7 - 0.1, 0.5, inOut)) * mix(1, 0.38, k(t, T.creator7 - 0.1, 0.9, inOut));
  const thing = (tw: number) => (t > tw - 0.3 ? 1 : 0) * size7;
  const dropY = (tw: number) => {const f = k(t, tw - 0.3, 0.32, (q) => clamp(q) * clamp(q)); const since = t - (tw + 0.02);
    return -(1 - f) * 900 - (since > 0 && since < 0.3 ? 26 * Math.sin((since / 0.3) * Math.PI) : 0);};
  const cloudIn = k(t, T.fear3 - 0.25, 0.6, inOut), cloudThin = 1 - 0.55 * k(t, T.reord5, 1.6, inOut);
  const rainO = win(t, T.fear3 - 0.05, T.wakes5 + 0.4, 0.3, 0.6) * (1 - night * 0.2);
  // 4–5 the door of the heart: rises, four rings, a knock on each verb, opens a quarter at a time
  const doorUp = k(t, ST[4] - 0.1, 0.6, outBack), doorO = 1 - k(t, ST[8], 0.6);
  const rings = k(t, T.four4 - 0.05, 0.4);
  const knock = (tk: number) => k(t, tk - 0.05, 0.4, outBack);
  const open = clamp(KNOCKS.reduce((a, tk) => a + 0.25 * knock(tk), 0));
  const shake = [T.knocks4, ...KNOCKS].reduce((a, tk) => a + 4 * Math.sin((t - tk) * 60) * win(t, tk, tk + 0.25, 0.02, 0.15), 0);
  const doorHeart = k(t, T.heart4 - 0.1, 0.45, outBack);
  // 6 the trust: a desk and a family, each with a heart
  const desk2 = outBack(k(t, T.work6 - 0.15, 0.45, (q) => clamp(q))), fam = outBack(k(t, T.family6 - 0.15, 0.45, (q) => clamp(q)));
  const trustO = 1 - k(t, ST[8], 0.6);
  // the small heart in his chest (from the door line to the loop)
  const chestH = k(t, T.heart4 - 0.05, 0.4, outBack) * endFade;
  const chestGlow = 0.2 + 0.2 * KNOCKS.reduce((a, tk) => a + k(t, tk, 0.3), 0) + 0.6 * win(t, ST[9] - 0.1, ST[10] + 0.6, 0.3, 0.5);
  const [IB, IP] = items(t, H0, endFade);

  // ---------------- the phrase (screen space) ----------------
  const out1 = k(t, ST[2] + 1.2, 0.45);
  const climb9 = k(t, E9[1] - 0.2, 1.0, inOut), out9 = k(t, ST[10] - 0.45, 0.4);

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(1 - night) ** 3 * (1 - wideO * 0.5) + 0.5 * rise7 * wideO} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          {/* the wide world (seen on the pull-back) */}
          {HOUSES.map((x, n) => <House key={n} x={x} s={0.8} ink={C.ink} />)}
          {TREES.map((x, n) => <Tree key={n} x={x} p={k(t, ST[7] + 0.4 + n * 0.15, 1.0, inOut) * (1 - k(t, ST[10], 0.6))} s={0.9 + 0.1 * (n % 2)} t={t + n} />)}
          <Mosque x={X.mosque} s={0.7} glow={0.7 * win(t, T.creator7 - 0.1, ST[8] + 0.6, 0.4, 0.6) + 0.7 * win(t, ST[9] - 0.2, ST[10] + 0.3, 0.3, 0.6)} ink={C.ink} />
          <PraiseWaves x={MINARET[0]} y={MINARET[1]} t={t} t0={T.starts0 - 0.2} t1={ST[2]} every={0.45} rise={110} life={1.4} />
          <PraiseWaves x={MINARET[0]} y={MINARET[1]} t={t} t0={T.rises8 - 0.2} t1={ST[9] + 0.4} every={0.45} rise={150} life={1.5} />
          <Mat x={X.mat} w={260} />
          {/* 0 the scolding figure, struck */}
          {scold > 0.01 && <g opacity={clamp(scold * 2)}>
            <Figure x={X.scold} pose={POINT} s={1.25 * scold} c={C.teal} flip />
            <Cross x={X.scold} y={GROUND - 300 * scold} r={110} p={scoldX} />
          </g>}
          {/* 3 the looming things: work, money, comfort; fear */}
          {thing(T.comfort3) > 0.01 && <g transform={`translate(0 ${dropY(T.comfort3)})`}><Armchair x={THINGS[2]} s={1.9 * thing(T.comfort3)} o={endFade} ink={C.ink} /></g>}
          {thing(T.work3) > 0.01 && <g transform={`translate(0 ${dropY(T.work3)})`}><Desk x={THINGS[0]} s={2.1 * thing(T.work3)} o={endFade} ink={C.ink} /></g>}
          {thing(T.money3) > 0.01 && <g transform={`translate(0 ${dropY(T.money3)})`}><Sack x={THINGS[1]} y={GROUND} s={3.4 * thing(T.money3)} o={endFade} ink={C.ink} /></g>}
          {cloudIn > 0.01 && <Cloud x={CLOUDX + 260 * (1 - size7) } y={mix(GROUND - 1100, GROUND - 660, cloudIn) + 520 * (1 - size7)} s={1.15 * size7 * cloudThin} t={t} o={clamp(cloudIn * 2) * endFade * mix(1, 0.75, 1 - cloudThin)} />}
          <Rain t={t} xa={CLOUDX - 170} xb={CLOUDX + 220} y0={GROUND - 560} o={rainO} c={night > 0.5 ? '#8c9ab3' : '#59626d'} />
          {/* 4–5 the door of the heart */}
          {doorUp > 0.01 && doorO > 0.01 && <g transform={`translate(${X.door + shake} ${GROUND}) scale(1 ${doorUp}) translate(${-X.door} ${-GROUND})`} opacity={doorO}>
            <Door x={X.door} open={open} light={1} ink={C.ink} />
            {doorHeart > 0.01 && <Heart x={X.door - 105 + 105 * (1 - 0.86 * open)} y={GROUND - 236} r={34 * doorHeart * (1 - 0.6 * open)} glow={0.6 + 0.8 * open} />}
            {[0, 1, 2, 3].map((n) => {const lit = knock(KNOCKS[n]);
              return rings > 0.01 && <g key={n}>
                <circle cx={X.door - 90 + n * 60} cy={GROUND - 470} r={17 * rings} fill={lit > 0.05 ? C.acc : 'none'} fillOpacity={clamp(lit)} stroke={night > 0.5 ? '#f1e6d2' : C.ink} strokeWidth={5} />
              </g>;})}
          </g>}
          {[T.knocks4, ...KNOCKS].map((tk, n) => {const p = k(t, tk - 0.03, 0.7, (q) => clamp(q)); if (t < tk - 0.03 || p >= 1 || doorO < 0.01) return null;
            return <g key={n}>{[0, 1].map((j) => {const q = clamp(p * 1.3 - j * 0.3); return q > 0 && q < 1 && <circle key={j} cx={X.door} cy={GROUND - 200} r={60 + 260 * q} fill="none" stroke={C.acc} strokeWidth={9 - 5 * q} opacity={0.85 * (1 - q)} />;})}</g>;})}
          {/* 6 the trust: a desk and a family */}
          {desk2 > 0.01 && trustO > 0.01 && <g opacity={trustO}>
            <Desk x={X.desk2} s={0.8 * desk2} ink={C.ink} />
            <Heart x={X.desk2} y={GROUND - 300} r={22 * desk2} glow={0.6} />
          </g>}
          {fam > 0.01 && trustO > 0.01 && <g opacity={trustO}>
            <Figure x={X.family} pose={{...P.stand, aL: [-30, -20]}} s={1.0 * fam} c={C.teal} flip />
            <Figure x={X.family - 130} pose={{...P.stand, aR: [40, 30], head: -14}} s={0.64 * fam} c={C.teal} flip />
            <Heart x={X.family - 60} y={GROUND - 560} r={24 * fam} glow={0.6} />
          </g>}
          {/* what was in his hands */}
          {IB.o > 0.01 && IB.s > 0.01 && <Briefcase x={IB.x} y={IB.y} s={IB.s} rot={IB.rot} o={IB.o} glow={0.3 * win(t, T.hands2 - 0.1, ST[3] + 0.3, 0.25, 0.5)} />}
          {IP.o > 0.01 && IP.s > 0.01 && <Phone x={IP.x} y={IP.y} s={IP.s} rot={IP.rot} o={IP.o} t={t} />}
          {/* motion trail */}
          {speed > 7 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={ink} flip={H0.flip} />
          {chestH > 0.01 && <Heart x={ch[0]} y={ch[1]} r={14 * chestH} glow={chestGlow} />}
          {/* the busy day round his head */}
          {(['clock', 'chat', 'bill'] as const).map((g, n) => {const p = bub(n); if (p < 0.01) return null;
            const bx = hd[0] + [-170, 150, 20][n], by = hd[1] - [40, 70, 190][n];
            return <g key={g} transform={`translate(${bx} ${by}) scale(${p}) translate(${-bx} ${-by})`}><Bubble x={bx} y={by} r={52}><Glyph kind={g} s={0.9} /></Bubble></g>;})}
        </g>
      </svg>

      <PhraseWords words={PH} enter={[E1[0], E1[1]].map((e) => e - 0.08)} t={t} y={680} size={104} glow={0.3} out={out1} o={t > ST[1] - 0.3 && t < ST[2] + 2 ? 1 : 0} />
      <PhraseWords words={PH} enter={[E1[2], E1[3]].map((e) => e - 0.08)} t={t} y={830} size={104} glow={0.3} out={out1} o={t > ST[1] - 0.3 && t < ST[2] + 2 ? 1 : 0} />
      {t > ST[9] - 0.3 && t < ST[10] && <PhraseWords words={PH} enter={E9.map((e) => e - 0.08)} t={t} y={740 - 60 * climb9} size={130} scale={1 + 0.06 * climb9} glow={0.3 + 0.8 * climb9} out={out9} />}

      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={textO} size={50} top={300} ink={m.cap} inkAr={m.capAr} hide={(i) => i === 10} />
      <LastLine t={t} o={(t > ST[10] - 0.2 ? 1 : 0) * textO * (1 - k(t, TOTAL - 1.4, 0.6))} ink={m.cap} inkAr={m.capAr} />
      {t > ST[11] - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: k(t, ST[11] - 0.2, 0.4) * textO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
