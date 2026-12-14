import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep27.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, CX, GOLDL, GOLD, CREAM, RED, SLATE, clamp, lerp, inOut, outQuint, k, win, pop, gone,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, ArabicWord, VerseCard, TwoCards, Tag, Svg,
  Heart, Bubble, Padlock, Door, Wall, Magnifier, Scale, Letter, Gavel, Foot, Orb, Viewfinder, Target,
  Valley, RC, LAMPU, VMASK, reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 27 · aʿlam (أَعْلَمُ, "knows best") — The Mirror Ch.2 pp.20–21 ("Final Judgement Requires Complete Knowledge": "A just
// judge does not issue a decision without knowing the facts, hearing the parties and examining the evidence. Divine judgement requires
// knowledge far beyond this: knowledge of everything spoken and hidden, every intention, every opportunity and every limitation. Only
// God possesses such knowledge." 16:125 "Your Lord knows best who has strayed from His way, and He knows best who is rightly guided."
// "Differences exist in this world. Their final judgement belongs to God in the next. When a human being claims that judgement for
// himself, he not only risks wronging others but also steps beyond the limits God has set for him."); Ch.2 p.15 (chapter opening:
// "We see a single moment; God sees the whole journey.").
// Built on the One Word kit, copied from Ep13_Mudhakkir.tsx (RUNBOOK §5 style lock); new kit prop for this episode: Target (intention).
// GROWTH SPRINT (research/learnings.md): frame 0 = the picture only (a gavel already swinging over its block), no text, no header /
// series line / bar (Chrome renders only on the end card); the hook types in with the voice from 0.1 s; أَعْلَمُ arrives at 1.0 s;
// the hook opens on the subject (what a judge needs); the last spoken line is the sendable one ("We see a single moment. God sees the
// whole journey.").
// THROUGH-LINE: the heart (what only God fully knows). It appears where the gavel cannot reach in the hook, sits at the centre of
// everything only God knows, rests calm under the verse, is threatened by the gavel when a person claims the judgement, and is the
// single light on the road at the callback, where the gavel (the hook's picture) hovers over one moment until the road lights up.
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK      0 A judge needs the facts,    frame 0: a gavel over its block, already swinging, no text; A JUDGE NEEDS / THE FACTS /
//                both sides and the evidence. BOTH SIDES · EVIDENCE types in with the voice; a magnifier (FACTS), a scale (BOTH
//                                             SIDES) and a letter (EVIDENCE) pop and are ticked on their words; the gavel strikes on
//                                             "evidence"; أَعْلَمُ appears at 1.0 s
//              1 Judging a heart needs more.  the three exhibits fade; a heart appears; the gavel hangs back, dimmed, and does not strike
//              2 The word is aʿlam: knows     the hook lifts out; أَعْلَمُ rises large; "aʿlam · knows best" ("knows best" turns gold)
//                best.
//  1 KNOW      3 God's judgement needs        GOD'S JUDGEMENT / FAR BEYOND / A JUDGE'S: the heart in the middle; a halo spreads out from
//                knowledge far beyond a       it on "far beyond"
//                judge's:
//            4–7 everything spoken and        around the heart, one by one on their words: a speech bubble (SPOKEN), a closed padlock
//                hidden. Every intention.     (HIDDEN), an arrow hitting a target (INTENTION), a door opening (OPPORTUNITY), a wall
//                Every opportunity. Every     rising (LIMITATION): the complete set
//                limitation.
//              8 Only God possesses such      ONLY GOD / POSSESSES SUCH KNOWLEDGE: the whole set lights up with the heart
//                knowledge.
//  2 VERSE  9–11 God says: 16:125              GOD SAYS; verse card (أَعۡلَمُ lights twice, on each "knows best"); under it, calm: the
//                                             heart, a cool light (STRAYED) and a warm light (GUIDED) (verse window: no music)
//  3 WORLDS   12 Differences exist in this    DIFFERENCES / IN THIS WORLD: card THIS WORLD (two different speech bubbles), lit
//                world.
//             13 Their final judgement belongs FINAL JUDGEMENT / BELONGS TO GOD: → card THE NEXT (a level scale), lit on "God"
//                to God in the next.
//  4 CLAIM    14 When a person claims that    CLAIMS THAT JUDGEMENT / FOR HIMSELF: the gavel rises over the heart and swings at it
//                judgement for himself,
//             15 he risks wronging others.    RISKS / WRONGING OTHERS (red): the gavel is banned; the heart dims
//             16 And he steps beyond the      STEPS BEYOND / THE LIMITS / GOD HAS SET: a gold line (LIMITS); a foot walks up across it,
//                limits God has set for him.  the crossing turns red and the foot is crossed out
//  5 CALLBACK 17 We see a single moment.      WE SEE / A SINGLE MOMENT: framed tight on one small heart on a dark road, the hook's gavel
//                                             hovering over it
//             18 God sees the whole journey.  GOD SEES / THE WHOLE JOURNEY: pull back to the whole valley; the gavel fades; the lamps
//                                             light outward along the road to the lamp at its end (the sendable line, held ~1.8 s)
//    END   19–20                              end card (brand, book, follow line)
// SILENT TEST: magnifier, scale and letter ticked under a striking gavel = what a judge needs; the gavel stopped before a heart = a
// heart needs more; spoken, hidden, intention, opportunity, limitation gathering round the heart = what divine judgement must know;
// all lit with ONLY GOD = only He knows it; two bubbles → a scale = differences here, judgement there; a gavel banned over a heart, a
// foot crossed out over a line = claiming that judgement wrongs others and oversteps; one framed moment, then the whole lit road = we
// see a moment, God sees the journey. Each picture belongs to its line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 27, WORD = 'أَعْلَمُ';
const BOUNDS = [ST[3], ST[9], ST[12], ST[14], ST[17]];
const KEYS: Record<number, string> = {1: 'heart', 2: 'aʿlam:', 3: 'beyond', 4: 'hidden.', 5: 'intention.', 6: 'opportunity.', 7: 'limitation.', 8: 'God',
  9: 'says:', 10: 'knows', 11: 'guided.”', 12: 'world.', 13: 'God', 14: 'claims', 15: 'wronging', 16: 'limits', 17: 'moment.', 18: 'journey.'};

// ---------- 0 hook ----------
const IY = 925, GX = 540, GY = 1125, GS = 300;
const SlotHook: React.FC<{t: number}> = ({t}) => {
  const tF = wt(0, 'facts'), tB = wt(0, 'both'), tE = wt(0, 'evidence'), tH = wt(1, 'heart');
  const fade = clamp((t - ST[1]) / 0.35);
  const strike = t < tE - 0.17 ? 0.16 + 0.12 * Math.sin(t * 4.2) : t < ST[1] ? clamp((t - tE + 0.17) / 0.34) : 0.06 + 0.05 * Math.sin(t * 2.6);
  const gO = 1 - 0.45 * clamp((t - ST[1]) / 0.5);
  const heart = pop(t, tH - 0.15), hGlow = 0.1 + 0.5 * clamp((t - wt(2, 'knows') + 0.1) / 0.5);
  const rise = inOut((t - ST[2] + 0.05) / 0.55), aOut = gone(t, ST[3] - 0.08);
  const tr = outQuint((t - wt(2, 'aʿlam') + 0.1) / 0.4), hi = clamp((t - wt(2, 'knows') + 0.1) / 0.2);
  reg('translit', 'translit', 'head', 180, 632, 900, 700, tr * (1 - aOut));
  reg('gavel', 'gavel', 'stage', GX - 150, GY - 50, GX + 150, GY + 132, 1);
  if (heart > 0) reg('h-heart', 'h-heart', 'stage', CX - 100, 835, CX + 100, 1025, heart);
  const items: [number, string, number][] = [[200, 'FACTS', tF], [540, 'BOTH SIDES', tB], [880, 'EVIDENCE', tE]];
  return <AbsoluteFill>
    <Head t={t} id="h0" lines={[{text: 'A JUDGE NEEDS', at: 0.1}, {text: 'THE FACTS', big: true, at: wt(0, 'the') - 0.12}, {text: 'BOTH SIDES · EVIDENCE', at: tB - 0.12}]}
      tin={0.1} tout={ST[1] - 0.12} />
    <Head t={t} id="h1" lines={[{text: 'JUDGING A HEART', at: ST[1]}, {text: 'NEEDS MORE', big: true, at: wt(1, 'needs') - 0.12}]} tin={ST[1] - 0.02} tout={ST[2] - 0.12} />
    <div style={{opacity: 1 - aOut, transform: `translateY(${-30 * aOut}px)`}}>
      <ArabicWord word={WORD} y={lerp(690, 410, rise)} size={lerp(64, 140, rise)} o={k(t, 1.0, 0.35) * (1 - aOut)} zoom={k(t, wt(2, 'aʿlam'), 0.8)} />
      {tr > 0 && <div style={{position: 'absolute', left: 0, top: 632, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
        <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>aʿlam · <span style={hi > 0.5 ? {color: GOLDL} : {}}>knows best</span></span>
      </div>}
    </div>
    {fade < 1 && items.map(([x, label, at], i) => {const p = pop(t, at - 0.15); if (p <= 0) return null; const s = 185 * Math.min(1.04, p), o = clamp(p * 2) * (1 - fade);
      reg(`h-i${i}`, `h-i${i}`, 'stage', x - 90, IY - 90, x + 90, IY + 90, o);
      return <React.Fragment key={i}>
        {i === 0 && <Magnifier x={x} y={IY} s={s} o={o} rot={-12} />}
        {i === 1 && <Scale x={x} y={IY} s={s} o={o} />}
        {i === 2 && <Letter x={x} y={IY} s={s} o={o} rot={-6} lit={0.3} />}
        <Tag x={x} y={IY + 92} o={o} text={label} size={28} group={`h-i${i}`} />
        <div style={{opacity: 1 - fade}}><Mark kind="check" x={x + 92} y={IY - 78} size={56} p={outQuint((t - at - 0.12) / 0.3)} sw={11} /></div>
      </React.Fragment>;})}
    {heart > 0 && <>
      <div style={{position: 'absolute', left: CX - 230, top: 930 - 230, width: 460, height: 460, borderRadius: '50%', opacity: 0.4 + 0.6 * hGlow,
        background: 'radial-gradient(closest-side, rgba(241,208,138,.22), rgba(241,208,138,0))'}} />
      <Heart x={CX} y={930} s={215 * Math.min(1.04, heart)} o={clamp(heart * 2)} glow={hGlow} />
    </>}
    <Gavel x={GX} y={GY} s={GS} o={gO} strike={strike} />
  </AbsoluteFill>;
};

// ---------- 1 what divine judgement must know ----------
const HX = 540, HY = 830;
type KItem = [string, number, number, number];
const SlotKnow: React.FC<{t: number}> = ({t}) => {
  const items: KItem[] = [['SPOKEN', 190, 830, wt(4, 'spoken')], ['HIDDEN', 890, 830, wt(4, 'hidden')], ['INTENTION', 190, 1110, wt(5, 'intention')],
    ['OPPORTUNITY', 540, 1110, wt(6, 'opportunity')], ['LIMITATION', 890, 1110, wt(7, 'limitation')]];
  const hp = pop(t, ST[3] + 0.05), halo = inOut((t - wt(3, 'far') + 0.1) / 0.9);
  const god = clamp((t - wt(8, 'god') + 0.1) / 0.5);
  reg('k-heart', 'k-heart', 'stage', HX - 100, HY - 95, HX + 100, HY + 95, hp);
  return <AbsoluteFill>
    <Head t={t} id="k0" lines={[{text: "GOD'S JUDGEMENT"}, {text: 'FAR BEYOND', big: true, at: wt(3, 'far') - 0.12}, {text: "A JUDGE'S", at: wt(3, 'judges') - 0.12}]}
      tin={ST[3] - 0.02} tout={ST[8] - 0.14} />
    <Head t={t} id="k1" lines={[{text: 'ONLY GOD', big: true}, {text: 'POSSESSES SUCH KNOWLEDGE', at: wt(8, 'possesses') - 0.1}]} tin={ST[8] - 0.02} />
    {god > 0 && <div style={{position: 'absolute', left: 40, top: 700, width: 1000, height: 560, borderRadius: '50%', opacity: 0.85 * god,
      background: 'radial-gradient(closest-side, rgba(241,208,138,.20), rgba(241,208,138,.06) 65%, rgba(241,208,138,0))'}} />}
    {hp > 0 && <div style={{position: 'absolute', left: HX - 320 * halo, top: HY - 320 * halo, width: 640 * halo, height: 640 * halo, borderRadius: '50%', opacity: (1 - 0.5 * halo) * hp,
      background: 'radial-gradient(closest-side, rgba(241,208,138,0), rgba(241,208,138,.16) 70%, rgba(241,208,138,0))'}} />}
    {hp > 0 && <Heart x={HX} y={HY} s={210 * Math.min(1.04, hp)} o={clamp(hp * 2)} glow={0.2 + 0.2 * halo + 0.6 * god} />}
    {items.map(([label, x, y, at], i) => {const p = pop(t, at - 0.18); if (p <= 0) return null; const s = 172 * Math.min(1.04, p), o = clamp(p * 2);
      const q = clamp((t - at + 0.1) / 0.6);
      reg(`k-i${i}`, `k-i${i}`, 'stage', x - 85, y - 85, x + 85, y + 85, o);
      return <React.Fragment key={i}>
        {i === 0 && <Bubble x={x} y={y} s={s} o={o} glow={0.2 + 0.5 * god} />}
        {i === 1 && <Padlock x={x} y={y} s={s * 0.92} o={o} red={false} />}
        {i === 2 && <Target x={x} y={y} s={s} o={o} hit={q} />}
        {i === 3 && <Door x={x} y={y} s={s} o={o} open={0.75 * q} red={false} />}
        {i === 4 && <Wall x={x} base={y + 74} w={160} h={150} p={q} o={o} />}
        <Tag x={x} y={y + 92} o={o} text={label} size={28} group={`k-i${i}`} c={god > 0.5 ? GOLDL : CREAM} />
      </React.Fragment>;})}
  </AbsoluteFill>;
};

// ---------- 2 the verse ----------
const ex = EX as any;
const SlotVerse: React.FC<{t: number}> = ({t}) => {
  const hp = pop(t, ST[9] - 0.4), sp = pop(t, wt(10, 'strayed') - 0.15), gp = pop(t, wt(11, 'rightly') - 0.15);
  const glow = 0.3 + 0.4 * clamp((t - wt(11, 'knows') + 0.1) / 0.5);
  reg('v-heart', 'v-heart', 'stage', CX - 95, 975, CX + 95, 1165, hp);
  return <AbsoluteFill>
    <Head t={t} id="v" lines={[{text: 'GOD SAYS', big: true}]} tin={ST[9] - 0.3} tout={ST[10] - 0.3} />
    <VerseCard t={t} t0={ST[10] - 0.1} t1={1e9} refTxt={'SURAH AL-NAHL  ·  16:125'} ar={ex['16:125b']}
      hlT={[[3, wt(10, 'knows') - 0.05], [9, wt(11, 'knows') - 0.05]]} en={['“Your Lord knows best who has strayed from His way,', 'and He knows best who is rightly guided.”']} fs={52} />
    {hp > 0 && <Heart x={CX} y={1070} s={195 * Math.min(1.04, hp)} o={clamp(hp * 2)} glow={glow} />}
    <Orb x={250} y={1060} r={28} warm={false} o={clamp(sp * 2)} id="v-str" />
    <Tag x={250} y={1130} o={sp} text="STRAYED" c={SLATE} size={28} group="v-str" />
    <Orb x={830} y={1060} r={28} warm o={clamp(gp * 2)} id="v-gui" />
    <Tag x={830} y={1130} o={gp} text="GUIDED" size={28} group="v-gui" />
  </AbsoluteFill>;
};

// ---------- 3 this world, the next ----------
const SlotWorlds: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <Head t={t} id="w0" lines={[{text: 'DIFFERENCES'}, {text: 'IN THIS WORLD', big: true, at: wt(12, 'in') - 0.12}]} tin={ST[12] - 0.02} tout={ST[13] - 0.14} />
    <Head t={t} id="w1" lines={[{text: 'FINAL JUDGEMENT', big: true, at: wt(13, 'final') - 0.1}, {text: 'BELONGS TO GOD', at: wt(13, 'belongs') - 0.1}]} tin={ST[13] - 0.02} />
    <TwoCards t={t} y={790} h={440} or={wt(13, 'their') - 0.05} orText="→"
      a={{label: 'THIS WORLD', tin: ST[12] + 0.1, lit: [wt(12, 'world') - 0.1, ST[13] + 0.1],
        prop: (s, lit) => <><Bubble x={-52} y={-36} s={s * 0.62} tone="slate" glow={0} /><Bubble x={52} y={44} s={s * 0.62} flip glow={0.2 + 0.5 * lit} /></>}}
      b={{label: 'THE NEXT', tin: wt(13, 'judgement') - 0.1, lit: [wt(13, 'god') - 0.1, 1e9], prop: (s) => <Scale x={0} y={0} s={s} />}} />
  </AbsoluteFill>
);

// ---------- 4 claiming the judgement ----------
const CHX = 320, CHY = 1050, CGX = 730, CGY = 990, LY = 1040;
const SlotClaim: React.FC<{t: number}> = ({t}) => {
  const tC = wt(14, 'claims'), tHim = wt(14, 'himself'), tW = wt(15, 'wronging');
  const g = pop(t, tC - 0.2), sw = clamp((t - tHim + 0.1) / 0.5), strike = 0.35 * sw + 0.05 * Math.sin(t * 5) * (1 - sw);
  const ban = outQuint((t - tW - 0.05) / 0.35), dimH = clamp((t - tW) / 0.5);
  const outA = gone(t, ST[16] + 0.15);
  const ln = clamp((t - ST[16] - 0.15) / 0.5), tS = wt(16, 'steps'), walk = inOut((t - tS + 0.05) / 0.9), fp = pop(t, tS - 0.35);
  const tL = wt(16, 'limits'), red = clamp((t - tL + 0.05) / 0.3), xf = outQuint((t - tL - 0.05) / 0.35);
  const fy = lerp(1160, 890, walk);
  if (outA < 1) {reg('c-heart', 'c-heart', 'stage', CHX - 110, CHY - 105, CHX + 110, CHY + 105, 1 - outA); reg('c-gavel', 'c-gavel', 'stage', CGX - 160, CGY - 120, CGX + 160, CGY + 160, g * (1 - outA));}
  if (ln > 0) reg('c-lim', 'c-lim', 'stage', 120, Math.min(LY - 12, fy - 95), 960, Math.max(LY + 60, fy + 95), ln);
  return <AbsoluteFill>
    <Head t={t} id="c0" lines={[{text: 'CLAIMS THAT JUDGEMENT'}, {text: 'FOR HIMSELF', big: true, at: tHim - 0.15}]} tin={ST[14] - 0.02} tout={ST[15] - 0.14} />
    <Head t={t} id="c1" lines={[{text: 'RISKS'}, {text: 'WRONGING OTHERS', big: true, c: 'red', at: tW - 0.15}]} tin={ST[15] - 0.02} tout={ST[16] - 0.14} />
    <Head t={t} id="c2" lines={[{text: 'STEPS BEYOND'}, {text: 'THE LIMITS', big: true, at: tL - 0.15}, {text: 'GOD HAS SET', at: wt(16, 'god') - 0.1}]} tin={ST[16] - 0.02} />
    {outA < 1 && <div style={{opacity: 1 - outA}}>
      <Heart x={CHX} y={CHY} s={230} glow={0.45 * (1 - dimH)} o={1 - 0.45 * dimH} />
      {g > 0 && <Gavel x={CGX} y={CGY} s={340 * Math.min(1.04, g)} o={clamp(g * 2)} strike={strike} />}
      <Mark kind="ban" x={CGX} y={CGY + 20} size={300} p={ban} sw={14} />
    </div>}
    {ln > 0 && <>
      <Svg><path d={`M 120 ${LY} L ${120 + 840 * ln} ${LY}`} stroke={GOLDL} strokeWidth={8} strokeDasharray="26 16" strokeLinecap="round" />
        {red > 0 && <path d={`M 400 ${LY} L 680 ${LY}`} stroke={RED} strokeWidth={10} strokeLinecap="round" opacity={red} />}
      </Svg>
      <Tag x={860} y={LY + 18} o={ln} text="LIMITS" size={28} group="c-lim" />
      {fp > 0 && <Foot x={CX} y={fy} s={215 * Math.min(1.04, fp)} o={clamp(fp * 2)} />}
      <Mark kind="x" x={CX} y={fy} size={190} p={xf} sw={13} />
    </>}
  </AbsoluteFill>;
};

// ---------- 5 callback: a single moment, the whole journey ----------
const U0 = 0.42;
const SlotCallback: React.FC<{t: number}> = ({t}) => {
  const zout = inOut((t - wt(18, 'god') + 0.15) / 1.6);
  const [fx0, fy0] = RC(U0);
  const s = lerp(2.6, 1.0, zout);
  const tx = (CX - fx0) * (1 - zout), ty = (985 - fy0) * (1 - zout);
  const vf = lerp(330, 900, zout), vfo = clamp((t - ST[17]) / 0.4) * (1 - zout);
  const gv = pop(t, ST[17] + 0.1) * (1 - clamp(zout * 1.6));
  const pulse = 0.9 + 0.1 * Math.sin(t * 3.1);
  return <AbsoluteFill>
    <Head t={t} id="j0" lines={[{text: 'WE SEE'}, {text: 'A SINGLE MOMENT', big: true, at: wt(17, 'single') - 0.15}]} tin={ST[17] - 0.02} tout={ST[18] - 0.14} />
    <Head t={t} id="j1" lines={[{text: 'GOD SEES'}, {text: 'THE WHOLE JOURNEY', big: true, at: wt(18, 'whole') - 0.15}]} tin={ST[18] - 0.02} />
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, WebkitMaskImage: VMASK, maskImage: VMASK}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, transform: `translate(${tx}px, ${ty}px) scale(${s})`, transformOrigin: `${fx0}px ${fy0}px`}}>
        <Valley lit={lerp(0.35, 1, zout)} road={lerp(0.4, 1, zout)} truth={zout} lamps={(i) => clamp(zout * 1.5 - Math.abs(LAMPU[i] - U0) * 2.2)} />
        <Heart x={fx0} y={fy0 - 14} s={30} glow={0.6 * pulse} />
      </div>
    </div>
    {gv > 0 && <Gavel x={CX + 120} y={850} s={150} o={clamp(gv * 2) * 0.85} strike={0.08 + 0.05 * Math.sin(t * 2.6)} />}
    <Viewfinder x={CX} y={985} s={vf} o={vfo} />
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotKnow, SlotVerse, SlotWorlds, SlotClaim, SlotCallback];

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

export const Ep27: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
