import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep25.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, CX, GOLDL, CREAM, SLATE, clamp, lerp, inOut, outQuint, k, win, pop, gone,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, ArabicWord, VerseCard, TwoCards, Tag,
  Heart, House, Arrow, Scale, Bubble, Lantern, Gift, Bandage, Shield, Sprout, Plinth, Bridge, Hammer,
  reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 25 · al-ʿadl (العَدْل) — The Mirror Ch.4 p.35–36 ("Beyond Fairness": "Justice gives people what is rightly theirs.
// Kindness goes further by adding generosity, care and grace. We act justly when we return a greeting. We act kindly when we return
// it with something better. We act justly when we do not harm a neighbour. We act kindly when we ask about him, support him and
// stand beside him in difficulty."; 16:90 "Surely, God commands justice and kindness."; "Justice is the foundation upon which a good
// society stands. Kindness is the warmth that makes it worth living in. Justice prevents harm. Kindness actively creates good. Islam
// does not seek only a society whose members avoid wronging one another; it seeks a society in which they help one another.").
// Built on the One Word kit, copied from Ep13_Mudhakkir.tsx (RUNBOOK §5 style lock). GROWTH SPRINT (research/learnings.md): frame 0
// = the picture only (a greeting bubble already flying towards a tilted scale, a dim lantern beside it), no text, no header/series
// line/bar (Chrome renders only on the end card); the hook types in with the voice from 0.1 s; العَدْل arrives at 1.0 s; the hook
// opens on the subject (the returned greeting); the last spoken line is the sendable one ("Return the greeting. Then return it with
// something better.").
// THROUGH-LINE: a greeting and its reply as two speech bubbles on a scale (justice = the reply weighs the same), and a lantern beside
// it (kindness = the warmth). The lantern is dim in the hook ("a second thing"), lights in the verse on "kindness", lights the
// houses of the society, and at the callback the returned greeting carries a gift (something better) while the lantern glows.
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK      0 Returning a greeting is      frame 0: a grey greeting bubble already gliding in from the left towards a dim scale
//                justice. The Qur'an commands that tilts; a dim lantern on the right; RETURNING A GREETING / IS JUSTICE / A SECOND
//                a second thing.              THING types in with the voice; العَدْل at 1.0 s; the bubble lands on the left pan (the
//                                             scale tips), a gold reply flies in to the right pan on "justice" (the scale levels);
//                                             on "second" the lantern flickers (the second thing, not lit yet)
//              1 The first is al-ʿadl:        the hook lifts out; العَدْل rises large; "al-ʿadl · justice", "justice" turns gold
//                justice.
//              2 It gives people what is      the level scale glows with both bubbles on it (each side has its due)
//                rightly theirs.
//  1 VERSE     3–4 God says: 16:90            GOD SAYS; verse card (بِٱلۡعَدۡلِ lights on "justice", وَٱلۡإِحۡسَٰنِ on "kindness"); under it,
//                                             calm: the scale (JUSTICE) lights on "justice", the lantern (KINDNESS) on "kindness"
//                                             (verse window: no music)
//  2 FURTHER   5 Kindness goes further.       KINDNESS / GOES FURTHER: the scale at the left, an arrow runs past it to the lit lantern
//              6 It adds generosity, care     KINDNESS ADDS / GENEROSITY · CARE · GRACE: a gift, a bandage and a heart pop in one by one
//                and grace.                   on their words, each with its tag
//  3 GREETING  7 We act justly when we        WE ACT JUSTLY / RETURN A GREETING: card JUSTLY, a grey greeting and a gold reply of the
//                return a greeting.           same size (lights on "return")
//              8 We act kindly when we        WE ACT KINDLY / SOMETHING BETTER: card KINDLY, the same pair, the reply larger and a gift
//                return it with something     lands on it on "something"; "+" between the cards
//                better.
//  4 NEIGHBOUR 9 We act justly when we do     WE ACT JUSTLY / DO NOT HARM / A NEIGHBOUR: a neighbour's house; a shield pops in front of
//                not harm a neighbour.        it on "harm" (NO HARM)
//           10–11 We act kindly when we ask   WE ACT KINDLY / ASK · SUPPORT / STAND BESIDE HIM: a bubble (ASK), a bandage (SUPPORT) and a
//                about him, support him, and  heart (BESIDE) arrive around the house on their words; the house lights on "difficulty"
//                stand beside him in
//                difficulty.
//  5 HARM/GOOD 12 Justice prevents harm.      JUSTICE / PREVENTS HARM: card JUSTICE with a shield (lights on "prevents")
//             13 Kindness actively creates    KINDNESS / CREATES GOOD: card KINDNESS, a sprout grows on "creates"
//                good.
//  6 SOCIETY 14–15 Justice is the foundation  JUSTICE / THE FOUNDATION: a long plinth marked JUSTICE rises from the ground on
//                upon which a good society    "foundation"; three houses pop onto it on "society"
//                stands.
//           16–17 Kindness is the warmth that KINDNESS / THE WARMTH: the houses' windows light one by one on "warmth", a warm glow
//                makes it worth living in.    rises over the street on "living"
//  7 HELP    18–19 Islam does not seek only a NOT ONLY / NO ONE WRONGS ANOTHER (slate): two houses; a red hammer between them, banned on
//                society whose members avoid  "avoid"
//                wronging one another.
//             20 It seeks a society in which  A SOCIETY WHERE / THEY HELP / ONE ANOTHER: the hammer goes; a bridge builds between the
//                they help one another.       houses, both light on "help", a heart crosses it on "another"
//  8 CALLBACK 21 Return the greeting.         frame 0 returns: the grey greeting lands, the gold reply returns to the other pan, the
//                                             scale levels (RETURN THE GREETING)
//             22 Then return it with          THEN RETURN IT WITH / SOMETHING BETTER: a gift rises over the reply on "something", the
//                something better.            lantern lights fully on "better" (the sendable line, held ~1.7 s)
//    END   23–24                              end card (brand, book, follow line)
// SILENT TEST: two equal bubbles on a level scale = returning a greeting is justice; a dim lantern beside it = there is a second
// thing; scale + lantern lighting under the verse = justice and kindness; arrow past the scale to the lantern = goes further; gift,
// bandage, heart = generosity, care, grace; equal reply vs larger reply with a gift = justly vs kindly; shield before a house, then
// ask/support/beside around it = no harm vs active care; shield vs sprout = prevents harm vs creates good; a plinth under houses,
// then lit windows = foundation and warmth; a banned hammer then a bridge between houses = not only no wrong, but help; the hook
// picture with a gift on the reply and the lantern lit = return it with something better. Each picture belongs to its own line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 25, WORD = 'العَدْل';
const BOUNDS = [ST[3], ST[5], ST[7], ST[9], ST[12], ST[14], ST[18], ST[21]];
const KEYS: Record<number, string> = {1: 'al-‘adl:', 2: 'rightly', 3: 'says:', 4: 'kindness.”', 5: 'further.', 6: 'grace.', 7: 'justly', 8: 'better.',
  9: 'harm', 10: 'kindly', 11: 'beside', 12: 'prevents', 13: 'creates', 14: 'foundation', 15: 'society', 16: 'warmth', 17: 'living',
  18: 'only', 19: 'wronging', 20: 'help', 21: 'greeting.', 22: 'better.'};

// ---------- the hook scene (frame 0, and again at the callback) ----------
const SX = 520, SY = 1075, SS = 340, SU = SS / 200, BS = 150;
/** centre of the bubble resting on pan d (-1 left, 1 right) at tilt (degrees) */
const onPan = (d: number, tilt: number) => {
  const a = tilt * Math.PI / 180, ex = d * 78 * Math.cos(a), ey = -66 + d * 78 * Math.sin(a);
  return [SX + SU * ex, SY + SU * (ey + 60) - 0.37 * BS];
};
const qb = (p0: number[], pc: number[], p1: number[], u: number) => [0, 1].map((i) => (1 - u) ** 2 * p0[i] + 2 * (1 - u) * u * pc[i] + u * u * p1[i]);
const LAN = {x: 920, y: 1010};
const HookScene: React.FC<{t: number; u: number; g: number; lamp: number; gift: number; glow: number; id: string}> = ({t, u, g, lamp, gift, glow, id}) => {
  const landL = u >= 1 ? 1 : 0, landR = g >= 1 ? 1 : 0;
  const tilt = landL ? lerp(-11, 0, clamp((g - 0.85) / 0.15)) : 0;
  const pl = onPan(-1, tilt), pr = onPan(1, tilt);
  const [lx, ly] = landL ? pl : qb([90, 820], [230, 770], pl, u);
  const [rx, ry] = landR ? pr : qb([1010, 790], [860, 740], pr, g);
  const sway = landL ? 0 : 4 * Math.sin(t * 5);
  reg(`scale-${id}`, `scale-${id}`, 'stage', SX - 200, 915, SX + 200, 1235);
  reg(`lb-${id}`, `scale-${id}`, 'stage', lx - 50, ly - 48, lx + 50, ly + 48);
  if (g > 0) reg(`rb-${id}`, `scale-${id}`, 'stage', rx - 50, ry - 48, rx + 50, ry + 48, clamp(g * 4));
  reg(`lamp-${id}`, `lamp-${id}`, 'stage', LAN.x - 75, LAN.y - 115, LAN.x + 75, LAN.y + 95);
  const gs = 110 * Math.min(1.04, gift);
  if (gift > 0) reg(`gift-${id}`, `scale-${id}`, 'stage', rx - gs / 2, ry - 112 - gs / 2, rx + gs / 2, ry - 112 + gs / 2, gift);
  return <>
    <Scale x={SX} y={SY} s={SS} tilt={tilt} o={0.55 + 0.45 * Math.max(landR, glow)} />
    <Bubble x={lx} y={ly + sway} s={BS} tone="slate" glow={0} />
    {g > 0 && <Bubble x={rx} y={ry} s={BS} flip glow={0.3 + 0.7 * glow} o={clamp(g * 4)} />}
    {gift > 0 && <Gift x={rx} y={ry - 112 - 14 * (1 - Math.min(1, gift))} s={gs} lit={gift} />}
    <Lantern x={LAN.x} y={LAN.y} s={225} lit={lamp} o={0.55 + 0.45 * Math.max(lamp, 0.2)} />
  </>;
};

// ---------- 0 hook ----------
const SlotHook: React.FC<{t: number}> = ({t}) => {
  const tJ = wt(0, 'justice');
  const u = lerp(0.16, 1, inOut(t / 1.05));
  const g = t < 1.15 ? 0 : inOut((t - 1.15) / (tJ + 0.1 - 1.15));
  const flick = win(t, wt(0, 'second') - 0.1, ST[1] - 0.2, 0.15, 0.3) * (0.25 + 0.1 * Math.sin(t * 22));
  const rise = inOut((t - ST[1] + 0.05) / 0.55), aOut = gone(t, ST[3] - 0.08);
  const tr = outQuint((t - wt(1, 'al') + 0.1) / 0.4), hi = clamp((t - wt(1, 'justice') + 0.1) / 0.2);
  const glow = win(t, ST[2] - 0.05, ST[3] + 0.5, 0.3, 0.4);
  reg('translit', 'translit', 'head', 240, 632, 840, 700, tr * (1 - aOut));
  return <AbsoluteFill>
    <Head t={t} id="h0" lines={[{text: 'RETURNING A GREETING', at: 0.1}, {text: 'IS JUSTICE', big: true, at: tJ - 0.15}, {text: 'A SECOND THING', at: wt(0, 'second') - 0.15}]}
      tin={0.1} tout={ST[1] - 0.12} />
    <div style={{opacity: 1 - aOut, transform: `translateY(${-30 * aOut}px)`}}>
      <ArabicWord word={WORD} y={lerp(690, 410, rise)} size={lerp(64, 140, rise)} o={k(t, 1.0, 0.35) * (1 - aOut)} zoom={k(t, wt(1, 'al'), 0.8)} />
      {tr > 0 && <div style={{position: 'absolute', left: 0, top: 632, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
        <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>al-‘adl · <span style={hi > 0.5 ? {color: GOLDL} : {}}>justice</span></span>
      </div>}
    </div>
    <HookScene t={t} u={u} g={g} lamp={flick} gift={0} glow={glow} id="hook" />
  </AbsoluteFill>;
};

// ---------- 1 the verse ----------
const ex = EX as any;
const SlotVerse: React.FC<{t: number}> = ({t}) => {
  const sc = pop(t, ST[4] + 0.1), ln = pop(t, ST[4] + 0.3);
  const onJ = clamp((t - wt(4, 'justice')) / 0.4), onK = clamp((t - wt(4, 'kindness')) / 0.4);
  if (sc > 0) reg('v-scale', 'v-scale', 'stage', 180, 880, 420, 1130, sc);
  if (ln > 0) reg('v-lamp', 'v-lamp', 'stage', 660, 880, 900, 1130, ln);
  return <AbsoluteFill>
    <Head t={t} id="v" lines={[{text: 'GOD SAYS', big: true}]} tin={ST[3] - 0.02} tout={ST[4] - 0.3} />
    <VerseCard t={t} t0={ST[4] - 0.1} t1={1e9} refTxt={'SURAH AL-NAHL  ·  16:90'} ar={ex['16:90']}
      hlT={[[3, wt(4, 'justice') - 0.05], [4, wt(4, 'kindness') - 0.05]]} en={['“Surely, God commands', 'justice and kindness.”']} fs={64} />
    <Scale x={300} y={1010} s={230 * Math.min(1.04, sc)} o={(0.45 + 0.55 * onJ) * clamp(sc * 2)} />
    <Lantern x={780} y={1005} s={200 * Math.min(1.04, ln)} o={clamp(ln * 2)} lit={onK} />
    <Tag x={300} y={1160} o={sc} text="JUSTICE" c={onJ > 0.5 ? GOLDL : CREAM} />
    <Tag x={780} y={1160} o={ln} text="KINDNESS" c={onK > 0.5 ? GOLDL : CREAM} />
  </AbsoluteFill>;
};

// ---------- 2 further: generosity, care, grace ----------
const X3 = [200, 540, 880];
const SlotFurther: React.FC<{t: number}> = ({t}) => {
  const a = pop(t, ST[5] - 0.05), out = gone(t, ST[6] - 0.05), ar = clamp((t - wt(5, 'goes') + 0.05) / 0.7), lamp = pop(t, wt(5, 'further') - 0.1);
  const items = [wt(6, 'generosity'), wt(6, 'care'), wt(6, 'grace')].map((w) => pop(t, w - 0.12));
  return <AbsoluteFill>
    <Head t={t} id="f0" lines={[{text: 'KINDNESS'}, {text: 'GOES FURTHER', big: true, at: wt(5, 'goes') - 0.12}]} tin={ST[5] - 0.02} tout={ST[6] - 0.14} />
    <Head t={t} id="f1" lines={[{text: 'GENEROSITY', big: true, at: wt(6, 'generosity') - 0.12}, {text: 'CARE · GRACE', big: true, at: wt(6, 'care') - 0.12}]} tin={ST[6] - 0.02} />
    {out < 1 && <div style={{opacity: 1 - out, transform: `translateY(${-40 * out}px)`}}>
      {(() => {reg('f-scale', 'f-scale', 'stage', 110, 890, 350, 1140, a * (1 - out)); if (lamp > 0) reg('f-lamp', 'f-lamp', 'stage', 760, 880, 980, 1120, lamp * (1 - out)); return null;})()}
      <Scale x={230} y={1020} s={230 * Math.min(1.04, a)} o={clamp(a * 2)} />
      <Tag x={230} y={1160} o={a} text="JUSTICE" c={CREAM} />
      <Arrow x0={370} y0={985} cx={560} cy={900} x1={740} y1={985} p={ar} w={11} />
      <Lantern x={870} y={1005} s={210 * Math.min(1.04, lamp)} o={clamp(lamp * 2)} lit={lamp} />
      <Tag x={870} y={1160} o={lamp} text="KINDNESS" />
    </div>}
    {items.map((p, i) => {if (p <= 0) return null; const x = X3[i], s = 180 * Math.min(1.04, p);
      reg(`f-it${i}`, `f-it${i}`, 'stage', x - 110, 900, x + 110, 1130, p);
      return <React.Fragment key={i}>
        {i === 0 && <Gift x={x} y={1000} s={s} lit={0.6} />}
        {i === 1 && <Bandage x={x} y={1000} s={s} />}
        {i === 2 && <Heart x={x} y={1000} s={s * 0.85} glow={0.7} />}
        <Tag x={x} y={1150} o={p} text={['GENEROSITY', 'CARE', 'GRACE'][i]} />
      </React.Fragment>;})}
  </AbsoluteFill>;
};

// ---------- 3 the greeting: justly / kindly ----------
const Pair: React.FC<{s: number; big?: number; gift?: number; lit: number}> = ({s, big = 0, gift = 0, lit}) => {
  const b = s * 0.6, r = b * (1 + 0.3 * big);
  return <>
    <Bubble x={-58} y={-40} s={b} tone="slate" glow={0} />
    <Bubble x={58} y={46} s={r} flip glow={0.2 + 0.6 * lit} />
    {gift > 0 && <Gift x={64} y={46 - r * 0.55 - 34 + 12 * (1 - Math.min(1, gift))} s={86 * Math.min(1.04, gift)} lit={gift} />}
  </>;
};
const SlotGreeting: React.FC<{t: number}> = ({t}) => {
  const big = inOut((t - wt(8, 'return') + 0.1) / 0.5), gift = pop(t, wt(8, 'something') - 0.1);
  return <AbsoluteFill>
    <Head t={t} id="g0" lines={[{text: 'WE ACT JUSTLY'}, {text: 'RETURN A GREETING', big: true, at: wt(7, 'return') - 0.12}]} tin={ST[7] - 0.02} tout={ST[8] - 0.14} />
    <Head t={t} id="g1" lines={[{text: 'WE ACT KINDLY'}, {text: 'SOMETHING BETTER', big: true, at: wt(8, 'something') - 0.12}]} tin={ST[8] - 0.02} />
    <TwoCards t={t} y={790} h={440} or={ST[8] + 0.1} orText="+"
      a={{label: 'JUSTLY', tin: ST[7] + 0.15, lit: [wt(7, 'return') - 0.1, ST[8] + 0.1], prop: (s, lit) => <Pair s={s} lit={lit} />}}
      b={{label: 'KINDLY', tin: ST[8] + 0.05, lit: [wt(8, 'better') - 0.1, 1e9], prop: (s, lit) => <Pair s={s} lit={lit} big={big} gift={gift} />}} />
  </AbsoluteFill>;
};

// ---------- 4 the neighbour ----------
const HN = {x: 540, y: 1060};
const SlotNeighbour: React.FC<{t: number}> = ({t}) => {
  const h = pop(t, ST[9] + 0.05), sh = pop(t, wt(9, 'harm') - 0.12), shOut = gone(t, ST[10] + 0.1);
  const ask = pop(t, wt(10, 'ask') - 0.12), sup = pop(t, wt(11, 'support') - 0.12), bes = pop(t, wt(11, 'stand') - 0.12);
  const lit = clamp((t - wt(11, 'difficulty') + 0.1) / 0.35);
  if (h > 0) reg('n-house', 'n-house', 'stage', HN.x - 95, HN.y - 125, HN.x + 95, HN.y + 115, h);
  if (sh > 0 && shOut < 1) reg('n-shield', 'n-shield', 'stage', 140, 950, 320, 1190, sh * (1 - shOut));
  const spots: [number, number, number, string][] = [[200, 900, ask, 'ASK'], [880, 900, sup, 'SUPPORT'], [880, 1125, bes, 'BESIDE']];
  return <AbsoluteFill>
    <Head t={t} id="n0" lines={[{text: 'WE ACT JUSTLY'}, {text: 'DO NOT HARM', big: true, at: wt(9, 'harm') - 0.15}, {text: 'A NEIGHBOUR', at: wt(9, 'neighbour') - 0.12}]}
      tin={ST[9] - 0.02} tout={ST[10] - 0.14} />
    <Head t={t} id="n1" lines={[{text: 'WE ACT KINDLY'}, {text: 'ASK · SUPPORT', big: true, at: wt(10, 'ask') - 0.12}, {text: 'STAND BESIDE HIM', at: wt(11, 'stand') - 0.12}]}
      tin={ST[10] - 0.02} />
    <House x={HN.x} y={HN.y} s={260 * Math.min(1.04, h)} o={clamp(h * 2)} tone="sand" lit={lit} glow={0.6 * lit} />
    {shOut < 1 && <div style={{opacity: 1 - shOut}}>
      <Shield x={230} y={1050} s={170 * Math.min(1.04, sh)} o={clamp(sh * 2)} />
      <Tag x={230} y={1150} o={sh} text="NO HARM" group="n-shield" />
    </div>}
    {spots.map(([x, y, p, label], i) => {if (p <= 0) return null; const s = 140 * Math.min(1.04, p);
      reg(`n-s${i}`, `n-s${i}`, 'stage', x - 90, y - 75, x + 90, y + 115, p);
      return <React.Fragment key={i}>
        {i === 0 && <Bubble x={x} y={y} s={s} glow={0.4} />}
        {i === 1 && <Bandage x={x} y={y} s={s} />}
        {i === 2 && <Heart x={x} y={y} s={s * 0.8} glow={0.5 + 0.5 * lit} />}
        <Tag x={x} y={y + 74} o={p} text={label} group={`n-s${i}`} />
      </React.Fragment>;})}
  </AbsoluteFill>;
};

// ---------- 5 prevents harm / creates good ----------
const SlotHarmGood: React.FC<{t: number}> = ({t}) => {
  const grow = clamp((t - wt(13, 'creates') + 0.2) / 0.9);
  return <AbsoluteFill>
    <Head t={t} id="hg0" lines={[{text: 'JUSTICE'}, {text: 'PREVENTS HARM', big: true, at: wt(12, 'prevents') - 0.12}]} tin={ST[12] - 0.02} tout={ST[13] - 0.14} />
    <Head t={t} id="hg1" lines={[{text: 'KINDNESS'}, {text: 'CREATES GOOD', big: true, at: wt(13, 'creates') - 0.12}]} tin={ST[13] - 0.02} />
    <TwoCards t={t} y={790} h={440}
      a={{label: 'JUSTICE', tin: ST[12] + 0.05, lit: [wt(12, 'prevents') - 0.05, ST[13] + 0.1], prop: (s, lit) => <Shield x={0} y={0} s={s * 0.95} glow={0.2 + 0.6 * lit} />}}
      b={{label: 'KINDNESS', tin: ST[13] + 0.02, lit: [wt(13, 'creates') - 0.05, 1e9], prop: (s) => <Sprout x={0} y={70} s={s * 1.25} p={grow} />}} />
  </AbsoluteFill>;
};

// ---------- 6 the society: foundation and warmth ----------
const HX = [250, 540, 830], GROUND = 1240, PH = 78;
const SlotSociety: React.FC<{t: number}> = ({t}) => {
  const pl = clamp((t - wt(14, 'foundation') + 0.25) / 0.6);
  const hs = HX.map((_, i) => pop(t, wt(15, 'society') - 0.15 + 0.12 * i));
  const lt = HX.map((_, i) => clamp((t - wt(16, 'warmth') + 0.1 - 0.25 * i) / 0.3));
  const warm = clamp((t - wt(17, 'living') + 0.2) / 0.8);
  if (pl > 0) reg('s-plinth', 's-plinth', 'stage', 90, GROUND - PH, 990, GROUND, pl);
  return <AbsoluteFill>
    <Head t={t} id="so0" lines={[{text: 'JUSTICE'}, {text: 'THE FOUNDATION', big: true, at: wt(14, 'foundation') - 0.12}]} tin={ST[14] - 0.02} tout={ST[16] - 0.14} />
    <Head t={t} id="so1" lines={[{text: 'KINDNESS'}, {text: 'THE WARMTH', big: true, at: wt(16, 'warmth') - 0.12}]} tin={ST[16] - 0.02} />
    {warm > 0 && <div style={{position: 'absolute', left: 40, top: 760, width: 1000, height: 420, borderRadius: '50%', opacity: 0.8 * warm,
      background: 'radial-gradient(closest-side, rgba(241,208,138,.30), rgba(241,208,138,.08) 60%, rgba(241,208,138,0))'}} />}
    <Plinth x={CX} y={GROUND} w={900} h={PH} p={pl} label="JUSTICE" />
    {HX.map((x, i) => {const o = hs[i]; if (o <= 0) return null; const s = 220 * Math.min(1.04, o), y = GROUND - PH - 0.44 * 220;
      reg(`s-h${i}`, `s-h${i}`, 'stage', x - 80, y - 105, x + 80, GROUND - PH - 2, o);
      return <House key={i} x={x} y={y} s={s} o={clamp(o * 2)} roof={(['gable', 'flat', 'vault'] as const)[i]} tone={(['sand', 'gold', 'slate'] as const)[i]}
        lit={lt[i]} glow={0.3 * lt[i] + 0.4 * warm} />;})}
  </AbsoluteFill>;
};

// ---------- 7 not only no wrong: help one another ----------
const H2 = [230, 850], HY = 1080;
const SlotHelp: React.FC<{t: number}> = ({t}) => {
  const hs = H2.map((_, i) => pop(t, ST[18] + 0.05 + 0.12 * i));
  const hm = pop(t, wt(19, 'avoid') - 0.3), ban = outQuint((t - wt(19, 'avoid') - 0.1) / 0.4), hOut = gone(t, ST[20] + 0.1);
  const br = clamp((t - wt(20, 'seeks') + 0.1) / 1.2), lit = clamp((t - wt(20, 'help') + 0.1) / 0.35);
  const cross = inOut((t - wt(20, 'another') + 0.2) / 1.2);
  H2.forEach((x, i) => {if (hs[i] > 0) reg(`h-h${i}`, `h-h${i}`, 'stage', x - 95, HY - 120, x + 95, HY + 112, hs[i]);});
  if (hm > 0 && hOut < 1) reg('h-ham', 'h-ham', 'stage', 430, 960, 650, 1180, hm * (1 - hOut));
  return <AbsoluteFill>
    <Head t={t} id="hp0" lines={[{text: 'NOT ONLY'}, {text: 'NO ONE WRONGS', big: true, c: 'slate', at: wt(19, 'avoid') - 0.12}, {text: 'ANOTHER', c: 'slate', at: wt(19, 'one') - 0.1}]}
      tin={ST[18] - 0.02} tout={ST[20] - 0.14} />
    <Head t={t} id="hp1" lines={[{text: 'A SOCIETY WHERE'}, {text: 'THEY HELP', big: true, at: wt(20, 'help') - 0.15}, {text: 'ONE ANOTHER', at: wt(20, 'one') - 0.1}]}
      tin={ST[20] - 0.02} />
    {H2.map((x, i) => hs[i] > 0 && <House key={i} x={x} y={HY} s={250 * Math.min(1.04, hs[i])} o={clamp(hs[i] * 2)} tone={i ? 'slate' : 'sand'} roof={i ? 'flat' : 'gable'}
      lit={lit} glow={0.5 * lit} />)}
    {hOut < 1 && <div style={{opacity: 1 - hOut}}>
      <Hammer x={540} y={1070} s={170 * Math.min(1.04, hm)} o={clamp(hm * 2)} red rot={-20} />
      <Mark kind="ban" x={540} y={1070} size={210} p={ban} sw={13} />
    </div>}
    {br > 0 && (() => {reg('h-bridge', 'h-bridge', 'stage', 355, 1050, 725, 1170, br); return null;})()}
    {br > 0 && <Bridge x={540} y={1112} s={380} p={br} glow={0.2 + 0.6 * lit} />}
    {cross > 0 && cross < 1 && <Heart x={lerp(340, 740, cross)} y={1095 - 30 * Math.sin(cross * Math.PI)} s={64} glow={0.8} />}
  </AbsoluteFill>;
};

// ---------- 8 callback ----------
const SlotCallback: React.FC<{t: number}> = ({t}) => {
  const t0 = ST[21], tR = wt(21, 'return'), tG = wt(21, 'greeting') + 0.15;
  const u = inOut((t - t0 + 0.15) / (tR - t0 + 0.5));
  const g = t < tR ? 0 : inOut((t - tR) / (tG - tR));
  const gift = pop(t, wt(22, 'something') - 0.1), lamp = clamp((t - wt(22, 'better') + 0.1) / 0.5);
  return <AbsoluteFill>
    <Head t={t} id="c0" lines={[{text: 'RETURN', big: true}, {text: 'THE GREETING', at: wt(21, 'greeting') - 0.12}]} tin={ST[21] - 0.02} tout={ST[22] - 0.14} />
    <Head t={t} id="c1" lines={[{text: 'THEN RETURN IT WITH'}, {text: 'SOMETHING BETTER', big: true, at: wt(22, 'something') - 0.12}]}
      tin={ST[22] - 0.02} />
    <HookScene t={t} u={u} g={g} lamp={lamp} gift={gift} glow={lamp} id="cb" />
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotVerse, SlotFurther, SlotGreeting, SlotNeighbour, SlotHarmGood, SlotSociety, SlotHelp, SlotCallback];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  if (!noEnd) qaBegin();
  return <AbsoluteFill>
    <Background t={t} dim={0} />
    {t < VEND + 0.35 && <>
      <div style={{opacity: 1 - gone(t, VEND + 0.15)}}><Strip t={t} bounds={BOUNDS} slots={SLOTS} /></div>
      <Captions t={t} LINES={LINES} vend={VEND} keys={KEYS} from={1} to={22} />
      <Chrome n={N} t={t} vend={VEND} />
    </>}
    {!noEnd && <EndCard t={t} vend={VEND} followAt={LINES[24].start} n={N} />}
    {!noEnd && <QAReport t={t} skip={stripMoving(t, BOUNDS) || t > VEND - 0.2} />}
  </AbsoluteFill>;
};

export const Ep25: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
