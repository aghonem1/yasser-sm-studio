import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b23.json';
import PH from '../../../trackb/phrases.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, loadFonts, figureJoints, JALSA,
  Figure, P, Pose, lerpPose, chestAt, headAt, Captions, Heart, Mat, Bubble, Glyph, Cross, Crown, Sack, Dome, Hands,
  LampPost, RoadGlow, Ripple, moodAt, Sky, Ground, Cam, camTransform, settle, walkByDistance, PhraseWords, OpenBook, DarkWord,
} from './kit';

// =====================================================================================
// Track B · 23 · السَّلَامُ عَلَيْكُمْ after the prayer (peace in the gaze, the word and the deed), kit v2, growth-sprint build (sprint-v2)
// From "My Prayer" by Yasser Fares, Ch.11 "Peace in the Gaze, the Word and the Deed", printed p.54 (whole section):
//   "Peace in the gaze means learning not to look at people through the eyes of pride or contempt, and not to make disagreement a
//   justification for injustice. You and they have all stood as servants of Allah. Prostration should not teach you humility before
//   Allah only for you to rise from it arrogant towards His creation. Peace in speech means that a tongue which has passed through takbir,
//   Qur'an, glorification and supplication should leave the prayer further from lying, backbiting and wounding, and nearer to truth and
//   mercy. The salam is not merely a word spoken at the end; it is a responsibility the tongue carries beyond the prayer. Peace in action
//   means that people should be safe from your hand and your power. The hand raised in takbir should not stretch towards what is
//   unlawful, and the hand placed in humility before Allah should not wrong the weak or consume another person's right."
// The phrase in Arabic: trackb/phrases.json "taslim" only (four words; the first two for the callback). Not Qur'an: no verse window; the
//   music still drops out under each spoken salam (scripts/episodes/b23_audio.py). Not used: "disagreement … injustice", "glorification",
//   "wounding", "consume another person's right" (cut for length). B17 told p.52–53; this episode stays on p.54.
// Hook (GROWTH SPRINT rule 3; subject-first, a small story taken from the book's sentence on prostration; 12 words): "Humble in sujud
//   before Allah. Then he rises, looking down on people." Last line (sendable, said and shown large; answers the hook): "Humble before
//   Allah in sujud. Never rise arrogant toward His creation." (p.54)
//
// WORLD (one road, x): the mat 0 · his stop 380 (lines 2–7) · A, another man (teal), at 640 the whole time · a sack of A's at 525
//   (line 6) · a weaker man W (teal, small) at 830 (line 7) · a row of people at prayer at -700 / -430 and 900…2300 (line 3, line 8) ·
//   lamp posts 1000 / 1450 / 1900 / 2350 along the road (line 8).
// THROUGH-LINE: the peace he carries out of prayer, a small glowing orb by his shoulder from "That peace leaves with you"; it lights
//   each place in turn (the eye, the speech bubble, the hands) and on "carries it beyond the prayer" it runs out along the road.
// CAMERA: frame-0 framing (mat and A) → PUSH-IN on the salam → follows his walk → BIG PULL-BACK (zoom 0.34) on "They stood as servants of
//   Allah too": a whole row at prayer → back in for the tongue and the hands → follows him back to the mat → pull-back along the lit road
//   on "beyond the prayer" → PUSH-IN #2 on the callback → eases out for the last line → back into the frame-0 framing (loop).
// MOODS: dawn (hook) → gold (the salam) → dawn (peace leaves with you) → dusk (pride, contempt) → gold (they stood too) → dawn (the
//   tongue) → dusk (the hands, the unlawful) → dawn (the weak kept safe) → night (next prayer) → gold (callback) → dawn (last line, end).
//
// STORYBOARD (line → picture → what it says)
//  0  "Humble in sujud before Allah. Then he rises, looking down on people." → frame 0: he is going down into sujud on the mat, no text;
//        A stands far right; "sujud": a soft glow under his forehead; "rises": up through the sitting to standing (eased); "looking down":
//        he grows tall, chin up, and A shrinks; a grey dotted gaze line runs down from his head to A   → humble before Allah, proud to people
//  1  "Prayer ends with peace: As-salamu ʿalaykum wa rahmatullah." → gold; he shrinks back and sits on the mat; PUSH-IN; on "peace" a
//        ring of light; the phrase drops in word by word; waves of peace go right on "As-salamu ʿalaykum", left on "wa rahmatullah"
//  2  "That peace leaves with you. First, in your eyes." → dawn; a small orb of light rises by his shoulder; he stands and walks to A
//        (planted feet, trail), the orb with him; "eyes": an eye bubble pops above him and the orb lights it   → the gaze first
//  3  "No pride. No contempt. They stood as servants of Allah too." → dusk; "pride": a crown pops on his head, chin up; an orange cross
//        strikes it and it drops; "contempt": the gaze line tilts down at A, A shrinks; a cross, and the line turns level and gold, A full
//        height; "They stood": gold, BIG PULL-BACK: a row of people rises at prayer along the road, hands folded, he and A fold too;
//        "Allah": the sky glows; "too": every heart lights   → equals before Allah
//  4  "Then your tongue. It has just passed through takbir, Qur'an and supplication." → dawn; back in; a speech bubble from his head;
//        the orb moves to it; inside: a tiny figure in takbir, then an open book, then two hands asking   → what the tongue just said
//  5  "Let it leave further from lying and backbiting, nearer to truth and mercy." → two dark jagged bubbles near his mouth ("lying": a
//        zigzag, "backbiting": a whisper) are pushed away and shrink ("further"); "nearer": a white bubble grows; "truth": a tick; "mercy":
//        a heart; it floats to A and A's heart lights
//  6  "Then your hands. Raised in takbir, they don't reach for what's unlawful." → dusk; a sack of A's sits between them; "hands": the
//        orb moves to his hands; "Raised in takbir": takbir pose; "reach": his hand stretches down toward the sack; "unlawful": an orange
//        cross over the sack and his hand pulls back to his chest
//  7  "Folded in humility, they don't wrong the weak." → dawn; hands folded, head bowed; "weak": a smaller man W rises beside A, a dome
//        of light draws over him   → people are safe from your hand
//  8  "Next prayer, mean your salam. Your tongue carries it beyond the prayer." → night; he turns and walks back to the mat and sits;
//        "salam": a ring; "carries it beyond": pull-back, the orb runs out along the road, lamp by lamp, past the people
//  9  "As-salamu ʿalaykum. Peace in your look, your words, your hands." → gold; PUSH-IN #2; the phrase large, word by word; then three
//        bubbles pop above him in a row: an eye ("look"), a heart in a speech bubble ("words"), two open hands ("hands")
// 10  LAST LINE "Humble before Allah in sujud. Never rise arrogant toward His creation." → dawn; the line types in large; "sujud": he goes
//        down through the sitting into sujud; "Never rise arrogant": he rises, the gaze line to A stays level and gold, A and W full height;
//        "creation": their hearts light
// 11  "One phrase from your prayer, every day." + book line → he sits back on the mat, the camera returns to the frame-0 framing, the
//        last half second has no text and he begins to go down into sujud exactly as on frame 0 (seamless loop)
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const PHRASE = ((PH as any).taslim.ar as string).split(' ');   // trackb/phrases.json only
const PH2 = PHRASE.slice(0, 2);

const AR = [
  'متواضعٌ في السجود بين يدي الله. ثم يقوم ناظرًا إلى الناس باستعلاء.', 'تنتهي الصلاةُ بالسلام:', 'وهذا السلامُ يخرجُ معك. أولًا، في عينيك.',
  'لا كِبْر. لا احتقار. فقد وقفوا هم أيضًا عبيدًا لله.', 'ثم لسانُك. لقد مرَّ للتوِّ بالتكبير والقرآن والدعاء.',
  'فليخرج أبعدَ عن الكذب والغيبة، وأقربَ إلى الصدق والرحمة.', 'ثم يداك. رُفعتا بالتكبير، فلا تمتدّان إلى الحرام.',
  'وُضعتا في خشوع، فلا تظلمان الضعيف.', 'في صلاتك القادمة، اقصد سلامك. فلسانُك يحمله إلى ما بعد الصلاة.',
  'سلامٌ في نظرتك، وكلامك، ويديك.', '', 'كلَّ يوم، عبارةٌ من صلاتك.',
];
const KEY_EN = [['sujud', 'looking'], ['peace'], ['peace', 'eyes'], ['pride', 'contempt', 'servants'], ['tongue', 'takbir'], ['lying', 'truth', 'mercy'],
  ['hands', 'unlawful'], ['humility', 'weak'], ['salam', 'beyond'], ['look', 'words', 'hands'], [], ['every', 'day']];
const KEY_AR = [['السجود', 'باستعلاء'], ['بالسلام'], ['السلامُ', 'عينيك'], ['كِبْر', 'احتقار', 'عبيدًا لله'], ['لسانُك', 'بالتكبير'], ['الكذب', 'الصدق والرحمة'],
  ['يداك', 'الحرام'], ['خشوع', 'الضعيف'], ['سلامك', 'ما بعد الصلاة'], ['نظرتك', 'كلامك', 'يديك'], [], ['كلَّ يوم']];

const HS = 1.35;
const X = {mat: 0, stop: 380, A: 640, sack: 525, W: 920};
const ROW = [-420, -170, 900, 1150, 1400, 1650, 1900, 2150];
const LAMPS = [1025, 1525, 2025, 2400];

// poses
const STAND: Pose = P.stand;
const FOLD: Pose = P.folded;
const SUJUD: Pose = P.sujud;
const PROUD: Pose = {...P.stand, lean: -7, head: -26};
const BOW: Pose = {...P.folded, head: 20};
const TAKB: Pose = {...P.takbir, aL: [-118, 188]};          // left forearm as 188° so the hands travel up and down in front (B21)
const REACH: Pose = {lean: 40, head: 22, aL: [-14, -6], aR: [40, 34], lL: [-5, -3], lR: [7, 3], seat: 0};   // bends to reach down
const CHEST: Pose = {...P.proud, head: 6, lean: 0};           // hand back to his chest, chin level
const SMALLW: Pose = {...P.small, head: 26};

const T = {
  sujud0: wt(0, 'sujud'), then0: wt(0, 'then'), rises0: wt(0, 'rises'), look0: wt(0, 'looking'), people0: wt(0, 'people'),
  peace1: wt(1, 'peace'), as1: wt(1, 'as-salamu'), al1: wt(1, 'ʿalaykum'), wa1: wt(1, 'wa'), rah1: wt(1, 'rahmatullah'),
  peace2: wt(2, 'peace'), leaves2: wt(2, 'leaves'), first2: wt(2, 'first'), eyes2: wt(2, 'eyes'),
  pride3: wt(3, 'pride'), no3b: L[3].words[2][1], cont3: wt(3, 'contempt'), they3: wt(3, 'they'), stood3: wt(3, 'stood'), allah3: wt(3, 'allah'), too3: wt(3, 'too'),
  tongue4: wt(4, 'tongue'), passed4: wt(4, 'passed'), takbir4: wt(4, 'takbir'), quran4: wt(4, 'qur'), supp4: wt(4, 'supplication'),
  further5: wt(5, 'further'), lying5: wt(5, 'lying'), back5: wt(5, 'backbiting'), nearer5: wt(5, 'nearer'), truth5: wt(5, 'truth'), mercy5: wt(5, 'mercy'),
  hands6: wt(6, 'hands'), raised6: wt(6, 'raised'), reach6: wt(6, 'reach'), unl6: wt(6, 'unlawful'),
  folded7: wt(7, 'folded'), hum7: wt(7, 'humility'), wrong7: wt(7, 'wrong'), weak7: wt(7, 'weak'),
  next8: wt(8, 'next'), mean8: wt(8, 'mean'), salam8: wt(8, 'salam'), tongue8: wt(8, 'tongue'), carries8: wt(8, 'carries'), beyond8: wt(8, 'beyond'),
  as9: wt(9, 'as-salamu'), al9: wt(9, 'ʿalaykum'), peace9: wt(9, 'peace'), look9: wt(9, 'look'), words9: wt(9, 'words'), hands9: L[9].words[9][1],
  humble10: wt(10, 'humble'), sujud10: wt(10, 'sujud'), never10: wt(10, 'never'), rise10: wt(10, 'rise'), arr10: wt(10, 'arrogant'), crea10: wt(10, 'creation'),
};
const WALK2 = [T.leaves2 - 0.05, T.eyes2 - 0.2] as const;    // mat → his stop
const WALK8 = [ST[8] - 0.05, T.salam8 - 0.35] as const;      // his stop → back to the mat
const SIT11 = ST[11] + 0.05;
const DOWN0 = (t: number) => k(t, -0.25, 0.8, inOut);         // frame 0 (and the loop): going down into sujud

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
const tall = (t: number) => k(t, T.look0 - 0.2, 0.6, inOut) * (1 - k(t, ST[1] - 0.15, 0.55, inOut));   // "looking down on people"
const heroRaw = (t: number): Hero => {
  let x = X.mat, pose: Pose = JALSA, flip = false, s = HS;
  if (t < ST[1] - 0.15) {   // 0: down into sujud from frame 0; up through the sitting; grows proud
    pose = lerpPose(JALSA, SUJUD, DOWN0(t));
    if (t > T.then0 - 0.05) pose = ease(SUJUD, JALSA, t, T.then0 - 0.05, 0.5);
    if (t > T.rises0 - 0.15) pose = ease(JALSA, STAND, t, T.rises0 - 0.15, 0.6);
    if (t > T.look0 - 0.2) pose = ease(STAND, PROUD, t, T.look0 - 0.2, 0.6);
    s = HS * (1 + 0.32 * tall(t));
  } else if (t < WALK2[0]) {   // 1: shrinks back and sits for the salam
    s = HS * (1 + 0.32 * tall(t));
    pose = ease(PROUD, STAND, t, ST[1] - 0.15, 0.4);
    if (t > ST[1] + 0.3) pose = ease(STAND, JALSA, t, ST[1] + 0.3, 0.55);
    if (t > T.peace1 - 0.2) pose = {...pose, head: pose.head - 10 * win(t, T.peace1 - 0.2, T.as1 - 0.1, 0.3, 0.3)};
    if (t > T.peace2 - 0.55) pose = ease(JALSA, STAND, t, T.peace2 - 0.55, 0.5);
  } else if (t < WALK2[1]) {   // 2: walks to his stop
    const w = seg(t, WALK2[0], WALK2[1], X.mat, X.stop, STAND); x = w.x; pose = w.pose;
  } else if (t < ST[3] + 0.0) {   // looks up at the eye
    x = X.stop; pose = settle(STAND, {...STAND, head: -12}, t, WALK2[1], 0.4);
  } else if (t < T.they3 - 0.1) {   // 3: pride (crown, chin up), then contempt, then level
    x = X.stop; pose = {...STAND, head: -12};
    if (t > T.pride3 - 0.15) pose = settle(pose, PROUD, t, T.pride3 - 0.15, 0.45);
    if (t > T.pride3 + 0.6) pose = ease(PROUD, {...STAND, head: 6}, t, T.pride3 + 0.6, 0.45);
    if (t > T.cont3 - 0.15) pose = ease({...STAND, head: 6}, {...PROUD, head: -14}, t, T.cont3 - 0.15, 0.4);
    if (t > T.cont3 + 0.55) pose = ease({...PROUD, head: -14}, STAND, t, T.cont3 + 0.55, 0.45);
  } else if (t < ST[4] - 0.1) {   // they stood: hands folded
    x = X.stop; pose = ease(STAND, FOLD, t, T.they3 - 0.1, 0.5);
  } else if (t < ST[6] - 0.1) {   // 4–5: speaking; turns a little to A on "nearer"
    x = X.stop; pose = ease(FOLD, STAND, t, ST[4] - 0.1, 0.5);
    if (t > T.tongue4 - 0.2) pose = settle(pose, {...STAND, head: -8}, t, T.tongue4 - 0.2, 0.4);
    if (t > T.nearer5 - 0.2) pose = settle({...STAND, head: -8}, {...P.dua, head: -4}, t, T.nearer5 - 0.2, 0.5);
  } else if (t < ST[7] - 0.1) {   // 6: looks at his hands; takbir; reaches down for the sack; pulls back to his chest
    x = X.stop; pose = ease({...P.dua, head: -4}, {...P.dua, head: 22}, t, ST[6] - 0.1, 0.5);
    if (t > T.raised6 - 0.15) pose = ease({...P.dua, head: 22}, TAKB, t, T.raised6 - 0.15, 0.45);
    if (t > T.raised6 + 0.75) pose = ease(TAKB, FOLD, t, T.raised6 + 0.75, 0.45);   // hands come down in front (as B22), never across the head
    if (t > T.reach6 - 0.4) pose = ease(FOLD, REACH, t, T.reach6 - 0.4, 0.5);
    if (t > T.unl6 + 0.15) pose = ease(REACH, CHEST, t, T.unl6 + 0.15, 0.45);
  } else if (t < WALK8[0]) {   // 7: hands folded in humility, head bowed
    x = X.stop; pose = ease(CHEST, FOLD, t, ST[7] - 0.1, 0.45);
    if (t > T.hum7 - 0.1) pose = ease(FOLD, BOW, t, T.hum7 - 0.1, 0.5);
  } else if (t < WALK8[1]) {   // 8: back to the mat
    const w = seg(t, WALK8[0], WALK8[1], X.stop, X.mat, STAND); x = w.x; pose = t < WALK8[0] + 0.3 ? lerpPose(BOW, w.pose, k(t, WALK8[0], 0.3)) : w.pose; flip = true;
  } else if (t < ST[10] - 0.1) {   // sits for the salam; stays sitting through the callback
    x = X.mat; pose = ease(STAND, JALSA, t, WALK8[1], 0.55);
    if (t > T.look9 - 0.3) pose = settle(pose, {...JALSA, head: -4}, t, T.look9 - 0.3, 0.4);
  } else if (t < SIT11) {   // 10: down into sujud; rises level
    x = X.mat; pose = {...JALSA, head: -4};
    if (t > T.sujud10 - 0.3) pose = ease(pose, SUJUD, t, T.sujud10 - 0.3, 0.55);
    if (t > T.never10 - 0.1) pose = ease(SUJUD, JALSA, t, T.never10 - 0.1, 0.5);
    if (t > T.rise10 - 0.05) pose = ease(JALSA, STAND, t, T.rise10 - 0.05, 0.6);
  } else {   // 11: sits back on the mat; the loop: down into sujud exactly as on frame 0
    x = X.mat; pose = ease(STAND, JALSA, t, SIT11, 0.6);
    if (t > TOTAL - 0.3) pose = lerpPose(JALSA, SUJUD, DOWN0(t - TOTAL));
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
const HOOKV = at(300, GROUND, 0.75, 1440), PHV = at(70, GROUND, 1.0, 1490);
const WALKV = (x: number) => at(x + 190, GROUND, 0.84, 1450);
const EYEV = at(X.stop + 150, GROUND, 0.86, 1450), WIDE = at(740, GROUND, 0.44, 1280);
const TALKV = at(X.stop + 150, GROUND, 0.84, 1450), HANDV = at(X.stop + 190, GROUND, 0.8, 1450);
const ROADV = at(1050, GROUND, 0.42, 1300), CLOSE = at(40, GROUND, 1.0, 1490), LASTV = at(330, GROUND, 0.76, 1460);
const camAtT = (t: number): Cam => {
  if (t < ST[1] - 0.3) return go(HOOKV, HOOKV, 0);
  if (t < WALK2[0]) return go(HOOKV, PHV, k(t, ST[1] - 0.3, 1.3, inOut));                                   // PUSH-IN on the salam
  if (t < WALK2[1] + 0.2) return go(PHV, WALKV(heroRaw(t).x), k(t, WALK2[0], 0.9, inOut));                  // follows his walk
  if (t < T.they3 - 0.2) return go(WALKV(X.stop), EYEV, k(t, WALK2[1] + 0.2, 0.8, inOut));
  if (t < ST[4] - 0.2) return go(EYEV, WIDE, k(t, T.they3 - 0.2, 1.4, inOut));                               // BIG PULL-BACK: the row
  if (t < ST[6] - 0.2) return go(WIDE, TALKV, k(t, ST[4] - 0.2, 1.2, inOut));                                // back in: the tongue
  if (t < WALK8[0]) return go(TALKV, HANDV, k(t, ST[6] - 0.2, 0.9, inOut));                                  // the hands
  if (t < T.carries8 - 0.3) return go(HANDV, WALKV(heroRaw(t).x - 120), k(t, WALK8[0], 0.9, inOut));       // follows him back
  if (t < ST[9] - 0.25) return go(WALKV(X.mat - 120), ROADV, k(t, T.carries8 - 0.3, 1.2, inOut));            // pull-back: the road
  if (t < ST[10] - 0.2) return go(ROADV, CLOSE, k(t, ST[9] - 0.25, 1.1, inOut));                             // PUSH-IN #2: the callback
  if (t < ST[11]) return go(CLOSE, LASTV, k(t, ST[10] - 0.2, 0.9, inOut));
  return go(LASTV, HOOKV, k(t, ST[11], 2.4, inOut));                                                          // back to the frame-0 framing
};

// the last line, large (screen space): types in with the voice and stays to the end
const LastLine: React.FC<{t: number; o: number; ink: string; inkAr: string}> = ({t, o, ink, inkAr}) => {
  if (o <= 0.001) return null;
  const ws = L[10].words; const arIn = k(t, T.never10 + 0.1, 0.4);
  const brk = ws.findIndex(([w]) => /^never$/i.test(w));
  const span = (w: string, s: number, n: number) => {const p = k(t, s - 0.08, 0.2); const key = /humble|sujud|arrogant|creation/i.test(w);
    return <span key={n} style={{display: 'inline-block', marginRight: '0.24em', opacity: p, transform: `translateY(${(1 - p) * 18}px)`, color: key ? C.acc : ink}}>{w}</span>;};
  return (
    <div data-qa="text:last" style={{position: 'absolute', left: 60, right: 60, top: 575, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: o}}>
      <div style={{fontFamily: FT.enB, fontSize: 62, lineHeight: 1.14, textAlign: 'center', color: ink, letterSpacing: -1}}>
        <div>{ws.slice(0, brk).map(([w, s], n) => span(w, s, n))}</div>
        <div style={{marginTop: 10}}>{ws.slice(brk).map(([w, s], n) => span(w, s, n + 100))}</div>
      </div>
      <div dir="rtl" lang="ar" style={{fontFamily: FT.arB, fontSize: 46, lineHeight: 1.55, color: inkAr, opacity: arIn, textAlign: 'center'}}>
        <span style={{color: C.acc}}>متواضعٌ</span> لله في السجود. فلا تقُم <span style={{color: C.acc}}>متكبّرًا</span> على خلقه.
      </div>
    </div>
  );
};

// waves of peace going out to one side (")" to the right, "(" to the left)
const Waves: React.FC<{x: number; y: number; t: number; t0: number; dir: 1 | -1; o?: number}> = ({x, y, t, t0, dir, o = 1}) => (
  <g fill="none" stroke={C.acc} strokeLinecap="round" opacity={o}>
    {[0, 1, 2].map((n) => {const p = (t - t0 - n * 0.16) / 0.9; if (p < 0 || p > 1) return null; const r = 60 + 300 * p;
      return <path key={n} d={`M${x + dir * r * 0.55} ${y - r * 0.6} Q ${x + dir * r} ${y} ${x + dir * r * 0.55} ${y + r * 0.6}`} strokeWidth={10 * (1 - p) + 3} opacity={1 - p} />;})}
  </g>
);

export const B23: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second: no text, the frame-0 picture
  const textO = 1 - loopIn;
  const m = moodAt(t, [[0, 'dawn'], [ST[1] - 0.1, 'gold'], [ST[2] - 0.1, 'dawn'], [ST[3] - 0.1, 'dusk'], [T.they3 - 0.1, 'gold'], [ST[4] - 0.1, 'dawn'],
    [ST[6] - 0.1, 'dusk'], [ST[7] - 0.1, 'dawn'], [ST[8] - 0.1, 'night'], [ST[9] - 0.1, 'gold'], [ST[10] - 0.1, 'dawn']]);
  const night = win(t, ST[8] - 0.3, ST[9] + 0.1, 0.6, 0.6);
  const cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y) + Math.abs(H0.pose.lean - Hp.pose.lean) * 0.6 + Math.abs(H0.pose.head - Hp.pose.head) * 0.15;
  const ink = m.ink;
  const sunPos = [cam.x + 330 / cam.z, cam.y + 140 / cam.z];
  const ch = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const hd = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const rH = handAt(H0, 'R'), lH = handAt(H0, 'L');
  const handsXY = [(rH[0] + lH[0]) / 2, (rH[1] + lH[1]) / 2];
  const endFade = 1 - k(t, ST[11] + 0.2, 1.4, inOut);

  // A, the other man: shrinks under the proud look (hook, "contempt"); folds his hands with the row; heart lights
  const shrinkA = 0.3 * tall(t) + 0.22 * win(t, T.cont3, T.cont3 + 0.75, 0.3, 0.35);
  const sA = HS * (1 - shrinkA);
  const foldA = k(t, T.they3, 0.5, inOut) * (1 - k(t, ST[4] - 0.1, 0.5, inOut));
  const poseA: Pose = {...lerpPose(STAND, FOLD, foldA), lean: 0.8 * Math.sin(t * 1.5 + 1)};
  const heartA = Math.max(k(t, T.as1 + 0.4, 0.4) * (1 - k(t, ST[2], 0.5)), win(t, T.too3, ST[4] + 0.3, 0.2, 0.4), k(t, T.mercy5 + 0.6, 0.4) * (1 - k(t, ST[6], 0.4)),
    win(t, T.crea10 - 0.1, TOTAL - 1, 0.3, 0.6));
  // the gaze line (hook: down; contempt: down, crossed; then level and gold; last line: level and gold)
  const gazeDown = win(t, T.look0 + 0.1, ST[1] - 0.2, 0.3, 0.3);
  const gazeC = win(t, T.cont3 + 0.05, T.cont3 + 0.75, 0.2, 0.2);
  const gazeLevel = win(t, T.cont3 + 0.6, T.they3 + 0.2, 0.3, 0.3) + win(t, T.arr10 - 0.2, ST[11] + 0.6, 0.3, 0.5);
  const hdA = headAt(X.A, poseA, sA);
  // frame 0 / hook: the glow under his forehead in sujud
  const sujGlow = win(t, T.sujud0 - 0.2, T.then0 + 0.2, 0.4, 0.3) + win(t, T.sujud10 + 0.1, T.never10 + 0.2, 0.3, 0.3);
  // 1 the ring on "peace"; waves right / left with the salam
  const ring1 = k(t, T.peace1 - 0.05, 0.9); const ring1O = t > T.peace1 - 0.05 ? (1 - ring1) * 0.9 : 0;
  // 2 the orb of peace (the through-line): by his shoulder; moves to the eye, the bubble, the hands; runs out along the road
  const orbIn = k(t, T.peace2 - 0.1, 0.4, outBack) * (1 - k(t, T.beyond8 + 0.8, 0.5)) + k(t, ST[9] - 0.2, 0.5) * (1 - k(t, ST[11] + 0.3, 0.6));
  const eyeB = outBack(k(t, T.eyes2 - 0.15, 0.4, (q) => clamp(q))) * (1 - k(t, T.pride3 - 0.2, 0.35, inOut));
  const eyeXY = [hd[0] - 150, hd[1] - 150];
  // 3 the crown and its cross; the row of people
  const crownB = outBack(k(t, T.pride3 - 0.1, 0.35, (q) => clamp(q)));
  const crownX = k(t, T.pride3 + 0.25, 0.3, (q) => clamp(q));
  const crownFall = k(t, T.pride3 + 0.6, 0.6, inOut);
  const crossC = k(t, T.cont3 + 0.25, 0.3, (q) => clamp(q));
  const rowUp = (n: number) => outBack(k(t, T.stood3 - 0.2 + Math.abs(n - 2.5) * 0.07, 0.45, (q) => clamp(q)));
  const rowO = (1 - k(t, ST[4] + 0.6, 0.5)) + win(t, T.carries8 - 0.2, ST[9] + 0.2, 0.4, 0.5);
  const rowHeart = win(t, T.too3 - 0.05, ST[4] + 0.6, 0.2, 0.4) + win(t, T.beyond8, ST[9] + 0.2, 0.3, 0.5);
  const skyGlow = win(t, T.allah3 - 0.15, ST[4] + 0.2, 0.4, 0.6);
  // 4 the speech bubble: takbir, an open book, two hands asking
  const talkB = outBack(k(t, T.tongue4 - 0.1, 0.4, (q) => clamp(q))) * (1 - k(t, ST[5] - 0.25, 0.35, inOut));
  const talkXY = [X.stop + 210, GROUND - 640];
  const pick = t < T.quran4 - 0.1 ? 0 : t < T.supp4 - 0.1 ? 1 : 2;
  const pop = (t0: number) => outBack(k(t, t0 - 0.1, 0.3, (q) => clamp(q)));
  // 5 the dark words pushed away; the white word with a tick and a heart travels to A
  const darkIn = (n: number) => outBack(k(t, T.further5 - 0.3 + n * 0.25, 0.35, (q) => clamp(q)));
  const darkAway = (n: number) => k(t, (n ? T.back5 : T.lying5) + 0.05, 0.9, inOut);
  const darkO = (n: number) => darkIn(n) * (1 - darkAway(n) * 0.9) * (1 - k(t, ST[6] - 0.3, 0.3));
  const goodB = outBack(k(t, T.nearer5 - 0.1, 0.45, (q) => clamp(q))) * (1 - k(t, ST[6] - 0.2, 0.35, inOut));
  const goodTo = k(t, T.mercy5 + 0.15, 0.6, inOut);
  const goodXY = [mix(X.stop + 170, X.A - 40, goodTo), mix(GROUND - 600, GROUND - 520, goodTo)];
  // 6 the sack and the cross; the orb at his hands
  const sackO = k(t, ST[6] - 0.1, 0.4) * (1 - k(t, ST[7] + 0.4, 0.5));
  const sackX = k(t, T.unl6 - 0.05, 0.3, (q) => clamp(q));
  // 7 the weaker man and the dome
  const wUp = outBack(k(t, T.wrong7 - 0.25, 0.45, (q) => clamp(q))) * (1 - k(t, ST[8] + 0.6, 0.5)) + k(t, T.never10, 0.5) * (1 - k(t, ST[11] + 0.3, 0.8));
  const domeP = k(t, T.weak7 - 0.25, 0.7, inOut) * (1 - k(t, ST[8] + 0.6, 0.5));
  // 8 the road lights up beyond the prayer
  const roadP = k(t, T.carries8 - 0.1, T.beyond8 - T.carries8 + 0.9, inOut) * (1 - k(t, ST[9] + 0.2, 0.5));
  const lampLit = (n: number) => k(t, T.carries8 + n * 0.25, 0.35) * (1 - k(t, ST[9] + 0.2, 0.5));
  const ring8 = k(t, T.salam8 - 0.05, 0.9); const ring8O = t > T.salam8 - 0.05 ? (1 - ring8) * 0.9 : 0;
  const orbRun = k(t, T.carries8 - 0.05, T.beyond8 - T.carries8 + 0.9, inOut);
  // 9 the three places: the eye, the word, the hands
  const three = (n: number) => outBack(k(t, [T.look9, T.words9, T.hands9][n] - 0.12, 0.4, (q) => clamp(q))) * (1 - k(t, ST[10] - 0.3, 0.35, inOut));
  const threeXY = (n: number) => [X.mat + [-210, 40, 290][n], GROUND - 560 + [20, -40, 20][n]];

  // orb position
  let orb = [hx + (H0.flip ? -1 : 1) * 70 * H0.s, hd[1] - 70];
  if (t > T.eyes2 - 0.1 && t < T.pride3) orb = [mix(orb[0], eyeXY[0], k(t, T.eyes2 - 0.1, 0.4, inOut)), mix(orb[1], eyeXY[1], k(t, T.eyes2 - 0.1, 0.4, inOut))];
  if (t > T.tongue4 && t < ST[5] - 0.2) orb = [mix(orb[0], talkXY[0] + 95, k(t, T.tongue4, 0.4, inOut)), mix(orb[1], talkXY[1] - 95, k(t, T.tongue4, 0.4, inOut))];
  if (t > T.hands6 - 0.2 && t < ST[7]) orb = [mix(orb[0], handsXY[0], k(t, T.hands6 - 0.2, 0.4, inOut)), mix(orb[1], handsXY[1] - 40, k(t, T.hands6 - 0.2, 0.4, inOut))];
  if (t > T.carries8 - 0.05 && t < ST[9]) orb = [mix(orb[0], 2500, orbRun), mix(orb[1], GROUND - 160, orbRun)];
  const orbGlow = 0.5 + 0.5 * (win(t, T.eyes2, T.pride3, 0.2, 0.3) + win(t, T.tongue4, ST[5], 0.2, 0.3) + win(t, T.hands6, ST[7], 0.2, 0.3) + win(t, ST[9], ST[11], 0.3, 0.6));

  // ---------------- the phrase (screen space) ----------------
  const out1 = k(t, ST[2] + 0.15, 0.45);
  const out9 = k(t, T.peace9 + 0.15, 0.4);

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(1 - night) ** 3} stars={night} />
      {skyGlow > 0.01 && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 900, background: `linear-gradient(rgba(247,183,101,${0.55 * skyGlow}), rgba(247,183,101,0))`}} />}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          {/* 8 the road beyond the prayer */}
          <RoadGlow x0={X.mat + 140} x1={2500} p={roadP} />
          {LAMPS.map((x, n) => <LampPost key={n} x={x} lit={lampLit(n)} t={t + n} s={1.25} ink={ink} o={win(t, ST[8] + 0.6, ST[9] + 0.4, 0.6, 0.5)} />)}
          {/* 3 / 8 the row of people at prayer */}
          {rowO > 0.01 && ROW.map((x, n) => {const u = rowUp(n); if (u < 0.01) return null;
            return <g key={n} opacity={clamp(rowO)}><Figure x={x} y={GROUND + 40 * (1 - u)} o={clamp(u)} pose={{...FOLD, lean: 0.8 * Math.sin(t * 1.4 + n)}} s={HS} c={C.teal} heart={clamp(rowHeart)} /></g>;})}
          <Mat x={X.mat} w={280} />
          {/* hook / last line: the glow of sujud */}
          {sujGlow > 0.01 && <ellipse cx={X.mat + 150} cy={GROUND - 6} rx={110} ry={26} fill={C.sun} opacity={0.8 * clamp(sujGlow)} />}
          {/* 1 the ring of peace; 8 the ring of the salam */}
          {ring1O > 0.01 && <Ripple x={X.mat} r={110 + 420 * ring1} o={ring1O} sw={9} />}
          {ring8O > 0.01 && <Ripple x={X.mat} r={110 + 360 * ring8} o={ring8O} sw={9} />}
          {/* 6 the sack (A's), the cross */}
          {sackO > 0.01 && <g opacity={sackO}><Sack x={X.sack} y={GROUND} s={0.62} ink={ink} />
            <rect x={X.sack - 22} y={GROUND - 82} width={44} height={14} rx={4} fill={C.teal} /></g>}
          {sackO > 0.01 && <Cross x={X.sack} y={GROUND - 50} r={70} p={sackX} o={sackO} />}
          {/* 7 the dome over the weaker man */}
          <Dome x={X.W} r={250} p={domeP} />
          {wUp > 0.01 && <Figure x={X.W} y={GROUND + 40 * (1 - clamp(wUp))} pose={{...SMALLW, lean: SMALLW.lean + 0.8 * Math.sin(t * 1.6 + 2)}} s={HS * 0.66} c={C.teal}
            o={clamp(wUp)} heart={win(t, T.weak7 + 0.1, ST[8] + 0.4, 0.3, 0.4) + win(t, T.crea10 - 0.1, TOTAL - 1, 0.3, 0.6)} />}
          {/* A */}
          <Figure x={X.A} pose={poseA} s={sA} c={C.teal} heart={clamp(heartA)} />
          {/* the gaze line: down (proud), crossed; level and gold */}
          {gazeDown + gazeC > 0.01 && <g opacity={clamp(gazeDown + gazeC)}>
            <line x1={hd[0] + 40} y1={hd[1] + 10} x2={hdA[0] - 40} y2={hdA[1]} stroke="#5c5651" strokeWidth={7} strokeDasharray="4 22" strokeLinecap="round" />
            {gazeC > 0.01 && <Cross x={(hd[0] + hdA[0]) / 2} y={(hd[1] + hdA[1]) / 2} r={46} p={crossC} />}
          </g>}
          {gazeLevel > 0.01 && <line x1={hd[0] + 40} y1={hd[1]} x2={hdA[0] - 40} y2={hd[1]} stroke={C.acc} strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" opacity={clamp(gazeLevel)} />}
          {/* motion trail */}
          {speed > 7 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={ink} flip={H0.flip} heart={win(t, T.crea10 - 0.1, TOTAL - 1, 0.3, 0.6)} />
          {/* 3 the crown: pops on "pride", crossed, falls */}
          {crownB > 0.01 && crownFall < 0.99 && <g opacity={1 - crownFall}>
            <Crown x={hd[0] + 40 * crownFall} y={hd[1] - 70 + 260 * crownFall * crownFall} s={0.75 * crownB} rot={40 * crownFall} />
            <Cross x={hd[0]} y={hd[1] - 80} r={60} p={crownX} />
          </g>}
          {/* 2 the eye bubble */}
          {eyeB > 0.01 && <g transform={`translate(${eyeXY[0]} ${eyeXY[1]}) scale(${eyeB}) translate(${-eyeXY[0]} ${-eyeXY[1]})`}>
            <Bubble x={eyeXY[0]} y={eyeXY[1]} r={62} from={[hd[0] - 30, hd[1] - 40]}><Glyph kind="eye" s={1.15} /></Bubble></g>}
          {/* 4 the speech bubble: takbir, the book, the hands */}
          {talkB > 0.01 && <g transform={`translate(${talkXY[0]} ${talkXY[1]}) scale(${talkB}) translate(${-talkXY[0]} ${-talkXY[1]})`}>
            <Bubble x={talkXY[0]} y={talkXY[1]} r={96} from={[hd[0] + 40, hd[1] - 20]} />
            {pick === 0 && t > T.takbir4 - 0.15 && <g transform={`translate(${talkXY[0]} ${talkXY[1] + 62}) scale(${pop(T.takbir4)})`}><Figure x={0} y={0} pose={P.takbir} s={0.42} /></g>}
            {pick === 1 && <OpenBook x={talkXY[0]} y={talkXY[1] - 4} s={1.05 * pop(T.quran4)} />}
            {pick === 2 && <Hands x={talkXY[0]} y={talkXY[1] + 52} s={0.62 * pop(T.supp4)} />}
          </g>}
          {/* 5 the dark words pushed away; the good word */}
          {[0, 1].map((n) => {const o = darkO(n); if (o < 0.01) return null; const a = darkAway(n);
            const bx = X.stop + 150 + n * 120 - 420 * a, by = GROUND - 600 - n * 120 - 60 * a;
            return <g key={n}><DarkWord x={bx} y={by} r={70} s={1 - 0.55 * a} o={o} kind={n ? 'whisper' : 'lie'} />
              <Cross x={bx} y={by} r={50 * (1 - 0.55 * a)} p={k(t, (n ? T.back5 : T.lying5) - 0.05, 0.3, (q) => clamp(q))} o={o} /></g>;})}
          {goodB > 0.01 && <g transform={`translate(${goodXY[0]} ${goodXY[1]}) scale(${goodB * (1 - 0.35 * goodTo)}) translate(${-goodXY[0]} ${-goodXY[1]})`}>
            <Bubble x={goodXY[0]} y={goodXY[1]} r={74}>
              <g transform={`translate(-26 0) scale(${pop(T.truth5)})`}><Glyph kind="check" s={0.75} /></g>
              {t > T.mercy5 - 0.15 && <Heart x={28} y={4} r={22 * pop(T.mercy5)} glow={0.6} />}
            </Bubble></g>}
          {/* 9 the three places: the eye, the word, the hands */}
          {[0, 1, 2].map((n) => {const p = three(n); if (p < 0.01) return null; const [bx, by] = threeXY(n);
            return <g key={n} transform={`translate(${bx} ${by}) scale(${p}) translate(${-bx} ${-by})`}>
              <Bubble x={bx} y={by} r={74}>
                {n === 0 && <Glyph kind="eye" s={1.2} />}
                {n === 1 && <Heart x={0} y={4} r={30} glow={0.7} />}
                {n === 2 && <Hands x={0} y={44} s={0.5} />}
              </Bubble></g>;})}
          {/* the orb of peace */}
          {orbIn > 0.01 && <g opacity={clamp(orbIn) * endFade}>
            <circle cx={orb[0]} cy={orb[1]} r={46 * orbGlow} fill={C.sun} opacity={0.6} />
            <circle cx={orb[0]} cy={orb[1]} r={22} fill="none" stroke={C.acc} strokeWidth={5} opacity={0.9} />
            <circle cx={orb[0]} cy={orb[1]} r={14} fill={C.white} />
          </g>}
          {/* 1 the salam: waves to the right, then the left */}
          <Waves x={hd[0]} y={hd[1]} t={t} t0={T.as1 - 0.05} dir={1} />
          <Waves x={hd[0]} y={hd[1]} t={t} t0={T.wa1 - 0.05} dir={-1} />
        </g>
      </svg>

      <PhraseWords words={PHRASE} enter={[T.as1 - 0.08, T.al1 - 0.08, T.wa1 - 0.08, T.rah1 - 0.08]} t={t} y={720} size={78} glow={0.35} out={out1}
        o={t > T.as1 - 0.3 && t < ST[2] + 1.2 ? 1 : 0} swell={[0.06 * win(t, T.as1, T.al1 + 0.4, 0.2, 0.4), 0, 0.06 * win(t, T.rah1, T.rah1 + 0.8, 0.2, 0.4), 0]} />
      <PhraseWords words={PH2} enter={[T.as9 - 0.08, T.al9 - 0.08]} t={t} y={720} size={128} glow={0.5} out={out9} o={t > T.as9 - 0.3 && t < T.peace9 + 1.2 ? 1 : 0} />

      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={textO} size={50} top={300} ink={m.cap} inkAr={m.capAr} hide={(i) => i === 10} />
      <LastLine t={t} o={(t > ST[10] - 0.2 ? 1 : 0) * textO * (1 - k(t, TOTAL - 1.4, 0.6))} ink={m.cap} inkAr={m.capAr} />
      {t > ST[11] - 0.2 && <div data-qa="text:book" style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: k(t, ST[11] - 0.2, 0.4) * textO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
