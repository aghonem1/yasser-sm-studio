import React from 'react';
import {AbsoluteFill, useCurrentFrame, delayRender, continueRender, staticFile} from 'remotion';
import SPEC from './spec.json';
import {
  FPS, W, H, GROUND, C, FT, k, win, mix, clamp, inOut, outBack, lerpColor, loadFonts,
  Figure, P, Pose, chestAt, Heart, Mat, Footprints, Sack, Tree, Door, House, Key, Cross, Crown, Ripple, Desk, Coins, settle, stroll, lerpPose,
} from '../trackb/kit';
// the tested prayer sitting pose (Track B B14–B19: sitting back on the heels); P.sit is sitting on the floor, legs out — never for prayer
const JALSA: Pose = {lean: 2, head: 8, aL: [24, 70], aR: [30, 76], lL: [70, -92], lR: [74, -88], seat: 0};   // QA 15 Dec: hips above the heels, thighs sloping to the knees, shins flat behind; seat 0 so the feet never leave the floor mid-move

// =====================================================================================
// FORMAT TEST REELS (15 Dec 2026). Not for posting. One reel per format of claude/10k-views-recipe.md,
// each in the look of the winning reel it is modelled on (Ahmed: "learn from all the winning styles"):
//   fx1 count-along  → mydhikrmatic / khayrxstudio : dark scene, glowing bead ring + counter, Arabic + translit + meaning
//   fx2 du'a moment  → dualock.app                  : navy + gold glowing line-art
//   fx3 discovery    → verse.sakinah                : parchment card, serif, slow; "Read it again. Slowly."
//   fx4 complete set → islaminsketches              : cream graph-paper sketch explainer, numbered
//   fx5 parable      → reovisuals                   : black first frame, wordless 2D cartoon, bubbles, voice only at the end
//   fx6 seerah story → ghurabastudios / abduvaseeq  : cinematic amber + violet silhouettes, Cinzel title
// Shared rules (study, 315 coded reels): no text on frame 0; motion from 0.1 s; calm cuts; English + Arabic on screen.
// No faces; no prophet is drawn (the Prophet ﷺ = a lit, empty doorway in fx6). Qur'an Arabic only from excerpts.json (verse.py).
// =====================================================================================

const S: any = SPEC;
type Ln = {s: number; e: number; en: string; ar: string; kind: string};
const FXF = {cin: 'FXCinzel', corm: 'FXCorm', cormIt: 'FXCormIt', spec: 'FXSpectral', amiri: 'FXAmiri'};
let fxAsked = false;
const loadFX = () => {
  loadFonts();
  if (fxAsked || typeof document === 'undefined') return; fxAsked = true;
  const h = delayRender('fx-fonts');
  const L: [string, string][] = [[FXF.cin, 'fonts/YF-CinzelB.ttf'], [FXF.corm, 'fonts/YF-CormorantB.ttf'], [FXF.cormIt, 'fonts/YF-CormorantIt.ttf'], [FXF.spec, 'fonts/YF-SpectralSB.ttf'], [FXF.amiri, 'fonts/Amiri-Bold.ttf']];
  Promise.all(L.map(([f, u]) => new FontFace(f, `url(${staticFile(u)})`).load().then((x) => (document as any).fonts.add(x)))).then(() => continueRender(h)).catch(() => continueRender(h));
};
const useT = () => {loadFX(); return useCurrentFrame() / FPS;};
const cur = (t: number, L: Ln[], kinds?: string[]) => {
  let c: Ln | null = null, i = -1;
  L.forEach((l, n) => {if ((!kinds || kinds.includes(l.kind)) && t >= l.s - 0.15) {c = l; i = n;}});
  return {c: c as Ln | null, i};
};
// words type in with the voice (timing spread over the line by length)
const Typed: React.FC<{t: number; l: Ln; size: number; font: string; ink: string; acc?: string; keys?: RegExp; lh?: number; caps?: boolean; spacing?: number}> = ({t, l, size, font, ink, acc, keys, lh = 1.18, caps, spacing = 0}) => {
  const ws = l.en.split(' '); const tot = ws.reduce((a, w) => a + w.length + 1, 0); let acc0 = 0;
  return <>{ws.map((w, n) => {const s = mix(l.s, l.e, acc0 / tot) - 0.06; acc0 += w.length + 1; const p = k(t, Math.max(0.05, s), 0.18);
    const key = keys && keys.test(w);
    return <span key={n} style={{display: 'inline-block', marginRight: '0.26em', fontFamily: font, fontSize: size, lineHeight: lh, letterSpacing: spacing, textTransform: caps ? 'uppercase' : undefined,
      color: key && acc ? acc : ink, opacity: p, transform: `translateY(${(1 - p) * 16}px)`}}>{w}</span>;})}</>;
};
// caption block (English typed + Arabic after it), fades out before the next line
const Cap: React.FC<{t: number; L: Ln[]; top: number; size?: number; font?: string; arFont?: string; ink: string; inkAr: string; acc?: string; keys?: RegExp; kinds?: string[]; o?: number; caps?: boolean; arSize?: number}> =
  ({t, L, top, size = 54, font = FT.enB, arFont = FT.arB, ink, inkAr, acc, keys, kinds = ['line', 'title'], o = 1, caps, arSize}) => {
  const {c, i} = cur(t, L, kinds); if (!c) return null;
  const next = L.slice(i + 1).find((x) => x.s > c.s); const fo = next ? clamp((next.s - 0.2 - t) / 0.18) : 1;
  const arIn = k(t, c.s + Math.min(0.9, (c.e - c.s) * 0.5), 0.35);
  return (
    <div data-qa="text:cap" style={{position: 'absolute', left: 64, right: 64, top, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, opacity: o * fo, textAlign: 'center'}}>
      <div><Typed t={t} l={c} size={size} font={font} ink={ink} acc={acc} keys={keys} caps={caps} /></div>
      {c.ar && <div dir="rtl" lang="ar" style={{fontFamily: arFont, fontSize: arSize ?? size * 0.82, lineHeight: 1.55, color: inkAr, opacity: arIn}}>{c.ar}</div>}
    </div>
  );
};
// verse card: Qur'an Arabic lights word by word across the spoken English, English under, reference
const Verse: React.FC<{t: number; l: Ln; o: number; y: number; paper: string; ink: string; acc: string; refTxt: string; enFont?: string; border?: string; w?: number; arSize?: number}> =
  ({t, l, o, y, paper, ink, acc, refTxt, enFont = FXF.corm, border, w = 920, arSize = 74}) => {
  if (o <= 0.001) return null;
  const ws = l.ar.split(' ');
  const p = k(t, l.s - 0.35, 0.5);
  return (
    <div data-qa="over:verse" style={{position: 'absolute', left: (W - w) / 2, width: w, top: y, padding: '46px 54px 40px', background: paper, borderRadius: 18, border: border ?? 'none',
      boxShadow: '0 30px 80px rgba(0,0,0,0.28)', opacity: o * clamp(p * 1.4), transform: `translateY(${(1 - outBack(p)) * 40}px) scale(${0.96 + 0.04 * p})`, textAlign: 'center'}}>
      <div dir="rtl" lang="ar" style={{fontFamily: FT.quran, fontSize: arSize, lineHeight: 1.9, color: ink}}>
        {ws.map((x, n) => {const lit = k(t, mix(l.s, l.e, n / ws.length), 0.3); return <span key={n} style={{color: lerpColor(lerpColor(ink, paper, 0.55), ink, lit), textShadow: lit > 0.5 && n === Math.floor(clamp((t - l.s) / (l.e - l.s)) * ws.length) ? `0 0 24px ${acc}` : undefined}}>{x}{' '}</span>;})}
      </div>
      <div style={{marginTop: 18}}><Typed t={t} l={l} size={44} font={enFont} ink={ink} lh={1.25} /></div>
      <div style={{marginTop: 18, fontFamily: FT.enM, fontSize: 26, letterSpacing: 3, color: acc, opacity: k(t, l.s + 0.4, 0.4)}}>{refTxt}</div>
    </div>
  );
};
const Big: React.FC<{t: number; l: Ln | undefined; top: number; ink: string; inkAr: string; acc?: string; keys?: RegExp; font?: string; size?: number; o?: number; caps?: boolean; arFont?: string}> = ({t, l, top, ink, inkAr, acc, keys, font = FT.enB, size = 80, o = 1, caps, arFont = FT.arB}) => {
  if (!l || t < l.s - 0.15 || o <= 0.001) return null;
  return (
    <div data-qa="text:big" style={{position: 'absolute', left: 70, right: 70, top, textAlign: 'center', opacity: o}}>
      <div><Typed t={t} l={l} size={size} font={font} ink={ink} acc={acc} keys={keys} lh={1.12} caps={caps} /></div>
      <div dir="rtl" lang="ar" style={{marginTop: 22, fontFamily: arFont, fontSize: size * 0.66, lineHeight: 1.5, color: inkAr, opacity: k(t, l.s + 0.8, 0.4)}}>{l.ar}</div>
    </div>
  );
};
const Tagline: React.FC<{t: number; at: number; text: React.ReactNode; ink: string; top?: number; font?: string}> = ({t, at, text, ink, top = 1640, font = FT.enM}) =>
  t < at ? null : <div data-qa="text:tag" style={{position: 'absolute', left: 0, right: 0, top, textAlign: 'center', fontFamily: font, fontSize: 30, letterSpacing: 2, color: ink, opacity: 0.8 * k(t, at, 0.5)}}>{text}</div>;
const rnd = (n: number) => {const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x);};
const Stars: React.FC<{t: number; o?: number; n?: number; h?: number}> = ({t, o = 1, n = 90, h = 1300}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: o}}>
    {Array.from({length: n}).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 99) * h} r={1.2 + rnd(i + 7) * 2.2} fill="#fff3da" opacity={0.25 + 0.6 * Math.abs(Math.sin(t * (0.4 + rnd(i + 3)) + i))} />)}
  </svg>
);
const glowF = (id: string, sd = 8) => <filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={sd} result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>;
const loopIn = (t: number, total: number) => k(t, total - 0.55, 0.5, inOut);

// =====================================================================================
// fx1 · COUNT-ALONG · Subhan Allah wa bihamdihi ×100 (Sahih al-Bukhari 6405) · The Evil I p.67 (the heart as a mirror)
// =====================================================================================
const PH1 = ['سُبْحَانَ', 'اللهِ', 'وَبِحَمْدِهِ'];
export const FX1: React.FC = () => {
  const t = useT(); const R = S.fx1; const L: Ln[] = R.lines; const CT: number[] = R.counts; const TOT = R.total;
  let n = 0; CT.forEach((c, i) => {if (t >= c - 0.05) n = i + 1;});
  const last = CT[CT.length - 1];
  const pulse = n > 0 ? Math.exp(-(t - CT[n - 1]) * 5) : 0;            // each count: bead flash + figure nod
  const dust = 1 - clamp(n / 100) * 0.97;
  const done = k(t, last + 0.2, 1.2);
  const counting = t >= CT[0] - 0.3;
  const cx = 540, cy = 830, r = 300;
  const nod = 4 * pulse + 1.5 * Math.sin(t * 1.6);
  const pose: Pose = {...P.sit, aL: [30, 100], aR: [44, 112], head: -6 + nod, lean: P.sit.lean + 0.6 * Math.sin(t * 1.6)};
  const sky = lerpColor('#0d1424', '#2a2140', done);
  const phraseO = counting ? 1 - k(t, last + 2.2, 0.5) : win(t, L[3].s - 0.2, L[4].s - 0.1, 0.3, 0.3);
  const litW = (i: number) => {if (!counting) return k(t, mix(L[3].s, L[3].e, i / 3), 0.2); const p = n > 0 ? clamp((t - CT[n - 1]) / 0.9) : 0; return p * 3 > i ? 1 - 0.5 * clamp((t - CT[n - 1] - 0.9) / 0.4) : 0.35;};
  const lo = loopIn(t, TOT);
  return (
    <AbsoluteFill style={{background: `radial-gradient(120% 80% at 50% 38%, ${lerpColor(sky, '#3a2e22', 0.3)} 0%, ${sky} 70%)`}}>
      <Stars t={t} o={0.8} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <defs>{glowF('g1', 10)}
          <radialGradient id="mir" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor={lerpColor('#2b3550', '#fff1cf', done)} /><stop offset="1" stopColor={lerpColor('#151c2e', '#e8c27a', done)} /></radialGradient></defs>
        {/* the heart as a mirror: dust clears as the count rises */}
        <circle cx={cx} cy={cy} r={r + 40 + 18 * done} fill="#f3cf98" opacity={0.06 + 0.25 * done} filter="url(#g1)" />
        <circle data-qa="fig:mirror" cx={cx} cy={cy} r={r + 44} fill="none" stroke="none" /><circle cx={cx} cy={cy} r={r} fill="url(#mir)" stroke="#d8b06a" strokeWidth={6} />
        <path d={`M${cx - r * 0.55} ${cy - r * 0.6} Q ${cx - r * 0.2} ${cy - r * 0.85} ${cx + r * 0.2} ${cy - r * 0.78}`} stroke="#ffffff" strokeWidth={10} fill="none" opacity={0.12 + 0.4 * (1 - dust)} strokeLinecap="round" />
        {Array.from({length: 260}).map((_, i) => {const a = rnd(i) * Math.PI * 2, d = Math.sqrt(rnd(i + 50)) * (r - 14); const show = rnd(i + 9) < dust;
          return show ? <circle key={i} cx={cx + Math.cos(a) * d} cy={cy + Math.sin(a) * d} r={3 + rnd(i + 4) * 7} fill="#8b8172" opacity={0.55} /> : null;})}
        {/* 100 beads round the mirror */}
        {Array.from({length: 100}).map((_, i) => {const a = -Math.PI / 2 + (i / 100) * Math.PI * 2; const on = i < n; const flash = i === n - 1 ? pulse : 0;
          return <circle key={i} cx={cx + Math.cos(a) * (r + 34)} cy={cy + Math.sin(a) * (r + 34)} r={on ? 9 + 6 * flash : 7} fill={on ? '#f3cf98' : '#3b4560'} filter={on ? 'url(#g1)' : undefined} opacity={on ? 1 : 0.8} />;})}
        {Array.from({length: 26}).map((_, i) => {const ph = (t * (0.05 + rnd(i) * 0.06) + rnd(i + 2)) % 1; return <circle key={i} cx={80 + rnd(i + 8) * 920 + 30 * Math.sin(t * 0.7 + i)} cy={mix(1700, 300, ph)} r={2 + rnd(i + 1) * 3} fill="#f3cf98" opacity={0.5 * Math.sin(Math.PI * ph)} />;})}
      </svg>
      {/* counter inside the mirror */}
      {counting && <div data-qa="over:counter" style={{position: 'absolute', left: 0, right: 0, top: cy - 150, textAlign: 'center', fontFamily: FXF.cin, fontSize: 190, color: lerpColor('#f3cf98', '#4a3317', done),
        transform: `scale(${1 + 0.08 * pulse})`, textShadow: `0 0 ${30 + 30 * pulse}px rgba(243,207,152,0.6)`}}>{n}</div>}
      {counting && <div style={{position: 'absolute', left: 0, right: 0, top: cy + 80, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 6, color: lerpColor('#c9b99a', '#4a3317', done)}}>OF 100</div>}
      {/* the phrase: Arabic + transliteration + meaning; words light with each count */}
      <div data-qa="text:phrase" style={{position: 'absolute', left: 0, right: 0, top: 1192, textAlign: 'center', opacity: phraseO * (1 - lo)}}>
        <div dir="rtl" lang="ar" style={{display: 'flex', justifyContent: 'center', gap: 30}}>
          {PH1.map((w, i) => {const l = litW(i); return <span key={i} style={{fontFamily: FXF.amiri, fontSize: 92, lineHeight: 1.5, color: lerpColor('#9d8e74', '#f7d9a0', l), textShadow: `0 0 ${36 * l}px rgba(247,217,160,${0.8 * l})`}}>{w}</span>;})}
        </div>
        <div style={{fontFamily: FT.enB, fontSize: 40, color: '#e9dcc3', marginTop: -6}}>Subhan Allahi wa bihamdihi</div>
        <div style={{fontFamily: FXF.cormIt, fontSize: 40, color: '#c9b99a', marginTop: 6}}>Glory be to Allah, and praise be to Him</div>
      </div>
      <Cap t={t} L={L} top={130} size={46} arSize={36} ink="#f4ead8" inkAr="#d9cdb8" acc="#f3cf98" keys={/hundred|foam|sea|Prophet|Say|me/i} o={(1 - lo) * (t < CT[2] + 1.6 ? 1 : t > last + 1.5 ? 1 : 0) * (t < CT[2] + 1.6 ? clamp((CT[2] + 1.6 - t) / 0.4) : 1)} />
      <Big t={t} l={L[6]} top={150} ink="#fff4e0" inkAr="#f2dcb8" acc="#f3cf98" keys={/Remembrance|dust/i} size={64} />
      {counting && t < last + 1 && <div data-qa="text:src" style={{position: 'absolute', left: 0, right: 0, top: 1490, textAlign: 'center', fontFamily: FT.enM, fontSize: 26, letterSpacing: 3, color: '#8f8470'}}>SAHIH AL-BUKHARI 6405</div>}
      <Tagline t={t} at={L[6].s + 0.5} ink="#f2dcb8" top={1500} text={<>From the book <b>The Evil I</b> · Yasser Fares</>} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// fx2 · DU'A FOR A MOMENT · Musa, Qur'an 28:24 (The Evil I p.15) · dualock look: navy + gold glowing line-art
// =====================================================================================
const GOLD = '#f2c46b', NAVY = '#0b1630';
const GoldLine: React.FC<{d: string; p: number; w?: number; o?: number}> = ({d, p, w = 5, o = 1}) => p <= 0 ? null :
  <path d={d} stroke={GOLD} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(p)} filter="url(#g2)" opacity={o} />;
export const FX2: React.FC = () => {
  const t = useT(); const R = S.fx2; const L: Ln[] = R.lines; const TOT = R.total; const lo = loopIn(t, TOT);
  const dawn = k(t, L[5].s - 0.4, 1.4);
  const bagY = mix(-260, 0, outBack(clamp((t - 0.05) / 0.55)));
  const verseO = win(t, L[2].s - 0.4, L[3].s - 0.15, 0.4, 0.3);
  const iO = win(t, L[3].s - 0.2, L[5].s - 0.3, 0.3, 0.3);
  const bow = k(t, L[4].s - 0.1, 0.9, inOut);
  const walker = stroll(t, L[5].s - 0.2, L[5].e + 0.4, 100, 400, P.stand, 1.0);
  const pick = k(t, L[5].e + 0.4, 0.6);
  const wp: Pose = pick > 0 ? lerpPose(walker.pose, P.dua, inOut(pick)) : walker.pose;
  const panX = mix(0, -60, clamp(t / TOT));
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${lerpColor(NAVY, '#24345c', dawn)} 0%, ${lerpColor('#13224a', '#b77a45', dawn * 0.8)} 100%)`}}>
      <Stars t={t} o={0.7 * (1 - dawn)} n={70} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <defs>{glowF('g2', 6)}</defs>
        <g transform={`translate(${panX} -60) translate(540 1460) scale(1.45) translate(-540 -1460)`}>
          {/* moon → sunrise */}
          <circle cx={820} cy={mix(420, 980, dawn)} r={70} fill="none" stroke={GOLD} strokeWidth={5} filter="url(#g2)" opacity={1 - dawn} />
          <circle cx={540} cy={mix(1500, 1260, dawn)} r={150} fill={GOLD} opacity={0.55 * dawn} filter="url(#g2)" />
          {/* the road, drawn in gold, and the footprints on it */}
          <GoldLine d="M-40 1460 C 300 1420, 700 1420, 1140 1380" p={k(t, 0.05, 1.2)} />
          <GoldLine d="M-40 1520 C 360 1500, 720 1490, 1140 1470" p={k(t, 0.25, 1.2)} w={3} o={0.6} />
          {Array.from({length: 9}).map((_, i) => {const x = 40 + i * 56; const p = k(t, 0.2 + i * 0.28, 0.25);
            return <ellipse key={i} cx={x} cy={1455 + (i % 2 ? 18 : 0) - x * 0.03} rx={14} ry={7} fill={GOLD} opacity={0.55 * p} filter="url(#g2)" />;})}
          {/* the tree of shade (far right) */}
          <GoldLine d="M930 1400 L930 1180 M930 1250 C 860 1200 820 1140 830 1100 M930 1220 C 990 1170 1030 1120 1020 1080" p={k(t, 1.4, 1.4)} w={6} />
          <GoldLine d="M930 1120 m-150 0 a150 110 0 1 0 300 0 a150 110 0 1 0 -300 0" p={k(t, 2.2, 1.6)} w={4} o={0.8} />
          {/* the bag: drops at frame 0 */}
          <g data-qa="fig:bag" transform={`translate(560 ${1420 + bagY})`}><path d="M-46 0 Q-56 -70 -20 -84 L20 -84 Q56 -70 46 0 Z" fill="none" stroke={GOLD} strokeWidth={5} filter="url(#g2)" /><path d="M-22 -84 Q0 -104 22 -84" stroke={GOLD} strokeWidth={5} fill="none" /></g>
          {/* the viewer (not Moses): walks in at the end and picks the bag up */}
          {t > L[5].s - 0.3 && <g data-qa="fig:walker"><Figure x={walker.x} y={1440} pose={wp} s={1.05} c={GOLD} flip={walker.flip} /></g>}
        </g>
      </svg>
      {/* the word "I": stands tall, then bows */}
      {iO > 0 && <div data-qa="text:I" style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', opacity: iO}}>
        <div style={{display: 'inline-block', fontFamily: FXF.cin, fontSize: 330, color: GOLD, textShadow: '0 0 40px rgba(242,196,107,0.7)', transformOrigin: '50% 90%',
          transform: `rotate(${bow * 18}deg) scale(${1 - 0.4 * bow}) translateY(${bow * 160}px)`, opacity: 1 - 0.45 * bow}}>I</div>
        <div dir="rtl" lang="ar" style={{fontFamily: FXF.amiri, fontSize: 70, color: '#f6e6c4', marginTop: -30}}>«أنا»</div>
      </div>}
      <Verse t={t} l={L[2]} o={verseO} y={520} paper="rgba(9,18,42,0.92)" ink="#f6e6c4" acc={GOLD} refTxt="QUR'AN 28:24" border={`2px solid ${GOLD}`} />
      <Cap t={t} L={L} top={210} size={52} ink="#f6e6c4" inkAr="#d9c9a6" acc={GOLD} keys={/nothing|faith|prayed|need|superiority/i} o={1 - lo} />
      <Big t={t} l={L[5]} top={300} ink="#fff4dc" inkAr="#f2dcb0" acc={GOLD} keys={/starting|over/i} size={78} o={1 - lo} />
      <Tagline t={t} at={L[5].e + 0.3} ink="#fff1d6" top={1500} text={<>From the book <b>The Evil I</b> · Yasser Fares</>} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// fx3 · QUR'AN DISCOVERY · 15:42 (The Evil I p.46–47) · verse.sakinah look: parchment, serif, slow
// =====================================================================================
const PARCH = '#efe2c6', SEPIA = '#3b2a18', RED = '#9c2f22';
export const FX3: React.FC = () => {
  const t = useT(); const R = S.fx3; const L: Ln[] = R.lines; const TOT = R.total; const KN: number[] = R.knocks; const lo = loopIn(t, TOT);
  const verseO = win(t, L[1].s - 0.4, L[2].s - 0.1, 0.4, 0.3);
  const dawn = k(t, L[11].s - 0.3, 1.6);
  const shake = KN.reduce((a, kt) => a + (t > kt && t < kt + 0.35 ? Math.sin((t - kt) * 60) * (1 - (t - kt) / 0.35) * 8 : 0), 0);
  const open = win(t, L[9].s, L[10].s + 0.2, 0.4, 0.5) * 0.55;
  const dark = win(t, L[9].s + 0.4, L[10].s + 0.3, 0.5, 0.6);
  const away = k(t, L[10].s + 0.6, 1.6);
  const flick = 0.75 + 0.25 * Math.sin(t * 7) * Math.sin(t * 3.1);
  const keyO = win(t, L[6].s - 0.1, L[8].s + 0.2, 0.3, 0.3);
  const crownO = win(t, L[4].s + 1.0, L[5].s, 0.3, 0.3);
  const curls = win(t, L[2].s, L[5].s, 0.5, 0.5);
  return (
    <AbsoluteFill style={{background: lerpColor('#120d08', PARCH, dawn)}}>
      {/* parchment grain */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: 0.25 + 0.5 * dawn}}>
        {Array.from({length: 160}).map((_, i) => <circle key={i} cx={rnd(i + 3) * W} cy={rnd(i + 31) * H} r={1 + rnd(i) * 3} fill="#7a5a33" opacity={0.25} />)}
      </svg>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <defs>{glowF('g3', 9)}</defs>
        {/* the door of the heart, light under it */}
        <g data-qa="fig:door" transform={`translate(${shake} 0) translate(540 1440) scale(1.08) translate(-540 -1440)`}>
          <rect x={380} y={880} width={320} height={560} rx={8} fill={lerpColor('#2a1d12', '#d8c3a0', dawn)} stroke={lerpColor('#6b4c2a', SEPIA, dawn)} strokeWidth={8} />
          <g style={{transformOrigin: '380px 1160px'}} transform={`translate(380 0) scale(${1 - open} 1) translate(-380 0)`}>
            <rect x={392} y={892} width={296} height={536} fill={lerpColor('#3a2716', '#b89466', dawn)} stroke={lerpColor('#6b4c2a', SEPIA, dawn)} strokeWidth={5} />
            <circle cx={650} cy={1170} r={12} fill={lerpColor('#c99a52', SEPIA, dawn)} />
            <path d="M440 960 h200 M440 1060 h200 M440 1160 h120" stroke={lerpColor('#6b4c2a', SEPIA, dawn)} strokeWidth={4} opacity={0.6} />
          </g>
          {/* keyhole — and no key */}
          <path d="M650 1215 m-10 0 a10 10 0 1 1 20 0 l6 30 h-32 Z" fill={lerpColor('#0b0805', SEPIA, dawn)} />
          <rect x={392} y={1428} width={296} height={10} fill="#ffd98a" opacity={(1 - dawn) * flick} filter="url(#g3)" />
          {open > 0.01 && <rect x={392} y={892} width={296 * open} height={536} fill="#ffd98a" opacity={0.7 * (1 - dark)} />}
          {dark > 0.01 && <rect x={392} y={892} width={296 * Math.max(open, 0.3)} height={536} fill="#050302" opacity={0.85 * dark} />}
        </g>
        {/* knocks */}
        {KN.map((kt, i) => {const p = clamp((t - kt) / 0.7); return p > 0 && p < 1 ? <circle key={i} cx={540} cy={1130} r={220 + 280 * p} fill="none" stroke="#ffd98a" strokeWidth={6 * (1 - p)} opacity={0.8 * (1 - p)} /> : null;})}
        {/* whispers drifting at the door */}
        {curls > 0 && Array.from({length: 7}).map((_, i) => {const ph = (t * 0.25 + i / 7) % 1; const x = mix(80 + rnd(i) * 200, 360, ph); const y = 1000 + rnd(i + 5) * 380 + Math.sin(t * 2 + i) * 20;
          return <path key={i} d={`M${x} ${y} q 20 -24 40 0 t 40 0`} stroke="#b98d55" strokeWidth={4} fill="none" opacity={curls * Math.sin(Math.PI * ph) * 0.8} />;})}
        {/* he walks away: footprints leaving */}
        {away > 0 && away < 1 && Array.from({length: 7}).map((_, i) => <ellipse key={i} cx={330 - i * 60} cy={1470 + (i % 2) * 16} rx={13} ry={6} fill="#b98d55" opacity={k(away, i / 7, 0.15) * (1 - away)} />)}
      </svg>
      {keyO > 0 && <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: keyO}}>
        <g data-qa="fig:key"><Key x={540} y={670} s={1.9} rot={-20} glow={0.4} /></g>
        <Cross x={540} y={670} r={130} p={k(t, L[6].s + 0.35, 0.4)} c={RED} />
      </svg>}
      {crownO > 0 && <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: crownO}}>
        <g data-qa="fig:crown"><Crown x={540} y={770} s={1.5} glow={0} /></g><Cross x={540} y={690} r={115} p={k(t, L[4].s + 1.3, 0.4)} c={RED} />
      </svg>}
      <Verse t={t} l={L[1]} o={verseO} y={470} paper={PARCH} ink={SEPIA} acc={RED} refTxt="QUR'AN 15:42" border={`3px solid ${SEPIA}`} />
      <Cap t={t} L={L} top={200} size={70} font={FXF.corm} arFont={FXF.amiri} ink={lerpColor('#f3e5c8', SEPIA, dawn)} inkAr={lerpColor('#d8c39e', '#5a4128', dawn)} acc={lerpColor('#e8b765', RED, dawn)}
        keys={/can't|not|never|authority|key|knocks|Again|opens|closed/i} arSize={50} o={1 - lo} />
      <Big t={t} l={L[11]} top={250} font={FXF.corm} arFont={FXF.amiri} ink={SEPIA} inkAr="#5a4128" acc={RED} keys={/hearing|obeying/i} size={76} o={1 - lo} />
      <Tagline t={t} at={L[11].e + 0.3} top={1462} font={FXF.cormIt} ink={SEPIA} text={<span style={{fontSize: 44}}>Read it again. Slowly.</span>} />
      <Tagline t={t} at={L[11].e + 0.9} ink="#6b4c2a" top={1520} text={<>From the book <b>The Evil I</b> · Yasser Fares</>} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// fx4 · COMPLETE SET · the nine sentences of prayer (My Prayer Ch.4–11) · islaminsketches look: cream graph paper, sketch
// =====================================================================================
const CREAM = '#f4ecd8', BROWN = '#5a3b1e', INK4 = '#2b2118';
const POSE4: Record<string, Pose> = {takbir: P.takbir, stand: P.folded, ruku: P.ruku, rise: {...P.stand, head: -10}, sujud: P.sujud, sit: JALSA, salam: {...JALSA, head: -8}};
const moveTo = (a: Pose, b: Pose, t: number, t0: number) => {   // big changes ease with no overshoot; standing → sujud goes down through the heels
  const standing = a.seat === 0 && a.lean < 40;
  if (b === P.sujud && standing) {const p = clamp((t - t0) / 1.0); return p < 0.5 ? lerpPose(a, JALSA, inOut(p * 2)) : lerpPose(JALSA, b, inOut(p * 2 - 1));}
  return lerpPose(a, b, inOut(clamp((t - t0) / 0.7)));
};
export const FX4: React.FC = () => {
  const t = useT(); const R = S.fx4; const L: Ln[] = R.lines; const CD: any[] = R.cards; const TOT = R.total; const lo = loopIn(t, TOT);
  let ci = -1; CD.forEach((c, i) => {if (t >= c.a0 - 0.25) ci = i;});
  const grid = k(t, L[1].s - 0.5, 0.8);
  const walk = stroll(t, 0.0, 2.6, 160, 540, P.stand, 1.2);
  let pose: Pose = walk.pose;
  if (ci >= 0) {const prev = ci > 0 ? POSE4[CD[ci - 1].pose] : P.stand; pose = moveTo(prev, POSE4[CD[ci].pose], t, CD[ci].a0 - 0.45);}
  const c = ci >= 0 ? CD[ci] : null;
  const cardO = c ? win(t, c.a0 - 0.25, (ci < 8 ? CD[ci + 1].a0 : L[1].s) - 0.2, 0.3, 0.25) : 0;
  return (
    <AbsoluteFill style={{background: CREAM}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 40}).map((_, i) => <line key={'v' + i} x1={i * 30} y1={0} x2={i * 30} y2={H} stroke="#b9c7c2" strokeWidth={i % 5 ? 1 : 2} opacity={0.45} />)}
        {Array.from({length: 66}).map((_, i) => <line key={'h' + i} x1={0} y1={i * 30} x2={W} y2={i * 30} stroke="#b9c7c2" strokeWidth={i % 5 ? 1 : 2} opacity={0.45} />)}
        {grid < 1 && <>
          <Mat x={560} w={380} p={k(t, 0.05, 0.7)} />
          <g data-qa="fig:hero" transform={`translate(0 ${-40})`}><Figure x={walk.x} y={1480} pose={pose} s={1.25} c={INK4} flip={walk.flip} o={1 - grid} /></g>
        </>}
        {/* end: all nine on one sheet */}
        {grid > 0 && CD.map((cc, i) => {const gx = 200 + (i % 3) * 340, gy = 700 + Math.floor(i / 3) * 360; const p = k(t, L[1].s - 0.4 + i * 0.07, 0.35);
          return <g key={i} opacity={p}><rect x={gx - 150} y={gy - 250} width={300} height={330} rx={14} fill="#fbf6ea" stroke={BROWN} strokeWidth={3} />
            <g data-qa={`fig:grid${i}`}><Figure x={gx} y={gy - 30} pose={POSE4[cc.pose]} s={0.62} c={INK4} /></g><text x={gx - 130} y={gy - 212} fontFamily={FXF.cin} fontSize={30} fill={BROWN}>{i + 1}</text></g>;})}
      </svg>
      {grid > 0 && CD.map((cc, i) => {const gx = 200 + (i % 3) * 340, gy = 700 + Math.floor(i / 3) * 360; const p = k(t, L[1].s - 0.3 + i * 0.07, 0.35);
        return <div key={i} data-qa={`over:grid${i}`} dir="rtl" lang="ar" style={{position: 'absolute', left: gx - 150, width: 300, top: gy + 6, textAlign: 'center', fontFamily: FXF.amiri, fontSize: i === 8 ? 26 : 32, color: BROWN, opacity: p}}>{cc.ph}</div>;})}
      {/* the card: number, phrase, transliteration, the book's line */}
      {c && cardO > 0 && <div style={{position: 'absolute', left: 60, right: 60, top: 300, textAlign: 'center', opacity: cardO}}>
        <div data-qa="text:num" style={{fontFamily: FXF.cin, fontSize: 40, letterSpacing: 6, color: BROWN}}>{ci + 1} <span style={{opacity: 0.5}}>/ 9</span></div>
        <div data-qa="text:ph" dir="rtl" lang="ar" style={{fontFamily: FXF.amiri, fontSize: 104, lineHeight: 1.6, marginTop: 34, color: INK4, transform: `scale(${0.92 + 0.08 * outBack(k(t, c.a0 - 0.2, 0.4))})`}}>{c.ph}</div>
        <div data-qa="text:tr" style={{fontFamily: FT.enB, fontSize: 38, color: BROWN, marginTop: 30}}>{c.tr}</div>
        <div data-qa="text:mean" style={{marginTop: 26, minHeight: 130}}><Typed t={t} l={{s: c.en0, e: Math.min(c.en1, c.en0 + 3.4), en: c.en, ar: '', kind: 'line'}} size={48} font={FXF.spec} ink={INK4} lh={1.22} /></div>
        <div dir="rtl" lang="ar" style={{fontFamily: FT.arB, fontSize: 38, color: '#6b5640', opacity: k(t, c.en0 + 0.9, 0.4)}}>{c.ar}</div>
        <div style={{fontFamily: FT.enM, fontSize: 24, letterSpacing: 3, color: '#8a7358', marginTop: 12, opacity: k(t, c.en0 + 1.2, 0.4)}}>MY PRAYER · {c.page.toUpperCase()}</div>
      </div>}
      <Cap t={t} L={L} top={300} size={60} font={FXF.spec} ink={INK4} inkAr="#5a4630" acc="#a0461d" keys={/Nine|whole|each/i} kinds={['line']} o={(1 - lo) * clamp((CD[0].a0 - 0.3 - t) / 0.25)} />
      <Big t={t} l={L[1]} top={190} font={FXF.spec} ink={INK4} inkAr="#5a4630" acc="#a0461d" keys={/Save|slower/i} size={56} o={1 - lo} />
      <Tagline t={t} at={L[1].e + 0.2} ink={BROWN} top={1520} text={<>From the book <b>My Prayer</b> · Yasser Fares</>} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// fx5 · EVERYDAY PARABLE · two colleagues (The Evil I p.28–29; 7:12, 7:23) · reovisuals look: black first frame, wordless cartoon
// =====================================================================================
export const FX5: React.FC = () => {
  const t = useT(); const R = S.fx5; const L: Ln[] = R.lines; const TOT = R.total; const BB: any[] = R.bubbles; const lo = loopIn(t, TOT); const off = R.off;
  const lights = k(t, 0.15, 0.7);                       // black → office
  const tip = clamp((t - 0.3) / 0.7); const cupRot = outBack(tip) * 100; const spill = k(t, 0.9, 1.2);
  const voice = t >= off - 0.2;
  const dimA = voice ? win(t, L[3].s - 0.1, L[6].s, 0.4, 0.4) * 0.65 : 0;
  const glowB = voice ? win(t, L[3].s, TOT, 0.4, 0.4) : 0;
  const v1 = win(t, L[4].s - 0.35, L[5].s - 0.1, 0.35, 0.25), v2 = win(t, L[5].s - 0.35, L[6].s - 0.1, 0.35, 0.25);
  const A: Pose = t < 2 ? P.stand : t < 7 ? settle(P.stand, P.reach, t, 2.0, 0.5) : settle(P.reach, P.proud, t, 4.4, 0.5);
  const B: Pose = t < 7 ? P.stand : t < 9.6 ? settle(P.stand, P.small, t, 7.0, 0.6) : settle(P.small, P.dua, t, 9.6, 0.6);
  const wall = lerpColor('#e9e1d2', '#2d3446', clamp(dimA * 0.0));
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: lights, background: `linear-gradient(180deg, ${wall} 0%, #d9cdb6 74%, #b99f7c 74%, #a88c68 100%)`}}>
        <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
          <defs>{glowF('g5', 10)}</defs>
          <g transform={`translate(540 1450) scale(${1.3 + 0.08 * inOut(clamp(t / TOT))}) translate(-540 -1450)`}>
          
          
          
          <g transform="translate(0 0)">
            {/* the shared table + report */}
            <rect x={360} y={1240} width={360} height={22} rx={4} fill="#b9773f" stroke="#2b2118" strokeWidth={6} />
            <rect x={376} y={1262} width={14} height={178} fill="#8a6a4a" stroke="#2b2118" strokeWidth={4} /><rect x={690} y={1262} width={14} height={178} fill="#8a6a4a" stroke="#2b2118" strokeWidth={4} />
            <rect x={420} y={1214} width={200} height={26} fill="#ffffff" stroke="#2b2118" strokeWidth={4} />
            <ellipse cx={540} cy={1224} rx={20 + 70 * spill} ry={6 + 8 * spill} fill="#6b4226" opacity={0.85 * spill} />
            <g transform={`translate(600 1214) rotate(${-cupRot})`}><path d="M-18 0 L-14 -44 L14 -44 L18 0 Z" fill="#c94f3a" stroke="#2b2118" strokeWidth={4} /><path d="M14 -34 q16 4 4 22" stroke="#2b2118" strokeWidth={4} fill="none" /></g>
          </g>
          <g data-qa="fig:A" opacity={1 - dimA}><Figure x={250} y={1440} pose={A} s={1.15} c="#3a4a6b" /></g>
          <g data-qa="fig:B"><Figure x={830} y={1440} pose={B} s={1.15} c="#2f6b5a" flip /></g>
          {glowB > 0.01 && <Heart x={chestAt(830, B, 1.15, 1440, true)[0]} y={chestAt(830, B, 1.15, 1440, true)[1]} r={18} o={glowB} glow={0.9} />}
          </g>
        </svg>
        {BB.map(([s, e, who, txt]: any, i: number) => {const o = win(t, s, e, 0.2, 0.2); const x = who === 'A' ? 270 : 810;
          return o > 0 ? <div key={i} data-qa="text:bubble" style={{position: 'absolute', left: x - 210, width: 420, top: 640, opacity: o, transform: `scale(${0.85 + 0.15 * outBack(clamp((t - s) / 0.3))})`}}>
            <div style={{background: '#fff', border: '5px solid #2b2118', borderRadius: 40, padding: '22px 26px', textAlign: 'center', fontFamily: FT.enB, fontSize: 44, color: '#2b2118'}}>{txt}</div>
            <div style={{width: 0, height: 0, margin: '0 auto', borderLeft: '18px solid transparent', borderRight: '18px solid transparent', borderTop: '28px solid #2b2118'}} /></div> : null;})}
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#000', opacity: Math.max(v1, v2) * 0.55}} />
      <Verse t={t} l={L[4]} o={v1} y={520} paper="#fbf6ea" ink="#2b2118" acc="#9c2f22" refTxt="QUR'AN 7:12" enFont={FT.en} />
      <Verse t={t} l={L[5]} o={v2} y={520} paper="#fbf6ea" ink="#2b2118" acc="#2f6b5a" refTxt="QUR'AN 7:23" enFont={FT.en} />
      <Cap t={t} L={L} top={200} size={62} ink="#2b2118" inkAr="#4a3a2a" acc="#c94f3a" keys={/One|mistake|defended|turned|back/i} o={(1 - lo) * lights * (t < R.off ? 1 - k(t, 5.0, 0.6) : 1)} />
      <Big t={t} l={L[6]} top={240} ink="#2b2118" inkAr="#4a3a2a" acc="#2f6b5a" keys={/Repentance|defending/i} size={70} o={1 - lo} />
      <Tagline t={t} at={L[6].e + 0.3} ink="#2b2118" top={1500} text={<>From the book <b>The Evil I</b> · Yasser Fares</>} />
    </AbsoluteFill>
  );
};

// =====================================================================================
// fx6 · SEERAH STORY · Zayd ibn Harithah (Ibn Hisham 1/264; Ibn Sa'd 1/497) → webinar 9 Jan · cinematic amber/violet silhouettes
// =====================================================================================
const AMB = '#f0a24a';
export const FX6: React.FC = () => {
  const t = useT(); const R = S.fx6; const L: Ln[] = R.lines; const TOT = R.total; const lo = loopIn(t, TOT);
  const ln = (i: number) => L[i];
  // camera follows the father along the road into Makkah, then holds on the doorway
  const fa = stroll(t, 0.0, ln(1).e - 0.6, -500, 900, P.stand, 1.0);
  const camX = t < ln(1).e ? mix(-300, 900, inOut(clamp(t / ln(1).e))) : mix(900, 1120, inOut(clamp((t - ln(2).s) / 2.5)));
  const z = mix(1.0, 1.18, inOut(clamp((t - ln(6).s) / 8)));
  const boyIn = k(t, ln(3).s - 0.2, 0.6);
  const boy = stroll(t, ln(5).s - 0.1, ln(5).e + 0.7, 1080, 1230, P.stand, 0.72);
  const door = k(t, ln(2).s - 0.2, 0.8);
  const reveal = k(t, ln(7).s + 0.2, 1.4);
  const heart = win(t, ln(6).s, TOT, 0.4, 0.4);
  const coins = win(t, ln(1).s + 2.0, ln(4).s, 0.3, 0.4);
  const fatherPose: Pose = t > ln(5).s + 0.4 ? settle(P.stand, P.small, t, ln(5).s + 0.4, 0.8) : fa.pose;
  const inviteO = k(t, ln(10).s - 0.1, 0.5);
  const sceneO = 1 - 0.88 * inviteO;
  const sky1 = lerpColor('#2a1840', '#3b1d3c', reveal), sky2 = lerpColor('#c8642c', '#f3b45c', reveal);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${sky1} 0%, #6a2f4a 45%, ${sky2} 78%, #1a1020 78%)`}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: sceneO}}>
        <defs>{glowF('g6', 12)}</defs>
        <circle cx={760} cy={1380} r={230 + 40 * reveal} fill="#ffd28a" opacity={0.45 + 0.3 * reveal} filter="url(#g6)" />
        <g transform={`translate(540 1500) scale(${z}) translate(${-camX} -1500)`}>
          {/* far hills and the town (silhouettes) */}
          <path d="M-1200 1440 Q -700 1250 -200 1380 Q 300 1260 800 1370 Q 1300 1250 2200 1440 Z" fill="#3a1f3a" opacity={0.8} />
          {[950, 1070, 1180, 1330, 1460, 1560].map((x, i) => <rect key={i} x={x} y={1440 - (150 + (i % 3) * 60)} width={110 + (i % 2) * 40} height={150 + (i % 3) * 60} fill="#1a1020" />)}
          <rect x={-1400} y={1440} width={4000} height={400} fill="#1a1020" />
          {/* the lit, empty doorway = the man the boy lived with (the Prophet ﷺ is never drawn) */}
          <g opacity={door}>
            <rect x={1330} y={1180} width={140} height={260} fill="#ffe2a6" filter="url(#g6)" opacity={0.85 + 0.15 * reveal} />
            <path d={`M1330 1440 L1470 1440 L${1600 + 300 * reveal} 1500 L${1180 - 300 * reveal} 1500 Z`} fill="#ffcf7a" opacity={0.35 + 0.3 * reveal} />
            {reveal > 0 && Array.from({length: 9}).map((_, i) => {const a = -Math.PI / 2 + (i - 4) * 0.22; return <line key={i} x1={1400} y1={1300} x2={1400 + Math.cos(a) * 700 * reveal} y2={1300 + Math.sin(a) * 700 * reveal} stroke="#ffdf9e" strokeWidth={10} opacity={0.18 * reveal} />;})}
          </g>
          {/* footprints of years of searching */}
          {Array.from({length: 22}).map((_, i) => {const x = -560 + i * 64; return x < fa.x - 40 ? <ellipse key={i} cx={x} cy={1452 + (i % 2) * 14} rx={12} ry={5} fill={AMB} opacity={0.5} /> : null;})}
          <g data-qa="fig:father" style={{filter: 'drop-shadow(0 0 5px rgba(240,162,74,0.95))'}}><Figure x={fa.x} y={1440} pose={fatherPose} s={1.05} c="#0d0812" /></g>
          {coins > 0 && <g opacity={coins}><Sack x={fa.x + 90} y={1440} s={0.9} glow={0.6} ink="#0d0812" /></g>}
          {boyIn > 0 && <g data-qa="fig:boy" opacity={boyIn} style={{filter: 'drop-shadow(0 0 6px rgba(255,214,150,1))'}}><Figure x={boy.x} y={1440} pose={boy.pose} s={0.72} c="#0d0812" flip={boy.flip} /></g>}
          {heart > 0.01 && <Heart x={chestAt(boy.x, boy.pose, 0.72, 1440)[0]} y={chestAt(boy.x, boy.pose, 0.72, 1440)[1]} r={14} o={heart} glow={1} c={AMB} />}
        </g>
      </svg>
      {/* the name, cinematic */}
      {t > ln(4).s - 0.2 && t < ln(6).s && <div data-qa="text:name" style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', opacity: win(t, ln(4).s - 0.2, ln(6).s - 0.2, 0.5, 0.4)}}>
        <div style={{fontFamily: FXF.cin, fontSize: 92, letterSpacing: 4, color: '#ffe7c0', textShadow: '0 0 30px rgba(240,162,74,0.8)'}}>ZAYD</div>
        <div style={{fontFamily: FXF.cin, fontSize: 44, letterSpacing: 8, color: '#f2c98e'}}>IBN HARITHAH</div>
        <div dir="rtl" lang="ar" style={{fontFamily: FXF.amiri, fontSize: 64, color: '#ffe7c0', marginTop: 10}}>زيد بن حارثة</div>
      </div>}
      <Cap t={t} L={L} top={210} size={54} ink="#fff0da" inkAr="#f0d6b0" acc={AMB} keys={/stolen|years|any|price|choose|ransom|stay|never|Muhammad|first/i} o={(1 - lo) * (1 - inviteO)} />
      <Big t={t} l={ln(9)} top={300} ink="#fff4e4" inkAr="#f3d9b5" acc={AMB} keys={/first|why/i} size={86} font={FXF.cin} o={win(t, ln(9).s - 0.2, ln(10).s - 0.25, 0.2, 0.3)} />
      {/* the invitation: plain, no buttons (Ahmed 25 Nov: "happy to teach you something") */}
      {inviteO > 0 && <div data-qa="text:invite" style={{position: 'absolute', left: 110, right: 150, top: 520, textAlign: 'center', opacity: inviteO * (1 - lo)}}>
        <div style={{fontFamily: FT.enM, fontSize: 30, letterSpacing: 6, color: '#f2c98e'}}>A FREE LIVE HOUR WITH YASSER FARES</div>
        <div style={{fontFamily: FXF.cin, fontSize: 78, lineHeight: 1.15, color: '#fff4e4', margin: '26px 0'}}>What Did Khadijah Know?</div>
        <div dir="rtl" lang="ar" style={{fontFamily: FXF.amiri, fontSize: 56, color: '#f3d9b5'}}>ماذا كانت تعرف خديجة؟</div>
        <div style={{fontFamily: FT.enB, fontSize: 40, color: '#fff0da', marginTop: 40}}>Saturday 9 January<br />9 PM Singapore time</div>
        <div style={{fontFamily: FT.en, fontSize: 40, color: '#f2c98e', marginTop: 16}}>yasserfares.com/khadijah</div>
      </div>}
    </AbsoluteFill>
  );
};

// =====================================================================================
// fx7 · NUMBERS (16 Dec 2026; pattern of a 1M-like reel: counted word pairs + the verse that pairs them; our own look)
// Counts checked in two Hafs texts (scripts/fx/fx_spec.py). Ink-navy ledger, copper for this world, gold for the Hereafter,
// a balance that tips with 87:16–17 and the copper side turning to sand on "only one of them lasts".
// =====================================================================================
const N7_NAVY = '#0b1020', N7_CREAM = '#f3ead8', N7_GOLD = '#f0d28a', N7_COPPER = '#c08a5a', N7_DIM = '#8b8578';
const Count: React.FC<{t: number; c: number[]; x: number; y: number; size: number; color: string; o?: number; tag: string}> = ({t, c, x, y, size, color, o = 1, tag}) => {
  if (t < c[0] - 0.12 || o <= 0.001) return null;
  const p = clamp((t - c[0]) / (c[1] - c[0])); const n = Math.round(c[2] * (1 - Math.pow(1 - p, 2.2)));
  const pop = p >= 1 ? 1 + 0.12 * Math.exp(-(t - c[1]) * 7) : 1;
  return <div data-qa={`text:${tag}`} style={{position: 'absolute', left: x - 260, width: 520, top: y, textAlign: 'center', fontFamily: FXF.spec, fontSize: size, lineHeight: 1, color, opacity: o * k(t, c[0] - 0.12, 0.15),
    transform: `scale(${pop})`, textShadow: `0 0 ${30 * (pop - 1) * 8 + 18}px ${color}55`, fontVariantNumeric: 'tabular-nums'}}>{n}</div>;
};
const Word: React.FC<{t: number; at: number; w: string; x: number; y: number; size: number; color: string; o?: number; tag: string}> = ({t, at, w, x, y, size, color, o = 1, tag}) => {
  if (t < at - 0.05 || o <= 0.001) return null; const p = k(t, at, 0.45);
  return <div data-qa={`text:${tag}`} dir="rtl" lang="ar" style={{position: 'absolute', left: x - 300, width: 600, top: y, textAlign: 'center', fontFamily: FT.quran, fontSize: size, lineHeight: 1.6, color,
    opacity: o * p, transform: `translateY(${(1 - p) * 30}px)`, filter: `blur(${(1 - p) * 6}px)`}}>{w}</div>;
};
export const FX7: React.FC = () => {
  const t = useT(); const R = S.fx7; const L: Ln[] = R.lines; const TOT = R.total; const Wd = R.words; const Cn = R.counts;
  const sA = 1 - k(t, L[1].s, 0.5, inOut);                                  // scene A: one big column → two columns
  const pairDW = win(t, 0, L[2].s - 0.05, 0.01, 0.35);                      // dunya/akhira pair
  const pairAI = win(t, L[2].s - 0.1, L[6].s - 0.1, 0.3, 0.4);              // Adam/Jesus pair
  const dimAI = 1 - 0.7 * k(t, L[4].s, 0.5);                                // dims as the verse arrives
  const v1 = win(t, L[5].s - 0.4, L[5].e + 0.45, 0.4, 0.35);
  const scl = k(t, L[6].s - 0.1, 0.6, inOut);                               // balance from "So is this world equal…"
  const v2 = win(t, L[8].s - 0.4, L[8].e + 0.4, 0.4, 0.35);
  const lab = 1 - win(t, L[8].s - 0.8, L[8].e + 0.45, 0.3, 0.35);                // pan labels clear before the card arrives
  const tip = 9 * k(t, L[8].s + 1.2, 2.6, inOut);                           // the Hereafter's pan goes down (weight)
  const sway = (1 - k(t, L[8].s, 0.5)) * 1.2 * Math.sin(t * 1.7);
  const ang = (tip + sway) * Math.PI / 180;
  const sand = k(t, L[10].s + 0.8, 2.2);                                    // "Only one of them lasts": the copper side turns to sand
  const book = win(t, L[9].s - 0.2, L[9].e + 0.3, 0.4, 0.4);
  const gold = k(t, L[10].s, 1.0);
  const lo = loopIn(t, TOT);
  // single column (scene A) → left column (scene B)
  const cxL = mix(290, 540, sA), wsz = mix(104, 150, sA), nsz = mix(150, 230, sA);
  const PV = {x: 540, y: 430}, arm = 330, str = 250;
  const end = (s: number) => ({x: PV.x + s * arm * Math.cos(ang), y: PV.y + s * arm * Math.sin(ang)});
  const eL = end(-1), eR = end(1);
  const ticks = Math.round(115 * clamp((t - Cn.dunya[0]) / (Cn.dunya[1] - Cn.dunya[0])));
  const bg = lerpColor(N7_NAVY, '#1a1408', gold * 0.6);
  return (
    <AbsoluteFill style={{background: `radial-gradient(110% 70% at 50% 34%, ${lerpColor(bg, '#22304a', 0.45)} 0%, ${bg} 72%)`}}>
      {/* ledger rules + a light sweeping across them from frame 0 */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <defs>{glowF('g7', 10)}<linearGradient id="sw7" x1="0" x2="1"><stop offset="0" stopColor={N7_GOLD} stopOpacity="0" /><stop offset="0.5" stopColor={N7_GOLD} stopOpacity="0.55" /><stop offset="1" stopColor={N7_GOLD} stopOpacity="0" /></linearGradient></defs>
        {Array.from({length: 26}).map((_, i) => <line key={i} x1={60} x2={W - 60} y1={160 + i * 56} y2={160 + i * 56} stroke="#ffffff" strokeOpacity={0.045} strokeWidth={2} />)}
        <rect x={-300 + ((t * 520) % (W + 600))} y={0} width={300} height={H} fill="url(#sw7)" opacity={0.10 * (1 - k(t, 2.0, 1.0))} />
        <circle cx={120 + 840 * clamp(t / 2.1)} cy={720} r={7} fill={N7_GOLD} filter="url(#g7)" opacity={1 - k(t, 1.9, 0.3)} />
        {/* tally: one mark per mention of al-dunya (scene A) */}
        <g opacity={sA * pairDW}>
          {Array.from({length: ticks}).map((_, i) => {const g5 = Math.floor(i / 5), r = Math.floor(g5 / 5), cI = g5 % 5, j = i % 5;
            const x0 = 150 + cI * 160, y0 = 830 + r * 54; return j < 4 ? <line key={i} x1={x0 + j * 22} x2={x0 + j * 22} y1={y0} y2={y0 + 44} stroke={N7_COPPER} strokeWidth={5} strokeLinecap="round" />
              : <line key={i} x1={x0 - 10} x2={x0 + 76} y1={y0 + 40} y2={y0 + 4} stroke={N7_GOLD} strokeWidth={5} strokeLinecap="round" />;})}
        </g>
      </svg>

      {/* pair 1: this world / the Hereafter */}
      <Word t={t} at={L[0].s + 1.25} w={Wd.dunya} x={cxL} y={mix(330, 300, sA)} size={wsz} color={N7_COPPER} o={pairDW} tag="w1" />
      <Count t={t} c={Cn.dunya} x={cxL} y={mix(560, 560, sA)} size={nsz} color={N7_CREAM} o={pairDW} tag="n1" />
      <Word t={t} at={L[1].s + 0.2} w={Wd.akhira} x={790} y={330} size={104} color={N7_GOLD} o={pairDW} tag="w2" />
      <Count t={t} c={Cn.akhira} x={790} y={560} size={150} color={N7_CREAM} o={pairDW} tag="n2" />
      {t > Cn.akhira[1] && <div data-qa="text:eq1" style={{position: 'absolute', left: 490, width: 100, top: 560, textAlign: 'center', fontFamily: FXF.spec, fontSize: 130, lineHeight: 1, color: N7_GOLD, opacity: pairDW * k(t, Cn.akhira[1] + 0.05, 0.3)}}>=</div>}

      {/* pair 2: Adam / Jesus (names as text only) */}
      <div style={{position: 'absolute', inset: 0, opacity: pairAI * dimAI, transform: `translateY(${-140 * k(t, L[4].s, 0.6, inOut)}px)`}}>
        <Word t={t} at={L[2].s + 0.05} w={Wd.adam} x={290} y={330} size={104} color={N7_CREAM} tag="w3" />
        <Count t={t} c={Cn.adam} x={290} y={560} size={150} color={N7_CREAM} tag="n3" />
        <Word t={t} at={L[3].s + 0.2} w={Wd.isa} x={790} y={330} size={104} color={N7_CREAM} tag="w4" />
        <Count t={t} c={Cn.isa} x={790} y={560} size={150} color={N7_CREAM} tag="n4" />
        {t > Cn.isa[1] && <div data-qa="text:eq2" style={{position: 'absolute', left: 490, width: 100, top: 560, textAlign: 'center', fontFamily: FXF.spec, fontSize: 130, lineHeight: 1, color: N7_GOLD, opacity: k(t, Cn.isa[1] + 0.05, 0.3)}}>=</div>}
      </div>

      {/* the balance */}
      {scl > 0.001 && <>
        <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: scl * (1 - 0.55 * v2)}}>
          <g>
            <line data-qa="fig:stand" x1={PV.x} x2={PV.x} y1={PV.y} y2={1060} stroke={N7_GOLD} strokeWidth={10} strokeLinecap="round" />
            <path data-qa="fig:base" d={`M ${PV.x - 120} 1080 Q ${PV.x} 1040 ${PV.x + 120} 1080 Z`} fill={N7_GOLD} />
            <line data-qa="fig:beam" x1={eL.x} y1={eL.y} x2={eR.x} y2={eR.y} stroke={N7_GOLD} strokeWidth={12} strokeLinecap="round" />
            <circle cx={PV.x} cy={PV.y} r={18} fill={N7_GOLD} filter="url(#g7)" />
          </g>
          {[eL, eR].map((e, i) => <g key={i}>
            <line x1={e.x} y1={e.y} x2={e.x - 130} y2={e.y + str} stroke={N7_GOLD} strokeOpacity={0.7} strokeWidth={3} />
            <line x1={e.x} y1={e.y} x2={e.x + 130} y2={e.y + str} stroke={N7_GOLD} strokeOpacity={0.7} strokeWidth={3} />
            <path data-qa={`fig:pan${i}`} d={`M ${e.x - 150} ${e.y + str} Q ${e.x} ${e.y + str + 70} ${e.x + 150} ${e.y + str} Z`} fill={i ? N7_GOLD : N7_COPPER} opacity={i ? 1 : 1 - 0.75 * sand} />
          </g>)}
          {/* sand falling from the copper pan */}
          {sand > 0 && Array.from({length: 140}).map((_, i) => {const st = L[10].s + 0.8 + rnd(i) * 2.0, dt = t - st; if (dt < 0) return null;
            const x = eL.x - 120 + rnd(i + 5) * 240, y = eL.y + str + 230 + 900 * dt * dt * 0.5 + 60 * dt; if (y > 1560) return null;
            return <circle key={i} cx={x + 18 * Math.sin(i + dt * 3)} cy={y} r={2 + rnd(i + 9) * 3} fill={N7_COPPER} opacity={0.85 * (1 - clamp(dt / 1.6))} />;})}
        </svg>
        <Word t={t} at={L[6].s} w={Wd.dunya} x={eL.x} y={eL.y + str + 30} size={68} color={N7_COPPER} o={scl * lab * (1 - sand)} tag="w5" />
        <Count t={t} c={[L[6].s, L[6].s + 0.01, 115]} x={eL.x} y={eL.y + str + 150} size={56} color={N7_CREAM} o={scl * lab * (1 - sand)} tag="n5" />
        <Word t={t} at={L[6].s} w={Wd.akhira} x={eR.x} y={eR.y + str + 30} size={68} color={N7_GOLD} o={scl * lab} tag="w6" />
        <Count t={t} c={[L[6].s, L[6].s + 0.01, 115]} x={eR.x} y={eR.y + str + 150} size={56} color={N7_CREAM} o={scl * lab} tag="n6" />
      </>}

      <Verse t={t} l={L[5]} o={v1} y={560} paper={N7_CREAM} ink="#1d1a14" acc="#a8812f" refTxt="QUR'AN 3:59" w={900} arSize={66} />
      <Verse t={t} l={L[8]} o={v2} y={300} paper={N7_CREAM} ink="#1d1a14" acc="#a8812f" refTxt="QUR'AN 87:16–17" w={900} arSize={62} />

      {book > 0.001 && <div data-qa="text:book" style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: FT.enM, fontSize: 30, letterSpacing: 4, color: N7_GOLD, opacity: 0.9 * book}}>MY PRAYER · YASSER FARES · P. 39</div>}

      <div style={{position: 'absolute', left: 76, right: 76, top: 0, height: H}}>
        <Cap t={t} L={L} top={1170} size={50} ink={N7_CREAM} inkAr={N7_GOLD} kinds={['line']} arSize={42} />
      </div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 0, height: H}}><Big t={t} l={L[10]} top={1160} ink={N7_CREAM} inkAr={N7_GOLD} size={62} /></div>
      {t > L[10].e + 0.1 && <div data-qa="text:method" style={{position: 'absolute', left: 160, right: 160, top: 1478, textAlign: 'center', fontFamily: FT.enM, fontSize: 25, lineHeight: 1.4, letterSpacing: 1, color: N7_DIM, opacity: k(t, L[10].e + 0.1, 0.5)}}>
        Counted in two Hafs Qur'an texts, every form of the word. Method in the first comment.</div>}
      <AbsoluteFill style={{background: N7_NAVY, opacity: lo}} />
    </AbsoluteFill>
  );
};

export const FX_TOTALS = {fx1: S.fx1.total, fx2: S.fx2.total, fx3: S.fx3.total, fx4: S.fx4.total, fx5: S.fx5.total, fx6: S.fx6.total, fx7: S.fx7.total};
