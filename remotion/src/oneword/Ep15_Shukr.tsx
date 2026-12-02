import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep15.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, CX, GOLDL, CREAM, RED, clamp, inOut, outQuint, k, win, pop, gone,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, Struck, ArabicWord, TwoCards, VerseCard, TitleCard, Card,
  Magnifier, Bubble, Heart, Gift, Soil, reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 15 · shukr (شُكْر), built on the One Word kit (copied from Ep13_Mudhakkir.tsx via Ep14, 3 Dec 2026).
// Source: The Mirror Ch.1 p.7–8 ("The Original Meaning of Kufr": the root k-f-r = covering something already present; a farmer
// could be called a kāfir because he places a seed in the earth and covers it with soil) and p.10–11 ("Kufr and Gratitude":
// the Qur'an places kufr opposite shukr, 14:7; gratitude = recognising a blessing, acknowledging it and responding to it
// properly; kufr in this context = covering or denying that blessing and behaving as though it had never been given; one
// central idea: something known or given is covered, denied or left unacknowledged).
// THROUGH-LINE: one gift (a blessing). A dark cloth drops over it in the hook (covered), it glows as shukr, it is covered as
// kufr, the seed is covered like it in the soil, the verse sets the lit gift against the covered one, the cloth falls again
// with no denial at all (unacknowledged), and at the callback the cloth lifts off.
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK     0 A blessing you never thanked for?     A BLESSING / NEVER THANKED? + شُكْر on frame 1; a gold gift, a dark cloth
//                                                       already dropping over it (moving from frame 1)
//             1 The Qur'an's word for it: covered.     THE QUR'AN'S WORD / COVERED: the cloth lands, the gift is hidden
//  1 WORD     2 One word: shukr.                       ONE WORD; the Arabic word large; "shukr · gratitude"
//             3 Gratitude.                             "gratitude" turns gold; the gift pops in below, glowing (uncovered)
//  2 OPPOSITE 4 Its opposite in the Qur'an is kufr.    ITS OPPOSITE / KUFR; two cards: SHUKR (glowing gift) | KUFR (same gift)
//             5–6 root = covering, already there        ITS ROOT: / TO COVER / something already there: the cloth drops on the
//                                                       KUFR gift; its shape still shows the gift underneath (already there)
//  3 FARMER   7 a farmer could be called kāfir          IN ARABIC, A FARMER / KAFIR: soil in cross-section, a seed above the furrow
//             8 he covers the seed with soil            HE COVERS / THE SEED: the seed drops in; on "soil" the soil closes over it
//  4 VERSE    9 The Qur'an says:                       IN THE QUR'AN / SHUKR · KUFR
//            10–11 14:7                                verse card (شَكَرۡتُمۡ, لَأَزِيدَنَّكُمۡ, كَفَرۡتُمۡ light as said); below, GRATEFUL card:
//                                                       glowing gift, three more gifts pop on "more"; UNGRATEFUL card: the cloth
//                                                       drops on its gift on "ungrateful" (calm motion: verse window, no music)
//  5 MEANING 12–14 recognising, acknowledging, responding   GRATITUDE MEANS; three rows pop as said, each ticked:
//                                                       magnifier RECOGNISE IT · speech bubble ACKNOWLEDGE IT · heart RESPOND TO IT
//  6 KUFR    15 Kufr, here, means covering that blessing   KUFR, HERE: / COVERING IT: the cloth drops over the gift
//            16 as though it had never been given      AS THOUGH IT WAS / NEVER GIVEN: the tag A BLESSING under it is struck
//  7 HARD    17 Here's the hard part.                  THE HARD PART, the light dims
//  8 SILENT  18 You don't have to deny it to cover it  YOU DON'T HAVE TO / DENY IT: a speech bubble (denial) gets a ban ring,
//                                                       yet the cloth starts to come down over the gift
//            19 Leaving it unacknowledged covers it too   UNACKNOWLEDGED / COVERS IT TOO: the cloth lands
//  9 CALLBACK 20 So, that blessing you never thanked for?   frame 1 returns (A BLESSING / NEVER THANKED? + شُكْر, covered gift)
//            21 Don't leave it covered.                DON'T LEAVE IT / COVERED, COVERED struck; the cloth lifts, the gift glows
// 10 ASK     22–24 end question                        WHICH IS / HARDEST?; RECOGNISING · ACKNOWLEDGING · RESPONDING rows lit as
//                                                       said; TELL ME BELOW
//    END     25–26                                     end card
// SILENT TEST: a glowing gift with a cloth falling over it (a blessing covered); the same gift lit vs covered under SHUKR | KUFR;
// a seed covered by soil (the root meaning); the verse with a gift that multiplies vs a gift covered; three ticked rows (what
// gratitude is); the cloth falling even though the denial bubble is banned (silence covers too); the cloth lifting at the end.
// Each picture belongs to its line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 15, WORD = 'شُكْر';
const BOUNDS = [ST[2], ST[4], ST[7], ST[9], ST[12], ST[15], ST[17], ST[18], ST[20], ST[22] + 0.35];
const KEYS: Record<number, string> = {1: 'covered.', 2: 'shukr.', 3: 'Gratitude.', 4: 'kufr.', 5: 'covering', 6: 'already', 7: 'kāfir:', 8: 'seed', 9: "Qur'an",
  10: 'grateful,', 11: 'ungrateful,', 12: 'recognising', 13: 'acknowledging', 14: 'responding', 15: 'covering', 16: 'never', 17: 'hard', 18: 'deny', 19: 'unacknowledged',
  20: 'thanked', 21: 'covered.', 22: 'hardest', 23: 'responding?', 24: 'below.'};

// the gift as it sits in the hook and the callback
const GX = CX, GY = 1105, GS = 290;
const regGift = (id: string, x: number, y: number, s: number, o = 1) => reg(id, id, 'stage', x - s * 0.48, y - s * 0.54, x + s * 0.48, y + s * 0.46, o);

// three rows: recognise / acknowledge / respond (meaning) and the same three as the end question
const STEP_PROPS = [(s: number) => <Magnifier x={0} y={0} s={s} />, (s: number) => <Bubble x={0} y={0} s={s} glow={0.2} />, (s: number) => <Heart x={0} y={0} s={s} glow={0.3} />];
const Steps: React.FC<{t: number; labels: string[]; at: number[]; y0: number; h: number; gap: number; ticks?: boolean; lit?: [number, number][]}> = ({t, labels, at, y0, h, gap, ticks, lit}) => <>
  {labels.map((label, i) => {
    const p = pop(t, at[i] - 0.15); if (p <= 0) return null;
    const y = y0 + i * (h + gap), lt = lit ? win(t, lit[i][0], lit[i][1], 0.15, 0.25) : outQuint((t - at[i] - 0.05) / 0.4), tk = outQuint((t - at[i] - 0.1) / 0.35);
    reg(`step${i}`, `step${i}`, 'stage', 90, y, 990, y + h, p);
    return <React.Fragment key={i}>
      <Card x={90} y={y} w={900} h={h} o={p} lit={lt}>
        <div style={{position: 'absolute', left: 104, top: h / 2, width: 0, height: 0}}>{STEP_PROPS[i](h * 0.72)}</div>
        <div style={{position: 'absolute', left: 210, top: 0, height: h, display: 'flex', alignItems: 'center', fontFamily: F.cinzelB, fontSize: 46, letterSpacing: '0.06em',
          color: lt > 0.5 ? GOLDL : CREAM, whiteSpace: 'nowrap'}}>{label}</div>
      </Card>
      {ticks && <Mark kind="check" x={920} y={y + h / 2} size={74} p={tk} sw={12} />}
    </React.Fragment>;
  })}
</>;

// ---------- 0 hook ----------
const SlotHook: React.FC<{t: number}> = ({t}) => {
  const tCov = wt(1, 'covered');
  const cover = 0.12 + 0.88 * inOut(t / (tCov + 0.1));
  regGift('gift', GX, GY, GS);
  return <AbsoluteFill>
    <Head t={t} id="h0" lines={[{text: 'A BLESSING'}, {text: 'NEVER THANKED?', big: true}]} tin={-1} tout={ST[1] - 0.2} />
    <Head t={t} id="h1" lines={[{text: "THE QUR'AN'S WORD"}, {text: 'COVERED', big: true}]} tin={ST[1] + 0.04} />
    <ArabicWord word={WORD} y={622} size={80} />
    <Gift x={GX} y={GY} s={GS} cover={cover} lit={1} />
  </AbsoluteFill>;
};
// ---------- 1 the word ----------
const SlotWord: React.FC<{t: number}> = ({t}) => {
  const tr = outQuint((t - wt(2, 'shukr') + 0.1) / 0.4), hi = clamp((t - ST[3] + 0.1) / 0.2), g = pop(t, ST[3] - 0.05);
  reg('translit', 'translit', 'stage', 200, 820, 880, 892, tr);
  regGift('gift', CX, 1080, 240, g);
  return <AbsoluteFill>
    <Head t={t} id="w" lines={[{text: 'ONE WORD', big: true}]} tin={ST[2] - 0.1} />
    <ArabicWord word={WORD} y={540} size={150} zoom={k(t, ST[2], 0.8)} />
    <div style={{position: 'absolute', left: 0, top: 820, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
      <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>shukr · <span style={hi > 0.5 ? {color: GOLDL} : {}}>gratitude</span></span>
    </div>
    {g > 0 && <Gift x={CX} y={1080 + (1 - Math.min(1, g)) * 30} s={240 * Math.min(1.04, g)} o={clamp(g * 2)} lit={clamp((t - ST[3]) / 0.4)} />}
  </AbsoluteFill>;
};
// ---------- 2 the opposite, the root ----------
const SlotOpposite: React.FC<{t: number}> = ({t}) => {
  const tc = wt(5, 'covering'), cv = inOut((t - tc + 0.15) / 0.7);
  return <AbsoluteFill>
    <Head t={t} id="o0" lines={[{text: 'ITS OPPOSITE'}, {text: 'KUFR', big: true}]} tin={ST[4] - 0.05} tout={ST[5] - 0.2} />
    <Head t={t} id="o1" lines={[{text: 'ITS ROOT:'}, {text: 'TO COVER', big: true}, {text: 'something already there', italic: true, at: wt(6, 'something') - 0.1}]} tin={ST[5] + 0.04} />
    <TwoCards t={t} y={740} h={440}
      a={{label: 'SHUKR', tin: ST[4] + 0.15, lit: [ST[4] + 0.3, wt(4, 'kufr') - 0.1], prop: (s) => <Gift x={0} y={0} s={s * 1.1} lit={1} />}}
      b={{label: 'KUFR', tin: wt(4, 'is') - 0.1, lit: [wt(4, 'kufr') - 0.1, 1e9], prop: (s) => <Gift x={0} y={0} s={s * 1.1} cover={cv} lit={1} />}} />
  </AbsoluteFill>;
};
// ---------- 3 the farmer ----------
const SlotFarmer: React.FC<{t: number}> = ({t}) => {
  const sd = pop(t, wt(7, 'farmer') - 0.1), drop = (t - wt(8, 'covers') + 0.05) / 0.7, cover = (t - wt(8, 'soil') + 0.25) / 0.5;
  const SY = 1000, SS = 500, sc = SS / 200;
  reg('soil', 'soil', 'stage', CX - 100 * sc, SY + 20 * sc, CX + 100 * sc, SY + 96 * sc);
  reg('seed', 'soil', 'stage', CX - 40, SY - 108 * sc, CX + 40, SY - 70 * sc, sd);
  return <AbsoluteFill>
    <Head t={t} id="f0" lines={[{text: 'IN ARABIC, A FARMER'}, {text: 'KAFIR', big: true, at: wt(7, 'kāfir') - 0.1}]} tin={ST[7] - 0.05} tout={ST[8] - 0.2} />
    <Head t={t} id="f1" lines={[{text: 'HE COVERS'}, {text: 'THE SEED', big: true}]} tin={ST[8] + 0.04} />
    <Soil x={CX} y={SY} s={SS} drop={drop} cover={cover} seed={clamp(sd * 2)} />
  </AbsoluteFill>;
};
// ---------- 4 the verse ----------
const ex = EX as any;
const MORE = [[-118, -96], [118, -96], [0, -150]];
const SlotVerse: React.FC<{t: number}> = ({t}) => {
  const tMore = wt(10, 'more'), tUn = wt(11, 'ungrateful'), cv = inOut((t - tUn + 0.1) / 0.8);
  return <AbsoluteFill>
    <Head t={t} id="v" lines={[{text: "IN THE QUR'AN"}, {text: 'SHUKR · KUFR', big: true}]} tin={ST[9] - 0.05} tout={ST[10] - 0.28} />
    <VerseCard t={t} t0={ST[10] - 0.08} t1={1e9} refTxt={'SURAH IBRAHIM  ·  14:7'} ar={ex['14:7']}
      hlT={[[1, wt(10, 'grateful') - 0.05], [2, wt(10, 'more') - 0.05], [4, tUn - 0.05]]}
      en={['“If you are grateful, I will surely give you more;', 'but if you are ungrateful, My punishment is severe.”']} />
    <TwoCards t={t} y={790} h={420}
      a={{label: 'GRATEFUL', tin: ST[10] + 0.15, lit: [wt(10, 'grateful') - 0.1, ST[11] + 0.1], prop: (s) => <>
        <Gift x={0} y={20} s={s} lit={1} />
        {MORE.map(([dx, dy], i) => {const q = pop(t, tMore - 0.1 + i * 0.15); return q > 0 && <Gift key={i} x={dx} y={dy + 40} s={78 * Math.min(1.04, q)} o={clamp(q * 2)} lit={0.6} />;})}
      </>}}
      b={{label: 'UNGRATEFUL', tin: ST[10] + 0.35, lit: [tUn - 0.1, 1e9], prop: (s) => <Gift x={0} y={20} s={s} cover={cv} />}} />
  </AbsoluteFill>;
};
// ---------- 5 what gratitude means ----------
const SlotMeaning: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="m" lines={[{text: 'GRATITUDE MEANS', big: true}]} tin={ST[12] - 0.05} />
  <Steps t={t} labels={['RECOGNISE IT', 'ACKNOWLEDGE IT', 'RESPOND TO IT']} at={[wt(12, 'recognising'), wt(13, 'acknowledging'), wt(14, 'responding')]} y0={720} h={160} gap={20} ticks />
</AbsoluteFill>;
// ---------- 6 kufr, here ----------
const SlotKufr: React.FC<{t: number}> = ({t}) => {
  const cv = inOut((t - wt(15, 'covering') + 0.15) / 0.7), st = outQuint((t - wt(16, 'never') - 0.05) / 0.35);
  regGift('gift', CX, 1000, 300);
  reg('tag-bless', 'tag-bless', 'stage', CX - 160, 1172, CX + 160, 1212);
  return <AbsoluteFill>
    <Head t={t} id="k0" lines={[{text: 'KUFR, HERE:'}, {text: 'COVERING IT', big: true}]} tin={ST[15] - 0.05} tout={ST[16] - 0.2} />
    <Head t={t} id="k1" lines={[{text: 'AS THOUGH IT WAS'}, {text: 'NEVER GIVEN', big: true}]} tin={ST[16] + 0.04} />
    <Gift x={CX} y={1000} s={300} cover={cv} lit={1} />
    <div style={{position: 'absolute', left: CX - 200, top: 1172, width: 400, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: F.cinzelB, color: GOLDL, opacity: 1 - 0.35 * st}}>
      <Struck p={st} size={32}><span style={{letterSpacing: '0.18em', marginRight: '-0.18em'}}>A BLESSING</span></Struck></div>
  </AbsoluteFill>;
};
// ---------- 7 the hard part ----------
const SlotHard: React.FC<{t: number}> = ({t}) => <AbsoluteFill><TitleCard t={t} text="THE HARD PART" tin={ST[17] - 0.05} tout={1e9} /></AbsoluteFill>;
// ---------- 8 no denial needed ----------
const SlotSilent: React.FC<{t: number}> = ({t}) => {
  const bb = pop(t, wt(18, 'deny') - 0.15), ban = outQuint((t - wt(18, 'deny') - 0.35) / 0.35);
  const cv = 0.45 * inOut((t - wt(18, 'cover') + 0.05) / 0.9) + 0.55 * inOut((t - wt(19, 'covers') + 0.2) / 0.6);
  reg('bubble', 'bubble', 'stage', 300 - 115, 900 - 115, 300 + 115, 900 + 115, bb);
  regGift('gift', 730, 1050, 300);
  return <AbsoluteFill>
    <Head t={t} id="s0" lines={[{text: "YOU DON'T HAVE TO"}, {text: 'DENY IT', big: true}]} tin={ST[18] - 0.05} tout={ST[19] - 0.2} />
    <Head t={t} id="s1" lines={[{text: 'UNACKNOWLEDGED'}, {text: 'COVERS IT TOO', big: true}]} tin={ST[19] + 0.04} />
    {bb > 0 && <Bubble x={300} y={900} s={200 * Math.min(1.04, bb)} o={clamp(bb * 2) * (1 - 0.4 * ban)} glow={0.1} />}
    {bb > 0 && <Mark kind="ban" x={300} y={900} size={220} p={ban} sw={14} />}
    <Gift x={730} y={1050} s={300} cover={cv} lit={1} />
  </AbsoluteFill>;
};
// ---------- 9 callback ----------
const SlotCallback: React.FC<{t: number}> = ({t}) => {
  const tc = wt(21, 'covered'), cv = 1 - inOut((t - wt(21, 'leave') + 0.05) / 0.7);
  regGift('gift', GX, GY, GS);
  return <AbsoluteFill>
    <Head t={t} id="c0" lines={[{text: 'A BLESSING'}, {text: 'NEVER THANKED?', big: true}]} tin={ST[20] - 0.05} tout={ST[21] - 0.25} />
    <Head t={t} id="c1" lines={[{text: "DON'T LEAVE IT"}, {text: 'COVERED', big: true, strike: tc + 0.02}]} tin={ST[21] - 0.02} />
    <ArabicWord word={WORD} y={622} size={80} />
    <Gift x={GX} y={GY} s={GS} cover={cv} lit={1} />
  </AbsoluteFill>;
};
// ---------- 10 the end question ----------
const SlotAsk: React.FC<{t: number}> = ({t}) => {
  const tell = pop(t, ST[24] - 0.1);
  const a = [wt(23, 'recognising'), wt(23, 'acknowledging'), wt(23, 'responding')];
  reg('tell', 'tell', 'stage', 250, 1180, 930, 1242, tell);
  return <AbsoluteFill>
    <Head t={t} id="ask" lines={[{text: 'WHICH IS'}, {text: 'HARDEST?', big: true}]} tin={ST[22] + 0.12} />
    <Steps t={t} labels={['RECOGNISING', 'ACKNOWLEDGING', 'RESPONDING']} at={[ST[22] + 0.55, ST[22] + 0.75, ST[22] + 0.95]} y0={720} h={130} gap={16}
      lit={[[a[0] - 0.1, a[1] - 0.1], [a[1] - 0.1, a[2] - 0.1], [a[2] - 0.1, ST[24]]]} />
    {tell > 0 && <div style={{position: 'absolute', left: 0, top: 1180, width: W, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: clamp(tell * 2)}}>
      <span style={{fontFamily: F.cinzelB, fontSize: 46, letterSpacing: '0.1em', color: GOLDL}}>TELL ME BELOW</span>
      <svg width={54} height={60} viewBox="0 0 54 60" style={{transform: `translateY(${6 * Math.sin(t * 6)}px)`}}><path d="M 27 4 L 27 46 M 8 30 L 27 52 L 46 30" stroke={GOLDL} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>}
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotWord, SlotOpposite, SlotFarmer, SlotVerse, SlotMeaning, SlotKufr, SlotHard, SlotSilent, SlotCallback, SlotAsk];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  if (!noEnd) qaBegin();
  const dim = win(t, ST[17] - 0.4, ST[18] + 0.6, 0.6, 0.8);
  return <AbsoluteFill>
    <Background t={t} dim={dim} />
    {t < VEND + 0.35 && <>
      <div style={{opacity: 1 - gone(t, VEND + 0.15)}}><Strip t={t} bounds={BOUNDS} slots={SLOTS} /></div>
      <Captions t={t} LINES={LINES} vend={VEND} keys={KEYS} from={1} to={24} />
      <Chrome n={N} t={t} vend={VEND} />
    </>}
    {!noEnd && <EndCard t={t} vend={VEND} followAt={LINES[26].start} n={N} />}
    {!noEnd && <QAReport t={t} skip={stripMoving(t, BOUNDS) || t > VEND - 0.2} />}
  </AbsoluteFill>;
};

export const Ep15: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
