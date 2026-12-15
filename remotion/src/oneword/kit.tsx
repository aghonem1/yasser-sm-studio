import React from 'react';
import {AbsoluteFill, Img, staticFile, continueRender, delayRender, spring, getInputProps} from 'remotion';
import {Mark} from '../lib/icons';

// =====================================================================================
// One Word kit (Track A), v1 — 1 Dec 2026, Ahmed: "professional, consistent videos for reel A, like The List and Track B".
// Locked like list/List.tsx and trackb/kit.tsx: an episode only supplies its storyboard, its timeline and which templates
// and props go in each slot. Do not restyle per episode. What the kit guarantees:
//  - ONE transition grammar: the content area (380–1265) is a strip of "slots"; moving to the next idea is a sideways glide
//    of the whole page (0.5 s, slight dip), never a fade-out/fade-in in place, so two scenes can never double-expose.
//    Inside a slot, beats change in place: headline swaps (old lifts out fully before the new rises), strikes, ticks, pops.
//  - Strikes are measured: <Struck> sits on the exact text box (trailing letter-spacing removed, no rotation), so the
//    line always crosses the word it means, end to end.
//  - ONE drawing style: every prop is a filled, gold-gradient object with a dark outline and a highlight (no thin stock
//    icons), sized from a fixed scale (S, M, L).
//  - Fixed zones and fixed template geometry: headline 384–700 · stage 700–1265 · captions 1290–1490 · bar 1512.
//  - QA: every template registers its boxes; with inputProps {qa: true} the frame reports overlaps, zone breaches and
//    off-screen items to the browser console (remotion/qa_oneword.mjs fails on any).
// =====================================================================================

export const FPS = 30, W = 1080, H = 1920, CX = 540, STAGE_Y = 985;
export const INK = '#070c17', NAVY = '#0d172a', GOLD = '#c9a457', GOLDL = '#f1d08a', CREAM = '#efe7d6', SLATE = '#9fb2d0',
  SAND = '#d9b48a', BROWN = '#8c6629', RED = '#d9624f', OUT = '#3a2a10';
export const SIZE = {S: 120, M: 190, L: 280};

// ---------- fonts ----------
const FONTS: [string, string, string?, string?][] = [
  ['YFCinzel', 'YF-Cinzel.ttf'], ['YFCinzelB', 'YF-CinzelB.ttf'], ['YFSpectralSB', 'YF-SpectralSB.ttf'],
  ['SpectralFull', 'Spectral-SemiBold-full.ttf'], ['YFCormIt', 'YF-CormorantIt.ttf'], ['CormFull', 'CormorantGaramond-Italic.ttf', 'italic', '600'],
  ['YFPlex', 'YF-Plex.ttf'], ['Amiri', 'Amiri-Bold.ttf'], ['AmiriQuran', 'AmiriQuran.ttf'], ['SchB', 'ScheherazadeNew-Bold.ttf'],
];
let fontsAsked = false;
export const loadFonts = () => {
  if (fontsAsked || typeof document === 'undefined') return; fontsAsked = true;
  const h = delayRender('oneword fonts');
  Promise.all(FONTS.map(([fam, file, style, weight]) => new FontFace(fam, `url(${staticFile('fonts/' + file)})`, {style: style ?? 'normal', weight: weight ?? 'normal'})
    .load().then((ff) => (document as any).fonts.add(ff)))).then(() => continueRender(h)).catch((e) => {console.error(e); continueRender(h);});
};
export const F = {cinzel: 'YFCinzel', cinzelB: 'YFCinzelB', body: 'YFSpectralSB, SpectralFull', it: 'YFCormIt, CormFull', plex: 'YFPlex', ar: 'Amiri', quran: 'AmiriQuran', arw: 'SchB, Amiri'};

// ---------- easing / timing ----------
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const outCubic = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const outQuint = (x: number) => 1 - Math.pow(1 - clamp(x), 5);
export const inQuint = (x: number) => Math.pow(clamp(x), 5);
export const inOut = (x: number) => {x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;};
export const outExpo = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(x)));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const k = (t: number, a: number, d: number, e: (x: number) => number = outCubic) => e((t - a) / d);
export const win = (t: number, a: number, b: number, fi = 0.3, fo = 0.25) => (t < a || t > b ? 0 : clamp(Math.min(fi ? (t - a) / fi : 1, fo ? (b - t) / fo : 1)));
/** spring pop 0→1 (slight overshoot), the one entrance for every object */
export const pop = (t: number, t0: number) => t < t0 ? 0 : spring({frame: (t - t0) * FPS, fps: FPS, config: {damping: 13, stiffness: 150, mass: 0.9}});
/** the one exit: 0→1 over 0.22 s */
export const gone = (t: number, t1: number) => inQuint((t - t1 + 0.22) / 0.22);

export type Word = [string, number, number];
export type Line = {text: string; words: Word[]; start: number; end: number};
export const useTL = (TL: any) => {
  const LINES: Line[] = TL.lines; const ST = LINES.map((l) => l.start);
  const norm = (s: string) => s.toLowerCase().replace(/[,.?'…“”:;!]/g, '');
  const wt = (i: number, w: string) => {for (const [x, s] of LINES[i].words) if (norm(x).startsWith(w)) return s; throw new Error(`word ${w} not in line ${i}`);};
  return {LINES, ST, wt, VEND: TL.voice_end as number, TOTAL: TL.total as number};
};

// =====================================================================================
// QA registry
// =====================================================================================
type QBox = {id: string; group: string; zone: 'head' | 'stage' | 'card' | 'caption' | 'free'; x0: number; y0: number; x1: number; y1: number};
const QA = {on: false, boxes: [] as QBox[], slotDx: 0, slotScale: 1, still: true};
export const qaBegin = () => {QA.on = !!(getInputProps() as any).qa; QA.boxes = [];};
/** register a box in slot-local coordinates (the slot strip converts it); skipped while a glide is moving */
export const reg = (id: string, group: string, zone: QBox['zone'], x0: number, y0: number, x1: number, y1: number, o = 1) => {
  if (!QA.on || o < 0.5) return;
  QA.boxes.push({id, group, zone, x0: x0 + QA.slotDx, y0, x1: x1 + QA.slotDx, y1});
};
const ZONES: Record<string, [number, number]> = {head: [372, 702], stage: [690, 1268], card: [376, 800], caption: [1280, 1500], free: [372, 1268]};
export const QAReport: React.FC<{t: number; skip?: boolean}> = ({t, skip}) => {
  if (!QA.on || skip) return null;
  const B = QA.boxes; const bad: string[] = [];
  for (const b of B) {
    const [z0, z1] = ZONES[b.zone];
    if (b.y0 < z0 - 2 || b.y1 > z1 + 2) bad.push(`ZONE ${b.id} (${b.zone}) y ${Math.round(b.y0)}–${Math.round(b.y1)}`);
    if (b.x0 < 28 || b.x1 > W - 28) bad.push(`EDGE ${b.id} x ${Math.round(b.x0)}–${Math.round(b.x1)}`);
  }
  for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
    const a = B[i], b = B[j]; if (a.group === b.group) continue;
    const ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), oy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
    if (ox > 8 && oy > 8) bad.push(`OVERLAP ${a.id} × ${b.id}`);
  }
  if (bad.length) console.warn(`QA t=${t.toFixed(2)} ${bad.join(' | ')}`);
  return <AbsoluteFill style={{pointerEvents: 'none'}}>{B.map((b, i) => <div data-qa="text:o91" key={i} style={{position: 'absolute', left: b.x0, top: b.y0, width: b.x1 - b.x0, height: b.y1 - b.y0,
    outline: `2px dashed ${bad.some((s) => s.includes(b.id)) ? '#ff3b3b' : 'rgba(120,255,160,.5)'}`}} />)}</AbsoluteFill>;
};

// =====================================================================================
// page: background, chrome, captions, end card
// =====================================================================================
export const Defs = () => (
  <defs>
    <radialGradient id="kHaloW"><stop offset="0" stopColor={GOLDL} stopOpacity={0.55} /><stop offset="0.35" stopColor={GOLDL} stopOpacity={0.16} /><stop offset="1" stopColor={GOLDL} stopOpacity={0} /></radialGradient>
    <linearGradient id="kGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8e4ad" /><stop offset="0.55" stopColor="#dcae57" /><stop offset="1" stopColor="#a87a2c" /></linearGradient>
    <linearGradient id="kRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ec8a74" /><stop offset="1" stopColor="#b0442f" /></linearGradient>
    <linearGradient id="kGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2a4170" /><stop offset="0.6" stopColor="#14223f" /><stop offset="1" stopColor="#0a1325" /></linearGradient>
    <linearGradient id="kLit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#f3d590" /></linearGradient>
    <linearGradient id="kSlate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dbe4f2" /><stop offset="0.55" stopColor="#a9bad6" /><stop offset="1" stopColor="#71849f" /></linearGradient>
    <linearGradient id="kSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2d9b6" /><stop offset="0.55" stopColor="#d9b48a" /><stop offset="1" stopColor="#a9805a" /></linearGradient>
    <linearGradient id="kWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c99a55" /><stop offset="1" stopColor="#7d5524" /></linearGradient>
    <linearGradient id="kCloth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a5878" /><stop offset="0.6" stopColor="#2a3550" /><stop offset="1" stopColor="#161e33" /></linearGradient>
    <linearGradient id="kSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9a6c3a" /><stop offset="1" stopColor="#4a3018" /></linearGradient>
    <filter id="kGrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" /><feColorMatrix type="saturate" values="0" /></filter>
  </defs>
);
export const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}><Defs />{children}</svg>
);
export const goldText: React.CSSProperties = {background: 'linear-gradient(180deg,#f8e4ad 0%,#e3b862 48%,#b4832f 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'};

export const Background: React.FC<{t: number; dim?: number}> = ({t, dim = 0}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${INK} 0%, ${NAVY} 46%, ${INK} 100%)`}}>
    <div data-qa="text:o120" style={{position: 'absolute', left: -240, top: 420, width: 1560, height: 1100,
      background: 'radial-gradient(closest-side, rgba(40,62,104,.55) 0%, rgba(40,62,104,0) 100%)', opacity: 1 - 0.5 * dim}} />
    <div data-qa="text:o122" style={{position: 'absolute', left: -560, top: 1180, width: 2200, height: 1200,
      background: 'radial-gradient(closest-side, rgba(222,166,82,.30) 0%, rgba(222,166,82,.10) 45%, rgba(222,166,82,0) 100%)', opacity: (1 - 0.75 * dim) * (0.9 + 0.1 * Math.sin(t * 0.6))}} />
    <Svg><rect width={W} height={H} filter="url(#kGrain)" opacity={0.045} /></Svg>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 48%, rgba(7,12,23,0) 52%, rgba(4,7,14,.78) 100%)'}} />
  </AbsoluteFill>
);
// Growth sprint 10 Dec 2026: no name header, series line or progress bar inside the reel (the study: 34 of 46 of our reels opened on a
// brand label, 1 of 24 winners and 0 of 8 controls do). The brand stays on the end card only (EndCard passes brand).
export const Chrome: React.FC<{n: number; t: number; vend: number; bar?: boolean; brand?: boolean}> = ({n, t, vend, bar = true, brand = false}) => !brand ? null : (
  <AbsoluteFill>
    <div data-qa="text:o132" style={{position: 'absolute', top: 236, width: W, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24}}>
      <div style={{width: 170, height: 1.5, background: `linear-gradient(90deg, ${GOLD}00, ${GOLD})`}} />
      <div style={{fontFamily: F.cinzelB, fontSize: 32, letterSpacing: 11, color: GOLD}}>YASSER FARES</div>
      <div style={{width: 170, height: 1.5, background: `linear-gradient(90deg, ${GOLD}, ${GOLD}00)`}} />
    </div>
    <div data-qa="text:o137" style={{position: 'absolute', top: 290, width: W, textAlign: 'center', fontFamily: F.cinzel, fontSize: 23, letterSpacing: 7, color: CREAM, opacity: 0.72}}>
      ONE WORD &nbsp;·&nbsp; {String(n).padStart(2, '0')} &nbsp;·&nbsp; FROM THE MIRROR</div>
    {bar && <div data-qa="text:o139" style={{position: 'absolute', top: 1512, left: 160, width: W - 320, height: 2, background: 'rgba(201,164,87,.18)', borderRadius: 2}}>
      <div style={{width: `${clamp(t / vend) * 100}%`, height: 2, background: GOLDL, borderRadius: 2}} /></div>}
  </AbsoluteFill>
);

const rowsOf = (ws: Word[], key: string): Word[][] => {
  const L = (w: string) => (w === key ? 1.4 : 1) * w.length + 1; const tot = ws.reduce((s, w) => s + L(w[0]), 0);
  if (tot <= 21) return [ws];   // 15 Dec: one row only when short, so a line never reaches the Instagram button column (x > 945)
  let best = 1, bd = 1e9, acc = 0;
  for (let j = 1; j < ws.length; j++) {acc += L(ws[j - 1][0]); const d = Math.abs(acc - (tot - acc)); if (d < bd) {bd = d; best = j;}}
  return [ws.slice(0, best), ws.slice(best)];
};
/** one spoken line at a time, words rise on their timestamp, one gold key word */
export const Captions: React.FC<{t: number; LINES: Line[]; vend: number; keys: Record<number, string>; from?: number; to?: number}> = ({t, LINES, vend, keys, from = 1, to}) => {
  const last = to ?? LINES.length - 1; const ST = LINES.map((l) => l.start);
  return <>{LINES.map((ln, i) => {
    if (i < from || i > last) return null;
    const nxt = i + 1 < LINES.length ? ST[i + 1] - 0.1 : vend - 0.05;
    const a = win(t, ST[i] - 0.12, nxt, 0.12, 0.16); if (a <= 0) return null;
    reg(`cap${i}`, 'cap', 'caption', 70, 1292, W - 70, 1492, a);
    return <div data-qa="text:o159" key={i} style={{position: 'absolute', top: 1290, left: 60, width: W - 120, height: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: a}}>
      {rowsOf(ln.words, keys[i]).map((r, ri) => {
        // 15 Dec: shrink a long row so it stays inside x 135-945 (clear of Instagram's button column); estimate in Cormorant em widths
        const est = r.reduce((a, [w]) => a + w.length * (w === keys[i] ? 88 * 0.56 : 62 * 0.53), 0) + 15 * (r.length - 1); const fz = Math.min(1, 800 / est);
        return <div key={ri} style={{display: 'flex', justifyContent: 'center', alignItems: 'baseline', columnGap: 15 * fz, height: 86}}>
        {r.map(([w, s], j) => {const p = k(t, s - 0.08, 0.28); const key = w === keys[i];
          return <span key={j} style={{fontFamily: key ? F.it : F.body, fontSize: (key ? 88 : 62) * fz, lineHeight: '86px', fontStyle: key ? 'italic' : 'normal', fontWeight: key ? 600 : 400,
            display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 16}px)`, ...(key ? {padding: '0.16em 0.22em 0.04em 0.08em', margin: '-0.16em -0.14em -0.04em -0.08em'} : {}),
            ...(key ? goldText : {color: CREAM}), filter: 'drop-shadow(0 3px 6px rgba(0,0,0,.6))'}}>{w}</span>;})}
      </div>;})}
    </div>;})}</>;
};

export const EndCard: React.FC<{t: number; vend: number; followAt: number; n: number}> = ({t, vend, followAt, n}) => {
  const te = t - vend; if (te < -0.25) return null;
  const a = clamp((te + 0.25) / 0.35), q = k(t, vend - 0.1, 0.8, outExpo), q2 = k(t, vend + 0.2, 0.7, outExpo), q3 = k(t, followAt - 0.1, 0.6, outExpo);
  const rv = (p: number, top: number, child: React.ReactNode) => <div data-qa="text:o172" style={{position: 'absolute', left: 0, top, width: W, textAlign: 'center', overflow: 'hidden', paddingBottom: 10}}>
    <div style={{transform: `translateY(${(1 - p) * 105}%)`, opacity: clamp(p * 1.6)}}>{child}</div></div>;
  return (
    <AbsoluteFill style={{opacity: a}}>
      <Background t={t} />
      <Chrome n={n} t={t} vend={vend} bar={false} brand />
      <div data-qa="text:o178" style={{position: 'absolute', left: CX - 420, top: 340, width: 840, height: 840, borderRadius: '50%', opacity: q, background: 'radial-gradient(circle, rgba(241,208,138,.22) 0%, rgba(241,208,138,0) 62%)'}} />
      <Img src={staticFile('img/the-mirror.jpg')} style={{position: 'absolute', height: 580, left: '50%', top: 380, borderRadius: 4,
        transform: `translateX(-50%) translateY(${(1 - q) * 30}px)`, opacity: q, boxShadow: '0 30px 70px rgba(0,0,0,.7), 0 0 0 1px rgba(241,208,138,.35)'}} />
      {rv(q2, 1000, <div style={{fontFamily: F.cinzelB, fontSize: 50, letterSpacing: '0.08em', ...goldText}}>ONE QUR'ANIC WORD A DAY</div>)}
      {rv(q3, 1084, <div style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>Follow for tomorrow's.</div>)}
      <div data-qa="text:o183" style={{position: 'absolute', top: 1200, width: W, textAlign: 'center', fontFamily: F.plex, fontSize: 36, letterSpacing: 1, color: CREAM, opacity: 0.8 * q2}}>yasserfares.com</div>
    </AbsoluteFill>
  );
};

// =====================================================================================
// type: headlines, measured strike, stamp, tag
// =====================================================================================
/** a strike that sits on the exact box of its children (no rotation); fontSize sets the bar thickness */
export const Struck: React.FC<{p: number; size: number; c?: string; children: React.ReactNode}> = ({p, size, c = RED, children}) => (
  <span style={{position: 'relative', display: 'inline-block', fontSize: size, lineHeight: 1}}>{children}
    {p > 0 && <span style={{position: 'absolute', left: '-0.06em', top: '50%', height: '0.1em', marginTop: '-0.07em', width: `calc(${clamp(p)} * (100% + 0.12em))`,
      borderRadius: '0.05em', background: c, boxShadow: '0 3px 10px rgba(0,0,0,.45)'}} />}
  </span>
);
/** per-letter masked rise; the trailing letter-space is cancelled so the box ends at the last glyph */
const KType: React.FC<{text: string; t: number; tin: number; size: number; color: React.CSSProperties; ls?: number}> = ({text, t, tin, size, color, ls = 0.06}) => {
  const chars = Array.from(text); const track = 1 - outQuint((t - tin) / 0.8); const L = ls + 0.08 * track;
  return <span style={{display: 'inline-block', whiteSpace: 'pre', fontFamily: F.cinzelB, fontSize: size, lineHeight: 1.18, letterSpacing: `${L}em`, marginRight: `${-L}em`}}>
    {chars.map((c, i) => {const pin = outQuint((t - tin - i * 0.022) / 0.5);
      return <span key={i} style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', padding: '0.12em 0.2em 0.2em', margin: '-0.12em -0.2em -0.2em'}}>
        <span style={{display: 'inline-block', transform: `translateY(${(1 - pin) * 130}%)`, opacity: clamp(pin * 1.4), ...color}}>{c === ' ' ? ' ' : c}</span></span>;})}
  </span>;
};
export type HeadLine = {text: string; big?: boolean; c?: 'gold' | 'cream' | 'red' | 'slate'; strike?: number; italic?: boolean; at?: number};
const COL = {gold: goldText, cream: {color: CREAM}, red: {color: RED}, slate: {color: SLATE}};
const fitSize = (text: string, size: number, italic?: boolean) => {const w = text.length * size * (italic ? 0.42 : 0.8); return w > 960 ? size * 960 / w : size;};
/** the headline block: 1–2 lines, enters at tin, lifts out fully by tout. Small line 60, big line 98 (auto-fit to 960 px). */
export const Head: React.FC<{t: number; id: string; lines: HeadLine[]; tin: number; tout?: number; y?: number; zone?: 'head' | 'free'}> = ({t, id, lines, tin, tout = 1e9, y = 392, zone = 'head'}) => {
  if (t < tin - 0.05 || t > tout + 0.02) return null;
  const out = gone(t, tout); let yy = y;
  const rows = lines.map((l, i) => {const size = fitSize(l.text, l.big ? 98 : 60, l.italic); const top = yy; yy += size * (l.italic ? 1.3 : 1.25); return {l, i, size, top, at: l.at ?? tin + 0.12 * i};});
  reg(`head-${id}`, `head-${id}`, zone, 80, y - 6, W - 80, yy, 1 - out);
  return <div data-qa="text:o216" style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: 1 - out, transform: `translateY(${-36 * out}px)`}}>
    {rows.map(({l, i, size, top, at}) => t < at - 0.05 ? null : <div data-qa="text:o217" key={i} style={{position: 'absolute', left: 0, top, width: W, textAlign: 'center', filter: 'drop-shadow(0 6px 18px rgba(0,0,0,.55))'}}>
      {l.italic
        ? <span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: size, color: CREAM, opacity: outQuint((t - at) / 0.45), display: 'inline-block',
            transform: `translateY(${(1 - outQuint((t - at) / 0.45)) * 18}px)`}}>{l.text}</span>
        : <Struck p={l.strike !== undefined ? outQuint((t - l.strike) / 0.3) : 0} size={size}>
            <KType text={l.text} t={t} tin={at} size={size} color={COL[l.c ?? (l.big ? 'gold' : 'cream')]} /></Struck>}
    </div>)}
  </div>;
};
/** a rubber stamp that thumps in (gold or red) */
export const Stamp: React.FC<{x: number; y: number; t: number; t0: number; text: string; gold?: boolean; size?: number; rot?: number; o?: number}> = ({x, y, t, t0, text, gold, size = 64, rot = -7, o = 1}) => {
  const p = pop(t, t0); if (p <= 0 || o <= 0) return null;
  const w = text.length * size * 0.82 + 80, h = size * 1.6;
  reg(`stamp-${text}`, `stamp-${text}`, 'stage', x - w / 2, y - h / 2, x + w / 2, y + h / 2, o);
  return <div data-qa="text:o231" style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(p * 3) * o,
    transform: `rotate(${rot}deg) scale(${1.45 - 0.45 * Math.min(1.04, p)})`}}>
    <div style={{padding: '8px 30px', border: `7px solid ${gold ? GOLDL : RED}`, borderRadius: 16, fontFamily: F.cinzelB, fontSize: size, letterSpacing: '0.08em',
      color: RED, background: gold ? 'rgba(30,26,14,.75)' : 'rgba(40,14,14,.75)', boxShadow: '0 12px 30px rgba(0,0,0,.5)'}}><span style={gold ? {...goldText, padding: '0 0.1em'} : {}}>{text}</span></div>
  </div>;
};
/** a small Cinzel label under an object */
export const Tag: React.FC<{x: number; y: number; o: number; text: string; c?: string; size?: number; group?: string; zone?: 'stage' | 'free'}> = ({x, y, o, text, c = GOLDL, size = 30, group, zone = 'stage'}) => {
  if (o <= 0) return null; const w = text.length * size * 0.95 + 20;
  reg(`tag-${text}`, group ?? `tag-${text}`, zone, x - w / 2, y, x + w / 2, y + size * 1.3, o);
  return <div data-qa="text:o241" style={{position: 'absolute', left: x - w / 2, top: y, width: w, textAlign: 'center', fontFamily: F.cinzelB, fontSize: size, letterSpacing: '0.18em', color: c,
    opacity: clamp(o), transform: `translateY(${(1 - clamp(o)) * 12}px)`, whiteSpace: 'nowrap'}}>{text}</div>;
};
/** the episode's Arabic word, large, with its glow */
export const ArabicWord: React.FC<{word: string; y: number; size: number; o?: number; zoom?: number}> = ({word, y, size, o = 1, zoom = 0}) => {
  if (o <= 0) return null;
  reg('arabic', 'arabic', 'free', CX - size * 1.6, y + size * 0.15, CX + size * 1.6, y + size * 1.4, o);
  return <div style={{opacity: o}}>
    <div data-qa="text:o249" style={{position: 'absolute', left: CX - size * 1.6, top: y + size * 0.75 - size * 1.6, width: size * 3.2, height: size * 3.2, borderRadius: '50%',
      background: 'radial-gradient(closest-side, rgba(241,208,138,.30), rgba(241,208,138,.08) 55%, rgba(241,208,138,0))'}} />
    <div data-qa="text:o251" dir="rtl" lang="ar" style={{position: 'absolute', left: 0, top: y, width: W, height: size * 1.5, textAlign: 'center', fontFamily: F.arw, fontSize: size, lineHeight: `${size * 1.5}px`,
      color: '#efc874', transform: `scale(${1 + 0.1 * zoom})`, transformOrigin: '50% 60%', textShadow: `0 10px 30px rgba(0,0,0,.55), 0 0 ${60 + 40 * zoom}px rgba(241,208,138,.4)`}}>{word}</div>
  </div>;
};

// =====================================================================================
// the slot strip: one transition grammar
// =====================================================================================
const SLOT_W = 1180;
/** camera position along the strip (float slot index) and the dip while gliding */
export const stripAt = (t: number, bounds: number[]) => {
  let pos = 0, moving = false;
  for (const b of bounds) {const p = inOut((t - (b - 0.34)) / 0.5); pos += p; if (p > 0.001 && p < 0.999) moving = true;}
  const frac = pos - Math.floor(pos);
  return {pos, moving, scale: 1 - 0.045 * Math.sin(Math.PI * frac)};
};
/** renders each slot that is in view; a slot is a full-width page (content between 380 and 1265) */
export const Strip: React.FC<{t: number; bounds: number[]; slots: React.FC<{t: number}>[]}> = ({t, bounds, slots}) => {
  const {pos, scale, moving} = stripAt(t, bounds);
  return <AbsoluteFill style={{clipPath: 'inset(372px 0 640px 0)'}}>
    {slots.map((S, i) => {
      const d = i - pos; if (Math.abs(d) > (moving ? 1.02 : 0.5)) return null;   // at rest only the current page exists
      QA.slotDx = 0; QA.still = !moving;
      return <AbsoluteFill key={i} style={{transform: `translateX(${d * SLOT_W * scale}px) scale(${scale})`, transformOrigin: `${CX}px 960px`}}><S t={t} /></AbsoluteFill>;
    })}
  </AbsoluteFill>;
};
export const stripMoving = (t: number, bounds: number[]) => stripAt(t, bounds).moving;

// =====================================================================================
// templates
// =====================================================================================
/** a glass card (fixed look) */
export const Card: React.FC<{x: number; y: number; w: number; h: number; o: number; lit?: number; dim?: number; children?: React.ReactNode}> = ({x, y, w, h, o, lit = 0, dim = 0, children}) => o <= 0 ? null : (
  <div data-qa="text:o285" style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: clamp(o * 2) * (1 - 0.45 * dim), transform: `scale(${Math.min(1.03, 0.85 + 0.15 * o) + 0.02 * lit})`, borderRadius: 28,
    background: `linear-gradient(160deg, rgba(36,52,86,${0.55 + 0.2 * lit}), rgba(10,17,32,.78))`,
    boxShadow: `inset 0 0 0 2px rgba(241,208,138,${0.25 + 0.55 * lit}), 0 24px 50px rgba(0,0,0,.45), 0 0 ${50 * lit}px rgba(241,208,138,${0.18 * lit})`}}>
    {children}
  </div>
);
export type CardSpec = {label: string; prop: (s: number, lit: number) => React.ReactNode; tin: number; lit?: [number, number]; mark?: 'check' | 'x' | 'ban'; markAt?: number; dimAfterMark?: boolean};
/** two cards side by side (fixed geometry). Optional OR badge between them. */
export const TwoCards: React.FC<{t: number; a: CardSpec; b: CardSpec; or?: number; orText?: string; y?: number; h?: number}> = ({t, a, b, or, orText = 'OR', y = 790, h = 440}) => {
  const one = (c: CardSpec, x: number, id: string) => {
    const p = pop(t, c.tin); if (p <= 0) return null;
    const lit = c.lit ? win(t, c.lit[0], c.lit[1], 0.15, 0.25) : 0; const mk = c.markAt !== undefined ? outQuint((t - c.markAt) / 0.35) : 0;
    reg(`card-${id}`, `card-${id}`, 'stage', x, y, x + 420, y + h, p);
    return <React.Fragment key={id}>
      <Card x={x} y={y} w={420} h={h} o={p} lit={lit} dim={c.dimAfterMark && c.mark !== 'check' ? mk : 0}>
        <div data-qa="text:o300" style={{position: 'absolute', left: 0, top: 0, width: 420, height: h - 110, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{position: 'relative', width: 0, height: 0}}>{c.prop(SIZE.M, lit)}</div></div>
        <div data-qa="text:o302" style={{position: 'absolute', top: h - 92, width: 420, textAlign: 'center', fontFamily: F.cinzelB, fontSize: c.label.length > 12 ? 30 : 36, letterSpacing: '0.08em', color: lit > 0.5 ? GOLDL : CREAM}}>{c.label}</div>
      </Card>
      {c.mark && <Mark kind={c.mark} x={x + 360} y={y + 60} size={c.mark === 'check' ? 72 : 80} p={mk} sw={12} />}
      {c.mark && c.mark !== 'check' && mk > 0 && <Mark kind={c.mark} x={x + 210} y={y + (h - 110) / 2} size={SIZE.M * 1.05} p={mk} sw={14} />}
    </React.Fragment>;
  };
  const orP = or !== undefined ? outQuint((t - or) / 0.3) : 0;
  return <>
    {one(a, 70, 'a')}{one(b, 590, 'b')}
    {orP > 0 && <div data-qa="text:o311" style={{position: 'absolute', left: CX - 40, top: y + h / 2 - 40, width: 80, height: 80, borderRadius: '50%', opacity: orP, display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: NAVY, boxShadow: `inset 0 0 0 3px ${GOLD}`, fontFamily: F.cinzelB, fontSize: 30, color: GOLDL}}>{orText === '≠'
      ? <svg width={44} height={44} viewBox="-22 -22 44 44"><path d="M -14 -6 L 14 -6 M -14 6 L 14 6 M 8 -16 L -8 16" stroke={RED} strokeWidth={5} strokeLinecap="round" /></svg>
      : orText === '→' ? <svg width={46} height={40} viewBox="-23 -20 46 40"><path d="M -16 0 L 10 0 M 2 -11 L 15 0 L 2 11" stroke={GOLDL} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg> : orText}</div>}
  </>;
};
export type RowSpec = {ok: string; okProp: (s: number) => React.ReactNode; okAt: number; no: string; noProp: (s: number) => React.ReactNode; noAt: number; fs?: number};
/** a ✓ | ✗ ladder: each row is a gold card (ticked when said) beside a red-crossed card (struck when said) */
export const Ladder: React.FC<{t: number; rows: RowSpec[]; y0?: number}> = ({t, rows, y0 = 740}) => <>
  {rows.map((r, j) => {
    const y = y0 + j * 262; const pOk = pop(t, r.okAt - 0.3), okP = outQuint((t - r.okAt - 0.05) / 0.3), pNo = pop(t, r.noAt - 0.35), xP = outQuint((t - r.noAt - 0.02) / 0.3);
    const cell = (x: number, p: number, lit: number, dim: number, prop: React.ReactNode, label: React.ReactNode, id: string) => {
      if (p <= 0) return null; reg(`row${j}${id}`, `row${j}${id}`, 'stage', x, y, x + 440, y + 220, p);
      return <Card x={x} y={y} w={440} h={220} o={p} lit={lit} dim={dim}>
        <div data-qa="text:o325" style={{position: 'absolute', left: 92, top: 110, width: 0, height: 0}}>{prop}</div>
        <div data-qa="text:o326" style={{position: 'absolute', left: 178, top: 0, height: 220, display: 'flex', alignItems: 'center', fontFamily: F.cinzelB, fontSize: r.fs ?? 40, letterSpacing: '0.06em', color: lit > 0.5 ? GOLDL : CREAM}}>{label}</div>
      </Card>;
    };
    return <React.Fragment key={j}>
      {cell(60, pOk, okP, 0, r.okProp(SIZE.S), r.ok, 'ok')}
      {pOk > 0 && <Mark kind="check" x={460} y={y + 44} size={60} p={okP} sw={11} />}
      {cell(580, pNo, 0, xP, r.noProp(SIZE.S), <Struck p={xP} size={r.fs ?? 40}><span style={{letterSpacing: '0.06em', marginRight: '-0.06em'}}>{r.no}</span></Struck>, 'no')}
      {pNo > 0 && <Mark kind="x" x={980} y={y + 44} size={56} p={xP} sw={11} />}
    </React.Fragment>;
  })}
</>;
/** the verse card (Qur'anic text from excerpts.json only) */
export const VerseCard: React.FC<{t: number; t0: number; t1: number; refTxt: string; ar: string; en: string[]; hlT?: [number, number][]; fs?: number}> = ({t, t0, t1, refTxt, ar, en, hlT = [], fs = 50}) => {
  const a = win(t, t0, t1, 0.15, 0.2); if (a <= 0) return null;
  const s = k(t, t0, 0.45, outExpo); const words = ar.split(' ');
  reg('verse', 'verse', 'card', 96, 384, 984, 384 + 300, a);
  return <div data-qa="text:o342" style={{position: 'absolute', top: 384, left: 96, width: 888, opacity: a, transform: `translateY(${(1 - s) * 20}px)`,
    background: 'linear-gradient(180deg,#f6eedc,#ece0c4)', borderRadius: 14, padding: '20px 34px 22px', textAlign: 'center',
    boxShadow: `inset 0 0 0 1.5px ${GOLD}, inset 0 0 0 7px #f3e9d3, inset 0 0 0 8px ${GOLD}77, 0 26px 60px rgba(0,0,0,.55)`}}>
    <div style={{fontFamily: F.cinzelB, fontSize: 22, letterSpacing: 6, color: BROWN}}>{refTxt}</div>
    <div dir="rtl" lang="ar" style={{fontFamily: F.quran, fontSize: fs, lineHeight: `${fs * 1.9}px`, color: NAVY, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', columnGap: 14}}>
      <span style={{color: BROWN}}>{'﴿'}</span>
      {words.map((w, j) => {const p = k(t, t0 + 0.2 + 0.08 * j, 0.4);
        if (w === '|') return <span key={j} style={{display: 'inline-block', opacity: p, color: BROWN, fontFamily: F.ar, fontSize: fs * 0.6}}>{'۝'}</span>;
        const lit = hlT.some(([jj, tt]) => jj === j && t >= tt);
        return <span key={j} style={{display: 'inline-block', opacity: p, color: lit ? '#a06a0c' : NAVY}}>{w}</span>;})}
      <span style={{color: BROWN}}>{'﴾'}</span>
    </div>
    <div style={{fontFamily: F.it, fontSize: 34, lineHeight: 1.22, color: '#2c3550', marginTop: 10}}>{en.map((l, i) => <div key={i}>{l}</div>)}</div>
  </div>;
};
/** a big centred title for "the hard part" */
export const TitleCard: React.FC<{t: number; text: string; tin: number; tout: number}> = ({t, text, tin, tout}) =>
  <Head t={t} id="title" lines={[{text, big: true}]} tin={tin} tout={tout} y={760} zone="free" />;

// =====================================================================================
// props: one drawing style (filled gold gradient, dark outline 4 px at M, highlight), centred on (x, y), size s ≈ height
// =====================================================================================
const P: React.FC<{x: number; y: number; s: number; o?: number; rot?: number; glow?: number; children: React.ReactNode; vb?: number}> = ({x, y, s, o = 1, rot = 0, glow = 0, children, vb = 200}) => o <= 0 ? null :
  <svg width={s} height={s} viewBox={`${-vb / 2} ${-vb / 2} ${vb} ${vb}`} style={{position: 'absolute', left: x - s / 2, top: y - s / 2, overflow: 'visible', opacity: o, transform: rot ? `rotate(${rot}deg)` : undefined,
    filter: glow > 0 ? `drop-shadow(0 0 ${16 * glow}px rgba(241,208,138,${0.7 * glow})) drop-shadow(0 10px 16px rgba(0,0,0,.45))` : 'drop-shadow(0 10px 16px rgba(0,0,0,.45))'}}><Defs />{children}</svg>;

/** a person: a point of light (warm = gold, cool = slate) */
export const Orb: React.FC<{x: number; y: number; r?: number; o?: number; warm?: boolean; id?: string}> = ({x, y, r = 22, o = 1, warm = true, id}) => {
  if (o <= 0) return null; if (id) reg(id, id, 'stage', x - r * 1.6, y - r * 1.6, x + r * 1.6, y + r * 1.6, o);
  return <>
    <div data-qa="text:o372" style={{position: 'absolute', left: x - r * 6, top: y - r * 6, width: r * 12, height: r * 12, borderRadius: '50%', opacity: o,
      background: `radial-gradient(closest-side, ${warm ? 'rgba(241,208,138,.45)' : 'rgba(159,178,208,.42)'}, rgba(241,208,138,0))`}} />
    <div data-qa="text:o374" style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', opacity: o,
      background: warm ? 'radial-gradient(circle at 35% 35%, #fff, #f6e2b0 45%, #e0b562 100%)' : 'radial-gradient(circle at 35% 35%, #fff, #c9d6ea 50%, #8ea3c4 100%)',
      boxShadow: warm ? '0 0 18px rgba(241,208,138,.8)' : '0 0 16px rgba(159,178,208,.7)'}} />
  </>;
};
export const Heart: React.FC<{x: number; y: number; s: number; o?: number; glow?: number}> = ({x, y, s, o = 1, glow = 0.4}) => (
  <P x={x} y={y} s={s} o={o} glow={glow}>
    <path d="M 0 70 C -95 10 -98 -66 -46 -76 C -18 -81 -4 -62 0 -44 C 4 -62 18 -81 46 -76 C 98 -66 95 10 0 70 Z" fill="url(#kGold)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -52 -52 C -70 -38 -66 -16 -54 -2" stroke="#fff6dc" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
  </P>
);
export const Bulb: React.FC<{x: number; y: number; s: number; lit?: number; o?: number}> = ({x, y, s, lit = 0, o = 1}) => (
  <P x={x} y={y} s={s} o={o} glow={lit}>
    {lit > 0 && [0, 1, 2, 3, 4].map((i) => {const a = (-150 + i * 30) * Math.PI / 180; return <line key={i} x1={Math.cos(a) * 72} y1={-22 + Math.sin(a) * 72} x2={Math.cos(a) * (72 + 20 * lit)} y2={-22 + Math.sin(a) * (72 + 20 * lit)}
      stroke={GOLDL} strokeWidth={9} strokeLinecap="round" opacity={lit} />;})}
    <path d="M -50 -22 C -50 -78 50 -78 50 -22 C 50 6 30 20 26 42 L -26 42 C -30 20 -50 6 -50 -22 Z" fill={lit > 0.5 ? 'url(#kLit)' : 'url(#kGlass)'} stroke={GOLDL} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -14 40 L -14 6 C -14 -10 14 -10 14 6 L 14 40" stroke={lit > 0.5 ? BROWN : GOLD} strokeWidth={5} fill="none" />
    <rect x={-30} y={44} width={60} height={14} rx={5} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
    <rect x={-26} y={58} width={52} height={14} rx={5} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
    <path d="M -12 74 L 12 74 L 6 84 L -6 84 Z" fill={BROWN} />
    <path d="M -30 -46 C -38 -34 -38 -22 -34 -12" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.45} />
  </P>
);
export const Padlock: React.FC<{x: number; y: number; s: number; o?: number; red?: boolean; rot?: number}> = ({x, y, s, o = 1, red = true, rot = 0}) => (
  <P x={x} y={y} s={s} o={o} rot={rot}>
    <path d="M -38 -6 L -38 -40 C -38 -88 38 -88 38 -40 L 38 -6" stroke={red ? '#c9cdd6' : GOLDL} strokeWidth={16} fill="none" strokeLinecap="round" />
    <rect x={-62} y={-12} width={124} height={98} rx={18} fill={red ? 'url(#kRed)' : 'url(#kGold)'} stroke={OUT} strokeWidth={5} />
    <circle cx={0} cy={26} r={13} fill={OUT} /><rect x={-5} y={30} width={10} height={28} rx={4} fill={OUT} />
    <path d="M -50 0 L 50 0" stroke="#fff" strokeWidth={5} opacity={0.25} />
  </P>
);
/** a speech bubble; tone 'slate' = the other side's voice, flip mirrors the tail (ep20 added tone and flip) */
export const Bubble: React.FC<{x: number; y: number; s: number; o?: number; glow?: number; tone?: 'gold' | 'slate'; flip?: boolean}> = ({x, y, s, o = 1, glow = 0.3, tone = 'gold', flip}) => (
  <P x={x} y={y} s={s} o={o} glow={glow}>
    <path d="M -80 -56 Q -80 -76 -60 -76 L 60 -76 Q 80 -76 80 -56 L 80 22 Q 80 42 60 42 L -14 42 L -46 74 L -42 42 L -60 42 Q -80 42 -80 22 Z" fill={tone === 'slate' ? 'url(#kSlate)' : 'url(#kGold)'} stroke={OUT} strokeWidth={5} strokeLinejoin="round"
      transform={flip ? 'scale(-1 1)' : undefined} />
    {[-36, 0, 36].map((cx) => <circle key={cx} cx={cx} cy={-16} r={11} fill={OUT} />)}
    <path d="M -62 -58 L 20 -58" stroke="#fff6dc" strokeWidth={7} strokeLinecap="round" opacity={0.6} />
  </P>
);
export const Lantern: React.FC<{x: number; y: number; s: number; o?: number; lit?: number}> = ({x, y, s, o = 1, lit = 1}) => (
  <P x={x} y={y} s={s} o={o} glow={lit}>
    <circle cx={0} cy={-6} r={86} fill="url(#kHaloW)" opacity={lit} />
    <path d="M -14 -92 A 14 14 0 1 1 14 -92" stroke={GOLDL} strokeWidth={7} fill="none" />
    <path d="M -34 -66 L 34 -66 L 24 -80 L -24 -80 Z" fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
    <path d="M -40 -64 L 40 -64 L 34 54 L -34 54 Z" fill={lit > 0.5 ? 'url(#kLit)' : 'url(#kGlass)'} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 0 -64 L 0 54 M -38 -4 L 38 -4" stroke={GOLD} strokeWidth={6} />
    <rect x={-46} y={54} width={92} height={22} rx={6} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
  </P>
);
export const Magnifier: React.FC<{x: number; y: number; s: number; o?: number; rot?: number}> = ({x, y, s, o = 1, rot = 0}) => (
  <P x={x} y={y} s={s} o={o} rot={rot} glow={0.5}>
    <rect x={30} y={30} width={26} height={74} rx={10} transform="rotate(-45 43 67)" fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
    <circle cx={-14} cy={-14} r={52} fill="rgba(241,208,138,.12)" stroke="url(#kGold)" strokeWidth={14} />
    <circle cx={-14} cy={-14} r={52} fill="none" stroke={OUT} strokeWidth={2} />
    <path d="M -46 -30 C -40 -46 -28 -54 -14 -56" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
  </P>
);
/** a coiled rope (used as a small "force / control" sign) */
export const Coil: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => (
  <P x={x} y={y} s={s} o={o}>
    {[0, 1, 2].map((i) => <ellipse key={i} cx={-8 + i * 8} cy={-6 + i * 6} rx={62 - i * 6} ry={40 - i * 4} fill="none" stroke={SAND} strokeWidth={13} />)}
    {[0, 1, 2].map((i) => <ellipse key={`d${i}`} cx={-8 + i * 8} cy={-6 + i * 6} rx={62 - i * 6} ry={40 - i * 4} fill="none" stroke={BROWN} strokeWidth={13} strokeDasharray="5 9" opacity={0.6} />)}
    <path d="M 50 20 C 70 40 76 64 60 84" stroke={SAND} strokeWidth={13} fill="none" strokeLinecap="round" />
  </P>
);
/** viewfinder corners (for "a single moment" framing) */
export const Viewfinder: React.FC<{x: number; y: number; s: number; o?: number; c?: string}> = ({x, y, s, o = 1, c = CREAM}) => {
  if (o <= 0) return null; const h = s / 2, L = s * 0.22;
  return <Svg style={{opacity: o}}>{[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) =>
    <path key={i} d={`M ${x + sx * h} ${y + sy * (h - L)} L ${x + sx * h} ${y + sy * h} L ${x + sx * (h - L)} ${y + sy * h}`} stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
  </Svg>;
};
/** a solid arrow on a quadratic curve, drawn on with p (filled head) */
export const Arrow: React.FC<{x0: number; y0: number; cx: number; cy: number; x1: number; y1: number; p: number; c?: string; w?: number}> = ({x0, y0, cx, cy, x1, y1, p, c = GOLDL, w = 12}) => {
  if (p <= 0) return null;
  const q = (u: number) => [(1 - u) ** 2 * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) ** 2 * y0 + 2 * (1 - u) * u * cy + u * u * y1];
  const u = clamp(p), pts: string[] = [];
  for (let i = 0; i <= 40; i++) {const [x, y] = q((u * i) / 40); pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);}
  const [ex, ey] = q(u), [bx, by] = q(Math.max(0, u - 0.02)); const an = Math.atan2(ey - by, ex - bx); const hl = w * 3.2, hw = w * 2.2;
  const tip = [ex + Math.cos(an) * hl * 0.55, ey + Math.sin(an) * hl * 0.55];
  const l = [ex - Math.cos(an) * hl * 0.45 + Math.cos(an + Math.PI / 2) * hw, ey - Math.sin(an) * hl * 0.45 + Math.sin(an + Math.PI / 2) * hw];
  const r = [ex - Math.cos(an) * hl * 0.45 - Math.cos(an + Math.PI / 2) * hw, ey - Math.sin(an) * hl * 0.45 - Math.sin(an + Math.PI / 2) * hw];
  return <Svg style={{filter: 'drop-shadow(0 0 10px rgba(241,208,138,.4))'}}>
    <polyline points={pts.join(' ')} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M ${tip[0]} ${tip[1]} L ${l[0]} ${l[1]} L ${r[0]} ${r[1]} Z`} fill={c} stroke={c} strokeWidth={3} strokeLinejoin="round" opacity={clamp(u * 4)} />
  </Svg>;
};
/** the signpost: a gold post with one arm (label on the arm); rot = arm angle. Drawn in its own small SVG (a full-frame SVG
 *  with a filter inside a scaled card dropped frames in Chrome on 1 Dec 2026). */
export const Signpost: React.FC<{x: number; y: number; s?: number; p?: number; o?: number; label?: string; rot?: number; glow?: number; id?: string}> =
  ({x, y, s = 1, p = 1, o = 1, label = 'TRUTH', rot = -10, glow = 0, id}) => {
  if (p <= 0.001 || o <= 0) return null;
  const sc = s * Math.min(1.05, p); const VX = -90, VY = -470, VW = 400, VH = 490;
  if (id) reg(id, id, 'stage', x - 60 * s, y - 360 * s, x + 270 * s, y + 12 * s, o);
  return <svg width={VW * sc} height={VH * sc} viewBox={`${VX} ${VY} ${VW} ${VH}`} style={{position: 'absolute', left: x + VX * sc, top: y + VY * sc, overflow: 'visible',
    opacity: o * clamp(p * 2), filter: glow > 0 ? `drop-shadow(0 0 ${22 * glow}px rgba(241,208,138,${0.7 * glow}))` : 'drop-shadow(0 14px 22px rgba(0,0,0,.5))'}}>
    <Defs />
    <ellipse cx={0} cy={4} rx={70} ry={12} fill="rgba(0,0,0,.35)" />
    <path d="M -46 6 C -40 -14 40 -14 46 6 Z" fill="#3a3324" stroke={GOLD} strokeWidth={3} />
    <rect x={-11} y={-330} width={22} height={334} rx={5} fill="url(#kGold)" stroke={OUT} strokeWidth={3} />
    <circle cx={0} cy={-336} r={13} fill="url(#kGold)" stroke={OUT} strokeWidth={3} />
    <g transform={`translate(0 -270) rotate(${rot})`}>
      <path d="M 4 -42 H 210 L 262 0 L 210 42 H 4 Z" fill="url(#kGold)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 16 -30 H 204 L 244 0 L 204 30 H 16 Z" fill="none" stroke="#fff3cf" strokeWidth={2} opacity={0.6} />
      <circle cx={22} cy={0} r={5} fill={OUT} />
      <text x={124} y={12} textAnchor="middle" style={{fontFamily: F.cinzelB, fontSize: label.length > 6 ? 30 : 34, letterSpacing: '0.08em', fill: INK}}>{label}</text>
    </g>
  </svg>;
};
/** a rope thrown from the left edge with its loop around a target (control) */
export const Rope: React.FC<{x1: number; y1: number; p: number; t: number; red?: number; o?: number; fall?: number; snap?: number}> = ({x1, y1, p, t, red = 0, o = 1, fall = 0, snap = 0}) => {
  if (p <= 0 || o <= 0) return null;
  const sw = Math.sin(t * 5.2) * 9 * (1 - red);
  const d = `M -40 1240 C 180 1300 300 ${y1 - 220} ${x1 - 150} ${y1 - 30 + sw} S ${x1 - 76} ${y1 - 4 + sw * 0.5} ${x1 - 58} ${y1}`;
  const loop = `M ${x1 - 58} ${y1} A 58 46 0 1 1 ${x1 - 57.9} ${y1 + 1}`;
  const c = red > 0.5 ? RED : SAND; const pr = clamp(p * 1.25), pl = clamp((p - 0.7) / 0.3);
  return <Svg style={{opacity: o, transform: `translateY(${fall * 240}px) rotate(${fall * 7}deg)`, transformOrigin: `${x1}px ${y1}px`, filter: 'drop-shadow(0 8px 14px rgba(0,0,0,.5))'}}>
    <g style={{clipPath: snap > 0 ? `inset(0 ${snap * 60}% 0 0)` : undefined}}>
      <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pr} stroke={c} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={d} pathLength={1} strokeDasharray="0.012 0.018" stroke={red > 0.5 ? '#7a2a22' : BROWN} strokeWidth={14} fill="none" opacity={pr >= 1 ? 0.7 : 0} />
    </g>
    {pl > 0 && <g transform={`rotate(${sw * 0.6} ${x1} ${y1})`} opacity={1 - snap}>
      <path d={loop} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pl} stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" />
    </g>}
  </Svg>;
};

// ---------- the valley road to the lamp of TRUTH (for "journey" scenes) ----------
export const RC = (u: number) => {const y = 1250 - 520 * Math.pow(u, 0.82), x = 540 + 190 * Math.sin(u * 7.2 + 0.4) * (1 - u) ** 1.1, w = 46 * (1 - u) ** 1.6 + 3; return [x, y, w];};
const ROADPOLY = (() => {const L: string[] = [], R: string[] = [];
  for (let i = 0; i <= 80; i++) {const u = i / 80, [x, y, w] = RC(u), [x2, y2] = RC(Math.min(1, u + 0.01)), dx = x2 - x, dy = y2 - y, n = Math.hypot(dx, dy) || 1;
    L.push(`${(x - (dy / n) * w).toFixed(1)},${(y + (dx / n) * w).toFixed(1)}`); R.push(`${(x + (dy / n) * w).toFixed(1)},${(y - (dx / n) * w).toFixed(1)}`);}
  return 'M' + L.join(' L') + ' L' + R.reverse().join(' L') + ' Z';})();
const CENTRE = 'M' + new Array(81).fill(0).map((_, i) => {const [x, y] = RC(i / 80); return `${x.toFixed(1)},${y.toFixed(1)}`;}).join(' L');
export const LAMPU = [0.1, 0.22, 0.34, 0.46, 0.58, 0.69, 0.79, 0.88];
const hill = (y0: number, amp: number, f: number, ph: number) => {let d = `M -60 1300 L -60 ${y0}`; for (let x = -60; x <= 1140; x += 20) d += ` L ${x} ${(y0 - amp * Math.sin(x * f + ph) - amp * 0.4 * Math.sin(x * f * 2.7 + ph * 2)).toFixed(1)}`; return d + ' L 1140 1300 Z';};
export const VMASK = 'linear-gradient(180deg, rgba(0,0,0,0) 640px, #000 800px, #000 1160px, rgba(0,0,0,0) 1265px)';
export const Valley: React.FC<{lit?: number; road?: number; lamps?: (i: number) => number; truth?: number}> = ({lit = 1, road = 1, lamps = () => 0, truth = 1}) => {
  const [tx, ty] = RC(1);
  return <Svg>
    <rect x={-60} y={560} width={1200} height={260} fill="#14223f" opacity={0.3 * lit} />
    {new Array(34).fill(0).map((_, j) => <circle key={j} cx={(j * 263) % 1080} cy={600 + ((j * 97) % 150)} r={j % 5 ? 1.4 : 2.2} fill={CREAM} opacity={(0.25 + 0.35 * ((j * 13) % 7) / 7) * lit} />)}
    <circle cx={tx} cy={ty - 18} r={150} fill="url(#kHaloW)" opacity={truth} />
    <path d={hill(760, 24, 0.006, 1.2)} fill="#1f2f52" stroke="rgba(201,164,87,.28)" strokeWidth={2} opacity={lit} />
    <path d={hill(850, 30, 0.0045, 3.0)} fill="#182643" stroke="rgba(201,164,87,.22)" strokeWidth={2} opacity={lit} />
    <path d={hill(960, 36, 0.0038, 0.4)} fill="#121e37" stroke="rgba(201,164,87,.18)" strokeWidth={2} opacity={lit} />
    <path d={ROADPOLY} fill="#2b3a5e" opacity={0.9 * road} />
    <path d={ROADPOLY} fill={SAND} opacity={0.12 * road} />
    <path d={CENTRE} stroke={GOLDL} strokeWidth={2} fill="none" strokeDasharray="10 14" opacity={0.55 * road} />
    {LAMPU.map((u, i) => {const [x, y, w] = RC(u); const side = i % 2 ? 1 : -1; const s = 1.2 * (1 - u) ** 1.2 + 0.25; const lx = x + side * (w + 14 * (1 - u) + 4); const on = lamps(i);
      return <g key={i} opacity={road}>
        <line x1={lx} y1={y} x2={lx} y2={y - 24 * s} stroke={SLATE} strokeWidth={2.2 * s} opacity={0.6} />
        <circle cx={lx} cy={y - 24 * s} r={(6 * s + 2) * 5} fill="url(#kHaloW)" opacity={on} />
        <circle cx={lx} cy={y - 24 * s} r={6 * s + 2} fill={on > 0.5 ? '#fff6dc' : '#55607a'} />
      </g>;})}
    <g opacity={truth}>
      <line x1={tx} y1={ty} x2={tx} y2={ty - 30} stroke={GOLD} strokeWidth={4} />
      <rect x={tx - 16} y={ty - 66} width={32} height={38} rx={6} fill="#fff6dc" stroke={GOLD} strokeWidth={4} />
      <path d={`M ${tx - 20} ${ty - 66} L ${tx} ${ty - 82} L ${tx + 20} ${ty - 66} Z`} fill="url(#kGold)" />
    </g>
  </Svg>;
};


// =====================================================================================
// props added for ep14 (uswah, 2 Dec 2026), same style: filled gradient, dark outline, highlight
// =====================================================================================
/** a house; roof = gable | flat | vault, tone = gold | slate | sand (different communities without any religious symbol) */
export const House: React.FC<{x: number; y: number; s: number; o?: number; roof?: 'gable' | 'flat' | 'vault'; tone?: 'gold' | 'slate' | 'sand'; lit?: number; glow?: number}> =
  ({x, y, s, o = 1, roof = 'gable', tone = 'gold', lit = 0, glow = 0}) => {
  const fill = tone === 'gold' ? 'url(#kGold)' : tone === 'slate' ? 'url(#kSlate)' : 'url(#kSand)';
  const win = lit > 0.5 ? 'url(#kLit)' : 'url(#kGlass)';
  return <P x={x} y={y} s={s} o={o} glow={glow}>
    {roof === 'gable' && <path d="M -84 -14 L 0 -92 L 84 -14 Z" fill={fill} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />}
    {roof === 'flat' && <path d="M -76 -14 L -76 -46 L -50 -46 L -50 -34 L -22 -34 L -22 -46 L 22 -46 L 22 -34 L 50 -34 L 50 -46 L 76 -46 L 76 -14 Z" fill={fill} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />}
    {roof === 'vault' && <path d="M -78 -14 C -78 -96 78 -96 78 -14 Z" fill={fill} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />}
    <rect x={-68} y={-16} width={136} height={100} rx={4} fill={fill} stroke={OUT} strokeWidth={5} />
    <rect x={-16} y={30} width={32} height={54} rx={14} fill={OUT} />
    <rect x={-54} y={4} width={28} height={28} rx={4} fill={win} stroke={OUT} strokeWidth={4} />
    <rect x={26} y={4} width={28} height={28} rx={4} fill={win} stroke={OUT} strokeWidth={4} />
    {lit > 0 && <circle cx={0} cy={30} r={70} fill="url(#kHaloW)" opacity={0.5 * lit} />}
    <path d="M -58 -8 L 20 -8" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} />
  </P>;
};
/** a brick wall that builds up row by row with p (centre x, base y), width w, height h */
export const Wall: React.FC<{x: number; base: number; w?: number; h?: number; p: number; o?: number; fall?: number}> = ({x, base, w = 96, h = 280, p, o = 1, fall = 0}) => {
  if (p <= 0 || o <= 0) return null; const R = 8, rh = h / R, bw = w / 2;
  const rows = []; for (let r = 0; r < R; r++) {const q = clamp(p * R - r); if (q <= 0) break;
    const off = r % 2 ? bw / 2 : 0;
    for (let c = -1; c < 3; c++) {const x0 = -w / 2 + c * bw + off, x1 = x0 + bw, a = Math.max(x0, -w / 2), b = Math.min(x1, w / 2); if (b - a < 4) continue;
      const dx = fall * (c - 0.5) * 60 * (1 + r * 0.3), dy = fall * (R - r) * 30;
      rows.push(<rect key={`${r}-${c}`} x={a + 1.5} y={-(r + 1) * rh + rh * (1 - q) * 0.6} width={b - a - 3} height={rh - 3} rx={3} fill="url(#kSand)" stroke={OUT} strokeWidth={3}
        opacity={q} transform={`translate(${dx} ${dy}) rotate(${fall * (c % 2 ? 20 : -15)} ${a} ${-(r + 0.5) * rh})`} />);}}
  return <svg width={w + 400} height={h + 400} viewBox={`${-w / 2 - 200} ${-h - 200} ${w + 400} ${h + 400}`} style={{position: 'absolute', left: x - w / 2 - 200, top: base - h - 200, overflow: 'visible', opacity: o * (1 - fall),
    filter: 'drop-shadow(0 10px 16px rgba(0,0,0,.5))'}}><Defs />{rows}</svg>;
};
/** the covenant: a parchment that unrolls sideways from its centre (p), with a short label */
export const Scroll: React.FC<{x: number; y: number; w: number; p: number; o?: number; label?: string; glow?: number}> = ({x, y, w, p, o = 1, label = 'COVENANT', glow = 0}) => {
  if (p <= 0 || o <= 0) return null; const ww = Math.max(40, w * outCubic(p)), h = 96;
  return <div data-qa="text:o574" style={{position: 'absolute', left: x - ww / 2 - 30, top: y - h / 2 - 10, width: ww + 60, height: h + 20, opacity: o,
    filter: `drop-shadow(0 12px 18px rgba(0,0,0,.5))${glow > 0 ? ` drop-shadow(0 0 ${20 * glow}px rgba(241,208,138,${0.6 * glow}))` : ''}`}}>
    <div data-qa="text:o576" style={{position: 'absolute', left: 30, top: 14, width: ww, height: h - 8, background: 'linear-gradient(180deg,#f6eedc,#e6d6b2)', boxShadow: `inset 0 0 0 3px ${GOLD}`}}>
      <div data-qa="text:o577" style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', fontFamily: F.cinzelB, fontSize: 40, letterSpacing: '0.16em', color: BROWN,
        opacity: clamp((p - 0.5) * 3), whiteSpace: 'nowrap'}}>{label}</div></div>
    {[0, ww + 30].map((lx, i) => <div data-qa="text:o579" key={i} style={{position: 'absolute', left: lx, top: 0, width: 30, height: h + 20, borderRadius: 14,
      background: 'linear-gradient(90deg,#a87a2c,#f8e4ad 45%,#c99a45)', boxShadow: `inset 0 0 0 3px ${OUT}`}} />)}
  </div>;
};
/** a wooden hull with a gold rail (houses sit on its deck at y - 30*s/100); crack 0→1 draws a red crack */
export const Ship: React.FC<{x: number; y: number; w: number; o?: number; crack?: number; rot?: number}> = ({x, y, w, o = 1, crack = 0, rot = 0}) => {
  if (o <= 0) return null; const s = w / 400;
  return <svg width={w} height={140 * s} viewBox="-200 -20 400 140" style={{position: 'absolute', left: x - w / 2, top: y - 20 * s, overflow: 'visible', opacity: o,
    transform: `rotate(${rot}deg)`, transformOrigin: `${w / 2}px ${20 * s}px`, filter: 'drop-shadow(0 12px 18px rgba(0,0,0,.5))'}}>
    <Defs />
    <path d="M -196 0 L 196 0 L 160 92 C 60 104 -60 104 -160 92 Z" fill="url(#kWood)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    {[30, 58].map((yy) => <path key={yy} d={`M ${-186 + yy * 0.35} ${yy} L ${186 - yy * 0.35} ${yy}`} stroke={OUT} strokeWidth={3} opacity={0.6} />)}
    <rect x={-200} y={-14} width={400} height={16} rx={6} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
    <path d="M -180 -6 L 120 -6" stroke="#fff6dc" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
    {crack > 0 && <path d="M 30 4 L 18 26 L 38 44 L 22 64 L 34 86" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(crack)} stroke={RED} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
  </svg>;
};
/** water from level y down past the stage, gently moving */
export const Water: React.FC<{y: number; t: number; o?: number}> = ({y, t, o = 1}) => {
  if (o <= 0) return null;
  const wave = (yy: number, a: number, f: number, ph: number) => {let d = `M -40 ${yy}`; for (let xx = -40; xx <= 1120; xx += 20) d += ` L ${xx} ${(yy + a * Math.sin(xx * f + ph)).toFixed(1)}`; return d;};
  const M = 'linear-gradient(180deg, #000 1120px, rgba(0,0,0,0) 1262px)';
  return <Svg style={{opacity: o, WebkitMaskImage: M, maskImage: M}}>
    <path d={wave(y, 8, 0.018, t * 2.2) + ' L 1120 1400 L -40 1400 Z'} fill="rgba(34,58,104,.88)" />
    <path d={wave(y, 8, 0.018, t * 2.2)} stroke={GOLDL} strokeWidth={4} fill="none" opacity={0.75} />
    <path d={wave(y + 34, 6, 0.022, t * 1.7 + 1)} stroke={SLATE} strokeWidth={3} fill="none" opacity={0.45} />
    <path d={wave(y + 70, 5, 0.026, t * 1.3 + 2)} stroke={SLATE} strokeWidth={3} fill="none" opacity={0.3} />
  </Svg>;
};
/** one footprint (gold), pointing up when rot = 0 */
export const Foot: React.FC<{x: number; y: number; s: number; o?: number; rot?: number; left?: boolean}> = ({x, y, s, o = 1, rot = 0, left}) => (
  <P x={x} y={y} s={s} o={o} rot={rot} glow={0.3}>
    <g transform={left ? 'scale(-1 1)' : undefined}>
      <path d="M -6 -40 C 26 -42 34 -8 26 22 C 20 48 16 70 -4 72 C -24 74 -28 50 -26 26 C -24 0 -34 -38 -6 -40 Z" fill="url(#kGold)" stroke={OUT} strokeWidth={5} />
      {[[-20, -66, 11], [-2, -72, 9], [14, -68, 8], [27, -58, 7], [35, -45, 6]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />)}
    </g>
  </P>
);
export const Shield: React.FC<{x: number; y: number; s: number; o?: number; glow?: number}> = ({x, y, s, o = 1, glow = 0.5}) => (
  <P x={x} y={y} s={s} o={o} glow={glow}>
    <path d="M 0 -90 L 72 -62 L 66 8 C 58 54 24 80 0 92 C -24 80 -58 54 -66 8 L -72 -62 Z" fill="url(#kGold)" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 0 -70 L 52 -50 L 48 6 C 42 40 18 60 0 70 C -18 60 -42 40 -48 6 L -52 -50 Z" fill="none" stroke="#fff3cf" strokeWidth={3} opacity={0.6} />
    <path d="M -28 2 L -6 26 L 32 -22" stroke={OUT} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -50 -52 L -10 -66" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.45} />
  </P>
);
/** an arched bridge; p draws it out from both banks */
export const Bridge: React.FC<{x: number; y: number; s: number; o?: number; p?: number; glow?: number}> = ({x, y, s, o = 1, p = 1, glow = 0.3}) => (
  <P x={x} y={y} s={s} o={o * clamp(p * 3)} glow={glow}>
    <g transform={`scale(${Math.max(0.01, outCubic(p))} 1)`}>
      <path d="M -96 -4 L 96 -4 L 96 44 L 76 44 C 60 0 -60 0 -76 44 L -96 44 Z" fill="url(#kGold)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-100} y={-22} width={200} height={14} rx={5} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
      {[-72, -36, 0, 36, 72].map((px) => <rect key={px} x={px - 5} y={-48} width={10} height={28} rx={3} fill="url(#kGold)" stroke={OUT} strokeWidth={3} />)}
      <rect x={-100} y={-54} width={200} height={10} rx={4} fill="url(#kGold)" stroke={OUT} strokeWidth={3} />
      <path d="M -86 6 L 60 6" stroke="#fff6dc" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
    </g>
  </P>
);

// =====================================================================================
// props added for ep15 (shukr, 3 Dec 2026), same style
// =====================================================================================
/** a gift (a blessing). cover 0→1 drops a dark cloth over it from above, inside the same drawing, so the cloth always sits on
 *  the gift; lit adds the glow and short rays. */
export const Gift: React.FC<{x: number; y: number; s: number; o?: number; cover?: number; lit?: number; rot?: number}> = ({x, y, s, o = 1, cover = 0, lit = 0, rot = 0}) => {
  const c = clamp(cover), dy = -(1 - outCubic(c)) * 170, co = clamp(c * 8);
  return <P x={x} y={y} s={s} o={o} rot={rot} glow={0.15 + 0.6 * lit * (1 - c)}>
    {lit > 0 && <circle cx={0} cy={10} r={96} fill="url(#kHaloW)" opacity={lit * (1 - c)} />}
    {lit > 0 && c < 0.9 && [0, 1, 2, 3, 4].map((i) => {const a = (-160 + i * 35) * Math.PI / 180; return <line key={i} x1={Math.cos(a) * 92} y1={-10 + Math.sin(a) * 92}
      x2={Math.cos(a) * (92 + 20 * lit)} y2={-10 + Math.sin(a) * (92 + 20 * lit)} stroke={GOLDL} strokeWidth={8} strokeLinecap="round" opacity={lit * (1 - c)} />;})}
    <rect x={-66} y={-18} width={132} height={98} rx={6} fill="url(#kGold)" stroke={OUT} strokeWidth={5} />
    <rect x={-76} y={-44} width={152} height={30} rx={6} fill="url(#kGold)" stroke={OUT} strokeWidth={5} />
    <rect x={-12} y={-44} width={24} height={124} fill="url(#kRed)" stroke={OUT} strokeWidth={4} />
    <path d="M 0 -44 C -18 -82 -62 -78 -46 -56 C -38 -46 -16 -46 0 -44 Z" fill="url(#kRed)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 0 -44 C 18 -82 62 -78 46 -56 C 38 -46 16 -46 0 -44 Z" fill="url(#kRed)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -58 -6 L 30 -6" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.4} />
    {c > 0 && <g transform={`translate(0 ${dy})`} opacity={co}>
      <path d="M -92 88 C -94 30 -92 -10 -84 -34 C -74 -66 -50 -84 -24 -90 C -10 -104 10 -104 24 -90 C 50 -84 74 -66 84 -34 C 92 -10 94 30 92 88
        C 70 80 54 96 30 88 C 10 82 -8 98 -30 88 C -54 80 -70 96 -92 88 Z" fill="url(#kCloth)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -50 -40 C -58 0 -60 40 -56 80 M -12 -60 C -16 0 -18 40 -14 86 M 34 -50 C 40 0 44 40 42 82" stroke="#0a1120" strokeWidth={4} fill="none" opacity={0.6} />
      <path d="M -72 -36 C -60 -62 -42 -76 -24 -82" stroke="#8b9bbb" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.5} />
    </g>}
  </P>;
};
/** soil in cross-section with a furrow; a seed hangs above and drops in (drop 0→1); soil closes over it (cover 0→1) */
export const Soil: React.FC<{x: number; y: number; s: number; o?: number; drop?: number; cover?: number; seed?: number}> = ({x, y, s, o = 1, drop = 0, cover = 0, seed = 1}) => {
  const sy = lerp(-92, 34, outCubic(clamp(drop)) ** 1.6), cv = outCubic(clamp(cover));
  return <P x={x} y={y} s={s} o={o}>
    <path d="M -100 20 L -26 20 C -18 20 -16 52 0 52 C 16 52 18 20 26 20 L 100 20 L 100 96 L -100 96 Z" fill="url(#kSoil)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    {[[-70, 50], [-48, 74], [52, 46], [74, 72], [-10, 84], [30, 78]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={4} fill={OUT} opacity={0.5} />)}
    <path d="M -96 26 L -34 26" stroke="#e8c48a" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
    {seed > 0 && <g opacity={seed}><ellipse cx={0} cy={sy} rx={15} ry={21} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
      <path d={`M -3 ${sy - 9} L -3 ${sy + 6}`} stroke="#fff6dc" strokeWidth={3} opacity={0.6} /></g>}
    {cv > 0 && <path d="M -34 20 C -22 14 -12 4 0 4 C 12 4 22 14 34 20 L 26 20 C 18 20 16 52 0 52 C -16 52 -18 20 -26 20 Z" transform={`translate(0 ${-34 * (1 - cv)})`}
      opacity={clamp(cv * 2.5)} fill="url(#kSoil)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />}
  </P>;
};

// =====================================================================================
// props added for ep16 (tuzakku, 4 Dec 2026), same style
// =====================================================================================
/** a hand mirror (look at yourself); lit brightens the glass */
export const Mirror: React.FC<{x: number; y: number; s: number; o?: number; lit?: number; rot?: number; crack?: number}> = ({x, y, s, o = 1, lit = 0, rot = 0, crack = 0}) => (
  <P x={x} y={y} s={s} o={o} rot={rot} glow={0.2 + 0.5 * lit}>
    <rect x={-13} y={46} width={26} height={52} rx={10} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
    <ellipse cx={0} cy={-18} rx={64} ry={76} fill="url(#kGold)" stroke={OUT} strokeWidth={5} />
    <ellipse cx={0} cy={-18} rx={49} ry={61} fill={lit > 0.5 ? 'url(#kLit)' : 'url(#kGlass)'} stroke={OUT} strokeWidth={3} />
    <path d="M -30 -50 C -38 -34 -40 -16 -36 2" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.55} />
    <path d="M -18 -62 L -6 -70" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.45} />
    {crack > 0 && <path d="M 18 -76 L 4 -44 L 22 -22 L -8 4 L 10 22 L -14 50" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(crack)} stroke={RED} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
    {crack > 0 && <path d="M 22 -22 L 44 -30 M -8 4 L -36 -6" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(crack * 1.5 - 0.5)} stroke={RED} strokeWidth={5} fill="none" strokeLinecap="round" />}
  </P>
);
/** a balance scale (justice); tilt in degrees tips the beam, the pans hang straight */
export const Scale: React.FC<{x: number; y: number; s: number; o?: number; tilt?: number}> = ({x, y, s, o = 1, tilt = 0}) => {
  const a = tilt * Math.PI / 180, ends = [-1, 1].map((d) => [d * 78 * Math.cos(a), -66 + d * 78 * Math.sin(a)]);
  return <P x={x} y={y} s={s} o={o} glow={0.25}>
    <path d="M -54 92 L 54 92 L 38 74 L -38 74 Z" fill="url(#kGold)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-7} y={-74} width={14} height={152} rx={5} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
    <circle cx={0} cy={-80} r={11} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
    <g transform={`rotate(${tilt} 0 -66)`}><rect x={-86} y={-72} width={172} height={12} rx={5} fill="url(#kGold)" stroke={OUT} strokeWidth={4} /></g>
    {ends.map(([ex, ey], i) => <g key={i}>
      <path d={`M ${ex} ${ey} L ${ex - 30} ${ey + 62} M ${ex} ${ey} L ${ex + 30} ${ey + 62}`} stroke={GOLDL} strokeWidth={3} />
      <path d={`M ${ex - 40} ${ey + 60} L ${ex + 40} ${ey + 60} C ${ex + 30} ${ey + 86} ${ex - 30} ${ey + 86} ${ex - 40} ${ey + 60} Z`} fill="url(#kGold)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    </g>)}
  </P>;
};
/** a stack of books that grows one book at a time with n (0..3, fractional pops the next book in) */
export const Books: React.FC<{x: number; y: number; s: number; o?: number; n?: number}> = ({x, y, s, o = 1, n = 3}) => {
  const B = [{w: 150, c: 'url(#kGold)'}, {w: 132, c: 'url(#kSand)'}, {w: 142, c: 'url(#kSlate)'}];
  return <P x={x} y={y} s={s} o={o} glow={0.2}>
    {B.map((b, i) => {const q = clamp(n - i); if (q <= 0) return null; const yy = 60 - i * 40 - (1 - outCubic(q)) * 40, dx = (i % 2 ? 8 : -6);
      return <g key={i} opacity={clamp(q * 2)}>
        <rect x={-b.w / 2 + dx} y={yy - 34} width={b.w} height={34} rx={5} fill={b.c} stroke={OUT} strokeWidth={4} />
        <rect x={-b.w / 2 + dx + 8} y={yy - 26} width={10} height={18} rx={2} fill={OUT} opacity={0.5} />
        <path d={`M ${-b.w / 2 + dx + 26} ${yy - 24} L ${b.w / 2 + dx - 14} ${yy - 24}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.35} />
      </g>;})}
  </P>;
};
/** a judge's gavel over its block; strike 0→1 swings it down */
export const Gavel: React.FC<{x: number; y: number; s: number; o?: number; strike?: number}> = ({x, y, s, o = 1, strike = 0}) => {
  const r = -38 + 30 * Math.sin(Math.PI * clamp(strike));
  return <P x={x} y={y} s={s} o={o} glow={0.15}>
    <rect x={-64} y={62} width={128} height={26} rx={8} fill="url(#kWood)" stroke={OUT} strokeWidth={4} />
    <g transform={`rotate(${r} 40 40)`}>
      <rect x={-70} y={-8} width={118} height={16} rx={6} fill="url(#kWood)" stroke={OUT} strokeWidth={4} />
      <rect x={-104} y={-38} width={44} height={76} rx={10} fill="url(#kGold)" stroke={OUT} strokeWidth={5} />
      <rect x={-110} y={-30} width={56} height={12} rx={4} fill="url(#kGold)" stroke={OUT} strokeWidth={3} />
      <rect x={-110} y={18} width={56} height={12} rx={4} fill="url(#kGold)" stroke={OUT} strokeWidth={3} />
      <path d="M -94 -12 L -94 12" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.45} />
    </g>
  </P>;
};
/** a plinth that rises from the ground line (p) with a label on its face; centre x, ground y, width w, full height h */
export const Plinth: React.FC<{x: number; y: number; w: number; h: number; p: number; o?: number; label?: string}> = ({x, y, w, h, p, o = 1, label}) => {
  if (p <= 0 || o <= 0) return null; const hh = h * outCubic(clamp(p));
  return <div data-qa="text:o735" style={{position: 'absolute', left: x - w / 2, top: y - hh, width: w, height: hh, opacity: o, borderRadius: '8px 8px 2px 2px',
    background: 'linear-gradient(180deg,#f8e4ad,#dcae57 55%,#a87a2c)', boxShadow: `inset 0 0 0 4px ${OUT}, 0 14px 24px rgba(0,0,0,.5)`,
    display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
    {label && <span style={{fontFamily: F.cinzelB, fontSize: 34, letterSpacing: '0.14em', marginRight: '-0.14em', color: OUT, opacity: clamp((p - 0.6) * 3)}}>{label}</span>}
  </div>;
};

// =====================================================================================
// props added for ep17 (shana'an, 5 Dec 2026), same style
// =====================================================================================
/** a weight with a ring handle and a word on its face (red = a feeling that tips the scale); bottom of the body at y + 0.35*s */
export const Weight: React.FC<{x: number; y: number; s: number; o?: number; label?: string; red?: boolean; rot?: number}> = ({x, y, s, o = 1, label = 'HATRED', red = true, rot = 0}) => (
  <P x={x} y={y} s={s} o={o} rot={rot}>
    <circle cx={0} cy={-60} r={24} fill="none" stroke={red ? '#7a2a22' : OUT} strokeWidth={17} />
    <circle cx={0} cy={-60} r={24} fill="none" stroke={red ? 'url(#kRed)' : 'url(#kGold)'} strokeWidth={11} />
    <path d="M -60 -40 L 60 -40 L 84 70 L -84 70 Z" fill={red ? 'url(#kRed)' : 'url(#kGold)'} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -52 -30 L 40 -30" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.35} />
    <text x={0} y={30} textAnchor="middle" style={{fontFamily: F.cinzelB, fontSize: label.length > 6 ? 26 : 32, letterSpacing: '0.06em', fill: red ? '#fff1e6' : INK}}>{label}</text>
  </P>
);
/** a robe on a hanger, with a small scale stitched on its chest (justice worn as a garment); off 0→1 lifts the robe away */
export const Garment: React.FC<{x: number; y: number; s: number; o?: number; off?: number; lit?: number}> = ({x, y, s, o = 1, off = 0, lit = 0}) => {
  const f = clamp(off), dy = -150 * outCubic(f), ro = 1 - clamp(f * 1.6);
  return <P x={x} y={y} s={s} o={o} glow={0.2 + 0.5 * lit * ro}>
    <path d="M 0 -78 C 0 -96 20 -98 20 -84" stroke={GOLDL} strokeWidth={6} fill="none" strokeLinecap="round" />
    {ro > 0 && <g transform={`translate(0 ${dy})`} opacity={ro}>
      <path d="M -40 -62 C -20 -50 20 -50 40 -62 L 86 -40 L 96 24 L 70 30 L 66 -2 L 64 92 L -64 92 L -66 -2 L -70 30 L -96 24 L -86 -40 Z" fill="url(#kGold)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -40 -62 L 0 -10 L 40 -62" stroke={OUT} strokeWidth={4} fill="none" strokeLinejoin="round" />
      <path d="M 0 -10 L 0 92" stroke={OUT} strokeWidth={3} opacity={0.6} />
      <g transform="translate(-34 28)" stroke={OUT} strokeWidth={3} fill="none"><path d="M 0 -16 L 0 14 M -14 -12 L 14 -12 M -14 -12 L -20 2 L -8 2 Z M 14 -12 L 8 2 L 20 2 Z" /></g>
      <path d="M -78 -30 L -60 -44" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.45} />
    </g>}
    <path d="M -74 -48 L 0 -78 L 74 -48 Z" fill="none" stroke={GOLDL} strokeWidth={7} strokeLinejoin="round" />
  </P>;
};

// =====================================================================================
// props added for ep18 (jadilhum, 6 Dec 2026), same style
// =====================================================================================
/** a hammer held at its grip; the grip end is the centre (x, y), so rot swings it around the hand (0 = head straight up) */
export const Hammer: React.FC<{x: number; y: number; s: number; o?: number; rot?: number; red?: boolean}> = ({x, y, s, o = 1, rot = 0, red}) => (
  <P x={x} y={y} s={s} o={o} rot={rot}>
    <rect x={-9} y={-70} width={18} height={76} rx={6} fill="url(#kWood)" stroke={OUT} strokeWidth={4} />
    <rect x={-46} y={-98} width={92} height={36} rx={8} fill={red ? 'url(#kRed)' : 'url(#kGold)'} stroke={OUT} strokeWidth={5} />
    <rect x={-52} y={-102} width={14} height={44} rx={5} fill={red ? 'url(#kRed)' : 'url(#kGold)'} stroke={OUT} strokeWidth={4} />
    <rect x={38} y={-102} width={14} height={44} rx={5} fill={red ? 'url(#kRed)' : 'url(#kGold)'} stroke={OUT} strokeWidth={4} />
    <path d="M -34 -90 L 24 -90" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.4} />
  </P>
);
/** a megaphone pointing right, with sound arcs (loud = 0..1) */
export const Megaphone: React.FC<{x: number; y: number; s: number; o?: number; loud?: number}> = ({x, y, s, o = 1, loud = 1}) => (
  <P x={x} y={y} s={s} o={o}>
    <path d="M -70 -22 L -30 -22 L 40 -62 L 40 62 L -30 22 L -70 22 Z" fill="url(#kGold)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-84} y={-26} width={18} height={52} rx={6} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
    <path d="M -46 22 L -40 58 L -22 58 L -26 22" fill="url(#kWood)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={40} cy={0} rx={10} ry={62} fill="#a87a2c" stroke={OUT} strokeWidth={4} />
    <path d="M -24 -14 L 30 -46" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.4} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${62 + i * 18} ${-30 - i * 10} Q ${76 + i * 22} 0 ${62 + i * 18} ${30 + i * 10}`} stroke={GOLDL} strokeWidth={7} fill="none" strokeLinecap="round" opacity={clamp(loud * 3 - i)} />)}
  </P>
);
/** a trophy cup (an argument won) */
export const Trophy: React.FC<{x: number; y: number; s: number; o?: number; glow?: number}> = ({x, y, s, o = 1, glow = 0.3}) => (
  <P x={x} y={y} s={s} o={o} glow={glow}>
    <path d="M -50 -70 C -92 -70 -88 -10 -40 -8 M 50 -70 C 92 -70 88 -10 40 -8" stroke={OUT} strokeWidth={16} fill="none" />
    <path d="M -50 -70 C -92 -70 -88 -10 -40 -8 M 50 -70 C 92 -70 88 -10 40 -8" stroke="url(#kGold)" strokeWidth={9} fill="none" />
    <path d="M -56 -82 L 56 -82 L 50 -30 C 44 6 22 22 0 24 C -22 22 -44 6 -50 -30 Z" fill="url(#kGold)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-10} y={22} width={20} height={30} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
    <rect x={-44} y={50} width={88} height={22} rx={5} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
    <rect x={-56} y={70} width={112} height={16} rx={5} fill="url(#kWood)" stroke={OUT} strokeWidth={4} />
    <path d="M -38 -70 C -40 -46 -32 -24 -22 -10" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.5} />
  </P>
);
/** a rock ledge (a cliff edge): a filled block from (x0, top) to (x1, 1265), with a gold rim; the drop is on its right (flip mirrors it across the frame) */
export const Ledge: React.FC<{x0: number; x1: number; top: number; o?: number; flip?: boolean}> = ({x0, x1, top, o = 1, flip}) => o <= 0 ? null : (
  <Svg style={{opacity: o, filter: 'drop-shadow(0 10px 16px rgba(0,0,0,.5))', transform: flip ? 'scaleX(-1)' : undefined}}>
    <path d={`M ${x0} 1280 L ${x0} ${top + 6} Q ${x0} ${top} ${x0 + 6} ${top} L ${x1 - 6} ${top} Q ${x1} ${top} ${x1} ${top + 8} L ${x1 - 18} ${top + 60} L ${x1 - 4} ${top + 110} L ${x1 - 26} 1280 Z`}
      fill="url(#kSoil)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d={`M ${x0 + 4} ${top + 3} L ${x1 - 4} ${top + 3}`} stroke={GOLDL} strokeWidth={6} strokeLinecap="round" />
  </Svg>
);
/** a prayer mat lying on the floor, seen in slight perspective (emerald field, gold border, a pointed arch at the far end, fringe
 *  at the near end). Wide and low: at size s it is ~0.96 s wide and ~0.4 s tall. Added ep19 (7 Dec 2026). */
export const PrayerMat: React.FC<{x: number; y: number; s: number; o?: number; glow?: number}> = ({x, y, s, o = 1, glow = 0.2}) => (
  <P x={x} y={y} s={s} o={o} glow={glow}>
    <defs><linearGradient id="kMat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f7a66" /><stop offset="1" stopColor="#1d4538" /></linearGradient></defs>
    <path d="M -66 -36 L 66 -36 L 96 38 L -96 38 Z" fill="url(#kMat)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -58 -29 L 58 -29 L 84 32 L -84 32 Z" fill="none" stroke="url(#kGold)" strokeWidth={4} strokeLinejoin="round" />
    <path d="M -34 22 L -28 -6 C -24 -16 -10 -22 0 -28 C 10 -22 24 -16 28 -6 L 34 22" fill="none" stroke={GOLDL} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
    <circle cx={0} cy={4} r={4} fill={GOLDL} />
    {Array.from({length: 13}, (_, i) => -84 + i * 14).map((fx) => <path key={fx} d={`M ${fx * 1.08} 39 L ${fx * 1.12} 48`} stroke={SAND} strokeWidth={3} strokeLinecap="round" />)}
    <path d="M -56 -33 L 30 -33" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.3} />
  </P>
);
/** an hourglass (patience); flow 0→1 moves the sand from the top bulb to the bottom */
export const Hourglass: React.FC<{x: number; y: number; s: number; o?: number; flow?: number; glow?: number}> = ({x, y, s, o = 1, flow = 0.4, glow = 0.25}) => {
  const f = clamp(flow), top = 58 * (1 - f), bot = 58 * f;
  return <P x={x} y={y} s={s} o={o} glow={glow}>
    <path d="M -50 -78 L 50 -78 C 50 -30 10 -14 6 0 C 10 14 50 30 50 78 L -50 78 C -50 30 -10 14 -6 0 C -10 -14 -50 -30 -50 -78 Z" fill="url(#kGlass)" stroke={OUT} strokeWidth={4} />
    <path d={`M ${-6 - 0.75 * top} ${-6 - top} L ${6 + 0.75 * top} ${-6 - top} L 4 -4 L -4 -4 Z`} fill="url(#kSand)" />
    <path d={`M ${-48} 76 L 48 76 L ${Math.max(4, 48 - 0.75 * bot)} ${76 - bot} L ${-Math.max(4, 48 - 0.75 * bot)} ${76 - bot} Z`} fill="url(#kSand)" />
    {f > 0.02 && f < 0.98 && <path d="M 0 -2 L 0 70" stroke={SAND} strokeWidth={3} />}
    <rect x={-66} y={-96} width={132} height={20} rx={6} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
    <rect x={-66} y={76} width={132} height={20} rx={6} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
    <path d="M -36 -66 C -32 -44 -20 -30 -12 -22" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.4} />
  </P>;
};
/** a tree (good conduct as fruit); fruits[i] 0→1 pops each gold fruit in, lit 0→1 makes them glow. Base of the trunk at y + 0.45 s */
export const TREE_FRUITS: [number, number][] = [[-46, -40], [40, -54], [0, -2]];
export const Tree: React.FC<{x: number; y: number; s: number; o?: number; fruits?: number[]; lit?: number}> = ({x, y, s, o = 1, fruits = [], lit = 0}) => (
  <P x={x} y={y} s={s} o={o} glow={0.15 + 0.5 * lit}>
    <defs><linearGradient id="kLeaf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6f9a62" /><stop offset="1" stopColor="#2f5134" /></linearGradient></defs>
    <path d="M -14 90 C -10 50 -8 20 -4 -6 L 6 -6 C 10 20 12 50 16 90 Z" fill="url(#kWood)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 0 30 C 16 20 26 8 34 -6 M -2 46 C -18 36 -28 24 -36 10" stroke="url(#kWood)" strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M -70 -10 C -96 -14 -98 -56 -70 -64 C -72 -94 -32 -104 -14 -86 C 0 -108 44 -102 50 -78 C 82 -80 98 -44 76 -24 C 92 0 66 26 40 14 C 26 30 -10 30 -22 14 C -46 26 -78 14 -70 -10 Z"
      fill="url(#kLeaf)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -64 -54 C -56 -76 -34 -86 -14 -78" stroke="#cfe3c0" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.45} />
    {TREE_FRUITS.map(([fx, fy], i) => {const p = clamp(fruits[i] ?? 0); if (p <= 0) return null; const r = 15 * Math.min(1.08, p);
      return <g key={i}>{lit > 0 && <circle cx={fx} cy={fy} r={34} fill="url(#kHaloW)" opacity={lit} />}
        <circle cx={fx} cy={fy} r={r} fill={lit > 0.5 ? 'url(#kLit)' : 'url(#kGold)'} stroke={OUT} strokeWidth={3} />
        <path d={`M ${fx} ${fy - r} L ${fx + 4} ${fy - r - 8}`} stroke={OUT} strokeWidth={3} strokeLinecap="round" /></g>;})}
  </P>
);

// =====================================================================================
// props added for ep20 (yahkumu, 8 Dec 2026), same style
// =====================================================================================
/** a clash between two voices: a red jagged burst; flick (0..1) jitters the rays, o fades it */
export const Clash: React.FC<{x: number; y: number; s: number; o?: number; t?: number}> = ({x, y, s, o = 1, t = 0}) => {
  const j = (i: number) => 1 + 0.12 * Math.sin(t * 17 + i * 2.1);
  const pts = Array.from({length: 16}, (_, i) => {const a = (i / 16) * Math.PI * 2, r = (i % 2 ? 34 : 78) * (i % 2 ? 1 : j(i)); return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;}).join(' ');
  return <P x={x} y={y} s={s} o={o}>
    <polygon points={pts} fill="url(#kRed)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -10 -22 L 8 -4 L -6 2 L 12 24" stroke="#fff1e6" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </P>;
};

// =====================================================================================
// props added for ep21 (din, 9 Dec 2026), same style
// =====================================================================================
/** a door in its frame; open 0→1 swings the leaf inward (hinge on the left) and lets a red light out (a door to harm) */
export const Door: React.FC<{x: number; y: number; s: number; o?: number; open?: number; red?: boolean}> = ({x, y, s, o = 1, open = 0, red = true}) => {
  const p = clamp(open), lw = 104 * Math.max(0.08, 1 - 0.86 * outCubic(p));
  return <P x={x} y={y} s={s} o={o} glow={0.1}>
    <defs><radialGradient id="kDoorLight" cx="0.5" cy="0.6" r="0.7"><stop offset="0" stopColor={red ? '#ff8a6e' : GOLDL} /><stop offset="0.6" stopColor={red ? '#b3402f' : '#c99a45'} /><stop offset="1" stopColor={red ? '#5a1c16' : '#6a4a1c'} /></radialGradient></defs>
    {p > 0 && <path d="M -52 94 L 52 94 L 96 100 L -96 100 Z" fill={red ? RED : GOLDL} opacity={0.35 * p} />}
    <path d="M -66 96 L -66 -70 C -66 -100 66 -100 66 -70 L 66 96 Z" fill="url(#kWood)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -52 94 L -52 -62 C -52 -84 52 -84 52 -62 L 52 94 Z" fill={p > 0.02 ? 'url(#kDoorLight)' : '#0c1426'} opacity={1} stroke={OUT} strokeWidth={4} />
    <g transform={`translate(-52 0)`}>
      <path d={`M 0 94 L 0 -62 C 0 -84 ${lw * 0.5} -86 ${lw} -62 L ${lw} 94 Z`} fill="url(#kGold)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      {lw > 30 && <><rect x={lw * 0.16} y={-40} width={lw * 0.68} height={46} rx={4} fill="none" stroke={OUT} strokeWidth={3} opacity={0.6} />
        <rect x={lw * 0.16} y={24} width={lw * 0.68} height={52} rx={4} fill="none" stroke={OUT} strokeWidth={3} opacity={0.6} />
        <circle cx={lw * 0.84} cy={14} r={6} fill={OUT} /></>}
    </g>
    <path d="M -58 -70 C -50 -90 -20 -96 0 -96" stroke="#fff6dc" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.45} />
  </P>;
};
/** a white flag on a pole (surrender); wave animates the cloth */
export const Flag: React.FC<{x: number; y: number; s: number; o?: number; t?: number}> = ({x, y, s, o = 1, t = 0}) => {
  const w = 6 * Math.sin(t * 4);
  return <P x={x} y={y} s={s} o={o}>
    <rect x={-50} y={-92} width={12} height={188} rx={5} fill="url(#kWood)" stroke={OUT} strokeWidth={4} />
    <circle cx={-44} cy={-94} r={9} fill="url(#kGold)" stroke={OUT} strokeWidth={3} />
    <path d={`M -38 -84 C -6 ${-96 + w} 22 ${-72 - w} 62 ${-84 + w} L 62 ${-14 + w} C 22 ${-2 - w} -6 ${-26 + w} -38 -14 Z`} fill="#f4efe4" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d={`M -28 -70 C -4 ${-80 + w} 18 ${-62 - w} 46 ${-70 + w}`} stroke="#c9c1b0" strokeWidth={4} fill="none" opacity={0.7} />
  </P>;
};

// =====================================================================================
// props added for ep22 (jazāʾ, 10 Dec 2026), same style
// =====================================================================================
/** coldness: a six-armed frost crystal, filled slate gradient with a dark outline and a highlight; spin turns it slowly */
export const Frost: React.FC<{x: number; y: number; s: number; o?: number; spin?: number}> = ({x, y, s, o = 1, spin = 0}) => {
  const arm = (a: number) => <g key={a} transform={`rotate(${a})`}>
    <path d="M -9 -12 L -9 -70 L -22 -84 L -10 -96 L 0 -86 L 10 -96 L 22 -84 L 9 -70 L 9 -12 Z" fill="url(#kSlate)" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M -8 -44 L -30 -60 L -38 -50 L -10 -30 M 8 -44 L 30 -60 L 38 -50 L 10 -30" fill="url(#kSlate)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -3 -22 L -3 -72" stroke="#f4f8ff" strokeWidth={4} strokeLinecap="round" opacity={0.55} />
  </g>;
  return <P x={x} y={y} s={s} o={o} rot={spin}>
    <circle cx={0} cy={0} r={70} fill="#9fb2d0" opacity={0.12} />
    {[0, 60, 120, 180, 240, 300].map(arm)}
    <polygon points="0,-22 19,-11 19,11 0,22 -19,11 -19,-11" fill="url(#kSlate)" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
  </P>;
};

// =====================================================================================
// props added for ep23 (al-khayr, 11 Dec 2026), same style
// =====================================================================================
/** a rain cloud: puffy, filled slate gradient with a dark outline and a highlight; lit 0→1 warms its rim to gold (the good it carries) */
export const Cloud: React.FC<{x: number; y: number; s: number; o?: number; lit?: number; sx?: number}> = ({x, y, s, o = 1, lit = 0, sx = 1}) => (
  <P x={x} y={y} s={s} o={o} glow={0.12 + 0.5 * lit}>
    <g transform={`scale(${sx} 1)`}>
      <path d="M -88 34 C -112 34 -116 2 -94 -6 C -98 -36 -64 -50 -44 -34 C -38 -70 12 -80 26 -46 C 44 -64 82 -54 80 -22 C 108 -20 114 30 86 34 Z"
        fill="url(#kSlate)" stroke={lit > 0.5 ? GOLD : OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -88 34 L 86 34 C 70 44 -70 44 -88 34 Z" fill="#71849f" opacity={0.6} />
      <path d="M -82 -8 C -80 -28 -60 -38 -46 -28 M -30 -44 C -20 -66 10 -66 20 -48" stroke="#f4f8ff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
      {lit > 0 && <path d="M -88 34 C -112 34 -116 2 -94 -6 C -98 -36 -64 -50 -44 -34 C -38 -70 12 -80 26 -46 C 44 -64 82 -54 80 -22 C 108 -20 114 30 86 34 Z"
        fill="none" stroke={GOLDL} strokeWidth={3} opacity={0.7 * lit} />}
    </g>
  </P>
);
/** falling rain between x0..x1 from y0 to y1; a 0→1 is the intensity; drops are short soft streaks, deterministic in t */
export const Rain: React.FC<{x0: number; x1: number; y0: number; y1: number; t: number; a: number; n?: number}> = ({x0, x1, y0, y1, t, a, n = 26}) => {
  if (a <= 0.01) return null; const H = y1 - y0;
  return <Svg style={{opacity: clamp(a)}}>
    {Array.from({length: n}, (_, i) => {
      const fx = ((i * 0.6180339) % 1), ph = ((i * 0.7548776) % 1), sp = 1.25 + 0.35 * ((i * 0.37) % 1);
      const u = (t * sp * 420 / H + ph) % 1, y = y0 + u * H, x = x0 + fx * (x1 - x0) - u * 14;
      const fade = clamp(u / 0.08) * clamp((1 - u) / 0.12);
      return <path key={i} d={`M ${x} ${y} L ${x - 5} ${y + 30}`} stroke="#d7e6fa" strokeWidth={5} strokeLinecap="round" opacity={0.75 * fade} />;
    })}
  </Svg>;
};
/** a strip of ground seen from the side, x0..x1 with its top at y; the part left of wetX is dark, watered soil, the rest cracked
 *  dry sand (wetX ≥ x1 = all watered) */
export const Field: React.FC<{x0: number; x1: number; y: number; wetX: number; o?: number; id?: string}> = ({x0, x1, y, wetX, o = 1, id = 'f'}) => {
  if (o <= 0) return null; const wx = Math.max(x0, Math.min(x1, wetX));
  const top = `M ${x0} ${y + 8} Q ${x0} ${y} ${x0 + 10} ${y} L ${x1 - 10} ${y} Q ${x1} ${y} ${x1} ${y + 8} L ${x1} ${y + 70} L ${x0} ${y + 70} Z`;
  const cracks = Array.from({length: Math.floor((x1 - x0) / 90)}, (_, i) => x0 + 50 + i * 90);
  return <Svg style={{opacity: o, filter: 'drop-shadow(0 10px 16px rgba(0,0,0,.5))'}}>
    <defs><clipPath id={`kWet-${id}`}><rect x={x0 - 10} y={y - 10} width={wx - x0 + 10} height={100} /></clipPath></defs>
    <path d={top} fill="url(#kSand)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d={top} fill="url(#kSoil)" clipPath={`url(#kWet-${id})`} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    {cracks.map((cx, i) => <path key={i} d={`M ${cx} ${y + 4} L ${cx + 10} ${y + 22} L ${cx - 4} ${y + 38} L ${cx + 8} ${y + 60}`} stroke={OUT} strokeWidth={3} fill="none"
      opacity={cx + 12 < wx ? 0 : 0.7} />)}
    <path d={`M ${x0 + 14} ${y + 6} L ${x1 - 14} ${y + 6}`} stroke="#f5e2c0" strokeWidth={4} strokeLinecap="round" opacity={0.45} />
  </Svg>;
};
/** a sprout that grows from the ground (p 0→1); its base sits at (x, y) */
export const Sprout: React.FC<{x: number; y: number; s: number; p: number; o?: number}> = ({x, y, s, p, o = 1}) => {
  const g = clamp(p); if (g <= 0.01 || o <= 0) return null; const h = 110 * outCubic(g), lf = clamp((g - 0.35) / 0.65);
  return <svg width={s} height={s} viewBox="-100 -180 200 200" style={{position: 'absolute', left: x - s / 2, top: y - s * 0.9, overflow: 'visible', opacity: o, filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.45))'}}>
    <defs><linearGradient id="kLeafS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fbf7a" /><stop offset="1" stopColor="#3d6a3f" /></linearGradient></defs>
    <path d={`M -5 0 C -4 ${-h * 0.5} -2 ${-h * 0.8} 0 ${-h} L 6 ${-h} C 6 ${-h * 0.6} 6 ${-h * 0.3} 7 0 Z`} fill="url(#kLeafS)" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
    {lf > 0 && <g transform={`translate(2 ${-h * 0.78}) scale(${lf})`}>
      <path d="M 0 0 C -20 -4 -50 -10 -62 -38 C -34 -44 -10 -30 0 0 Z" fill="url(#kLeafS)" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 0 -6 C 18 -12 46 -20 58 -50 C 28 -54 6 -36 0 -6 Z" fill="url(#kLeafS)" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M -10 -8 C -26 -14 -40 -22 -50 -34" stroke="#dff0cf" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
    </g>}
  </svg>;
};
/** an adhesive bandage (care), laid at an angle */
export const Bandage: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => (
  <P x={x} y={y} s={s} o={o} rot={-35} glow={0.2}>
    <rect x={-94} y={-30} width={188} height={60} rx={30} fill="url(#kSand)" stroke={OUT} strokeWidth={5} />
    <rect x={-32} y={-24} width={64} height={48} rx={8} fill="#f4ead4" stroke={OUT} strokeWidth={4} />
    {[[-64, -10], [-64, 10], [-50, 0], [50, 0], [64, -10], [64, 10]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={3.5} fill={OUT} opacity={0.45} />)}
    <path d="M -80 -18 L -40 -18" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.45} />
  </P>
);
/** a gold plus sign (something added) */
export const Plus: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => (
  <P x={x} y={y} s={s} o={o} glow={0.5}>
    <path d="M -18 -70 L 18 -70 L 18 -18 L 70 -18 L 70 18 L 18 18 L 18 70 L -18 70 L -18 18 L -70 18 L -70 -18 L -18 -18 Z" fill="url(#kGold)" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -8 -58 L -8 -24 M -58 -8 L -26 -8" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
  </P>
);

// =====================================================================================
// props added for ep24 (rasul, 12 Dec 2026), same style
// =====================================================================================
/** a sealed letter (the message a messenger carries; never a person). lit 0→1 adds the halo; smudge 0→1 greys it and lays dark
 *  blots over it (the message reached someone distorted); tear 0→1 tears its right third away along a jagged edge (incomplete). */
export const Letter: React.FC<{x: number; y: number; s: number; o?: number; rot?: number; lit?: number; smudge?: number; tear?: number}> =
  ({x, y, s, o = 1, rot = 0, lit = 0, smudge = 0, tear = 0}) => {
  const sm = clamp(smudge), tr = outCubic(clamp(tear));
  const cut = 'M -100 -80 L 26 -80 L 14 -50 L 34 -24 L 16 4 L 32 30 L 12 58 L 24 80 L -100 80 Z';
  return <P x={x} y={y} s={s} o={o} rot={rot} glow={0.1 + 0.6 * lit * (1 - sm)}>
    {lit > 0 && <circle cx={0} cy={0} r={98} fill="url(#kHaloW)" opacity={lit * (1 - sm)} />}
    <defs><clipPath id="kLetterCut"><path d={cut} /></clipPath></defs>
    {tr > 0 && <g transform={`translate(${30 * tr} ${46 * tr}) rotate(${18 * tr} 40 0)`} opacity={1 - tr}>
      <path d="M 26 -80 L 14 -50 L 34 -24 L 16 4 L 32 30 L 12 58 L 24 80 L 84 54 L 84 -54 Z" fill="url(#kSand)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    </g>}
    <g clipPath={tr > 0 ? 'url(#kLetterCut)' : undefined}>
      <rect x={-84} y={-56} width={168} height={112} rx={8} fill={sm > 0.5 ? 'url(#kSlate)' : 'url(#kSand)'} stroke={OUT} strokeWidth={5} />
      <path d="M -82 -52 L 0 12 L 82 -52" stroke={OUT} strokeWidth={4} fill="none" strokeLinejoin="round" />
      <path d="M -82 54 L -26 -8 M 82 54 L 26 -8" stroke={OUT} strokeWidth={3} fill="none" opacity={0.5} />
      <path d="M -70 -40 L -20 -2" stroke="#fff8e6" strokeWidth={5} strokeLinecap="round" opacity={0.5 * (1 - sm)} />
      {sm > 0 && [[-46, -22, 26], [30, 24, 32], [-14, 34, 20], [52, -30, 18]].map(([cx, cy, r], i) =>
        <ellipse key={i} cx={cx} cy={cy} rx={r * clamp(sm * 4 - i)} ry={r * 0.72 * clamp(sm * 4 - i)} fill="#1b2438" opacity={0.78} />)}
    </g>
    {tr > 0 && <path d="M 26 -80 L 14 -50 L 34 -24 L 16 4 L 32 30 L 12 58 L 24 80" stroke={RED} strokeWidth={5} fill="none" strokeLinejoin="round" opacity={tr} />}
    <circle cx={0} cy={12} r={19} fill={sm > 0.5 ? '#6b5a5a' : 'url(#kRed)'} stroke={OUT} strokeWidth={4} />
    <path d="M -7 6 L 7 18 M 7 6 L -7 18" stroke="#f3c2b5" strokeWidth={3} strokeLinecap="round" opacity={0.6 * (1 - sm)} />
  </P>;
};

// =====================================================================================
// props added for ep26 (karramna, 14 Dec 2026), same style
// =====================================================================================
/** a human being as a plain pictogram: round head and shoulders, NO face, no features (never a real or AI person).
 *  tone = gold | slate | sand (people who differ); feet at y + 0.46 s; ghost 0→1 fades the fill to a dashed outline. */
export const Person: React.FC<{x: number; y: number; s: number; o?: number; tone?: 'gold' | 'slate' | 'sand'; glow?: number; ghost?: number}> =
  ({x, y, s, o = 1, tone = 'sand', glow = 0, ghost = 0}) => {
  const fill = tone === 'gold' ? 'url(#kGold)' : tone === 'slate' ? 'url(#kSlate)' : 'url(#kSand)', g = clamp(ghost);
  return <P x={x} y={y} s={s} o={o} glow={glow * (1 - g)}>
    <g opacity={1 - g}>
      <path d="M -64 92 L -64 52 C -64 14 -40 -4 0 -4 C 40 -4 64 14 64 52 L 64 92 Z" fill={fill} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={0} cy={-46} r={34} fill={fill} stroke={OUT} strokeWidth={5} />
      <path d="M -22 -62 C -28 -54 -28 -44 -24 -36" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.45} />
      <path d="M -50 40 C -46 22 -32 12 -14 10" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.35} />
    </g>
    {g > 0 && <g opacity={g} fill="none" stroke={SLATE} strokeWidth={4} strokeDasharray="10 9">
      <path d="M -64 92 L -64 52 C -64 14 -40 -4 0 -4 C 40 -4 64 14 64 52 L 64 92 Z" /><circle cx={0} cy={-46} r={34} />
    </g>}
  </P>;
};
/** the honour God gave: a gold crown (vb 200; about 150 wide, 100 tall); lit adds the halo */
export const Crown: React.FC<{x: number; y: number; s: number; o?: number; lit?: number; rot?: number}> = ({x, y, s, o = 1, lit = 0, rot = 0}) => (
  <P x={x} y={y} s={s} o={o} rot={rot} glow={0.2 + 0.7 * lit}>
    {lit > 0 && <circle cx={0} cy={0} r={96} fill="url(#kHaloW)" opacity={lit} />}
    <path d="M -70 30 L -78 -40 L -38 -6 L 0 -58 L 38 -6 L 78 -40 L 70 30 Z" fill="url(#kGold)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-74} y={26} width={148} height={26} rx={6} fill="url(#kGold)" stroke={OUT} strokeWidth={5} />
    {[[-78, -40], [0, -58], [78, -40]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={11} fill={i === 1 ? 'url(#kRed)' : 'url(#kGold)'} stroke={OUT} strokeWidth={4} />)}
    {[-40, 0, 40].map((cx) => <circle key={cx} cx={cx} cy={39} r={6} fill={OUT} opacity={0.7} />)}
    <path d="M -56 16 L -60 -18 M -16 12 L 20 12" stroke="#fff6dc" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
  </P>
);
/** a luggage-style label hanging from a short string (a human label: race, nation, religion). Centre (x, y), width w; strike 0→1 draws
 *  the measured red strike through its text. */
export const LabelTag: React.FC<{x: number; y: number; w: number; o?: number; text: string; rot?: number; group?: string; size?: number; strike?: number}> = ({x, y, w, o = 1, text, rot = 0, group, size = 30, strike = 0}) => {
  if (o <= 0) return null; const h = size * 2.2;
  reg(`label-${text}`, group ?? `label-${text}`, 'stage', x - w / 2 - 6, y - h / 2 - 34, x + w / 2 + 6, y + h / 2 + 6, o);
  return <div data-qa="text:o1057" style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: clamp(o * 2), transform: `rotate(${rot}deg) scale(${Math.min(1.03, 0.8 + 0.2 * o)})`,
    transformOrigin: '50% -30px', filter: 'drop-shadow(0 10px 16px rgba(0,0,0,.45))'}}>
    <svg width={w} height={h + 34} viewBox={`0 -34 ${w} ${h + 34}`} style={{position: 'absolute', left: 0, top: -34, overflow: 'visible'}}><Defs />
      <path d={`M ${w / 2} -32 L ${w / 2} 14`} stroke={SLATE} strokeWidth={3} />
      <path d={`M 22 3 L ${w - 22} 3 Q ${w - 3} 3 ${w - 3} 22 L ${w - 3} ${h - 22} Q ${w - 3} ${h - 3} ${w - 22} ${h - 3} L 22 ${h - 3} Q 3 ${h - 3} 3 ${h - 22} L 3 22 Q 3 3 22 3 Z`}
        fill="url(#kSlate)" stroke={OUT} strokeWidth={4} />
      <circle cx={w / 2} cy={14} r={6} fill={NAVY} stroke={OUT} strokeWidth={3} />
    </svg>
    <div data-qa="text:o1065" style={{position: 'absolute', left: 0, top: h * 0.36, width: w, textAlign: 'center', fontFamily: F.cinzelB, fontSize: size, lineHeight: `${h * 0.56}px`, color: '#1b2438', whiteSpace: 'nowrap'}}>
      <span style={{position: 'relative', display: 'inline-block', letterSpacing: '0.1em', marginRight: '-0.1em'}}>{text}
        {strike > 0 && <span style={{position: 'absolute', left: -8, top: '50%', marginTop: -3, height: 6, borderRadius: 3, width: `calc(${outQuint(strike)} * (100% + 16px))`, background: RED,
          boxShadow: '0 2px 6px rgba(0,0,0,.4)'}} />}</span></div>
  </div>;
};
/** a pencil eraser (an attempt to rub something out) */
export const Eraser: React.FC<{x: number; y: number; s: number; o?: number; rot?: number}> = ({x, y, s, o = 1, rot = 0}) => (
  <P x={x} y={y} s={s} o={o} rot={rot}>
    <rect x={-70} y={-34} width={84} height={68} rx={10} fill="url(#kRed)" stroke={OUT} strokeWidth={5} />
    <rect x={10} y={-38} width={66} height={76} rx={6} fill="url(#kSlate)" stroke={OUT} strokeWidth={5} />
    <path d="M 26 -38 L 26 38 M 44 -38 L 44 38 M 60 -38 L 60 38" stroke={OUT} strokeWidth={3} opacity={0.5} />
    <path d="M -58 -20 L -8 -20" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} />
  </P>
);
// =====================================================================================
// props added for ep27 (aʿlam, 15 Dec 2026), same style
// =====================================================================================
/** an aim: gold target rings with an arrow in the centre (intention); hit 0→1 drives the arrow in from the left */
export const Target: React.FC<{x: number; y: number; s: number; o?: number; hit?: number}> = ({x, y, s, o = 1, hit = 1}) => {
  const d = 70 * (1 - outCubic(clamp(hit)));
  return <P x={x} y={y} s={s} o={o} glow={0.2}>
    <circle cx={0} cy={0} r={74} fill="url(#kGold)" stroke={OUT} strokeWidth={5} />
    <circle cx={0} cy={0} r={52} fill={NAVY} stroke={OUT} strokeWidth={4} />
    <circle cx={0} cy={0} r={34} fill="url(#kGold)" stroke={OUT} strokeWidth={4} />
    <circle cx={0} cy={0} r={14} fill={RED} stroke={OUT} strokeWidth={3} />
    <path d="M -52 -44 C -40 -60 -20 -68 0 -68" stroke="#fff6dc" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
    <g transform={`translate(${-d} ${d * 0.55})`}>
      <path d="M 0 0 L -86 46" stroke={OUT} strokeWidth={12} strokeLinecap="round" />
      <path d="M 0 0 L -86 46" stroke="url(#kWood)" strokeWidth={7} strokeLinecap="round" />
      <path d="M -74 39 L -98 30 L -92 52 Z M -84 45 L -106 38 L -100 58 Z" fill={CREAM} stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
    </g>
  </P>;
};
