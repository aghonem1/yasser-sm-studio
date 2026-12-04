import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep17.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, CX, GOLD, GOLDL, CREAM, clamp, inOut, outQuint, outCubic, k, win, pop, gone, lerp,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, ArabicWord, TwoCards, VerseCard, TitleCard, Card, Tag, Arrow,
  Heart, Orb, Scale, Bubble, Lantern, Weight, Garment, reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 17 · shana'ān (شَنَآن), built on the One Word kit (copied from Ep13_Mudhakkir.tsx via Ep16, 5 Dec 2026).
// Sources: The Mirror Ch.2 "We Judge Conduct, Not Hidden Beliefs" p.19–20 (5:8 in the book's English; "Justice in Islam is not
// a garment worn among friends and removed in front of opponents. It is a balanced scale that remains true whether the person
// before it is loved or disliked.") and Ch.5 "When Emotion Becomes a Door to Manipulation" p.46 (extremism sometimes begins with
// a natural and even honourable emotion: sorrow for people who are suffering, anger at injustice; these emotions can be
// exploited: grief may be turned into hatred, anger at one injustice into permission for another; not everyone who appeals to
// your emotions is guiding you towards good; Islam does not allow even justified anger to break the scale of justice; 5:8).
// THROUGH-LINE: a balance scale and a red HATRED weight. The weight drops onto the scale in the hook and tips it (banned), is the
// meaning of the word, tips the scale under the verse and is lifted off on "Be just", is what grief turns into, is where a wrong
// appeal leads, returns as an ANGER weight that is stopped before it can break the scale, the scale stays level for loved and
// disliked alike, and at the callback the weight is lifted off and the scale levels.
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK      0 Don't let hatred make you unjust.     DON'T LET HATRED / MAKE YOU UNJUST + شَنَآن on frame 1; a gold scale, the red
//                                                       HATRED weight drops onto its left pan in the first second and tips it; on
//                                                       "unjust" a red ban ring over the tipped scale
//              1 Ever.                                  the ban ring thumps once
//  1 WORD      2 One word: shana'ān.                    ONE WORD; the Arabic word large; "shana'ān · hatred"
//              3 Hatred.                                the HATRED weight pops in under it
//  2 VERSE     4 The Qur'an says:                       IN THE QUR'AN / SURAH AL-MA'IDAH
//            5–8 5:8                                    verse card (شَنََٔانُ, تَعۡدِلُواْ, ٱعۡدِلُواْ, أَقۡرَبُ, لِلتَّقۡوَىٰ light as said); below
//                                                       the scale tipped by the weight; on "Be just" the weight lifts off and the
//                                                       beam levels (calm motion: verse window, no music)
//  3 FEELING 9–11 Hatred can start with an honourable   HATRED CAN START WITH / HONOURABLE FEELINGS; two cards SORROW (heart) | ANGER
//                 feeling: sorrow…, anger at injustice  (a tipped scale = injustice), each lit and ticked on its word
//  4 EXPLOIT 12–15 But these feelings can be exploited.  BUT FEELINGS CAN / BE EXPLOITED; two "turned into" rows:
//                 Grief, turned into hatred.            GRIEF (heart) → arrow → HATRED (weight) ✗
//                 Anger at one injustice, into          ONE INJUSTICE (tipped scale) → arrow → ANOTHER INJUSTICE (two tipped scales) ✗
//                 permission for another.
//  5 APPEAL 16–17 Not everyone who appeals to your      NOT EVERYONE / GUIDES YOU TO GOOD; two rows from the same speech bubble
//                 emotions is guiding you towards good.  (AN APPEAL): one arrow to the HATRED weight ✗, one to a lit lantern GOOD ✓
//  6 HARD     18 Here's the hard part.                  THE HARD PART, the light dims
//  7 ANGER 19–20 Islam does not allow even justified    EVEN JUSTIFIED ANGER / MAY NOT BREAK / THE SCALE: a level scale; a red ANGER
//                 anger to break the scale of justice.  weight comes down at its left pan, on "break" a ban ring stops it and it is
//                                                       lifted away; the scale never tips
//  8 GARMENT 21–22 Justice is not a garment worn among  JUSTICE IS NOT / A GARMENT; FRIENDS (pops in as the line starts: a robe on a hanger, the robe has a scale
//                 friends and removed in front of       stitched on it) | OPPONENTS (the same robe is lifted off on "removed", ban
//                 opponents.                            ring); A GARMENT is struck
//  9 TRUE  23–24 It is a balanced scale that remains    A BALANCED SCALE / THAT REMAINS TRUE; the scale enters tipped and settles level
//                 true, whether the person before it is on "balanced", glows on "true"; two people appear above the pans on "person"
//                 loved or disliked.                    and land: warm (LOVED), cool (DISLIKED); the beam stays level; a tick
// 10 CALLBACK 25 So, don't let hatred make you unjust.  frame 1 returns (headline, Arabic word, scale tipped by HATRED), ban ring on
//                                                       "hatred", the weight is lifted off on "unjust" and the beam levels
// 11 ASK  26–28 end question                            WHO IS HARDER / TO BE FAIR TO?; LOVED (warm person) | DISLIKED (cool person)
//                                                       lit as said, OR badge; TELL ME BELOW
//    END  29–30                                         end card
// SILENT TEST: a HATRED weight tips a scale and is banned (don't let hatred make you unjust); the verse; honourable feelings
// (sorrow, anger at injustice) ticked; grief → hatred and one injustice → another, crossed; one appeal leads to hatred, another
// to good; an ANGER weight stopped before it breaks the scale; a robe of justice taken off in front of opponents, banned; the
// scale level for loved and disliked; the weight lifted off. Each picture belongs to its line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 17, WORD = 'شَنَآن';
const BOUNDS = [ST[2], ST[4], ST[9], ST[12], ST[16], ST[18], ST[19], ST[21], ST[23], ST[25], ST[26]];
const KEYS: Record<number, string> = {1: 'Ever.', 2: "shana'ān.", 3: 'Hatred.', 4: "Qur'an", 5: 'hatred', 6: 'justice.', 7: 'just;', 8: 'God-consciousness.”',
  9: 'honourable', 10: 'sorrow', 11: 'injustice.', 12: 'exploited.', 13: 'hatred.', 14: 'injustice,', 15: 'permission', 16: 'emotions', 17: 'good.',
  18: 'hard', 19: 'justified', 20: 'scale', 21: 'garment', 22: 'opponents.', 23: 'true,', 24: 'disliked.', 25: 'unjust.', 26: 'fair', 27: 'dislike?', 28: 'below.'};

// ---------- the scale with things on its pans ----------
/** pan top centre (frame coords) of a Scale at (x, y), size s, beam tilt in degrees; d = -1 left, +1 right */
const panTop = (x: number, y: number, s: number, tilt: number, d: number) => {
  const u = s / 200, a = tilt * Math.PI / 180;
  return [x + d * 78 * Math.cos(a) * u, y + (-66 + d * 78 * Math.sin(a) + 60) * u];
};
/** the hook picture: a scale whose left pan carries the HATRED weight; drop 0→1 brings the weight down, tip 0→1 tips the beam,
 *  lift 0→1 lifts the weight away and levels the beam */
const HookScale: React.FC<{t: number; x?: number; y?: number; s?: number; ws?: number; drop: number; tip: number; lift?: number; o?: number}> =
  ({t, x = CX, y = 1050, s = 420, ws = 150, drop, tip, lift = 0, o = 1}) => {
  const L = inOut(clamp(lift)), tilt = -12 * tip * (1 - L) + 2.5 * Math.sin(Math.PI * clamp(lift * 1.4)) * (lift > 0 && lift < 1 ? 1 : 0);
  const [px, py] = panTop(x, y, s, tilt, -1);
  const rest = py + 4 - 0.35 * ws, wy = lerp(rest - 170, rest, clamp(drop) ** 2) - 260 * outCubic(L), wo = o * (1 - clamp(L * 1.4));
  reg('hookscale', 'hookscale', 'stage', x - 1.18 * s / 2 - 6, y - 0.46 * s, x + 1.18 * s / 2 + 6, y + 0.47 * s, o);
  return <>
    <Scale x={x} y={y} s={s} o={o} tilt={tilt} />
    {wo > 0 && <Weight x={px} y={wy} s={ws} o={wo} label="HATRED" />}
  </>;
};

// ---------- 0 hook ----------
const SlotHook: React.FC<{t: number}> = ({t}) => {
  const ban = outQuint((t - wt(0, 'unjust') + 0.05) / 0.4), ev = Math.sin(Math.PI * clamp((t - ST[1] + 0.02) / 0.3));
  return <AbsoluteFill>
    <Head t={t} id="h0" lines={[{text: "DON'T LET HATRED"}, {text: 'MAKE YOU UNJUST', big: true}]} tin={-1} />
    <ArabicWord word={WORD} y={622} size={80} />
    <HookScale t={t} drop={clamp((t - 0.12) / 0.3)} tip={pop(t, 0.4)} />
    {ban > 0 && <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, transform: `scale(${1 + 0.1 * ev})`, transformOrigin: `${CX}px 1000px`}}>
      <Mark kind="ban" x={CX} y={1000} size={430} p={ban} sw={15 + 6 * ev} /></div>}
  </AbsoluteFill>;
};
// ---------- 1 the word ----------
const SlotWord: React.FC<{t: number}> = ({t}) => {
  const tr = outQuint((t - wt(2, 'shana') + 0.1) / 0.4), hi = clamp((t - ST[3] + 0.1) / 0.2), g = pop(t, ST[3] - 0.2);
  reg('translit', 'translit', 'stage', 200, 820, 880, 892, tr);
  if (g > 0.5) reg('wword', 'wword', 'stage', CX - 95, 1095 - 95, CX + 95, 1095 + 80, 1);
  return <AbsoluteFill>
    <Head t={t} id="w" lines={[{text: 'ONE WORD', big: true}]} tin={ST[2] - 0.1} />
    <ArabicWord word={WORD} y={540} size={150} zoom={k(t, ST[2], 0.8)} />
    <div style={{position: 'absolute', left: 0, top: 820, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
      <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>shana'ān · <span style={hi > 0.5 ? {color: GOLDL} : {}}>hatred</span></span>
    </div>
    {g > 0 && <Weight x={CX} y={1095} s={230 * Math.min(1.04, g)} o={clamp(g * 2)} label="HATRED" />}
  </AbsoluteFill>;
};
// ---------- 2 the verse ----------
const ex = EX as any;
const SlotVerse: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="v" lines={[{text: "IN THE QUR'AN"}, {text: "SURAH AL-MA'IDAH", big: true}]} tin={ST[4] - 0.05} tout={ST[5] - 0.28} />
  <VerseCard t={t} t0={ST[5] - 0.08} t1={1e9} refTxt={"SURAH AL-MA'IDAH  ·  5:8"} ar={ex['5:8']} fs={46}
    hlT={[[2, wt(5, 'hatred') - 0.05], [6, wt(6, 'justice') - 0.05], [7, wt(7, 'be') - 0.05], [9, wt(7, 'nearer') - 0.05], [10, wt(8, 'god') - 0.05]]}
    en={['“Do not let your hatred of a people lead you', 'away from justice. Be just; that is nearer', 'to God-consciousness.”']} />
  <HookScale t={t} y={1080} s={330} ws={120} drop={1} tip={1} lift={(t - wt(7, 'be') + 0.1) / 0.9} />
</AbsoluteFill>;
// ---------- 3 an honourable feeling ----------
const SlotFeel: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="f" lines={[{text: 'HATRED CAN START WITH'}, {text: 'HONOURABLE FEELINGS', big: true}]} tin={ST[9] - 0.05} />
  <TwoCards t={t} y={760} h={430}
    a={{label: 'SORROW', tin: ST[9] + 0.7, lit: [wt(10, 'sorrow') - 0.1, 1e9], mark: 'check', markAt: wt(10, 'suffer'), prop: (sz, lit) => <Heart x={0} y={0} s={sz * 1.05} glow={0.2 + 0.4 * lit} />}}
    b={{label: 'ANGER AT INJUSTICE', tin: ST[9] + 0.95, lit: [wt(11, 'anger') - 0.1, 1e9], mark: 'check', markAt: wt(11, 'injustice') + 0.1, prop: (sz) => <Scale x={0} y={0} s={sz * 1.1} tilt={-14} />}} />
</AbsoluteFill>;

// ---------- "turned into" rows (exploit + appeal) ----------
type Side = {label: string[]; prop: (lit: number) => React.ReactNode; tin: number; lit?: number; mark?: 'check' | 'x'; markAt?: number};
type Row = {y: number; l: Side; arrowAt: number; r: Side};
const RW = 370, RH = 230, LX = 50, RX = 660;
const SideCard: React.FC<{t: number; s: Side; x: number; y: number; id: string}> = ({t, s, x, y, id}) => {
  const p = pop(t, s.tin); if (p <= 0) return null;
  const lit = s.lit !== undefined ? clamp((t - s.lit) / 0.2) : 0, mk = s.markAt !== undefined ? outQuint((t - s.markAt) / 0.35) : 0;
  reg(`side-${id}`, `side-${id}`, 'stage', x, y, x + RW, y + RH, p);
  return <>
    <Card x={x} y={y} w={RW} h={RH} o={p} lit={lit} dim={s.mark === 'x' ? 0.6 * mk : 0}>
      <div style={{position: 'absolute', left: RW / 2, top: 84, width: 0, height: 0}}>{s.prop(lit)}</div>
      <div style={{position: 'absolute', left: 0, top: s.label.length > 1 ? 152 : 168, width: RW, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 28, lineHeight: 1.12,
        letterSpacing: '0.06em', color: lit > 0.5 ? GOLDL : CREAM}}>{s.label.map((l, i) => <div key={i}>{l}</div>)}</div>
    </Card>
    {s.mark && <Mark kind={s.mark} x={x + RW - 40} y={y + 40} size={s.mark === 'check' ? 64 : 58} p={mk} sw={11} />}
  </>;
};
const Rows: React.FC<{t: number; rows: Row[]}> = ({t, rows}) => <>
  {rows.map((r, j) => {const ap = outCubic((t - r.arrowAt) / 0.45), my = r.y + RH / 2;
    return <React.Fragment key={j}>
      <SideCard t={t} s={r.l} x={LX} y={r.y} id={`${j}l`} />
      <Arrow x0={LX + RW + 16} y0={my} cx={CX + 15} cy={my - 26} x1={RX - 40} y1={my} p={ap} w={10} />
      <SideCard t={t} s={r.r} x={RX} y={r.y} id={`${j}r`} />
    </React.Fragment>;})}
</>;
const Tipped: React.FC<{s: number; two?: boolean}> = ({s, two}) => two
  ? <><Scale x={-52} y={4} s={s * 0.8} tilt={-14} /><Scale x={52} y={4} s={s * 0.8} tilt={14} /></>
  : <Scale x={0} y={0} s={s} tilt={-14} />;
// ---------- 4 feelings can be exploited ----------
const SlotExploit: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="x" lines={[{text: 'BUT FEELINGS CAN'}, {text: 'BE EXPLOITED', big: true}]} tin={ST[12] - 0.05} />
  <Rows t={t} rows={[
    {y: 745, l: {label: ['GRIEF'], tin: ST[12] + 0.35, lit: wt(13, 'grief') - 0.1, prop: (lit) => <Heart x={0} y={0} s={130} glow={0.2 + 0.4 * lit} />},
      arrowAt: wt(13, 'turned') - 0.1,
      r: {label: ['HATRED'], tin: wt(13, 'hatred') - 0.2, mark: 'x', markAt: wt(13, 'hatred') + 0.25, prop: () => <Weight x={0} y={0} s={140} label="HATRED" />}},
    {y: 1000, l: {label: ['ONE INJUSTICE'], tin: ST[12] + 0.55, lit: wt(14, 'injustice') - 0.1, prop: () => <Tipped s={140} />},
      arrowAt: wt(15, 'into') - 0.05,
      r: {label: ['ANOTHER', 'INJUSTICE'], tin: wt(15, 'permission') - 0.1, mark: 'x', markAt: wt(15, 'another'), prop: () => <Tipped s={120} two />}},
  ]} />
</AbsoluteFill>;
// ---------- 5 not every appeal guides to good ----------
const SlotAppeal: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="a" lines={[{text: 'NOT EVERYONE'}, {text: 'GUIDES YOU TO GOOD', big: true}]} tin={ST[16] - 0.05} />
  <Rows t={t} rows={[
    {y: 745, l: {label: ['AN APPEAL'], tin: ST[16] + 0.15, lit: wt(16, 'appeals') - 0.1, prop: () => <Bubble x={0} y={0} s={130} />},
      arrowAt: wt(16, 'emotions') - 0.1,
      r: {label: ['HATRED'], tin: wt(16, 'emotions') + 0.15, mark: 'x', markAt: wt(16, 'emotions') + 0.55, prop: () => <Weight x={0} y={0} s={140} label="HATRED" />}},
    {y: 1000, l: {label: ['AN APPEAL'], tin: ST[16] + 0.35, lit: wt(17, 'guiding') - 0.2, prop: () => <Bubble x={0} y={0} s={130} />},
      arrowAt: wt(17, 'guiding') - 0.05,
      r: {label: ['GOOD'], tin: wt(17, 'towards') - 0.1, lit: wt(17, 'good') - 0.1, mark: 'check', markAt: wt(17, 'good'), prop: (lit) => <Lantern x={0} y={0} s={140} lit={lit} />}},
  ]} />
</AbsoluteFill>;
// ---------- 6 the hard part ----------
const SlotHard: React.FC<{t: number}> = ({t}) => <AbsoluteFill><TitleCard t={t} text="THE HARD PART" tin={ST[18] - 0.05} tout={1e9} /></AbsoluteFill>;
// ---------- 7 even justified anger may not break the scale ----------
const SlotAnger: React.FC<{t: number}> = ({t}) => {
  const S = 400, Y = 1072, sp = pop(t, ST[19] - 0.1), ta = wt(19, 'anger'), tb = wt(20, 'break'), tj = wt(20, 'justice');
  const [px, py] = panTop(CX, Y, S, 0, -1), hover = py - 0.35 * 140 - 70;
  const wIn = pop(t, ST[19] + 0.5), down = inOut((t - ta + 0.25) / 0.7), up = inOut((t - tj + 0.15) / 0.6);
  const wy = lerp(hover - 180, hover, down) - 260 * up, wo = clamp(wIn * 2) * (1 - clamp(up * 1.5));
  const ban = outQuint((t - tb + 0.05) / 0.35) * (1 - clamp(up * 1.5)), lvl = outQuint((t - tj - 0.2) / 0.35);
  if (sp > 0.5) reg('ascale', 'ascale', 'stage', CX - 1.18 * S / 2, Y - 0.46 * S, CX + 1.18 * S / 2, Y + 0.47 * S, 1);
  return <AbsoluteFill>
    <Head t={t} id="g" lines={[{text: 'EVEN JUSTIFIED ANGER'}, {text: 'MAY NOT BREAK'}, {text: 'THE SCALE', big: true}]} tin={ST[19] - 0.05} />
    {sp > 0 && <Scale x={CX} y={Y} s={S * Math.min(1.03, sp)} o={clamp(sp * 2)} tilt={-2.5 * Math.sin(Math.PI * clamp((t - ta) / 0.9)) * (1 - up)} />}
    {wo > 0 && <Weight x={px} y={wy} s={140} o={wo} label="ANGER" />}
    {ban > 0 && <Mark kind="ban" x={px} y={wy} size={210} p={ban} sw={13} />}
    {lvl > 0 && <Mark kind="check" x={CX + 210} y={Y - 0.46 * S + 20} size={76} p={lvl} sw={12} />}
  </AbsoluteFill>;
};
// ---------- 8 justice is not a garment ----------
const SlotGarment: React.FC<{t: number}> = ({t}) => {
  const tr = wt(22, 'removed');
  return <AbsoluteFill>
    <Head t={t} id="gm" lines={[{text: 'JUSTICE IS NOT'}, {text: 'A GARMENT', big: true, strike: wt(22, 'opponents') + 0.35}]} tin={ST[21] - 0.05} />
    <TwoCards t={t} y={760} h={440}
      a={{label: 'AMONG FRIENDS', tin: ST[21] + 0.25, lit: [wt(21, 'friends') - 0.1, 1e9], prop: (sz, lit) => <Garment x={0} y={0} s={sz * 1.15} lit={lit} />}}
      b={{label: 'OPPONENTS', tin: ST[22] - 0.15, mark: 'ban', markAt: wt(22, 'opponents') + 0.05, prop: (sz) => <Garment x={0} y={0} s={sz * 1.15} off={(t - tr + 0.05) / 0.6} />}} />
  </AbsoluteFill>;
};
// ---------- 9 a balanced scale that remains true ----------
// the scale enters tipped and settles level on "balanced"; a glow pulses on "true"; two people (warm, cool) appear above the
// pans on "person" and land on "loved" / "disliked"; the beam stays level; a tick
const SlotTrue: React.FC<{t: number}> = ({t}) => {
  const S = 440, Y = 1050, sp = pop(t, ST[23] - 0.1), tb = wt(23, 'balanced'), tt = wt(23, 'true');
  const settle = inOut((t - tb + 0.1) / 0.7), tilt = -10 * (1 - settle) + 1.5 * Math.sin(Math.PI * clamp((t - tb - 0.6) / 0.4));
  const [lx, ly] = panTop(CX, Y, S, tilt, -1), [rx, ry] = panTop(CX, Y, S, tilt, 1);
  const tp = wt(24, 'person'), pl = pop(t, tp - 0.1), pr = pop(t, tp + 0.05);
  const dl = inOut((t - wt(24, 'loved') + 0.15) / 0.35), dr = inOut((t - wt(24, 'disliked') + 0.15) / 0.35);
  const glow = Math.sin(Math.PI * clamp((t - tt + 0.1) / 0.9)), ok = outQuint((t - wt(24, 'disliked') - 0.45) / 0.35);
  return <AbsoluteFill>
    <Head t={t} id="tr" lines={[{text: 'A BALANCED SCALE'}, {text: 'THAT REMAINS TRUE', big: true}]} tin={ST[23] - 0.05} />
    {glow > 0 && <div style={{position: 'absolute', left: CX - 330, top: Y - 330, width: 660, height: 660, borderRadius: '50%', opacity: 0.8 * glow,
      background: 'radial-gradient(closest-side, rgba(241,208,138,.38), rgba(241,208,138,0))'}} />}
    {sp > 0 && <Scale x={CX} y={Y} s={S * Math.min(1.03, sp)} o={clamp(sp * 2)} tilt={tilt} />}
    {pl > 0 && <Orb x={lx} y={ly - 38 - 230 * (1 - dl)} r={38 * Math.min(1.04, pl)} o={clamp(pl * 2)} id="loved" />}
    {pr > 0 && <Orb x={rx} y={ry - 38 - 230 * (1 - dr)} r={38 * Math.min(1.04, pr)} o={clamp(pr * 2)} warm={false} id="disliked" />}
    <Tag x={lx} y={1112} o={clamp((t - wt(24, 'loved') + 0.1) / 0.3)} text="LOVED" size={30} />
    <Tag x={rx} y={1112} o={clamp((t - wt(24, 'disliked') + 0.1) / 0.3)} text="DISLIKED" c={CREAM} size={30} />
    {ok > 0 && <Mark kind="check" x={CX} y={Y - 0.46 * S - 50} size={80} p={ok} sw={12} />}
  </AbsoluteFill>;
};
// ---------- 10 callback ----------
const SlotCallback: React.FC<{t: number}> = ({t}) => {
  const tu = wt(25, 'unjust'), lift = (t - tu + 0.2) / 0.7, ban = outQuint((t - wt(25, 'hatred') + 0.05) / 0.35) * (1 - clamp(lift * 1.5));
  const ok = outQuint((t - tu - 0.35) / 0.3);
  return <AbsoluteFill>
    <Head t={t} id="c0" lines={[{text: "DON'T LET HATRED"}, {text: 'MAKE YOU UNJUST', big: true}]} tin={ST[25] - 0.05} />
    <ArabicWord word={WORD} y={622} size={80} />
    <HookScale t={t} drop={1} tip={1} lift={lift} />
    {ban > 0 && <Mark kind="ban" x={CX} y={1000} size={430} p={ban} sw={15} />}
    {ok > 0 && <Mark kind="check" x={CX + 220} y={830} size={76} p={ok} sw={12} />}
  </AbsoluteFill>;
};
// ---------- 11 the end question ----------
const SlotAsk: React.FC<{t: number}> = ({t}) => {
  const tell = pop(t, ST[28] - 0.1), tl = wt(27, 'love'), td = wt(27, 'dislike');
  reg('tell', 'tell', 'stage', 250, 1180, 930, 1242, tell);
  return <AbsoluteFill>
    <Head t={t} id="ask" lines={[{text: 'WHO IS HARDER'}, {text: 'TO BE FAIR TO?', big: true}]} tin={ST[26] + 0.12} />
    <TwoCards t={t} y={740} h={400} or={wt(27, 'or') - 0.05}
      a={{label: 'LOVED', tin: ST[26] + 0.55, lit: [tl - 0.15, td - 0.15], prop: (s, lit) => <Orb x={0} y={-6} r={50 + 6 * lit} />}}
      b={{label: 'DISLIKED', tin: ST[26] + 0.75, lit: [td - 0.15, ST[28] + 0.4], prop: (s, lit) => <Orb x={0} y={-6} r={50 + 6 * lit} warm={false} />}} />
    {tell > 0 && <div style={{position: 'absolute', left: 0, top: 1180, width: W, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: clamp(tell * 2)}}>
      <span style={{fontFamily: F.cinzelB, fontSize: 46, letterSpacing: '0.1em', color: GOLDL}}>TELL ME BELOW</span>
      <svg width={54} height={60} viewBox="0 0 54 60" style={{transform: `translateY(${6 * Math.sin(t * 6)}px)`}}><path d="M 27 4 L 27 46 M 8 30 L 27 52 L 46 30" stroke={GOLDL} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>}
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotWord, SlotVerse, SlotFeel, SlotExploit, SlotAppeal, SlotHard, SlotAnger, SlotGarment, SlotTrue, SlotCallback, SlotAsk];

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

export const Ep17: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
