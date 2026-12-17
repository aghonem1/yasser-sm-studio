import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b22.json';
import PH from '../../../trackb/phrases.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, loadFonts, figureJoints, JALSA,
  Figure, P, Pose, lerpPose, chestAt, headAt, Captions, Heart, Mat, Mosque, Cloud, Bubble, Glyph, Cross, Compass, Chain,
  LampPost, RoadGlow, Ripple, PraiseWaves, CurveArrow, moodAt, Sky, Ground, Cam, camTransform, settle, walkByDistance, PhraseWords, Thread,
} from './kit';

// =====================================================================================
// Track B · 22 · Allahu Akbar between the rak'ahs, kit v2, growth-sprint build (sprint-v2)
// From "My Prayer" by Yasser Fares, Ch.9 "The Next Rak'ah - A Return That Is Never Mere Repetition", printed p.48:
//   "You rise with the takbir into the next rak'ah. Standing returns, al-Fatihah returns, recitation returns, and then bowing, rising and
//   prostration return. The second rak'ah may look like a repetition of the first, but it is not an empty copy. Your need for praise, mercy
//   and guidance has not ended. The covenant 'You alone we worship' needs renewal, and dependence upon Allah is not exhausted in a single
//   moment. Repetition in worship is not always heedlessness; it can become a road towards depth. The same words reveal a new meaning
//   because your condition has changed, and the same verse may knock upon another place in the heart. Do not let familiarity rob you of
//   wonder. Whenever you say Allahu Akbar in transition, return to the foundation of the prayer. Thoughts may have slipped in; the takbir
//   becomes an opportunity to recover direction. Do not wait for a prayer in which concentration never breaks. Strive to return whenever
//   the heart wanders. The return itself is worship."
// Arabic: اللهُ أَكْبَرُ from trackb/phrases.json ("takbir") only. No verse is read (the covenant line of 1:5 is left out), so no VERSE
//   window; the music still drops out under each spoken takbir (scripts/episodes/b22_audio.py). Not used: "Do not let familiarity rob you
//   of wonder", the covenant 'You alone we worship'.
// Hook (GROWTH SPRINT rule 3; subject-first: the book's claim about the second rak'ah; 12 words): "The second rak'ah looks like a copy of
//   the first. It isn't." Last line (sendable, said and shown large): "The heart will wander. The return itself is worship." (p.48).
//
// WORLD (one road, x): his start 0 · the mat 420 · the light of the qibla above the road at (900, GROUND-640) · lamp posts 1250 / 1650 /
//   2050 / 2450 · the mosque at the end of the road 2900 (seen on the pull-back) · his copy walks 170 behind him in the hook.
// THROUGH-LINE: the light of the qibla. The prayer faces it; mercy falls from it; the road runs toward it; the verse comes from it as a
//   knock; the compass needle points at it; focus is a chain to it that breaks; the takbir draws a golden thread back to it.
// CAMERA: frame-0 framing (him walking right toward the mat) → PUSH-IN on "Allahu Akbar" → eases out for the rak'ah → wider for the three
//   needs and the light → BIG PULL-BACK (zoom 0.32) on "a road into depth": the lit road to the mosque → back in for the knock → a slow
//   uneasy drift at night → PUSH-IN #2 on the callback → eases out for the last line → follows him back along the road; the last frames
//   are the frame-0 framing (loop).
// MOODS: dawn (hook) → gold (the takbir, the rak'ah) → dawn (the need) → gold (the road) → dusk (you've changed) → night (thoughts slip
//   in) → dawn (the takbir brings him back; don't wait) → gold (callback) → dawn (last line, end).
//
// STORYBOARD (line → picture → what it says)
//  0  "The second rak'ah looks like a copy of the first. It isn't." → frame 0: he is already walking right toward the mat, no text; on
//        "copy" a faint teal copy of him fades in behind him, walking in step; he stops on the mat, the copy stops too; on "isn't" an orange
//        cross strikes the copy and it sinks away, he looks back at it        → the next rak'ah is not a duplicate
//  1  "You rise with Allahu Akbar, and it all comes back." → PUSH-IN; gold; takbir; اللهُ أَكْبَرُ drops in word by word; the light of the
//        qibla lights; on "comes back" his hands fold and an arrow loops round over him  → the takbir starts the rak'ah again
//  2  "Standing. Al-Fatihah. Bowing. Prostration." → one posture per word: standing with hands folded; on "Al-Fatihah" praise rises from him
//        in waves; bowing; down through the sitting into prostration (eased, no overshoot)   → every part returns
//  3  "Same words, because your need for praise, mercy and guidance hasn't ended." → dawn; he rises (sujud → sitting → standing) and opens
//        his hands; on "praise" waves rise, on "mercy" a heart pops up on his left, on "guidance" a compass on his right turns to the light;
//        on "hasn't ended" all three glow                                       → the needs are still there
//  4  "Leaning on Allah isn't used up in a single moment." → hands still open; drops of light fall from the qibla light into his hands, one
//        after another, and keep coming                                         → dependence is never spent
//  5  "Repetition in worship can become a road into depth." → BIG PULL-BACK: the road from his mat lights up toward the far mosque, lamp by
//        lamp; on "depth" the mosque glows                                      → repeating = going further along a road
//  6  "You've changed, so the same verse knocks on another place in your heart." → dusk; push back in; on "changed" his posture drops and a
//        small cloud gathers over him; a large heart beside him shows a dim old mark; on "knocks" a light flies from the qibla light and knocks
//        the heart at a new spot (ring), on "another place" that spot lights; he straightens  → same words, new place
//  7  "In your next prayer, if thoughts slip in, each Allahu Akbar is a way back." → night; hands folded; on "thoughts" three bubbles slip in
//        (phone, bill, chat), his head turns to them and the compass needle swings off the light; on "Allahu Akbar" takbir, the bubbles pop,
//        the needle snaps back; on "way back" hands fold again and an arrow curves back to the mat  → the takbir recovers direction
//  8  "Don't wait for a prayer where your focus never breaks." → dawn; a clock bubble on "wait"; on "focus" a grey chain runs from his head
//        to the light; on "breaks" it snaps and its links fall; the clock pops away   → breaks happen; don't wait for a perfect prayer
//  9  "Allahu Akbar. Back to the foundation of the prayer." → PUSH-IN #2; gold; takbir; the phrase large; on "Back" a golden thread draws
//        from his heart to the light (where the chain broke); on "foundation" the mat glows and a ring spreads under him
// 10  LAST LINE "The heart will wander. The return itself is worship." → dawn; the line types in large; on "wander" his heart floats out of
//        his chest; on "return" it flies back along a curve; on "worship" hand on chest, the heart glows
// 11  "One phrase from your prayer, every day." + book line → he walks back along the road, turns, and walks right again; the last frames
//        are the frame-0 picture (walking right toward the mat, no text) for a seamless loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const PHRASE = ((PH as any).takbir.ar as string).split(' ');   // trackb/phrases.json only

const AR = [
  'الركعةُ الثانية تبدو نسخةً من الأولى. لكنها ليست كذلك.', 'تقومُ بالتكبير، فيعودُ كلُّ شيء.', 'القيام. الفاتحة. الركوع. السجود.',
  'الكلماتُ نفسُها، لأن حاجتك إلى الحمد والرحمة والهداية لم تنتهِ.', 'والاعتمادُ على الله لا ينفدُ في لحظةٍ واحدة.',
  'التكرارُ في العبادة قد يصيرُ طريقًا إلى العمق.', 'لقد تغيّرتَ، فتطرقُ الآيةُ نفسُها موضعًا آخر في قلبك.',
  'في صلاتك القادمة، إذا تسلّلت الأفكار، فكلُّ تكبيرةٍ طريقُ عودة.', 'لا تنتظر صلاةً لا ينقطعُ فيها تركيزُك.',
  'عودةٌ إلى أساس الصلاة.', '', 'كلَّ يوم، عبارةٌ من صلاتك.',
];
const KEY_EN = [['copy', 'isn'], ['allahu', 'akbar'], ['alfat', 'prostration'], ['need', 'mercy'], ['single'], ['road', 'depth'],
  ['changed', 'another'], ['thoughts', 'allahu', 'akbar'], ['wait', 'breaks'], ['allahu', 'akbar', 'foundation'], [], ['every', 'day']];
const KEY_AR = [['نسخةً', 'ليست'], ['بالتكبير', 'يعودُ'], ['الفاتحة', 'السجود'], ['حاجتك', 'الرحمة'], ['لا ينفدُ'], ['طريقًا إلى العمق'],
  ['تغيّرتَ', 'موضعًا آخر'], ['تكبيرةٍ', 'طريقُ عودة'], ['لا تنتظر', 'ينقطعُ'], ['أساس الصلاة'], [], ['كلَّ يوم']];

const HS = 1.35;
const X = {start: 0, mat: 420, copy: -170, mosque: 2900};
const LIGHT = [900, GROUND - 640] as const;
const LAMPS = [1250, 1650, 2050, 2450];

// poses
const STAND: Pose = P.stand;
const LOOK: Pose = {...P.lookup, head: -24};
const FOLD: Pose = P.folded;
const RUKU: Pose = P.ruku;
const SUJUD: Pose = P.sujud;
const DUA: Pose = P.dua;
const SMALL: Pose = {...P.small, head: 22};
const CHEST: Pose = {...P.proud, head: -10};
// takbir with the left forearm written as 188° (= -172°), so the hands travel up in front and come down to the chest in front (B21)
const TAKB: Pose = {...P.takbir, aL: [-118, 188]};
const T = {
  copy0: wt(0, 'copy'), isnt0: wt(0, 'isnt'),
  rise1: wt(1, 'rise'), allahu1: wt(1, 'allahu'), akbar1: wt(1, 'akbar'), comes1: wt(1, 'comes'),
  stand2: wt(2, 'standing'), fat2: wt(2, 'al-fatihah'), bow2: wt(2, 'bowing'), pros2: wt(2, 'prostration'),
  words3: wt(3, 'words'), need3: wt(3, 'need'), praise3: wt(3, 'praise'), mercy3: wt(3, 'mercy'), guid3: wt(3, 'guidance'), ended3: wt(3, 'hasnt'),
  lean4: wt(4, 'leaning'), allah4: wt(4, 'allah'),
  road5: wt(5, 'road'), depth5: wt(5, 'depth'),
  changed6: wt(6, 'changed'), verse6: wt(6, 'verse'), knocks6: wt(6, 'knocks'), another6: wt(6, 'another'), heart6: wt(6, 'heart'),
  thoughts7: wt(7, 'thoughts'), slip7: wt(7, 'slip'), allahu7: wt(7, 'allahu'), akbar7: wt(7, 'akbar'), way7: wt(7, 'way'), back7: wt(7, 'back'),
  wait8: wt(8, 'wait'), focus8: wt(8, 'focus'), breaks8: wt(8, 'breaks'),
  allahu9: wt(9, 'allahu'), akbar9: wt(9, 'akbar'), back9: wt(9, 'back'), found9: wt(9, 'foundation'),
  heart10: wt(10, 'heart'), wander10: wt(10, 'wander'), return10: wt(10, 'return'), worship10: wt(10, 'worship'),
};
const HOOKW = 3.2;                                         // hook walk: 0 → 420 with an ease-out; speed at frame 0 = the final walk's speed
const FINALV = (2 * (X.mat - X.start)) / HOOKW;
const WALK11 = [ST[11] + 0.05, TOTAL - 2.0] as const;      // back along the road
const EDGE = -388;                                         // two full strides from 0, so the legs loop too
const TURN11 = TOTAL - (X.start - EDGE) / FINALV;          // final walk: edge → start, constant speed, ends at x = 0 (loop)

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
const hookX = (t: number) => {const u = clamp(t / HOOKW); return X.start + (X.mat - X.start) * (1 - (1 - u) * (1 - u));};
const heroRaw = (t: number): Hero => {
  let x = X.mat, pose: Pose = STAND, flip = false, s = HS;
  if (t < ST[1] - 0.2) {   // 0: walking from frame 0 onto the mat; looks back at the copy as it is struck
    x = hookX(t);
    if (t < HOOKW) pose = walkByDistance(STAND, x - X.start, HS, clamp((HOOKW - t) / 0.6));
    if (t > T.isnt0 - 0.1) {pose = settle(STAND, {...STAND, head: -6}, t, T.isnt0 - 0.1, 0.4); flip = true;}
  } else if (t < ST[3]) {   // 1–2: takbir; hands folded; standing, al-Fatihah, bowing, down through the sitting into sujud
    pose = settle({...STAND, head: -6}, STAND, t, ST[1] - 0.2, 0.3);
    if (t > T.rise1 - 0.05) pose = ease(STAND, TAKB, t, T.rise1 - 0.05, 0.45);
    if (t > T.comes1 - 0.2) pose = ease(TAKB, FOLD, t, T.comes1 - 0.2, 0.55);
    if (t > T.fat2 - 0.1) pose = ease(FOLD, {...FOLD, head: 2}, t, T.fat2 - 0.1, 0.4);
    if (t > T.bow2 - 0.25) pose = ease({...FOLD, head: 2}, RUKU, t, T.bow2 - 0.25, 0.55);
    if (t > T.pros2 - 0.3) pose = ease(RUKU, JALSA, t, T.pros2 - 0.3, 0.5);
    if (t > T.pros2 + 0.2) pose = ease(JALSA, SUJUD, t, T.pros2 + 0.2, 0.5);
  } else if (t < ST[5] - 0.1) {   // 3–4: rises (sujud → sitting → standing); hands open; stays open while the light falls
    pose = SUJUD;
    if (t > T.words3 - 0.3) pose = ease(SUJUD, JALSA, t, T.words3 - 0.3, 0.5);
    if (t > T.words3 + 0.2) pose = ease(JALSA, STAND, t, T.words3 + 0.2, 0.55);
    if (t > T.need3 - 0.25) pose = settle(STAND, DUA, t, T.need3 - 0.25, 0.5);
    if (t > T.allah4 - 0.2) pose = settle(DUA, {...DUA, head: -22}, t, T.allah4 - 0.2, 0.5);
  } else if (t < ST[6] - 0.1) {   // 5: lowers his hands and looks along the road
    pose = settle({...DUA, head: -22}, {...STAND, head: -8}, t, ST[5] - 0.1, 0.5);
  } else if (t < ST[7] - 0.15) {   // 6: his posture drops on "changed"; straightens when the knock lands
    pose = {...STAND, head: -8};
    if (t > T.changed6 - 0.15) pose = settle(pose, SMALL, t, T.changed6 - 0.15, 0.55);
    if (t > T.another6 - 0.1) pose = settle(SMALL, LOOK, t, T.another6 - 0.1, 0.5);
    if (t > T.heart6 + 0.1) pose = settle(LOOK, STAND, t, T.heart6 + 0.1, 0.45);
  } else if (t < ST[10] - 0.1) {   // 7–9: the prayer at night: folded; pulled by thoughts; takbir; folded; takbir again; folded
    pose = ease(STAND, FOLD, t, ST[7] - 0.15, 0.5);
    const pull = k(t, T.thoughts7 - 0.1, 0.6, inOut) * (1 - k(t, T.allahu7 - 0.15, 0.4, inOut));
    pose = {...pose, head: mix(pose.head, 34, pull), lean: mix(pose.lean, -6, pull)};
    if (t > T.allahu7 - 0.15) pose = ease(pose, TAKB, t, T.allahu7 - 0.15, 0.45);
    if (t > T.way7 - 0.2) pose = ease(TAKB, FOLD, t, T.way7 - 0.2, 0.55);
    if (t > T.allahu9 - 0.2) pose = ease(FOLD, TAKB, t, T.allahu9 - 0.2, 0.45);
    if (t > T.back9 - 0.25) pose = ease(TAKB, FOLD, t, T.back9 - 0.25, 0.55);
  } else if (t < WALK11[0]) {   // 10: stands; hand on chest on "worship"
    pose = ease(FOLD, STAND, t, ST[10] - 0.1, 0.5);
    if (t > T.worship10 - 0.25) pose = settle(STAND, CHEST, t, T.worship10 - 0.25, 0.5);
  } else if (t < TURN11 - 0.12) {   // 11: back along the road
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

// ---------------- camera ----------------
const zl = (a: number, b: number, p: number) => Math.exp(mix(Math.log(a), Math.log(b), p));
type C3 = {x: number; y: number; z: number};
const go = (a: C3, b: C3, p: number): Cam => ({x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), z: zl(a.z, b.z, p)});
const at = (x: number, gy: number, z: number, sy = 1440): C3 => ({x, y: gy - (sy - 960) / z, z});
const hookF = (x: number): C3 => at(x + 300, GROUND, 0.78, 1440);   // the frame-0 framing, relative to him
const HOOKV = hookF(X.start), HOOK2 = at(X.mat + 40, GROUND, 0.8, 1440), PHV = at(X.mat + 70, GROUND, 0.98, 1480);
const POSEV = at(X.mat + 90, GROUND, 0.9, 1450), NEEDV = at(X.mat + 140, GROUND, 0.76, 1440), LEANV = at(X.mat + 200, GROUND, 0.8, 1440);
const WIDE = at(1500, GROUND, 0.32, 1300), CHANGEV = at(X.mat + 170, GROUND, 0.84, 1440), NIGHTV = at(X.mat + 110, GROUND, 0.8, 1440);
const FOCUSV = at(X.mat + 200, GROUND, 0.76, 1440), CLOSE = at(X.mat + 60, GROUND, 1.0, 1480), LASTV = at(X.mat + 40, GROUND, 0.82, 1450);
const pairL = (x: number): C3 => at(x + 120, GROUND, 0.82, 1445);
const camAtT = (t: number): Cam => {
  if (t < ST[1] - 0.3) return go(HOOKV, HOOK2, k(t, 0, ST[1] - 0.3, inOut));
  if (t < ST[2] - 0.2) return go(HOOK2, PHV, k(t, ST[1] - 0.3, 1.2, inOut));                               // PUSH-IN on the takbir
  if (t < ST[3] - 0.1) return go(PHV, POSEV, k(t, ST[2] - 0.2, 1.0, inOut));                               // the rak'ah
  if (t < ST[4] - 0.1) return go(POSEV, NEEDV, k(t, ST[3] - 0.1, 1.2, inOut));                             // the three needs, the light
  if (t < ST[5] - 0.1) return go(NEEDV, LEANV, k(t, ST[4] - 0.1, 1.4, inOut));
  if (t < ST[6] - 0.1) return go(LEANV, WIDE, k(t, ST[5] - 0.1, 1.9, inOut));                              // BIG PULL-BACK: the road
  if (t < ST[7] - 0.1) return go(WIDE, CHANGEV, k(t, ST[6] - 0.1, 1.3, inOut));                            // back in for the knock
  if (t < ST[8] - 0.1) {const c = go(CHANGEV, NIGHTV, k(t, ST[7] - 0.1, 1.0, inOut));                      // a slow uneasy drift at night
    const d = win(t, T.thoughts7, T.allahu7 + 0.2, 0.6, 0.4); return {...c, x: c.x + 24 * d * Math.sin(t * 1.3), y: c.y + 10 * d * Math.sin(t * 0.9)};}
  if (t < ST[9] - 0.2) return go(NIGHTV, FOCUSV, k(t, ST[8] - 0.1, 0.9, inOut));                           // the chain to the light
  if (t < ST[10] - 0.1) return go(FOCUSV, CLOSE, k(t, ST[9] - 0.2, 1.2, inOut));                           // PUSH-IN #2: the callback
  if (t < WALK11[0]) return go(CLOSE, LASTV, k(t, ST[10] - 0.1, 1.0, inOut));
  if (t < TURN11 - 0.2) return go(LASTV, pairL(heroRaw(t).x), k(t, WALK11[0], 0.9, inOut));                // follows him back
  return go(pairL(EDGE), hookF(heroRaw(t).x), k(t, TURN11 - 0.2, 1.0, inOut));                             // into the frame-0 framing
};

// the last line, large (screen space): types in with the voice and stays to the end
const LastLine: React.FC<{t: number; o: number; ink: string; inkAr: string}> = ({t, o, ink, inkAr}) => {
  if (o <= 0.001) return null;
  const ws = L[10].words; const arIn = k(t, T.return10 + 0.1, 0.4);
  const brk = ws.findIndex(([w], n) => n > 0 && /^the$/i.test(w));
  const span = (w: string, s: number, n: number) => {const p = k(t, s - 0.08, 0.2); const key = /wander|return|worship/i.test(w);
    return <span key={n} style={{display: 'inline-block', marginRight: '0.24em', opacity: p, transform: `translateY(${(1 - p) * 18}px)`, color: key ? C.acc : ink}}>{w}</span>;};
  return (
    <div data-qa="text:last" style={{position: 'absolute', left: 60, right: 60, top: 575, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: o}}>
      <div style={{fontFamily: FT.enB, fontSize: 64, lineHeight: 1.14, textAlign: 'center', color: ink, letterSpacing: -1}}>
        <div>{ws.slice(0, brk).map(([w, s], n) => span(w, s, n))}</div>
        <div style={{marginTop: 10}}>{ws.slice(brk).map(([w, s], n) => span(w, s, n + 100))}</div>
      </div>
      <div dir="rtl" lang="ar" style={{fontFamily: FT.arB, fontSize: 48, lineHeight: 1.55, color: inkAr, opacity: arIn, textAlign: 'center'}}>
        سيشرُدُ القلب. و<span style={{color: C.acc}}>العودةُ</span> نفسُها <span style={{color: C.acc}}>عبادة</span>.
      </div>
    </div>
  );
};

export const B22: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second: no text, the frame-0 picture
  const textO = 1 - loopIn;
  const m = moodAt(t, [[0, 'dawn'], [ST[1] - 0.1, 'gold'], [ST[3] - 0.1, 'dawn'], [ST[5] - 0.1, 'gold'], [ST[6] - 0.1, 'dusk'],
    [ST[7] - 0.1, 'night'], [T.allahu7 - 0.1, 'dawn'], [ST[9] - 0.1, 'gold'], [ST[10] - 0.1, 'dawn']]);
  const night = win(t, ST[7] - 0.3, T.allahu7 + 0.1, 0.6, 0.6);
  const cam = camAtT(t);
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const hx = H0.x;
  const speed = Math.hypot(H0.x - Hp.x, H0.y - Hp.y) + Math.abs(H0.pose.lean - Hp.pose.lean) * 0.6 + Math.abs(H0.pose.head - Hp.pose.head) * 0.15;
  const ink = m.ink;
  const wideO = win(t, ST[5], ST[6] + 0.6, 0.6, 0.6);
  const sunPos = [cam.x + 330 / cam.z, cam.y + 140 / cam.z];
  const endFade = 1 - k(t, ST[11] + 0.3, 1.6, inOut);   // the world goes quiet for the loop
  const ch = chestAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const hd = headAt(hx, H0.pose, H0.s, H0.y, H0.flip);
  const rH = handAt(H0, 'R'), lH = handAt(H0, 'L');
  const handsXY = [(rH[0] + lH[0]) / 2, (rH[1] + lH[1]) / 2];

  // 0 the copy: fades in on "copy", walks in step 170 behind him, struck on "isn't", sinks away
  const copyIn = k(t, T.copy0 - 0.25, 0.4, inOut);
  const copyX = k(t, T.isnt0 - 0.05, 0.35, (q) => clamp(q));
  const copyOut = k(t, T.isnt0 + 0.3, 0.6, inOut);
  const copyO = copyIn * (1 - copyOut) * (t < ST[2] ? 1 : 0);
  const cx0 = hookX(Math.min(t, HOOKW)) + X.copy;
  const copyPose = t < HOOKW ? walkByDistance(STAND, cx0 - X.copy - X.start, HS, clamp((HOOKW - t) / 0.6)) : STAND;
  // the light of the qibla
  const lightG = (0.15 * k(t, 0.2, 1.0) + 0.85 * k(t, T.akbar1 - 0.1, 0.6)) * endFade
    * (1 + 0.5 * win(t, T.mercy3 - 0.1, ST[5], 0.3, 0.5) + 0.5 * win(t, T.allahu7, ST[8], 0.2, 0.6) + 0.5 * win(t, T.back9 - 0.1, ST[10] + 0.4, 0.3, 0.6));
  // 1 the arrow looping round on "comes back"
  const loop1 = k(t, T.comes1 - 0.1, 0.6, inOut); const loop1O = 1 - k(t, ST[2] + 0.2, 0.35);
  // 3 the three needs
  const mercyB = outBack(k(t, T.mercy3 - 0.15, 0.4, (q) => clamp(q)));
  const guidB = outBack(k(t, T.guid3 - 0.15, 0.4, (q) => clamp(q)));
  const needsO = 1 - k(t, ST[4] + 0.3, 0.4, inOut);
  const needsGlow = win(t, T.ended3 - 0.1, ST[4] + 0.6, 0.25, 0.4);
  const compA3 = mix(-120, 62, k(t, T.guid3 + 0.15, 0.8, inOut));
  // 4 drops of light falling into his hands, one after another
  const DROP_T0 = T.lean4 - 0.1, DROP_EVERY = 0.55, DROP_FALL = 0.55;
  const dropsOn = t > DROP_T0 && t < ST[5] + 0.3;
  // 5 the road, lamp by lamp
  const roadP = k(t, T.road5 - 0.5, T.depth5 - T.road5 + 0.6, inOut) * (1 - k(t, ST[6] + 0.3, 0.6));
  const lampLit = (n: number) => k(t, T.road5 - 0.4 + n * 0.28, 0.35) * (1 - k(t, ST[6] + 0.3, 0.6));
  const mosqueG = 0.7 * win(t, T.depth5 - 0.1, ST[6] + 0.5, 0.3, 0.6);
  // 6 the cloud, the big heart, the knock
  const cloudO = k(t, T.changed6 - 0.1, 0.5, inOut) * (1 - k(t, T.another6, 0.5, inOut));
  const bigH = outBack(k(t, T.verse6 - 0.2, 0.45, (q) => clamp(q))) * (1 - k(t, ST[7] - 0.2, 0.4, inOut));
  const HX = X.mat + 300, HY = GROUND - 640;
  const knock = k(t, T.knocks6 - 0.35, 0.45, inOut);
  const knockO = t > T.knocks6 - 0.35 && t < T.knocks6 + 0.15 ? 1 : 0;
  const ring6 = k(t, T.knocks6 + 0.05, 0.6); const ringO6 = t > T.knocks6 ? 1 - ring6 : 0;
  const newSpot = k(t, T.another6 - 0.05, 0.4);
  // 7 the wandering thoughts, the compass
  const thought = (n: number) => outBack(k(t, T.thoughts7 - 0.15 + n * 0.25, 0.4, (q) => clamp(q))) * (1 - k(t, T.allahu7 + n * 0.08, 0.3, inOut));
  const slide = (n: number) => 1 - k(t, T.thoughts7 - 0.15 + n * 0.25, 0.6, inOut);
  const compO = win(t, ST[7] + 0.1, ST[8] + 0.2, 0.4, 0.4);
  const wob = k(t, T.thoughts7, 0.9, inOut) * (1 - k(t, T.allahu7 - 0.05, 0.35, (q) => clamp(q)));
  const compA7 = 62 - 150 * wob + 18 * wob * Math.sin(t * 5);
  const arrow7 = k(t, T.way7 - 0.15, 0.6, inOut); const arrow7O = 1 - k(t, ST[8], 0.35);
  // 8 the clock, the chain of focus that breaks
  const clockB = outBack(k(t, T.wait8 - 0.15, 0.4, (q) => clamp(q))) * (1 - k(t, T.breaks8 + 0.2, 0.35));
  const chainP = k(t, T.focus8 - 0.25, 0.5, inOut);
  const chainBr = k(t, T.breaks8 - 0.05, 0.9, (q) => clamp(q));
  // 9 the golden thread back to the light; the foundation glows
  const threadP = k(t, T.back9 - 0.1, 0.6, inOut);
  const threadO = (1 - k(t, ST[10] + 0.6, 0.6)) * endFade;
  const found = win(t, T.found9 - 0.15, ST[10] + 0.6, 0.3, 0.6);
  const ring9 = k(t, T.found9 - 0.05, 0.9); const ringO9 = t > T.found9 - 0.05 ? (1 - ring9) * 0.9 : 0;
  // 10 the heart wanders out and returns
  const out10 = k(t, T.wander10 - 0.15, 0.6, inOut) * (1 - k(t, T.return10 - 0.1, 0.6, inOut));
  const chestH = (t > ST[10] - 0.2 ? k(t, ST[10] - 0.2, 0.4, outBack) : 0) * endFade;
  const hGlow = win(t, T.worship10 - 0.2, TOTAL, 0.3, 0.6);
  const ret10 = k(t, T.return10 - 0.1, 0.6, inOut); const ret10O = t > T.return10 - 0.1 ? 1 - k(t, T.worship10 + 0.2, 0.4) : 0;

  // ---------------- the phrase (screen space) ----------------
  const out1 = k(t, ST[2] + 0.2, 0.45);
  const out9 = k(t, ST[10] - 0.45, 0.4);

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={clamp(1 - night) ** 3 * (1 - wideO * 0.5)} stars={night} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          {/* 5 the road to the mosque (the wide world, seen on the pull-back) */}
          <RoadGlow x0={X.mat + 140} x1={X.mosque - 60} p={roadP} o={endFade} />
          {LAMPS.map((x, n) => <LampPost key={n} x={x} lit={lampLit(n)} t={t + n} s={1.3} ink={C.ink} />)}
          <Mosque x={X.mosque} s={1.1} glow={mosqueG} ink={C.ink} />
          {/* 9 the foundation glows under the mat */}
          {found > 0.01 && <ellipse cx={X.mat} cy={GROUND} rx={230} ry={46} fill={C.sun} opacity={0.75 * found} />}
          {ringO9 > 0.01 && <Ripple x={X.mat} r={120 + 380 * ring9} o={ringO9} sky={false} sw={9} />}
          <Mat x={X.mat} w={280} />
          {/* the light of the qibla */}
          {lightG > 0.01 && <g opacity={clamp(lightG)}>
            <circle cx={LIGHT[0]} cy={LIGHT[1]} r={120} fill={C.sun} opacity={0.35} />
            <circle cx={LIGHT[0]} cy={LIGHT[1]} r={46} fill={C.sun} opacity={0.6} />
            <circle cx={LIGHT[0]} cy={LIGHT[1]} r={30} fill="none" stroke={C.acc} strokeWidth={6} opacity={0.85} />
            <circle cx={LIGHT[0]} cy={LIGHT[1]} r={18} fill={C.white} />
          </g>}
          {/* 0 the copy, struck */}
          {copyO > 0.01 && <g opacity={copyO}>
            <Figure x={cx0} y={GROUND + 120 * copyOut} pose={copyPose} s={HS} c={C.teal} o={0.45} />
            <Cross x={cx0} y={GROUND - 300} r={110} p={copyX} />
          </g>}
          {/* 1 the arrow that loops round */}
          {loop1 > 0.01 && loop1O > 0.01 && <CurveArrow x0={hx - 150} y0={GROUND - 620} x1={hx + 150} y1={GROUND - 600} bow={140} p={loop1} o={loop1O} c={C.acc} sw={9} />}
          {/* 2 al-Fatihah: praise rising */}
          <PraiseWaves x={hx + 20} y={GROUND - 560} t={t} t0={T.fat2 - 0.05} t1={T.bow2 - 0.3} every={0.35} rise={300} life={1.2} c={C.acc} />
          {/* 3 the three needs: praise, mercy, guidance */}
          <PraiseWaves x={hx} y={GROUND - 600} t={t} t0={T.praise3 - 0.1} t1={ST[4]} every={0.45} rise={260} life={1.3} c={C.acc} o={needsO} />
          {mercyB > 0.01 && needsO > 0.01 && <g opacity={needsO}><Heart x={hx - 250} y={GROUND - 660} r={48 * mercyB} glow={0.4 + 0.6 * needsGlow} /></g>}
          {guidB > 0.01 && needsO > 0.01 && <g opacity={needsO} transform={`translate(${hx + 250} ${GROUND - 660}) scale(${guidB}) translate(${-hx - 250} ${-GROUND + 660})`}>
            <Compass x={hx + 250} y={GROUND - 660} r={52} angle={compA3} glow={needsGlow} /></g>}
          {/* 4 drops of light into his hands */}
          {dropsOn && Array.from({length: 8}).map((_, n) => {const t0 = DROP_T0 + n * DROP_EVERY; const p = (t - t0) / DROP_FALL; if (p < 0 || p > 1.3) return null;
            const q = inOut(clamp(p)); const x = mix(LIGHT[0], handsXY[0], q), y = mix(LIGHT[1], handsXY[1] - 20, q); const o = p > 1 ? 1 - (p - 1) / 0.3 : 1;
            return <g key={n} opacity={o * (1 - k(t, ST[5], 0.3))}><circle cx={x} cy={y} r={30} fill={C.sun} opacity={0.6} /><circle cx={x} cy={y} r={12} fill={C.white} /></g>;})}
          {dropsOn && <circle cx={handsXY[0]} cy={handsXY[1] - 20} r={60} fill={C.sun} opacity={0.45 * k(t, DROP_T0 + DROP_FALL, 0.3) * (1 - k(t, ST[5], 0.3))} />}
          {/* 6 the big heart, the old mark, the knock at a new place */}
          {bigH > 0.01 && <g transform={`translate(${HX} ${HY}) scale(${bigH}) translate(${-HX} ${-HY})`}>
            <Heart x={HX} y={HY} r={86} glow={0.3 + 0.5 * newSpot} />
            <circle cx={HX - 34} cy={HY - 30} r={14} fill={C.white} opacity={0.45} />
            <circle cx={HX + 26} cy={HY + 26} r={16 * newSpot} fill={C.white} opacity={0.95} />
          </g>}
          {knockO > 0.01 && <g><circle cx={mix(LIGHT[0], HX + 26, knock)} cy={mix(LIGHT[1], HY + 26, knock)} r={30} fill={C.sun} opacity={0.6} />
            <circle cx={mix(LIGHT[0], HX + 26, knock)} cy={mix(LIGHT[1], HY + 26, knock)} r={13} fill={C.white} /></g>}
          {ringO6 > 0.01 && <circle cx={HX + 26} cy={HY + 26} r={20 + 70 * ring6} fill="none" stroke={C.acc} strokeWidth={7} opacity={ringO6} />}
          {/* 7 the compass */}
          {compO > 0.01 && <Compass x={X.mat + 300} y={GROUND - 640} r={54} angle={compA7} o={compO} glow={0.6 * win(t, T.akbar7, ST[8], 0.2, 0.4)} ink={C.ink} />}
          {arrow7 > 0.01 && arrow7O > 0.01 && <CurveArrow x0={hx - 330} y0={GROUND - 520} x1={hx - 70} y1={GROUND - 140} bow={-60} p={arrow7} o={arrow7O} c={C.acc} sw={9} />}
          {/* 8 the chain of focus, broken */}
          {chainP > 0.01 && t < ST[9] + 0.5 && <Chain x0={hd[0] + 40} y0={hd[1] - 10} x1={LIGHT[0] - 30} y1={LIGHT[1] + 20} bow={-60} p={chainP} broken={chainBr} n={12} />}
          {/* 9 the golden thread back to the light */}
          <Thread x0={ch[0]} y0={ch[1]} x1={LIGHT[0]} y1={LIGHT[1]} p={threadP} glow={0.5 + 0.5 * found} o={threadO} t={t} />
          {/* motion trail */}
          {speed > 7 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={ink} o={0.1} flip={Hpp.flip} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={ink} o={0.22} flip={Hp.flip} />
          </>}
          {/* the hero */}
          <Figure x={hx} y={H0.y} pose={H0.pose} s={H0.s} c={ink} flip={H0.flip} />
          {/* 10 the heart: wanders out, returns */}
          {chestH > 0.01 && <Heart x={ch[0] - 230 * out10} y={ch[1] - 170 * out10 + 18 * out10 * Math.sin(t * 3)} r={15 * chestH * (1 + 0.7 * out10 + 0.5 * hGlow)} glow={0.4 + 0.8 * hGlow} />}
          {ret10 > 0.01 && ret10O > 0.01 && <CurveArrow x0={ch[0] - 250} y0={ch[1] - 200} x1={ch[0] - 30} y1={ch[1] - 20} bow={70} p={ret10} o={ret10O} c={C.acc} sw={8} />}
          {/* 6 the cloud of a changed day */}
          {cloudO > 0.01 && <Cloud x={hd[0] - 10} y={hd[1] - 150} s={0.4} o={cloudO} t={t} />}
          {/* 7 the thoughts slipping in; 8 the clock */}
          {[0, 1, 2].map((n) => {const p = thought(n); if (p < 0.01) return null;
            const bx = [hd[0] - 260, hd[0] - 120, hd[0] + 60][n] - 260 * slide(n), by = [hd[1] - 60, hd[1] - 230, hd[1] - 300][n];
            return <g key={n} transform={`translate(${bx} ${by}) scale(${p}) translate(${-bx} ${-by})`}>
              <Bubble x={bx} y={by} r={58}><Glyph kind={(['phone', 'bill', 'chat'] as const)[n]} s={0.95} /></Bubble></g>;})}
          {clockB > 0.01 && <g transform={`translate(${hd[0] - 160} ${hd[1] - 170}) scale(${clockB}) translate(${-hd[0] + 160} ${-hd[1] + 170})`}>
            <Bubble x={hd[0] - 160} y={hd[1] - 170} r={66}><Glyph kind="clock" s={1.15} /></Bubble></g>}
        </g>
      </svg>

      <PhraseWords words={PHRASE} enter={[T.allahu1 - 0.08, T.akbar1 - 0.08]} t={t} y={700} size={124} glow={0.35} out={out1} o={t > T.allahu1 - 0.3 && t < ST[2] + 1.2 ? 1 : 0} />
      <PhraseWords words={PHRASE} enter={[T.allahu9 - 0.08, T.akbar9 - 0.08]} t={t} y={720} size={136} glow={0.5 + 0.4 * found} out={out9} o={t > T.allahu9 - 0.3 && t < ST[10] + 0.3 ? 1 : 0}
        swell={[0, 0.06 * win(t, T.found9, T.found9 + 0.8, 0.2, 0.4)]} />

      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={textO} size={50} top={300} ink={m.cap} inkAr={m.capAr} hide={(i) => i === 10} />
      <LastLine t={t} o={(t > ST[10] - 0.2 ? 1 : 0) * textO * (1 - k(t, TOTAL - 1.4, 0.6))} ink={m.cap} inkAr={m.capAr} />
      {t > ST[11] - 0.2 && <div data-qa="text:book" style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: k(t, ST[11] - 0.2, 0.4) * textO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
