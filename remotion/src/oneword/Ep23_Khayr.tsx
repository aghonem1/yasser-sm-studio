import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import TL from '../episodes/timeline_ep23.json';
import EX from '../excerpts.json';
import {Mark} from '../lib/icons';
import {
  loadFonts, useTL, FPS, W, CX, GOLDL, CREAM, SLATE, clamp, lerp, inOut, outQuint, outCubic, k, win, pop, gone,
  Background, Chrome, Captions, EndCard, Strip, stripMoving, Head, ArabicWord, VerseCard, Card,
  Heart, House, Shield, Gift, Bubble, Books, Wall, Weight, Arrow, Cloud, Rain, Field, Sprout, Bandage, Plus,
  reg, qaBegin, QAReport, F,
} from './kit';

// =====================================================================================
// One Word · 23 · al-khayr (الخَيْر) — The Mirror Ch.6 p.58 ("Goodness Knows No Religious Boundary": a teacher, a doctor, a
// neighbour; "A righteous person does not first ask a person in need about his religion before helping him. He sees service to
// a human being as an act of obedience to the Creator of that human being."; 22:77 "And do good, so that you may succeed."; "The
// command is wide enough to include every pure benefit: every hand that builds, every word that heals, every action that protects
// a right and every effort that reduces suffering."; "A righteous person is like rain. He carries benefit wherever he is able to
// reach."); the turn from p.62 ("Be an Addition to Life": "What did I add to the lives of those around me?").
// Built on the One Word kit, copied from Ep13_Mudhakkir.tsx (RUNBOOK §5 style lock). GROWTH SPRINT (research/learnings.md):
// frame 0 = the picture only (a rain cloud already raining on dry, cracked ground), no text, no header/series line/bar (Chrome
// renders only on the end card); the hook types in with the voice from 0.1 s; الخَيْر arrives at 1.0 s; the hook opens on the
// subject (the book's own comparison); the last spoken line is the sendable one ("Be like rain. Carry good wherever you can reach.").
// THROUGH-LINE: a rain cloud. It waters the dry ground (the hook), reaches the teacher, the doctor and the neighbour, rains calmly
// under the verse, widens to cover the whole command, rains on three different houses alike, and at the callback waters the
// ground of frame 0 again.
// STORYBOARD (slot → line → picture → what it says). Each slot is one page; pages glide sideways at the slot boundaries.
//  0 HOOK      0 The Mirror compares a        frame 0: a slate rain cloud over cracked dry ground, rain already falling, the ground
//                righteous person to rain.    darkening where it lands; THE MIRROR COMPARES / A RIGHTEOUS PERSON / TO RAIN types in
//                                             with the voice; الخَيْر fades in under it at 1.0 s
//              1–2 The Qur'an's word: al-     the hook lifts out; الخَيْر rises into the headline zone, large; "al-khayr · good",
//                khayr. Good.                 "good" turns gold on "Good"; the first sprout pushes up where the rain fell
//              3–4 He carries benefit wherever HE CARRIES BENEFIT / WHEREVER HE IS / ABLE TO REACH: the cloud's rim turns gold and it
//                he is able to reach.         glides across the field; the ground darkens and a sprout rises under each place it
//                                             passes, the last one on "reach"
//  1 PEOPLE    5–7 A teacher / a doctor / a   three cards TEACHER (books) · DOCTOR (bandage) · NEIGHBOUR (a lit house with a heart),
//                neighbour, through knowledge, each popping and lighting as named, a small cloud raining into it; the headline swaps
//                care, kindness.              THROUGH KNOWLEDGE → THROUGH CARE → THROUGH KINDNESS
//  2 VERSE     8–10 God says: 22:77           GOD SAYS; verse card (ٱلۡخَيۡرَ lights on "good"); under it, calm: the watered field
//                                             with its sprouts growing taller, soft rain (verse window: no music)
//  3 SET      11–13 this command is wide       THIS COMMAND IS / WIDE ENOUGH: the cloud stretches wide on "wide" until its rain covers
//                enough to include every pure the whole field; TO INCLUDE / EVERY PURE BENEFIT: the cloud lifts away
//                benefit:
//            14–17 hand / word / action /     a four-row list built as said, each row ticked on its last word: A HAND THAT BUILDS (a
//                effort                       wall rises brick by brick) · A WORD THAT HEALS (a speech bubble, a heart pops) · AN ACTION
//                                             THAT PROTECTS A RIGHT (a shield lights) · AN EFFORT THAT REDUCES SUFFERING (a red weight
//                                             shrinks)
//  4 TURN     18–19 before he helps a person   BEFORE HE HELPS / A PERSON IN NEED: three different houses (gold gable, slate flat, sand
//                in need, he does not first   vault; no religious symbol), a cloud arrives over them; HE DOES NOT FIRST ASK / HIS
//                ask about his religion.      RELIGION?, struck on "religion"; the cloud widens and rains on all three alike, all three
//                                             light up together
//            20–21 serving a human being as   SERVING A HUMAN BEING: a gift appears at each door; OBEDIENCE / to that human being's
//                obedience to that human      Creator: three gold arrows rise from the houses upward (no depiction: the arrows leave the
//                being's Creator.             frame towards the words)
//  5 TODAY    22–23 At the end of today, ask   the light dims; AT THE END OF TODAY / ASK YOURSELF: a sun sinks behind the field;
//                yourself: what did I add to  WHAT DID I ADD / TO THOSE AROUND ME?: your gold house with four houses around it; a gold
//                the lives of those around me? plus pops over each neighbouring house as "lives of those around me" is said
//  6 CALLBACK 24–25 Be like rain. Carry good   frame 0 returns (cloud over dry ground); BE LIKE RAIN / carry good wherever you can
//                wherever you can reach.      reach: the rim turns gold, the cloud glides across, the whole field darkens and sprouts
//                                             rise all along it (the sendable line, held ~3 s)
//    END      26–27                           end card (brand, book, follow line)
// SILENT TEST: rain on dry ground = a righteous person; the cloud crossing and sprouts rising = benefit wherever he reaches;
// teacher / doctor / neighbour each watered; the verse over a growing field; a cloud stretched wide = a wide command; the four
// ticked rows; HIS RELIGION? struck while the rain falls on three different houses alike; arrows rising from served houses =
// obedience; plus signs over the houses around yours = what you added; the hook picture watered again at the end.
// Each picture belongs to its own line.
// =====================================================================================

loadFonts();
const {LINES, ST, wt, VEND, TOTAL} = useTL(TL);
export {TOTAL};
const N = 23, WORD = 'الخَيْر';
const BOUNDS = [ST[5], ST[8], ST[11], ST[18], ST[22], ST[24]];
const KEYS: Record<number, string> = {1: 'al-khayr.', 2: 'Good.', 3: 'benefit', 4: 'reach.', 5: 'knowledge.', 6: 'care.', 7: 'kindness.', 8: 'says:',
  9: 'good,', 10: 'succeed.”', 11: 'command', 12: 'wide', 13: 'benefit:', 14: 'builds,', 15: 'heals,', 16: 'right,', 17: 'suffering.', 18: 'need,',
  19: 'religion.', 20: 'serving', 21: 'obedience', 22: 'today,', 23: 'add', 24: 'rain.', 25: 'good'};

// ---------- the rain scene shared by the hook and the callback ----------
const FX0 = 90, FX1 = 990, FY = 1150, SPR = [190, 340, 490, 640, 790, 930];
const RainScene: React.FC<{t: number; cx: number; lit: number; rain: number; id: string; grow?: number}> = ({t, cx, lit, rain, id, grow = 1}) => {
  const wetX = cx + 90;
  reg(`cloud-${id}`, `cloud-${id}`, 'stage', cx - 165, 792, cx + 165, 965);
  return <>
    <Field x0={FX0} x1={FX1} y={FY} wetX={wetX} id={id} />
    {SPR.map((sx, i) => <Sprout key={i} x={sx} y={FY + 4} s={150} p={grow * clamp((wetX - sx - 10) / 160)} />)}
    <Rain x0={cx - 110} x1={cx + 120} y0={950} y1={FY + 6} t={t} a={rain} />
    <Cloud x={cx} y={900} s={290} lit={lit} />
  </>;
};

// ---------- 0 hook ----------
const SlotHook: React.FC<{t: number}> = ({t}) => {
  const tGlide = ST[3] + 0.2, tReach = wt(4, 'reach') + 0.25;
  const cx = t < tGlide ? lerp(250, 360, clamp(t / tGlide)) : lerp(360, 820, inOut((t - tGlide) / (tReach - tGlide)));
  const lit = clamp((t - wt(3, 'benefit') + 0.1) / 0.4);
  const rise = inOut((t - ST[1] + 0.05) / 0.55), aOut = gone(t, ST[3] - 0.08);
  const tr = outQuint((t - wt(1, 'al-khayr') + 0.1) / 0.4), good = clamp((t - ST[2] + 0.1) / 0.2);
  reg('translit', 'translit', 'head', 240, 632, 840, 700, tr * (1 - aOut));
  return <AbsoluteFill>
    <Head t={t} id="h0" lines={[{text: 'THE MIRROR COMPARES', at: 0.1}, {text: 'A RIGHTEOUS PERSON', at: wt(0, 'a') - 0.12}, {text: 'TO RAIN', big: true, at: wt(0, 'to') - 0.12}]}
      tin={0.1} tout={ST[1] - 0.12} />
    <div style={{opacity: 1 - aOut, transform: `translateY(${-30 * aOut}px)`}}>
      <ArabicWord word={WORD} y={lerp(690, 410, rise)} size={lerp(64, 140, rise)} o={k(t, 1.0, 0.35) * (1 - aOut)} zoom={k(t, wt(1, 'al-khayr'), 0.8)} />
      {tr > 0 && <div style={{position: 'absolute', left: 0, top: 632, width: W, textAlign: 'center', opacity: tr, transform: `translateY(${(1 - tr) * 16}px)`}}>
        <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>al-khayr · <span style={good > 0.5 ? {color: GOLDL} : {}}>good</span></span>
      </div>}
    </div>
    <Head t={t} id="h1" lines={[{text: 'HE CARRIES BENEFIT', at: ST[3] + 0.02}, {text: 'WHEREVER HE IS', at: ST[4] - 0.05}, {text: 'ABLE TO REACH', big: true, at: wt(4, 'able') - 0.12}]}
      tin={ST[3] + 0.02} />
    <RainScene t={t} cx={cx} lit={lit} rain={1} id="hook" />
  </AbsoluteFill>;
};

// ---------- 1 people ----------
const PEOPLE = [
  {label: 'TEACHER', line: 5, word: 'teacher', x: 60, prop: (lit: number) => <Books x={150} y={150} s={190} />},
  {label: 'DOCTOR', line: 6, word: 'doctor', x: 390, prop: (lit: number) => <Bandage x={150} y={150} s={190} />},
  {label: 'NEIGHBOUR', line: 7, word: 'neighbour', x: 720, prop: (lit: number) => <>
    <House x={150} y={150} s={190} tone="sand" lit={lit} />{lit > 0 && <Heart x={150} y={64} s={70 * Math.min(1, lit)} glow={0.6} />}</>},
];
const SlotPeople: React.FC<{t: number}> = ({t}) => {
  const heads = [['THROUGH', 'KNOWLEDGE', 5], ['THROUGH', 'CARE', 6], ['THROUGH', 'KINDNESS', 7]] as const;
  const idx = t < ST[6] ? 0 : t < ST[7] ? 1 : 2;
  const cxs = [210, 540, 870], cx = idx === 0 ? lerp(120, 210, clamp((t - ST[5] + 0.3) / 0.5))
    : lerp(cxs[idx - 1], cxs[idx], inOut((t - ST[PEOPLE[idx].line] + 0.35) / 0.5));
  return <AbsoluteFill>
    {heads.map(([a, b, li], i) => <Head key={i} t={t} id={`p${i}`} lines={[{text: a}, {text: b, big: true, at: wt(li, b.toLowerCase()) - 0.15}]}
      tin={ST[li] - 0.02} tout={li < 7 ? ST[li + 1] - 0.14 : 1e9} />)}
    {PEOPLE.map((p, i) => {
      const o = pop(t, wt(p.line, p.word) - 0.2), lit = clamp((t - wt(p.line, p.word) + 0.05) / 0.3);
      reg(`pc${i}`, `pc${i}`, 'stage', p.x, 850, p.x + 300, 1210, o);
      return <Card key={i} x={p.x} y={850} w={300} h={360} o={o} lit={lit}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0}}>{p.prop(lit)}</div>
        <div style={{position: 'absolute', top: 284, width: 300, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 34, letterSpacing: '0.06em', color: lit > 0.5 ? GOLDL : CREAM}}>{p.label}</div>
      </Card>;
    })}
    <Rain x0={cx - 60} x1={cx + 70} y0={790} y1={860} t={t} a={clamp((t - ST[5] + 0.2) / 0.3)} n={10} />
    {(() => {reg('cloud-p', 'cloud-p', 'stage', cx - 90, 704, cx + 90, 800); return null;})()}
    <Cloud x={cx} y={752} s={160} lit={1} o={clamp((t - ST[5] + 0.4) / 0.3)} />
  </AbsoluteFill>;
};

// ---------- 2 the verse ----------
const ex = EX as any;
const SlotVerse: React.FC<{t: number}> = ({t}) => {
  const tall = inOut((t - wt(10, 'succeed') + 0.4) / 1.4);
  return <AbsoluteFill>
    <Head t={t} id="v" lines={[{text: 'GOD SAYS', big: true}]} tin={ST[8] - 0.02} tout={ST[9] - 0.3} />
    <VerseCard t={t} t0={ST[9] - 0.1} t1={1e9} refTxt={'SURAH AL-HAJJ  ·  22:77'} ar={ex['22:77']} hlT={[[1, wt(9, 'good') - 0.05]]}
      en={['“And do good, so that you may succeed.”']} />
    <Field x0={FX0} x1={FX1} y={FY} wetX={FX1 + 20} id="verse" />
    {SPR.map((sx, i) => <Sprout key={i} x={sx} y={FY + 4} s={lerp(150, 215, tall)} p={1} />)}
    <Rain x0={140} x1={960} y0={880} y1={FY + 6} t={t * 0.6} a={0.5} n={22} />
    {(() => {reg('field-v', 'field-v', 'stage', FX0, 960, FX1, 1222); return null;})()}
  </AbsoluteFill>;
};

// ---------- 3 the set ----------
const ROWS = [
  {line: 14, key: 'builds', label: ['A HAND THAT BUILDS']},
  {line: 15, key: 'heals', label: ['A WORD THAT HEALS']},
  {line: 16, key: 'right', label: ['AN ACTION THAT', 'PROTECTS A RIGHT']},
  {line: 17, key: 'suffering', label: ['AN EFFORT THAT', 'REDUCES SUFFERING']},
];
const SlotSet: React.FC<{t: number}> = ({t}) => {
  const wide = inOut((t - wt(12, 'wide') + 0.1) / 0.7), away = inOut((t - wt(13, 'benefit') + 0.05) / 0.5);
  return <AbsoluteFill>
    <Head t={t} id="s0" lines={[{text: 'THIS COMMAND IS'}, {text: 'WIDE ENOUGH', big: true, at: wt(12, 'wide') - 0.12}]} tin={ST[11] - 0.02} tout={wt(12, 'to') - 0.1} />
    <Head t={t} id="s1" lines={[{text: 'TO INCLUDE', at: wt(12, 'to') + 0.02}, {text: 'EVERY PURE BENEFIT', big: true, at: ST[13] - 0.1}]} tin={wt(12, 'to') + 0.02} />
    {away < 1 && <div style={{opacity: 1 - away, transform: `translateY(${-60 * away}px)`}}>
      <Rain x0={lerp(410, 110, wide)} x1={lerp(670, 980, wide)} y0={1000} y1={1220} t={t} a={1} n={lerp(12, 30, wide)} />
      <Cloud x={CX} y={930} s={270} lit={1} sx={lerp(1, 2.45, wide)} />
      {(() => {reg('cloud-s', 'cloud-s', 'stage', CX - lerp(160, 400, wide), 850, CX + lerp(160, 400, wide), 990, 1 - away); return null;})()}
    </div>}
    {ROWS.map((r, j) => {
      const y = 740 + j * 128, o = pop(t, ST[r.line] - 0.25), tick = outQuint((t - wt(r.line, r.key) - 0.02) / 0.3), lit = clamp((t - wt(r.line, r.key) + 0.05) / 0.3);
      const build = clamp((t - ST[r.line] + 0.1) / (wt(r.line, r.key) + 0.3 - ST[r.line]));
      if (o <= 0) return null;
      reg(`row${j}`, `row${j}`, 'stage', 60, y, 1020, y + 116, o);
      return <React.Fragment key={j}>
        <Card x={60} y={y} w={960} h={116} o={o} lit={lit}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0}}>
            {j === 0 && <Wall x={96} base={100} w={84} h={84} p={build} />}
            {j === 1 && <><Bubble x={90} y={60} s={104} glow={0.2} />{lit > 0 && <Heart x={128} y={30} s={52 * Math.min(1, lit)} glow={0.7} />}</>}
            {j === 2 && <Shield x={94} y={58} s={100} glow={0.2 + 0.8 * lit} />}
            {j === 3 && <Weight x={94} y={60} s={lerp(104, 58, outCubic(lit))} label="" />}
          </div>
          <div style={{position: 'absolute', left: 190, top: 0, width: 640, height: 116, display: 'flex', flexDirection: 'column', justifyContent: 'center',
            fontFamily: F.cinzelB, fontSize: r.label.length > 1 ? 36 : 40, lineHeight: 1.12, letterSpacing: '0.05em', color: lit > 0.5 ? GOLDL : CREAM}}>
            {r.label.map((l, i) => <div key={i}>{l}</div>)}
          </div>
        </Card>
        <Mark kind="check" x={950} y={y + 58} size={58} p={tick} sw={11} />
      </React.Fragment>;
    })}
  </AbsoluteFill>;
};

// ---------- 4 the turn ----------
const HX = [230, 540, 850], HY = 1094;
const SlotTurn: React.FC<{t: number}> = ({t}) => {
  const tRel = wt(19, 'religion'), all = inOut((t - tRel - 0.1) / 0.6), on = clamp((t - tRel - 0.35) / 0.35);
  const arrive = inOut((t - ST[18] + 0.2) / 1.0), lift = inOut((t - ST[20] + 0.1) / 0.6);
  const gifts = HX.map((_, i) => pop(t, wt(20, 'serving') - 0.05 + 0.15 * i)), ups = HX.map((_, i) => clamp((t - wt(21, 'obedience') + 0.15 - 0.12 * i) / 0.7));
  const ccx = lerp(700, CX, arrive);
  return <AbsoluteFill>
    <Head t={t} id="t0" lines={[{text: 'BEFORE HE HELPS'}, {text: 'A PERSON IN NEED', big: true, at: wt(18, 'person') - 0.12}]} tin={ST[18] - 0.02} tout={ST[19] - 0.14} />
    <Head t={t} id="t1" lines={[{text: 'HE DOES NOT FIRST ASK'}, {text: 'HIS RELIGION?', big: true, c: 'slate', at: wt(19, 'about') - 0.1, strike: tRel + 0.4}]} tin={ST[19] - 0.02} tout={ST[20] - 0.14} />
    <Head t={t} id="t2" lines={[{text: 'SERVING A HUMAN BEING'}, {text: 'OBEDIENCE', big: true, at: wt(21, 'obedience') - 0.12},
      {text: 'to that human being’s Creator', italic: true, at: wt(21, 'that') - 0.08}]} tin={ST[20] - 0.02} />
    <Field x0={70} x1={1010} y={1186} wetX={lerp(lerp(440, 640, arrive), 1030, all)} id="turn" />
    {HX.map((x, i) => {reg(`house${i}`, `house${i}`, 'stage', x - 90, HY - 92, x + 90, HY + 86);
      return <House key={i} x={x} y={HY} s={200} roof={(['gable', 'flat', 'vault'] as const)[i]} tone={(['gold', 'slate', 'sand'] as const)[i]} lit={on} glow={0.5 * on} />;})}
    {HX.map((x, i) => gifts[i] > 0 && <Gift key={`g${i}`} x={x + 52} y={HY + 52} s={64 * Math.min(1.04, gifts[i])} lit={0.5} />)}
    {lift < 1 && <div style={{opacity: 1 - lift, transform: `translateY(${-70 * lift}px)`}}>
      <Rain x0={ccx - lerp(110, 420, all)} x1={ccx + lerp(120, 430, all)} y0={880} y1={1000} t={t} a={clamp((t - ST[18] + 0.1) / 0.4)} n={lerp(12, 30, all)} />
      <Cloud x={ccx} y={820} s={250} lit={on} sx={lerp(1, 2.6, all)} />
    </div>}
    {(() => {reg('cloud-t', 'cloud-t', 'stage', ccx - lerp(140, 380, all), 740, ccx + lerp(140, 380, all), 860, 1 - lift); return null;})()}
    {HX.map((x, i) => <Arrow key={`a${i}`} x0={x} y0={HY - 110} cx={x + (i - 1) * 40} cy={880} x1={x + (i - 1) * 90} y1={740} p={ups[i]} w={10} />)}
  </AbsoluteFill>;
};

// ---------- 5 today ----------
const AROUND = [[150, 1130, 'slate', 'flat'], [330, 1150, 'sand', 'vault'], [750, 1150, 'slate', 'gable'], [930, 1130, 'sand', 'flat']] as const;
const SlotToday: React.FC<{t: number}> = ({t}) => {
  const sun = inOut((t - ST[22]) / 2.2), hs = pop(t, ST[23] - 0.25);
  const pl = AROUND.map((_, i) => pop(t, wt(23, i < 2 ? 'add' : 'lives') - 0.1 + 0.25 * (i % 2)));
  return <AbsoluteFill>
    <Head t={t} id="d0" lines={[{text: 'AT THE END OF TODAY'}, {text: 'ASK YOURSELF', big: true, at: wt(22, 'ask') - 0.12}]} tin={ST[22] - 0.02} tout={ST[23] - 0.14} />
    <Head t={t} id="d1" lines={[{text: 'WHAT DID I ADD'}, {text: 'TO THOSE AROUND ME?', big: true, at: wt(23, 'lives') - 0.15}]} tin={ST[23] - 0.02} />
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1920, clipPath: 'inset(0 0 728px 0)', opacity: 1 - hs * 0.7}}>
      <div style={{position: 'absolute', left: CX - 90, top: lerp(860, 1140, sun), width: 180, height: 180, borderRadius: '50%',
        background: 'radial-gradient(circle at 40% 35%, #fff3d6, #f1c770 55%, #c98a3a)', boxShadow: '0 0 90px rgba(241,190,110,.55)'}} />
    </div>
    <Field x0={70} x1={1010} y={1192} wetX={1030} id="today" />
    {hs > 0 && <House x={CX} y={1060} s={230 * Math.min(1.04, hs)} tone="gold" lit={1} glow={0.4} />}
    {AROUND.map(([x, y, tone, roof], i) => {const o = pop(t, ST[23] - 0.15 + 0.08 * i); reg(`ar${i}`, `ar${i}`, 'stage', x - 70, y - 72, x + 70, y + 64, o);
      return o > 0 && <House key={i} x={x} y={y} s={150 * Math.min(1.04, o)} tone={tone} roof={roof} lit={pl[i] > 0.5 ? 1 : 0} />;})}
    {(() => {reg('home', 'home', 'stage', CX - 100, 950, CX + 100, 1158, hs); return null;})()}
    {AROUND.map(([x, y], i) => {const o = pl[i]; reg(`plus${i}`, `plus${i}`, 'stage', x - 34, y - 160, x + 34, y - 92, o);
      return o > 0 && <Plus key={`p${i}`} x={x} y={y - 126} s={68 * Math.min(1.04, o)} />;})}
  </AbsoluteFill>;
};

// ---------- 6 callback ----------
const SlotCallback: React.FC<{t: number}> = ({t}) => {
  const t0 = ST[24], tReach = wt(25, 'reach') + 0.2;
  const cx = lerp(250, 820, inOut((t - t0 - 0.1) / (tReach - t0 - 0.1)));
  return <AbsoluteFill>
    <Head t={t} id="c0" lines={[{text: 'BE LIKE RAIN', big: true}, {text: 'carry good wherever you can reach', italic: true, at: ST[25] - 0.05}]} tin={ST[24] - 0.02} />
    <RainScene t={t} cx={cx} lit={clamp((t - t0) / 0.4)} rain={1} id="cb" />
  </AbsoluteFill>;
};

const SLOTS = [SlotHook, SlotPeople, SlotVerse, SlotSet, SlotTurn, SlotToday, SlotCallback];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  if (!noEnd) qaBegin();
  const dim = win(t, ST[22] - 0.4, ST[24] - 0.2, 0.6, 0.5);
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

export const Ep23: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return <AbsoluteFill style={{background: '#070c17'}}>
    <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
    {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} /></AbsoluteFill>}
    {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
  </AbsoluteFill>;
};
