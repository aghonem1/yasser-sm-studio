import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep19.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, CX, GOLD, GOLDL, CREAM, RED, clamp, inOut, outQuint, k, win, pop, gone, lerp,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, ArabicWord, TwoCards, VerseCard, TitleCard, Card, Tag,
  Heart, Orb, Bubble, Lantern, Shield, House, Scale, Weight, Arrow, PrayerMat, Hourglass, Tree, Svg, reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 19 · tanhā (تَنْهَىٰ), built on the One Word kit (copied from Ep13_Mudhakkir.tsx via Ep18, 7 Dec 2026).
// Sources: The Mirror Ch.6 "A Righteous Person Makes Others Feel Safe" p.57–58 ("One sign of righteousness is that people feel
// safe around us. A neighbour does not fear our harm, a colleague does not fear our dishonesty …"; "What value is there in
// religious appearance if it does not prevent lying? What is the effect of worship if it does not restrain injustice?";
// 29:45 in the book's English: "Surely, prayer restrains from shameful and wrongful conduct."; "Prayer does not end when the
// worshipper gives the final greeting. Its influence should continue beyond the prayer mat. If a person leaves prayer more
// truthful, patient and just, its fruit has begun to appear."; "Worship is not a substitute for good character. It is meant to
// be one of its deepest sources.").
// THROUGH-LINE: a PRAYER MAT with a LANTERN on it (the prayer and its light). In the hook YOU walk off the mat and leave the
// lantern behind (banned), then the lantern follows you; it is the shield that holds wrong back, it crosses the "end" line and
// travels beyond the mat, a tree grows from the mat with the fruit of prayer, and at the callback the lantern is carried again.
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK      0 Don't leave prayer on the mat.  DON'T LEAVE PRAYER / ON THE MAT + تَنْهَىٰ on frame 1; a prayer mat with a lit
//                                                 lantern on it, YOU (a warm light) beside it walks off the mat in the first
//                                                 second, the lantern stays behind; a red ban ring over it on "mat"
//              1 Carry it.                        the ring lifts, the lantern rises off the mat and follows YOU, brighter; a tick
//  1 WORD      2 One word: tanhā.                 ONE WORD; the Arabic word large; "tanhā · it restrains"
//              3 It restrains.                    a red arrow (WRONG) runs at a gold shield (PRAYER) and is stopped there
//  2 VERSE   4–6 The Qur'an says: 29:45           IN THE QUR'AN / SURAH AL-'ANKABUT, then the verse card (ٱلصَّلَوٰةَ, تَنۡهَىٰ,
//                                                 ٱلۡفَحۡشَآءِ, ٱلۡمُنكَرِ light as said); below, PRAYER (mat and lantern; in with the title) lit on
//                                                 "restrains", SHAMEFUL and WRONGFUL (red weights) crossed as said. Calm (verse
//                                                 window, no music)
//  3 BEYOND  7–8 Prayer does not end with the     DOESN'T END / AT THE GREETING: the mat and lantern, a line marked THE END at the
//                final greeting. Its influence    mat's edge, crossed on "not"; CONTINUES / BEYOND THE MAT: an arrow runs from the
//                should continue beyond the mat.  mat past the crossed line and the lantern travels along it
//  4 SAFE   9–12 One sign of righteousness:       ONE SIGN / PEOPLE FEEL SAFE: a shield that lights on "safe"; then NEIGHBOUR (a
//                people feel safe around you.     house) ticked on "harm" and COLLEAGUE (a level scale) ticked on "dishonesty"
//                neighbour … harm / colleague …
//  5 HARD    13 Here's the hard part.           THE HARD PART, the light dims
//  6 LOOKS 14–15 What value is there in          WHAT VALUE IS / RELIGIOUS APPEARANCE → IF IT DOESN'T STOP / LYING?:
//                religious appearance, if it     APPEARANCE (the mat) → LYING (a speech bubble), crossed on "lying"
//                doesn't prevent lying?
//  7 WORSHIP 16–17 What is the effect of worship, WHAT IS THE EFFECT OF / WORSHIP → INJUSTICE (a tipped scale), crossed on
//                if it doesn't restrain injustice? "injustice"
//  8 FRUIT 18–19 If you leave prayer more         THE FRUIT / OF PRAYER: a tree grows out of the mat; TRUTHFUL (bubble), PATIENT
//                truthful, patient and just, its  (hourglass), JUST (scale) pop as said, each with a gold fruit on the tree; the
//                fruit has begun to appear.       fruits light on "appear"
//  9 SOURCE 20–21 Worship is not a substitute for WORSHIP IS NOT / A SUBSTITUTE: WORSHIP (lantern) ≠ GOOD CHARACTER (heart);
//                good character. It is meant to  ONE OF ITS / DEEPEST SOURCES: an arrow flows from worship into character, the
//                be one of its deepest sources.  heart lights
// 10 CALLBACK 22 So, don't leave prayer on the   frame 1 returns: YOU walk off the mat, ban ring on "mat", the lantern follows YOU
//                mat. Carry it.                   on "carry"; a tick
// 11 ASK  23–25 end question                    WHICH IS / HARDEST TO CARRY?; TRUTH (bubble) · PATIENCE (hourglass) · JUSTICE
//                                                 (scale) lit as said; TELL ME BELOW
//    END  26–27                                  end card
// SILENT TEST: a light left on a prayer mat, banned, then carried; wrong stopped by a shield; the verse; THE END crossed and
// the light going on past the mat; a house and a colleague safe; appearance → lying crossed, worship → injustice crossed; a
// tree from the mat bearing three fruits; worship ≠ character, worship flows into it; the callback. Each picture is its line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 19, WORD = 'تَنْهَىٰ';
const BOUNDS = [ST[2], ST[4], ST[7], ST[9], ST[13], ST[14], ST[16] + 0.3, ST[18], ST[20], ST[22], ST[23]];
const KEYS: Record<number, string> = {1: 'Carry', 2: 'tanhā.', 3: 'restrains.', 4: "Qur'an", 5: 'restrains', 6: 'shameful', 7: 'end', 8: 'beyond',
  9: 'righteousness:', 10: 'safe', 11: 'harm.', 12: 'dishonesty.', 13: 'hard', 14: 'appearance,', 15: 'lying?', 16: 'worship,', 17: 'injustice?',
  18: 'truthful,', 19: 'fruit', 20: 'substitute', 21: 'deepest', 22: 'Carry', 23: 'hardest', 24: 'patience,', 25: 'below.'};

// ---------- the hook picture: a prayer mat with a lantern; YOU walk off; the lantern is left, then carried ----------
// walk 0→1 moves YOU off the mat; ban 0→1 draws the ring over the left-behind lantern; carry 0→1 lifts the lantern to YOU.
const MX = 390, MY = 1150, LX = 380, LY = 1020, YX0 = 590, YX1 = 860, OY = 1100;
const HookPic: React.FC<{t: number; walk: number; ban: number; carry: number}> = ({t, walk, ban, carry}) => {
  const w = inOut(clamp(walk)), c = inOut(clamp(carry)), yx = lerp(YX0, YX1, w);
  const lx = lerp(LX, yx, c), ly = lerp(LY, OY - 140, c) - 70 * Math.sin(Math.PI * c);
  const ringO = 1 - clamp(carry * 3);
  reg('hookpic', 'hookpic', 'stage', 160, 820, 1000, 1262, 1);
  return <>
    <PrayerMat x={MX} y={MY} s={440} />
    <Orb x={yx} y={OY} r={32} />
    <div style={{position: 'absolute', left: yx - 70, top: OY + 46, width: 140, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 28, letterSpacing: '0.18em', color: GOLDL}}>YOU</div>
    <Lantern x={lx} y={ly} s={170} lit={0.55 + 0.45 * c} />
    {ban > 0 && ringO > 0 && <div style={{opacity: ringO}}><Mark kind="ban" x={LX} y={LY - 6} size={250} p={ban} sw={14} /></div>}
  </>;
};

// ---------- 0 hook ----------
const SlotHook: React.FC<{t: number}> = ({t}) => {
  const ok = outQuint((t - wt(1, 'it') - 0.25) / 0.3);
  return <AbsoluteFill>
    <Head t={t} id="h0" lines={[{text: "DON'T LEAVE PRAYER"}, {text: 'ON THE MAT', big: true}]} tin={-1} />
    <ArabicWord word={WORD} y={622} size={80} />
    <HookPic t={t} walk={(t - 0.12) / 0.75} ban={outQuint((t - wt(0, 'mat') + 0.05) / 0.35)} carry={(t - ST[1] + 0.05) / 0.65} />
    {ok > 0 && <Mark kind="check" x={YX1 + 90} y={880} size={70} p={ok} sw={12} />}
  </AbsoluteFill>;
};
// ---------- 1 the word ----------
const SlotWord: React.FC<{t: number}> = ({t}) => {
  const tr = outQuint((t - wt(2, 'tanhā') + 0.1) / 0.4), hi = clamp((t - ST[3] + 0.1) / 0.2);
  const sh = pop(t, ST[3] - 0.3), ar = clamp((t - ST[3] + 0.05) / 0.55), hit = clamp((t - wt(3, 'restrains') - 0.25) / 0.3);
  reg('translit', 'translit', 'stage', 160, 820, 920, 892, tr);
  if (sh > 0.5) reg('restrain', 'restrain', 'stage', 110, 930, 900, 1200, 1);
  return <AbsoluteFill>
    <Head t={t} id="w" lines={[{text: 'ONE WORD', big: true}]} tin={ST[2] - 0.1} />
    <ArabicWord word={WORD} y={540} size={150} zoom={k(t, ST[2], 0.8)} />
    <div style={{position: 'absolute', left: 0, top: 820, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
      <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>tanhā · <span style={hi > 0.5 ? {color: GOLDL} : {}}>it restrains</span></span>
    </div>
    {sh > 0 && <>
      <Arrow x0={150} y0={1060} cx={360} cy={1060} x1={lerp(150, 560, ar) - 26 * Math.sin(Math.PI * hit)} y1={1060} p={ar > 0 ? 1 : 0} c={RED} w={14} />
      <Shield x={700} y={1060} s={250 * Math.min(1.04, sh)} o={clamp(sh * 2)} glow={0.3 + 0.6 * hit} />
      <Tag x={330} y={1120} o={clamp(sh * 2)} text="WRONG" c={RED} size={30} group="restrain" />
      <Tag x={700} y={1160} o={clamp(sh * 2)} text="PRAYER" size={30} group="restrain" />
    </>}
  </AbsoluteFill>;
};
// ---------- 2 the verse ----------
const ex = EX as any;
type TrioItem = {label: string; tin: number; lit?: number; mark?: 'check' | 'x'; markAt?: number; prop: (lit: number) => React.ReactNode};
const Trio: React.FC<{t: number; y?: number; items: TrioItem[]}> = ({t, y = 840, items}) => <>
  {items.map((it, i) => {const p = pop(t, it.tin); if (p <= 0) return null; const x = 50 + i * 340, lit = it.lit !== undefined ? clamp((t - it.lit) / 0.25) : 0;
    const mk = it.markAt !== undefined ? outQuint((t - it.markAt) / 0.35) : 0;
    reg(`trio${i}`, `trio${i}`, 'stage', x, y, x + 300, y + 330, p);
    return <React.Fragment key={i}>
      <Card x={x} y={y} w={300} h={330} o={p} lit={lit} dim={it.mark === 'x' ? mk : 0}>
        <div style={{position: 'absolute', left: 150, top: 135, width: 0, height: 0}}>{it.prop(lit)}</div>
        <div style={{position: 'absolute', left: 0, top: 255, width: 300, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 28, lineHeight: 1.1, letterSpacing: '0.06em', color: lit > 0.5 ? GOLDL : CREAM}}>{it.label}</div>
      </Card>
      {it.mark && mk > 0 && <Mark kind={it.mark} x={x + 150} y={y + 135} size={it.mark === 'x' ? 170 : 90} p={mk} sw={13} />}
    </React.Fragment>;})}
</>;
const MatLamp: React.FC<{s: number; lit: number}> = ({s, lit}) => <>
  <PrayerMat x={0} y={s * 0.32} s={s * 1.1} />
  <Lantern x={-4} y={-s * 0.12} s={s * 0.62} lit={0.5 + 0.5 * lit} />
</>;
const SlotVerse: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="v" lines={[{text: "IN THE QUR'AN"}, {text: "SURAH AL-'ANKABUT", big: true}]} tin={ST[4] - 0.05} tout={ST[5] - 0.28} />
  <VerseCard t={t} t0={ST[5] - 0.08} t1={1e9} refTxt={"SURAH AL-'ANKABUT  ·  29:45"} ar={ex['29:45']} fs={52}
    hlT={[[1, wt(5, 'prayer') - 0.05], [2, wt(5, 'restrains') - 0.05], [4, wt(6, 'shameful') - 0.05], [5, wt(6, 'wrongful') - 0.05]]}
    en={['“Surely, prayer restrains from', 'shameful and wrongful conduct.”']} />
  <Trio t={t} items={[
    {label: 'PRAYER', tin: ST[4] + 0.25, lit: wt(5, 'restrains'), prop: (lit) => <MatLamp s={190} lit={lit} />},
    {label: 'SHAMEFUL', tin: wt(6, 'shameful') - 0.3, mark: 'x', markAt: wt(6, 'shameful') + 0.25, prop: () => <Weight x={0} y={0} s={160} label=" " />},
    {label: 'WRONGFUL', tin: wt(6, 'wrongful') - 0.3, mark: 'x', markAt: wt(6, 'wrongful') + 0.25, prop: () => <Weight x={0} y={0} s={160} label=" " />},
  ]} />
</AbsoluteFill>;
// ---------- 3 beyond the mat ----------
const Q = (u: number, a: number[], c: number[], b: number[]) => [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];
const SlotBeyond: React.FC<{t: number}> = ({t}) => {
  const po = pop(t, ST[7] - 0.05), endP = pop(t, wt(7, 'end') - 0.35), x = outQuint((t - wt(7, 'not') - 0.05) / 0.35);
  const go = inOut(clamp((t - ST[8] - 0.1) / (wt(8, 'beyond') + 0.3 - ST[8] - 0.1)));
  const A = [400, 1000], C = [640, 800], B = [900, 1020]; const [lx, ly] = Q(go, A, C, B);
  if (po > 0.5) reg('beyondpic', 'beyondpic', 'stage', 60, 800, 1020, 1262, 1);
  return <AbsoluteFill>
    <Head t={t} id="e1" lines={[{text: "PRAYER DOESN'T END"}, {text: 'AT THE GREETING', big: true}]} tin={ST[7] - 0.05} tout={ST[8] - 0.3} />
    <Head t={t} id="e2" lines={[{text: 'IT CONTINUES'}, {text: 'BEYOND THE MAT', big: true}]} tin={ST[8] - 0.05} />
    {po > 0 && <div style={{opacity: clamp(po * 2)}}><PrayerMat x={270} y={1170} s={400} /></div>}
    {endP > 0 && <div style={{opacity: clamp(endP * 2)}}>
      <Svg><path d="M 560 950 L 560 1240" stroke={GOLD} strokeWidth={6} strokeDasharray="18 14" strokeLinecap="round" /></Svg>
      <div style={{position: 'absolute', left: 460, top: 890, width: 200, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 30, letterSpacing: '0.16em', color: CREAM}}>THE END</div>
    </div>}
    {x > 0 && <Mark kind="x" x={560} y={1090} size={130} p={x} sw={14} />}
    {go > 0 && <Arrow x0={A[0]} y0={A[1] + 70} cx={C[0]} cy={C[1] + 70} x1={B[0]} y1={B[1] + 70} p={go} w={11} />}
    {po > 0 && <Lantern x={go > 0 ? lx : 260} y={go > 0 ? ly : 1050} s={170 * Math.min(1.04, po)} o={clamp(po * 2)} lit={0.6 + 0.4 * go} />}
  </AbsoluteFill>;
};
// ---------- 4 people feel safe ----------
const SlotSafe: React.FC<{t: number}> = ({t}) => {
  const sp = pop(t, ST[9] + 0.2), so = 1 - gone(t, ST[11] - 0.1), lit = clamp((t - wt(10, 'safe') + 0.1) / 0.3);
  const showShield = sp > 0 && t < ST[11] - 0.1;
  if (showShield && sp > 0.5) reg('shield', 'shield', 'stage', 380, 820, 700, 1180, so);
  return <AbsoluteFill>
    <Head t={t} id="s" lines={[{text: 'ONE SIGN'}, {text: 'PEOPLE FEEL SAFE', big: true, at: wt(10, 'people') - 0.1}]} tin={ST[9] - 0.05} />
    {showShield && <div style={{opacity: so}}><Shield x={CX} y={1000} s={330 * Math.min(1.04, sp)} o={clamp(sp * 2)} glow={0.3 + 0.7 * lit} /></div>}
    {t >= ST[11] - 0.1 && <TwoCards t={t} y={780} h={440}
      a={{label: 'NEIGHBOUR', tin: ST[11], lit: [wt(11, 'harm') - 0.1, 1e9], mark: 'check', markAt: wt(11, 'harm') + 0.1, prop: (s, l) => <House x={0} y={10} s={s * 1.1} lit={l} glow={0.3 * l} />}}
      b={{label: 'COLLEAGUE', tin: ST[12] - 0.1, lit: [wt(12, 'dishonesty') - 0.1, 1e9], mark: 'check', markAt: wt(12, 'dishonesty') + 0.15, prop: (s) => <Scale x={0} y={0} s={s * 1.1} />}} />}
  </AbsoluteFill>;
};
// ---------- 5 the hard part ----------
const SlotHard: React.FC<{t: number}> = ({t}) => <AbsoluteFill><TitleCard t={t} text="THE HARD PART" tin={ST[13] - 0.05} tout={1e9} /></AbsoluteFill>;
// ---------- 6 appearance → lying ----------
const SlotLooks: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="lk1" lines={[{text: 'WHAT VALUE IS'}, {text: 'RELIGIOUS APPEARANCE', big: true, at: wt(14, 'religious') - 0.1}]} tin={ST[14] - 0.05} tout={ST[15] - 0.25} />
  <Head t={t} id="lk2" lines={[{text: "IF IT DOESN'T STOP"}, {text: 'LYING?', big: true, at: wt(15, 'lying') - 0.15}]} tin={ST[15] - 0.05} />
  <TwoCards t={t} y={780} h={440} or={wt(15, 'prevent') - 0.1} orText="→"
    a={{label: 'APPEARANCE', tin: ST[14] + 0.3, lit: [wt(14, 'appearance') - 0.1, 1e9], prop: (s, l) => <MatLamp s={s * 1.05} lit={l} />}}
    b={{label: 'LYING', tin: wt(15, 'prevent') - 0.1, mark: 'x', markAt: wt(15, 'lying') - 0.05, dimAfterMark: true, prop: (s) => <Bubble x={0} y={0} s={s * 1.05} />}} />
</AbsoluteFill>;
// ---------- 7 worship → injustice ----------
const SlotWorship: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="wo1" lines={[{text: 'WHAT IS THE EFFECT OF'}, {text: 'WORSHIP', big: true, at: wt(16, 'worship') - 0.15}]} tin={ST[16] - 0.05} tout={ST[17] - 0.25} />
  <Head t={t} id="wo2" lines={[{text: "IF IT DOESN'T RESTRAIN"}, {text: 'INJUSTICE?', big: true, at: wt(17, 'injustice') - 0.15}]} tin={ST[17] - 0.05} />
  <TwoCards t={t} y={780} h={440} or={wt(17, 'restrain') - 0.1} orText="→"
    a={{label: 'WORSHIP', tin: ST[16] + 0.2, lit: [wt(16, 'worship') - 0.1, 1e9], prop: (s, l) => <Lantern x={0} y={0} s={s * 1.05} lit={0.4 + 0.6 * l} />}}
    b={{label: 'INJUSTICE', tin: wt(17, 'restrain') - 0.1, mark: 'x', markAt: wt(17, 'injustice') - 0.05, dimAfterMark: true, prop: (s) => <Scale x={0} y={0} s={s * 1.05} tilt={22} />}} />
</AbsoluteFill>;
// ---------- 8 the fruit of prayer ----------
const SlotFruit: React.FC<{t: number}> = ({t}) => {
  const tp = pop(t, ST[18] - 0.05), times = [wt(18, 'truthful'), wt(18, 'patient'), wt(18, 'just')], lit = clamp((t - wt(19, 'appear') + 0.1) / 0.4);
  const rows: [string, (s: number) => React.ReactNode][] = [['TRUTHFUL', (s) => <Bubble x={640} y={0} s={s} />], ['PATIENT', (s) => <Hourglass x={640} y={0} s={s} flow={clamp((t - times[1]) / 4)} />],
    ['JUST', (s) => <Scale x={640} y={0} s={s} />]];
  if (tp > 0.5) reg('tree', 'tree', 'stage', 150, 770, 560, 1262, 1);
  return <AbsoluteFill>
    <Head t={t} id="f" lines={[{text: 'THE FRUIT'}, {text: 'OF PRAYER', big: true}]} tin={ST[18] - 0.05} />
    {tp > 0 && <div style={{opacity: clamp(tp * 2)}}><PrayerMat x={350} y={1175} s={380} /></div>}
    {tp > 0 && <Tree x={350} y={960} s={400 * Math.min(1.04, tp)} o={clamp(tp * 2)} fruits={times.map((tt) => pop(t, tt - 0.05))} lit={lit} />}
    {rows.map(([label, prop], i) => {const p = pop(t, times[i] - 0.1); if (p <= 0) return null; const y = 860 + i * 135;
      reg(`fr${i}`, `fr${i}`, 'stage', 590, y - 55, 1000, y + 55, p);
      return <div key={i} style={{opacity: clamp(p * 2)}}>
        <div style={{position: 'absolute', left: 0, top: y, width: 0, height: 0}}>{prop(95 * Math.min(1.04, p))}</div>
        <div style={{position: 'absolute', left: 700, top: y - 24, fontFamily: F.cinzelB, fontSize: 40, letterSpacing: '0.08em', color: lit > 0.5 ? GOLDL : CREAM}}>{label}</div>
      </div>;})}
  </AbsoluteFill>;
};
// ---------- 9 worship is a source of character ----------
const SlotSource: React.FC<{t: number}> = ({t}) => {
  const ar = clamp((t - wt(21, 'deepest') + 0.2) / 0.6);
  return <AbsoluteFill>
    <Head t={t} id="so1" lines={[{text: 'WORSHIP IS NOT'}, {text: 'A SUBSTITUTE', big: true, at: wt(20, 'substitute') - 0.15}]} tin={ST[20] - 0.05} tout={ST[21] - 0.25} />
    <Head t={t} id="so2" lines={[{text: 'ONE OF ITS'}, {text: 'DEEPEST SOURCES', big: true, at: wt(21, 'deepest') - 0.15}]} tin={ST[21] - 0.05} />
    <TwoCards t={t} y={810} h={420} or={wt(20, 'substitute') - 0.05} orText="≠"
      a={{label: 'WORSHIP', tin: ST[20] + 0.15, lit: [wt(20, 'worship') - 0.1, 1e9], prop: (s, l) => <MatLamp s={s * 1.05} lit={l} />}}
      b={{label: 'GOOD CHARACTER', tin: wt(20, 'good') - 0.2, lit: [wt(21, 'sources') - 0.05, 1e9], prop: (s, l) => <Heart x={0} y={0} s={s * (1 + 0.05 * l)} glow={0.3 + 0.6 * l} />}} />
    <Arrow x0={290} y0={800} cx={540} cy={700} x1={790} y1={796} p={ar} w={12} />
  </AbsoluteFill>;
};
// ---------- 10 callback ----------
const SlotCallback: React.FC<{t: number}> = ({t}) => {
  const ok = outQuint((t - wt(22, 'it') - 0.2) / 0.3);
  return <AbsoluteFill>
    <Head t={t} id="c0" lines={[{text: "DON'T LEAVE PRAYER"}, {text: 'ON THE MAT', big: true}]} tin={ST[22] - 0.05} />
    <ArabicWord word={WORD} y={622} size={80} />
    <HookPic t={t} walk={(t - wt(22, 'leave') + 0.1) / 0.75} ban={outQuint((t - wt(22, 'mat') + 0.05) / 0.35)} carry={(t - wt(22, 'carry') + 0.1) / 0.65} />
    {ok > 0 && <Mark kind="check" x={YX1 + 90} y={880} size={70} p={ok} sw={12} />}
  </AbsoluteFill>;
};
// ---------- 11 the end question ----------
const SlotAsk: React.FC<{t: number}> = ({t}) => {
  const tell = pop(t, ST[25] - 0.1);
  reg('tell', 'tell', 'stage', 250, 1180, 930, 1242, tell);
  return <AbsoluteFill>
    <Head t={t} id="ask" lines={[{text: 'WHICH IS'}, {text: 'HARDEST TO CARRY?', big: true}]} tin={ST[23] + 0.05} />
    <Trio t={t} y={790} items={[
      {label: 'TRUTH', tin: wt(24, 'truth') - 0.25, lit: wt(24, 'truth') - 0.05, prop: () => <Bubble x={0} y={0} s={160} />},
      {label: 'PATIENCE', tin: wt(24, 'patience') - 0.25, lit: wt(24, 'patience') - 0.05, prop: () => <Hourglass x={0} y={0} s={170} flow={clamp((t - wt(24, 'patience')) / 3)} />},
      {label: 'JUSTICE', tin: wt(24, 'justice') - 0.25, lit: wt(24, 'justice') - 0.05, prop: () => <Scale x={0} y={0} s={175} />},
    ]} />
    {tell > 0 && <div style={{position: 'absolute', left: 0, top: 1180, width: W, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: clamp(tell * 2)}}>
      <span style={{fontFamily: F.cinzelB, fontSize: 46, letterSpacing: '0.1em', color: GOLDL}}>TELL ME BELOW</span>
      <svg width={54} height={60} viewBox="0 0 54 60" style={{transform: `translateY(${6 * Math.sin(t * 6)}px)`}}><path d="M 27 4 L 27 46 M 8 30 L 27 52 L 46 30" stroke={GOLDL} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>}
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotWord, SlotVerse, SlotBeyond, SlotSafe, SlotHard, SlotLooks, SlotWorship, SlotFruit, SlotSource, SlotCallback, SlotAsk];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  if (!noEnd) qaBegin();
  const dim = win(t, ST[13] - 0.4, ST[14] + 0.6, 0.6, 0.8);
  return <AbsoluteFill>
    <Background t={t} dim={dim} />
    {t < VEND + 0.35 && <>
      <div style={{opacity: 1 - gone(t, VEND + 0.15)}}><Strip t={t} bounds={BOUNDS} slots={SLOTS} /></div>
      <Captions t={t} LINES={LINES} vend={VEND} keys={KEYS} from={1} to={25} />
      <Chrome n={N} t={t} vend={VEND} />
    </>}
    {!noEnd && <EndCard t={t} vend={VEND} followAt={LINES[27].start} n={N} />}
    {!noEnd && <QAReport t={t} skip={stripMoving(t, BOUNDS) || t > VEND - 0.2} />}
  </AbsoluteFill>;
};

export const Ep19: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
