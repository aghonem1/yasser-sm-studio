import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep26.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, GOLDL, CREAM, clamp, lerp, inOut, outQuint, k, win, pop, gone,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, ArabicWord, VerseCard, TwoCards, Tag,
  Bubble, Bulb, Shield, Scale, Hammer, Person, Crown, LabelTag, Eraser,
  reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 26 · karramnā (كَرَّمْنَا) — The Mirror Ch.3 p.26 ("Human Dignity Comes Before Our Labels": 17:70 "We have certainly
// honoured the children of Adam." "The verse does not say that God honoured only one race, nation or religious community. Human
// beings possess a God-given dignity because they are children of Adam. We may disagree with another person's beliefs, but we must
// not insult his humanity. We may reject an idea, but we may not use that disagreement to deny the person's right to safety,
// fairness and respectful treatment. An idea may be mistaken, but the person who holds it remains human."; p.25 "Religious difference
// does not erase the human being standing before us.").
// Built on the One Word kit, copied from Ep13_Mudhakkir.tsx (RUNBOOK §5 style lock); new kit props for this episode: Person (a
// faceless pictogram, never a real or AI person), Crown, LabelTag, Eraser. GROWTH SPRINT (research/learnings.md): frame 0 = the
// picture only (five different people, five gold crowns already falling towards them), no text, no header/series line/bar (Chrome
// renders only on the end card); the hook types in with the voice from 0.1 s; كَرَّمْنَا arrives at 1.0 s; the hook opens on the
// subject (God's honour of every human being); the last spoken line is the sendable one ("Human dignity comes before our labels.").
// THROUGH-LINE: the crown (the honour God gave). It lands on every person in the hook, stays on them under the verse, outlasts the
// labels that are struck and dropped, sits on the person in every argument (disagree / rights / idea / erase), and returns at the
// callback, landing again before the labels appear.
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK      0 Before any label, God       frame 0: five plain people of different tones and heights, five crowns already falling
//                honoured every human being.  towards them, no text; BEFORE ANY LABEL / GOD HONOURED / EVERY HUMAN BEING types in with
//                                             the voice; كَرَّمْنَا at 1.0 s; the crowns land one by one from "honoured" to "being"
//              1 The word is karramnā: We     the hook lifts out; كَرَّمْنَا rises large; "karramnā · We have honoured" ("We have
//                have honoured.               honoured" turns gold); the crowns glow
//  1 VERSE     2–3 God says: 17:70            GOD SAYS; verse card (كَرَّمۡنَا lights on "honoured", بَنِيٓ ءَادَمَ on "children");
//                                             under it, calm: the five crowned people, lit on "children" (verse window: no music)
//  2 LABELS    4 …does not say God honoured   THE VERSE DOES NOT SAY / ONLY ONE: tag ONE RACE pops and is crossed out
//                only one race.
//              5 Or one nation.               tag ONE NATION, crossed out
//              6 Or one religious community.  tag ONE RELIGION, crossed out; the crowned people stay underneath throughout
//            7–8 Human beings possess a       GOD-GIVEN / DIGNITY / CHILDREN OF ADAM: the crossed tags fade away; the crowns glow on
//                God-given dignity, because   "dignity"; every person lights on "Adam"
//                they are children of Adam.
//  3 DISAGREE  9 We may disagree with a       DISAGREE WITH / HIS BELIEFS: card DISAGREE (two different speech bubbles), ticked
//                person's beliefs.
//             10 But we must not insult his   DO NOT INSULT / HIS HUMANITY: card INSULT (a red hammer raised at a crowned person),
//                humanity.                    banned on "insult"
//  4 RIGHTS   11 We may reject an idea.       WE MAY REJECT / AN IDEA: a crowned person; a grey idea bulb beside him, crossed on "reject"
//          12–13 But we may not deny his      NOT HIS RIGHT TO / SAFETY · FAIRNESS / RESPECT: the bulb goes; a shield (SAFETY), a scale
//                right to safety, fairness    (FAIRNESS) and a gold speech bubble (RESPECT) pop in around the person on their words
//                and respectful treatment.
//  5 IDEA     14 An idea may be mistaken.     AN IDEA / MAY BE MISTAKEN: card AN IDEA (bulb), crossed on "mistaken"
//             15 But the person who holds it  THE PERSON / REMAINS HUMAN: card THE PERSON (crowned), ticked on "remains", lit on "human"
//                remains human.
//  6 ERASE    16 Religious difference does    RELIGIOUS DIFFERENCE / DOES NOT ERASE: a tag ANOTHER FAITH hangs by a crowned person; an
//                not erase                    eraser slides at him on "erase" and is banned; the person stays whole
//             17 the human being standing     THE HUMAN BEING / STANDING BEFORE US: the person lights, the crown glows
//                before us.
//  7 CALLBACK 18 Human dignity comes before   frame 0 returns: the crowns fall again onto the five people and glow on "dignity"; only
//                our labels.                  then, on "labels", the three tags appear above them (HUMAN DIGNITY / BEFORE OUR LABELS;
//                                             the sendable line, held ~1.8 s)
//    END   19–20                              end card (brand, book, follow line)
// SILENT TEST: crowns landing on five different people = God honoured every human being; ONE RACE / ONE NATION / ONE RELIGION tags
// crossed out while the crowns stay = not only one group; tags fading, crowns glowing = dignity from being children of Adam; two
// bubbles ticked vs a hammer banned = disagree, never insult; a crossed idea bulb, then shield/scale/bubble round the person = reject
// the idea, keep his rights; idea ✗ vs person ✓ = the idea may be wrong, the person remains human; an eraser banned beside a tag
// ANOTHER FAITH = difference does not erase him; crowns first, tags after = dignity before labels. Each picture belongs to its line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 26, WORD = 'كَرَّمْنَا';
const BOUNDS = [ST[2], ST[4], ST[9], ST[11], ST[14], ST[16], ST[18]];
const KEYS: Record<number, string> = {1: 'karramnā:', 2: 'says:', 3: 'honoured', 4: 'only', 5: 'nation.', 6: 'religious', 7: 'dignity,', 8: 'Adam.',
  9: 'disagree', 10: 'insult', 11: 'reject', 12: 'deny', 13: 'fairness', 14: 'mistaken.', 15: 'human.', 16: 'erase', 17: 'human', 18: 'labels.'};

// ---------- a person wearing the crown (feet at base; the crown rests on the head, or falls onto it with u 0→1) ----------
const crownOf = (x: number, base: number, s: number) => {const cy = base - 0.46 * s, top = cy - 0.4 * s, c = 0.62 * s; return {cy, c, rest: top - 0.26 * c + 0.06 * c};};
const Crowned: React.FC<{x: number; base: number; s: number; id: string; tone?: 'gold' | 'slate' | 'sand'; o?: number; u?: number; from?: number; lit?: number; glow?: number; ghost?: number; noReg?: boolean}> =
  ({x, base, s, id, tone = 'sand', o = 1, u = 1, from = 0, lit = 0, glow = 0, ghost = 0, noReg}) => {
  if (o <= 0) return null;
  const {cy, c, rest} = crownOf(x, base, s), cyC = lerp(from || rest, rest, u), rot = (1 - u) * 9 * Math.sin(x);
  if (!noReg) reg(`p-${id}`, `p-${id}`, 'stage', x - 0.33 * s, Math.min(cyC - 0.36 * c, cy - 0.42 * s), x + 0.33 * s, base, o);
  return <>
    <Person x={x} y={cy} s={s} o={o} tone={tone} glow={glow} ghost={ghost} />
    <Crown x={x} y={cyC} s={c} o={o} lit={lit} rot={rot} />
  </>;
};
const X5 = [150, 345, 540, 735, 930], S5 = [190, 215, 200, 180, 210];
const T5: ('gold' | 'slate' | 'sand')[] = ['sand', 'slate', 'gold', 'sand', 'slate'];
/** the row of five; land(i) 0→1 lands each crown from y0; lit/glow per person */
const Row: React.FC<{id: string; base: number; sc?: number; o?: (i: number) => number; land?: (i: number) => number; y0?: number; lit?: (i: number) => number}> =
  ({id, base, sc = 1, o = () => 1, land = () => 1, y0 = 0, lit = () => 0}) => <>
  {X5.map((x, i) => {const u = land(i), l = lit(i);
    return <Crowned key={i} id={`${id}${i}`} x={lerp(540, x, sc)} base={base} s={S5[i] * sc} tone={T5[i]} o={o(i)} u={1 - (1 - u) ** 2} from={y0 + 26 * Math.sin(i * 2.1)}
      lit={l} glow={0.6 * l} />;})}
</>;

// ---------- 0 hook ----------
const SlotHook: React.FC<{t: number}> = ({t}) => {
  const tH = wt(0, 'honoured'), tB = wt(0, 'being') + 0.15;
  const landT = (i: number) => tH + 0.1 + i * (tB - tH) / 4;
  const rise = inOut((t - ST[1] + 0.05) / 0.55), aOut = gone(t, ST[2] - 0.08);
  const tr = outQuint((t - wt(1, 'karramn') + 0.1) / 0.4), hi = clamp((t - wt(1, 'we') + 0.1) / 0.2);
  reg('translit', 'translit', 'head', 180, 632, 900, 700, tr * (1 - aOut));
  return <AbsoluteFill>
    <Head t={t} id="h0" lines={[{text: 'BEFORE ANY LABEL', at: 0.1}, {text: 'GOD HONOURED', big: true, at: wt(0, 'god') - 0.15}, {text: 'EVERY HUMAN BEING', at: wt(0, 'every') - 0.12}]}
      tin={0.1} tout={ST[1] - 0.12} />
    <div style={{opacity: 1 - aOut, transform: `translateY(${-30 * aOut}px)`}}>
      <ArabicWord word={WORD} y={lerp(690, 410, rise)} size={lerp(64, 140, rise)} o={k(t, 1.0, 0.35) * (1 - aOut)} zoom={k(t, wt(1, 'karramn'), 0.8)} />
      {tr > 0 && <div style={{position: 'absolute', left: 0, top: 632, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
        <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>karramnā · <span style={hi > 0.5 ? {color: GOLDL} : {}}>We have honoured</span></span>
      </div>}
    </div>
    <Row id="h" base={1240} y0={900} land={(i) => clamp(t / landT(i))} lit={(i) => clamp((t - landT(i)) / 0.3) * (0.5 + 0.5 * win(t, wt(1, 'honoured') - 0.1, 1e9, 0.3, 0))} />
  </AbsoluteFill>;
};

// ---------- 1 the verse ----------
const ex = EX as any;
const SlotVerse: React.FC<{t: number}> = ({t}) => {
  const onC = clamp((t - wt(3, 'children') + 0.1) / 0.4);
  return <AbsoluteFill>
    <Head t={t} id="v" lines={[{text: 'GOD SAYS', big: true}]} tin={ST[2] - 0.02} tout={ST[3] - 0.3} />
    <VerseCard t={t} t0={ST[3] - 0.1} t1={1e9} refTxt={'SURAH AL-ISRA  ·  17:70'} ar={ex['17:70']}
      hlT={[[1, wt(3, 'honoured') - 0.05], [2, wt(3, 'children') - 0.05], [3, wt(3, 'children') - 0.05]]} en={['“We have certainly honoured', 'the children of Adam.”']} fs={64} />
    <Row id="v" base={1225} sc={0.82} o={(i) => pop(t, ST[2] + 0.1 + 0.08 * i)} lit={() => 0.35 + 0.65 * onC} />
  </AbsoluteFill>;
};

// ---------- 2 not only one race, nation, religion ----------
const TAGS: [string, number, number, number, string][] = [['ONE RACE', 290, 790, 290, 'race'], ['ONE NATION', 790, 790, 340, 'nation'], ['ONE RELIGION', 540, 910, 390, 'religious']];
const SlotLabels: React.FC<{t: number}> = ({t}) => {
  const lines = [4, 5, 6];
  const drop = clamp((t - ST[7] - 0.05) / 0.45), dig = clamp((t - wt(7, 'dignity') + 0.1) / 0.4), adam = clamp((t - wt(8, 'adam') + 0.1) / 0.4);
  return <AbsoluteFill>
    <Head t={t} id="l0" lines={[{text: 'THE VERSE DOES NOT SAY'}, {text: 'ONLY ONE', big: true, at: wt(4, 'only') - 0.12}]} tin={ST[4] - 0.02} tout={ST[7] - 0.14} />
    <Head t={t} id="l1" lines={[{text: 'GOD-GIVEN'}, {text: 'DIGNITY', big: true, at: wt(7, 'dignity') - 0.12}, {text: 'CHILDREN OF ADAM', at: wt(8, 'children') - 0.12}]} tin={ST[7] - 0.02} />
    {drop < 1 && TAGS.map(([text, x, y, w, word], i) => {const p = pop(t, wt(lines[i], word) - 0.15), xp = outQuint((t - wt(lines[i], word) - 0.25) / 0.35);
      if (p <= 0) return null; const dy = -20 * drop, o = 1 - drop;
      return <div key={i} style={{opacity: o}}>
        <LabelTag x={x} y={y + dy} w={w} o={p * o} text={text} rot={(i - 1) * 3 + 8 * drop * (i === 1 ? -1 : 1)} size={32} group={`tag${i}`} strike={xp} />
      </div>;})}
    <Row id="l" base={1240} o={(i) => pop(t, ST[4] + 0.02 + 0.06 * i)} lit={() => 0.25 + 0.75 * Math.max(dig * 0.6, adam)} />
  </AbsoluteFill>;
};

// ---------- 3 disagree, never insult ----------
const SlotDisagree: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <Head t={t} id="d0" lines={[{text: 'DISAGREE WITH'}, {text: 'HIS BELIEFS', big: true, at: wt(9, 'beliefs') - 0.15}]} tin={ST[9] - 0.02} tout={ST[10] - 0.14} />
    <Head t={t} id="d1" lines={[{text: 'DO NOT INSULT', big: true, c: 'red', at: wt(10, 'insult') - 0.15}, {text: 'HIS HUMANITY', at: wt(10, 'humanity') - 0.12}]} tin={ST[10] - 0.02} />
    <TwoCards t={t} y={790} h={440}
      a={{label: 'DISAGREE', tin: ST[9] + 0.1, lit: [wt(9, 'disagree') - 0.1, ST[10] + 0.1], mark: 'check', markAt: wt(9, 'disagree') + 0.15,
        prop: (s, lit) => <><Bubble x={-52} y={-36} s={s * 0.62} tone="slate" glow={0} /><Bubble x={52} y={44} s={s * 0.62} flip glow={0.2 + 0.5 * lit} /></>}}
      b={{label: 'INSULT', tin: ST[10] + 0.02, mark: 'ban', markAt: wt(10, 'insult') + 0.1,
        prop: (s) => <><Crowned x={40} base={92} s={s * 0.85} id="d-p" tone="slate" noReg /><Hammer x={-70} y={-30} s={s * 0.6} red rot={-35} /></>}} />
  </AbsoluteFill>
);

// ---------- 4 reject the idea, not his rights ----------
const PX = 540, PB = 1240, PS = 230;
const SlotRights: React.FC<{t: number}> = ({t}) => {
  const per = pop(t, ST[11] + 0.02), bulb = pop(t, ST[11] + 0.15), bx = outQuint((t - wt(11, 'reject') - 0.05) / 0.35), bOut = gone(t, ST[12] + 0.15);
  const items = [wt(13, 'safety'), wt(13, 'fairness'), wt(13, 'respectful')].map((w) => pop(t, w - 0.12));
  const shine = clamp((t - wt(13, 'treatment') + 0.1) / 0.4);
  if (bulb > 0 && bOut < 1) reg('r-bulb', 'r-bulb', 'stage', 700, 755, 860, 925, bulb * (1 - bOut));
  const spots: [number, number, number, string][] = [[195, 1035, 150, 'SAFETY'], [885, 1035, 175, 'FAIRNESS'], [300, 820, 125, 'RESPECT']];
  return <AbsoluteFill>
    <Head t={t} id="r0" lines={[{text: 'WE MAY REJECT'}, {text: 'AN IDEA', big: true, at: wt(11, 'idea') - 0.15}]} tin={ST[11] - 0.02} tout={ST[12] - 0.14} />
    <Head t={t} id="r1" lines={[{text: 'NOT HIS RIGHT TO'}, {text: 'SAFETY · FAIRNESS', big: true, at: wt(13, 'safety') - 0.15}, {text: 'RESPECT', at: wt(13, 'respectful') - 0.12}]}
      tin={ST[12] - 0.02} />
    <Crowned x={PX} base={PB} s={PS * Math.min(1.04, per)} id="r-p" tone="sand" o={clamp(per * 2)} lit={0.3 + 0.7 * shine} glow={0.6 * shine} />
    {bOut < 1 && bulb > 0 && <div style={{opacity: 1 - bOut}}>
      <Bulb x={780} y={840} s={170 * Math.min(1.04, bulb)} lit={0} o={clamp(bulb * 2)} />
      <Mark kind="x" x={780} y={840} size={140} p={bx} sw={13} />
    </div>}
    {spots.map(([x, y, s0, label], i) => {const p = items[i]; if (p <= 0) return null; const s = s0 * Math.min(1.04, p);
      reg(`r-s${i}`, `r-s${i}`, 'stage', x - s0 / 2, y - s0 / 2, x + s0 / 2, y + s0 / 2, p);
      return <React.Fragment key={i}>
        {i === 0 && <Shield x={x} y={y} s={s} glow={0.3 + 0.5 * shine} />}
        {i === 1 && <Scale x={x} y={y} s={s} />}
        {i === 2 && <Bubble x={x} y={y} s={s} glow={0.4 + 0.4 * shine} />}
        <Tag x={x} y={y + s0 / 2 + 8} o={p} text={label} group={`r-s${i}`} />
      </React.Fragment>;})}
  </AbsoluteFill>;
};

// ---------- 5 the idea may be wrong; the person remains human ----------
const SlotIdea: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <Head t={t} id="i0" lines={[{text: 'AN IDEA'}, {text: 'MAY BE MISTAKEN', big: true, at: wt(14, 'mistaken') - 0.15}]} tin={ST[14] - 0.02} tout={ST[15] - 0.14} />
    <Head t={t} id="i1" lines={[{text: 'THE PERSON'}, {text: 'REMAINS HUMAN', big: true, at: wt(15, 'remains') - 0.15}]} tin={ST[15] - 0.02} />
    <TwoCards t={t} y={790} h={440}
      a={{label: 'AN IDEA', tin: ST[14] + 0.05, mark: 'x', markAt: wt(14, 'mistaken') + 0.05, dimAfterMark: true, prop: (s) => <Bulb x={0} y={0} s={s * 0.95} lit={0} />}}
      b={{label: 'THE PERSON', tin: ST[15] + 0.02, lit: [wt(15, 'human') - 0.1, 1e9], mark: 'check', markAt: wt(15, 'remains') + 0.05,
        prop: (s, lit) => <Crowned x={0} base={100} s={s * 0.95} id="i-p" noReg tone="gold" lit={0.3 + 0.7 * lit} glow={0.5 * lit} />}} />
  </AbsoluteFill>
);

// ---------- 6 difference does not erase him ----------
const EX6 = 620, EB = 1240, ES = 250;
const SlotErase: React.FC<{t: number}> = ({t}) => {
  const per = pop(t, ST[16] + 0.02), tag = pop(t, wt(16, 'difference') - 0.15);
  const tE = wt(16, 'erase'), er = pop(t, tE - 0.45), slide = inOut((t - tE + 0.25) / 0.45), ban = outQuint((t - tE - 0.2) / 0.4), back = inOut((t - tE - 0.75) / 0.5);
  const ex0 = lerp(230, 400, slide * (1 - 0.6 * back)), erOut = gone(t, ST[17] + 0.4);
  const lit = clamp((t - wt(17, 'human') + 0.1) / 0.4);
  if (er > 0 && erOut < 1) reg('e-eraser', 'e-eraser', 'stage', ex0 - 100, 980, ex0 + 100, 1180, er * (1 - erOut));
  return <AbsoluteFill>
    <Head t={t} id="e0" lines={[{text: 'RELIGIOUS DIFFERENCE'}, {text: 'DOES NOT ERASE', big: true, at: tE - 0.15}]} tin={ST[16] - 0.02} tout={ST[17] - 0.14} />
    <Head t={t} id="e1" lines={[{text: 'THE HUMAN BEING', big: true, at: wt(17, 'human') - 0.15}, {text: 'STANDING BEFORE US', at: wt(17, 'standing') - 0.12}]} tin={ST[17] - 0.02} />
    {lit > 0 && <div style={{position: 'absolute', left: EX6 - 300, top: 780, width: 600, height: 520, borderRadius: '50%', opacity: 0.8 * lit,
      background: 'radial-gradient(closest-side, rgba(241,208,138,.30), rgba(241,208,138,.08) 60%, rgba(241,208,138,0))'}} />}
    <Crowned x={EX6} base={EB} s={ES * Math.min(1.04, per)} id="e-p" tone="slate" o={clamp(per * 2)} lit={0.3 + 0.7 * lit} glow={0.7 * lit} />
    <LabelTag x={300} y={820} w={410} o={tag} text="ANOTHER FAITH" rot={-3} size={28} />
    {erOut < 1 && er > 0 && <div style={{opacity: 1 - erOut}}>
      <Eraser x={ex0} y={1080} s={220 * Math.min(1.04, er)} o={clamp(er * 2)} rot={-18} />
      <Mark kind="ban" x={ex0} y={1080} size={200} p={ban} sw={14} />
    </div>}
  </AbsoluteFill>;
};

// ---------- 7 callback ----------
const SlotCallback: React.FC<{t: number}> = ({t}) => {
  const t0 = ST[18], tD = wt(18, 'dignity') + 0.2;
  const landT = (i: number) => (t0 - 0.1) + 0.06 * i;
  const dig = clamp((t - wt(18, 'dignity') + 0.1) / 0.4);
  const tags = TAGS.map((_, i) => pop(t, wt(18, 'labels') - 0.15 + 0.1 * i));
  const pos: [number, number][] = [[230, 800], [540, 800], [850, 800]];
  return <AbsoluteFill>
    <Head t={t} id="c0" lines={[{text: 'HUMAN DIGNITY', big: true}, {text: 'BEFORE OUR LABELS', at: wt(18, 'before') - 0.12}]} tin={ST[18] - 0.02} />
    <Row id="c" base={1240} y0={900} land={(i) => clamp((t - landT(i)) / (tD - landT(i)))} lit={() => 0.3 + 0.7 * dig} />
    {TAGS.map(([text], i) => <LabelTag key={i} x={pos[i][0]} y={pos[i][1]} w={i === 2 ? 270 : 230} o={tags[i]} text={text.replace('ONE ', '')} rot={(i - 1) * 3} size={30} group={`ct${i}`} />)}
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotVerse, SlotLabels, SlotDisagree, SlotRights, SlotIdea, SlotErase, SlotCallback];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  if (!noEnd) qaBegin();
  return <AbsoluteFill>
    <Background t={t} dim={0} />
    {t < VEND + 0.35 && <>
      <div style={{opacity: 1 - gone(t, VEND + 0.15)}}><Strip t={t} bounds={BOUNDS} slots={SLOTS} /></div>
      <Captions t={t} LINES={LINES} vend={VEND} keys={KEYS} from={1} to={18} />
      <Chrome n={N} t={t} vend={VEND} />
    </>}
    {!noEnd && <EndCard t={t} vend={VEND} followAt={LINES[20].start} n={N} />}
    {!noEnd && <QAReport t={t} skip={stripMoving(t, BOUNDS) || t > VEND - 0.2} />}
  </AbsoluteFill>;
};

export const Ep26: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
