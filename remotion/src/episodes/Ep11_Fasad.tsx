import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, continueRender, delayRender, spring} from 'remotion';
import TL from './timeline_ep11.json';
import EX from '../excerpts.json';
import {Icon, Mark, Strike, StrikeIn} from '../lib/icons';

// =====================================================================================
// One Word · 11 · fasād — same design system as Ep04 (reference), Ep08–Ep10 (kinetic type, drawn objects, solid arrows)
//  - a person is a point of light; a reply is a speech bubble that travels between two people
//  - crisp vector only: no blur filters; halos are radial gradients
//  - one focal graphic per scene, centred on (540, 975); fixed zones:
//    chrome 230–330 · card/word 372–700 · graphic 700–1260 · captions 1290–1490 · bar 1512
// =====================================================================================

export const FPS = 30;
export const W = 1080, H = 1920;
type Word = [string, number, number];
const LINES: {text: string; words: Word[]; start: number; end: number}[] = (TL as any).lines;
const ST = LINES.map((l) => l.start);
const VEND: number = (TL as any).voice_end;
export const TOTAL: number = (TL as any).total;

const INK = '#070c17', NAVY = '#0d172a', GOLD = '#c9a457', GOLDL = '#f1d08a', CREAM = '#efe7d6', SLATE = '#9fb2d0', SAND = '#d9b48a', BROWN = '#8c6629';
const CX = 540, CY = 975;

// ---------- fonts ----------
const FONTS: [string, string, string?, string?][] = [
  ['YFCinzel', 'YF-Cinzel.ttf'], ['YFCinzelB', 'YF-CinzelB.ttf'], ['YFSpectralSB', 'YF-SpectralSB.ttf'],
  ['SpectralFull', 'Spectral-SemiBold-full.ttf'], ['YFCormIt', 'YF-CormorantIt.ttf'], ['CormFull', 'CormorantGaramond-Italic.ttf', 'italic', '600'],
  ['YFPlex', 'YF-Plex.ttf'], ['Amiri', 'Amiri-Bold.ttf'], ['AmiriQuran', 'AmiriQuran.ttf'], ['SchB', 'ScheherazadeNew-Bold.ttf'],
];
if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(FONTS.map(([fam, file, style, weight]) => {
    const f = new FontFace(fam, `url(${staticFile('fonts/' + file)})`, {style: style ?? 'normal', weight: weight ?? 'normal'});
    return f.load().then((ff) => (document as any).fonts.add(ff));
  })).then(() => continueRender(h)).catch((e) => {console.error(e); continueRender(h);});
}
const F = {cinzel: 'YFCinzel', cinzelB: 'YFCinzelB', body: 'YFSpectralSB, SpectralFull', it: 'YFCormIt, CormFull', plex: 'YFPlex', ar: 'Amiri', quran: 'AmiriQuran', arw: 'SchB, Amiri'};

// ---------- easing / timing ----------
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const outCubic = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const outExpo = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(x)));
const inOut = (x: number) => {x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;};
const outBack = (x: number) => {x = clamp(x); const c1 = 1.2, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);};
const k = (t: number, a: number, d: number, e: (x: number) => number = outCubic) => e((t - a) / d);
const win = (t: number, a: number, b: number, fi = 0.35, fo = 0.25) => (t < a || t > b ? 0 : clamp(Math.min(fi ? (t - a) / fi : 1, fo ? (b - t) / fo : 1)));
const norm = (s: string) => s.toLowerCase().replace(/[,.?'…“”:]/g, '');
const wt = (i: number, w: string) => {for (const [x, s] of LINES[i].words) if (norm(x).startsWith(w)) return s; return ST[i];};
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

// ---------- vector primitives ----------
const star8 = (cx: number, cy: number, R: number, rot = 0) => {
  const p: string[] = []; const ri = R * 0.7654;
  for (let j = 0; j < 16; j++) {const a = rot + (j * Math.PI) / 8 - Math.PI / 2; const r = j % 2 ? ri : R; p.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);}
  return 'M' + p.join(' L') + ' Z';
};
const Line: React.FC<{d: string; p: number; w?: number; c?: string; o?: number; dash?: string}> = ({d, p, w = 2, c = GOLD, o = 0.8, dash}) =>
  p <= 0 ? null : dash ? <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray={dash} opacity={o * clamp(p * 3)}
    style={{clipPath: `inset(0 ${(1 - clamp(p)) * 100}% 0 0)`}} />
    : <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(p)} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
// a person = a point of light (crisp core + gradient halo)
const Light: React.FC<{x: number; y: number; r?: number; c?: string; o?: number; halo?: number; cool?: boolean}> = ({x, y, r = 7, c = CREAM, o = 1, halo = 1, cool}) =>
  o <= 0.001 ? null : (
    <g opacity={o}>
      {halo > 0 && <circle cx={x} cy={y} r={r * 5} fill={cool ? 'url(#haloC)' : 'url(#haloW)'} opacity={halo} />}
      <circle cx={x} cy={y} r={r} fill={c} />
      <circle cx={x - r * 0.28} cy={y - r * 0.28} r={r * 0.38} fill="#fff" opacity={0.55} />
    </g>
  );
const Defs = () => (
  <defs>
    <radialGradient id="haloW"><stop offset="0" stopColor={GOLDL} stopOpacity={0.55} /><stop offset="0.35" stopColor={GOLDL} stopOpacity={0.16} /><stop offset="1" stopColor={GOLDL} stopOpacity={0} /></radialGradient>
    <radialGradient id="haloC"><stop offset="0" stopColor={SLATE} stopOpacity={0.5} /><stop offset="0.35" stopColor={SLATE} stopOpacity={0.14} /><stop offset="1" stopColor={SLATE} stopOpacity={0} /></radialGradient>
    <linearGradient id="goldF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6dfa3" /><stop offset="0.55" stopColor="#d9ac55" /><stop offset="1" stopColor="#a87a2c" /></linearGradient>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" /><feColorMatrix type="saturate" values="0" /></filter>
  </defs>
);
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}><Defs />{children}</svg>
);
// masked line reveal for type
const Reveal: React.FC<{p: number; style?: React.CSSProperties; children: React.ReactNode}> = ({p, style, children}) => (
  <div style={{position: 'absolute', overflow: 'hidden', paddingBottom: 10, ...style}}>
    <div style={{transform: `translateY(${(1 - p) * 105}%)`, opacity: clamp(p * 1.6)}}>{children}</div>
  </div>
);
const goldText: React.CSSProperties = {background: 'linear-gradient(180deg,#f8e4ad 0%,#e3b862 48%,#b4832f 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'};

// ---------- background ----------
const Background: React.FC<{t: number; dim: number}> = ({t, dim}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${INK} 0%, ${NAVY} 46%, ${INK} 100%)`}}>
    <div style={{position: 'absolute', left: -240, top: 420, width: 1560, height: 1100,
      background: 'radial-gradient(closest-side, rgba(40,62,104,.55) 0%, rgba(40,62,104,0) 100%)', opacity: 1 - 0.5 * dim}} />
    <div style={{position: 'absolute', left: -560, top: 1180, width: 2200, height: 1200,
      background: 'radial-gradient(closest-side, rgba(222,166,82,.30) 0%, rgba(222,166,82,.10) 45%, rgba(222,166,82,0) 100%)', opacity: (1 - 0.75 * dim) * (0.9 + 0.1 * Math.sin(t * 0.6))}} />
    <Svg><rect width={W} height={H} filter="url(#grain)" opacity={0.045} /></Svg>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 48%, rgba(7,12,23,0) 52%, rgba(4,7,14,.78) 100%)'}} />
  </AbsoluteFill>
);
const Sweep: React.FC<{t: number; t0: number; d?: number}> = ({t, t0, d = 0.9}) => {
  const p = (t - t0) / d; if (p <= 0 || p >= 1) return null;
  return <AbsoluteFill style={{mixBlendMode: 'screen', opacity: Math.sin(p * Math.PI) * 0.55,
    background: `linear-gradient(105deg, rgba(0,0,0,0) ${mix(-30, 100, inOut(p))}%, rgba(241,208,138,.28) ${mix(-15, 115, inOut(p))}%, rgba(0,0,0,0) ${mix(0, 130, inOut(p))}%)`}} />;
};

// ---------- chrome ----------
const Chrome: React.FC<{t: number; bar?: boolean}> = ({t, bar = true}) => (
  <AbsoluteFill>
    <div style={{position: 'absolute', top: 236, width: W, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24}}>
      <div style={{width: 170, height: 1.5, background: `linear-gradient(90deg, ${GOLD}00, ${GOLD})`}} />
      <div style={{fontFamily: F.cinzelB, fontSize: 32, letterSpacing: 11, color: GOLD}}>YASSER FARES</div>
      <div style={{width: 170, height: 1.5, background: `linear-gradient(90deg, ${GOLD}, ${GOLD}00)`}} />
    </div>
    <div style={{position: 'absolute', top: 290, width: W, textAlign: 'center', fontFamily: F.cinzel, fontSize: 23, letterSpacing: 7, color: CREAM, opacity: 0.72}}>
      ONE WORD &nbsp;·&nbsp; 11 &nbsp;·&nbsp; FROM THE MIRROR</div>
    {bar && <div style={{position: 'absolute', top: 1512, left: 160, width: W - 320, height: 2, background: 'rgba(201,164,87,.18)', borderRadius: 2}}>
      <div style={{width: `${clamp(t / VEND) * 100}%`, height: 2, background: GOLDL, borderRadius: 2}} /></div>}
  </AbsoluteFill>
);

// ---------- verse card ----------
const Card: React.FC<{t: number; t0: number; t1: number; refTxt: string; ar: string; hl: number[]; lines: string[]; fs?: number; lh?: number; hlT?: [number, number][]}> = ({t, t0, t1, refTxt, ar, hl, lines, fs = 58, lh = 108, hlT = []}) => {
  const a = win(t, t0, t1, 0.12, 0.12); if (a <= 0) return null;
  const s = k(t, t0, 0.45, outExpo); const words = ar.split(' ');
  return (
    <div style={{position: 'absolute', top: 384, left: 96, width: 888, opacity: a, transform: `translateY(${(1 - s) * 24}px) scale(${0.97 + 0.03 * s})`,
      background: 'linear-gradient(180deg,#f6eedc,#ece0c4)', borderRadius: 14, padding: '22px 38px 24px', textAlign: 'center',
      boxShadow: `inset 0 0 0 1.5px ${GOLD}, inset 0 0 0 7px #f3e9d3, inset 0 0 0 8px ${GOLD}77, 0 26px 60px rgba(0,0,0,.55)`}}>
      <div style={{fontFamily: F.cinzelB, fontSize: 23, letterSpacing: 6, color: BROWN}}>{refTxt}</div>
      <div dir="rtl" lang="ar" style={{fontFamily: F.quran, fontSize: fs, lineHeight: `${lh}px`, color: NAVY, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', columnGap: 16}}>
        <span style={{color: BROWN}}>{'﴿'}</span>
        {words.map((w, j) => {const p = k(t, t0 + 0.2 + 0.1 * j, 0.45, outCubic);
          if (w === '|') return <span key={j} style={{display: 'inline-block', opacity: p, color: BROWN, fontFamily: F.ar, fontSize: fs * 0.62}}>{'۝'}</span>;
          const lit = hl.includes(j) || hlT.some(([jj, tt]) => jj === j && t >= tt);
          return <span key={j} style={{display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 10}px)`, color: lit ? '#a06a0c' : NAVY, transition: 'none'}}>{w}</span>;})}
        <span style={{color: BROWN}}>{'﴾'}</span>
      </div>
      <div style={{fontFamily: F.it, fontSize: 35, lineHeight: 1.2, color: '#2c3550', marginTop: 14}}>{lines.map((l, i) => <div key={i}>{l}</div>)}</div>
    </div>
  );
};

// ---------- captions: balanced rows, words revealed as spoken ----------
const KEY: Record<number, string> = {1: 'not.', 2: 'fasād.', 3: 'sound', 4: 'purpose,', 5: 'harm.', 6: 'safely.', 7: 'reform.', 8: 'hatred,', 9: 'harm.',
  10: 'God', 11: 'corruption', 12: "reform.'", 13: 'corruption,', 14: 'realise', 15: 'hard', 16: 'dangerous', 17: 'good.', 18: 'attack,', 19: 'closes.',
  20: 'call', 21: 'bring', 22: 'good?', 23: 'brings.', 24: 'warns', 25: 'first:', 26: 'correction?', 27: 'below.'};
const rows = (ws: Word[], key: string): Word[][] => {
  const L = (w: string) => (w === key ? 1.4 : 1) * w.length + 1; const tot = ws.reduce((s, w) => s + L(w[0]), 0);
  if (tot <= 25) return [ws];
  let best = 1, bd = 1e9, acc = 0;
  for (let j = 1; j < ws.length; j++) {acc += L(ws[j - 1][0]); const d = Math.abs(acc - (tot - acc)); if (d < bd) {bd = d; best = j;}}
  return [ws.slice(0, best), ws.slice(best)];
};
const Caption: React.FC<{t: number; i: number}> = ({t, i}) => {
  const nxt = i + 1 < LINES.length ? ST[i + 1] - 0.1 : VEND - 0.05;
  const a = win(t, ST[i] - 0.12, nxt, 0.12, 0.16); if (a <= 0) return null;
  return (
    <div style={{position: 'absolute', top: 1290, left: 60, width: W - 120, height: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: a}}>
      {rows(LINES[i].words, KEY[i]).map((r, ri) => (
        <div key={ri} style={{display: 'flex', justifyContent: 'center', alignItems: 'baseline', columnGap: 15, height: 86}}>
          {r.map(([w, s], j) => {
            const p = k(t, s - 0.08, 0.28, outCubic); const key = w === KEY[i];
            return <span key={j} style={{fontFamily: key ? F.it : F.body, fontSize: key ? 88 : 62, lineHeight: '86px', fontStyle: key ? 'italic' : 'normal', fontWeight: key ? 600 : 400,
              display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 16}px)`, ...(key ? {padding: '0.16em 0.22em 0.04em 0.08em', margin: '-0.16em -0.14em -0.04em -0.08em'} : {}),
              ...(key ? goldText : {color: CREAM}), filter: 'drop-shadow(0 3px 6px rgba(0,0,0,.6))'}}>{w}</span>;
          })}
        </div>
      ))}
    </div>
  );
};


const RED = '#d9624f';
const quint = (x: number) => {x = clamp(x); return x < 0.5 ? 16 * x ** 5 : 1 - Math.pow(-2 * x + 2, 5) / 2;};
const outQuint = (x: number) => 1 - Math.pow(1 - clamp(x), 5);
const inQuint = (x: number) => Math.pow(clamp(x), 5);
const sp = (t: number, t0: number, damping = 13, stiffness = 140, mass = 0.9) =>
  t < t0 ? 0 : spring({frame: (t - t0) * FPS, fps: FPS, config: {damping, stiffness, mass}});
const lerp = mix;

// ---------- kinetic type ----------
// per-letter masked rise (in) and staggered lift (out); tracking settles from wide to set
const KType: React.FC<{text: string; t: number; tin: number; tout?: number; size: number; font?: string; color?: React.CSSProperties;
  ls?: number; gap?: number; italic?: boolean; weight?: number; lh?: number; tr?: number}> =
  ({text, t, tin, tout = 1e9, size, font = F.cinzelB, color = {color: CREAM}, ls = 0.08, gap = 0.028, italic, weight, lh = 1.15, tr = 0.12}) => {
  if (t < tin - 0.05 || t > tout + 0.6) return null;
  const chars = Array.from(text); const n = chars.length;
  const track = 1 - outQuint((t - tin) / 0.9);
  return (
    <span style={{display: 'inline-block', whiteSpace: 'pre', fontFamily: font, fontSize: size, lineHeight: `${size * lh}px`, fontStyle: italic ? 'italic' : 'normal',
      fontWeight: weight ?? (italic ? 600 : 400), letterSpacing: `${ls + tr * track}em`}}>
      {chars.map((c, i) => {
        const pin = outQuint((t - tin - i * gap) / 0.55), pout = inQuint((t - tout - (n - 1 - i) * gap * 0.25) / 0.3);
        if (pin <= 0.001 || pout >= 0.999) return <span key={i} style={{display: 'inline-block', visibility: 'hidden'}}>{c === ' ' ? ' ' : c}</span>;
        return <span key={i} style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', padding: '0.14em 0.2em 0.24em', margin: '-0.14em -0.2em -0.24em'}}>
          <span style={{display: 'inline-block', transform: `translateY(${(1 - pin) * 140 - pout * 140}%)`, opacity: clamp(pin * 1.4) * (1 - pout), ...color}}>{c === ' ' ? ' ' : c}</span>
        </span>;
      })}
    </span>
  );
};
const Line1: React.FC<{y: number; children: React.ReactNode; x?: number; w?: number; align?: 'center' | 'left'}> = ({y, children, x = 0, w = W, align = 'center'}) =>
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, filter: 'drop-shadow(0 6px 18px rgba(0,0,0,.55))'}}>{children}</div>;
const GOLDT: React.CSSProperties = goldText;


// ---------- drawings shared with Ep06 ----------
// filled heart with gradient (drawn, not an icon)
const Heart: React.FC<{x: number; y: number; s: number; o?: number; glow?: number}> = ({x, y, s, o = 1, glow = 0.5}) => o <= 0 ? null : (
  <svg width={s * 2} height={s * 2} viewBox="-50 -50 100 100" style={{position: 'absolute', left: x - s, top: y - s, overflow: 'visible', opacity: o,
    filter: `drop-shadow(0 0 ${18 * glow}px rgba(241,208,138,${0.7 * glow}))`}}>
    <defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8e4ad" /><stop offset="1" stopColor="#c8913a" /></linearGradient></defs>
    <path d="M 0 30 C -40 4 -42 -28 -20 -32 C -8 -34 -2 -26 0 -18 C 2 -26 8 -34 20 -32 C 42 -28 40 4 0 30 Z" fill="url(#hg)" />
    <path d="M -22 -22 C -30 -16 -28 -6 -22 0" stroke="#fff6dc" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
  </svg>
);
// a person = point of light (crisp core + halo); halo is a gradient div so it can sit in any layer
const Dot: React.FC<{x: number; y: number; r?: number; o?: number; warm?: boolean}> = ({x, y, r = 14, o = 1, warm = true}) => o <= 0 ? null : <>
  <div style={{position: 'absolute', left: x - r * 6, top: y - r * 6, width: r * 12, height: r * 12, borderRadius: '50%', opacity: o,
    background: `radial-gradient(closest-side, ${warm ? 'rgba(241,208,138,.45)' : 'rgba(159,178,208,.4)'}, rgba(241,208,138,0))`}} />
  <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', opacity: o,
    background: 'radial-gradient(circle at 35% 35%, #fff, #f6e2b0 45%, #e0b562 100%)', boxShadow: '0 0 18px rgba(241,208,138,.8)'}} />
</>;
const Glow: React.FC<{x: number; y: number; r: number; o: number; c?: string}> = ({x, y, r, o, c = '241,208,138'}) => o <= 0 ? null :
  <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', opacity: o,
    background: `radial-gradient(closest-side, rgba(${c},.38), rgba(${c},.12) 50%, rgba(${c},0))`}} />;
// sample a point along a cubic path (for things that travel)
const cubic = (p0: number[], p1: number[], p2: number[], p3: number[], s: number) => {
  const u = 1 - s; return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * s * p1[k] + 3 * u * s * s * p2[k] + s * s * s * p3[k]);
};
// glass tile (used in the verse, then grows into the two panels)
const Glass: React.FC<{x: number; y: number; w: number; h: number; o: number; active?: number; children?: React.ReactNode}> = ({x, y, w, h, o, active = 0, children}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 26, overflow: 'hidden',
    background: `linear-gradient(160deg, rgba(36,52,86,${0.55 + 0.2 * active}), rgba(10,17,32,.72))`,
    boxShadow: `inset 0 0 0 1.5px rgba(241,208,138,${0.28 + 0.5 * active}), 0 24px 50px rgba(0,0,0,.45), 0 0 ${50 * active}px rgba(241,208,138,${0.18 * active})`}}>
    <div style={{position: 'absolute', left: -w * 0.2, top: -h * 0.6, width: w * 0.9, height: h * 1.2, background: 'radial-gradient(closest-side, rgba(241,208,138,.10), rgba(241,208,138,0))'}} />
    {children}
  </div>
);
const CheckMark: React.FC<{x: number; y: number; s: number; p: number}> = ({x, y, s, p}) => <Mark kind="check" x={x} y={y} size={s} p={p} sw={Math.max(6, s * 0.1)} />;const bigTxt = (size: number): React.CSSProperties => ({fontFamily: F.cinzelB, fontSize: size, letterSpacing: '0.04em', ...goldText, filter: 'drop-shadow(0 8px 22px rgba(0,0,0,.55))'});

// ---------- the reply: a speech bubble (through-line) ----------
type BKind = 'gold' | 'cream' | 'red';
const bubbleD = (w: number, h: number, r: number, tx: number, dir: number) =>
  `M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${h - r} Q ${w} ${h} ${w - r} ${h} H ${tx + 26} L ${tx + (dir > 0 ? 36 : -16)} ${h + 30} L ${tx} ${h} H ${r} Q 0 ${h} 0 ${h - r} V ${r} Q 0 0 ${r} 0 Z`;
const Bubble: React.FC<{x: number; y: number; w: number; h: number; kind: BKind; o?: number; s?: number; tail?: number; glow?: number; icon?: string; label?: string;
  fs?: number; dim?: number}> = ({x, y, w, h, kind, o = 1, s = 1, tail = 1, glow = 0, icon, label, fs = 34, dim = 0}) => {
  if (o <= 0.001 || s <= 0.001) return null;
  const stroke = kind === 'gold' ? GOLDL : kind === 'red' ? RED : CREAM;
  const fill = kind === 'gold' ? 'url(#bubG)' : kind === 'red' ? 'rgba(60,24,22,.85)' : 'rgba(20,32,56,.92)';
  const txt = kind === 'gold' ? INK : kind === 'red' ? '#f3c2b8' : CREAM;
  const tx = tail > 0 ? w * 0.2 : w * 0.8 - 26;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o * (1 - 0.6 * dim), transform: `scale(${s})`, transformOrigin: '50% 100%'}}>
      <svg width={w} height={h + 34} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible',
        filter: glow > 0 ? `drop-shadow(0 0 ${26 * glow}px rgba(241,208,138,${0.75 * glow}))` : 'drop-shadow(0 10px 24px rgba(0,0,0,.45))'}}>
        <defs><linearGradient id="bubG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8e4ad" /><stop offset="1" stopColor="#d6a54c" /></linearGradient></defs>
        <path d={bubbleD(w, h, Math.min(34, h * 0.3), tx, tail)} fill={fill} stroke={stroke} strokeWidth={kind === 'gold' ? 4 : 4} strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
        {icon && <div style={{position: 'relative', width: h * 0.52, height: h * 0.52}}><Icon name={icon} x={h * 0.26} y={h * 0.26} size={h * 0.52} p={1} sw={Math.max(3, h * 0.035)} c={txt} glow={0} /></div>}
        {label && <span style={{fontFamily: F.cinzelB, fontSize: fs, letterSpacing: '0.08em', color: txt, whiteSpace: 'nowrap'}}>{label}</span>}
      </div>
    </div>
  );
};
const Tag: React.FC<{x: number; y: number; p: number; c?: string; size?: number; w?: number; children: React.ReactNode}> = ({x, y, p, c = CREAM, size = 26, w = 420, children}) => p <= 0 ? null :
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, textAlign: 'center', fontFamily: F.cinzelB, fontSize: size, letterSpacing: '0.2em', color: c,
    opacity: clamp(p), transform: `translateY(${(1 - clamp(p)) * 14}px)`}}>{children}</div>;
const Person: React.FC<{x: number; y: number; p: number; label?: string; warm?: boolean; r?: number; lo?: number; ls?: number}> = ({x, y, p, label, warm = true, r = 22, lo = 1, ls = 28}) => p <= 0 ? null : <>
  <Dot x={x} y={y} r={r * (0.6 + 0.4 * clamp(p))} o={clamp(p * 1.5)} warm={warm} />
  {label && <Tag x={x} y={y + r + 22} p={p * lo} size={ls} c={warm ? GOLDL : SLATE}>{label}</Tag>}
</>;
// a solid arrow along a quadratic curve, drawn on with p; filled head oriented along the curve
const Arrow: React.FC<{x0: number; y0: number; cx: number; cy: number; x1: number; y1: number; p: number; c?: string; w?: number}> = ({x0, y0, cx, cy, x1, y1, p, c = GOLDL, w = 12}) => {
  if (p <= 0) return null;
  const q = (u: number) => [(1 - u) ** 2 * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) ** 2 * y0 + 2 * (1 - u) * u * cy + u * u * y1];
  const u = clamp(p), n = 40, pts: string[] = [];
  for (let i = 0; i <= n; i++) {const [x, y] = q((u * i) / n); pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);}
  const [ex, ey] = q(u), [bx, by] = q(Math.max(0, u - 0.02)); const an = Math.atan2(ey - by, ex - bx);
  const hl = w * 3.2, hw = w * 2.2;
  const tip = [ex + Math.cos(an) * hl * 0.55, ey + Math.sin(an) * hl * 0.55];
  const l = [ex - Math.cos(an) * hl * 0.45 + Math.cos(an + Math.PI / 2) * hw, ey - Math.sin(an) * hl * 0.45 + Math.sin(an + Math.PI / 2) * hw];
  const r = [ex - Math.cos(an) * hl * 0.45 - Math.cos(an + Math.PI / 2) * hw, ey - Math.sin(an) * hl * 0.45 - Math.sin(an + Math.PI / 2) * hw];
  return <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(0 0 12px rgba(241,208,138,.55))'}}>
    <polyline points={pts.join(' ')} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M ${tip[0]} ${tip[1]} L ${l[0]} ${l[1]} L ${r[0]} ${r[1]} Z`} fill={c} stroke={c} strokeWidth={3} strokeLinejoin="round" opacity={clamp(u * 4)} />
  </svg>;
};const Ripples: React.FC<{x: number; y: number; t: number; t0: number; r: number; o?: number}> = ({x, y, t, t0, r, o = 1}) => t < t0 || o <= 0 ? null : (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    {[0, 1, 2].map((j) => {const u = ((t - t0) * 0.55 + j / 3) % 1; const fadeIn = clamp((t - t0 - j * 0.35) / 0.3);
      return <circle key={j} cx={x} cy={y} r={r * (0.15 + 0.85 * u)} fill="none" stroke={GOLDL} strokeWidth={5} opacity={fadeIn * (1 - u) * 0.9} />;})}
  </svg>
);

// =====================================================================================
// STORYBOARD (line → picture → what it says). Written before animating (RUNBOOK §5a).
// Through-line: THE JAR OF WATER with a gold LABEL TAG tied to its neck. The tag is "what we call it" (GOOD / REFORM); the water is
// "what it brings". The jar opens the episode, comes back for "water", hides a crack under its GOOD tag in the hard part, and the hook
// returns at the end with a magnifier on the water (callback). The tag also hangs on the book (religion) and on the earth (2:11).
//  0 Sure you're only doing good?        → frame 1 at full brightness: SURE YOU'RE ONLY / DOING GOOD? + فَسَاد; a glass jar of clear
//                                          water with a gold tag GOOD swinging from its neck (motion from frame 1), a ✓ draws beside it
//  1 The Qur'an warns: maybe not.        → the water clouds from the bottom up, the ✓ turns into a red "?"; a red stamp MAYBE NOT.
//  2 One word: fasād.                    → headline, jar and stamp lift away; the Arabic word swells to the centre: "fasād · corruption"
//  3 Corruption: removed from its sound  → one lamp, lit and glowing: SOUND ✓; a three-stop track below (SOUND · NO PURPOSE · HARM),
//    condition,                            the marker on SOUND
//  4 until it stops serving its purpose, → the lamp goes dark; the marker slides to NO PURPOSE
//  5 or starts to cause harm.            → the lamp cracks red and a red flame rises from it; marker on HARM ✗
//  6 Water is corrupted … used safely.   → the jar again: clear ✓ SAFE TO USE, then it turns murky ✗ NO LONGER SAFE
//  7 Religion was revealed to reform.    → an open book with the gold tag REFORM ✓: REVEALED TO REFORM
//  8 Misused to spread hatred,           → a megaphone at the left blasts red jagged waves across the book: MISUSED
//  9 a source of reform becomes … harm.  → the tag flips REFORM → HARM (red): A SOURCE OF HARM
// 10–14 God says: 2:11–12 (verse window) → three short cards (2:11 a, 2:11 b, 2:12; key words turn gold as spoken); calm under them:
//                                          the earth draws on (2:11 a), the gold tag REFORM hangs on it (2:11 b, "We are only bringing
//                                          reform"), thin red cracks spread over the earth and the tag is struck (2:12)
// 15 Here's the hard part.               → the light dims: THE HARD PART
// 16 One of the most dangerous forms:    → MOST DANGEROUS; the jar returns with its GOOD tag, a crack hidden under the tag
// 17 causing harm while believing …good → the tag swings aside: the crack shows, red drops leak below: HARM (red) · BELIEVED GOOD (gold)
// 18 Then every warning feels like an   → a person (point of light) at the right; a WARNING bubble travels in from the left; on "attack"
//    attack,                               it turns red, and a shield snaps up in front of the person
// 19 and the door to correction closes. → a door swings shut between them; the CORRECTION bubble is left outside; a lock clicks
// 20 So the question isn't what we call  → the big tag REFORM / GOOD: WHAT WE CALL IT, struck ✗
//    our actions.
// 21 It's what they bring into the lives → one point sends ripples out to five people who light up: WHAT IT BRINGS ✓
//    of others.
// 22 Sure you're only doing good?        → callback to frame 1: the same headline, the jar and its GOOD tag
// 23 Look at what it brings.             → a magnifier moves from the tag to the water: LOOK AT WHAT IT BRINGS
// 24–27 end question                     → WHEN SOMEONE WARNS YOU / WHAT DO YOU HEAR?; two cards AN ATTACK (shield) | A CORRECTION (compass),
//                                          OR between, each lit as it is said; TELL ME BELOW with a speech bubble and a down arrow
// 28–29 follow line                      → end card: the book, ONE QUR'ANIC WORD A DAY / Follow for tomorrow's.
// SILENT TEST: muted, the GOOD tag over clouding water and the MAYBE NOT stamp, the lamp going lit → dark → cracked and burning on a
// SOUND → HARM track, the jar turning murky, the REFORM tag flipping to HARM under the megaphone, the cracking earth with its struck
// REFORM tag, the crack hidden under the GOOD tag, the warning bubble met by a shield and a closing door, the struck tag vs the people
// lit by ripples, and the magnifier on the water carry the argument. Each picture belongs to its own line.
// =====================================================================================

const FASAD = 'فَسَاد';
const ArW: React.FC<{y: number; size: number; o?: number; zoom?: number; x?: number}> = ({y, size, o = 1, zoom = 0, x = 0}) => o <= 0 ? null : (
  <div style={{opacity: o}}>
    <Glow x={CX + x} y={y + size * 0.75} r={size * 1.4 + 60 * zoom} o={0.5 + 0.25 * zoom} />
    <div dir="rtl" lang="ar" style={{position: 'absolute', left: x, top: y, width: W, height: size * 1.5, textAlign: 'center', fontFamily: F.arw, fontSize: size, lineHeight: `${size * 1.5}px`,
      color: '#efc874', transform: `scale(${1 + 0.12 * zoom})`, transformOrigin: '50% 60%', textShadow: `0 10px 30px rgba(0,0,0,.55), 0 0 ${60 + 40 * zoom}px rgba(241,208,138,${0.35 + 0.25 * zoom})`}}>{FASAD}</div>
  </div>
);
const Translit: React.FC<{y: number; o?: number; size?: number}> = ({y, o = 1, size = 50}) => o <= 0 ? null :
  <Line1 y={y}><span style={{opacity: o, fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: size, color: CREAM}}>fasād · <span style={{...GOLDT, padding: '0.12em 0.2em 0.04em 0.06em', margin: '-0.12em -0.14em -0.04em -0.06em'}}>corruption</span></span></Line1>;

// ---------- drawings ----------
// glass jar of water: m = 0 clear → 1 murky; crack 0→1 draws a red crack on the right side; leak > 0 drips below the crack
const CLEAR = [150, 190, 235, 0.42], MURK = [112, 84, 46, 0.86];
const Jar: React.FC<{x: number; y: number; s?: number; m?: number; crack?: number; leak?: number; t?: number; o?: number; level?: number}> = ({x, y, s = 1, m = 0, crack = 0, leak = 0, t = 0, o = 1, level = 0.78}) => {
  if (o <= 0) return null;
  const c = CLEAR.map((v, j) => mix(v, MURK[j], clamp(m)));
  const col = `rgba(${c[0].toFixed(0)},${c[1].toFixed(0)},${c[2].toFixed(0)},${c[3].toFixed(2)})`;
  // body: neck 70 wide at top (y −190), shoulders, body 220 wide, base at y +170 (unscaled, centred on 0,0)
  const body = 'M -40 -190 L -40 -150 C -40 -128 -112 -118 -112 -70 L -112 140 Q -112 172 -80 172 L 80 172 Q 112 172 112 140 L 112 -70 C 112 -118 40 -128 40 -150 L 40 -190';
  const wy = 172 - 300 * level;
  const cr = 'M 112 -30 L 84 -6 L 104 20 L 76 46 L 96 70 L 70 96';
  return <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: o, overflow: 'visible', filter: 'drop-shadow(0 16px 26px rgba(0,0,0,.5))'}}>
    <defs><clipPath id={`jc${Math.round(x)}${Math.round(y)}`}><path d={body + ' Z'} /></clipPath></defs>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={186} rx={150} ry={20} fill="rgba(0,0,0,.35)" />
      <g clipPath={`url(#jc${Math.round(x)}${Math.round(y)})`}>
        <rect x={-130} y={wy} width={260} height={400} fill={col} />
        <path d={`M -130 ${wy} Q -65 ${wy - 10 + 6 * Math.sin(t * 2.2)} 0 ${wy} T 130 ${wy}`} stroke={m > 0.5 ? '#c9a06a' : '#e4f0ff'} strokeWidth={4} fill="none" opacity={0.8} />
        {m > 0.05 && [[-60, 120, 26], [30, 90, 20], [-20, 40, 16], [60, 10, 22], [-70, -20, 14], [10, 140, 18]].map(([px, py, r], j) =>
          <circle key={j} cx={px + 8 * Math.sin(t * 1.3 + j)} cy={py - (1 - clamp(m)) * 120 - 6 * Math.cos(t + j)} r={r} fill="#5a4024" opacity={0.55 * clamp(m * 1.5 - j * 0.08)} />)}
        <rect x={-96} y={-90} width={22} height={210} rx={11} fill="#fff" opacity={0.14} />
      </g>
      <path d={body} fill="none" stroke={CREAM} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
      <rect x={-52} y={-208} width={104} height={26} rx={8} fill="rgba(13,23,42,.9)" stroke={GOLDL} strokeWidth={6} />
      {crack > 0 && <path d={cr} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(crack)} stroke={RED} strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" />}
      {leak > 0 && [0, 1, 2].map((j) => {const u = ((t * 0.9) + j / 3) % 1; return <path key={j} d="M 0 -14 C 8 -2 10 6 0 12 C -10 6 -8 -2 0 -14 Z" fill={RED}
        transform={`translate(${84 - 6 * u} ${104 + u * 170}) scale(1.6)`} opacity={clamp(leak) * (1 - u) * 0.95} />;})}
    </g>
  </svg>;
};
// the label tag (through-line): hangs from (ax, ay) on a string; swing in degrees; text flips A→B at flip (0→1); red kind for harm
const LabelTag: React.FC<{ax: number; ay: number; text: string; text2?: string; flip?: number; swing?: number; s?: number; o?: number; red2?: boolean; red?: boolean;
  strike?: number; len?: number; w?: number}> = ({ax, ay, text, text2, flip = 0, swing = 0, s = 1, o = 1, red2 = true, red = false, strike = 0, len = 70, w = 250}) => {
  if (o <= 0 || s <= 0) return null;
  const showB = flip >= 0.5 && text2 !== undefined; const sy = Math.abs(Math.cos(clamp(flip) * Math.PI));
  const isRed = red || (showB && red2);
  const h = 104, x0 = -w / 2 + 20, y0 = len;
  const shape = `M ${x0} ${y0 + 20} L ${x0 + 34} ${y0} L ${x0 + w} ${y0} Q ${x0 + w + 12} ${y0} ${x0 + w + 12} ${y0 + 12} L ${x0 + w + 12} ${y0 + h - 12} Q ${x0 + w + 12} ${y0 + h} ${x0 + w} ${y0 + h} L ${x0 + 34} ${y0 + h} L ${x0} ${y0 + h - 20} Z`;
  return <div style={{position: 'absolute', left: ax, top: ay, width: 0, height: 0, opacity: o, transform: `rotate(${swing}deg) scale(${s})`, transformOrigin: '0 0'}}>
    <svg width={w + 60} height={len + h + 20} viewBox={`${-w / 2 - 20} -10 ${w + 60} ${len + h + 20}`} style={{position: 'absolute', left: -w / 2 - 20, top: -10, overflow: 'visible',
      filter: isRed ? 'drop-shadow(0 0 14px rgba(217,98,79,.45))' : 'drop-shadow(0 0 16px rgba(241,208,138,.45)) drop-shadow(0 10px 18px rgba(0,0,0,.45))'}}>
      <defs><linearGradient id="tagG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8e4ad" /><stop offset="1" stopColor="#d6a54c" /></linearGradient></defs>
      <path d={`M 0 0 C 6 ${len * 0.4} ${x0 + 20} ${y0 - 10} ${x0 + 30} ${y0 + h / 2}`} stroke={CREAM} strokeWidth={3.5} fill="none" />
      <circle cx={0} cy={0} r={7} fill={GOLDL} />
      <g transform={`translate(0 ${y0 + h / 2}) scale(1 ${Math.max(0.02, sy)}) translate(0 ${-(y0 + h / 2)})`}>
        <path d={shape} fill={isRed ? 'rgba(70,26,22,.95)' : 'url(#tagG)'} stroke={isRed ? RED : GOLDL} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={x0 + 30} cy={y0 + h / 2} r={9} fill={NAVY} stroke={isRed ? RED : BROWN} strokeWidth={3} />
      </g>
    </svg>
    <div style={{position: 'absolute', left: x0 + 44, top: y0, width: w - 44, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center',
      transform: `scaleY(${Math.max(0.02, sy)})`, fontFamily: F.cinzelB, fontSize: 46, letterSpacing: '0.08em', color: isRed ? '#f3c2b8' : INK}}>
      <StrikeIn p={strike} sw={8}><span>{showB ? text2 : text}</span></StrikeIn>
    </div>
  </div>;
};
const Stamp: React.FC<{x: number; y: number; p: number; text: string; rot?: number; size?: number}> = ({x, y, p, text, rot = -8, size = 66}) => p <= 0 ? null :
  <div style={{position: 'absolute', left: x - 330, top: y - 70, width: 660, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(p * 3),
    transform: `rotate(${rot}deg) scale(${1.5 - 0.5 * Math.min(1.04, p)})`}}>
    <div style={{padding: '10px 34px', border: `7px solid ${RED}`, borderRadius: 16, fontFamily: F.cinzelB, fontSize: size, letterSpacing: '0.08em', color: RED,
      background: 'rgba(40,14,14,.55)', boxShadow: '0 12px 30px rgba(0,0,0,.5)'}}>{text}</div>
  </div>;
// lamp bulb: lit (glow), dark, broken (red crack + flame)
const Bulb: React.FC<{x: number; y: number; size: number; lit: number; broken: number; t: number; o?: number}> = ({x, y, size, lit, broken, t, o = 1}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: o}}>
    <Glow x={x} y={y - size * 0.08} r={size * 0.95} o={0.95 * lit} />
    {lit > 0.02 && <div style={{position: 'absolute', left: x - size * 0.2, top: y - size * 0.2, width: size * 0.4, height: size * 0.4, borderRadius: '50%', opacity: lit * 0.85,
      background: 'radial-gradient(circle at 42% 38%, #fffbe9 0%, #f6d98f 45%, rgba(214,165,76,.35) 72%, rgba(214,165,76,0) 100%)'}} />}
    <Icon name="bulb" x={x} y={y} size={size} p={1} sw={8} c={lit > 0.5 ? GOLDL : mix(0, 1, broken) > 0.5 ? '#c9b8a8' : SLATE} glow={0.2 + 0.6 * lit} />
    {broken > 0 && <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(0 0 10px rgba(217,98,79,.6))'}}>
      <path d={`M ${x - size * 0.03} ${y - size * 0.19} L ${x + size * 0.05} ${y - size * 0.1} L ${x - size * 0.04} ${y - size * 0.01} L ${x + size * 0.04} ${y + size * 0.08}`}
        pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(broken * 1.6)} stroke={RED} strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    </svg>}
    {broken > 0.3 && <Icon name="flame" x={x + size * 0.3 + 4 * Math.sin(t * 9)} y={y - size * 0.3} size={size * 0.42 * (0.85 + 0.15 * Math.sin(t * 11))} p={clamp((broken - 0.3) * 2.5)} sw={7} c={RED} glow={0} />}
  </div>
);

// ---------- scene A: hook (frame 1) → maybe not → one word ----------
const SceneHook: React.FC<{t: number}> = ({t}) => {
  const tNot = wt(1, 'maybe');
  const murk = clamp((t - tNot + 0.2) / 1.1), ck = outQuint((t - 0.35) / 0.45), q = outQuint((t - tNot - 0.1) / 0.3);
  const stamp = sp(t, wt(1, 'not') - 0.12, 11, 190);
  const out = quint((t - ST[2] + 0.3) / 0.25);
  const z = inOut((t - ST[2] + 0.2) / 0.6);
  const leave = inQuint((t - ST[3] + 0.35) / 0.3);
  const swing = 9 * Math.sin(t * 2.6) * Math.exp(-t * 0.12) + 2;
  return (
    <AbsoluteFill style={{opacity: 1 - leave}}>
      <div style={{opacity: 1 - out, transform: `translateY(${-40 * out}px)`}}>
        <Line1 y={376}><span style={{fontFamily: F.cinzelB, fontSize: 70, letterSpacing: '0.05em', color: CREAM}}>SURE YOU'RE ONLY</span></Line1>
        <Line1 y={458}><span style={{...bigTxt(92)}}>DOING GOOD?</span></Line1>
        <Jar x={430} y={1050} s={1.1} m={murk} t={t} />
        <LabelTag ax={474} ay={864} text="GOOD" swing={-28 + swing} len={60} />
        <div style={{opacity: 1 - q}}><CheckMark x={890} y={980} s={96} p={ck} /></div>
        {q > 0 && <div style={{position: 'absolute', left: 840, top: 900, width: 110, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 130, color: RED, opacity: q,
          transform: `scale(${0.6 + 0.4 * q})`}}>?</div>}
        <Stamp x={600} y={1135} p={stamp} text="MAYBE NOT." />
      </div>
      <Line1 y={420}><KType text="ONE WORD" t={t} tin={ST[2] - 0.1} size={84} color={GOLDT} /></Line1>
      <ArW y={lerp(594, 600, z)} size={lerp(104, 170, z)} zoom={z} />
      <Translit y={lerp(1000, 900, z)} o={outQuint((t - wt(2, 'fasād') + 0.1) / 0.4)} />
    </AbsoluteFill>
  );
};

// ---------- scene B: sound → no purpose → harm (the lamp on a track) ----------
const SceneLamp: React.FC<{t: number}> = ({t}) => {
  const tS = wt(3, 'sound'), tP = wt(4, 'purpose'), tH = wt(5, 'harm');
  const ent = sp(t, ST[3] - 0.1, 13, 140);
  const lit = 1 - clamp((t - wt(4, 'stops') + 0.1) / 0.45);
  const broken = clamp((t - wt(5, 'cause') + 0.05) / 0.7);
  const pos = t < ST[4] ? 0 : t < ST[5] ? inOut((t - wt(4, 'stops') + 0.1) / 0.5) : 1 + inOut((t - wt(5, 'starts') + 0.1) / 0.5);
  const stops = [{x: 200, l: 'SOUND'}, {x: 540, l: 'NO PURPOSE'}, {x: 880, l: 'HARM'}];
  const mx = pos <= 1 ? lerp(200, 540, pos) : lerp(540, 880, pos - 1);
  const ok = outQuint((t - tS + 0.05) / 0.35), xH = outQuint((t - tH + 0.02) / 0.35);
  return (
    <AbsoluteFill style={{opacity: clamp(ent * 2)}}>
      <Line1 y={404}><KType text="CORRUPTION" t={t} tin={ST[3] - 0.1} size={92} color={GOLDT} /></Line1>
      <Line1 y={516}><span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 46, color: CREAM, opacity: outQuint((t - wt(3, 'removed') + 0.1) / 0.4)}}>removed from its sound condition</span></Line1>
      <div style={{transform: `scale(${Math.min(1.04, 0.85 + 0.15 * ent)})`, transformOrigin: '540px 900px', position: 'absolute', left: 0, top: 0, width: W, height: H}}>
        <Bulb x={540} y={880} size={470} lit={lit * clamp(ent)} broken={broken} t={t} />
      </div>
      <CheckMark x={800} y={720} s={80} p={ok * lit} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={200} y1={1150} x2={880} y2={1150} stroke={GOLD} strokeWidth={5} opacity={0.7} strokeLinecap="round" />
        <line x1={200} y1={1150} x2={mx} y2={1150} stroke={pos > 1 ? RED : GOLDL} strokeWidth={8} strokeLinecap="round" />
        {stops.map((s, j) => <circle key={j} cx={s.x} cy={1150} r={13} fill={NAVY} stroke={j === 2 && pos > 1.5 ? RED : GOLDL} strokeWidth={5} />)}
        <circle cx={mx} cy={1150} r={20} fill={pos > 1.5 ? RED : GOLDL} />
      </svg>
      {stops.map((s, j) => {const on = j === 0 ? 1 : j === 1 ? clamp(pos * 2 - 0.6) : clamp((pos - 1) * 2 - 0.6);
        return <div key={j} style={{position: 'absolute', left: s.x - 170, top: 1180, width: 340, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 30, letterSpacing: '0.1em',
          color: j === 2 ? (on > 0.5 ? RED : CREAM) : on > 0.5 ? GOLDL : CREAM, opacity: 0.45 + 0.55 * on}}>{s.l}</div>;})}
      <Mark kind="x" x={980} y={1060} size={66} p={xH} sw={10} />
    </AbsoluteFill>
  );
};

// ---------- scene C: water ----------
const SceneWater: React.FC<{t: number}> = ({t}) => {
  const ent = sp(t, ST[6] - 0.15, 13, 140);
  const tN = wt(6, 'no');
  const m = clamp((t - wt(6, 'corrupted') + 0.1) / 1.6);
  const ok = outQuint((t - ST[6] - 0.15) / 0.35) * (1 - clamp((t - wt(6, 'corrupted') + 0.1) / 0.3));
  const xN = outQuint((t - wt(6, 'safely') + 0.05) / 0.35);
  const lab2 = outQuint((t - tN + 0.1) / 0.35);
  return (
    <AbsoluteFill style={{opacity: clamp(ent * 2)}}>
      <Line1 y={404}><KType text="WATER" t={t} tin={ST[6] - 0.1} size={100} color={GOLDT} /></Line1>
      <div style={{transform: `scale(${Math.min(1.04, 0.85 + 0.15 * ent)})`, transformOrigin: '540px 1000px', position: 'absolute', left: 0, top: 0, width: W, height: H}}>
        <Jar x={540} y={950} s={1.15} m={m} t={t} />
      </div>
      <CheckMark x={820} y={760} s={84} p={ok} />
      <Mark kind="x" x={820} y={760} size={84} p={xN} sw={12} />
      <Tag x={CX} y={1210} p={1 - lab2} c={GOLDL} size={34} w={900}>SAFE TO USE</Tag>
      <Tag x={CX} y={1210} p={lab2} c={RED} size={34} w={900}>NO LONGER SAFE</Tag>
    </AbsoluteFill>
  );
};

// ---------- scene D: religion revealed to reform → misused → source of harm ----------
const SceneBook: React.FC<{t: number}> = ({t}) => {
  const b = sp(t, ST[7] - 0.15, 13, 140), tg = sp(t, wt(7, 'reform') - 0.25, 11, 160);
  const mg = sp(t, ST[8] - 0.1, 13, 150), tH = wt(8, 'hatred');
  const flip = clamp((t - wt(9, 'becomes') + 0.05) / 0.45);
  const ok = outQuint((t - wt(7, 'reform') + 0.05) / 0.35) * (1 - clamp(mg * 2));
  const dimB = clamp((t - tH + 0.2) / 0.6);
  const head = t < ST[8] - 0.2 ? 0 : t < ST[9] - 0.2 ? 1 : 2;
  return (
    <AbsoluteFill style={{opacity: clamp(b * 2)}}>
      <Line1 y={404}><KType text="REVEALED TO REFORM" t={t} tin={ST[7] - 0.1} tout={ST[8] - 0.45} size={70} color={GOLDT} /></Line1>
      <Line1 y={404}><KType text="MISUSED" t={t} tin={ST[8] - 0.12} tout={ST[9] - 0.45} size={96} color={{color: RED}} /></Line1>
      <Line1 y={404}><KType text="A SOURCE OF HARM" t={t} tin={ST[9] - 0.12} size={76} color={{color: RED}} /></Line1>
      {head >= 0 && <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `scale(${Math.min(1.04, 0.85 + 0.15 * b)})`, transformOrigin: '640px 960px', opacity: 1 - 0.35 * dimB}}>
        <Glow x={640} y={950} r={300} o={0.55 * (1 - 0.7 * dimB)} />
        <Icon name="book" x={640} y={960} size={500} p={clamp(b * 1.3)} sw={9} c={GOLDL} />
      </div>}
      <LabelTag ax={860} ay={800} text="REFORM" text2="HARM" flip={flip} swing={10 * Math.sin(t * 2.2) - 6} s={Math.min(1.05, tg)} o={clamp(tg * 2)} len={56} w={270} />
      <CheckMark x={430} y={720} s={76} p={ok} />
      {mg > 0 && <div style={{opacity: clamp(mg * 2)}}>
        <Icon name="speakerphone" x={170} y={1000} size={210} p={clamp(mg * 1.4)} sw={7} c={RED} rot={-10} glow={0} />
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(0 0 10px rgba(217,98,79,.5))'}}>
          {[0, 1, 2].map((j) => {const u = clamp((t - tH + 0.35 - j * 0.22) / 0.9); const x0 = 275, yy = 985 + (j - 1) * 80;
            let d = `M ${x0} ${yy}`; for (let s = 1; s <= 4; s++) d += ` L ${x0 + s * 38} ${yy + (s % 2 ? -24 : 24)}`;
            return u <= 0 ? null : <path key={j} d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - u} stroke={RED} strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.9} />;})}
        </svg>
      </div>}
    </AbsoluteFill>
  );
};

// ---------- scene E: verse window (2:11–12), calm: the earth, the REFORM tag, cracks ----------
const SceneEarth: React.FC<{t: number}> = ({t}) => {
  const g = clamp((t - ST[11] - 0.3) / 1.6);
  const tg = clamp((t - wt(12, 'reform') + 0.4) / 0.8);
  const cr = clamp((t - wt(13, 'causing') + 0.3) / 2.2);
  const st = clamp((t - wt(13, 'corruption') - 0.1) / 0.6);
  const eo = clamp((t - wt(14, 'realise') + 0.2) / 0.6);
  const cracks = ['M 548 870 L 520 940 L 560 1000 L 526 1080 L 548 1150', 'M 560 1000 L 620 1020 L 650 1080 L 700 1100', 'M 520 940 L 460 970 L 420 1040 L 380 1060', 'M 526 1080 L 470 1120 L 450 1180'];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: clamp(g * 2)}}>
        <Glow x={540} y={1030} r={280} o={0.5 * g * (1 - 0.5 * cr)} />
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(0 0 12px rgba(241,208,138,.35))'}}>
          <circle cx={540} cy={1030} r={180} fill="rgba(20,36,66,.8)" stroke={GOLDL} strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - g} />
          {['M 540 850 C 450 920 450 1140 540 1210', 'M 540 850 C 630 920 630 1140 540 1210', 'M 540 850 L 540 1210', 'M 372 965 C 450 985 630 985 708 965', 'M 372 1095 C 450 1075 630 1075 708 1095', 'M 360 1030 L 720 1030'].map((d, j) =>
            <path key={j} d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(g * 1.6 - 0.4 - j * 0.05)} stroke={GOLD} strokeWidth={3.5} fill="none" opacity={0.8} />)}
          <path d="M 430 930 C 470 905 510 925 500 960 C 490 995 440 990 425 1020 C 410 1050 380 1030 390 995 C 398 965 405 945 430 930 Z" fill={GOLD} opacity={0.35 * clamp(g * 2 - 1)} />
          <path d="M 590 1060 C 640 1040 680 1070 665 1110 C 650 1150 600 1160 580 1130 C 565 1105 565 1072 590 1060 Z" fill={GOLD} opacity={0.35 * clamp(g * 2 - 1)} />
        </svg>
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
          {cracks.map((d, j) => {const u = clamp(cr * 1.4 - j * 0.18); return u <= 0 ? null : <path key={j} d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - u}
            stroke={RED} strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.9} />;})}
        </svg>
      </div>
      <LabelTag ax={700} ay={910} text="REFORM" swing={-18 + 2 * Math.sin(t * 1.2)} s={tg} o={clamp(tg * 2)} len={60} w={270} strike={st} />
      {eo > 0 && <div style={{opacity: eo}}><Icon name="eye-off" x={260} y={900} size={120} p={eo} sw={6} c={CREAM} glow={0} /></div>}
    </AbsoluteFill>
  );
};

// ---------- scene F: the hard part ----------
const SceneHard: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <Line1 y={720}><KType text="THE HARD PART" t={t} tin={ST[15] - 0.05} tout={ST[16] - 0.45} size={96} color={GOLDT} tr={0.03} /></Line1>
  </AbsoluteFill>
);

// ---------- scene G: most dangerous: the crack hidden under the GOOD tag ----------
const SceneHidden: React.FC<{t: number}> = ({t}) => {
  const ent = sp(t, ST[16] - 0.1, 13, 140);
  const tC = wt(17, 'causing'), tB = wt(17, 'believing');
  const lift = inOut((t - tC + 0.15) / 0.6);
  const crack = clamp((t - tC + 0.1) / 0.5), leak = clamp((t - wt(17, 'harm') + 0.1) / 0.5);
  const lH = outQuint((t - wt(17, 'harm') + 0.05) / 0.35), lB = outQuint((t - tB + 0.05) / 0.4);
  return (
    <AbsoluteFill style={{opacity: clamp(ent * 2)}}>
      <Line1 y={404}><KType text="MOST DANGEROUS" t={t} tin={ST[16] - 0.08} size={80} color={GOLDT} /></Line1>
      <div style={{transform: `scale(${Math.min(1.04, 0.85 + 0.15 * ent)})`, transformOrigin: '540px 1000px', position: 'absolute', left: 0, top: 0, width: W, height: H}}>
        <Jar x={470} y={990} s={1.1} m={0} crack={crack} leak={leak} t={t} />
        <LabelTag ax={556} ay={792} text="GOOD" swing={lerp(-4, 46, lift) + 2.5 * Math.sin(t * 2.4)} len={150} w={250} />
      </div>
      <Tag x={800} y={1150} p={lH} c={RED} size={42} w={300}>HARM</Tag>
      <div style={{position: 'absolute', left: 40, top: 640, width: 420, textAlign: 'center', opacity: lB, transform: `translateY(${(1 - lB) * 14}px)`,
        fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 50, ...GOLDT, padding: '0.1em 0.2em'}}>believed good</div>
    </AbsoluteFill>
  );
};

// ---------- scene H: every warning feels like an attack → the door closes ----------
const SceneWarn: React.FC<{t: number}> = ({t}) => {
  const ent = sp(t, ST[18] - 0.1, 13, 140);
  const tA = wt(18, 'attack');
  const tr = inOut((t - wt(18, 'warning') + 0.1) / (tA - wt(18, 'warning') + 0.05));
  const red = t > tA - 0.08;
  const sh = sp(t, tA - 0.05, 11, 190);
  const bx = lerp(230, 520, tr) - (red ? 60 * outQuint((t - tA) / 0.3) : 0);
  const dr = inOut((t - wt(19, 'door') + 0.15) / 0.5), cl = inOut((t - wt(19, 'closes') + 0.05) / 0.45), lk = sp(t, wt(19, 'closes') + 0.25, 12, 200);
  const corr = outQuint((t - wt(19, 'correction') + 0.15) / 0.35);
  const doorW = 220 * (1 - 0.86 * cl);
  return (
    <AbsoluteFill style={{opacity: clamp(ent * 2)}}>
      <Line1 y={384}><KType text="EVERY WARNING" t={t} tin={ST[18] - 0.08} tout={ST[19] - 0.45} size={70} color={{color: CREAM}} /></Line1>
      <Line1 y={474}><KType text="FEELS LIKE AN ATTACK" t={t} tin={tA - 0.25} tout={ST[19] - 0.45} size={64} color={{color: RED}} /></Line1>
      <Line1 y={420}><KType text="THE DOOR CLOSES" t={t} tin={ST[19] - 0.12} size={80} color={GOLDT} /></Line1>
      <Person x={905} y={960} p={ent} r={30} label="YOU" ls={30} />
      {sh > 0 && <div style={{opacity: clamp(sh * 2) * (1 - clamp(dr * 2)), transform: `scale(${Math.min(1.06, 0.5 + 0.5 * sh)})`, transformOrigin: '760px 960px', position: 'absolute', left: 0, top: 0, width: W, height: H}}>
        <Icon name="shield-heart" x={750} y={960} size={190} p={1} sw={8} c={CREAM} glow={0.3} />
      </div>}
      <Bubble x={bx} y={900} w={red ? 280 : 300} h={110} kind={red ? 'red' : 'cream'} label={red ? 'ATTACK?' : 'WARNING'} fs={34} o={clamp(ent * 2) * (1 - corr)} s={1} />
      <Bubble x={300} y={900} w={350} h={110} kind="gold" label="CORRECTION" fs={34} o={corr} s={Math.min(1.04, 0.6 + 0.4 * corr)} />
      {dr > 0 && <div style={{opacity: clamp(dr * 2)}}>
        <div style={{position: 'absolute', left: 520, top: 760, width: 230, height: 420, borderRadius: '14px 14px 0 0', border: `6px solid ${GOLDL}`, boxSizing: 'border-box',
          background: 'rgba(13,23,42,.6)', boxShadow: '0 0 24px rgba(241,208,138,.35)'}} />
        <div style={{position: 'absolute', left: 525, top: 766, width: doorW, height: 409, borderRadius: '8px 8px 0 0', background: 'linear-gradient(90deg,#c99a48,#8c6629)',
          boxShadow: 'inset 0 0 0 3px #f1d08a'}}>
          <div style={{position: 'absolute', right: 18, top: 200, width: 16, height: 16, borderRadius: '50%', background: INK, opacity: clamp(1 - cl * 3)}} />
        </div>
        {cl > 0.98 && <div style={{position: 'absolute', left: 525, top: 766, width: 220, height: 409, borderRadius: '8px 8px 0 0', background: 'linear-gradient(90deg,#c99a48,#8c6629)',
          boxShadow: 'inset 0 0 0 3px #f1d08a, 0 0 30px rgba(241,208,138,.3)'}} />}
        {lk > 0 && <div style={{opacity: clamp(lk * 2), transform: `scale(${Math.min(1.06, 0.5 + 0.5 * lk)})`, transformOrigin: '635px 975px', position: 'absolute', left: 0, top: 0, width: W, height: H}}>
          <Icon name="lock" x={635} y={975} size={120} p={1} sw={7} c={INK} glow={0} />
        </div>}
      </div>}
    </AbsoluteFill>
  );
};

// ---------- scene I: not what we call it, but what it brings ----------
const SceneBrings: React.FC<{t: number}> = ({t}) => {
  const ent = sp(t, ST[20] - 0.1, 13, 140);
  const st = outQuint((t - wt(20, 'actions') + 0.05) / 0.4);
  const out = inOut((t - ST[21] + 0.25) / 0.4);
  const tB = wt(21, 'bring');
  const ppl = [[220, 930], [360, 1150], [720, 1150], [860, 930], [540, 760]];
  return (
    <AbsoluteFill style={{opacity: clamp(ent * 2)}}>
      <div style={{opacity: 1 - out, transform: `translateY(${-30 * out}px)`}}>
        <Line1 y={404}><StrikeIn p={st} sw={10}><KType text="WHAT WE CALL IT" t={t} tin={ST[20] - 0.08} size={78} color={{color: CREAM}} /></StrikeIn></Line1>
        <LabelTag ax={400} ay={700} text="REFORM" swing={-6 + 4 * Math.sin(t * 2)} s={Math.min(1.05, ent) * 1.15} len={70} w={270} strike={st} />
        <LabelTag ax={700} ay={760} text="GOOD" swing={8 + 4 * Math.sin(t * 2 + 1)} s={Math.min(1.05, sp(t, ST[20] + 0.25, 13, 140)) * 1.15} len={110} w={240} strike={st} />
        <Mark kind="x" x={880} y={1150} size={90} p={st} sw={12} />
      </div>
      <Line1 y={404}><KType text="WHAT IT BRINGS" t={t} tin={ST[21] - 0.1} size={84} color={GOLDT} /></Line1>
      {t > ST[21] - 0.2 && <>
        <Ripples x={540} y={980} t={t} t0={tB - 0.3} r={360} />
        <Dot x={540} y={980} r={24} o={outQuint((t - ST[21] + 0.15) / 0.3)} />
        {ppl.map(([x, y], j) => {const p = sp(t, wt(21, 'lives') - 0.3 + j * 0.12, 12, 170);
          return <Person key={j} x={x} y={y} p={p} r={20} />;})}
        <Tag x={CX} y={1222} p={outQuint((t - wt(21, 'others') + 0.1) / 0.35)} c={GOLDL} size={32} w={900}>THE LIVES OF OTHERS</Tag>
      </>}
    </AbsoluteFill>
  );
};

// ---------- scene J: callback to frame 1 → look at what it brings ----------
const SceneCallback: React.FC<{t: number}> = ({t}) => {
  const enter = outQuint((t - ST[22] + 0.12) / 0.3);
  const sw2 = quint((t - ST[23] + 0.35) / 0.25);
  const mg = inOut((t - ST[23] + 0.1) / 1.0), mo = outQuint((t - ST[23] + 0.25) / 0.3);
  const mx = lerp(660, 440, mg), my = lerp(880, 1110, mg);
  return (
    <AbsoluteFill style={{opacity: enter, transform: `scale(${1.04 - 0.04 * enter})`, transformOrigin: `${CX}px 800px`}}>
      <div style={{opacity: 1 - sw2, transform: `translateY(${-30 * sw2}px)`}}>
        <Line1 y={376}><span style={{fontFamily: F.cinzelB, fontSize: 70, letterSpacing: '0.05em', color: CREAM}}>SURE YOU'RE ONLY</span></Line1>
        <Line1 y={458}><span style={{...bigTxt(92)}}>DOING GOOD?</span></Line1>
      </div>
      <Line1 y={404}><KType text="LOOK AT" t={t} tin={ST[23] - 0.15} size={70} color={{color: CREAM}} /></Line1>
      <Line1 y={488}><KType text="WHAT IT BRINGS" t={t} tin={ST[23] + 0.05} size={84} color={GOLDT} /></Line1>
      <Jar x={430} y={1050} s={1.1} m={0} t={t} />
      <LabelTag ax={474} ay={864} text="GOOD" swing={-28 + 6 * Math.sin(t * 2.6)} len={60} />
      {mo > 0 && <div style={{opacity: mo}}>
        <Glow x={mx - 20} y={my - 20} r={130} o={0.5 * mg} />
        <Icon name="search" x={mx} y={my} size={230} p={1} sw={8} c={CREAM} glow={0.3} />
      </div>}
      <Icon name="eye" x={850} y={1080} size={120} p={outQuint((t - wt(23, 'brings') + 0.1) / 0.4)} sw={6} c={GOLDL} />
      <Tag x={850} y={1150} p={outQuint((t - wt(23, 'brings') + 0.0) / 0.4)} c={GOLDL} size={30} w={360}>THE EFFECT</Tag>
    </AbsoluteFill>
  );
};

// ---------- scene K: the end question ----------
const SceneAsk: React.FC<{t: number}> = ({t}) => {
  const a = sp(t, wt(26, 'attack') - 0.25, 12, 150), b = sp(t, wt(26, 'correction') - 0.3, 12, 150);
  const ha = win(t, wt(26, 'attack') - 0.15, wt(26, 'or') + 0.05, 0.15, 0.25), hb = win(t, wt(26, 'correction') - 0.2, ST[27] + 0.1, 0.15, 0.25);
  const or = outQuint((t - wt(26, 'or') + 0.05) / 0.3);
  const tell = sp(t, ST[27] - 0.1, 12, 150);
  const pre = outQuint((t - ST[24] + 0.1) / 0.4) * (1 - clamp(a * 2));
  const Card2: React.FC<{x: number; p: number; icon: string; label: string; hi: number; red?: boolean}> = ({x, p, icon, label, hi, red}) => p <= 0 ? null :
    <div style={{position: 'absolute', left: x, top: 660, width: 400, height: 430, opacity: clamp(p * 2), transform: `scale(${Math.min(1.03, 0.75 + 0.25 * p) + 0.025 * hi})`}}>
      <Glass x={0} y={0} w={400} h={430} o={1} active={0.3 + 0.7 * hi} />
      <Icon name={icon} x={200} y={185} size={210} p={clamp(p * 1.3)} sw={7} c={red ? RED : GOLDL} />
      <div style={{position: 'absolute', top: 340, width: 400, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 36, letterSpacing: '0.04em', color: CREAM}}>{label}</div>
    </div>;
  return (
    <AbsoluteFill>
      <Line1 y={384}><KType text="WHEN SOMEONE WARNS YOU" t={t} tin={ST[24] - 0.08} size={56} color={{color: CREAM}} /></Line1>
      <Line1 y={466}><KType text="WHAT DO YOU HEAR?" t={t} tin={ST[25] - 0.12} size={70} color={GOLDT} /></Line1>
      {pre > 0 && <div style={{opacity: pre}}><Bubble x={CX} y={880} w={340} h={120} kind="cream" label="WARNING" fs={38} /></div>}
      <Card2 x={50} p={a} icon="swords" label="AN ATTACK" hi={ha} red />
      <Card2 x={630} p={b} icon="compass" label="A CORRECTION" hi={hb} />
      {or > 0 && <div style={{position: 'absolute', left: CX - 38, top: 837, width: 76, height: 76, borderRadius: '50%', opacity: or, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: NAVY, boxShadow: `inset 0 0 0 3px ${GOLD}`, fontFamily: F.cinzelB, fontSize: 28, color: GOLDL}}>OR</div>}
      {tell > 0 && <div style={{opacity: clamp(tell * 2)}}>
        <Icon name="message-circle" x={300} y={1180} size={86} p={clamp(tell * 1.3)} sw={6} c={GOLDL} />
        <div style={{position: 'absolute', left: 360, top: 1150, fontFamily: F.cinzelB, fontSize: 44, letterSpacing: '0.1em', ...GOLDT}}>TELL ME BELOW</div>
        <Icon name="arrow-down" x={890} y={1180 + 8 * Math.sin(t * 6)} size={70} p={1} sw={7} c={GOLDL} />
      </div>}
    </AbsoluteFill>
  );
};

type Scn = {a: number; b: number; C: React.FC<{t: number}>; tin?: (t: number) => React.CSSProperties; tout?: (t: number) => React.CSSProperties};
const SceneLayer: React.FC<{s: Scn; t: number}> = ({s, t}) => {
  if (t < s.a || t >= s.b) return null;
  const a = s.tin ? s.tin(t) : {}, b = s.tout ? s.tout(t) : {};
  const style: React.CSSProperties = {...a, ...b, opacity: ((a.opacity as number) ?? 1) * ((b.opacity as number) ?? 1)};
  if (a.transform && b.transform) style.transform = `${a.transform} ${b.transform}`;
  const C = s.C;
  return <AbsoluteFill style={style}><C t={t} /></AbsoluteFill>;
};
const fadeOut = (t1: number, d = 0.2) => (t: number): React.CSSProperties => ({opacity: 1 - inQuint((t - t1 + d) / d)});
const fadeIn = (t0: number, d = 0.35) => (t: number): React.CSSProperties => {const p = outQuint((t - t0) / d); return {opacity: clamp(p * 1.5), transform: `scale(${0.97 + 0.03 * p})`};};

const EndCard: React.FC<{t: number}> = ({t}) => {
  const te = t - VEND; if (te < -0.25) return null;
  const a = clamp((te + 0.25) / 0.35), q = k(t, VEND + 0.05, 0.8, outExpo), q2 = k(t, VEND + 0.35, 0.7, outExpo), q3 = k(t, LINES[29].start - 0.1, 0.6, outExpo);
  return (
    <AbsoluteFill style={{opacity: a}}>
      <Background t={t} dim={0} />
      <Chrome t={t} bar={false} />
      <div style={{position: 'absolute', left: CX - 420, top: 340, width: 840, height: 840, borderRadius: '50%', opacity: q,
        background: 'radial-gradient(circle, rgba(241,208,138,.22) 0%, rgba(241,208,138,0) 62%)'}} />
      <Img src={staticFile('img/the-mirror.jpg')} style={{position: 'absolute', height: 580, left: '50%', top: 380, borderRadius: 4,
        transform: `translateX(-50%) translateY(${(1 - q) * 30}px)`, opacity: q, boxShadow: '0 30px 70px rgba(0,0,0,.7), 0 0 0 1px rgba(241,208,138,.35)'}} />
      <Reveal p={q2} style={{left: 0, top: 1000, width: W, textAlign: 'center'}}>
        <div style={{fontFamily: F.cinzelB, fontSize: 50, letterSpacing: '0.08em', ...goldText}}>ONE QUR'ANIC WORD A DAY</div>
      </Reveal>
      <Reveal p={q3} style={{left: 0, top: 1084, width: W, textAlign: 'center'}}>
        <div style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: CREAM}}>Follow for tomorrow's.</div>
      </Reveal>
      <div style={{position: 'absolute', top: 1200, width: W, textAlign: 'center', fontFamily: F.plex, fontSize: 36, letterSpacing: 1, color: CREAM, opacity: 0.8 * q2}}>yasserfares.com</div>
    </AbsoluteFill>
  );
};

// ---------- scene schedule ----------
const SCN: Scn[] = [
  {a: -1, b: ST[3] + 0.05, C: SceneHook},
  {a: ST[3] - 0.2, b: ST[6] - 0.05, C: SceneLamp, tout: fadeOut(ST[6] - 0.05, 0.22)},
  {a: ST[6] - 0.2, b: ST[7] - 0.05, C: SceneWater, tout: fadeOut(ST[7] - 0.05)},
  {a: ST[7] - 0.2, b: ST[10] - 0.1, C: SceneBook, tout: fadeOut(ST[10] - 0.1, 0.22)},
  {a: ST[11] - 0.2, b: ST[15] - 0.05, C: SceneEarth, tout: fadeOut(ST[15] - 0.05, 0.25)},
  {a: ST[15] - 0.15, b: ST[16] - 0.05, C: SceneHard},
  {a: ST[16] - 0.2, b: ST[18] - 0.05, C: SceneHidden, tout: fadeOut(ST[18] - 0.05)},
  {a: ST[18] - 0.2, b: ST[20] - 0.05, C: SceneWarn, tout: fadeOut(ST[20] - 0.05)},
  {a: ST[20] - 0.2, b: ST[22] - 0.05, C: SceneBrings, tout: fadeOut(ST[22] - 0.05)},
  {a: ST[22] - 0.13, b: ST[24] - 0.05, C: SceneCallback, tout: fadeOut(ST[24] - 0.05)},
  {a: ST[24] - 0.2, b: VEND - 0.22, C: SceneAsk, tin: fadeIn(ST[24] - 0.2), tout: fadeOut(VEND - 0.22, 0.2)},
];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  const dim = win(t, ST[15] - 0.4, ST[16] - 0.1, 0.6, 0.8);
  const ex = EX as any;
  return (
    <AbsoluteFill>
      <Background t={t} dim={dim} />
      {t < VEND + 0.35 && <>
        {SCN.map((s, j) => <SceneLayer key={j} s={s} t={t} />)}
        {t > ST[10] - 0.4 && t < ST[11] - 0.1 && <Line1 y={560}><KType text="GOD SAYS" t={t} tin={ST[10] - 0.12} tout={ST[11] - 0.45} size={84} color={GOLDT} /></Line1>}
        <Card t={t} t0={ST[11] - 0.15} t1={ST[12] - 0.12} refTxt={'SURAH AL-BAQARAH  ·  2:11'} ar={ex['2:11a']} hl={[]} fs={56} lh={100}
          hlT={[[4, wt(11, 'corruption') - 0.05]]} lines={['“When they are told, ‘Do not spread', 'corruption on the earth,’']} />
        <Card t={t} t0={ST[12] - 0.08} t1={ST[13] - 0.12} refTxt={'SURAH AL-BAQARAH  ·  2:11'} ar={ex['2:11b']} hl={[]} fs={58} lh={104}
          hlT={[[3, wt(12, 'reform') - 0.05]]} lines={['they say, ‘We are only bringing reform.’']} />
        <Card t={t} t0={ST[13] - 0.08} t1={ST[15] - 0.3} refTxt={'SURAH AL-BAQARAH  ·  2:12'} ar={ex['2:12']} hl={[]} fs={49} lh={92}
          hlT={[[3, wt(13, 'corruption') - 0.05]]} lines={['“In truth, they are the ones causing', 'corruption, but they do not realise it.”']} />
        {LINES.map((_, i) => (i >= 1 && i <= 27 ? <Caption key={i} t={t} i={i} /> : null))}
        <Chrome t={t} />
      </>}
      {!noEnd && <EndCard t={t} />}
    </AbsoluteFill>
  );
};

export const Ep11: React.FC = () => {
  const frame = useCurrentFrame(); const t = frame / FPS;
  // loop: the end card leaves first, then frame 1 returns (no double exposure)
  const out = clamp((t - (TOTAL - 0.55)) / 0.25), back = clamp((t - (TOTAL - 0.3)) / 0.25);
  return (
    <AbsoluteFill style={{background: INK}}>
      <AbsoluteFill style={{opacity: 1 - out}}><Frame t={t} /></AbsoluteFill>
      {out > 0 && <AbsoluteFill style={{opacity: out}}><Background t={0} dim={0} /></AbsoluteFill>}
      {back > 0 && <AbsoluteFill style={{opacity: back}}><Frame t={0} noEnd /></AbsoluteFill>}
    </AbsoluteFill>
  );
};
