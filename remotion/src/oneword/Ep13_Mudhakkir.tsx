import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep13.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, CX, GOLDL, RED, SLATE, SIZE, clamp, lerp, inOut, outQuint, k, win, pop, gone,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, Struck, Stamp, Tag, ArabicWord, TwoCards, Ladder, VerseCard, TitleCard,
  Orb, Heart, Bulb, Padlock, Bubble, Lantern, Magnifier, Coil, Viewfinder, Arrow, Signpost, Rope, Valley, RC, LAMPU, VMASK, reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 13 · mudhakkir — v2 on the One Word kit (1 Dec 2026). Same voice, timeline and mix as v1.
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK      0 Control their faith?        frame 0 = the rope already flying at a cool light (THEM), no text; CONTROL / THEIR FAITH? types in with the voice from 0.1 s; مُذَكِّر at 1.0 s
//              1 Not your job.               CONTROL struck (measured); the rope turns red
//              2 You only remind.            the rope drops; ONLY REMIND; a signpost springs up, its arm pointing to a lit lantern
//  1 WORD      3 One word: mudhakkir.        ONE WORD; the Arabic word large; "mudhakkir · one who reminds"
//              4 One who reminds.            "one who reminds" turns gold; a small REMIND signpost pops up
//  2 VERSE     5 The Qur'an tells the Prophet IN THE QUR'AN / TO THE PROPHET (words only); card ONE WHO REMINDS (signpost)
//              6–8 88:21–22                  verse card; مُذَكِّرࣱ lights on "reminds" ✓; card TO CONTROL (padlock) ✗ on "control"
//  3 ROAD      9 points towards the truth     POINTS TOWARDS / THE TRUTH: a road to the lamp of TRUTH; the signpost arm swings up the road
//             10 does not force anyone        DOES NOT / FORCE: a red push arrow behind the person; ✗ on its middle, FORCE struck
//  4 MIND     11 speaks to the mind and heart a speech bubble sends one arrow to a bulb (MIND, lights), one to a heart (HEART, glows)
//             12 takes control of neither     TAKES CONTROL (struck) / OF NEITHER: red padlocks drop on both, are banned, fall off
//  5 TASK     13–14 explain/control, invite/force  OUR TASK: ✓ | ✗ ladder (bubble EXPLAIN ✓ | padlock CONTROL ✗; lantern INVITE ✓ | rope FORCE ✗)
//  6 HARD     15 Here's the hard part.        THE HARD PART, the light dims
//  7 JOURNEY  16 seems distant from faith     a dim valley; corner brackets find one faint cool light far up the road
//             17 quietly searching            push in; a magnifier circles it; the light warms
//             18 someone we call lost         LOST? under it
//             19 in the sight of God          pull back to the whole valley, the road lit to the lamp of TRUTH
//             20 moving towards truth         LOST? struck; the light travels up the road, lamps lighting as it passes
//  8 CALLBACK 21 So, control their faith? No. frame 1 returns; on "No" CONTROL struck, NO. stamp, the rope snaps and falls
//             22–23 Remind, leave the heart   REMIND + the signpost; the light becomes a heart and rises into the light
//  9 ASK      24–26 end question              WHICH DO YOU / REACH FIRST?; THE MIND | OR | THE HEART cards lit as said; TELL ME BELOW
//    END      27–28                           end card
// SILENT TEST: rope struck → signpost; verse over REMINDS ✓ | CONTROL ✗; the arm pointing up the road while the push is crossed out;
// arrows reaching mind and heart while padlocks fall; the ✓/✗ ladder; the far light found searching, then shown on the road to truth;
// the rope snapping at the callback and the heart rising; MIND | HEART. Each picture belongs to its own line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 13, WORD = 'مُذَكِّر';
const BOUNDS = [ST[3], ST[5], ST[9], ST[11], ST[13], ST[15], ST[16], ST[21], ST[24]];
const KEYS: Record<number, string> = {1: 'job.', 2: 'remind.', 3: 'mudhakkir.', 4: 'reminds.', 5: "Qur'an", 6: 'remind', 7: 'reminds.', 8: 'control', 9: 'points',
  10: 'force', 11: 'heart,', 12: 'control', 13: 'Explain,', 14: 'Invite,', 15: 'hard', 16: 'distant', 17: 'searching', 18: 'lost', 19: 'God,', 20: 'truth.',
  21: 'No.', 22: 'Remind,', 23: 'created', 24: 'first:', 25: 'heart?', 26: 'below.'};
const THEM = {x: 790, y: 1000};

// ---------- 0 hook ----------
const SlotHook: React.FC<{t: number}> = ({t}) => {
  const tNot = wt(1, 'not');
  const red = t >= tNot ? 1 : 0, fall = inOut((t - ST[2] + 0.05) / 0.5);
  const sign = pop(t, ST[2] + 0.1);
  reg('lantern', 'lantern', 'stage', 830, 750, 970, 900, clamp(sign * 2));
  return <AbsoluteFill>
    <Head t={t} id="h0" lines={[{text: 'CONTROL', big: true, strike: tNot + 0.02}, {text: 'THEIR FAITH?'}]} tin={0.1} tout={ST[2] - 0.05} />
    <Head t={t} id="h1" lines={[{text: 'ONLY REMIND', big: true}]} tin={ST[2] + 0.18} />
    <ArabicWord word={WORD} y={622} size={80} o={k(t, 1.0, 0.35)} />
    <Orb x={THEM.x} y={THEM.y} r={24} warm={false} id="them" />
    <Tag x={THEM.x} y={THEM.y + 62} o={1} text="THEM" c={SLATE} group="them" />
    <Rope x1={THEM.x} y1={THEM.y} p={0.62 + 0.38 * k(t, 0, 0.9)} t={t} red={red} o={1 - fall} fall={fall} />
    {sign > 0 && <Lantern x={900} y={825} s={150 * Math.min(1.04, sign)} lit={1} o={clamp(sign * 2)} />}
    <Signpost x={380} y={1238} s={0.74} p={sign} label="TRUTH" rot={-18} id="sign" />
  </AbsoluteFill>;
};
// ---------- 1 the word ----------
const SlotWord: React.FC<{t: number}> = ({t}) => {
  const tr = outQuint((t - wt(3, 'mudhakkir') + 0.1) / 0.4), hi = clamp((t - ST[4] + 0.1) / 0.2);
  reg('translit', 'translit', 'stage', 200, 820, 880, 892, tr);
  return <AbsoluteFill>
    <Head t={t} id="w" lines={[{text: 'ONE WORD', big: true}]} tin={ST[3] - 0.1} />
    <ArabicWord word={WORD} y={540} size={150} zoom={k(t, ST[3], 0.8)} />
    <div style={{position: 'absolute', left: 0, top: 820, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
      <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: '#efe7d6'}}>mudhakkir · <span style={hi > 0.5 ? {color: GOLDL} : {}}>one who reminds</span></span>
    </div>
    <Signpost x={440} y={1236} s={0.6} p={pop(t, ST[4] - 0.05)} label="REMIND" rot={-6} glow={0.4} id="sign-w" />
  </AbsoluteFill>;
};
// ---------- 2 the verse ----------
const ex = EX as any;
const SlotVerse: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="v" lines={[{text: "IN THE QUR'AN"}, {text: 'TO THE PROPHET', big: true}]} tin={ST[5] - 0.05} tout={ST[6] - 0.28} />
  <VerseCard t={t} t0={ST[6] - 0.08} t1={1e9} refTxt={'SURAH AL-GHASHIYAH  ·  88:21–22'} ar={`${ex['88:21']} | ${ex['88:22']}`}
    hlT={[[3, wt(7, 'reminds') - 0.05], [7, wt(8, 'control') - 0.05]]} en={['“So remind them; you are only one who reminds.', 'You are not appointed to control them.”']} />
  <TwoCards t={t} y={790}
    a={{label: 'ONE WHO REMINDS', tin: ST[5] + 0.25, lit: [wt(7, 'reminds') - 0.1, ST[8] + 0.2], mark: 'check', markAt: wt(7, 'reminds'),
      prop: (s, lit) => <Signpost x={-50} y={140} s={0.52} label="REMIND" rot={-6} glow={0.5 * lit} />}}
    b={{label: 'TO CONTROL', tin: ST[8] - 0.35, mark: 'x', markAt: wt(8, 'control'), dimAfterMark: true, prop: (s) => <Padlock x={0} y={0} s={s} />}} />
</AbsoluteFill>;
// ---------- 3 the road ----------
const [PX, PY] = RC(0.07);
const AR = {x0: PX + 200, y0: PY - 30, cx: PX + 150, cy: PY - 150, x1: PX + 52, y1: PY - 170};
const ARMID = [0.25 * AR.x0 + 0.5 * AR.cx + 0.25 * AR.x1, 0.25 * AR.y0 + 0.5 * AR.cy + 0.25 * AR.y1];
const SlotRoad: React.FC<{t: number}> = ({t}) => {
  const arm = inOut((t - wt(9, 'points') + 0.1) / 0.6), lampOn = clamp((t - wt(9, 'truth') + 0.2) / 0.4);
  const push = clamp((t - wt(10, 'but')) / 0.6), xP = outQuint((t - wt(10, 'force') - 0.02) / 0.3);
  const [tx, ty] = RC(1);
  return <AbsoluteFill>
    <Head t={t} id="r0" lines={[{text: 'POINTS TOWARDS'}, {text: 'THE TRUTH', big: true}]} tin={ST[9] - 0.05} tout={ST[10] - 0.2} />
    <Head t={t} id="r1" lines={[{text: 'DOES NOT'}, {text: 'FORCE', big: true, c: 'red', strike: wt(10, 'force') + 0.02}]} tin={ST[10] + 0.04} />
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, WebkitMaskImage: VMASK, maskImage: VMASK}}>
      <Valley truth={0.5 + 0.5 * lampOn} lamps={(i) => clamp(lampOn * 3 - i * 0.3)} />
    </div>
    <Tag x={tx + 150} y={ty - 62} o={lampOn} text="TRUTH" zone="free" />
    <Signpost x={250} y={1240} s={0.7} p={1} label="TRUTH" rot={lerp(20, -32, arm)} glow={0.3 * arm} id="sign-r" />
    <Orb x={PX + 40} y={PY - 50} r={20} warm={false} />
    <div style={{opacity: 1 - 0.6 * xP}}><Arrow {...AR} p={push} c={RED} w={10} /></div>
    <Mark kind="x" x={ARMID[0]} y={ARMID[1]} size={150} p={xP} sw={16} />
  </AbsoluteFill>;
};
// ---------- 4 mind and heart ----------
const SlotMind: React.FC<{t: number}> = ({t}) => {
  const aM = clamp((t - wt(11, 'mind') + 0.3) / 0.45), aH = clamp((t - wt(11, 'heart') + 0.3) / 0.45);
  const onM = outQuint((t - wt(11, 'mind') - 0.05) / 0.3), onH = outQuint((t - wt(11, 'heart') - 0.05) / 0.3);
  const tTake = wt(12, 'take'), tCtl = wt(12, 'control'), tEi = wt(12, 'either');
  const locks = [pop(t, tTake - 0.15), pop(t, tTake)], ban = [outQuint((t - tCtl) / 0.3), outQuint((t - tCtl - 0.1) / 0.3)];
  const drop = [inOut((t - tEi + 0.05) / 0.45), inOut((t - tEi - 0.05) / 0.45)];
  const free = clamp((t - tEi) / 0.5);
  const B = pop(t, ST[11] - 0.05);
  const spots = [[800, 840], [800, 1130]];
  reg('bubble', 'bubble', 'stage', 140, 870, 380, 1090, B); reg('bulb', 'mind', 'stage', 700, 740, 900, 940, B); reg('heart', 'heart', 'stage', 715, 1050, 885, 1200, B);
  return <AbsoluteFill>
    <Head t={t} id="m0" lines={[{text: 'SPEAKS TO'}, {text: 'MIND & HEART', big: true}]} tin={ST[11] - 0.05} tout={ST[12] - 0.2} />
    <Head t={t} id="m1" lines={[{text: 'TAKES CONTROL', c: 'red', strike: tCtl + 0.02}, {text: 'OF NEITHER', big: true, at: tEi - 0.15}]} tin={ST[12] + 0.04} />
    {B > 0 && <Bubble x={260} y={980} s={230 * Math.min(1.04, B)} />}
    <Arrow x0={390} y0={930} cx={560} cy={820} x1={680} y1={840} p={aM} w={11} />
    <Arrow x0={390} y0={1030} cx={560} cy={1140} x1={690} y1={1130} p={aH} w={11} />
    <Bulb x={800} y={840} s={200} lit={Math.max(onM * (1 - (locks[0] > 0.5 ? 1 : 0) * (1 - free)), free)} o={clamp(B * 2)} />
    <Heart x={800} y={1130} s={170} glow={0.15 + 0.85 * Math.max(onH * (1 - (locks[1] > 0.5 ? 1 : 0) * (1 - free)), free)} o={clamp(B * 2)} />
    <Tag x={955} y={822} o={onM} text="MIND" group="mind" />
    <Tag x={955} y={1112} o={onH} text="HEART" group="heart" />
    {spots.map(([x, y], j) => locks[j] <= 0 || drop[j] >= 1 ? null : <div key={j} style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920,
      transform: `translateY(${-50 * (1 - Math.min(1, locks[j])) + drop[j] * 110}px)`, opacity: 1 - drop[j]}}>
      <Padlock x={x} y={y} s={120} />
      <Mark kind="ban" x={x} y={y} size={150} p={ban[j]} sw={12} />
    </div>)}
  </AbsoluteFill>;
};
// ---------- 5 our task ----------
const SlotTask: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="task" lines={[{text: 'OUR TASK', big: true}]} tin={ST[13] - 0.05} />
  <Ladder t={t} y0={720} rows={[
    {ok: 'EXPLAIN', okProp: (s) => <Bubble x={0} y={0} s={s} glow={0} />, okAt: wt(13, 'explain'), no: 'CONTROL', noProp: (s) => <Padlock x={0} y={0} s={s} />, noAt: wt(13, 'control')},
    {ok: 'INVITE', okProp: (s) => <Lantern x={0} y={0} s={s} />, okAt: wt(14, 'invite'), no: 'FORCE', noProp: (s) => <Coil x={0} y={0} s={s} />, noAt: wt(14, 'force')},
  ]} />
</AbsoluteFill>;
// ---------- 6 the hard part ----------
const SlotHard: React.FC<{t: number}> = ({t}) => <AbsoluteFill><TitleCard t={t} text="THE HARD PART" tin={ST[15] - 0.05} tout={1e9} /></AbsoluteFill>;
// ---------- 7 the journey ----------
const U0 = 0.42;
const SlotJourney: React.FC<{t: number}> = ({t}) => {
  const zpush = inOut((t - ST[16] - 0.1) / 2.2), zin = inOut((t - ST[17] + 0.1) / 0.9), zout = inOut((t - wt(19, 'sight') + 0.2) / 1.6);
  const move = inOut((t - ST[20] + 0.05) / 1.6), u = lerp(U0, 0.86, move);
  const [fx0, fy0] = RC(U0), [lx, ly] = RC(u);
  const s = lerp(lerp(lerp(1.0, 2.2, zpush), 2.9, zin), 1.0, zout), za = zpush * (1 - zout);
  const tx = (CX - fx0) * za, ty = (985 - fy0) * za;
  const warm = clamp((t - wt(17, 'searching') + 0.1) / 0.8);
  const lostP = outQuint((t - wt(18, 'lost') + 0.1) / 0.35), lostX = outQuint((t - ST[20] - 0.05) / 0.35), lostOut = gone(t, ST[20] + 0.9);
  const mag = clamp((t - wt(17, 'quietly')) / 0.4) * (1 - zout), ma = (t - ST[17]) * 3.0;
  const vf = lerp(lerp(lerp(760, 340, zpush), 290, zin), 900, zout);
  const pulse = 0.85 + 0.15 * Math.sin(t * 3.1);
  const heads: [number, React.ReactNode][] = [
    [16, <Head key="j16" t={t} id="j16" lines={[{text: 'SEEMS DISTANT'}, {text: 'FROM FAITH', big: true, c: 'slate'}]} tin={ST[16] - 0.05} tout={ST[17] - 0.2} />],
    [17, <Head key="j17" t={t} id="j17" lines={[{text: 'QUIETLY'}, {text: 'SEARCHING', big: true}]} tin={ST[17] + 0.04} tout={ST[18] - 0.2} />],
    [18, <Head key="j18" t={t} id="j18" lines={[{text: 'WE CALL THEM'}, {text: 'LOST', big: true, c: 'slate'}]} tin={ST[18] + 0.04} tout={ST[19] - 0.2} />],
    [19, <Head key="j19" t={t} id="j19" lines={[{text: 'IN THE SIGHT'}, {text: 'OF GOD', big: true}]} tin={ST[19] + 0.04} tout={ST[20] - 0.2} />],
    [20, <Head key="j20" t={t} id="j20" lines={[{text: 'MOVING TOWARDS'}, {text: 'TRUTH', big: true}]} tin={ST[20] + 0.04} />],
  ];
  return <AbsoluteFill>
    {heads.map(([, h]) => h)}
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, WebkitMaskImage: VMASK, maskImage: VMASK}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, transform: `translate(${tx}px, ${ty}px) scale(${s})`, transformOrigin: `${fx0}px ${fy0}px`}}>
        <Valley lit={lerp(0.3, 1, zout)} road={lerp(0.25, 1, zout)} truth={zout} lamps={(i) => (move > 0 ? clamp((u - LAMPU[i] + 0.06) / 0.06) : 0) + (LAMPU[i] < U0 ? zout : 0)} />
        <Orb x={lx} y={ly - 10} r={lerp(lerp(9, 7, zpush), 8, warm) * lerp(1, 2.1, zout)} warm={warm > 0.5} o={(0.7 + 0.3 * warm) * pulse} />
      </div>
    </div>
    {mag > 0 && <Magnifier x={CX + 70 + 80 * Math.cos(ma)} y={965 + 60 * Math.sin(ma)} s={110} o={mag} rot={-10} />}
    <Viewfinder x={lerp(fx0, CX, zpush)} y={lerp(fy0, 985, zpush)} s={vf} o={clamp((t - ST[16] - 0.2) / 0.6) * (1 - zout)} />
    {lostP > 0 && <div style={{position: 'absolute', left: 0, top: 1150, width: W, textAlign: 'center', opacity: lostP * (1 - lostOut)}}>
      <span style={{fontFamily: F.cinzelB, color: SLATE}}><Struck p={lostX} size={46}><span style={{letterSpacing: '0.2em', marginRight: '-0.2em'}}>LOST?</span></Struck></span></div>}
  </AbsoluteFill>;
};
// ---------- 8 callback ----------
const SlotCallback: React.FC<{t: number}> = ({t}) => {
  const tNo = wt(21, 'no');
  const snap = clamp((t - tNo) / 0.35), fall = inOut((t - tNo - 0.15) / 0.6);
  const sign = pop(t, ST[22] - 0.05), hb = clamp((t - wt(22, 'heart') + 0.2) / 0.4), rise = inOut((t - ST[23] + 0.1) / 1.4);
  const hy = lerp(THEM.y, 830, rise), hs = lerp(90, 150, rise);
  reg('heart-cb', 'heart-cb', 'stage', THEM.x - hs / 2, hy - hs / 2, THEM.x + hs / 2, hy + hs / 2, hb);
  return <AbsoluteFill>
    <Head t={t} id="c0" lines={[{text: 'CONTROL', big: true, strike: tNo + 0.02}, {text: 'THEIR FAITH?'}]} tin={ST[21] - 0.05} tout={ST[22] - 0.25} />
    <Stamp x={330} y={780} t={t} t0={tNo} text="NO." size={64} o={1 - gone(t, ST[22] - 0.2)} />
    <Head t={t} id="c1" lines={[{text: 'REMIND', big: true}, {text: 'and leave the heart', italic: true, at: wt(22, 'leave') - 0.1}, {text: 'to the One who created it', italic: true, at: ST[23] - 0.05}]} tin={ST[22] - 0.04} />
    <Rope x1={THEM.x} y1={THEM.y} p={1} t={t} red={snap > 0 ? 1 : 0} o={1 - fall} fall={fall} snap={snap} />
    {hb < 1 && <Orb x={THEM.x} y={THEM.y} r={24} warm={false} o={1 - hb} />}
    {hb > 0 && <div style={{position: 'absolute', left: THEM.x - 260, top: hy - 260, width: 520, height: 520, borderRadius: '50%', opacity: hb * (0.4 + 0.6 * rise),
      background: 'radial-gradient(closest-side, rgba(241,208,138,.35), rgba(241,208,138,.08) 55%, rgba(241,208,138,0))'}} />}
    {hb > 0 && <Heart x={THEM.x} y={hy} s={hs} glow={0.4 + 0.6 * rise} o={hb} />}
    <Signpost x={300} y={1238} s={0.72} p={sign} label="TRUTH" rot={-24} glow={0.3} id="sign-c" />
  </AbsoluteFill>;
};
// ---------- 9 the end question ----------
const SlotAsk: React.FC<{t: number}> = ({t}) => {
  const tell = pop(t, ST[26] - 0.1);
  reg('tell', 'tell', 'stage', 250, 1188, 930, 1250, tell);
  return <AbsoluteFill>
    <Head t={t} id="ask" lines={[{text: 'WHICH DO YOU'}, {text: 'REACH FIRST?', big: true}]} tin={ST[24] - 0.05} />
    <TwoCards t={t} y={740} h={420} or={wt(25, 'or') - 0.05}
      a={{label: 'THE MIND', tin: ST[24] + 0.25, lit: [wt(25, 'mind') - 0.15, wt(25, 'or') + 0.05], prop: (s, lit) => <Bulb x={0} y={0} s={s} lit={lit} />}}
      b={{label: 'THE HEART', tin: ST[24] + 0.5, lit: [wt(25, 'heart') - 0.2, ST[26] + 0.2], prop: (s, lit) => <Heart x={0} y={0} s={s * 0.9} glow={0.2 + 0.8 * lit} />}} />
    {tell > 0 && <div style={{position: 'absolute', left: 0, top: 1188, width: W, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: clamp(tell * 2)}}>
      <span style={{fontFamily: F.cinzelB, fontSize: 46, letterSpacing: '0.1em', color: GOLDL}}>TELL ME BELOW</span>
      <svg width={54} height={60} viewBox="0 0 54 60" style={{transform: `translateY(${6 * Math.sin(t * 6)}px)`}}><path d="M 27 4 L 27 46 M 8 30 L 27 52 L 46 30" stroke={GOLDL} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>}
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotWord, SlotVerse, SlotRoad, SlotMind, SlotTask, SlotHard, SlotJourney, SlotCallback, SlotAsk];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  if (!noEnd) qaBegin();
  const dim = win(t, ST[15] - 0.4, ST[16] + 0.6, 0.6, 0.8);
  return <AbsoluteFill>
    <Background t={t} dim={dim} />
    {t < VEND + 0.35 && <>
      <div style={{opacity: 1 - gone(t, VEND + 0.15)}}><Strip t={t} bounds={BOUNDS} slots={SLOTS} /></div>
      <Captions t={t} LINES={LINES} vend={VEND} keys={KEYS} from={1} to={26} />
      <Chrome n={N} t={t} vend={VEND} />
    </>}
    {!noEnd && <EndCard t={t} vend={VEND} followAt={LINES[28].start} n={N} />}
    {!noEnd && <QAReport t={t} skip={stripMoving(t, BOUNDS) || t > VEND - 0.2} />}
  </AbsoluteFill>;
};

export const Ep13: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
