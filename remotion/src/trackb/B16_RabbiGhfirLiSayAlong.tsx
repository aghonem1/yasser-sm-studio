import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from './timeline_b16.json';
import {
  FPS, W, H, GROUND, C, FT, tl, k, win, mix, clamp, inOut, outBack, loadFonts,
  Figure, P, Pose, chestAt, Captions, Heart, Mat,
  moodAt, Sky, Ground, Cam, camTransform, settle, lerpColor,
} from './kit';

// =====================================================================================
// Track B · 16 · رَبِّ اغْفِرْ لِي ، رَبِّ اغْفِرْ لِي — the first SAY-ALONG (RUNBOOK_B "Say-along variant"; learnings GROWTH SPRINT rule 10)
// From "My Prayer" by Yasser Fares, Ch.8 "Between the Two Prostrations: Need for Forgiveness", printed p.46–47
// ("You raise your head with the takbir and sit in stillness. Among the established words are: Rabbi-ghfir li, Rabbi-ghfir li -
// My Lord, forgive me; my Lord, forgive me. … it teaches that you never become independent of forgiveness, even in the heart of
// worship. … The servant rises from prostration asking forgiveness and then returns to prostration again. … The heart does not
// outgrow nearness and the servant does not outgrow another return.")
// The phrase is said exactly as the book writes it: twice, once each reading, no count, no number, no reward. Arabic from
// trackb/phrases.json "jalsa" only. Not Qur'an, but the say-along rule treats the spoken phrase like a verse window: no music under
// it (and none in the silent say-along beat). Growth sprint: frame 0 = the picture, no text; the hook types in with the voice.
// Hook (subject-first: the moment in prayer; 11 words): "Between your two sujuds, you sit in stillness. And you ask." (hookscore 58.4, logged only)
// Last line (sendable, said and shown large): "The heart never outgrows nearness." (p.47)
//
// WORLD: one place, no cuts. The mat at x 540 on the dawn road; nothing else is built, so the say-along stays calm.
// CAMERA: one calm camera, a slow push-in for the whole reel (zoom 1.05 → 1.32, the ground held at screen y ≈ 1450); the last
//   half second eases back to the frame-0 framing (loop).
// MOOD: dawn throughout (one calm mood); warmth comes from a soft light column, the sun and the glow of each word.
//
// STORYBOARD (line → picture → what it says)
//  0  hook → frame 0: he is in sujud on the mat, no text; from 0.05 s he rises (overshoot) and sits back on his heels; on "two sujuds"
//        two faint figures in sujud appear either side of him (he sits BETWEEN them); on "stillness" his breathing almost stops and
//        the two fade; on "ask" his hands open                                   → the moment between the two prostrations
//  1  رَبِّ اغْفِرْ لِي (first reading, slow) → the phrase drops in large, word by word with the voice; under it "Rabbi · ghfir · li"
//        and "My Lord, forgive me", each word lighting as it is said; a soft light column comes down on him; he nods on each word
//                                                                               → say it, and know what you are saying
//  …  pause (1.3 s) → the words settle to a soft glow; he breathes                → room to say it along
//  2  رَبِّ اغْفِرْ لِي (second reading) → each word lights again as it is said (the progress glow; no counter, no beads)
//  …  pause (1.2 s)
//  3  "Even in the heart of worship, you never stop needing forgiveness." → the phrase lifts away; on "worship" he goes back down into
//        sujud; on "forgiveness" light comes down on him and his heart glows        → even here, you still need it (p.46)
//  4  "Say it with me in your next prayer." → he rises and sits, hands open; on "prayer" the phrase returns, resting, under the line;
//        then a silent beat (no voice, no music): it lights word by word, slowly, for the viewer to say                → the invitation
//  5  "The heart never outgrows nearness." → the last line, large, types in with the voice; his heart glows; the light widens
//                                                                               → the line to send (p.47)
//  6  "One phrase from your prayer, every day." + book line → the last line stays; he lowers his hands, then goes down into sujud:
//        the last half second is the frame-0 picture (in sujud on the mat, no text) for a seamless loop
// =====================================================================================

loadFonts();
const {L, ST, wt, TOTAL} = tl(TL);
export {TOTAL, FPS};

const PH = ['رَبِّ', 'اغْفِرْ', 'لِي'];   // trackb/phrases.json: jalsa
const TR = ['Rabbi', 'ghfir', 'li'];
const EN = ['My Lord,', 'forgive', 'me.'];

const AR = [
  'بين سجدتيك، تجلس في سكينة. وتسأل.', '', '',
  'حتى في قلب العبادة، تبقى بحاجة إلى المغفرة.', 'قُلها معي في صلاتك القادمة.',
  'القلبُ لا يستغني عن القُرب أبدًا.', 'كلَّ يوم، عبارةٌ من صلاتك.',
];
const KEY_EN = [['sujuds', 'stillness', 'ask'], [], [], ['worship', 'forgiveness'], ['say', 'next'], ['heart', 'nearness'], ['every', 'day']];
const KEY_AR = [['سجدتيك', 'سكينة', 'وتسأل'], [], [], ['العبادة', 'المغفرة'], ['قُلها'], ['القلبُ', 'القُرب'], ['كلَّ يوم']];

const HS = 1.35;
const X = {mat: 540};

// poses (as B14)
const JALSA: Pose = {lean: 4, head: 10, aL: [30, 62], aR: [36, 68], lL: [86, -88], lR: [90, -86], seat: 1};   // sitting back on the heels
const JDUA: Pose = {...JALSA, head: 2, aL: [40, 112], aR: [52, 122]};                                          // sitting, hands open
const SUJ: Pose = P.sujud;

const T = {
  two: wt(0, 'two'), still: wt(0, 'stillness'), ask: wt(0, 'ask'),
  worship: wt(3, 'worship'), forgive: wt(3, 'forgiveness'), say: wt(4, 'say'), prayer4: wt(4, 'prayer'),
  heart5: wt(5, 'heart'), near: wt(5, 'nearness'),
};
// the readings of the phrase: word start times (two spoken, one silent say-along beat after line 4)
const R1 = L[1].words.map((w) => w[1]), R2 = L[2].words.map((w) => w[1]);
const BEAT0 = L[4].end + 0.05, BEAT1 = ST[5] - 0.2;                           // the silent beat (no voice, no music)
const R3 = [BEAT0 + 0.12, BEAT0 + 0.55, BEAT0 + 0.98];
const DOWN_END = TOTAL - 1.25;                                                  // he goes back down into sujud for the loop

// ---------------- the hero, as a function of time ----------------
type Hero = {x: number; y: number; pose: Pose; s: number};
const nod = (t: number) => {let n = 0; for (const r of [R1, R2]) for (const s of r) {const d = t - s + 0.05; if (d > 0 && d < 0.45) n = Math.max(n, Math.sin((Math.PI * d) / 0.45));} return n;};
const heroRaw = (t: number): Hero => {
  let pose: Pose = SUJ;
  if (t < ST[3]) {   // 0–2: rises from sujud to sit (moving by 0.3 s), hands open on "ask"
    pose = settle(SUJ, JALSA, t, 0.05, 0.75);
    if (t > T.ask - 0.2) pose = settle(JALSA, JDUA, t, T.ask - 0.2, 0.6);
    pose = {...pose, head: pose.head + 7 * nod(t)};
  } else if (t < ST[4] - 0.25) {   // 3: back down into sujud on "worship"
    pose = JDUA;
    if (t > T.worship - 0.35) pose = settle(JDUA, SUJ, t, T.worship - 0.35, 0.8);
  } else if (t < ST[6] + 0.9) {   // 4–5: rises to sit, hands open; head lifts a little on "nearness"
    pose = settle(SUJ, JDUA, t, ST[4] - 0.25, 0.75);
    if (t > T.near - 0.25) pose = settle(JDUA, {...JDUA, head: -6}, t, T.near - 0.25, 0.6);
  } else {   // 6: hands down, then back down into sujud (the frame-0 picture)
    pose = settle({...JDUA, head: -6}, JALSA, t, ST[6] + 0.9, 0.55);
    if (t > DOWN_END) pose = settle(JALSA, SUJ, t, DOWN_END, 0.75);
  }
  const still = win(t, T.still - 0.1, ST[1] - 0.2, 0.3, 0.3);   // "in stillness": the breath almost stops
  const breathe = 0.9 * (1 - 0.8 * still) * Math.sin(t * 1.7) * clamp(t / 0.6) * clamp((TOTAL - t) / 0.6);
  pose = {...pose, lean: pose.lean + breathe};
  return {x: X.mat, y: GROUND, pose, s: HS};
};
const hero = (t: number): Hero => {
  const h = heroRaw(t), lag = heroRaw(t - 0.08);
  return {...h, pose: {...h.pose, head: mix(h.pose.head, lag.pose.head, 0.5)}};   // the head follows a beat late
};

// ---------------- camera: one calm camera, slow push-in ----------------
const at = (x: number, gy: number, z: number, sy = 1450): Cam => ({x, y: gy - (sy - 960) / z, z});
const zAt = (t: number) => Math.exp(mix(Math.log(1.05), Math.log(1.32), inOut(clamp(t / (TOTAL - 0.7)))));
const START = at(X.mat + 70, GROUND, 1.05);
const camAtT = (t: number): Cam => at(X.mat + 70, GROUND, zAt(t));

// light column (world)
const Column: React.FC<{x: number; top: number; bottom: number; w0: number; w1: number; o: number; t: number; id: string}> = ({x, top, bottom, w0, w1, o, t, id}) => o <= 0.001 ? null : (
  <g opacity={o}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4dc" stopOpacity={0} /><stop offset="0.3" stopColor="#fff4dc" stopOpacity={0.55} /><stop offset="1" stopColor="#fff1d2" stopOpacity={0.45} /></linearGradient></defs>
    <path d={`M${x - w0} ${top} L${x + w0} ${top} L${x + w1} ${bottom} L${x - w1} ${bottom} Z`} fill={`url(#${id})`} />
    {Array.from({length: 6}).map((_, n) => {const ph = (t * 0.35 + n / 6) % 1; return <circle key={n} cx={x - w1 * 0.6 + n * w1 * 0.24 + 10 * Math.sin(t + n)} cy={mix(top + 300, bottom - 120, 1 - ph)} r={7} fill={C.white} opacity={Math.sin(Math.PI * ph) * 0.8} />;})}
  </g>
);

// the say-along block: the phrase large (RTL), its transliteration and meaning under it; each word lights as it is said
const lit = (t: number, i: number, readings: number[][], ends: number[]) => {
  let v = 0;
  readings.forEach((r, n) => {const on = k(t, r[i] - 0.06, 0.18); const rest = 1 - 0.6 * k(t, ends[n] + 0.35, 0.7); v = Math.max(v, on * rest);});
  return v;
};
const bumpAt = (t: number, s: number) => {const d = t - s + 0.06; return d > 0 && d < 0.5 ? Math.sin((Math.PI * d) / 0.5) : 0;};
const SayAlong: React.FC<{t: number; o: number; out: number; readings: number[][]; ends: number[]; enter: number[]; y: number}> = ({t, o, out, readings, ends, enter, y}) => {
  if (o <= 0.001) return null;
  const L3 = PH.map((_, i) => lit(t, i, readings, ends));
  const sw = PH.map((_, i) => 0.12 * Math.max(...readings.map((r) => bumpAt(t, r[i]))));
  const row = (toks: string[], size: number, font: string, top: number, base: string, dir: 'ltr' | 'rtl') => (
    <div dir={dir} style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', gap: size * 0.4, opacity: o * (1 - out)}}>
      {toks.map((w, i) => {const p = clamp((t - enter[i]) / 0.35); const l = L3[i];
        return <span key={i} style={{display: 'inline-block', fontFamily: font, fontSize: size, color: l > 0.5 ? C.acc : base, opacity: clamp(p * 2.5) * (0.55 + 0.45 * l),
          transform: `translateY(${(1 - outBack(p)) * 18 - out * 30}px) scale(${1 + sw[i] * 0.6})`}}>{w}</span>;})}
    </div>
  );
  return (
    <>
      {/* the phrase, RTL, word by word (drops in with a small overshoot); each word warms to orange and glows as it is said */}
      <div dir="rtl" lang="ar" style={{position: 'absolute', left: 0, right: 0, top: y - 132 * 0.8, display: 'flex', justifyContent: 'center', gap: 132 * 0.28, opacity: o}}>
        {PH.map((w, i) => {const p = clamp((t - enter[i]) / 0.42); const e = outBack(p); const q = clamp(out * 1.9 - i * 0.3); const l = L3[i];
          return <span key={i} style={{display: 'inline-block', fontFamily: FT.arB, fontSize: 132, lineHeight: 1.6, color: lerpColor('#c7ab8f', C.acc, l), opacity: clamp(p * 2.5) * (1 - q),
            transform: `translateY(${(1 - e) * -70 + q * -40}px) scale(${(0.7 + 0.3 * e) * (1 + sw[i])})`, textShadow: `0 0 ${46 * l}px rgba(243,170,90,${0.75 * l})`}}>{w}</span>;})}
      </div>
      {row(TR, 40, FT.enB, y + 118, C.mute, 'ltr')}
      {row(EN, 50, FT.en, y + 186, C.ink, 'ltr')}
    </>
  );
};

// the last line, large (screen space): types in with the voice and stays to the end
const LastLine: React.FC<{t: number; o: number}> = ({t, o}) => {
  if (o <= 0.001) return null;
  const ws = L[5].words; const arIn = k(t, L[5].words[2][1], 0.4);
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 600, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, opacity: o}}>
      <div style={{fontFamily: FT.enB, fontSize: 84, lineHeight: 1.12, textAlign: 'center', color: C.ink, letterSpacing: -1}}>
        {ws.map(([w, s], n) => {const p = k(t, s - 0.08, 0.2); const key = /heart|nearness/i.test(w);
          return <span key={n} style={{display: 'inline-block', marginRight: '0.24em', opacity: p, transform: `translateY(${(1 - p) * 18}px)`, color: key ? C.acc : C.ink}}>{w}</span>;})}
      </div>
      <div dir="rtl" lang="ar" style={{fontFamily: FT.arB, fontSize: 60, lineHeight: 1.5, color: '#4a4540', opacity: arIn, textAlign: 'center'}}>
        <span style={{color: C.acc}}>القلبُ</span> لا يستغني عن <span style={{color: C.acc}}>القُرب</span> أبدًا.
      </div>
    </div>
  );
};

export const B16: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loopIn = k(t, TOTAL - 0.55, 0.5, inOut);   // the last half second becomes frame 0 (seamless loop, no text)
  const m = moodAt(t, [[0, 'dawn']]);
  let cam = camAtT(t);
  if (loopIn > 0) cam = {x: mix(cam.x, START.x, loopIn), y: mix(cam.y, START.y, loopIn), z: Math.exp(mix(Math.log(cam.z), Math.log(START.z), loopIn))};
  const H0 = hero(t), Hp = hero(t - 1 / 30), Hpp = hero(t - 2 / 30);
  const speed = Math.abs(H0.pose.lean - Hp.pose.lean) * 0.6 + Math.abs(H0.pose.head - Hp.pose.head) * 0.2;
  const chest = chestAt(H0.x, H0.pose, H0.s, H0.y);
  const ink = m.ink;
  const sunPos = [cam.x + 300 / cam.z, cam.y + 120 / cam.z];
  const textO = 1 - loopIn;

  // the two prostrations either side of him (hook)
  const ghost = outBack(k(t, T.two - 0.15, 0.45, (q) => q)) * (1 - k(t, T.still + 0.2, 0.6));
  // light: soft column through both readings; a brighter one on "forgiveness"; a wide warm one for the last line
  const colA = win(t, ST[1] - 0.3, ST[3] - 0.1, 0.5, 0.5) * 0.8;
  const colF = win(t, T.forgive - 0.25, ST[4] + 0.2, 0.3, 0.4);
  const colN = win(t, T.heart5 - 0.2, TOTAL - 0.9, 0.5, 0.6);
  const heartGlow = Math.max(win(t, R1[0], ST[3] - 0.1, 0.4, 0.4) * 0.7, win(t, T.forgive - 0.05, ST[4] + 0.1, 0.3, 0.3), win(t, T.heart5 - 0.05, TOTAL - 0.8, 0.3, 0.4));
  const heartR = 16 + 5 * win(t, T.near - 0.1, TOTAL - 0.8, 0.4, 0.4);

  // the say-along block: readings 1–2 (spoken), then the silent beat
  const blockA = win(t, ST[1] - 0.15, ST[3] - 0.2, 0.15, 0.01);
  const outA = k(t, ST[3] - 0.45, 0.3);
  const blockB = win(t, T.prayer4 - 0.1, BEAT1, 0.3, 0.01) * textO;   // rests under the invitation, then lights in the silent beat
  const outB = k(t, BEAT1 - 0.25, 0.25);
  const endO = k(t, ST[6] - 0.2, 0.4) * textO;

  return (
    <AbsoluteFill style={{background: m.sky1}}>
      <Sky m={m} cam={cam} t={t} sunX={sunPos[0]} sunY={sunPos[1]} sun={0.9 + 0.1 * Math.max(colA, colN)} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <g transform={camTransform(cam)}>
          <Ground m={m} />
          <Column x={X.mat + 40} top={GROUND - 1100} bottom={GROUND} w0={80} w1={230} o={colA} t={t} id="b16ca" />
          <Column x={X.mat + 50} top={GROUND - 1100} bottom={GROUND} w0={95} w1={260} o={colF} t={t} id="b16cf" />
          <Column x={X.mat + 50} top={GROUND - 1200} bottom={GROUND} w0={140} w1={360} o={colN * 0.9} t={t} id="b16cn" />
          <Mat x={X.mat + 60} w={380} />
          {ghost > 0.01 && <>
            <Figure x={X.mat - 330} pose={SUJ} s={HS * 0.92} c={ink} o={0.26 * clamp(ghost)} />
            <Figure x={X.mat + 300} pose={SUJ} s={HS * 0.92} c={ink} o={0.26 * clamp(ghost)} />
          </>}
          {/* motion trail on the fast pose changes */}
          {speed > 3 && <>
            <Figure x={Hpp.x} y={Hpp.y} pose={Hpp.pose} s={Hpp.s} c={ink} o={0.1} />
            <Figure x={Hp.x} y={Hp.y} pose={Hp.pose} s={Hp.s} c={ink} o={0.22} />
          </>}
          <Figure x={H0.x} y={H0.y} pose={H0.pose} s={H0.s} c={ink} />
          {heartGlow > 0.01 && <Heart x={chest[0]} y={chest[1]} r={heartR} o={heartGlow} glow={0.9} />}
        </g>
      </svg>

      <SayAlong t={t} o={blockA} out={outA} readings={[R1, R2]} ends={[L[1].end, L[2].end]} enter={R1.map((e) => e - 0.08)} y={470} />
      <SayAlong t={t} o={blockB} out={outB} readings={[R3]} ends={[R3[2] + 0.35]} enter={PH.map((_, i) => T.prayer4 - 0.1 + i * 0.12)} y={690} />

      <Captions t={t} L={L} ar={AR} keyEn={KEY_EN} keyAr={KEY_AR} o={textO} size={50} top={300} ink={m.cap} inkAr={m.capAr}
        hide={(i) => i === 1 || i === 2 || i === 5} />
      <LastLine t={t} o={(t > ST[5] - 0.2 ? 1 : 0) * textO} />
      {endO > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1488, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 2, color: m.ink, opacity: endO * 0.75}}>
        From the book <span style={{fontFamily: FT.enB}}>My Prayer</span> · Yasser Fares</div>}
    </AbsoluteFill>
  );
};
