import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep16.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, CX, GOLD, GOLDL, CREAM, clamp, inOut, outQuint, k, win, pop, gone,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, Struck, ArabicWord, TwoCards, VerseCard, TitleCard, Card, Tag, Stamp,
  Magnifier, Heart, Orb, Mirror, Scale, Bridge, Books, Gavel, Plinth, reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 16 · tuzakkū (تُزَكُّوا), built on the One Word kit (copied from Ep13_Mudhakkir.tsx via Ep15, 4 Dec 2026).
// Source: The Mirror Ch.5 p.47 "Religious Commitment Is Not Extremism": religious commitment and extremism must never be
// treated as the same thing; the sincere believer is concerned with correcting himself, the extremist is occupied with
// searching other people's hearts; the believer fears committing injustice, the extremist fears appearing too tolerant; the
// believer becomes humbler as his knowledge grows, the extremist uses his limited knowledge as a platform from which to judge
// the world; 53:32 "Do not declare yourselves pure. He knows best who is truly mindful of Him."; one sign of genuine faith is
// that a person does not claim complete purity for himself or use religion to place himself above others.
// THROUGH-LINE: a heart with a gold PURE stamp on it (declaring yourself pure). The stamp thumps on in the hook and is banned,
// returns as the meaning of the word, is banned again under the verse, becomes the PURE plinth that lifts one person above the
// others, and at the callback it is banned and lifted off while a mirror (correct yourself) takes its place.
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK     0 Don't declare yourself pure.         DON'T DECLARE / YOURSELF PURE + تُزَكُّوا on frame 1; a gold heart, the PURE
//                                                      stamp thumps onto it in the first second; on "pure" a red ban ring
//             1 Only God knows.                      ONLY GOD / KNOWS: the stamp lifts off, the heart glows on its own
//  1 WORD     2 One word: tuzakkū.                   ONE WORD; the Arabic word large; "tuzakkū · declare pure"
//             3 Declare pure.                        the heart pops in; on "pure" the PURE stamp thumps onto it
//  2 VERSE    4 The Qur'an says:                     IN THE QUR'AN / SURAH AL-NAJM
//            5–7 53:32                               verse card (تُزَكُّوٓاْ, أَنفُسَكُمۡ, أَعۡلَمُ, ٱتَّقَىٰٓ light as said); below the heart with
//                                                      its stamp: ban ring on "not", on "He knows" the stamp fades and the heart
//                                                      glows (calm motion: verse window, no music)
//  3 NOT      8 Religious commitment is not extremism   RELIGIOUS COMMITMENT / IS NOT EXTREMISM; two cards COMMITMENT (heart) | EXTREMISM
//                                                      (magnifier over a heart) pop on their words, a ≠ badge between them on "not"
//  4 TABLE  9–18 (the book's three contrasts)          HOW TO TELL / THEM APART; columns THE BELIEVER | THE EXTREMIST
//           9–12 correcting himself | searching hearts   row 1: mirror CORRECTS HIMSELF ✓ | magnifier over a heart SEARCHES HEARTS ✗
//          13–14 fears injustice | fears looking tolerant row 2: scale FEARS INJUSTICE ✓ | bridge FEARS LOOKING TOLERANT ✗
//          15–18 humbler as knowledge grows | judges     row 3: books stack up GROWS HUMBLER ✓ | one book + gavel JUDGES THE WORLD ✗
//                                                      (each ✓ ticks and each ✗ strikes on its word: a change every ~2 s)
//  5 HARD    19 Here's the hard part.                THE HARD PART, the light dims
//  6 SIGN    20 One sign of genuine faith:           ONE SIGN OF / GENUINE FAITH; five people (points of light) on one line
//          21–22 you don't use religion to place     DON'T PLACE YOURSELF / ABOVE OTHERS: a PURE plinth lifts the middle one above
//                yourself above others              the rest; on "above" a ban ring, ABOVE OTHERS struck; the plinth sinks, level
//  7 CALLBACK 23 So, don't declare yourself pure.   frame 1 returns (DON'T DECLARE / YOURSELF PURE + Arabic, heart + stamp), banned
//            24 Correct yourself. He knows best.     CORRECT YOURSELF / He knows best.: the stamp lifts off, the heart moves aside
//                                                      and a mirror pops in beside it
//  8 ASK  25–27 end question                         WHOSE HEART / DO YOU SEARCH?; YOURS (mirror) | THEIRS (magnifier over a heart)
//                                                      lit as said; TELL ME BELOW
//    END  28–29                                      end card
// SILENT TEST: a PURE stamp on a heart, banned (don't declare yourself pure); the verse; a two-column table where the believer's
// side is ticked (mirror, scale, growing books) and the extremist's is struck (magnifier on hearts, bridge, gavel); a PURE plinth
// raising one person above others, banned and lowered; the stamp replaced by a mirror; yours or theirs. Each picture belongs to
// its line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 16, WORD = 'تُزَكُّوا';
const BOUNDS = [ST[2], ST[4], ST[8], ST[9], ST[19], ST[20], ST[23], ST[25] + 0.35];
const KEYS: Record<number, string> = {1: 'God', 2: 'tuzakkū.', 3: 'pure.', 4: "Qur'an", 5: 'pure.', 6: 'best', 7: 'mindful', 8: 'extremism.', 9: 'sincere',
  10: 'himself.', 11: 'extremist', 12: 'hearts.', 13: 'injustice.', 14: 'tolerant.', 15: 'humbler', 16: 'knowledge', 17: 'limited', 18: 'judge', 19: 'hard',
  20: 'genuine', 21: 'religion', 22: 'above', 23: 'pure.', 24: 'Correct', 25: 'heart', 26: 'theirs?', 27: 'below.'};

// the heart with its PURE stamp (hook, word, verse, callback)
const HS = 300;
const StampedHeart: React.FC<{t: number; x: number; y: number; s?: number; stampAt: number; banAt?: number; offAt?: number; glow?: number; o?: number}> = ({t, x, y, s = HS, stampAt, banAt, offAt, glow = 0.35, o = 1}) => {
  const off = offAt !== undefined ? clamp((t - offAt) / 0.35) : 0, ban = banAt !== undefined ? outQuint((t - banAt) / 0.4) : 0;
  reg('heart', 'stamp-PURE', 'stage', x - s * 0.49, y - s * 0.41, x + s * 0.49, y + s * 0.36, o);
  const so = o * (1 - off);
  return <>
    <Heart x={x} y={y} s={s} o={o} glow={glow + 0.5 * off} />
    {so > 0 && <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, opacity: so, transform: `translateY(${-30 * off}px)`}}>
      <Stamp x={x} y={y - 6} t={t} t0={stampAt} text="PURE" gold size={60} rot={-8} o={so} />
      {ban > 0 && <Mark kind="ban" x={x} y={y - 6} size={s * 0.86} p={ban} sw={15} />}
    </div>}
  </>;
};

// ---------- 0 hook ----------
const SlotHook: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="h0" lines={[{text: "DON'T DECLARE"}, {text: 'YOURSELF PURE', big: true}]} tin={-1} tout={ST[1] - 0.2} />
  <Head t={t} id="h1" lines={[{text: 'ONLY GOD'}, {text: 'KNOWS', big: true}]} tin={ST[1] + 0.04} />
  <ArabicWord word={WORD} y={622} size={80} />
  <StampedHeart t={t} x={CX} y={1030} stampAt={0.2} banAt={wt(0, 'pure') - 0.05} offAt={ST[1] - 0.1} />
</AbsoluteFill>;
// ---------- 1 the word ----------
const SlotWord: React.FC<{t: number}> = ({t}) => {
  const tr = outQuint((t - wt(2, 'tuzakk') + 0.1) / 0.4), hi = clamp((t - ST[3] + 0.1) / 0.2), g = pop(t, ST[3] - 0.25);
  reg('translit', 'translit', 'stage', 160, 820, 920, 892, tr);
  return <AbsoluteFill>
    <Head t={t} id="w" lines={[{text: 'ONE WORD', big: true}]} tin={ST[2] - 0.1} />
    <ArabicWord word={WORD} y={540} size={150} zoom={k(t, ST[2], 0.8)} />
    <div style={{position: 'absolute', left: 0, top: 820, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
      <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>tuzakkū · <span style={hi > 0.5 ? {color: GOLDL} : {}}>declare pure</span></span>
    </div>
    {g > 0 && <StampedHeart t={t} x={CX} y={1105} s={250 * Math.min(1.04, g)} stampAt={wt(3, 'pure') - 0.1} o={clamp(g * 2)} />}
  </AbsoluteFill>;
};
// ---------- 2 the verse ----------
const ex = EX as any;
const SlotVerse: React.FC<{t: number}> = ({t}) => <AbsoluteFill>
  <Head t={t} id="v" lines={[{text: "IN THE QUR'AN"}, {text: 'SURAH AL-NAJM', big: true}]} tin={ST[4] - 0.05} tout={ST[5] - 0.28} />
  <VerseCard t={t} t0={ST[5] - 0.08} t1={1e9} refTxt={'SURAH AL-NAJM  ·  53:32'} ar={ex['53:32']}
    hlT={[[1, wt(5, 'declare') - 0.05], [2, wt(5, 'yourselves') - 0.05], [4, wt(6, 'best') - 0.05], [6, wt(7, 'mindful') - 0.05]]}
    en={['“Do not declare yourselves pure.', 'He knows best who is truly mindful of Him.”']} />
  <StampedHeart t={t} x={CX} y={1030} s={280} stampAt={-5} banAt={wt(5, 'not') - 0.05} offAt={wt(6, 'knows') - 0.05} />
</AbsoluteFill>;
// ---------- 3 commitment is not extremism ----------
const SlotNot: React.FC<{t: number}> = ({t}) => {
  const ne = outQuint((t - wt(8, 'not') + 0.05) / 0.3);
  return <AbsoluteFill>
    <Head t={t} id="n" lines={[{text: 'RELIGIOUS COMMITMENT'}, {text: 'IS NOT EXTREMISM', big: true}]} tin={ST[8] - 0.05} />
    <TwoCards t={t} y={760} h={440}
      a={{label: 'COMMITMENT', tin: wt(8, 'commitment') - 0.2, lit: [wt(8, 'commitment'), 1e9], prop: (sz) => <Heart x={0} y={0} s={sz * 1.05} glow={0.5} />}}
      b={{label: 'EXTREMISM', tin: wt(8, 'extremism') - 0.25, prop: (sz) => <><Heart x={-16} y={26} s={sz * 0.8} glow={0.15} /><Magnifier x={30} y={-22} s={sz * 0.86} rot={8 * Math.sin(t * 2.4)} /></>}} />
    {ne > 0 && <div style={{position: 'absolute', left: CX - 46, top: 760 + 220 - 46, width: 92, height: 92, borderRadius: '50%', opacity: ne, transform: `scale(${0.6 + 0.4 * ne})`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0d172a', boxShadow: `inset 0 0 0 3px ${GOLD}, 0 10px 24px rgba(0,0,0,.5)`,
      fontFamily: F.cinzelB, fontSize: 56, lineHeight: 1, color: GOLDL}}>≠</div>}
  </AbsoluteFill>;
};
// ---------- 4 the table: the believer | the extremist ----------
type Row = {ok: string[]; okProp: (t: number) => React.ReactNode; okAt: number; inAt: number; no: string[]; noProp: (t: number) => React.ReactNode; noAt: number; noIn: number};
const RY = 762, RH = 150, RG = 18;
const TableRow: React.FC<{t: number; r: Row; j: number}> = ({t, r, j}) => {
  const y = RY + j * (RH + RG), pOk = pop(t, r.inAt), okP = outQuint((t - r.okAt - 0.05) / 0.3), pNo = pop(t, r.noIn), xP = outQuint((t - r.noAt - 0.02) / 0.3);
  const cell = (x: number, p: number, lit: number, dim: number, prop: React.ReactNode, label: React.ReactNode, id: string) => {
    if (p <= 0) return null; reg(`row${j}${id}`, `row${j}${id}`, 'stage', x, y, x + 470, y + RH, p);
    return <Card x={x} y={y} w={470} h={RH} o={p} lit={lit} dim={dim}>
      <div style={{position: 'absolute', left: 80, top: RH / 2, width: 0, height: 0}}>{prop}</div>
      <div style={{position: 'absolute', left: 156, top: 0, width: 300, height: RH, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6,
        fontFamily: F.cinzelB, fontSize: 31, letterSpacing: '0.04em', color: lit > 0.5 ? GOLDL : CREAM, whiteSpace: 'nowrap'}}>{label}</div>
    </Card>;
  };
  return <>
    {cell(50, pOk, okP, 0, r.okProp(t), r.ok.map((l, i) => <div key={i}>{l}</div>), 'ok')}
    {pOk > 0 && <Mark kind="check" x={486} y={y + 34} size={56} p={okP} sw={11} />}
    {cell(560, pNo, 0, xP, r.noProp(t), r.no.map((l, i) => <div key={i}><Struck p={clamp(xP * 1.6 - i * 0.6)} size={31}><span style={{letterSpacing: '0.04em', marginRight: '-0.04em'}}>{l}</span></Struck></div>), 'no')}
    {pNo > 0 && <Mark kind="x" x={996} y={y + 34} size={52} p={xP} sw={11} />}
  </>;
};
const SlotTable: React.FC<{t: number}> = ({t}) => {
  const ROWS: Row[] = [
    {ok: ['CORRECTS', 'HIMSELF'], okProp: () => <Mirror x={0} y={4} s={120} lit={outQuint((t - wt(10, 'correcting')) / 0.4)} />, inAt: ST[9] - 0.15, okAt: wt(10, 'correcting'),
      no: ['SEARCHES', 'HEARTS'], noProp: () => <><Heart x={-12} y={14} s={84} glow={0.2} /><Magnifier x={18} y={-14} s={96} rot={8 * Math.sin(t * 2.4)} /></>, noIn: ST[11] - 0.15, noAt: wt(12, 'searching')},
    {ok: ['FEARS', 'INJUSTICE'], okProp: () => <Scale x={0} y={0} s={118} tilt={4 * Math.sin(t * 1.8) * (1 - clamp((t - wt(13, 'injustice')) / 0.6))} />, inAt: ST[13] - 0.15, okAt: wt(13, 'injustice'),
      no: ['FEARS LOOKING', 'TOLERANT'], noProp: () => <Bridge x={0} y={10} s={118} glow={0.15} />, noIn: ST[14] - 0.15, noAt: wt(14, 'tolerant')},
    {ok: ['GROWS', 'HUMBLER'], okProp: () => <Books x={0} y={-4} s={120} n={1 + 2 * clamp((t - wt(16, 'knowledge') + 0.1) / 0.9)} />, inAt: ST[15] - 0.15, okAt: wt(15, 'humbler'),
      no: ['JUDGES', 'THE WORLD'], noProp: () => <Gavel x={0} y={0} s={120} strike={(t - wt(18, 'judge') + 0.1) / 0.4} />, noIn: ST[17] - 0.15, noAt: wt(18, 'judge')},
  ];
  const tagA = pop(t, ST[9] - 0.3), tagB = pop(t, ST[11] - 0.3);
  return <AbsoluteFill>
    <Head t={t} id="tb" lines={[{text: 'HOW TO TELL'}, {text: 'THEM APART', big: true}]} tin={ST[9] - 0.05} />
    <Tag x={285} y={706} o={clamp(tagA * 2)} text="THE BELIEVER" size={30} />
    <Tag x={795} y={706} o={clamp(tagB * 2)} text="THE EXTREMIST" c={CREAM} size={30} />
    {ROWS.map((r, j) => <TableRow key={j} t={t} r={r} j={j} />)}
  </AbsoluteFill>;
};
// ---------- 5 the hard part ----------
const SlotHard: React.FC<{t: number}> = ({t}) => <AbsoluteFill><TitleCard t={t} text="THE HARD PART" tin={ST[19] - 0.05} tout={1e9} /></AbsoluteFill>;
// ---------- 6 one sign: not above others ----------
const PX = [170, 355, 540, 725, 910], GY = 1196;
const SlotSign: React.FC<{t: number}> = ({t}) => {
  const up = clamp((t - wt(21, 'religion') + 0.15) / 0.8) - clamp((t - wt(22, 'others') - 0.2) / 0.5);
  const ban = outQuint((t - wt(22, 'above') + 0.05) / 0.4) * (1 - clamp((t - wt(22, 'others') - 0.2) / 0.4));
  const lift = 300 * inOut(up), gl = clamp((t - ST[20] + 0.3) / 0.4);
  if (up > 0.02) reg('plinth', 'you', 'stage', CX - 85, GY - lift, CX + 85, GY, 1);
  return <AbsoluteFill>
    <Head t={t} id="s0" lines={[{text: 'ONE SIGN OF'}, {text: 'GENUINE FAITH', big: true}]} tin={ST[20] - 0.05} tout={ST[21] - 0.2} />
    <Head t={t} id="s1" lines={[{text: "DON'T PLACE YOURSELF"}, {text: 'ABOVE OTHERS', big: true, strike: wt(22, 'others') + 0.05}]} tin={ST[21] + 0.04} />
    <div style={{position: 'absolute', left: 110, top: GY, width: 860, height: 4, borderRadius: 2, opacity: gl, background: `linear-gradient(90deg, ${GOLD}00, ${GOLD} 15%, ${GOLD} 85%, ${GOLD}00)`}} />
    <Plinth x={CX} y={GY} w={170} h={300} p={inOut(up)} label="PURE" />
    {PX.map((x, i) => {const p = pop(t, ST[20] - 0.1 + i * 0.12); const me = i === 2;
      return p > 0 && <Orb key={i} x={x} y={GY - 42 - (me ? lift : 0)} r={34 * Math.min(1.04, p)} o={clamp(p * 2)} id={me ? 'you' : `p${i}`} />;})}
    {ban > 0 && <Mark kind="ban" x={CX} y={GY - 42 - lift} size={230} p={ban} sw={14} />}
  </AbsoluteFill>;
};
// ---------- 7 callback ----------
const SlotCallback: React.FC<{t: number}> = ({t}) => {
  const tc = wt(24, 'correct'), mv = inOut((t - tc + 0.05) / 0.6), m = pop(t, tc + 0.1);
  return <AbsoluteFill>
    <Head t={t} id="c0" lines={[{text: "DON'T DECLARE"}, {text: 'YOURSELF PURE', big: true}]} tin={ST[23] - 0.05} tout={ST[24] - 0.25} />
    <Head t={t} id="c1" lines={[{text: 'CORRECT YOURSELF', big: true}, {text: 'He knows best.', italic: true, at: wt(24, 'knows') - 0.1}]} tin={ST[24] - 0.02} />
    <ArabicWord word={WORD} y={622} size={80} />
    <StampedHeart t={t} x={CX + 190 * mv} y={1030} s={HS - 40 * mv} stampAt={-5} banAt={wt(23, 'pure') - 0.05} offAt={tc - 0.3} />
    {m > 0 && <>{reg('mirror', 'mirror', 'stage', 330 - 130, 1030 - 150, 330 + 130, 1030 + 130, m)}<Mirror x={330} y={1020} s={270 * Math.min(1.04, m)} o={clamp(m * 2)} lit={clamp((t - tc - 0.4) / 0.4)} /></>}
  </AbsoluteFill>;
};
// ---------- 8 the end question ----------
const SlotAsk: React.FC<{t: number}> = ({t}) => {
  const tell = pop(t, ST[27] - 0.1), ty = wt(26, 'yours'), th = wt(26, 'theirs');
  reg('tell', 'tell', 'stage', 250, 1180, 930, 1242, tell);
  return <AbsoluteFill>
    <Head t={t} id="ask" lines={[{text: 'WHOSE HEART'}, {text: 'DO YOU SEARCH?', big: true}]} tin={ST[25] + 0.12} />
    <TwoCards t={t} y={740} h={400}
      a={{label: 'YOURS', tin: ST[25] + 0.55, lit: [ty - 0.1, th - 0.1], prop: (s, lit) => <Mirror x={0} y={0} s={s} lit={lit} />}}
      b={{label: 'THEIRS', tin: ST[25] + 0.75, lit: [th - 0.1, ST[27] + 0.4], prop: (s) => <><Heart x={-14} y={22} s={s * 0.78} glow={0.2} /><Magnifier x={26} y={-22} s={s * 0.82} rot={8 * Math.sin(t * 2.4)} /></>}} />
    {tell > 0 && <div style={{position: 'absolute', left: 0, top: 1180, width: W, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: clamp(tell * 2)}}>
      <span style={{fontFamily: F.cinzelB, fontSize: 46, letterSpacing: '0.1em', color: GOLDL}}>TELL ME BELOW</span>
      <svg width={54} height={60} viewBox="0 0 54 60" style={{transform: `translateY(${6 * Math.sin(t * 6)}px)`}}><path d="M 27 4 L 27 46 M 8 30 L 27 52 L 46 30" stroke={GOLDL} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>}
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotWord, SlotVerse, SlotNot, SlotTable, SlotHard, SlotSign, SlotCallback, SlotAsk];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  if (!noEnd) qaBegin();
  const dim = win(t, ST[19] - 0.4, ST[20] + 0.6, 0.6, 0.8);
  return <AbsoluteFill>
    <Background t={t} dim={dim} />
    {t < VEND + 0.35 && <>
      <div style={{opacity: 1 - gone(t, VEND + 0.15)}}><Strip t={t} bounds={BOUNDS} slots={SLOTS} /></div>
      <Captions t={t} LINES={LINES} vend={VEND} keys={KEYS} from={1} to={27} />
      <Chrome n={N} t={t} vend={VEND} />
    </>}
    {!noEnd && <EndCard t={t} vend={VEND} followAt={LINES[29].start} n={N} />}
    {!noEnd && <QAReport t={t} skip={stripMoving(t, BOUNDS) || t > VEND - 0.2} />}
  </AbsoluteFill>;
};

export const Ep16: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
