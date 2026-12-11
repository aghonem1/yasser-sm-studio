import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep24.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, CX, GOLDL, CREAM, RED, clamp, lerp, inOut, outQuint, k, win, pop, gone,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, ArabicWord, VerseCard, TwoCards, Tag,
  Heart, House, Books, Arrow, Scale, Magnifier, Gavel, Megaphone, Letter, Svg,
  reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 24 · rasūl (رَسُول) — The Mirror Ch.1 p.9–10 ("The Difference Between Ignorance and Rejection": "Ignorance is not
// the same as deliberate rejection."; "Some people encounter Islam through the honesty and mercy of a good Muslim. Others encounter
// it through anger, injustice or frightening images presented in the media. Some are able to read the Qur'an in a language they
// understand, while others know Islam only through incomplete translations…"; "Can we honestly say that all these people have
// received and understood the same message?"; 17:15 "We would never punish until We had sent a messenger."; "The verse expresses a
// fundamental principle of divine justice: responsibility follows clear communication."; "If God, who fully knows every heart,
// establishes the truth before holding people to account, how can we—who see only the surface—rush to judge them?"); p.8 ("A person
// cannot deliberately hide a truth that has never reached him"); Ch.2 p.15 ("Truth does not reach everyone in the same form."); Ch.1
// p.11 ("What reached him? How was it presented?").
// Built on the One Word kit, copied from Ep13_Mudhakkir.tsx (RUNBOOK §5 style lock). GROWTH SPRINT (research/learnings.md): frame 0
// = the picture only (a dark house, a dim scale, a sealed letter already flying along its dotted path), no text, no header/series
// line/bar (Chrome renders only on the end card); the hook types in with the voice from 0.1 s; رَسُول arrives at 1.0 s; the hook
// opens on the subject (what God does before any account); the last spoken line is the sendable one ("Before you judge anyone,
// ask: what reached them?").
// No depiction of a prophet or a messenger: the messenger is shown only through the sealed letter he carries.
// THROUGH-LINE: a sealed letter (the message). It reaches the house before the scale lights (the hook), stands before the scale in
// the verse, is the first card of the principle, falls into a gap and never arrives, reaches three houses clear / smudged / torn,
// is smudged by anger and the media, torn by incomplete translation, lines up four times unequal, stands before the scale again in
// the turn, and at the callback travels to the hook's house while the scale stays dim.
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK      0 Before God holds anyone to   frame 0: a dark house, a dim scale beside it, a sealed letter already gliding along a
//                account, He does one thing   gold dotted path towards the house; BEFORE GOD HOLDS / ANYONE TO ACCOUNT / ONE THING
//                first.                       FIRST types in with the voice; رَسُول fades in under it at 1.0 s; on "first" the letter
//                                             lands, the house lights, then the scale lights (message first, account after)
//              1–2 The Qur'an's word: rasūl.  the hook lifts out; رَسُول rises into the headline zone, large; "rasūl · a messenger",
//                A messenger.                 "a messenger" turns gold; the path the letter travelled glows gold
//  1 VERSE     3–5 God says: 17:15            GOD SAYS; verse card (رَسُولࣰا lights on "messenger"); under it, calm: a dim scale
//                                             (THE ACCOUNT) on "punish", the letter (THE MESSAGE) on "until", an arrow from the
//                                             letter to the scale on "sent", the scale lights on "messenger" (verse window: no music)
//  2 PRINCIPLE 6–7 The Mirror calls this a    THE MIRROR CALLS THIS / A PRINCIPLE OF / DIVINE JUSTICE: a large balanced scale
//                principle of divine justice
//              8–9 responsibility follows     RESPONSIBILITY / FOLLOWS / CLEAR COMMUNICATION: two cards, RESPONSIBILITY (scale) on
//                clear communication.         the right first, then CLEAR MESSAGE (the letter, lit) on the left on "clear", → between
//                                             them (the order: message, then responsibility)
//  3 NEVER   10–11 A person cannot hide a     A PERSON CANNOT HIDE / A TRUTH THAT / NEVER REACHED HIM: a dark house; the letter's path
//                truth that has never         breaks before it; the letter reaches the gap and falls away; a red ✗ on the gap
//                reached him.
//            12–13 And truth does not reach   TRUTH DOES NOT REACH / EVERYONE / IN THE SAME FORM: three different houses (no religious
//                everyone in the same form.   symbol); a letter lands above each: clear and lit, smudged, torn
//  4 WAYS 1  14–15 Some meet Islam through    two cards: A GOOD MUSLIM (the letter lit, a heart) lights on "honesty and mercy";
//                the honesty and mercy of a   SOME MEET ISLAM THROUGH / HONESTY AND MERCY
//                good Muslim.
//            16–17 Others, through anger,     ANGER · MEDIA (a megaphone and the letter): dark blots spread on its letter one by one on
//                injustice, or frightening    "anger", "injustice", "frightening" until it is grey; OTHERS, THROUGH / ANGER · INJUSTICE /
//                images in the media.         FRIGHTENING IMAGES
//  5 WAYS 2  18–19 Some read the Qur'an in a  THEIR LANGUAGE (books, the letter lit); SOME READ THE QUR'AN / IN A LANGUAGE / THEY
//                language they understand.    UNDERSTAND
//               20 Others, only through       INCOMPLETE (the letter): its right third tears away on "incomplete"; OTHERS, ONLY
//                incomplete translations.     THROUGH / INCOMPLETE / TRANSLATIONS
//  6 SAME       21 Have they all received the four letters in a row (clear, smudged, clear, torn) with = between them; on "same" each
//                same message?                = is slashed red (≠); HAVE THEY ALL RECEIVED / THE SAME MESSAGE?
//  7 TURN       22 If God, who fully knows    GOD FULLY KNOWS / EVERY HEART: five hearts light one after another across the stage
//                every heart,
//               23 establishes the truth      ESTABLISHES THE TRUTH / BEFORE THE ACCOUNT: the verse's picture again: the letter, an
//                before holding people to     arrow, then the scale
//                account,
//            24–25 how can we, who see only   WE SEE ONLY THE SURFACE: a magnifier sweeps the outside wall of a closed house; RUSH TO
//                the surface, rush to judge   JUDGE? (slate): a gavel swings on "judge", a red ban ring closes over it, the line is
//                them?                        struck
//  8 CALLBACK   26 Ignorance is not the same  IGNORANCE / is not the same as rejection: frame 0 returns (dark house, dim scale, the
//                as rejection.                letter setting out along its path)
//            27–28 Before you judge anyone,   BEFORE YOU JUDGE ANYONE / WHAT REACHED / THEM?: the letter lands on "reached", the house
//                ask: what reached them?      lights, the scale stays dim (the sendable line, held ~3 s)
//    END     29–30                            end card (brand, book, follow line)
// SILENT TEST: the letter arriving before the scale lights = the message comes before the account; the verse over letter → scale;
// two cards with → = responsibility follows clear communication; the letter falling into a gap = never reached him; three houses
// with a clear, a smudged and a torn letter = not in the same form; blots spreading on the media card; a torn letter for incomplete
// translations; four unequal letters with ≠ = not the same message; hearts, then letter → scale = God knows every heart and still
// sends the message first; a magnifier on a wall and a banned gavel = we see only the surface, do not rush to judge; the hook
// picture again with the scale left dim = ask what reached them before judging. Each picture belongs to its own line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 24, WORD = 'رَسُول';
const BOUNDS = [ST[3], ST[6], ST[10], ST[14], ST[18], ST[21], ST[22], ST[26]];
const KEYS: Record<number, string> = {1: 'rasūl.', 2: 'messenger.', 3: 'says:', 4: 'punish', 5: 'messenger.”', 6: 'Mirror', 7: 'justice:',
  8: 'responsibility', 9: 'clear', 10: 'hide', 11: 'never', 12: 'everyone', 13: 'same', 14: 'Islam', 15: 'mercy', 16: 'anger,', 17: 'media.',
  18: 'Qur’an', 19: 'understand.', 20: 'incomplete', 21: 'same', 22: 'heart,', 23: 'truth', 24: 'surface,', 25: 'judge', 26: 'rejection.',
  27: 'judge', 28: 'reached'};

// ---------- the hook scene (frame 0, and again at the callback) ----------
const P0 = [110, 860], PC = [300, 760], P1 = [560, 900];
const qpt = (u: number) => [(1 - u) ** 2 * P0[0] + 2 * (1 - u) * u * PC[0] + u * u * P1[0], (1 - u) ** 2 * P0[1] + 2 * (1 - u) * u * PC[1] + u * u * P1[1]];
const PATH = Array.from({length: 41}, (_, i) => qpt(i / 40).map((v) => v.toFixed(1)).join(',')).join(' ');
const HookScene: React.FC<{t: number; u: number; lit: number; scaleO: number; glow: number; id: string}> = ({t, u, lit, scaleO, glow, id}) => {
  const [lx, ly] = qpt(u), drawn = Array.from({length: 41}, (_, i) => qpt((u * i) / 40).map((v) => v.toFixed(1)).join(',')).join(' ');
  const bob = u >= 1 ? 3 * Math.sin(t * 2.4) : 0;
  reg(`house-${id}`, `house-${id}`, 'stage', 560 - 105, 985, 560 + 105, 1232);
  reg(`scale-${id}`, `scale-${id}`, 'stage', 780, 960, 1000, 1200, scaleO);
  reg(`letter-${id}`, `letter-${id}`, 'stage', lx - 72, ly + bob - 50, lx + 72, ly + bob + 50);
  return <>
    <Svg>
      <polyline points={PATH} fill="none" stroke={CREAM} strokeWidth={5} strokeDasharray="4 16" strokeLinecap="round" opacity={0.28} />
      <polyline points={drawn} fill="none" stroke={GOLDL} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" opacity={0.75 + 0.25 * glow}
        style={{filter: glow > 0 ? `drop-shadow(0 0 ${12 * glow}px rgba(241,208,138,.9))` : undefined}} />
    </Svg>
    <House x={560} y={1112} s={290} tone="sand" lit={lit} glow={0.5 * lit} />
    <Scale x={890} y={1080} s={260} o={scaleO} />
    <Letter x={lx} y={ly + bob} s={150} rot={lerp(-14, 0, clamp(u))} lit={0.3 + 0.7 * Math.max(lit, glow)} />
  </>;
};

// ---------- 0 hook ----------
const SlotHook: React.FC<{t: number}> = ({t}) => {
  const tLand = wt(0, 'first') + 0.1;
  const u = lerp(0.12, 1, inOut(t / tLand)), lit = clamp((t - tLand) / 0.35), scaleO = lerp(0.3, 1, clamp((t - tLand - 0.45) / 0.4));
  const rise = inOut((t - ST[1] + 0.05) / 0.55), aOut = gone(t, ST[3] - 0.08);
  const tr = outQuint((t - wt(1, 'rasūl') + 0.1) / 0.4), msg = clamp((t - ST[2] + 0.1) / 0.2);
  reg('translit', 'translit', 'head', 220, 632, 860, 700, tr * (1 - aOut));
  return <AbsoluteFill>
    <Head t={t} id="h0" lines={[{text: 'BEFORE GOD HOLDS', at: 0.1}, {text: 'ANYONE TO ACCOUNT', at: wt(0, 'anyone') - 0.12}, {text: 'ONE THING FIRST', big: true, at: wt(0, 'one') - 0.12}]}
      tin={0.1} tout={ST[1] - 0.12} />
    <div style={{opacity: 1 - aOut, transform: `translateY(${-30 * aOut}px)`}}>
      <ArabicWord word={WORD} y={lerp(690, 410, rise)} size={lerp(64, 140, rise)} o={k(t, 1.0, 0.35) * (1 - aOut)} zoom={k(t, wt(1, 'rasūl'), 0.8)} />
      {tr > 0 && <div style={{position: 'absolute', left: 0, top: 632, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
        <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>rasūl · <span style={msg > 0.5 ? {color: GOLDL} : {}}>a messenger</span></span>
      </div>}
    </div>
    <HookScene t={t} u={u} lit={lit} scaleO={scaleO} glow={win(t, ST[2] - 0.05, ST[3] + 0.5, 0.3, 0.4)} id="hook" />
  </AbsoluteFill>;
};

// ---------- 1 the verse ----------
const ex = EX as any;
const SlotVerse: React.FC<{t: number}> = ({t}) => {
  const sc = pop(t, wt(4, 'punish') - 0.1), lt = pop(t, wt(5, 'until') - 0.1), ar = clamp((t - wt(5, 'sent') + 0.1) / 0.6), on = clamp((t - wt(5, 'messenger')) / 0.4);
  if (sc > 0) reg('v-scale', 'v-scale', 'stage', 690, 900, 910, 1130, sc);
  if (lt > 0) reg('v-letter', 'v-letter', 'stage', 190, 950, 370, 1090, lt);
  return <AbsoluteFill>
    <Head t={t} id="v" lines={[{text: 'GOD SAYS', big: true}]} tin={ST[3] - 0.02} tout={ST[4] - 0.3} />
    <VerseCard t={t} t0={ST[4] - 0.1} t1={1e9} refTxt={'SURAH AL-ISRA  ·  17:15'} ar={ex['17:15']} hlT={[[5, wt(5, 'messenger') - 0.05]]}
      en={['“We would never punish', 'until We had sent a messenger.”']} />
    <Scale x={800} y={1015} s={230 * Math.min(1.04, sc)} o={(0.4 + 0.6 * on) * clamp(sc * 2)} />
    <Letter x={280} y={1020} s={170 * Math.min(1.04, lt)} o={clamp(lt * 2)} lit={0.4 + 0.6 * on} />
    <Arrow x0={380} y0={1000} cx={540} cy={930} x1={672} y1={990} p={ar} w={10} />
    <Tag x={280} y={1150} o={lt} text="THE MESSAGE" />
    <Tag x={800} y={1150} o={sc} text="THE ACCOUNT" c={on > 0.5 ? GOLDL : CREAM} />
  </AbsoluteFill>;
};

// ---------- 2 the principle ----------
const SlotPrinciple: React.FC<{t: number}> = ({t}) => {
  const big = pop(t, wt(7, 'principle') - 0.2), bOut = gone(t, ST[8] - 0.1);
  if (big > 0 && bOut < 0.5) reg('p-scale', 'p-scale', 'stage', 380, 850, 700, 1180, big);
  return <AbsoluteFill>
    <Head t={t} id="p0" lines={[{text: 'THE MIRROR CALLS THIS'}, {text: 'A PRINCIPLE OF', at: ST[7] - 0.05}, {text: 'DIVINE JUSTICE', big: true, at: wt(7, 'divine') - 0.12}]}
      tin={ST[6] - 0.02} tout={ST[8] - 0.14} />
    <Head t={t} id="p1" lines={[{text: 'RESPONSIBILITY'}, {text: 'FOLLOWS', at: wt(8, 'follows') - 0.1}, {text: 'CLEAR COMMUNICATION', big: true, at: wt(9, 'clear') - 0.12}]}
      tin={ST[8] - 0.02} />
    {big > 0 && bOut < 1 && <div style={{opacity: 1 - bOut, transform: `translateY(${-50 * bOut}px)`}}>
      <Scale x={CX} y={1015} s={330 * Math.min(1.04, big)} tilt={4 * Math.sin((t - ST[7]) * 1.6) * (1 - clamp((t - wt(7, 'justice')) / 0.8))} />
    </div>}
    <TwoCards t={t} y={790} h={440}
      a={{label: 'CLEAR MESSAGE', tin: wt(9, 'clear') - 0.15, lit: [wt(9, 'communication') - 0.1, 1e9], prop: (s, lit) => <Letter x={0} y={0} s={s} lit={0.3 + 0.7 * lit} />}}
      b={{label: 'RESPONSIBILITY', tin: ST[8] - 0.05, lit: [wt(9, 'communication') + 0.2, 1e9], prop: (s) => <Scale x={0} y={0} s={s} />}}
      or={wt(9, 'clear') + 0.15} orText="→" />
  </AbsoluteFill>;
};

// ---------- 3 never reached / not in the same form ----------
const H3 = [200, 540, 880];
const SlotNever: React.FC<{t: number}> = ({t}) => {
  const aOut = gone(t, ST[12] - 0.1), tGap = wt(11, 'never');
  const go = inOut((t - ST[10] + 0.1) / (tGap - ST[10] + 0.1)), fall = clamp((t - tGap - 0.05) / 0.7);
  const lx = lerp(110, 420, go), ly = lerp(930, 960, go) + 140 * fall * fall, x = outQuint((t - wt(11, 'reached') - 0.05) / 0.35);
  const housesO = H3.map((_, i) => pop(t, ST[12] + 0.05 + 0.1 * i));
  const tLand = [wt(12, 'everyone') - 0.2, wt(13, 'same') - 0.15, wt(13, 'form') - 0.15];
  return <AbsoluteFill>
    <Head t={t} id="n0" lines={[{text: 'A PERSON CANNOT HIDE'}, {text: 'A TRUTH THAT', at: wt(10, 'truth') - 0.1}, {text: 'NEVER REACHED HIM', big: true, at: tGap - 0.12}]}
      tin={ST[10] - 0.02} tout={ST[12] - 0.14} />
    <Head t={t} id="n1" lines={[{text: 'TRUTH DOES NOT REACH'}, {text: 'EVERYONE', at: wt(12, 'everyone') - 0.1}, {text: 'IN THE SAME FORM', big: true, at: wt(13, 'same') - 0.15}]}
      tin={ST[12] - 0.02} />
    {aOut < 1 && <div style={{opacity: 1 - aOut, transform: `translateY(${-40 * aOut}px)`}}>
      <Svg>
        <path d="M 110 930 Q 250 900 380 955" fill="none" stroke={GOLDL} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" opacity={0.8} />
        <path d="M 480 965 Q 600 985 690 1040" fill="none" stroke={CREAM} strokeWidth={5} strokeDasharray="4 16" strokeLinecap="round" opacity={0.3} />
      </Svg>
      <House x={820} y={1110} s={240} tone="slate" />
      {(() => {reg('n-house', 'n-house', 'stage', 730, 990, 910, 1215, 1 - aOut); reg('n-letter', 'n-letter', 'stage', lx - 64, ly - 44, lx + 64, ly + 44, (1 - fall) * (1 - aOut)); return null;})()}
      <Letter x={lx} y={ly} s={130} rot={30 * fall} o={1 - fall} lit={0.5} />
      <Mark kind="x" x={430} y={960} size={90} p={x} sw={12} />
    </div>}
    {H3.map((hx, i) => {const o = housesO[i]; if (o <= 0) return null; reg(`h3-${i}`, `h3-${i}`, 'stage', hx - 90, 1040, hx + 90, 1216, o);
      return <House key={i} x={hx} y={1130} s={200 * Math.min(1.04, o)} roof={(['gable', 'flat', 'vault'] as const)[i]} tone={(['gold', 'slate', 'sand'] as const)[i]} lit={i === 0 ? clamp((t - tLand[0] - 0.3) / 0.3) : 0} />;})}
    {H3.map((hx, i) => {const d = inOut((t - tLand[i]) / 0.5); if (d <= 0) return null; reg(`l3-${i}`, `l3-${i}`, 'stage', hx - 62, 920, hx + 62, 1010, d);
      return <Letter key={`l${i}`} x={hx} y={lerp(800, 965, d)} s={124} o={clamp(d * 3)} lit={i === 0 ? 0.8 : 0} smudge={i === 1 ? clamp((t - tLand[i] - 0.3) / 0.5) : 0}
        tear={i === 2 ? clamp((t - tLand[i] - 0.3) / 0.5) : 0} />;})}
  </AbsoluteFill>;
};

// ---------- 4 ways 1: a good Muslim / anger and the media ----------
const SlotWays1: React.FC<{t: number}> = ({t}) => {
  const blots = clamp((t - wt(16, 'anger')) / 0.3) * 0.34 + clamp((t - wt(16, 'injustice')) / 0.3) * 0.33 + clamp((t - wt(17, 'frightening')) / 0.3) * 0.33;
  return <AbsoluteFill>
    <Head t={t} id="w0" lines={[{text: 'SOME MEET ISLAM THROUGH'}, {text: 'HONESTY AND MERCY', big: true, at: wt(15, 'honesty') - 0.12}]} tin={ST[14] - 0.02} tout={ST[16] - 0.14} />
    <Head t={t} id="w1" lines={[{text: 'OTHERS, THROUGH'}, {text: 'ANGER · INJUSTICE', big: true, at: wt(16, 'anger') - 0.12}, {text: 'FRIGHTENING IMAGES', at: wt(17, 'frightening') - 0.1}]}
      tin={ST[16] - 0.02} />
    <TwoCards t={t} y={790} h={440}
      a={{label: 'A GOOD MUSLIM', tin: ST[14] + 0.25, lit: [wt(15, 'honesty') - 0.1, ST[16] + 0.1], prop: (s, lit) => <>
        <Letter x={-10} y={10} s={s * 0.85} lit={0.3 + 0.7 * lit} />{lit > 0 && <Heart x={70} y={-62} s={70 * Math.min(1, lit * 1.5)} glow={0.7} />}</>}}
      b={{label: 'ANGER · MEDIA', tin: ST[16] + 0.05, lit: undefined, prop: (s) => <>
        <Letter x={14} y={14} s={s * 0.85} smudge={blots} /><Megaphone x={-86} y={-66} s={92} loud={0.6} /></>}} />
  </AbsoluteFill>;
};

// ---------- 5 ways 2: their language / incomplete translations ----------
const SlotWays2: React.FC<{t: number}> = ({t}) => {
  const tear = clamp((t - wt(20, 'incomplete') - 0.05) / 0.6);
  return <AbsoluteFill>
    <Head t={t} id="x0" lines={[{text: 'SOME READ THE QUR’AN'}, {text: 'IN A LANGUAGE', at: ST[19] - 0.05}, {text: 'THEY UNDERSTAND', big: true, at: wt(19, 'they') - 0.12}]}
      tin={ST[18] - 0.02} tout={ST[20] - 0.14} />
    <Head t={t} id="x1" lines={[{text: 'OTHERS, ONLY THROUGH'}, {text: 'INCOMPLETE', big: true, at: wt(20, 'incomplete') - 0.12}, {text: 'TRANSLATIONS', at: wt(20, 'translations') - 0.1}]}
      tin={ST[20] - 0.02} />
    <TwoCards t={t} y={790} h={440}
      a={{label: 'THEIR LANGUAGE', tin: ST[18] + 0.2, lit: [wt(19, 'understand') - 0.1, ST[20] + 0.1], prop: (s, lit) => <>
        <Books x={0} y={50} s={s * 0.8} /><Letter x={0} y={-62} s={s * 0.6} lit={0.3 + 0.7 * lit} /></>}}
      b={{label: 'INCOMPLETE', tin: ST[20] + 0.05, prop: (s) => <Letter x={0} y={0} s={s * 0.9} tear={tear} />}} />
  </AbsoluteFill>;
};

// ---------- 6 the same message? ----------
const LX = [150, 403, 657, 910];
const SlotSame: React.FC<{t: number}> = ({t}) => {
  const neq = outQuint((t - wt(21, 'same') - 0.05) / 0.35);
  return <AbsoluteFill>
    <Head t={t} id="s0" lines={[{text: 'HAVE THEY ALL RECEIVED'}, {text: 'THE SAME MESSAGE?', big: true, at: wt(21, 'same') - 0.15}]} tin={ST[21] - 0.02} />
    {LX.map((x, i) => {const o = pop(t, ST[21] - 0.15 + 0.14 * i); if (o <= 0) return null; reg(`s-l${i}`, `s-l${i}`, 'stage', x - 64, 950, x + 64, 1050, o);
      return <Letter key={i} x={x} y={1000} s={130 * Math.min(1.04, o)} lit={i % 2 === 0 ? 0.7 : 0} smudge={i === 1 ? 1 : 0} tear={i === 3 ? 1 : 0} />;})}
    <Svg>
      {[0, 1, 2].map((i) => {const x = (LX[i] + LX[i + 1]) / 2, o = clamp((t - ST[21] - 0.2 - 0.14 * i) / 0.25);
        return <g key={i} opacity={o}>
          <path d={`M ${x - 22} 990 L ${x + 22} 990 M ${x - 22} 1010 L ${x + 22} 1010`} stroke={neq > 0.5 ? RED : GOLDL} strokeWidth={7} strokeLinecap="round" />
          {neq > 0 && <path d={`M ${x + 14} 970 L ${x - 14} 1030`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - neq} stroke={RED} strokeWidth={7} strokeLinecap="round" />}
        </g>;})}
    </Svg>
  </AbsoluteFill>;
};

// ---------- 7 the turn ----------
const HX5 = [140, 340, 540, 740, 940];
const SlotTurn: React.FC<{t: number}> = ({t}) => {
  const hOut = gone(t, ST[23] - 0.08), dOut = gone(t, ST[24] - 0.1);
  const lt = pop(t, wt(23, 'establishes') - 0.1), ar = clamp((t - wt(23, 'before') + 0.1) / 0.6), sc = pop(t, wt(23, 'account') - 0.25);
  const hs = pop(t, ST[24] + 0.05), mg = pop(t, wt(24, 'see') - 0.1), sweep = inOut((t - wt(24, 'see')) / 1.8);
  const gv = pop(t, wt(25, 'rush') - 0.15), strike = clamp((t - wt(25, 'judge') + 0.1) / 0.4), ban = outQuint((t - wt(25, 'judge') - 0.15) / 0.4);
  return <AbsoluteFill>
    <Head t={t} id="t0" lines={[{text: 'GOD FULLY KNOWS'}, {text: 'EVERY HEART', big: true, at: wt(22, 'every') - 0.12}]} tin={ST[22] - 0.02} tout={ST[23] - 0.14} />
    <Head t={t} id="t1" lines={[{text: 'ESTABLISHES THE TRUTH'}, {text: 'BEFORE THE ACCOUNT', big: true, at: wt(23, 'before') - 0.12}]} tin={ST[23] - 0.02} tout={ST[24] - 0.14} />
    <Head t={t} id="t2" lines={[{text: 'WE SEE ONLY THE SURFACE'}, {text: 'RUSH TO JUDGE?', big: true, c: 'slate', at: ST[25] - 0.05, strike: wt(25, 'them') + 0.1}]} tin={ST[24] - 0.02} />
    {hOut < 1 && HX5.map((x, i) => {const o = pop(t, wt(22, 'fully') - 0.1 + 0.18 * i) * (1 - hOut); if (o <= 0) return null;
      reg(`t-h${i}`, `t-h${i}`, 'stage', x - 60, 940, x + 60, 1060, o);
      return <Heart key={i} x={x} y={lerp(1000, 960, hOut)} s={110 * Math.min(1.04, o)} glow={0.3 + 0.5 * clamp((t - wt(22, 'heart') + 0.1 * (2 - Math.abs(i - 2))) / 0.3)} />;})}
    {dOut < 1 && <div style={{opacity: 1 - dOut, transform: `translateY(${-40 * dOut}px)`}}>
      {lt > 0 && (() => {reg('t-letter', 't-letter', 'stage', 190, 950, 370, 1090, lt * (1 - dOut)); return null;})()}
      {sc > 0 && (() => {reg('t-scale', 't-scale', 'stage', 690, 900, 910, 1130, sc * (1 - dOut)); return null;})()}
      <Letter x={280} y={1020} s={170 * Math.min(1.04, lt)} o={clamp(lt * 2)} lit={1} />
      <Arrow x0={380} y0={1000} cx={540} cy={930} x1={672} y1={990} p={ar} w={10} />
      <Scale x={800} y={1015} s={230 * Math.min(1.04, sc)} o={clamp(sc * 2)} />
    </div>}
    {hs > 0 && (() => {reg('t-surface', 't-surface', 'stage', 160, 960, 560, 1230, hs); return null;})()}
    <House x={330} y={1110} s={250 * Math.min(1.04, hs)} o={clamp(hs * 2)} tone="slate" />
    <Magnifier x={lerp(250, 440, sweep)} y={1050 - 20 * Math.sin(sweep * Math.PI)} s={170 * Math.min(1.04, mg)} o={clamp(mg * 2)} rot={-10} />
    {gv > 0 && (() => {reg('t-gavel', 't-gavel', 'stage', 700, 940, 980, 1200, gv); return null;})()}
    <Gavel x={840} y={1070} s={220 * Math.min(1.04, gv)} o={clamp(gv * 2)} strike={strike} />
    <Mark kind="ban" x={840} y={1070} size={260} p={ban} sw={14} />
  </AbsoluteFill>;
};

// ---------- 8 callback ----------
const SlotCallback: React.FC<{t: number}> = ({t}) => {
  const t0 = ST[26], tLand = wt(28, 'reached') + 0.1;
  const u = lerp(0.0, 1, inOut((t - t0 - 0.2) / (tLand - t0 - 0.2))), lit = clamp((t - tLand) / 0.35);
  return <AbsoluteFill>
    <Head t={t} id="c0" lines={[{text: 'IGNORANCE', big: true}, {text: 'is not the same as rejection', italic: true, at: wt(26, 'is') - 0.05}]} tin={ST[26] - 0.02} tout={ST[27] - 0.14} />
    <Head t={t} id="c1" lines={[{text: 'BEFORE YOU JUDGE ANYONE'}, {text: 'WHAT REACHED', big: true, at: wt(28, 'what') - 0.12}, {text: 'THEM?', big: true, at: wt(28, 'them') - 0.1}]}
      tin={ST[27] - 0.02} />
    <HookScene t={t} u={u} lit={lit} scaleO={0.3} glow={lit} id="cb" />
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotVerse, SlotPrinciple, SlotNever, SlotWays1, SlotWays2, SlotSame, SlotTurn, SlotCallback];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  if (!noEnd) qaBegin();
  const dim = win(t, ST[22] - 0.4, ST[26] - 0.2, 0.6, 0.5);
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

export const Ep24: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
