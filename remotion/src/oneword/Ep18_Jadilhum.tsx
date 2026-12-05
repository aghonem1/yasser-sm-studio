import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep18.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, CX, GOLD, GOLDL, CREAM, RED, clamp, inOut, outQuint, outCubic, inQuint, k, win, pop, gone, lerp,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, ArabicWord, TwoCards, VerseCard, TitleCard, Card, Tag, Stamp,
  Heart, Orb, Bubble, Lantern, Bridge, Mirror, Books, Hammer, Megaphone, Trophy, Ledge, Svg, reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 18 · jādilhum (جَادِلْهُم), built on the One Word kit (copied from Ep13_Mudhakkir.tsx via Ep17, 6 Dec 2026).
// Sources: The Mirror Ch.2 "The Way of Invitation" p.21–22 (16:125 in the book's English: "Invite to the way of your Lord with
// wisdom and good counsel, and discuss with them in the best manner."; the verse does not command wisdom only with those who
// agree with us, even discussion with those who differ must be "in the best manner"; "The purpose of dialogue is not to break
// another person but to reveal the truth."; "A person may win an argument yet lose the heart of the person before him. He may
// prove another person mistaken while presenting an even more mistaken picture of his own faith."; "Invitation should be a
// bridge … If we destroy that bridge through cruelty, no one reaches the other side.") and Ch.4 "Kindness Towards Those Who
// Differ" / "Wisdom Is Not Weakness" p.37–38 ("present his own faith in an even worse light"; "a louder voice means a stronger
// argument" is what some imagine; the Qur'an teaches otherwise, 16:125).
// THROUGH-LINE: a gold BRIDGE between YOU (a warm light) and THEM (a cool light), and a HAMMER. In the hook the hammer swings at
// THEM and is banned, a lantern of truth lights over the bridge; the hammer returns as "break a person" (banned) beside the
// lantern "reveal the truth" (ticked); the bridge is what invitation should be, cruelty destroys it and no one reaches the other
// side; at the callback the hammer is banned again, the lantern lights and YOU cross the bridge to THEM.
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK      0 Don't break the person.        DON'T BREAK / THE PERSON + جَادِلْهُم on frame 1; YOU and THEM on the two ends of
//                                                 a bridge, a raised hammer over THEM swings down in the first second (THEM dims);
//                                                 a red ban ring on "break"
//              1 Reveal the truth.               the hammer and ring lift away, a lantern pops over the bridge and lights on
//                                                 "truth", THEM brightens again
//  1 WORD      2 One word: jādilhum.             ONE WORD; the Arabic word large; "jādilhum · discuss with them"
//              3 Discuss with them.              two speech bubbles pop in, facing each other (a conversation)
//  2 VERSE   4–7 The Qur'an says: 16:125         IN THE QUR'AN / SURAH AN-NAHL, then the verse card (بِٱلۡحِكۡمَةِ, ٱلۡمَوۡعِظَةِ
//                                                 ٱلۡحَسَنَةِ, وَجَٰدِلۡهُم, أَحۡسَنُ light as said); below, three cards pop in as said:
//                                                 WISDOM (lantern) · GOOD COUNSEL (bubble) · THE BEST MANNER (bridge). Calm (verse
//                                                 window, no music)
//  3 DIFFER  8–9 Not only with those who agree   NOT ONLY / THOSE WHO AGREE → THOSE WHO / DIFFER, TOO; two cards: AGREE (two warm
//                with you. With those who differ, lights) ticked; DIFFER (a warm and a cool light) lit and ticked
//                too.
//  4 PURPOSE 10–11 The purpose is not to break  THE PURPOSE / REVEAL THE TRUTH; BREAK A PERSON (a hammer) banned and dimmed |
//                another person, but to reveal   REVEAL THE TRUTH (a lantern that lights) ticked
//                the truth.
//  5 LOUDER  12 A louder voice is not a         A LOUDER VOICE / IS NOT STRONGER; LOUDER VOICE (megaphone, sound arcs) ≠
//                stronger argument.             ARGUMENT (a stack of books, lit); the megaphone is crossed out
//  6 HARD    13 Here's the hard part.           THE HARD PART, the light dims
//  7 WIN   14–15 You can win an argument, and   WIN THE ARGUMENT / LOSE THE HEART; ARGUMENT WON (trophy) lit and ticked | THE
//                lose the heart of the person    HEART (a heart) pops on "lose", crossed and dimmed on "heart"
//                before you.
//  8 MIRROR 16–17 You can prove them wrong, and PROVE THEM WRONG / YOUR OWN FAITH; THEM (cool light) gets a red WRONG stamp; a
//                show your own faith in an even  bright mirror YOUR FAITH beside them from the start; it cracks and dims on "worse"
//                worse light.
//  9 BRIDGE 18–20 Invitation should be a bridge. INVITATION / IS A BRIDGE: YOU and THEM on two cliffs, the bridge draws out
//                Destroy it with cruelty, and no  between them and YOU step towards it; DESTROY IT WITH CRUELTY / NO ONE REACHES:
//                one reaches the other side.     a red crack runs through the bridge on "destroy", it falls on "cruelty"; YOU
//                                                stop at the edge, a red ✗ over the gap on "side"
// 10 CALLBACK 21 So, don't break the person.    frame 1 returns (headline, Arabic word, bridge, raised hammer); ban ring on
//                Reveal the truth.               "break", the hammer lifts away, the lantern lights on "reveal", YOU cross the
//                                                bridge to THEM on "truth"; a tick
// 11 ASK  22–24 end question                    WHAT MATTERS / MORE TO YOU?; WINNING (trophy) | THE PERSON (cool light) lit as said,
//                                                OR badge; TELL ME BELOW
//    END  25–26                                  end card
// SILENT TEST: a hammer over a person on a bridge, banned, a lantern lit (don't break the person, reveal the truth); the verse;
// AGREE and DIFFER both ticked; hammer banned, lantern ticked; a megaphone ≠ a stack of books; a trophy won, a heart lost; a
// WRONG stamp on them cracks your own mirror; a bridge destroyed and nobody crosses; the callback crossing. Each picture belongs
// to its line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 18, WORD = 'جَادِلْهُم';
const BOUNDS = [ST[2], ST[4], ST[8], ST[10], ST[12], ST[13], ST[14], ST[16], ST[18], ST[21], ST[22]];
const KEYS: Record<number, string> = {1: 'truth.', 2: 'jādilhum.', 3: 'Discuss', 4: "Qur'an", 5: 'Lord', 6: 'wisdom', 7: 'best', 8: 'agree', 9: 'differ,',
  10: 'break', 11: 'truth.', 12: 'louder', 13: 'hard', 14: 'win', 15: 'heart', 16: 'wrong,', 17: 'faith', 18: 'bridge.', 19: 'cruelty,', 20: 'other',
  21: 'break', 22: 'matters', 23: 'person?', 24: 'below.'};

// ---------- the hook picture: YOU and THEM on a bridge, a hammer over THEM, a lantern of truth ----------
// swing 0→1 brings the hammer down on THEM; away 0→1 lifts hammer (and ring) out; lamp 0→1 pops the lantern, lit 0→1 lights
// it; cross 0→1 walks YOU over the bridge to THEM.
const BX = CX, BY = 1135, BS = 440, YX = 250, TX = 830, OY = 1058;
const HookPic: React.FC<{t: number; swing: number; away: number; ban: number; lamp: number; lit: number; cross?: number}> = ({t, swing, away, ban, lamp, lit, cross = 0}) => {
  const sw = inQuint(clamp(swing)), rot = -56 * sw + 6 * Math.sin(Math.PI * clamp((swing - 1) * 3)) * (swing > 1 ? 1 : 0);
  const ho = 1 - clamp(away), hit = sw * (1 - clamp(away));
  const cx = lerp(YX, TX - 74, inOut(clamp(cross)));
  reg('hookpic', 'hookpic', 'stage', 190, 820, 1030, 1250, 1);
  return <>
    <Bridge x={BX} y={BY} s={BS} glow={0.2 + 0.3 * lit} />
    <Orb x={TX} y={OY} r={34 - 6 * hit} o={1 - 0.45 * hit} warm={false} />
    <Orb x={cx} y={OY} r={34} />
    <div style={{position: 'absolute', left: YX - 70, top: 1150, width: 140, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 28, letterSpacing: '0.18em', color: GOLDL, opacity: 1 - clamp(cross * 3)}}>YOU</div>
    <div style={{position: 'absolute', left: TX - 70, top: 1150, width: 140, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 28, letterSpacing: '0.18em', color: CREAM}}>THEM</div>
    {ho > 0 && <div style={{opacity: ho, transform: `translateY(${-60 * clamp(away)}px)`}}><Hammer x={940} y={1180} s={380} rot={rot} red /></div>}
    {ban > 0 && ho > 0 && <div style={{opacity: ho}}><Mark kind="ban" x={872} y={1070} size={300} p={ban} sw={15} /></div>}
    {lamp > 0 && <Lantern x={BX} y={895} s={200 * Math.min(1.04, lamp)} o={clamp(lamp * 2)} lit={lit} />}
  </>;
};

// ---------- 0 hook ----------
const SlotHook: React.FC<{t: number}> = ({t}) => {
  const tr = ST[1];
  return <AbsoluteFill>
    <Head t={t} id="h0" lines={[{text: "DON'T BREAK"}, {text: 'THE PERSON', big: true}]} tin={-1} />
    <ArabicWord word={WORD} y={622} size={80} />
    <HookPic t={t} swing={(t - 0.12) / 0.4} away={(t - tr + 0.1) / 0.3} ban={outQuint((t - wt(0, 'break') + 0.02) / 0.35)}
      lamp={pop(t, tr + 0.05)} lit={clamp((t - wt(1, 'truth') + 0.1) / 0.3)} />
  </AbsoluteFill>;
};
// ---------- 1 the word ----------
const SlotWord: React.FC<{t: number}> = ({t}) => {
  const tr = outQuint((t - wt(2, 'jādilhum') + 0.1) / 0.4), hi = clamp((t - ST[3] + 0.1) / 0.2), b1 = pop(t, ST[3] - 0.1), b2 = pop(t, wt(3, 'them') - 0.15);
  reg('translit', 'translit', 'stage', 140, 820, 940, 892, tr);
  if (b1 > 0.5) reg('bubbles', 'bubbles', 'stage', 250, 960, 830, 1200, 1);
  return <AbsoluteFill>
    <Head t={t} id="w" lines={[{text: 'ONE WORD', big: true}]} tin={ST[2] - 0.1} />
    <ArabicWord word={WORD} y={540} size={150} zoom={k(t, ST[2], 0.8)} />
    <div style={{position: 'absolute', left: 0, top: 820, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
      <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>jādilhum · <span style={hi > 0.5 ? {color: GOLDL} : {}}>discuss with them</span></span>
    </div>
    {b1 > 0 && <Bubble x={400} y={1060} s={210 * Math.min(1.04, b1)} o={clamp(b1 * 2)} />}
    {b2 > 0 && <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, transform: 'scaleX(-1)', transformOrigin: `${CX}px 0px`}}>
      <Bubble x={400} y={1100} s={210 * Math.min(1.04, b2)} o={clamp(b2 * 2)} glow={0.15} /></div>}
  </AbsoluteFill>;
};
// ---------- 2 the verse ----------
const ex = EX as any;
const Trio: React.FC<{t: number; items: {label: string; tin: number; lit: number; prop: (lit: number) => React.ReactNode}[]}> = ({t, items}) => <>
  {items.map((it, i) => {const p = pop(t, it.tin); if (p <= 0) return null; const x = 50 + i * 340, y = 840, lit = clamp((t - it.lit) / 0.25);
    reg(`trio${i}`, `trio${i}`, 'stage', x, y, x + 300, y + 330, p);
    return <Card key={i} x={x} y={y} w={300} h={330} o={p} lit={lit}>
      <div style={{position: 'absolute', left: 150, top: 135, width: 0, height: 0}}>{it.prop(lit)}</div>
      <div style={{position: 'absolute', left: 0, top: 250, width: 300, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 27, lineHeight: 1.1, letterSpacing: '0.06em', color: lit > 0.5 ? GOLDL : CREAM}}>{it.label}</div>
    </Card>;})}
</>;
const SlotVerse: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="v" lines={[{text: "IN THE QUR'AN"}, {text: 'SURAH AN-NAHL', big: true}]} tin={ST[4] - 0.05} tout={ST[5] - 0.28} />
  <VerseCard t={t} t0={ST[5] - 0.08} t1={1e9} refTxt={'SURAH AN-NAHL  ·  16:125'} ar={ex['16:125']} fs={46}
    hlT={[[4, wt(6, 'wisdom') - 0.05], [5, wt(6, 'good') - 0.05], [6, wt(6, 'counsel') - 0.05], [7, wt(7, 'discuss') - 0.05], [10, wt(7, 'best') - 0.05]]}
    en={['“Invite to the way of your Lord with wisdom', 'and good counsel, and discuss with them', 'in the best manner.”']} />
  <Trio t={t} items={[
    {label: 'WISDOM', tin: wt(6, 'wisdom') - 0.2, lit: wt(6, 'wisdom'), prop: (lit) => <Lantern x={0} y={0} s={150} lit={lit} />},
    {label: 'GOOD COUNSEL', tin: wt(6, 'good') - 0.2, lit: wt(6, 'counsel'), prop: () => <Bubble x={0} y={0} s={150} />},
    {label: 'THE BEST MANNER', tin: wt(7, 'discuss') - 0.1, lit: wt(7, 'best'), prop: (lit) => <Bridge x={0} y={10} s={190} glow={0.2 + 0.4 * lit} />},
  ]} />
</AbsoluteFill>;
// ---------- 3 those who agree, those who differ ----------
const Pair: React.FC<{cool?: boolean; lit: number}> = ({cool, lit}) => <>
  <Orb x={-58} y={0} r={40 + 4 * lit} />
  <Orb x={58} y={0} r={40 + 4 * lit} warm={!cool} />
</>;
const SlotDiffer: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="d1" lines={[{text: 'NOT ONLY'}, {text: 'THOSE WHO AGREE', big: true}]} tin={ST[8] - 0.05} tout={ST[9] - 0.3} />
  <Head t={t} id="d2" lines={[{text: 'THOSE WHO'}, {text: 'DIFFER, TOO', big: true}]} tin={ST[9] - 0.05} />
  <TwoCards t={t} y={780} h={430}
    a={{label: 'AGREE', tin: ST[8] + 0.3, lit: [wt(8, 'agree') - 0.1, ST[9] - 0.2], mark: 'check', markAt: wt(8, 'agree') + 0.1, prop: (s, lit) => <Pair lit={lit} />}}
    b={{label: 'DIFFER', tin: ST[9] - 0.1, lit: [wt(9, 'differ') - 0.1, 1e9], mark: 'check', markAt: wt(9, 'too'), prop: (s, lit) => <Pair cool lit={lit} />}} />
</AbsoluteFill>;
// ---------- 4 the purpose ----------
const SlotPurpose: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="p" lines={[{text: 'THE PURPOSE'}, {text: 'REVEAL THE TRUTH', big: true, at: wt(11, 'reveal') - 0.1}]} tin={ST[10] - 0.05} />
  <TwoCards t={t} y={780} h={440}
    a={{label: 'BREAK A PERSON', tin: ST[10] + 0.3, lit: [wt(10, 'break') - 0.1, wt(10, 'person') + 0.2], mark: 'ban', markAt: wt(10, 'person'), dimAfterMark: true,
      prop: (s) => <Hammer x={10} y={s * 0.5} s={s * 1.55} rot={-28} red />}}
    b={{label: 'REVEAL THE TRUTH', tin: ST[11] - 0.1, lit: [wt(11, 'reveal') - 0.1, 1e9], mark: 'check', markAt: wt(11, 'truth'), prop: (s, lit) => <Lantern x={0} y={0} s={s * 1.05} lit={lit} />}} />
</AbsoluteFill>;
// ---------- 5 a louder voice ----------
const SlotLouder: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="l" lines={[{text: 'A LOUDER VOICE'}, {text: 'IS NOT STRONGER', big: true, at: wt(12, 'not') - 0.1}]} tin={ST[12] - 0.05} />
  <TwoCards t={t} y={780} h={440} or={wt(12, 'not') - 0.05} orText="≠"
    a={{label: 'LOUDER VOICE', tin: ST[12] + 0.1, lit: [wt(12, 'louder') - 0.1, wt(12, 'not')], mark: 'x', markAt: wt(12, 'argument') + 0.1, dimAfterMark: true,
      prop: (s, lit) => <Megaphone x={-14} y={0} s={s * 1.2} loud={0.4 + 0.6 * Math.abs(Math.sin(t * 9)) * lit} />}}
    b={{label: 'ARGUMENT', tin: wt(12, 'stronger') - 0.25, lit: [wt(12, 'argument') - 0.1, 1e9], prop: () => <Books x={0} y={10} s={250} n={3} />}} />
</AbsoluteFill>;
// ---------- 6 the hard part ----------
const SlotHard: React.FC<{t: number}> = ({t}) => <AbsoluteFill><TitleCard t={t} text="THE HARD PART" tin={ST[13] - 0.05} tout={1e9} /></AbsoluteFill>;
// ---------- 7 win the argument, lose the heart ----------
const SlotWin: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="wn" lines={[{text: 'WIN THE ARGUMENT'}, {text: 'LOSE THE HEART', big: true, at: wt(15, 'lose') - 0.1}]} tin={ST[14] - 0.05} />
  <TwoCards t={t} y={780} h={440}
    a={{label: 'ARGUMENT WON', tin: ST[14] + 0.1, lit: [wt(14, 'win') - 0.1, 1e9], mark: 'check', markAt: wt(14, 'argument') + 0.1, prop: (s, lit) => <Trophy x={0} y={0} s={s * 1.05} glow={0.2 + 0.5 * lit} />}}
    b={{label: 'THE HEART', tin: wt(15, 'lose') - 0.2, mark: 'x', markAt: wt(15, 'heart') + 0.1, dimAfterMark: true, prop: (s) => <Heart x={0} y={0} s={s * 1.0} />}} />
</AbsoluteFill>;
// ---------- 8 prove them wrong, crack your own mirror ----------
const SlotMirror: React.FC<{t: number}> = ({t}) => {
  const po = pop(t, ST[16] - 0.05), mp = pop(t, ST[16] + 0.45), cr = clamp((t - wt(17, 'worse') + 0.05) / 0.5);
  if (po > 0.5) reg('them', 'them', 'stage', 180, 900, 340, 1060, 1);
  if (mp > 0.5) reg('mirror', 'mirror', 'stage', 630, 840, 850, 1140, 1);
  return <AbsoluteFill>
    <Head t={t} id="m" lines={[{text: 'PROVE THEM WRONG'}, {text: 'YOUR OWN FAITH', big: true, at: wt(17, 'faith') - 0.2}]} tin={ST[16] - 0.05} />
    {po > 0 && <Orb x={260} y={980} r={56 * Math.min(1.04, po)} o={clamp(po * 2)} warm={false} />}
    {po > 0 && <div style={{position: 'absolute', left: 160, top: 1062, width: 200, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 28, letterSpacing: '0.18em', color: CREAM, opacity: clamp(po * 2)}}>THEM</div>}
    <Stamp x={260} y={1160} t={t} t0={wt(16, 'wrong') - 0.05} text="WRONG" size={46} rot={-8} />
    {mp > 0 && <Mirror x={740} y={990} s={300 * Math.min(1.04, mp)} o={clamp(mp * 2)} lit={1 - cr} crack={cr} />}
    <Tag x={740} y={1165} o={clamp((t - ST[16] - 0.6) / 0.3)} text="YOUR FAITH" size={30} />
  </AbsoluteFill>;
};
// ---------- 9 invitation is a bridge ----------
const SlotBridge: React.FC<{t: number}> = ({t}) => {
  const tb = wt(18, 'bridge'), td = wt(19, 'destroy'), tc = wt(19, 'cruelty'), ts = wt(20, 'side');
  const draw = clamp((t - ST[18] - 0.15) / (tb + 0.2 - ST[18] - 0.15)), crack = clamp((t - td + 0.05) / 0.45), fall = inQuint(clamp((t - tc) / 0.7));
  const walk = inOut(clamp((t - tb - 0.1) / 1.1)) * 0.7 + 0.3 * inOut(clamp((t - wt(20, 'no')) / 0.6)), yx = lerp(170, 262, walk);
  const x = outQuint((t - ts + 0.05) / 0.35), sides = pop(t, ST[18] - 0.05);
  reg('bridgepic', 'bridgepic', 'stage', 40, 960, 1040, 1262, sides);
  return <AbsoluteFill>
    <Head t={t} id="b1" lines={[{text: 'INVITATION'}, {text: 'IS A BRIDGE', big: true}]} tin={ST[18] - 0.05} tout={ST[19] - 0.3} />
    <Head t={t} id="b2" lines={[{text: 'DESTROY IT WITH CRUELTY'}, {text: 'NO ONE REACHES', big: true, at: wt(20, 'no') - 0.1}]} tin={ST[19] - 0.05} />
    <div style={{opacity: clamp(sides * 2)}}>
      <Ledge x0={-40} x1={292} top={1110} />
      <Ledge x0={-40} x1={292} top={1110} flip />
    </div>
    {fall < 1 && <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, opacity: 1 - fall, transform: `translateY(${260 * fall}px) rotate(${9 * fall}deg)`, transformOrigin: `${CX}px 1120px`}}>
      <Bridge x={CX} y={1150} s={500} p={draw} />
      {crack > 0 && <Svg><path d="M 548 1026 L 530 1066 L 552 1098 L 528 1140 L 548 1182 L 532 1226" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - crack} stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Svg>}
    </div>}
    <Orb x={yx} y={1070} r={36 * Math.min(1.04, sides)} o={clamp(sides * 2)} />
    <Orb x={910} y={1070} r={36 * Math.min(1.04, sides)} o={clamp(sides * 2)} warm={false} />
    <div style={{position: 'absolute', left: 100, top: 980, width: 140, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 26, letterSpacing: '0.18em', color: GOLDL, opacity: clamp(sides * 2)}}>YOU</div>
    <div style={{position: 'absolute', left: 840, top: 980, width: 140, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 26, letterSpacing: '0.18em', color: CREAM, opacity: clamp(sides * 2)}}>THEM</div>
    {x > 0 && <Mark kind="x" x={CX} y={1130} size={130} p={x} sw={14} />}
  </AbsoluteFill>;
};
// ---------- 10 callback ----------
const SlotCallback: React.FC<{t: number}> = ({t}) => {
  const tr = wt(21, 'reveal'), ok = outQuint((t - wt(21, 'truth') - 0.45) / 0.3);
  return <AbsoluteFill>
    <Head t={t} id="c0" lines={[{text: "DON'T BREAK"}, {text: 'THE PERSON', big: true}]} tin={ST[21] - 0.05} />
    <ArabicWord word={WORD} y={622} size={80} />
    <HookPic t={t} swing={(t - wt(21, 'don') + 0.1) / 0.4} away={(t - tr + 0.15) / 0.3} ban={outQuint((t - wt(21, 'break') + 0.02) / 0.35)}
      lamp={pop(t, tr - 0.05)} lit={clamp((t - wt(21, 'truth') + 0.15) / 0.3)} cross={(t - wt(21, 'truth') + 0.1) / 0.7} />
    {ok > 0 && <Mark kind="check" x={CX + 230} y={845} size={76} p={ok} sw={12} />}
  </AbsoluteFill>;
};
// ---------- 11 the end question ----------
const SlotAsk: React.FC<{t: number}> = ({t}) => {
  const tell = pop(t, ST[24] - 0.1), tw = wt(23, 'winning'), tp = wt(23, 'person');
  reg('tell', 'tell', 'stage', 250, 1180, 930, 1242, tell);
  return <AbsoluteFill>
    <Head t={t} id="ask" lines={[{text: 'WHAT MATTERS'}, {text: 'MORE TO YOU?', big: true}]} tin={ST[22] + 0.05} />
    <TwoCards t={t} y={740} h={400} or={wt(23, 'or') - 0.05}
      a={{label: 'WINNING', tin: ST[22] + 0.45, lit: [tw - 0.15, tp - 0.15], prop: (s, lit) => <Trophy x={0} y={0} s={s * (1 + 0.05 * lit)} glow={0.2 + 0.4 * lit} />}}
      b={{label: 'THE PERSON', tin: ST[22] + 0.65, lit: [tp - 0.15, ST[24] + 0.4], prop: (s, lit) => <Orb x={0} y={-6} r={50 + 6 * lit} warm={false} />}} />
    {tell > 0 && <div style={{position: 'absolute', left: 0, top: 1180, width: W, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: clamp(tell * 2)}}>
      <span style={{fontFamily: F.cinzelB, fontSize: 46, letterSpacing: '0.1em', color: GOLDL}}>TELL ME BELOW</span>
      <svg width={54} height={60} viewBox="0 0 54 60" style={{transform: `translateY(${6 * Math.sin(t * 6)}px)`}}><path d="M 27 4 L 27 46 M 8 30 L 27 52 L 46 30" stroke={GOLDL} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>}
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotWord, SlotVerse, SlotDiffer, SlotPurpose, SlotLouder, SlotHard, SlotWin, SlotMirror, SlotBridge, SlotCallback, SlotAsk];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  if (!noEnd) qaBegin();
  const dim = win(t, ST[13] - 0.4, ST[14] + 0.6, 0.6, 0.8);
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

export const Ep18: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
