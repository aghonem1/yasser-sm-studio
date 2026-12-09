import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep22.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, CX, GOLD, GOLDL, CREAM, RED, NAVY, SIZE, clamp, lerp, inOut, outQuint, outCubic, k, win, pop, gone,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, Tag, ArabicWord, TwoCards, VerseCard, TitleCard, Card,
  Heart, House, Lantern, Shield, Scale, Gift, Magnifier, Arrow, Frost,
  reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 22 · jazāʾ (جَزَاء) — The Mirror Ch.3 p.27 ("People Are Known Through Their Conduct"), 55:60; the hard part from
// p.29 ("Prejudice Creates Walls"). Built on the One Word kit, copied from Ep13_Mudhakkir.tsx via Ep21 (RUNBOOK §5 style lock).
// THROUGH-LINE: a gift (kindness) between two houses: a slate house (a person of another faith, no religious symbol) and a gold
// house (you). In the hook the gift arrives and frost forms over your house (coldness) → banned → your house lights. The gift is
// the word's picture, the action we judge by, the goodness in the verse (one gift for one gift), the kindness that must not meet
// frost, the kindness the prejudiced cover with a cloth; at the callback it arrives again and is carried back (repaid).
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK      0–2 Not Muslim, but kind to    NOT MUSLIM, BUT KIND? / DON'T BE COLD. + جَزَاء on frame 1; the gift is already moving
//                you? Don't be cold.          from the slate house to your gold house; frost pops over your house on "Don't", is
//                                             banned on "cold", melts, and your house lights up
//  1 WORD      3–4 One word: jazāʾ. Reward.   ONE WORD; the Arabic word large; "jazā’ · reward"; the gift pops and shines on "reward"
//  2 ACTIONS   5–6 by their actions, not by   BY THEIR ACTIONS / NOT BY GUESSES ABOUT THEIR FINAL ACCOUNT: cards ACTIONS (the gift) ✓
//                guesses about their final    and GUESSES (a magnifier over a heart: the hidden heart) ✗, each as said
//                account.
//  3 DESERVE   7–12 neighbour → respect,      a three-row list built as said: NEIGHBOUR (slate house) → RESPECT ✓; COLLEAGUE (shield:
//                colleague → recognition,     honesty) → RECOGNITION ✓; FRIEND (heart) → GRATITUDE ✓; the headline swaps per pair
//                friend → gratitude
//  4 WHATEVER  13 Whatever his religion.      WHATEVER / HIS RELIGION: three different houses (gable gold, flat slate, vault sand)
//                                             light up one after another, the same light for each
//  5 VERSE     14–16 The Qur'an asks + 55:60  THE QUR'AN ASKS; verse card (جَزَآءُ lights on "reward", each ٱلۡإِحۡسَٰن on its
//                                             "goodness"); under it two calm cards GOODNESS → GOODNESS (a gift answered by a gift)
//  6 COLD      17–19 Islam doesn't teach us   ISLAM DOESN'T TEACH / COLDNESS: HIS KINDNESS (slate house + gift) → COLDNESS (frost),
//                to answer kindness with      banned on "coldness"; BECAUSE THEY FOLLOW / ANOTHER FAITH
//                coldness, because they
//                follow another faith.
//  7 GRATITUDE 20–21 Gratitude and loyalty    GRATITUDE (heart) ✓ and LOYALTY (the gift) ✓ as said; PART OF / GOOD CHARACTER: both lit
//                to goodness are part of
//                good character.
//  8 HARD      22 Here's the hard part.       THE HARD PART, the light dims
//  9 IMAGINE   23–25 Some imagine that        SOME IMAGINE / HIS KINDNESS → WEAKENS / THEIR LOYALTY?: the gift (his kindness) and a
//                acknowledging a non-Muslim's lantern (loyalty); a tick on the gift on "acknowledging"; on "weakens" a red arrow runs
//                kindness weakens their       from gift to lantern and the lantern flickers (what they imagine)
//                loyalty to Islam.
// 10 IGNORE    26–27 So they ignore his       IGNORE HIS GOODNESS: a cloth drops over the gift; SEARCH FOR HIS FAULTS: a magnifier
//                goodness, and search for his sweeps over his house and red ✗ marks appear on it
//                faults.
// 11 LENS      28–31 Religion stops being a   A SCALE OF JUSTICE (scale, lit, then goes dark on "stops") → A LENS (magnifier with red
//                scale of justice; a lens     marks), ✗ on "faults"; THAT SEES ONLY FAULTS
//                that sees only faults.
// 12 CALLBACK  32–35 So: not Muslim, but kind frame 1 returns: the gift arrives, frost pops on "Don't", banned on "cold", your house
//                to you? Don't be cold. Repay lights; on "Repay" the gift is carried back to his house and both houses glow
//                goodness with goodness.
// 13 ASK       36–38 end question             WHO WAS KIND / TO YOU LATELY?; NEIGHBOUR | COLLEAGUE | FRIEND cards (same props as the
//                                             list), lit as said; TELL ME BELOW
//    END       39–40                          end card
// SILENT TEST: a gift crossing from a different house to yours while frost over yours is banned; the gift = reward; actions ✓
// guesses about the heart ✗; neighbour → respect, colleague → recognition, friend → gratitude; three different houses lit alike;
// the verse card over gift → gift; his kindness → frost banned; gratitude ✓ loyalty ✓; the gift with a red arrow to a flickering
// lantern; the gift covered and a magnifier finding red marks on his house; a scale going dark and a fault-finding lens ✗; the
// hook again ending with the gift carried back; which one was kind. Each picture belongs to its line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 22, WORD = 'جَزَاء';
const BOUNDS = [ST[3], ST[5], ST[7], ST[13], ST[14], ST[17], ST[20], ST[22], ST[23], ST[26], ST[28], ST[32], ST[36] + 0.2];
const KEYS: Record<number, string> = {1: 'kind', 2: 'cold.', 3: 'jazā’.', 4: 'Reward.', 5: 'actions,', 6: 'guesses', 7: 'neighbour', 8: 'respect.', 9: 'honest',
  10: 'recognition.', 11: 'friend', 12: 'gratitude.', 13: 'religion.', 14: "Qur'an", 15: 'reward', 16: 'goodness?”', 17: 'Islam', 18: 'coldness', 19: 'faith.',
  20: 'Gratitude,', 21: 'character.', 22: 'hard', 23: 'acknowledging', 24: 'kindness', 25: 'weakens', 26: 'ignore', 27: 'faults.', 28: 'stops', 29: 'scale',
  30: 'lens', 31: 'faults.', 32: 'Muslim,', 33: 'kind', 34: 'cold.', 35: 'Repay', 36: 'kind', 37: 'friend?', 38: 'below.'};
const ex = EX as any;

// ---------- the through-line: the gift between his house and yours ----------
const HL = {x: 230, y: 1075}, HR = {x: 850, y: 1075}, HS = 300;
const G0 = {x: 625, y: 1150}, G1 = {x: 445, y: 1150}, GS = 140;
const Neighbours: React.FC<{t: number; t0: number; tKind: number; tDont: number; tCold: number; tRepay?: number; id: string}> = ({t, t0, tKind, tDont, tCold, tRepay, id}) => {
  const hp = t0 < 0 ? 1 : pop(t, t0);
  const arrive = t0 < 0 ? 0.25 + 0.75 * inOut(t / tKind) : inOut((t - t0 - 0.15) / Math.max(0.4, tKind - t0 - 0.15));
  const back = tRepay !== undefined ? inOut((t - tRepay + 0.05) / 0.9) : 0;
  const e = arrive * (1 - back);
  const gx = lerp(G0.x, G1.x, e), gy = lerp(G0.y, G1.y, e) - 140 * Math.sin(Math.PI * e);
  const fr = pop(t, tDont - 0.1), ban = outQuint((t - tCold + 0.02) / 0.3), melt = clamp((t - tCold - 0.35) / 0.4);
  const warm = clamp((t - tCold - 0.25) / 0.45), both = clamp((t - (tRepay ?? 1e9) - 0.7) / 0.4);
  const gp = t0 < 0 ? 1 : pop(t, t0 + 0.1);
  reg(`${id}-hl`, `${id}-hl`, 'stage', HL.x - 132, HL.y - 144, HL.x + 132, HL.y + 132, hp);
  reg(`${id}-hr`, `${id}-hr`, 'stage', HR.x - 132, HR.y - 144, HR.x + 132, HR.y + 132, hp);
  if (e > 0.98 || e < 0.02) reg(`${id}-gift`, `${id}-gift`, 'stage', gx - 66, gy - 66, gx + 66, gy + 66, gp);
  if (fr > 0.5 && melt < 0.5) reg(`${id}-frost`, `${id}-frost`, 'stage', HL.x - 90, 740, HL.x + 90, 920);
  return <>
    <House x={HL.x} y={HL.y} s={HS * Math.min(1.03, hp)} o={clamp(hp * 2)} lit={0.25 + 0.75 * warm} glow={0.08 + 0.4 * warm} />
    <House x={HR.x} y={HR.y} s={HS * Math.min(1.03, hp)} o={clamp(hp * 2)} tone="slate" roof="flat" lit={1} glow={0.2 + 0.25 * both} />
    <Gift x={gx} y={gy} s={GS * Math.min(1.04, gp)} o={clamp(gp * 2)} lit={0.5 + 0.5 * Math.max(warm, both)} />
    {fr > 0 && melt < 1 && <div style={{opacity: 1 - melt}}>
      <Frost x={HL.x} y={830} s={170 * Math.min(1.04, fr)} o={clamp(fr * 2)} spin={(t - tDont) * 14} />
      {ban > 0 && <Mark kind="ban" x={HL.x} y={830} size={210} p={ban} sw={13} />}
    </div>}
  </>;
};

// ---------- 0 hook ----------
const SlotHook: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="h0" lines={[{text: 'NOT MUSLIM, BUT KIND?', c: 'cream'}, {text: "DON'T BE COLD.", big: true}]} tin={-1} />
  <ArabicWord word={WORD} y={600} size={78} />
  <Neighbours t={t} t0={-1} tKind={wt(1, 'kind')} tDont={wt(2, 'don')} tCold={wt(2, 'cold')} id="hk" />
</AbsoluteFill>;
// ---------- 1 the word ----------
const SlotWord: React.FC<{t: number}> = ({t}) => {
  const tr = outQuint((t - wt(3, 'jaz') + 0.1) / 0.4), tRew = ST[4], hi = clamp((t - tRew + 0.1) / 0.2);
  const gp = pop(t, ST[3] + 0.25), lit = clamp((t - tRew) / 0.4);
  reg('translit', 'translit', 'stage', 200, 820, 880, 892, tr);
  reg('w-gift', 'w-gift', 'stage', CX - 100, 1010, CX + 100, 1210, gp);
  return <AbsoluteFill>
    <Head t={t} id="w" lines={[{text: 'ONE WORD', big: true}]} tin={ST[3] - 0.1} />
    <ArabicWord word={WORD} y={540} size={150} zoom={k(t, ST[3], 0.8)} />
    <div style={{position: 'absolute', left: 0, top: 820, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
      <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>jazā’ · <span style={hi > 0.5 ? {color: GOLDL} : {}}>reward</span></span>
    </div>
    <Gift x={CX} y={1110} s={190 * Math.min(1.04, gp)} o={clamp(gp * 2)} lit={lit} />
  </AbsoluteFill>;
};
// ---------- 2 actions, not guesses ----------
const HiddenHeart = (s: number) => <>
  <Heart x={-s * 0.08} y={s * 0.06} s={s * 0.62} glow={0.15} />
  <Magnifier x={s * 0.16} y={-s * 0.06} s={s * 0.82} rot={-15} />
</>;
const SlotActions: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="a5" lines={[{text: 'WE DEAL WITH PEOPLE'}, {text: 'BY THEIR ACTIONS', big: true, at: wt(5, 'by') - 0.1}]} tin={ST[5] - 0.05} tout={ST[6] - 0.22} />
  <Head t={t} id="a6" lines={[{text: 'NOT BY GUESSES', big: true, c: 'red'}, {text: 'ABOUT THEIR FINAL ACCOUNT', at: wt(6, 'about') - 0.1}]} tin={ST[6] + 0.02} />
  <TwoCards t={t} y={780} h={440}
    a={{label: 'ACTIONS', tin: ST[5] + 0.15, lit: [wt(5, 'actions') - 0.1, 1e9], mark: 'check', markAt: wt(5, 'actions') + 0.1, prop: (s, lit) => <Gift x={0} y={0} s={s * 0.9} lit={lit} />}}
    b={{label: 'GUESSES', tin: ST[6] - 0.1, mark: 'x', markAt: wt(6, 'account'), dimAfterMark: true, prop: (s) => HiddenHeart(s)}} />
</AbsoluteFill>;
// ---------- 3 who deserves what ----------
const ARROW = (o: number, y: number) => <svg width={60} height={50} viewBox="-30 -25 60 50" style={{position: 'absolute', left: 590, top: y - 25, opacity: o}}>
  <path d="M -22 0 L 14 0 M 2 -13 L 18 0 L 2 13" stroke={GOLDL} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
type Who = {who: string; prop: (s: number) => React.ReactNode; gets: string};
const WHO: Who[] = [
  {who: 'NEIGHBOUR', prop: (s) => <House x={0} y={6} s={s} tone="slate" roof="flat" lit={1} glow={0.2} />, gets: 'RESPECT'},
  {who: 'COLLEAGUE', prop: (s) => <Shield x={0} y={0} s={s * 0.95} />, gets: 'RECOGNITION'},
  {who: 'FRIEND', prop: (s) => <Heart x={0} y={0} s={s * 0.9} glow={0.4} />, gets: 'GRATITUDE'},
];
const Deserve: React.FC<{t: number; j: number; tWho: number; tLitWho: number; tGets: number; tLitGets: number; y: number; h: number}> = ({t, j, tWho, tLitWho, tGets, tLitGets, y, h}) => {
  const w = WHO[j], p = pop(t, tWho - 0.1), q = pop(t, tGets - 0.15), lw = clamp((t - tLitWho + 0.1) / 0.2), lg = outQuint((t - tLitGets - 0.05) / 0.3);
  if (p <= 0) return null;
  reg(`dw${j}`, `dw${j}`, 'stage', 60, y, 580, y + h, p);
  if (q > 0) reg(`dg${j}`, `dg${j}`, 'stage', 660, y, 1020, y + h, q);
  return <>
    <Card x={60} y={y} w={520} h={h} o={p} lit={lw}>
      <div style={{position: 'absolute', left: 100, top: h / 2, width: 0, height: 0}}>{w.prop(SIZE.S)}</div>
      <div style={{position: 'absolute', left: 190, top: 0, height: h, display: 'flex', alignItems: 'center', fontFamily: F.cinzelB, fontSize: 40, letterSpacing: '0.06em', color: lw > 0.5 ? GOLDL : CREAM}}>{w.who}</div>
    </Card>
    {ARROW(clamp(q * 2), y + h / 2)}
    {q > 0 && <Card x={660} y={y} w={360} h={h} o={q} lit={lg}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 360, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.cinzelB,
        fontSize: w.gets.length > 9 ? 34 : 40, letterSpacing: '0.06em', color: lg > 0.5 ? GOLDL : CREAM}}>{w.gets}</div>
    </Card>}
    {q > 0 && <Mark kind="check" x={1000} y={y + 18} size={56} p={lg} sw={11} />}
  </>;
};
const SlotDeserve: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="d7" lines={[{text: 'A NEIGHBOUR', c: 'cream'}, {text: 'DESERVES RESPECT', big: true, at: ST[8] - 0.05}]} tin={ST[7] - 0.05} tout={ST[9] - 0.22} />
  <Head t={t} id="d9" lines={[{text: 'A COLLEAGUE', c: 'cream'}, {text: 'DESERVES RECOGNITION', big: true, at: ST[10] - 0.05}]} tin={ST[9] + 0.02} tout={ST[11] - 0.22} />
  <Head t={t} id="d11" lines={[{text: 'A FRIEND', c: 'cream'}, {text: 'DESERVES GRATITUDE', big: true, at: ST[12] - 0.05}]} tin={ST[11] + 0.02} />
  {[0, 1, 2].map((j) => {const L = 7 + 2 * j; const nouns = ['neighbour', 'colleague', 'friend'], gets = ['respect', 'recognition', 'gratitude'];
    return <Deserve key={j} t={t} j={j} y={730 + j * 178} h={160} tWho={ST[L]} tLitWho={wt(L, nouns[j])} tGets={ST[L + 1]} tLitGets={wt(L + 1, gets[j])} />;})}
</AbsoluteFill>;
// ---------- 4 whatever his religion ----------
const HOUSES: {x: number; tone: 'gold' | 'slate' | 'sand'; roof: 'gable' | 'flat' | 'vault'}[] = [
  {x: 220, tone: 'slate', roof: 'flat'}, {x: 540, tone: 'sand', roof: 'vault'}, {x: 860, tone: 'gold', roof: 'gable'}];
const SlotWhatever: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="wh" lines={[{text: 'WHATEVER', c: 'cream'}, {text: 'HIS RELIGION', big: true, at: wt(13, 'his') - 0.1}]} tin={ST[13] - 0.05} />
  {HOUSES.map((h, i) => {
    const p = pop(t, ST[13] + 0.05 + 0.12 * i), lit = clamp((t - wt(13, 'religion') - 0.1 * i + 0.1) / 0.3);
    if (p <= 0) return null;
    reg(`wh${i}`, `wh${i}`, 'stage', h.x - 120, 945, h.x + 120, 1200, p);
    return <House key={i} x={h.x} y={1070} s={250 * Math.min(1.04, p)} o={clamp(p * 2)} tone={h.tone} roof={h.roof} lit={0.3 + 0.7 * lit} glow={0.05 + 0.45 * lit} />;
  })}
</AbsoluteFill>;
// ---------- 5 the verse ----------
const SlotVerse: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="v" lines={[{text: "THE QUR'AN ASKS", big: true}]} tin={ST[14] - 0.05} tout={ST[15] - 0.28} />
  <VerseCard t={t} t0={ST[15] - 0.08} t1={1e9} refTxt={'SURAH AL-RAHMAN  ·  55:60'} ar={ex['55:60']}
    hlT={[[1, wt(15, 'reward') - 0.05], [2, wt(15, 'goodness') - 0.05], [4, wt(16, 'goodness') - 0.05]]}
    en={['“Is the reward for goodness', 'anything but goodness?”']} />
  <TwoCards t={t} y={810} h={420} or={wt(16, 'anything') - 0.05} orText="→"
    a={{label: 'GOODNESS', tin: ST[15] + 0.3, lit: [wt(15, 'goodness') - 0.1, 1e9], prop: (s, lit) => <Gift x={0} y={0} s={s * 0.9} lit={lit} />}}
    b={{label: 'GOODNESS', tin: wt(16, 'anything') + 0.1, lit: [wt(16, 'goodness') - 0.1, 1e9], prop: (s, lit) => <Gift x={0} y={0} s={s * 0.9} lit={lit} />}} />
</AbsoluteFill>;
// ---------- 6 not with coldness ----------
const HisKindness = (s: number) => <>
  <House x={-s * 0.2} y={-s * 0.12} s={s * 0.66} tone="slate" roof="flat" lit={1} glow={0.15} />
  <Gift x={s * 0.24} y={s * 0.22} s={s * 0.5} lit={0.6} />
</>;
const SlotCold: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="c17" lines={[{text: "ISLAM DOESN'T TEACH"}, {text: 'COLDNESS', big: true, c: 'slate', at: wt(18, 'coldness') - 0.1}]} tin={ST[17] - 0.05} tout={ST[19] - 0.22} />
  <Head t={t} id="c19" lines={[{text: 'BECAUSE THEY FOLLOW'}, {text: 'ANOTHER FAITH', big: true, c: 'slate', at: wt(19, 'another') - 0.1}]} tin={ST[19] + 0.02} />
  <TwoCards t={t} y={780} h={440} or={wt(18, 'with') - 0.1} orText="→"
    a={{label: 'HIS KINDNESS', tin: ST[17] + 0.15, lit: [wt(18, 'kindness') - 0.1, 1e9], prop: (s) => HisKindness(s)}}
    b={{label: 'COLDNESS', tin: wt(18, 'with') - 0.15, mark: 'ban', markAt: wt(18, 'coldness') + 0.1, dimAfterMark: true, prop: (s) => <Frost x={0} y={0} s={s * 0.85} spin={t * 10} />}} />
</AbsoluteFill>;
// ---------- 7 gratitude is good character ----------
const SlotGratitude: React.FC<{t: number}> = ({t}) => {
  const ch = wt(21, 'character') - 0.1;
  return <AbsoluteFill>
    <Head t={t} id="g20" lines={[{text: 'GRATITUDE,'}, {text: 'LOYALTY TO GOODNESS', big: true, at: wt(20, 'loyalty') - 0.1}]} tin={ST[20] - 0.05} tout={ST[21] - 0.22} />
    <Head t={t} id="g21" lines={[{text: 'ARE PART OF'}, {text: 'GOOD CHARACTER', big: true, at: wt(21, 'good') - 0.1}]} tin={ST[21] + 0.02} />
    <TwoCards t={t} y={780} h={440}
      a={{label: 'GRATITUDE', tin: ST[20] + 0.1, lit: [wt(20, 'gratitude') - 0.1, 1e9], mark: 'check', markAt: wt(20, 'gratitude') + 0.25, prop: (s, lit) => <Heart x={0} y={0} s={s * 0.9} glow={0.2 + 0.4 * lit + 0.3 * clamp((t - ch) / 0.3)} />}}
      b={{label: 'LOYALTY', tin: wt(20, 'and') - 0.1, lit: [wt(20, 'loyalty') - 0.1, 1e9], mark: 'check', markAt: wt(20, 'goodness'), prop: (s, lit) => <Gift x={0} y={0} s={s * 0.9} lit={lit} />}} />
  </AbsoluteFill>;
};
// ---------- 8 the hard part ----------
const SlotHard: React.FC<{t: number}> = ({t}) => <AbsoluteFill><TitleCard t={t} text="THE HARD PART" tin={ST[22] - 0.05} tout={1e9} /></AbsoluteFill>;
// ---------- 9 what some imagine ----------
const SlotImagine: React.FC<{t: number}> = ({t}) => {
  const gp = pop(t, ST[23] - 0.05), lp = pop(t, wt(25, 'weakens') - 0.45), ack = outQuint((t - wt(23, 'acknowledging') - 0.1) / 0.3);
  const tW = wt(25, 'weakens'), ar = outCubic((t - tW + 0.15) / 0.5);
  const flick = win(t, tW, 1e9, 0.2, 0);
  const lit = 1 - flick * (0.35 + 0.35 * Math.abs(Math.sin(t * 11)) * Math.abs(Math.sin(t * 4.3)));
  reg('im-g', 'im-g', 'stage', 300 - 110, 925, 300 + 110, 1215, gp);
  reg('im-l', 'im-l', 'stage', 780 - 90, 890, 780 + 90, 1215, lp);
  return <AbsoluteFill>
    <Head t={t} id="i23" lines={[{text: 'SOME IMAGINE'}, {text: 'HIS KINDNESS', big: true, at: wt(24, 'kindness') - 0.1}]} tin={ST[23] - 0.05} tout={ST[25] - 0.22} />
    <Head t={t} id="i25" lines={[{text: 'WEAKENS'}, {text: 'THEIR LOYALTY?', big: true, c: 'cream', at: wt(25, 'loyalty') - 0.1}]} tin={ST[25] + 0.02} />
    <Gift x={300} y={1040} s={210 * Math.min(1.04, gp)} o={clamp(gp * 2)} lit={0.4 + 0.6 * ack} />
    <Tag x={300} y={1175} o={gp} text="HIS KINDNESS" group="im-g" />
    {ack > 0 && <Mark kind="check" x={385} y={935} size={60} p={ack} sw={11} />}
    {ar > 0 && <Arrow x0={430} y0={1010} cx={540} cy={910} x1={665} y1={1010} p={ar} c={RED} w={10} />}
    <Lantern x={780} y={1040} s={260 * Math.min(1.04, lp)} o={clamp(lp * 2)} lit={lit} />
    <Tag x={780} y={1175} o={lp} text="LOYALTY" group="im-l" />
  </AbsoluteFill>;
};
// ---------- 10 ignore his goodness, search for faults ----------
const FAULTS = [[-58, -30], [44, 6], [-20, 56]];
const SlotIgnore: React.FC<{t: number}> = ({t}) => {
  const hp = pop(t, ST[26] - 0.1), gp = pop(t, ST[26] + 0.05), cover = outCubic((t - wt(26, 'ignore') + 0.05) / 0.6);
  const tS = wt(27, 'search'), mag = pop(t, tS - 0.2), sweep = inOut((t - tS) / 1.1);
  const mx = lerp(470, 330, sweep), my = lerp(1000, 1060, Math.sin(Math.PI * sweep));
  const HX = 330, HY = 1080;
  reg('ig-house', 'ig', 'stage', HX - 125, HY - 135, HX + 125, HY + 125, hp);
  reg('ig-gift', 'ig-gift', 'stage', 790 - 100, 1050 - 100, 790 + 100, 1050 + 100, gp);
  return <AbsoluteFill>
    <Head t={t} id="ig26" lines={[{text: 'SO THEY IGNORE'}, {text: 'HIS GOODNESS', big: true, at: wt(26, 'his') - 0.1}]} tin={ST[26] - 0.05} tout={ST[27] - 0.22} />
    <Head t={t} id="ig27" lines={[{text: 'AND SEARCH FOR'}, {text: 'HIS FAULTS', big: true, c: 'red', at: wt(27, 'his') - 0.1}]} tin={ST[27] + 0.02} />
    <House x={HX} y={HY} s={280 * Math.min(1.03, hp)} o={clamp(hp * 2)} tone="slate" roof="flat" lit={1} glow={0.15} />
    <Gift x={790} y={1050} s={200 * Math.min(1.04, gp)} o={clamp(gp * 2)} lit={1} cover={cover} />
    {FAULTS.map(([dx, dy], i) => {const p = outQuint((t - wt(27, 'faults') + 0.25 - 0.12 * i) / 0.3); return p > 0 ? <Mark key={i} kind="x" x={HX + dx} y={HY + dy} size={46} p={p} sw={10} /> : null;})}
    {mag > 0 && <Magnifier x={mx} y={my} s={190 * Math.min(1.04, mag)} o={clamp(mag * 2)} rot={-20} />}
  </AbsoluteFill>;
};
// ---------- 11 a scale becomes a lens ----------
const LensFaults = (s: number, t: number, tf: number) => <>
  <Magnifier x={0} y={0} s={s * 0.95} rot={-20} />
  {[[-28, -26], [10, -6], [-14, 18]].map(([dx, dy], i) => {const p = outQuint((t - tf + 0.3 - 0.1 * i) / 0.3); return p > 0 ? <Mark key={i} kind="x" x={dx - 14} y={dy - 18} size={28} p={p} sw={7} /> : null;})}
</>;
const SlotLens: React.FC<{t: number}> = ({t}) => {
  const tStop = wt(28, 'stops'), tf = wt(31, 'faults');
  return <AbsoluteFill>
    <Head t={t} id="l28" lines={[{text: 'RELIGION STOPS BEING'}, {text: 'A SCALE OF JUSTICE', big: true, at: ST[29] - 0.05}]} tin={ST[28] - 0.05} tout={ST[30] - 0.22} />
    <Head t={t} id="l30" lines={[{text: 'IT BECOMES A LENS'}, {text: 'THAT SEES ONLY FAULTS', big: true, c: 'red', at: ST[31] - 0.05}]} tin={ST[30] + 0.02} />
    <TwoCards t={t} y={780} h={440} or={wt(30, 'becomes') - 0.1} orText="→"
      a={{label: 'JUSTICE', tin: ST[28] + 0.1, lit: [ST[28] + 0.2, tStop + 0.1], prop: (s, lit) => <Scale x={0} y={0} s={s} o={0.55 + 0.45 * lit} tilt={0} />}}
      b={{label: 'ONLY FAULTS', tin: wt(30, 'lens') - 0.25, mark: 'x', markAt: tf + 0.15, dimAfterMark: true, prop: (s) => LensFaults(s, t, tf)}} />
  </AbsoluteFill>;
};
// ---------- 12 callback ----------
const SlotCallback: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="cb" lines={[{text: 'NOT MUSLIM, BUT KIND?', c: 'cream'}, {text: "DON'T BE COLD.", big: true, at: ST[34] - 0.1}]} tin={ST[32] - 0.05} tout={ST[35] - 0.22} />
  <Head t={t} id="cb2" lines={[{text: 'REPAY GOODNESS'}, {text: 'WITH GOODNESS', big: true, at: wt(35, 'with') - 0.1}]} tin={ST[35] + 0.02} />
  <ArabicWord word={WORD} y={600} size={78} o={clamp((t - ST[32] + 0.1) / 0.3) * (1 - gone(t, ST[35] - 0.05))} />
  <Neighbours t={t} t0={ST[32] - 0.15} tKind={wt(33, 'kind')} tDont={wt(34, 'don')} tCold={wt(34, 'cold')} tRepay={wt(35, 'repay')} id="cb" />
</AbsoluteFill>;
// ---------- 13 the end question ----------
const SlotAsk: React.FC<{t: number}> = ({t}) => {
  const tell = pop(t, ST[38] - 0.1), names = ['neighbour', 'colleague', 'friend'];
  reg('tell', 'tell', 'stage', 250, 1188, 930, 1250, tell);
  return <AbsoluteFill>
    <Head t={t} id="ask" lines={[{text: 'WHO WAS KIND'}, {text: 'TO YOU LATELY?', big: true}]} tin={ST[36] + 0.35} />
    {WHO.map((w, i) => {
      const x = 60 + i * 330, p = pop(t, ST[36] + 0.55 + 0.12 * i), lit = win(t, wt(37, names[i]) - 0.12, i === 2 ? 1e9 : wt(37, names[i + 1]) - 0.1, 0.12, 0.2);
      if (p <= 0) return null;
      reg(`ask${i}`, `ask${i}`, 'stage', x, 790, x + 300, 1150, p);
      return <Card key={i} x={x} y={790} w={300} h={360} o={p} lit={lit}>
        <div style={{position: 'absolute', left: 150, top: 150, width: 0, height: 0}}>{w.prop(150)}</div>
        <div style={{position: 'absolute', top: 280, width: 300, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 30, letterSpacing: '0.06em', color: lit > 0.5 ? GOLDL : CREAM}}>{w.who}</div>
      </Card>;
    })}
    {tell > 0 && <div style={{position: 'absolute', left: 0, top: 1188, width: W, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: clamp(tell * 2)}}>
      <span style={{fontFamily: F.cinzelB, fontSize: 46, letterSpacing: '0.1em', color: GOLDL}}>TELL ME BELOW</span>
      <svg width={54} height={60} viewBox="0 0 54 60" style={{transform: `translateY(${6 * Math.sin(t * 6)}px)`}}><path d="M 27 4 L 27 46 M 8 30 L 27 52 L 46 30" stroke={GOLDL} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>}
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotWord, SlotActions, SlotDeserve, SlotWhatever, SlotVerse, SlotCold, SlotGratitude, SlotHard, SlotImagine, SlotIgnore, SlotLens, SlotCallback, SlotAsk];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  if (!noEnd) qaBegin();
  const dim = win(t, ST[22] - 0.5, ST[23] + 0.6, 0.6, 0.8);
  return <AbsoluteFill>
    <Background t={t} dim={dim} />
    {t < VEND + 0.35 && <>
      <div style={{opacity: 1 - gone(t, VEND + 0.15)}}><Strip t={t} bounds={BOUNDS} slots={SLOTS} /></div>
      <Captions t={t} LINES={LINES} vend={VEND} keys={KEYS} from={1} to={38} />
      <Chrome n={N} t={t} vend={VEND} />
    </>}
    {!noEnd && <EndCard t={t} vend={VEND} followAt={LINES[40].start} n={N} />}
    {!noEnd && <QAReport t={t} skip={stripMoving(t, BOUNDS) || t > VEND - 0.2} />}
  </AbsoluteFill>;
};

export const Ep22: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
