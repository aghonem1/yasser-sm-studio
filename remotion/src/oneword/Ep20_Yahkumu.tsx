import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep20.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, CX, GOLDL, CREAM, RED, SLATE, SIZE, clamp, lerp, inOut, outQuint, k, win, pop, gone,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, Struck, Tag, ArabicWord, TwoCards, VerseCard, TitleCard, Card,
  Orb, Heart, Padlock, Bubble, Magnifier, Books, Gavel, Scale, Wall, Clash, reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 20 · yaḥkumu (يَحْكُمُ) — The Mirror Ch.2 p.18–21 ("Belief and Human Judgement", "Final Judgement Requires Complete
// Knowledge"), 22:69. Built on the One Word kit, copied from Ep13_Mudhakkir.tsx (RUNBOOK §5 style lock).
// THROUGH-LINE: the gavel. You hold it over an argument (hook) → it is taken from you and rises → the just judge's gavel waits for
// facts, parties, evidence → "I know your final destiny" is a gavel, banned → the gavel comes down on the other person (wronging
// others) and is dropped → at the callback it is taken from you again.
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK     0 Who settles your religious    WHO SETTLES RELIGIOUS / ARGUMENTS? + يَحْكُمُ on frame 1; two voices (gold | slate bubble)
//               arguments?                     clash (red burst flickering); YOU below, a gavel swings in over YOU from 0.12 s
//             1 Not you. God.                 on "Not": ban ring over the gavel, YOU struck; on "God": NOT YOU. / GOD.; the gavel rises
//                                             out of your reach and the clash goes out (God is never drawn: only the word)
//  1 WORD     2–3 One word: yaḥkumu. He judges. ONE WORD; the Arabic word large; "yaḥkumu · He judges"; a gavel strikes on "judges"
//  2 VERSE    4–7 The Qur'an says + 22:69     THE QUR'AN SAYS; verse card (يَحۡكُمُ lights on "judge", تَخۡتَلِفُونَ on "differed");
//                                             under it two calm cards: HE JUDGES (scale) | YOUR DIFFERENCES (two bubbles)
//  3 WORLDS   8 Differences exist here         DIFFERENCES / THIS WORLD: card THIS WORLD (two voices clashing) lights
//             9 judgement belongs to the next FINAL JUDGEMENT / THE NEXT: → badge, card THE NEXT (scale) lights
//  4 JUDGE   10–11 a just judge needs facts,   A JUST JUDGE / never decides without: FACTS (books) · PARTIES (two people) · EVIDENCE
//               parties, evidence             (magnifier) pop and tick as said; only then the gavel strikes
//  5 MORE    12–14 far more: spoken, hidden,   GOD'S JUDGEMENT / NEEDS FAR MORE: 2×2 cards SPOKEN (bubble) · HIDDEN (padlock) ·
//               intention, limitation         INTENTION (heart) · LIMITATION (wall) pop as said
//            15 Only God has that knowledge   ONLY GOD / has that knowledge: all four cards light together
//  6 HARD    16 Here's the hard part.         THE HARD PART, the light dims
//  7 CLAIM   17–18 "This is what I believe"   “THIS IS WHAT / I BELIEVE”; card FAITH (bubble) ✓ on "faith"
//            19–20 "I know your final destiny" “I KNOW YOUR / FINAL DESTINY” in red; card A VERDICT (gavel) banned on "claim"
//  8 STAKES  21 Claim that judgement           CLAIM THAT / JUDGEMENT: YOU picks up the gavel; it travels over to OTHERS
//            22 you risk wronging others      AND YOU RISK / WRONGING OTHERS: it strikes, a red burst on OTHERS
//            23–24 disagree strongly, remain   DISAGREE STRONGLY, / REMAIN JUST: the gavel is dropped, two bubbles argue above YOU and
//               just                          OTHERS, a level scale pops between them, ✓ on "just"
//  9 CALLBACK 25–26 Who settles…? Not you. God. frame 1 returns; on "Not" the ban, YOU struck; on "God" NOT YOU. / GOD., the gavel rises
// 10 ASK    27–30 end question                WHICH DO YOU / HEAR MORE OFTEN?; “I BELIEVE” (bubble) | OR | “YOUR DESTINY” (gavel) lit as
//                                             said; TELL ME BELOW
//    END    31–32                             end card
// SILENT TEST: two voices clash under a gavel you hold → the gavel is banned and taken up; the verse card over HE JUDGES |
// YOUR DIFFERENCES; THIS WORLD → THE NEXT; a judge who waits for facts, parties and evidence before striking; four things only God
// sees lighting together; FAITH ✓ vs A VERDICT on someone's destiny banned; the gavel hitting the other person, then dropped for a
// level scale between two arguing bubbles; the hook frame again; the two quotes as the question. Each picture belongs to its line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 20, WORD = 'يَحْكُمُ';
const BOUNDS = [ST[2] + 0.45, ST[4], ST[8], ST[10], ST[12] + 0.4, ST[16], ST[17], ST[21], ST[25], ST[27]];
const KEYS: Record<number, string> = {1: 'God.', 2: 'yaḥkumu.', 3: 'judges.', 4: "Qur'an", 5: 'judge', 6: 'Resurrection', 7: 'differed.”', 8: 'world.', 9: 'next.',
  10: 'judge', 11: 'evidence.', 12: 'more:', 13: 'hidden,', 14: 'intention,', 15: 'God', 16: 'hard', 17: 'believe', 18: 'faith.', 19: 'destiny,”', 20: 'God.',
  21: 'yourself,', 22: 'wronging', 23: 'disagree', 24: 'just.', 25: 'settles', 26: 'God.', 27: 'often:', 28: 'believe,”', 29: 'destiny”?', 30: 'below.'};
const ex = EX as any;

/** two voices that clash (gold | slate) */
const TwoVoices: React.FC<{t: number; y: number; s: number; o?: number; clash?: number; dx?: number; id: string}> = ({t, y, s, o = 1, clash = 1, dx = 240, id}) => {
  if (o <= 0) return null;
  reg(`${id}-l`, `${id}-l`, 'stage', CX - dx - s * 0.42, y - s * 0.4, CX - dx + s * 0.42, y + s * 0.38, o);
  reg(`${id}-r`, `${id}-r`, 'stage', CX + dx - s * 0.42, y - s * 0.4, CX + dx + s * 0.42, y + s * 0.38, o);
  return <>
    <Bubble x={CX - dx} y={y} s={s} o={o} />
    <Bubble x={CX + dx} y={y} s={s} o={o} tone="slate" flip glow={0.15} />
    {clash > 0 && <Clash x={CX} y={y - s * 0.08} s={s * 0.62 * (0.9 + 0.1 * Math.min(1, clash))} o={o * clamp(clash)} t={t} />}
  </>;
};

/** the hook / callback picture: two voices clash, a gavel over YOU; "Not" bans it, "God" lifts it away */
const YOU = {x: CX, y: 1168};
const Dispute: React.FC<{t: number; t0: number; tNot: number; tGod: number; id: string}> = ({t, t0, tNot, tGod, id}) => {
  const swing = t0 < 0 ? 1 : pop(t, t0 + 0.12), banP = outQuint((t - tNot) / 0.3), rise = inOut((t - tGod + 0.05) / 0.9);
  const strike = 0.5 + 0.5 * Math.sin((t - t0) * 5.5);
  const gy = lerp(1020, 760, rise), go = clamp(swing * 2) * (1 - rise);
  const calm = clamp((t - tGod) / 0.5);
  reg(`${id}-gavel`, `${id}-gavel`, 'stage', CX - 110, gy - 95, CX + 110, YOU.y + 80, go);
  return <>
    <TwoVoices t={t} y={830} s={230} clash={1 - calm} id={`${id}-v`} />
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, transform: `translateY(${(1 - Math.min(1, swing)) * -60}px)`}}>
      <Gavel x={CX + 20} y={gy} s={190} o={go} strike={rise > 0 ? 0 : strike * clamp(1 - banP)} />
    </div>
    <Orb x={YOU.x} y={YOU.y} r={22} />
    <div style={{position: 'absolute', left: 0, top: YOU.y + 34, width: W, textAlign: 'center'}}>
      <span style={{fontFamily: F.cinzelB, color: banP > 0.5 ? RED : GOLDL}}><Struck p={banP} size={34}><span style={{letterSpacing: '0.18em', marginRight: '-0.18em'}}>YOU</span></Struck></span></div>
    {banP > 0 && <div style={{opacity: 1 - rise}}><Mark kind="ban" x={CX} y={1030} size={250} p={banP} sw={14} /></div>}
  </>;
};

// ---------- 0 hook ----------
const SlotHook: React.FC<{t: number}> = ({t}) => {
  const tNot = wt(1, 'not'), tGod = wt(1, 'god');
  return <AbsoluteFill>
    <Head t={t} id="h0" lines={[{text: 'WHO SETTLES RELIGIOUS'}, {text: 'ARGUMENTS?', big: true}]} tin={-1} tout={tGod - 0.25} />
    <Head t={t} id="h1" lines={[{text: 'NOT YOU.', c: 'red'}, {text: 'GOD.', big: true}]} tin={tGod - 0.02} />
    <ArabicWord word={WORD} y={600} size={78} o={1 - gone(t, tGod - 0.05)} />
    <Dispute t={t} t0={-1} tNot={tNot} tGod={tGod} id="hk" />
  </AbsoluteFill>;
};
// ---------- 1 the word ----------
const SlotWord: React.FC<{t: number}> = ({t}) => {
  const tr = outQuint((t - wt(2, 'yaḥkumu') + 0.1) / 0.4), hi = clamp((t - ST[3] + 0.1) / 0.2);
  const g = pop(t, ST[3] - 0.3), tj = wt(3, 'judges');
  reg('translit', 'translit', 'stage', 200, 820, 880, 892, tr);
  reg('gavel-w', 'gavel-w', 'stage', 430, 990, 650, 1210, g);
  return <AbsoluteFill>
    <Head t={t} id="w" lines={[{text: 'ONE WORD', big: true}]} tin={ST[2] - 0.1} />
    <ArabicWord word={WORD} y={540} size={150} zoom={k(t, ST[2], 0.8)} />
    <div style={{position: 'absolute', left: 0, top: 820, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
      <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>yaḥkumu · <span style={hi > 0.5 ? {color: GOLDL} : {}}>He judges</span></span>
    </div>
    <Gavel x={560} y={1110} s={200 * Math.min(1.04, g)} o={clamp(g * 2)} strike={clamp((t - tj + 0.05) / 0.35)} />
  </AbsoluteFill>;
};
// ---------- 2 the verse ----------
const VoicesProp = (s: number) => <>
  <Bubble x={-s * 0.3} y={-s * 0.12} s={s * 0.62} />
  <Bubble x={s * 0.3} y={s * 0.12} s={s * 0.62} tone="slate" flip glow={0.15} />
</>;
const SlotVerse: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="v" lines={[{text: "THE QUR'AN SAYS", big: true}]} tin={ST[4] - 0.05} tout={ST[5] - 0.28} />
  <VerseCard t={t} t0={ST[5] - 0.08} t1={1e9} refTxt={'SURAH AL-HAJJ  ·  22:69'} ar={ex['22:69']} fs={44}
    hlT={[[1, wt(5, 'judge') - 0.05], [8, wt(7, 'differed') - 0.05]]}
    en={['“God will judge between you on the Day of Resurrection', 'concerning the matters over which you differed.”']} />
  <TwoCards t={t} y={810} h={420}
    a={{label: 'HE JUDGES', tin: ST[5] + 0.3, lit: [wt(5, 'judge') - 0.1, ST[8] + 0.3], prop: (s) => <Scale x={0} y={0} s={s} />}}
    b={{label: 'YOUR DIFFERENCES', tin: ST[7] - 0.2, lit: [wt(7, 'differed') - 0.1, ST[8] + 0.3], prop: (s) => VoicesProp(s)}} />
</AbsoluteFill>;
// ---------- 3 this world, the next ----------
const SlotWorlds: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="w8" lines={[{text: 'DIFFERENCES'}, {text: 'THIS WORLD', big: true}]} tin={ST[8] - 0.05} tout={ST[9] - 0.2} />
  <Head t={t} id="w9" lines={[{text: 'FINAL JUDGEMENT'}, {text: 'THE NEXT', big: true}]} tin={ST[9] + 0.04} />
  <TwoCards t={t} y={760} h={440} or={wt(9, 'belongs') - 0.1} orText="→"
    a={{label: 'THIS WORLD', tin: ST[8] + 0.1, lit: [wt(8, 'differences') - 0.1, ST[9] + 0.1], prop: (s) => <>
      {VoicesProp(s)}<Clash x={0} y={-s * 0.05} s={s * 0.34} t={t} o={1 - clamp((t - ST[9]) / 0.4) * 0.6} /></>}}
    b={{label: 'THE NEXT', tin: wt(9, 'final') - 0.15, lit: [wt(9, 'god') - 0.1, 1e9], prop: (s) => <Scale x={0} y={0} s={s} />}} />
</AbsoluteFill>;
// ---------- 4 a just judge ----------
const THREE: [string, number, string][] = [['FACTS', 60, 'facts'], ['PARTIES', 390, 'parties'], ['EVIDENCE', 720, 'evidence']];
const SlotJudge: React.FC<{t: number}> = ({t}) => {
  const tEv = wt(11, 'evidence'), g = pop(t, ST[10] + 0.1), hit = clamp((t - tEv - 0.3) / 0.35);
  reg('gavel-j', 'gavel-j', 'stage', 430, 1060, 650, 1250, g);
  return <AbsoluteFill>
    <Head t={t} id="j" lines={[{text: 'A JUST JUDGE', big: true}, {text: 'never decides without', italic: true, at: wt(10, 'doesnt') - 0.1}]} tin={ST[10] - 0.05} />
    {THREE.map(([label, x, w], i) => {
      const at = wt(11, w), p = pop(t, at - 0.25), tick = outQuint((t - at - 0.1) / 0.3);
      if (p <= 0) return null; reg(`j-${label}`, `j-${label}`, 'stage', x, 720, x + 300, 1020, p);
      return <React.Fragment key={label}>
        <Card x={x} y={720} w={300} h={300} o={p} lit={tick}>
          <div style={{position: 'absolute', left: 150, top: 120, width: 0, height: 0}}>
            {i === 0 && <Books x={0} y={0} s={SIZE.S * 1.15} />}
            {i === 1 && <><Orb x={-40} y={0} r={20} /><Orb x={40} y={0} r={20} warm={false} /></>}
            {i === 2 && <Magnifier x={0} y={0} s={SIZE.S * 1.1} rot={-8} />}
          </div>
          <div style={{position: 'absolute', top: 222, width: 300, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 34, letterSpacing: '0.08em', color: tick > 0.5 ? GOLDL : CREAM}}>{label}</div>
        </Card>
        <Mark kind="check" x={x + 258} y={762} size={56} p={tick} sw={11} />
      </React.Fragment>;
    })}
    <Gavel x={560} y={1150} s={170 * Math.min(1.04, g)} o={clamp(g * 2)} strike={hit} />
  </AbsoluteFill>;
};
// ---------- 5 far more ----------
const FOUR: [string, number, number, number, string][] = [['SPOKEN', 60, 740, 13, 'spoken'], ['HIDDEN', 580, 740, 13, 'hidden'], ['INTENTION', 60, 980, 14, 'intention'], ['LIMITATION', 580, 980, 14, 'limitation']];
const SlotMore: React.FC<{t: number}> = ({t}) => {
  const all = clamp((t - wt(15, 'god') + 0.1) / 0.35);
  return <AbsoluteFill>
    <Head t={t} id="m12" lines={[{text: "GOD'S JUDGEMENT"}, {text: 'NEEDS FAR MORE', big: true}]} tin={ST[12] - 0.05} tout={ST[15] - 0.25} />
    <Head t={t} id="m15" lines={[{text: 'ONLY GOD', big: true}, {text: 'has that knowledge', italic: true, at: wt(15, 'has') - 0.1}]} tin={ST[15] + 0.02} />
    {FOUR.map(([label, x, y, li, w], i) => {
      const at = wt(li, w), p = pop(t, at - 0.25), lit = Math.max(win(t, at - 0.05, at + 0.9, 0.15, 0.3), all);
      if (p <= 0) return null; reg(`f-${label}`, `f-${label}`, 'stage', x, y, x + 440, y + 210, p);
      return <Card key={label} x={x} y={y} w={440} h={210} o={p} lit={lit}>
        <div style={{position: 'absolute', left: 100, top: 105, width: 0, height: 0}}>
          {i === 0 && <Bubble x={0} y={0} s={SIZE.S} glow={0.2 + 0.5 * lit} />}
          {i === 1 && <Padlock x={0} y={4} s={SIZE.S} red={false} />}
          {i === 2 && <Heart x={0} y={0} s={SIZE.S} glow={0.2 + 0.6 * lit} />}
          {i === 3 && <Wall x={0} base={56} w={92} h={108} p={1} />}
        </div>
        <div style={{position: 'absolute', left: 188, top: 0, height: 210, display: 'flex', alignItems: 'center', fontFamily: F.cinzelB, fontSize: 34, letterSpacing: '0.06em', color: lit > 0.5 ? GOLDL : CREAM}}>{label}</div>
      </Card>;
    })}
  </AbsoluteFill>;
};
// ---------- 6 the hard part ----------
const SlotHard: React.FC<{t: number}> = ({t}) => <AbsoluteFill><TitleCard t={t} text="THE HARD PART" tin={ST[16] - 0.05} tout={1e9} /></AbsoluteFill>;
// ---------- 7 faith vs a verdict ----------
const SlotClaim: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="c17" lines={[{text: '“THIS IS WHAT'}, {text: 'I BELIEVE”', big: true}]} tin={wt(17, 'this') - 0.1} tout={wt(19, 'i') - 0.32} />
  <Head t={t} id="c19" lines={[{text: '“I KNOW YOUR'}, {text: 'FINAL DESTINY”', big: true, c: 'red'}]} tin={wt(19, 'i') - 0.1} />
  <TwoCards t={t} y={770} h={440}
    a={{label: 'FAITH', tin: ST[17] + 0.4, lit: [wt(18, 'statement') - 0.1, ST[19] + 0.2], mark: 'check', markAt: wt(18, 'faith'), prop: (s, lit) => <Bubble x={0} y={0} s={s} glow={0.2 + 0.6 * lit} />}}
    b={{label: 'A VERDICT', tin: wt(19, 'know') - 0.2, mark: 'ban', markAt: wt(20, 'claim'), dimAfterMark: true, prop: (s) => <Gavel x={0} y={0} s={s} />}} />
</AbsoluteFill>;
// ---------- 8 the stakes ----------
const ME = {x: 290, y: 1120}, THEM = {x: 790, y: 1120};
const SlotStakes: React.FC<{t: number}> = ({t}) => {
  const tW = wt(22, 'wronging'), g = pop(t, ST[21] + 0.05), travel = inOut((t - wt(21, 'for') + 0.1) / 0.8);
  const hit = clamp((t - tW + 0.15) / 0.3), drop = inOut((t - ST[23] + 0.05) / 0.5), burst = pop(t, tW + 0.05) * (1 - drop);
  const voices = pop(t, wt(23, 'disagree') - 0.15), sc = pop(t, ST[24] - 0.05), ok = outQuint((t - wt(24, 'just') - 0.05) / 0.3);
  const gx = lerp(ME.x + 40, THEM.x + 40, travel), gy = lerp(960, 975, travel) - drop * 70;
  reg('st-gavel', 'st-gavel', 'stage', gx - 120, gy - 95, gx + 100, gy + 95, clamp(g * 2) * (1 - drop));
  reg('st-scale', 'st-scale', 'stage', CX - 110, 1010, CX + 110, 1230, sc);
  return <AbsoluteFill>
    <Head t={t} id="s21" lines={[{text: 'CLAIM THAT'}, {text: 'JUDGEMENT', big: true}]} tin={ST[21] - 0.05} tout={ST[22] - 0.2} />
    <Head t={t} id="s22" lines={[{text: 'AND YOU RISK'}, {text: 'WRONGING OTHERS', big: true, c: 'red'}]} tin={ST[22] + 0.04} tout={ST[23] - 0.2} />
    <Head t={t} id="s23" lines={[{text: 'DISAGREE STRONGLY,'}, {text: 'REMAIN JUST', big: true, at: ST[24] - 0.05}]} tin={ST[23] + 0.04} />
    <Orb x={ME.x} y={ME.y} r={22} id="me" />
    <Tag x={ME.x} y={ME.y + 40} o={1} text="YOU" group="me" />
    <Orb x={THEM.x} y={THEM.y} r={22} warm={false} id="them" />
    <Tag x={THEM.x} y={THEM.y + 40} o={1} text="OTHERS" c={SLATE} group="them" />
    {burst > 0 && <Clash x={THEM.x} y={THEM.y} s={150 * Math.min(1.05, burst)} o={clamp(burst * 2) * 0.9} t={t} />}
    <Gavel x={gx} y={gy} s={180 * Math.min(1.04, g)} o={clamp(g * 2) * (1 - drop)} strike={hit} />
    {voices > 0 && <>
      <Bubble x={ME.x + 20} y={890} s={170 * Math.min(1.04, voices)} o={clamp(voices * 2)} />
      <Bubble x={THEM.x - 20} y={890} s={170 * Math.min(1.04, voices)} o={clamp(voices * 2)} tone="slate" flip glow={0.15} />
    </>}
    {sc > 0 && <Scale x={CX} y={1120} s={200 * Math.min(1.04, sc)} o={clamp(sc * 2)} tilt={0} />}
    {sc > 0 && <Mark kind="check" x={CX + 120} y={1010} size={64} p={ok} sw={11} />}
  </AbsoluteFill>;
};
// ---------- 9 callback ----------
const SlotCallback: React.FC<{t: number}> = ({t}) => {
  const tNot = wt(26, 'not'), tGod = wt(26, 'god');
  return <AbsoluteFill>
    <Head t={t} id="cb0" lines={[{text: 'WHO SETTLES RELIGIOUS'}, {text: 'ARGUMENTS?', big: true}]} tin={ST[25] - 0.05} tout={tGod - 0.25} />
    <Head t={t} id="cb1" lines={[{text: 'NOT YOU.', c: 'red'}, {text: 'GOD.', big: true}]} tin={tGod - 0.02} />
    <ArabicWord word={WORD} y={600} size={78} o={1 - gone(t, tGod - 0.05)} />
    <Dispute t={t} t0={ST[25] - 0.1} tNot={tNot} tGod={tGod} id="cb" />
  </AbsoluteFill>;
};
// ---------- 10 the end question ----------
const SlotAsk: React.FC<{t: number}> = ({t}) => {
  const tell = pop(t, ST[30] - 0.1);
  reg('tell', 'tell', 'stage', 250, 1188, 930, 1250, tell);
  return <AbsoluteFill>
    <Head t={t} id="ask" lines={[{text: 'WHICH DO YOU'}, {text: 'HEAR MORE OFTEN?', big: true}]} tin={ST[27] - 0.05} />
    <TwoCards t={t} y={740} h={420} or={wt(29, 'or') - 0.05}
      a={{label: '“I BELIEVE”', tin: ST[27] + 0.25, lit: [ST[28] - 0.1, wt(29, 'or') + 0.05], prop: (s, lit) => <Bubble x={0} y={0} s={s} glow={0.2 + 0.6 * lit} />}}
      b={{label: '“YOUR DESTINY”', tin: ST[27] + 0.5, lit: [wt(29, 'destiny') - 0.2, ST[30] + 0.2], prop: (s) => <Gavel x={0} y={0} s={s} />}} />
    {tell > 0 && <div style={{position: 'absolute', left: 0, top: 1188, width: W, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: clamp(tell * 2)}}>
      <span style={{fontFamily: F.cinzelB, fontSize: 46, letterSpacing: '0.1em', color: GOLDL}}>TELL ME BELOW</span>
      <svg width={54} height={60} viewBox="0 0 54 60" style={{transform: `translateY(${6 * Math.sin(t * 6)}px)`}}><path d="M 27 4 L 27 46 M 8 30 L 27 52 L 46 30" stroke={GOLDL} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>}
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotWord, SlotVerse, SlotWorlds, SlotJudge, SlotMore, SlotHard, SlotClaim, SlotStakes, SlotCallback, SlotAsk];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  if (!noEnd) qaBegin();
  const dim = win(t, ST[16] - 0.4, ST[17] + 0.6, 0.6, 0.8);
  return <AbsoluteFill>
    <Background t={t} dim={dim} />
    {t < VEND + 0.35 && <>
      <div style={{opacity: 1 - gone(t, VEND + 0.15)}}><Strip t={t} bounds={BOUNDS} slots={SLOTS} /></div>
      <Captions t={t} LINES={LINES} vend={VEND} keys={KEYS} from={1} to={30} />
      <Chrome n={N} t={t} vend={VEND} />
    </>}
    {!noEnd && <EndCard t={t} vend={VEND} followAt={LINES[32].start} n={N} />}
    {!noEnd && <QAReport t={t} skip={stripMoving(t, BOUNDS) || t > VEND - 0.2} />}
  </AbsoluteFill>;
};

export const Ep20: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
