import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep14.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, CX, GOLD, GOLDL, CREAM, RED, SLATE, SIZE, clamp, lerp, inOut, outQuint, outCubic, k, win, pop, gone,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, Struck, Stamp, Tag, ArabicWord, TwoCards, VerseCard, TitleCard, Card,
  Lantern, Arrow, Svg, House, Wall, Scroll, Ship, Water, Foot, Shield, Bridge, reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 14 · uswah (أُسْوَة), built on the One Word kit (copied from Ep13_Mudhakkir.tsx, 2 Dec 2026).
// Source: The Mirror Ch.7 p.63–72 (33:21; the Charter of Medina; "a city of different communities"; "the city was like a ship";
// "not only to admire, but to follow"; "we follow him when we protect the rights of a neighbour who follows another faith";
// "We may be different, but we are not enemies"; "Do you turn them into walls or bridges?").
// THROUGH-LINE: two houses (YOU | NEIGHBOUR) and the wall between them. The wall rises in the hook and falls; in Medina walls
// of fear fall and a covenant joins three houses; the houses ride one ship; at the callback the wall falls again and becomes a
// bridge; the end question asks: walls, or bridges?
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK     0 Must your neighbour share your faith first?  SHARE YOUR FAITH / FIRST? + أُسْوَة on frame 1; a brick wall is already
//                                                            rising between YOU and NEIGHBOUR (two different houses)
//             1 Not in the Prophet's Medina.     FIRST? struck; ✗ on the wall, it tumbles; NOT IN / MEDINA; both houses light up
//  1 WORD     2 One word: uswah.                 ONE WORD; the Arabic word large; "uswah · an example"
//             3 An example.                       "an example" turns gold; footprints appear: an example is something you follow
//  2 VERSE    4 The Qur'an says:                  IN THE QUR'AN / AN EXAMPLE; a card with footprints (AN EXAMPLE)
//             5–6 33:21                           verse card; رَسُولِ ٱللَّهِ lights on "Messenger of God", أُسۡوَةٌ حَسَنَةࣱ on "excellent example"
//  3 CITY     7–9 Muslims, Jewish tribes, old pagan beliefs   MEDINA; three different houses pop in as each is named, each tagged
//            10–11 did not build it on fear       walls rise between the houses; FEAR struck; ✗ on each wall, they fall
//            12 built it on a covenant             BUILT ON / A COVENANT: a parchment unrolls above the houses, gold threads to each roof
//            13 Each community kept its faith      EACH KEPT / ITS FAITH: a ✓ on each house, each keeps its own roof and colour
//            14 partners in one city               PARTNERS IN / ONE CITY: one gold boundary draws around all three
//  4 SHIP    15 The city was like a ship.          the three houses ride one wooden hull on the water
//            16 If it were damaged,                DAMAGED: a red crack runs down the hull
//            17 the water would not ask anyone's religion   THE WATER / WOULD NOT ASK: the water rises to all three houses
//                                                  alike; the three name tags are struck at "religion"
//  5 HARD    18 Here's the hard part.              THE HARD PART, the light dims
//  6 FOLLOW  19 called not only to admire           NOT ONLY TO / ADMIRE: the lantern (the example) on display in a frame,
//                                                  two footprints standing still before it; ADMIRE struck on "but"
//            20 but to follow it.                   BUT TO / FOLLOW: the frame goes, the lantern moves ahead, footprints walk after it
//  7 PROTECT 21 We follow him when we protect       WE FOLLOW HIM / PROTECT: YOU and NEIGHBOUR again; an arrow from YOU sets a shield over
//            22 the rights of a neighbour of another faith    the neighbour's house; THE RIGHTS OF / A NEIGHBOUR / of another faith
//  8 CALLBACK 23 So, must they share your faith first? No.   frame 1 returns (the wall rebuilds); on "No" FIRST? struck, NO. stamp, wall falls
//            24–25 different, but not enemies       DIFFERENT, / NOT ENEMIES: the two houses stay different; a bridge forms between them
//  9 ASK     26–28 end question                     THE DIFFERENCES / AROUND YOU; WALLS | OR | BRIDGES cards lit as said; TELL ME BELOW
//    END     29–30                                  end card
// SILENT TEST: a wall between two different houses is crossed out and falls (you don't need the same faith to live side by side);
// footprints = an example to follow; three different houses, walls of fear crossed out, a covenant joining them, ticks on each
// (each kept its faith), one boundary (one city); one ship, the water rising to every house alike; ADMIRE struck → footprints
// walking after the lantern; a shield over the neighbour's house; wall → bridge; WALLS | BRIDGES. Each picture belongs to its line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 14, WORD = 'أُسْوَة';
const BOUNDS = [ST[2], ST[4], ST[7], ST[15], ST[18], ST[19], wt(21, 'protect') - 0.12, ST[23], ST[26]];
const KEYS: Record<number, string> = {1: 'Medina.', 2: 'uswah.', 3: 'example.', 4: "Qur'an", 5: 'Messenger', 6: 'example.”', 7: 'Muslims,', 8: 'Jewish', 9: 'pagan',
  10: 'Prophet,', 11: 'fear.', 12: 'covenant.', 13: 'faith.', 14: 'partners', 15: 'ship.', 16: 'damaged,', 17: 'religion.', 18: 'hard', 19: 'admire', 20: 'follow',
  21: 'protect', 22: 'rights', 23: 'No.', 24: 'different,', 25: 'enemies.', 26: 'differences', 27: 'bridges?', 28: 'below.'};

// the two neighbours (hook, protect, callback)
const YOU = {x: 270, y: 1050}, NB = {x: 810, y: 1050}, HS = 280, BASE = 1050 + 84 * HS / 200;
const Neighbours: React.FC<{lit: number; tags?: boolean}> = ({lit, tags = true}) => {
  const h = (x: number) => [x - 84 * HS / 200, 1050 - 92 * HS / 200, x + 84 * HS / 200, BASE] as const;
  reg('you', 'you', 'stage', ...h(YOU.x)); reg('nb', 'nb', 'stage', ...h(NB.x));
  return <>
    <House x={YOU.x} y={YOU.y} s={HS} roof="gable" tone="gold" lit={lit} />
    <House x={NB.x} y={NB.y} s={HS} roof="flat" tone="slate" lit={lit} />
    {tags && <><Tag x={YOU.x} y={BASE + 12} o={1} text="YOU" /><Tag x={NB.x} y={BASE + 12} o={1} text="NEIGHBOUR" c={SLATE} /></>}
  </>;
};
const XWall: React.FC<{p: number; x: number; base: number; h: number; w?: number; xAt: number; t: number; fallAt: number}> = ({p, x, base, h, w = 96, xAt, t, fallAt}) => {
  const xm = outQuint((t - xAt) / 0.3), fall = inOut((t - fallAt) / 0.6);
  if (fall >= 1) return null;
  if (fall < 0.5) reg(`wall${x}`, `wall${x}`, 'stage', x - w / 2, base - h, x + w / 2, base, p > 0.3 ? 1 : 0);
  return <>
    <Wall x={x} base={base} w={w} h={h} p={p} fall={fall} />
    {xm > 0 && fall < 0.6 && <div style={{opacity: 1 - fall * 1.6}}><Mark kind="x" x={x} y={base - h / 2} size={Math.min(170, h * 0.7)} p={xm} sw={15} /></div>}
  </>;
};

// ---------- 0 hook ----------
const SlotHook: React.FC<{t: number}> = ({t}) => {
  const tNot = wt(1, 'not'), tMed = wt(1, 'prophets') + 0.1;
  const p = 0.4 + 0.6 * k(t, 0, 1.5);
  const lit = clamp((t - tMed - 0.2) / 0.4);
  return <AbsoluteFill>
    <Head t={t} id="h0" lines={[{text: 'SHARE YOUR FAITH'}, {text: 'FIRST?', big: true, strike: tNot + 0.02}]} tin={-1} tout={tMed - 0.2} />
    <Head t={t} id="h1" lines={[{text: 'NOT IN'}, {text: 'MEDINA', big: true}]} tin={tMed - 0.02} />
    <ArabicWord word={WORD} y={622} size={80} />
    <Neighbours lit={lit} />
    <XWall p={p} x={CX} base={BASE} h={320} xAt={tNot} t={t} fallAt={tMed - 0.1} />
  </AbsoluteFill>;
};
// ---------- 1 the word ----------
const trail = (n: number, x0: number, y0: number, x1: number, y1: number) => {
  const rot = Math.atan2(x1 - x0, y0 - y1) * 180 / Math.PI, L = Math.hypot(x1 - x0, y1 - y0), nx = (y0 - y1) / L, ny = (x1 - x0) / L;
  return new Array(n).fill(0).map((_, i) => {const u = i / (n - 1), side = i % 2 ? 1 : -1;
    return {x: x0 + (x1 - x0) * u + side * 26 * nx, y: y0 + (y1 - y0) * u + side * 26 * ny, rot, left: side < 0};});
};
const WT = trail(5, 330, 1215, 760, 985);
const SlotWord: React.FC<{t: number}> = ({t}) => {
  const tr = outQuint((t - wt(2, 'uswah') + 0.1) / 0.4), hi = clamp((t - ST[3] + 0.1) / 0.2);
  reg('translit', 'translit', 'stage', 200, 820, 880, 892, tr);
  const f0 = pop(t, ST[3] - 0.05);
  reg('feet', 'feet', 'stage', 280, 930, 810, 1262, f0);
  return <AbsoluteFill>
    <Head t={t} id="w" lines={[{text: 'ONE WORD', big: true}]} tin={ST[2] - 0.1} />
    <ArabicWord word={WORD} y={540} size={150} zoom={k(t, ST[2], 0.8)} />
    <div style={{position: 'absolute', left: 0, top: 820, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
      <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>uswah · <span style={hi > 0.5 ? {color: GOLDL} : {}}>an example</span></span>
    </div>
    {WT.map((f, i) => {const q = pop(t, ST[3] - 0.05 + i * 0.14); return q > 0 && <Foot key={i} x={f.x} y={f.y} s={92 * Math.min(1.04, q)} rot={f.rot} left={f.left} o={clamp(q * 2)} />;})}
  </AbsoluteFill>;
};
// ---------- 2 the verse ----------
const ex = EX as any;
const SlotVerse: React.FC<{t: number}> = ({t}) => {
  const c = pop(t, ST[4] + 0.25), lit = clamp((t - wt(6, 'example') + 0.1) / 0.3);
  reg('card-ex', 'card-ex', 'stage', 310, 800, 770, 1220, c);
  return <AbsoluteFill>
    <Head t={t} id="v" lines={[{text: "IN THE QUR'AN"}, {text: 'AN EXAMPLE', big: true}]} tin={ST[4] - 0.05} tout={ST[5] - 0.28} />
    <VerseCard t={t} t0={ST[5] - 0.08} t1={1e9} refTxt={'SURAH AL-AHZAB  ·  33:21'} ar={ex['33:21']}
      hlT={[[4, wt(5, 'messenger') - 0.05], [5, wt(5, 'god') - 0.05], [6, wt(6, 'excellent') - 0.05], [7, wt(6, 'example') - 0.05]]}
      en={['“In the Messenger of God you certainly', 'have an excellent example.”']} />
    <Card x={310} y={800} w={460} h={420} o={c} lit={lit}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 460, height: 310}}>
        <Foot x={190} y={195} s={120} rot={-6} left />
        <Foot x={270} y={135} s={120} rot={6} />
      </div>
      <div style={{position: 'absolute', top: 328, width: 460, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 36, letterSpacing: '0.08em', color: lit > 0.5 ? GOLDL : CREAM}}>AN EXAMPLE</div>
    </Card>
  </AbsoluteFill>;
};
// ---------- 3 the city ----------
const CH = [{x: 200, roof: 'gable', tone: 'gold', tag: 'MUSLIMS', at: () => wt(7, 'muslims')}, {x: 540, roof: 'vault', tone: 'sand', tag: 'JEWISH TRIBES', at: () => wt(8, 'jewish')},
  {x: 880, roof: 'flat', tone: 'slate', tag: 'OLD BELIEFS', at: () => wt(9, 'people')}] as const;
const CY = 1000, CS = 200, CBASE = CY + 84 * CS / 200;
const SlotCity: React.FC<{t: number}> = ({t}) => {
  const tFear = wt(11, 'fear'), wallP = clamp((t - ST[10] - 0.1) / 1.4);
  const scroll = clamp((t - wt(12, 'covenant') + 0.35) / 0.8), thread = clamp((t - wt(12, 'covenant') - 0.3) / 0.5);
  const ticks = [0, 1, 2].map((i) => outQuint((t - wt(13, 'kept') - 0.05 + 0.0 - i * 0.18) / 0.35));
  const ring = inOut((t - wt(14, 'partners') + 0.1) / 1.1);
  const litAll = clamp((t - wt(13, 'kept')) / 0.5);
  reg('scroll', 'scroll', 'stage', 130, 722, 950, 838, scroll);
  return <AbsoluteFill>
    <Head t={t} id="c0" lines={[{text: 'MEDINA', big: true}]} tin={ST[7] - 0.05} tout={wt(11, 'did') - 0.2} />
    <Head t={t} id="c1" lines={[{text: 'NOT BUILT ON'}, {text: 'FEAR', big: true, c: 'red', strike: tFear + 0.02}]} tin={wt(11, 'did') - 0.02} tout={ST[12] - 0.2} />
    <Head t={t} id="c2" lines={[{text: 'BUILT ON'}, {text: 'A COVENANT', big: true}]} tin={ST[12] + 0.04} tout={ST[13] - 0.2} />
    <Head t={t} id="c3" lines={[{text: 'EACH KEPT'}, {text: 'ITS FAITH', big: true}]} tin={ST[13] + 0.04} tout={ST[14] - 0.2} />
    <Head t={t} id="c4" lines={[{text: 'PARTNERS IN'}, {text: 'ONE CITY', big: true}]} tin={ST[14] + 0.04} />
    {ring > 0 && <Svg><rect x={70} y={700} width={940} height={462} rx={46} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ring} fill="none" stroke={GOLDL} strokeWidth={6}
      style={{filter: 'drop-shadow(0 0 12px rgba(241,208,138,.6))'}} /></Svg>}
    {ring > 0 && <div style={{position: 'absolute', left: 70, top: 700, width: 940, height: 462, borderRadius: 46, opacity: 0.5 * ring,
      background: 'radial-gradient(closest-side, rgba(241,208,138,.12), rgba(241,208,138,0))'}} />}
    {thread > 0 && <Svg>{CH.map((h, i) => <line key={i} x1={h.x} y1={838} x2={h.x} y2={lerp(838, CY - 94, thread)} stroke={GOLDL} strokeWidth={5} strokeDasharray="10 8" opacity={0.85} />)}</Svg>}
    <Scroll x={CX} y={780} w={760} p={scroll} label="COVENANT" glow={thread} />
    {CH.map((h, i) => {const q = pop(t, h.at() - 0.1); if (q <= 0) return null;
      reg(`house${i}`, `house${i}`, 'stage', h.x - 84, CY - 92, h.x + 84, CBASE, q);
      return <React.Fragment key={i}>
        <House x={h.x} y={CY + (1 - Math.min(1, q)) * 40} s={CS * Math.min(1.04, q)} roof={h.roof} tone={h.tone} o={clamp(q * 2)} lit={litAll} glow={0.5 * ticks[i]} />
        <Tag x={h.x} y={CBASE + 12} o={clamp(q * 2)} text={h.tag} size={26} c={h.tone === 'slate' ? SLATE : GOLDL} />
        {ticks[i] > 0 && <Mark kind="check" x={h.x + 74} y={CY - 70} size={70} p={ticks[i]} sw={12} />}
      </React.Fragment>;})}
    {[370, 710].map((x) => <XWall key={x} p={wallP} x={x} base={CBASE} h={210} w={70} xAt={tFear + 0.05} t={t} fallAt={tFear + 0.4} />)}
  </AbsoluteFill>;
};
// ---------- 4 the ship ----------
const SX = [222, 540, 858], SHS = 150, DECK = 983, SHY = DECK - 84 * SHS / 200;
const SlotShip: React.FC<{t: number}> = ({t}) => {
  const rot = 1.3 * Math.sin(t * 1.5), crack = clamp((t - wt(16, 'damaged') + 0.05) / 0.6);
  const rise = inOut((t - ST[17] - 0.1) / 2.2), lvl = lerp(1160, 968, rise), strike = outQuint((t - wt(17, 'religion') + 0.05) / 0.35);
  SX.forEach((x, i) => reg(`sh${i}`, `sh${i}`, 'stage', x - 64, SHY - 70, x + 64, DECK + 2));
  reg('hull', 'hull', 'stage', 160, DECK + 20, 920, 1200);
  CH.forEach((h, i) => {const w = h.tag.length * 26 * 0.95 + 20; reg(`st${i}`, `st${i}`, 'stage', SX[i] - w / 2, 770, SX[i] + w / 2, 806);});
  return <AbsoluteFill>
    <Head t={t} id="s0" lines={[{text: 'THE CITY WAS'}, {text: 'LIKE A SHIP', big: true}]} tin={ST[15] - 0.05} tout={ST[16] - 0.2} />
    <Head t={t} id="s1" lines={[{text: 'IF IT WERE'}, {text: 'DAMAGED', big: true, c: 'red'}]} tin={ST[16] + 0.04} tout={ST[17] - 0.2} />
    <Head t={t} id="s2" lines={[{text: 'THE WATER'}, {text: 'WOULD NOT ASK', big: true}]} tin={ST[17] + 0.04} />
    {CH.map((h, i) => <div key={i} style={{position: 'absolute', left: SX[i] - 200, top: 770, width: 400, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: F.cinzelB, color: h.tone === 'slate' ? SLATE : GOLDL,
      opacity: 1 - 0.35 * strike}}><Struck p={strike} size={26}><span style={{letterSpacing: '0.18em', marginRight: '-0.18em'}}>{h.tag}</span></Struck></div>)}
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, transform: `rotate(${rot}deg)`, transformOrigin: `${CX}px ${DECK}px`}}>
      {CH.map((h, i) => <House key={i} x={SX[i]} y={SHY} s={SHS} roof={h.roof} tone={h.tone} lit={1} />)}
      <Ship x={CX} y={DECK} w={780} crack={crack} />
    </div>
    <Water y={lvl} t={t} />
  </AbsoluteFill>;
};
// ---------- 5 the hard part ----------
const SlotHard: React.FC<{t: number}> = ({t}) => <AbsoluteFill><TitleCard t={t} text="THE HARD PART" tin={ST[18] - 0.05} tout={1e9} /></AbsoluteFill>;
// ---------- 6 admire → follow ----------
const FT = trail(6, 380, 1222, 740, 960);
const SlotFollow: React.FC<{t: number}> = ({t}) => {
  const tF = wt(20, 'follow');
  const fr = pop(t, ST[19] + 0.1), frOut = gone(t, tF + 0.1), mv = inOut((t - tF + 0.05) / 0.9);
  const lx = lerp(540, 860, mv), ly = lerp(875, 830, mv);
  if (frOut < 0.5) reg('frame', 'frame', 'stage', 290, 712, 790, 1062, fr);
  reg('lantern', 'frame', 'stage', lx - 95, ly - 105, lx + 95, ly + 100);
  return <AbsoluteFill>
    <Head t={t} id="f0" lines={[{text: 'NOT ONLY TO'}, {text: 'ADMIRE', big: true, strike: wt(20, 'but') + 0.02}]} tin={ST[19] - 0.05} tout={tF - 0.22} />
    <Head t={t} id="f1" lines={[{text: 'BUT TO'}, {text: 'FOLLOW', big: true}]} tin={tF - 0.04} />
    {frOut < 1 && <div style={{opacity: 1 - frOut}}>
      <Card x={290} y={712} w={500} h={320} o={fr} lit={0.6} />
      {fr > 0 && <div style={{position: 'absolute', left: 300, top: 1046, width: 480, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 26, letterSpacing: '0.18em', color: CREAM, opacity: clamp(fr * 2) * 0.8}}>ON DISPLAY</div>}
    </div>}
    <Lantern x={lx} y={ly} s={210 - 20 * mv} lit={1} o={clamp(fr * 2)} />
    {FT.map((f, i) => {const q = i < 2 ? pop(t, ST[19] + 0.3 + i * 0.1) : pop(t, tF + 0.05 + (i - 2) * 0.16); if (q <= 0) return null;
      if (i >= 2) reg(`ft${i}`, 'trail', 'stage', f.x - 40, f.y - 48, f.x + 40, f.y + 48, q);
      return <Foot key={i} x={f.x} y={f.y} s={100 * Math.min(1.04, q)} rot={f.rot} left={f.left} o={clamp(q * 2)} />;})}
  </AbsoluteFill>;
};
// ---------- 7 protect ----------
const SlotProtect: React.FC<{t: number}> = ({t}) => {
  const tP = wt(21, 'protect'), arr = clamp((t - tP - 0.05) / 0.45), sh = pop(t, tP + 0.4), glow = 0.4 + 0.4 * win(t, wt(22, 'rights') - 0.1, ST[23], 0.2, 0.3);
  reg('shield', 'shield', 'stage', NB.x - 70, 760, NB.x + 70, 910, sh);
  return <AbsoluteFill>
    <Head t={t} id="p0" lines={[{text: 'WE FOLLOW HIM'}, {text: 'PROTECT', big: true}]} tin={tP - 0.1} tout={ST[22] - 0.2} />
    <Head t={t} id="p1" lines={[{text: 'THE RIGHTS OF'}, {text: 'A NEIGHBOUR', big: true}, {text: 'of another faith', italic: true, at: wt(22, 'another') - 0.1}]} tin={ST[22] + 0.04} />
    <Neighbours lit={1} />
    <Arrow x0={360} y0={930} cx={520} cy={760} x1={715} y1={835} p={arr} w={11} />
    {sh > 0 && <Shield x={NB.x} y={835} s={150 * Math.min(1.04, sh)} o={clamp(sh * 2)} glow={glow} />}
  </AbsoluteFill>;
};
// ---------- 8 callback ----------
const SlotCallback: React.FC<{t: number}> = ({t}) => {
  const tNo = wt(23, 'no'), p = 0.3 + 0.7 * k(t, ST[23] - 0.2, 0.9);
  const br = clamp((t - wt(25, 'enemies') + 0.4) / 0.8);
  reg('bridge', 'bridge', 'stage', 410, 1040, 670, BASE, br);
  return <AbsoluteFill>
    <Head t={t} id="k0" lines={[{text: 'SHARE YOUR FAITH'}, {text: 'FIRST?', big: true, strike: tNo + 0.02}]} tin={ST[23] - 0.05} tout={ST[24] - 0.25} />
    <Stamp x={CX} y={790} t={t} t0={tNo} text="NO." size={64} o={1 - gone(t, ST[24] - 0.2)} />
    <Head t={t} id="k1" lines={[{text: 'DIFFERENT,', big: true}, {text: 'NOT ENEMIES', at: wt(25, 'not') - 0.1}]} tin={ST[24] - 0.04} />
    <Neighbours lit={clamp((t - tNo - 0.3) / 0.4)} />
    <XWall p={p} x={CX} base={BASE} h={230} xAt={tNo} t={t} fallAt={tNo + 0.25} />
    {br > 0 && <Bridge x={CX} y={1112} s={260} p={br} glow={0.5 * br} />}
  </AbsoluteFill>;
};
// ---------- 9 the end question ----------
const SlotAsk: React.FC<{t: number}> = ({t}) => {
  const tell = pop(t, ST[28] - 0.1);
  reg('tell', 'tell', 'stage', 250, 1188, 930, 1250, tell);
  return <AbsoluteFill>
    <Head t={t} id="ask" lines={[{text: 'THE DIFFERENCES'}, {text: 'AROUND YOU', big: true}]} tin={ST[26] - 0.05} />
    <TwoCards t={t} y={740} h={420} or={wt(27, 'or') - 0.05}
      a={{label: 'WALLS', tin: ST[26] + 0.25, lit: [wt(27, 'walls') - 0.15, wt(27, 'or') + 0.05], prop: (s) => <Wall x={0} base={s * 0.5} w={s * 0.62} h={s} p={1} />}}
      b={{label: 'BRIDGES', tin: ST[26] + 0.5, lit: [wt(27, 'bridges') - 0.2, ST[28] + 0.2], prop: (s, lit) => <Bridge x={0} y={10} s={s * 1.25} glow={0.2 + 0.6 * lit} />}} />
    {tell > 0 && <div style={{position: 'absolute', left: 0, top: 1188, width: W, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: clamp(tell * 2)}}>
      <span style={{fontFamily: F.cinzelB, fontSize: 46, letterSpacing: '0.1em', color: GOLDL}}>TELL ME BELOW</span>
      <svg width={54} height={60} viewBox="0 0 54 60" style={{transform: `translateY(${6 * Math.sin(t * 6)}px)`}}><path d="M 27 4 L 27 46 M 8 30 L 27 52 L 46 30" stroke={GOLDL} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>}
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotWord, SlotVerse, SlotCity, SlotShip, SlotHard, SlotFollow, SlotProtect, SlotCallback, SlotAsk];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  if (!noEnd) qaBegin();
  const dim = win(t, ST[18] - 0.4, ST[19] + 0.6, 0.6, 0.8);
  return <AbsoluteFill>
    <Background t={t} dim={dim} />
    {t < VEND + 0.35 && <>
      <div style={{opacity: 1 - gone(t, VEND + 0.15)}}><Strip t={t} bounds={BOUNDS} slots={SLOTS} /></div>
      <Captions t={t} LINES={LINES} vend={VEND} keys={KEYS} from={1} to={28} />
      <Chrome n={N} t={t} vend={VEND} />
    </>}
    {!noEnd && <EndCard t={t} vend={VEND} followAt={LINES[30].start} n={N} />}
    {!noEnd && <QAReport t={t} skip={stripMoving(t, BOUNDS) || t > VEND - 0.2} />}
  </AbsoluteFill>;
};

export const Ep14: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
