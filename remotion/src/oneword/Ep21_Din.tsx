import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep21.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, CX, GOLDL, CREAM, SLATE, SIZE, clamp, lerp, inOut, outQuint, outCubic, k, win, pop, gone,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, Tag, ArabicWord, TwoCards, Ladder, VerseCard, TitleCard,
  Orb, Heart, Bubble, House, Wall, Bridge, Lantern, Shield, Scale, Plinth, Weight, Hammer, Megaphone, Gift, Clash, Door, Flag,
  reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 21 · dīn (دِين) — The Mirror Ch.3 p.27–28 ("Difference Is Not Hostility", "Kindness Does Not Weaken Faith"), 109:6.
// Built on the One Word kit, copied from Ep13_Mudhakkir.tsx via Ep20 (RUNBOOK §5 style lock).
// THROUGH-LINE: two houses (a gold one and a slate one: two people of different faiths, no religious symbol) and the wall
// between them. The hook raises a wall of enmity between them → banned and knocked down → the verse gives each house its own
// (YOURS | MINE) → mixing them into one ✗, a wall between them ✗ → each keeps its place under one scale → at the callback the
// wall rises again, is banned, falls, and a bridge is built between the two houses.
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK      0–2 Not your faith? Not your    NOT YOUR FAITH? / NOT YOUR ENEMY. + دِين on frame 1; a gold and a slate house, a wall
//                enemy. Don't hate him.       rising between them from frame 1; ban ring over the wall on "enemy"; it falls on "hate"
//                                             and both houses' windows light
//  1 WORD      3–4 One word: dīn. Religion.   ONE WORD; the Arabic word large; "dīn · religion"; the two houses light on "religion"
//  2 MISTAKE   5–7 everyone who disagrees     EVERYONE WHO DISAGREES / AN ENEMY?: three slate people with their own speech bubbles
//                must be an enemy? A mistake. around YOU; on "enemy" each gets a red burst; on "mistake" AN ENEMY? is struck and the
//                                             bursts go out
//  3 DOOR      8 It opens the door to         IT OPENS THE DOOR / TO EXTREMISM: a closed door swings open on "opens", red light
//                extremism.                   pours out
//  4 VERSE     9–11 The Qur'an says + 109:6   THE QUR'AN SAYS; verse card (دِينُكُمۡ lights on "religion", دِينِ on "mine"); under it
//                                             two calm cards: YOURS (slate house) | MINE (gold house)
//  5 FEW      12–13 Few words. Clear belief,  FEW WORDS → CLEAR BELIEF, / ROOM FOR DIFFERENCE: cards CLEAR BELIEF (lit lantern) ✓ and
//                and room for difference.     DIFFERENCE (two houses side by side) ✓ as said
//  6 NOT      14–15 doesn't mix all into one, MIX INTO ONE (two houses squeezed into one) ✗; HOSTILITY (a wall between two houses) ✗
//                doesn't command hostility
//  7 EACH     16–17 Each keeps his position;  EACH KEEPS / HIS POSITION: the two houses each settle on their own ground; THE FINAL
//                judgement stays with God.    JUDGEMENT / STAYS WITH GOD: a level scale appears above them (God is never drawn: only
//                                             the word)
//  8 LADDER   18–20 disagree without          ✓ | ✗ ladder: DISAGREE (two bubbles) ✓ | DESPISE (red burst) ✗; DIGNITY (shield) ✓ |
//                despising; reject his belief, INSULT (megaphone) ✗, each as said
//                without denying his dignity
//  9 FIRM     21–22 Stay firm in your faith,  FIRM FAITH (lit lantern) ✓ | WRONGING HIM (red hammer) banned
//                without wronging him.
// 10 HARD     23 Here's the hard part.        THE HARD PART, the light dims (a 0.55 s beat before it)
// 11 FEAR     24–25 Some fear kindness weakens FAITH (lantern) and KINDNESS (heart) side by side: the lantern flickers while "some
//                faith; a strong belief       fear"; on "a strong belief" it burns steady and bright, ✓ on "character"
//                doesn't fear good character
// 12 TRUTH    26 Truth doesn't need injustice TRUTH on a plinth with its lantern; a red INJUSTICE weight leaning on it is banned on
//                to support it.               "support" and slides away; the plinth stands alone
// 13 KIND     27–28 Kindness is not surrender. ✓ | ✗ ladder: KINDNESS (gift) ✓ | SURRENDER (white flag) ✗; MERCY (heart) ✓ |
//                Mercy is not weakness.       WEAKNESS (an unlit lantern) ✗
// 14 CALLBACK 29–31 So: not your faith? …     frame 1 returns: the wall rises, is banned on "enemy", falls on "hate"; then a bridge is
//                                             built between the two houses as it falls
// 15 ASK      32–34 end question              WHICH IS HARDER / FOR YOU?; STAYING FIRM (lantern) | OR | STAYING KIND (heart), lit as
//                                             said; TELL ME BELOW
//    END      35–36                           end card
// SILENT TEST: a wall rising between two different houses is banned and falls; "religion" over the two houses; people who
// disagree marked as enemies, then struck as a mistake; a door opening onto red light labelled extremism; the verse card over
// YOURS | MINE; clear belief ✓ and difference ✓; one house ✗ and a wall ✗; each house on its own ground under a scale; disagree ✓
// despise ✗ dignity ✓ insult ✗; firm faith ✓ wronging banned; a flickering lantern beside a heart that then burns steady; truth
// standing without the injustice weight; kindness ≠ surrender, mercy ≠ weakness; the hook again ending in a bridge; firm or kind.
// Each picture belongs to its line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 21, WORD = 'دِين';
const BOUNDS = [ST[3], ST[5], ST[8], ST[9], ST[12], ST[14], ST[16], ST[18], ST[21], ST[23], ST[24], ST[26], ST[27], ST[29], ST[32] + 0.6];
const KEYS: Record<number, string> = {1: 'enemy.', 2: 'hate', 3: 'dīn.', 4: 'Religion.', 5: 'disagrees', 6: 'enemy?', 7: 'mistake.', 8: 'extremism.', 9: "Qur'an",
  10: 'religion,', 11: 'mine.”', 12: 'Few', 13: 'difference.', 14: 'mix', 15: 'hostility.', 16: 'position.', 17: 'God.', 18: 'despising.', 19: 'Reject', 20: 'dignity.',
  21: 'firm', 22: 'wronging', 23: 'hard', 24: 'kindness', 25: 'strong', 26: 'injustice', 27: 'surrender.', 28: 'weakness.', 29: 'faith?', 30: 'enemy.', 31: 'hate',
  32: 'harder', 33: 'kind?', 34: 'below.'};
const ex = EX as any;

// ---------- the through-line: two houses and the wall between them ----------
const HL = {x: 230, y: 1090}, HR = {x: 850, y: 1090}, HS = 260;
const Neighbours: React.FC<{t: number; t0: number; tEnemy: number; tHate: number; bridgeAt?: number; id: string}> = ({t, t0, tEnemy, tHate, bridgeAt, id}) => {
  const wp = t0 < 0 ? 0.35 + 0.65 * outCubic(t / 0.9) : outCubic((t - t0) / 0.9);
  const banP = outQuint((t - tEnemy + 0.05) / 0.3), fall = inOut((t - tHate + 0.05) / 0.7), lit = clamp((t - tHate - 0.2) / 0.4);
  const br = bridgeAt !== undefined ? outCubic((t - bridgeAt) / 0.6) : 0;
  reg(`${id}-hl`, `${id}-hl`, 'stage', HL.x - 110, HL.y - 120, HL.x + 110, HL.y + 110);
  reg(`${id}-hr`, `${id}-hr`, 'stage', HR.x - 110, HR.y - 120, HR.x + 110, HR.y + 110);
  reg(`${id}-wall`, `${id}-wall`, 'stage', CX - 150, 900, CX + 150, 1200, (1 - fall) * clamp(wp * 2));
  if (br > 0.5) reg(`${id}-bridge`, `${id}-bridge`, 'stage', CX - 125, 1072, CX + 125, 1195);
  return <>
    <House x={HL.x} y={HL.y} s={HS} lit={lit} glow={0.15 + 0.35 * lit} />
    <House x={HR.x} y={HR.y} s={HS} tone="slate" roof="flat" lit={lit} glow={0.1 + 0.3 * lit} />
    <Wall x={CX} base={1200} w={120} h={300} p={wp} fall={fall} />
    {banP > 0 && fall < 1 && <div style={{opacity: 1 - fall}}><Mark kind="ban" x={CX} y={1050} size={290} p={banP} sw={14} /></div>}
    {br > 0 && <Bridge x={CX} y={1140} s={250} p={br} glow={0.4} />}
  </>;
};

// ---------- 0 hook ----------
const SlotHook: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="h0" lines={[{text: 'NOT YOUR FAITH?', c: 'cream'}, {text: 'NOT YOUR ENEMY.', big: true}]} tin={-1} />
  <ArabicWord word={WORD} y={600} size={78} />
  <Neighbours t={t} t0={-1} tEnemy={wt(1, 'enemy')} tHate={wt(2, 'hate')} id="hk" />
</AbsoluteFill>;
// ---------- 1 the word ----------
const SlotWord: React.FC<{t: number}> = ({t}) => {
  const tr = outQuint((t - wt(3, 'dīn') + 0.1) / 0.4), tRel = ST[4], hi = clamp((t - tRel + 0.1) / 0.2);
  const hp = pop(t, ST[3] + 0.2), lit = clamp((t - tRel) / 0.4);
  reg('translit', 'translit', 'stage', 200, 820, 880, 892, tr);
  reg('w-houses', 'w-houses', 'stage', 300, 1030, 780, 1195, hp);
  return <AbsoluteFill>
    <Head t={t} id="w" lines={[{text: 'ONE WORD', big: true}]} tin={ST[3] - 0.1} />
    <ArabicWord word={WORD} y={540} size={150} zoom={k(t, ST[3], 0.8)} />
    <div style={{position: 'absolute', left: 0, top: 820, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
      <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>dīn · <span style={hi > 0.5 ? {color: GOLDL} : {}}>religion</span></span>
    </div>
    <House x={385} y={1115} s={170 * Math.min(1.04, hp)} o={clamp(hp * 2)} lit={lit} glow={0.1 + 0.4 * lit} />
    <House x={695} y={1115} s={170 * Math.min(1.04, hp)} o={clamp(hp * 2)} tone="slate" roof="flat" lit={lit} glow={0.1 + 0.3 * lit} />
  </AbsoluteFill>;
};
// ---------- 2 the mistake ----------
const OTHERS = [200, 540, 880];
const SlotMistake: React.FC<{t: number}> = ({t}) => {
  const tMis = wt(7, 'mistake'), tEn = wt(6, 'enemy'), tDis = wt(5, 'disagrees');
  const out = clamp((t - tMis - 0.1) / 0.4);
  return <AbsoluteFill>
    <Head t={t} id="m" lines={[{text: 'EVERYONE WHO DISAGREES'}, {text: 'AN ENEMY?', big: true, c: 'cream', at: ST[6] - 0.1, strike: tMis}]} tin={ST[5] - 0.05} />
    {OTHERS.map((x, i) => {
      const p = pop(t, ST[5] + 0.15 + 0.12 * i), b = pop(t, tDis - 0.15 + 0.1 * i), c = pop(t, tEn - 0.1 + 0.1 * i) * (1 - out);
      if (p <= 0) return null;
      reg(`ob${i}`, `ob${i}`, 'stage', x - 60, 805, x + 60, 1050, p);
      return <React.Fragment key={i}>
        {b > 0 && <Bubble x={x + 10} y={870} s={130 * Math.min(1.04, b)} o={clamp(b * 2)} tone="slate" flip={i === 2} glow={0.15} />}
        <Orb x={x} y={1010} r={24 * Math.min(1.04, p)} warm={false} o={clamp(p * 2)} />
        {c > 0 && <Clash x={x} y={1010} s={120 * Math.min(1.05, c)} o={clamp(c * 2) * 0.92} t={t} />}
      </React.Fragment>;
    })}
    <Orb x={CX} y={1170} r={24} id="you" />
    <Tag x={CX} y={1208} o={1} text="YOU" group="you" />
  </AbsoluteFill>;
};
// ---------- 3 the door ----------
const SlotDoor: React.FC<{t: number}> = ({t}) => {
  const p = pop(t, ST[8] - 0.1), open = inOut((t - wt(8, 'opens') + 0.1) / 0.8);
  reg('door', 'door', 'stage', CX - 140, 805, CX + 140, 1215, p);
  return <AbsoluteFill>
    <Head t={t} id="d" lines={[{text: 'IT OPENS THE DOOR'}, {text: 'TO EXTREMISM', big: true, c: 'red'}]} tin={ST[8] - 0.05} />
    <Door x={CX} y={1010} s={400 * Math.min(1.03, p)} o={clamp(p * 2)} open={open} />
  </AbsoluteFill>;
};
// ---------- 4 the verse ----------
const SlotVerse: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="v" lines={[{text: "THE QUR'AN SAYS", big: true}]} tin={ST[9] - 0.05} tout={ST[10] - 0.28} />
  <VerseCard t={t} t0={ST[10] - 0.08} t1={1e9} refTxt={'SURAH AL-KAFIRUN  ·  109:6'} ar={ex['109:6']}
    hlT={[[1, wt(10, 'religion') - 0.05], [3, wt(11, 'mine') - 0.05]]}
    en={['“For you is your religion,', 'and for me is mine.”']} />
  <TwoCards t={t} y={810} h={420}
    a={{label: 'YOURS', tin: ST[10] + 0.3, lit: [wt(10, 'your') - 0.1, ST[12] + 0.3], prop: (s, lit) => <House x={0} y={10} s={s} tone="slate" roof="flat" lit={lit} glow={0.1 + 0.3 * lit} />}}
    b={{label: 'MINE', tin: ST[11] - 0.2, lit: [wt(11, 'mine') - 0.1, ST[12] + 0.3], prop: (s, lit) => <House x={0} y={10} s={s} lit={lit} glow={0.1 + 0.4 * lit} />}} />
</AbsoluteFill>;
// ---------- 5 few words ----------
const TwoHouses = (s: number, gap: number, lit = 1) => <>
  <House x={-gap} y={8} s={s * 0.6} lit={lit} glow={0.2} />
  <House x={gap} y={8} s={s * 0.6} tone="slate" roof="flat" lit={lit} glow={0.15} />
</>;
const SlotFew: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="f12" lines={[{text: 'FEW WORDS', big: true}]} tin={ST[12] - 0.05} tout={ST[13] - 0.22} />
  <Head t={t} id="f13" lines={[{text: 'CLEAR BELIEF,'}, {text: 'ROOM FOR DIFFERENCE', big: true, at: wt(13, 'room') - 0.1}]} tin={ST[13] + 0.02} />
  <TwoCards t={t} y={780} h={440}
    a={{label: 'CLEAR BELIEF', tin: ST[12] + 0.1, lit: [wt(13, 'clear') - 0.1, 1e9], mark: 'check', markAt: wt(13, 'belief'), prop: (s, lit) => <Lantern x={0} y={0} s={s} lit={0.5 + 0.5 * lit} />}}
    b={{label: 'DIFFERENCE', tin: ST[12] + 0.3, lit: [wt(13, 'difference') - 0.1, 1e9], mark: 'check', markAt: wt(13, 'difference') + 0.1, prop: (s) => TwoHouses(s, s * 0.3)}} />
</AbsoluteFill>;
// ---------- 6 not mixed, not hostile ----------
const SlotNot: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="n14" lines={[{text: "IT DOESN'T MIX"}, {text: 'ALL INTO ONE', big: true}]} tin={ST[14] - 0.05} tout={ST[15] - 0.22} />
  <Head t={t} id="n15" lines={[{text: "IT DOESN'T COMMAND"}, {text: 'HOSTILITY', big: true, c: 'red'}]} tin={ST[15] + 0.02} />
  <TwoCards t={t} y={780} h={440}
    a={{label: 'MIX INTO ONE', tin: ST[14] + 0.1, mark: 'x', markAt: wt(14, 'one'), dimAfterMark: true, prop: (s) => TwoHouses(s, s * 0.1)}}
    b={{label: 'HOSTILITY', tin: ST[15] - 0.15, mark: 'x', markAt: wt(15, 'hostility'), dimAfterMark: true, prop: (s) => <>
      {TwoHouses(s * 0.8, s * 0.36, 0)}<Wall x={0} base={s * 0.3} w={34} h={s * 0.62} p={1} /></>}} />
</AbsoluteFill>;
// ---------- 7 each keeps his position ----------
const SlotEach: React.FC<{t: number}> = ({t}) => {
  const g = outCubic((t - wt(16, 'position') + 0.15) / 0.5), sc = pop(t, wt(17, 'judgement') - 0.1);
  reg('e-l', 'e-l', 'stage', 300 - 110, 990, 300 + 110, 1240); reg('e-r', 'e-r', 'stage', 780 - 110, 990, 780 + 110, 1240);
  reg('e-scale', 'e-scale', 'stage', CX - 95, 770, CX + 95, 970, sc);
  return <AbsoluteFill>
    <Head t={t} id="e16" lines={[{text: 'EACH KEEPS'}, {text: 'HIS POSITION', big: true}]} tin={ST[16] - 0.05} tout={ST[17] - 0.22} />
    <Head t={t} id="e17" lines={[{text: 'THE FINAL JUDGEMENT'}, {text: 'STAYS WITH GOD', big: true, at: wt(17, 'stays') - 0.1}]} tin={ST[17] + 0.02} />
    <House x={300} y={1100} s={240} lit={1} glow={0.25} />
    <House x={780} y={1100} s={240} tone="slate" roof="flat" lit={1} glow={0.2} />
    <Plinth x={300} y={1236} w={220} h={22} p={g} />
    <Plinth x={780} y={1236} w={220} h={22} p={g} />
    {sc > 0 && <Scale x={CX} y={870} s={210 * Math.min(1.04, sc)} o={clamp(sc * 2)} />}
  </AbsoluteFill>;
};
// ---------- 8 the ladder: disagree, don't despise; dignity, no insult ----------
const VoicesProp = (s: number) => <>
  <Bubble x={-s * 0.3} y={-s * 0.12} s={s * 0.62} />
  <Bubble x={s * 0.3} y={s * 0.12} s={s * 0.62} tone="slate" flip glow={0.15} />
</>;
const SlotLadder: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="l18" lines={[{text: 'DISAGREE'}, {text: 'WITHOUT DESPISING', big: true}]} tin={ST[18] - 0.05} tout={ST[19] - 0.22} />
  <Head t={t} id="l19" lines={[{text: 'REJECT HIS BELIEF,'}, {text: 'NOT HIS DIGNITY', big: true, at: ST[20] - 0.05}]} tin={ST[19] + 0.02} />
  <Ladder t={t} rows={[
    {ok: 'DISAGREE', okProp: (s) => VoicesProp(s), okAt: wt(18, 'disagree'), no: 'DESPISE', noProp: (s) => <Clash x={0} y={0} s={s * 0.9} t={t} />, noAt: wt(18, 'despising'), fs: 36},
    {ok: 'DIGNITY', okProp: (s) => <Shield x={0} y={0} s={s * 0.95} />, okAt: wt(20, 'dignity'), no: 'INSULT', noProp: (s) => <Megaphone x={0} y={0} s={s * 0.9} />, noAt: wt(20, 'denying'), fs: 36},
  ]} />
</AbsoluteFill>;
// ---------- 9 firm, without wronging ----------
const SlotFirm: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="fi" lines={[{text: 'STAY FIRM IN YOUR FAITH,'}, {text: 'WITHOUT WRONGING HIM', big: true, at: ST[22] - 0.05}]} tin={ST[21] - 0.05} />
  <TwoCards t={t} y={780} h={440}
    a={{label: 'FIRM FAITH', tin: ST[21] + 0.15, lit: [wt(21, 'firm') - 0.1, 1e9], mark: 'check', markAt: wt(21, 'faith'), prop: (s, lit) => <Lantern x={0} y={0} s={s} lit={0.5 + 0.5 * lit} />}}
    b={{label: 'WRONGING HIM', tin: ST[22] - 0.2, mark: 'ban', markAt: wt(22, 'wronging'), dimAfterMark: true, prop: (s) => <Hammer x={0} y={s * 0.25} s={s * 0.95} rot={-24} red />}} />
</AbsoluteFill>;
// ---------- 10 the hard part ----------
const SlotHard: React.FC<{t: number}> = ({t}) => <AbsoluteFill><TitleCard t={t} text="THE HARD PART" tin={ST[23] - 0.05} tout={1e9} /></AbsoluteFill>;
// ---------- 11 fear ----------
const SlotFear: React.FC<{t: number}> = ({t}) => {
  const lp = pop(t, ST[24] - 0.1), hp = pop(t, wt(24, 'kindness') - 0.2), steady = clamp((t - ST[25] + 0.1) / 0.3);
  const flick = (1 - steady) * win(t, wt(24, 'fear'), ST[25] + 0.2, 0.2, 0.2);
  const lit = 1 - flick * (0.35 + 0.3 * Math.abs(Math.sin(t * 11)) * Math.abs(Math.sin(t * 4.3)));
  const ok = outQuint((t - wt(25, 'character') - 0.05) / 0.3);
  reg('fe-l', 'fe-l', 'stage', 330 - 80, 895, 330 + 80, 1160, lp);
  reg('fe-h', 'fe-h', 'stage', 750 - 105, 935, 750 + 105, 1150, hp);
  return <AbsoluteFill>
    <Head t={t} id="fe24" lines={[{text: 'SOME FEAR'}, {text: 'KINDNESS WEAKENS FAITH', big: true, at: wt(24, 'kindness') - 0.1}]} tin={ST[24] - 0.05} tout={ST[25] - 0.22} />
    <Head t={t} id="fe25" lines={[{text: "A STRONG BELIEF DOESN'T FEAR"}, {text: 'GOOD CHARACTER', big: true, at: wt(25, 'good') - 0.1}]} tin={ST[25] + 0.02} />
    <Lantern x={330} y={1040} s={280 * Math.min(1.04, lp)} o={clamp(lp * 2)} lit={lit} />
    <Tag x={330} y={1180} o={lp} text="FAITH" group="fe-l" />
    <Heart x={750} y={1040} s={210 * Math.min(1.04, hp)} o={clamp(hp * 2)} glow={0.3 + 0.5 * steady} />
    <Tag x={750} y={1180} o={hp} text="KINDNESS" group="fe-h" />
    {ok > 0 && <Mark kind="check" x={CX} y={1010} size={76} p={ok} sw={12} />}
  </AbsoluteFill>;
};
// ---------- 12 truth doesn't need injustice ----------
const SlotTruth: React.FC<{t: number}> = ({t}) => {
  const pp = outCubic((t - ST[26] + 0.1) / 0.5), wp = pop(t, wt(26, 'injustice') - 0.25), tSup = wt(26, 'support');
  const ban = outQuint((t - tSup + 0.05) / 0.3), away = inOut((t - tSup - 0.35) / 0.6);
  reg('tr-plinth', 'tr-plinth', 'stage', 330, 830, 610, 1240, pp);
  reg('tr-weight', 'tr-weight', 'stage', 800 + 330 * away - 95, 1030, 800 + 330 * away + 95, 1195, wp * (1 - away));
  return <AbsoluteFill>
    <Head t={t} id="tr" lines={[{text: "TRUTH DOESN'T NEED"}, {text: 'INJUSTICE', big: true, c: 'red'}]} tin={ST[26] - 0.05} />
    <Plinth x={470} y={1240} w={280} h={200} p={pp} label="TRUTH" />
    <Lantern x={470} y={955} s={230 * Math.min(1.04, pop(t, ST[26] + 0.15))} o={clamp(pop(t, ST[26] + 0.15) * 2)} lit={1} />
    {wp > 0 && away < 1 && <div style={{opacity: 1 - away, transform: `translateX(${330 * away}px)`, position: 'absolute', inset: 0}}>
      <Weight x={800} y={1110} s={190 * Math.min(1.04, wp)} o={clamp(wp * 2)} label="INJUSTICE" rot={-8} />
      {ban > 0 && <Mark kind="ban" x={800} y={1110} size={220} p={ban} sw={13} />}
    </div>}
  </AbsoluteFill>;
};
// ---------- 13 kindness, mercy ----------
const SlotKind: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="k27" lines={[{text: 'KINDNESS'}, {text: 'IS NOT SURRENDER', big: true}]} tin={ST[27] - 0.05} tout={ST[28] - 0.22} />
  <Head t={t} id="k28" lines={[{text: 'MERCY'}, {text: 'IS NOT WEAKNESS', big: true}]} tin={ST[28] + 0.02} />
  <Ladder t={t} rows={[
    {ok: 'KINDNESS', okProp: (s) => <Gift x={0} y={0} s={s * 0.95} lit={1} />, okAt: wt(27, 'kindness'), no: 'SURRENDER', noProp: (s) => <Flag x={0} y={0} s={s} t={t} />, noAt: wt(27, 'surrender'), fs: 32},
    {ok: 'MERCY', okProp: (s) => <Heart x={0} y={0} s={s * 0.9} glow={0.5} />, okAt: wt(28, 'mercy'), no: 'WEAKNESS', noProp: (s) => <Lantern x={0} y={0} s={s} lit={0} />, noAt: wt(28, 'weakness'), fs: 32},
  ]} />
</AbsoluteFill>;
// ---------- 14 callback ----------
const SlotCallback: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="cb" lines={[{text: 'NOT YOUR FAITH?', c: 'cream'}, {text: 'NOT YOUR ENEMY.', big: true, at: ST[30] - 0.1}]} tin={ST[29] - 0.05} />
  <ArabicWord word={WORD} y={600} size={78} o={clamp((t - ST[29] + 0.1) / 0.3)} />
  <Neighbours t={t} t0={ST[29] - 0.15} tEnemy={wt(30, 'enemy')} tHate={wt(31, 'hate')} bridgeAt={wt(31, 'hate') + 0.1} id="cb" />
</AbsoluteFill>;
// ---------- 15 the end question ----------
const SlotAsk: React.FC<{t: number}> = ({t}) => {
  const tell = pop(t, ST[34] - 0.1);
  reg('tell', 'tell', 'stage', 250, 1188, 930, 1250, tell);
  return <AbsoluteFill>
    <Head t={t} id="ask" lines={[{text: 'WHICH IS HARDER'}, {text: 'FOR YOU?', big: true}]} tin={ST[32] + 0.6} />
    <TwoCards t={t} y={740} h={420} or={wt(33, 'or') - 0.05}
      a={{label: 'STAYING FIRM', tin: ST[32] + 0.75, lit: [wt(33, 'firm') - 0.15, wt(33, 'or') + 0.05], prop: (s, lit) => <Lantern x={0} y={0} s={s} lit={0.5 + 0.5 * lit} />}}
      b={{label: 'STAYING KIND', tin: ST[32] + 0.95, lit: [wt(33, 'kind') - 0.15, ST[34] + 0.3], prop: (s, lit) => <Heart x={0} y={0} s={s * 0.95} glow={0.2 + 0.6 * lit} />}} />
    {tell > 0 && <div style={{position: 'absolute', left: 0, top: 1188, width: W, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: clamp(tell * 2)}}>
      <span style={{fontFamily: F.cinzelB, fontSize: 46, letterSpacing: '0.1em', color: GOLDL}}>TELL ME BELOW</span>
      <svg width={54} height={60} viewBox="0 0 54 60" style={{transform: `translateY(${6 * Math.sin(t * 6)}px)`}}><path d="M 27 4 L 27 46 M 8 30 L 27 52 L 46 30" stroke={GOLDL} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>}
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotWord, SlotMistake, SlotDoor, SlotVerse, SlotFew, SlotNot, SlotEach, SlotLadder, SlotFirm, SlotHard, SlotFear, SlotTruth, SlotKind, SlotCallback, SlotAsk];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  if (!noEnd) qaBegin();
  const dim = win(t, ST[23] - 0.5, ST[24] + 0.6, 0.6, 0.8);
  return <AbsoluteFill>
    <Background t={t} dim={dim} />
    {t < VEND + 0.35 && <>
      <div style={{opacity: 1 - gone(t, VEND + 0.15)}}><Strip t={t} bounds={BOUNDS} slots={SLOTS} /></div>
      <Captions t={t} LINES={LINES} vend={VEND} keys={KEYS} from={1} to={34} />
      <Chrome n={N} t={t} vend={VEND} />
    </>}
    {!noEnd && <EndCard t={t} vend={VEND} followAt={LINES[36].start} n={N} />}
    {!noEnd && <QAReport t={t} skip={stripMoving(t, BOUNDS) || t > VEND - 0.2} />}
  </AbsoluteFill>;
};

export const Ep21: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
