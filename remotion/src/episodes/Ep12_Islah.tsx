import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, continueRender, delayRender, spring} from 'remotion';
import TL from './timeline_ep12.json';
import EX from '../excerpts.json';
import {Icon, Mark, Strike, StrikeIn} from '../lib/icons';

// =====================================================================================
// One Word · 12 · iṣlāḥ — same design system as Ep04 (reference), Ep08–Ep10 (kinetic type, drawn objects, solid arrows)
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
      ONE WORD &nbsp;·&nbsp; 12 &nbsp;·&nbsp; FROM THE MIRROR</div>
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
const KEY: Record<number, string> = {1: 'You.', 2: 'iṣlāḥ.', 3: 'sound', 4: 'whole', 5: 'reach:', 6: 'self,', 7: 'online.', 8: 'Shu‘ayb:', 9: 'reform',
  10: 'able.”', 11: 'able.', 12: 'mercy.', 13: 'beyond', 14: 'hard', 15: 'within.', 16: 'anger,', 17: 'spread', 18: 'apology.', 19: 'right.', 20: 'ends',
  21: 'sharing', 22: 'first?', 23: 'self.', 24: 'harder', 25: 'sharing?', 26: 'below.'};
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
// Through-line: A HAND MIRROR (the book: "The first mirror we must clean is the self"). It answers the hook ("YOU."), comes back
// dusty for "Reform begins within", holds the red flame of undisciplined anger, is wiped clean one patch per small act of reform,
// and returns clean and lit at the callback. A small gold TOOL (the urge to fix) points at THEM on frame 1, then turns to the mirror.
//  0 Who should you fix first?          → frame 1 at full brightness: WHO SHOULD YOU / FIX FIRST? + إِصْلَاح; three people (points of
//                                          light) labelled THEM, a gold tool swinging over them (motion from frame 1)
//  1 Not them. You.                      → THEM struck red, the people dim and slide away; the tool turns; a hand mirror springs in with one
//                                          light inside it: gold stamp YOU.
//  2 One word: iṣlāḥ.                    → headline, mirror and stamp lift away; the Arabic word swells: "iṣlāḥ · reform"
//  3 Reform: restoring … sound condition → REFORM; a bowl broken in two halves with a red crack; on "restoring" the halves close and a gold
//                                          seam draws over the crack: BROKEN → SOUND ✓
//  4 No one can repair the whole world.  → THE WHOLE WORLD: a huge globe, one tiny person with a tiny tool beside it; ✗ on "world"
//  5 But everyone can begin within reach:→ the globe shrinks away to the corner; the person moves to the centre; a dashed circle draws
//                                          round him: WITHIN REACH
//  6 the self, the family,               → rings light outward: SELF (glow on the person), FAMILY (house on the first ring)
//  7 the workplace, and the words … online → WORK (briefcase, second ring), ONLINE (phone, third ring), each ticked as it is said
//  8 The Qur'an records … Shu'ayb:       → verse window (calm, no music): IN THE QUR'AN / THE WORDS OF SHU'AYB (words only, no figure);
//                                          the circle stays, slowly settling
//  9–10 "I desire only to bring reform   → card SURAH HUD · 11:88, ٱلۡإِصۡلَٰحَ lights on "reform", مَا ٱسۡتَطَعۡتُ on "able"; under it the
//       as far as I am able."              circle's boundary turns from dashed to solid gold
// 11 As far as I am able.                → (still the verse window) the inside of the circle fills with warm light up to the boundary
// 12 Responsibility, and mercy.          → two panels: RESPONSIBILITY (a backpack) | MERCY (a heart), each lit as it is said
// 13 You're not asked to carry what's    → the person inside the circle with the small pack ✓; a huge boulder outside it ✗ BEYOND YOU
//    beyond you.
// 14 Here's the hard part.               → the light dims: THE HARD PART
// 15 Reform begins within.               → REFORM BEGINS / WITHIN: the mirror returns, dull with dust; four arrows point into it
// 16 If you haven't disciplined … anger, → UNDISCIPLINED / ANGER: a red flame grows inside the dusty mirror
// 17 you may spread anger in the name of → SPREADS: red jagged waves travel from the mirror to three people, who turn red;
//    religious passion.                    "in the name of religious passion"
// 18–21 It can begin with an apology. …  → REFORM MAY BEGIN WITH: a four-row checklist (AN APOLOGY · RETURNING A RIGHT · ENDING AN
//                                          ARGUMENT · NOT SHARING ANGER), each ticked on its words; each tick wipes a quarter of the dust
//                                          off the mirror beside it, and the flame goes out
// 22 Who should you fix first?           → callback to frame 1: the same headline; the THEM people appear struck, faintly
// 23 The first mirror we must clean is   → the clean mirror springs up, lit, sparkling: THE FIRST MIRROR / THE SELF
//    the self.
// 24–26 end question                     → WHICH IS HARDER / FOR YOU?; two cards AN APOLOGY (message-heart) | NOT SHARING (share-off),
//                                          OR between, each lit as it is said; TELL ME BELOW with a speech bubble and a down arrow
// 27–28 follow line                      → end card: the book, ONE QUR'ANIC WORD A DAY / Follow for tomorrow's.
// SILENT TEST: muted, the struck THEM and the YOU stamp on a mirror, the broken bowl mended with a gold seam, the tiny person beside the
// huge globe, the circle of reach lighting SELF → FAMILY → WORK → ONLINE, the verse card over the boundary of that circle, the small pack
// ✓ vs the boulder ✗, the dusty mirror with a red flame spreading red to others, the checklist wiping the mirror clean, and the clean
// lit mirror at the callback carry the argument. Each picture belongs to its own line.
// =====================================================================================

const ISLAH = 'إِصْلَاح';
const ArW: React.FC<{y: number; size: number; o?: number; zoom?: number; x?: number}> = ({y, size, o = 1, zoom = 0, x = 0}) => o <= 0 ? null : (
  <div style={{opacity: o}}>
    <Glow x={CX + x} y={y + size * 0.75} r={size * 1.4 + 60 * zoom} o={0.5 + 0.25 * zoom} />
    <div dir="rtl" lang="ar" style={{position: 'absolute', left: x, top: y, width: W, height: size * 1.5, textAlign: 'center', fontFamily: F.arw, fontSize: size, lineHeight: `${size * 1.5}px`,
      color: '#efc874', transform: `scale(${1 + 0.12 * zoom})`, transformOrigin: '50% 60%', textShadow: `0 10px 30px rgba(0,0,0,.55), 0 0 ${60 + 40 * zoom}px rgba(241,208,138,${0.35 + 0.25 * zoom})`}}>{ISLAH}</div>
  </div>
);
const Translit: React.FC<{y: number; o?: number; size?: number}> = ({y, o = 1, size = 50}) => o <= 0 ? null :
  <Line1 y={y}><span style={{opacity: o, fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: size, color: CREAM}}>iṣlāḥ · <span style={{...GOLDT, padding: '0.12em 0.2em 0.04em 0.06em', margin: '-0.12em -0.14em -0.04em -0.06em'}}>reform</span></span></Line1>;
const Stamp: React.FC<{x: number; y: number; p: number; text: string; rot?: number; size?: number; gold?: boolean; w?: number}> = ({x, y, p, text, rot = -8, size = 66, gold, w = 660}) => p <= 0 ? null :
  <div style={{position: 'absolute', left: x - w / 2, top: y - 70, width: w, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(p * 3),
    transform: `rotate(${rot}deg) scale(${1.5 - 0.5 * Math.min(1.04, p)})`}}>
    <div style={{padding: '10px 34px', border: `7px solid ${gold ? GOLDL : RED}`, borderRadius: 16, fontFamily: F.cinzelB, fontSize: size, letterSpacing: '0.08em',
      color: RED, background: gold ? 'rgba(30,26,14,.6)' : 'rgba(40,14,14,.55)', boxShadow: '0 12px 30px rgba(0,0,0,.5)'}}><span style={gold ? {...goldText, padding: '0 0.1em'} : {}}>{text}</span></div>
  </div>;
const Head2: React.FC<{t: number; a: string; b: string; tin: number; tout?: number; sa?: number; sb?: number; bc?: React.CSSProperties; y?: number}> =
  ({t, a, b, tin, tout, sa = 64, sb = 92, bc = GOLDT, y = 384}) => <>
    <Line1 y={y}><KType text={a} t={t} tin={tin} tout={tout} size={sa} color={{color: CREAM}} /></Line1>
    <Line1 y={y + sa * 1.25}><KType text={b} t={t} tin={tin + 0.15} tout={tout} size={sb} color={bc} /></Line1>
  </>;

// ---------- the hand mirror (through-line) ----------
// dust 0→1 dulls the glass; clean 0→1 wipes the dust off from the left; flame 0→1 grows a red flame inside; gleam adds the shine
const Mirror: React.FC<{id: string; x: number; y: number; s?: number; dust?: number; clean?: number; flame?: number; gleam?: number; light?: number; o?: number; t?: number}> =
  ({id, x, y, s = 1, dust = 0, clean = 0, flame = 0, gleam = 0, light = 1, o = 1, t = 0}) => {
  if (o <= 0 || s <= 0) return null;
  const vis = dust * (1 - clean);
  const specks = [[-80, -120, 9], [40, -140, 6], [90, -60, 11], [-100, 20, 7], [-30, 60, 12], [70, 90, 8], [-60, 130, 10], [20, -40, 5], [110, 30, 6], [-20, 150, 7], [50, 150, 9], [-120, -40, 6]];
  return <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: o}}>
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: 'drop-shadow(0 18px 28px rgba(0,0,0,.5))'}}>
      <defs>
        <clipPath id={`mg${id}`}><ellipse cx={0} cy={0} rx={146} ry={188} /></clipPath>
        <clipPath id={`md${id}`}><rect x={-150 + 300 * clamp(clean)} y={-200} width={320} height={400} /></clipPath>
        <linearGradient id={`mgl${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2a4170" /><stop offset="0.55" stopColor="#14223f" /><stop offset="1" stopColor="#0a1325" /></linearGradient>
      </defs>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x={-26} y={196} width={52} height={150} rx={18} fill="url(#goldF)" stroke={BROWN} strokeWidth={3} />
        <rect x={-38} y={188} width={76} height={26} rx={10} fill="url(#goldF)" stroke={BROWN} strokeWidth={3} />
        <ellipse cx={0} cy={0} rx={164} ry={206} fill="url(#goldF)" stroke={BROWN} strokeWidth={3} />
        <ellipse cx={0} cy={0} rx={146} ry={188} fill={`url(#mgl${id})`} stroke="#8c6629" strokeWidth={3} />
        <g clipPath={`url(#mg${id})`}>
          <circle cx={0} cy={-6} r={110} fill="url(#haloW)" opacity={light * (0.9 + 0.4 * gleam)} />
          <circle cx={0} cy={-6} r={22} fill={CREAM} opacity={light} />
          <circle cx={-6} cy={-12} r={8} fill="#fff" opacity={0.6 * light} />
          <path d="M -150 -40 L -40 -200 L 10 -200 L -150 30 Z" fill="#fff" opacity={0.07 + 0.2 * gleam} />
          <path d="M -150 70 L 30 -200 L 52 -200 L -150 100 Z" fill="#fff" opacity={0.04 + 0.12 * gleam} />
          {vis > 0.001 && <g clipPath={`url(#md${id})`} opacity={clamp(dust)}>
            <rect x={-150} y={-200} width={300} height={400} fill="rgba(120,104,84,.82)" />
            {specks.map(([sx, sy, r], j) => <circle key={j} cx={sx} cy={sy} r={r} fill="#5e5040" opacity={0.7} />)}
            <path d="M -120 -90 C -60 -110 20 -70 120 -100 M -130 60 C -40 40 40 90 130 50" stroke="#9a8a72" strokeWidth={10} fill="none" opacity={0.5} />
          </g>}
          {dust > 0 && clean > 0.02 && clean < 0.98 && <rect x={-150 + 300 * clamp(clean) - 8} y={-200} width={16} height={400} fill="#fff7dc" opacity={0.35} />}
        </g>
      </g>
    </svg>
    {flame > 0 && <Icon name="flame" x={x + 3 * Math.sin(t * 9)} y={y - 10 * s} size={170 * s * (0.4 + 0.6 * clamp(flame)) * (0.92 + 0.08 * Math.sin(t * 11))} p={clamp(flame * 1.5)} sw={8} c={RED} glow={0} />}
    {gleam > 0 && <Icon name="sparkles" x={x + 120 * s} y={y - 170 * s} size={110 * s} p={clamp(gleam * 1.4)} sw={6} c={GOLDL} glow={0.6} />}
  </div>;
};

// ---------- scene A: hook (frame 1) → not them, you → one word ----------
const THEM = [270, 540, 810];
const SceneHook: React.FC<{t: number}> = ({t}) => {
  const tNot = wt(1, 'not'), tYou = wt(1, 'you');
  const st = outQuint((t - tNot - 0.05) / 0.35);
  const away = inOut((t - tYou + 0.25) / 0.45);
  const mir = sp(t, tYou - 0.12, 12, 150);
  const stamp = sp(t, tYou + 0.05, 11, 190);
  const out = quint((t - ST[2] + 0.3) / 0.25);
  const z = inOut((t - ST[2] + 0.2) / 0.6);
  const leave = inQuint((t - ST[3] + 0.35) / 0.3);
  const turn = inOut((t - tNot + 0.1) / 0.6);
  const tx = lerp(540 + 270 * Math.sin(t * 2.4 - 0.6), 760, turn), ty = lerp(860 + 14 * Math.sin(t * 4.8), 860, turn);
  const trot = lerp(-20 * Math.sin(t * 2.4 - 0.6) + 135, 215, turn);
  return (
    <AbsoluteFill style={{opacity: 1 - leave}}>
      <div style={{opacity: 1 - out, transform: `translateY(${-40 * out}px)`}}>
        <Line1 y={376}><span style={{fontFamily: F.cinzelB, fontSize: 70, letterSpacing: '0.05em', color: CREAM}}>WHO SHOULD YOU</span></Line1>
        <Line1 y={458}><span style={{...bigTxt(96)}}>FIX FIRST?</span></Line1>
        <div style={{opacity: 1 - 0.65 * st - 0.35 * away}}>
          {THEM.map((x, j) => <Person key={j} x={x + (x - 540) * 0.9 * away} y={1030} p={1} r={26} />)}
          <div style={{position: 'absolute', left: CX - 200, top: 1100, width: 400, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 40, letterSpacing: '0.2em', color: CREAM,
            opacity: 1 - away}}><StrikeIn p={st} sw={9}><span>THEM</span></StrikeIn></div>
        </div>
        <Icon name="tool" x={tx} y={ty} size={150} p={1} sw={8} c={GOLDL} rot={trot} glow={0.5} />
        <Mirror id="h" x={540} y={990} s={0.62 * Math.min(1.05, mir)} o={clamp(mir * 2)} t={t} />
        <Stamp x={800} y={1170} p={stamp} text="YOU." gold w={340} size={70} />
      </div>
      <Line1 y={420}><KType text="ONE WORD" t={t} tin={ST[2] - 0.1} size={84} color={GOLDT} /></Line1>
      <ArW y={lerp(594, 600, z)} size={lerp(104, 170, z)} zoom={z} />
      <Translit y={lerp(1000, 900, z)} o={outQuint((t - wt(2, 'iṣlāḥ') + 0.1) / 0.4)} />
    </AbsoluteFill>
  );
};

// ---------- scene B: reform = restoring to a sound condition (the broken bowl mended) ----------
const SceneBowl: React.FC<{t: number}> = ({t}) => {
  const ent = sp(t, ST[3] - 0.1, 13, 140);
  const mend = inOut((t - wt(3, 'restoring') + 0.05) / 1.1);
  const seam = clamp((t - wt(3, 'something') + 0.1) / 1.2);
  const ok = outQuint((t - wt(3, 'sound') + 0.05) / 0.35);
  const crack = 'M 528 814 L 556 880 L 520 950 L 560 1030 L 528 1100 L 545 1160';
  const leftClip = '0,700 528,700 528,814 556,880 520,950 560,1030 528,1100 545,1160 545,1300 0,1300';
  const rightClip = `${W},700 528,700 528,814 556,880 520,950 560,1030 528,1100 545,1160 545,1300 ${W},1300`;
  const Half: React.FC<{clip: string; dir: number}> = ({clip, dir}) => (
    <g transform={`translate(${dir * 44 * (1 - mend)} ${12 * (1 - mend)}) rotate(${dir * 7 * (1 - mend)} 540 1160)`}>
      <g clipPath={`url(#bw${dir > 0 ? 'r' : 'l'})`}>
        <path d="M 290 860 C 300 1070 420 1160 540 1160 C 660 1160 780 1070 790 860 Z" fill="rgba(22,36,66,.95)" stroke={GOLDL} strokeWidth={7} strokeLinejoin="round" />
        <ellipse cx={540} cy={860} rx={250} ry={46} fill="#0b1426" stroke={GOLDL} strokeWidth={7} />
        <path d="M 318 950 C 420 985 660 985 762 950" stroke={GOLD} strokeWidth={5} fill="none" opacity={0.8} />
        <path d="M 350 1040 C 450 1068 630 1068 730 1040" stroke={GOLD} strokeWidth={4} fill="none" opacity={0.6} />
        <ellipse cx={540} cy={1166} rx={96} ry={16} fill="url(#goldF)" />
      </g>
      <defs><clipPath id={`bw${dir > 0 ? 'r' : 'l'}`}><polygon points={clip} /></clipPath></defs>
    </g>
  );
  return (
    <AbsoluteFill style={{opacity: clamp(ent * 2)}}>
      <Line1 y={404}><KType text="REFORM" t={t} tin={ST[3] - 0.1} size={100} color={GOLDT} /></Line1>
      <Line1 y={530}><span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 48, color: CREAM, opacity: outQuint((t - wt(3, 'restoring') + 0.1) / 0.4)}}>restoring to a sound condition</span></Line1>
      <Glow x={540} y={1000} r={330} o={0.55 * ok} />
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `scale(${Math.min(1.04, 0.86 + 0.14 * ent)})`, transformOrigin: '540px 1000px'}}>
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: 'drop-shadow(0 18px 26px rgba(0,0,0,.5))'}}>
          <ellipse cx={540} cy={1190} rx={260} ry={26} fill="rgba(0,0,0,.35)" />
          <Half clip={leftClip} dir={-1} />
          <Half clip={rightClip} dir={1} />
          {mend > 0.6 && <path d={crack} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - seam} stroke={GOLDL} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round"
            style={{filter: 'drop-shadow(0 0 10px rgba(241,208,138,.8))'}} />}
        </svg>
      </div>
      <Tag x={CX} y={1218} p={1 - ok} c={RED} size={36} w={600}>BROKEN</Tag>
      <Tag x={CX} y={1218} p={ok} c={GOLDL} size={36} w={600}>SOUND</Tag>
      <CheckMark x={870} y={800} s={90} p={ok} />
    </AbsoluteFill>
  );
};

// ---------- scene C: no one can repair the whole world (scale) ----------
const GLOBE0 = {x: 600, y: 960, s: 440};
const SceneWorld: React.FC<{t: number}> = ({t}) => {
  const ent = sp(t, ST[4] - 0.1, 13, 140);
  const x = outQuint((t - wt(4, 'world') + 0.05) / 0.35);
  const tool = sp(t, wt(4, 'repair') - 0.1, 12, 160);
  return (
    <AbsoluteFill style={{opacity: clamp(ent * 2)}}>
      <Line1 y={404}><KType text="THE WHOLE WORLD" t={t} tin={ST[4] - 0.1} size={82} color={GOLDT} /></Line1>
      <Glow x={GLOBE0.x} y={GLOBE0.y} r={320} o={0.35} />
      <Icon name="world" x={GLOBE0.x} y={GLOBE0.y} size={GLOBE0.s * Math.min(1.04, 0.85 + 0.15 * ent)} p={clamp(ent * 1.3)} sw={9} c={GOLDL} />
      <Person x={200} y={1170} p={ent} r={18} label="ONE PERSON" ls={24} />
      {tool > 0 && <Icon name="tool" x={262} y={1100} size={80 * Math.min(1.05, tool)} p={1} sw={6} c={GOLDL} rot={200} glow={0.3} />}
      <Mark kind="x" x={880} y={760} size={110} p={x} sw={14} />
    </AbsoluteFill>
  );
};

// ---------- scene D: within reach (self → family → work → online), then the verse window under the card ----------
const SceneReach: React.FC<{t: number}> = ({t}) => {
  const sh = inOut((t - ST[5] + 0.1) / 0.9);
  const gx = lerp(GLOBE0.x, 930, sh), gy = lerp(GLOBE0.y, 745, sh), gs = lerp(GLOBE0.s, 140, sh);
  const px = lerp(200, 540, sh), py = lerp(1170, 1000, sh);
  const bnd = clamp((t - wt(5, 'within') + 0.1) / 0.8);
  const solid = clamp((t - ST[10] + 0.2) / 0.6), fill = clamp((t - ST[11] + 0.1) / 1.2);
  const settle = inOut((t - ST[8]) / 1.0);
  const items = [
    {w: wt(6, 'self'), r: 0, icon: '', x: 540, y: 1000, l: 'SELF', lx: 540, ly: 1040},
    {w: wt(6, 'family'), r: 120, icon: 'home', x: 540, y: 880, l: 'FAMILY', lx: 680, ly: 862},
    {w: wt(7, 'workplace'), r: 195, icon: 'briefcase', x: 705, y: 1092, l: 'WORK', lx: 705, ly: 1136},
    {w: wt(7, 'online'), r: 260, icon: 'device-mobile', x: 362, y: 1166, l: 'ONLINE', lx: 520, ly: 1200},
  ];
  return (
    <AbsoluteFill>
      <Line1 y={404}><KType text="WITHIN REACH" t={t} tin={ST[5] - 0.05} tout={ST[8] - 0.45} size={92} color={GOLDT} /></Line1>
      {t > ST[8] - 0.3 && t < ST[9] - 0.05 && <Head2 t={t} a="IN THE QUR'AN" b="THE WORDS OF SHU'AYB" tin={ST[8] - 0.1} tout={ST[9] - 0.85} sa={54} sb={62} y={420} />}
      <Icon name="world" x={gx} y={gy} size={gs} p={1} sw={lerp(9, 5, sh)} c={GOLDL} o={lerp(1, 0.4, sh) * (1 - settle * 0.5)} glow={0.2} />
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `scale(${lerp(1, 0.9, settle)}) translateY(${18 * settle}px)`, transformOrigin: '540px 1000px'}}>
        <Glow x={540} y={1000} r={290} o={0.5 * fill} />
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
          {fill > 0 && <circle cx={540} cy={1000} r={280} fill="rgba(241,208,138,.10)" opacity={fill} />}
          {items.slice(1).map((it, j) => {const p = clamp((t - it.w + 0.25) / 0.6);
            return p <= 0 ? null : <circle key={j} cx={540} cy={1000} r={it.r} fill="none" stroke={GOLD} strokeWidth={3} opacity={0.55} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />;})}
          <circle cx={540} cy={1000} r={280} fill="none" stroke={GOLDL} strokeWidth={lerp(5, 9, solid)} strokeDasharray={solid > 0.5 ? undefined : '18 14'} opacity={bnd * (0.75 + 0.25 * solid)}
            style={{clipPath: `inset(0 ${(1 - bnd) * 100}% 0 0)`, filter: solid > 0.5 ? 'drop-shadow(0 0 14px rgba(241,208,138,.7))' : undefined}} />
        </svg>
        {items.map((it, j) => {const p = sp(t, it.w - 0.15, 12, 170); const ok = outQuint((t - it.w - 0.25) / 0.35);
          return <React.Fragment key={j}>
            {j === 0 ? <Glow x={540} y={1000} r={120} o={0.7 * clamp(p)} /> : p > 0 && <Icon name={it.icon} x={it.x} y={it.y} size={86 * Math.min(1.06, p)} p={1} sw={6} c={GOLDL} glow={0.3} />}
            <Tag x={it.lx} y={it.ly} p={p} c={GOLDL} size={26} w={240}>{it.l}</Tag>
            {j > 0 && t < ST[8] && <CheckMark x={it.x + 58} y={it.y - 40} s={40} p={ok * (1 - clamp((t - ST[8] + 0.5) / 0.4))} />}
          </React.Fragment>;})}
        <Dot x={px} y={py} r={lerp(18, 24, sh)} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- scene E: responsibility | mercy → the pack and the boulder ----------
const Boulder: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => o <= 0 ? null :
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: o, overflow: 'visible', filter: 'drop-shadow(0 18px 26px rgba(0,0,0,.55))'}}>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={160} rx={190} ry={22} fill="rgba(0,0,0,.4)" />
      <path d="M -170 150 C -200 60 -160 -60 -90 -120 C -30 -170 60 -165 120 -110 C 185 -50 200 60 170 150 Z" fill="#3a3a44" stroke={CREAM} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -90 -60 C -60 -80 -20 -78 10 -60 M 40 20 C 80 10 110 30 125 60 M -120 60 C -90 50 -60 60 -40 80" stroke="#8a8a96" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  </svg>;
const SceneCarry: React.FC<{t: number}> = ({t}) => {
  const ent = sp(t, ST[12] - 0.1, 13, 140);
  const hR = win(t, ST[12] - 0.1, wt(12, 'mercy') - 0.05, 0.15, 0.25), hM = win(t, wt(12, 'mercy') - 0.15, ST[13] - 0.1, 0.15, 0.25);
  const m = sp(t, wt(12, 'mercy') - 0.2, 12, 150);
  const out = inOut((t - ST[13] + 0.3) / 0.35);
  const b2 = sp(t, ST[13] - 0.05, 13, 140), rock = sp(t, wt(13, 'carry') - 0.15, 12, 140);
  const xB = outQuint((t - wt(13, 'beyond') + 0.05) / 0.35), okP = outQuint((t - wt(13, 'asked') + 0.05) / 0.35);
  return (
    <AbsoluteFill style={{opacity: clamp(ent * 2)}}>
      <div style={{opacity: 1 - out, transform: `translateY(${-30 * out}px)`}}>
        <Line1 y={404}><KType text="IN THOSE WORDS" t={t} tin={ST[12] - 0.1} size={76} color={GOLDT} /></Line1>
        <div style={{position: 'absolute', left: 70, top: 640, width: 450, height: 520, transform: `scale(${Math.min(1.03, 0.8 + 0.2 * ent) + 0.03 * hR})`}}>
          <Glass x={0} y={0} w={450} h={520} o={1} active={0.25 + 0.75 * hR} />
          <Icon name="backpack" x={225} y={220} size={230} p={clamp(ent * 1.3)} sw={7} c={GOLDL} />
          <div style={{position: 'absolute', top: 410, width: 450, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 34, letterSpacing: '0.04em', color: CREAM}}>RESPONSIBILITY</div>
        </div>
        {m > 0 && <div style={{position: 'absolute', left: 560, top: 640, width: 450, height: 520, opacity: clamp(m * 2), transform: `scale(${Math.min(1.03, 0.8 + 0.2 * m) + 0.03 * hM})`}}>
          <Glass x={0} y={0} w={450} h={520} o={1} active={0.25 + 0.75 * hM} />
          <Heart x={225} y={230} s={110} glow={0.4 + 0.6 * hM} />
          <div style={{position: 'absolute', top: 410, width: 450, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 40, letterSpacing: '0.08em', color: CREAM}}>MERCY</div>
        </div>}
      </div>
      {t > ST[13] - 0.2 && <div style={{opacity: clamp(b2 * 2)}}>
        <Line1 y={404}><KType text="NOT YOURS TO CARRY" t={t} tin={ST[13] - 0.05} size={70} color={{color: CREAM}} /></Line1>
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={310} cy={990} r={210} fill="rgba(241,208,138,.08)" stroke={GOLDL} strokeWidth={6} opacity={clamp(b2 * 1.4)} />
        </svg>
        <Dot x={280} y={930} r={22} o={clamp(b2 * 2)} />
        <Icon name="backpack" x={310} y={1060} size={120 * Math.min(1.05, b2)} p={1} sw={6} c={GOLDL} glow={0.3} />
        <CheckMark x={430} y={860} s={70} p={okP} />
        <Boulder x={760} y={970} s={0.88 * Math.min(1.04, rock)} o={clamp(rock * 2)} />
        <Mark kind="x" x={760} y={970} size={140} p={xB} sw={16} />
        <Tag x={760} y={1150} p={xB} c={RED} size={34} w={420}>BEYOND YOU</Tag>
      </div>}
    </AbsoluteFill>
  );
};

// ---------- scene F: the hard part ----------
const SceneHard: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <Line1 y={720}><KType text="THE HARD PART" t={t} tin={ST[14] - 0.05} tout={ST[15] - 0.45} size={96} color={GOLDT} tr={0.03} /></Line1>
  </AbsoluteFill>
);

// ---------- scene G: reform begins within → undisciplined anger spreads ----------
const SceneWithin: React.FC<{t: number}> = ({t}) => {
  const ent = sp(t, ST[15] - 0.1, 13, 140);
  const arr = clamp((t - wt(15, 'within') + 0.15) / 0.5);
  const mv = inOut((t - ST[16] + 0.2) / 0.6);
  const fl = clamp((t - wt(16, 'anger') + 0.15) / 0.6);
  const spread = clamp((t - wt(17, 'spread') + 0.1) / 0.9);
  const red = clamp((t - wt(17, 'anger') + 0.0) / 0.5);
  const mx = lerp(540, 300, mv), ms = lerp(0.82, 0.74, mv);
  const ppl = [[860, 800], [900, 990], [860, 1180]];
  const arrows = [[150, 760, 300, 790, 395, 850], [930, 760, 780, 790, 685, 850], [150, 1220, 300, 1190, 400, 1110], [930, 1220, 780, 1190, 680, 1110]];
  return (
    <AbsoluteFill style={{opacity: clamp(ent * 2)}}>
      <Head2 t={t} a="REFORM BEGINS" b="WITHIN" tin={ST[15] - 0.1} tout={ST[16] - 0.45} />
      <Head2 t={t} a="UNDISCIPLINED" b="ANGER" tin={ST[16] - 0.1} tout={ST[17] - 0.45} bc={{color: RED}} />
      <Line1 y={384}><KType text="SPREADS" t={t} tin={ST[17] - 0.1} size={96} color={{color: RED}} /></Line1>
      <Line1 y={514}><span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 46, color: CREAM, opacity: outQuint((t - wt(17, 'name') + 0.1) / 0.4)}}>in the name of religious passion</span></Line1>
      <div style={{transform: `scale(${Math.min(1.04, 0.85 + 0.15 * ent)})`, transformOrigin: '540px 990px', position: 'absolute', left: 0, top: 0, width: W, height: H}}>
        <Mirror id="w" x={mx} y={950} s={ms} dust={1} flame={fl} light={0.6} t={t} />
      </div>
      {arrows.map(([x0, y0, cx, cy, x1, y1], j) => <div key={j} style={{opacity: 1 - mv}}><Arrow x0={x0} y0={y0} cx={cx} cy={cy} x1={x1} y1={y1} p={clamp(arr * 1.3 - j * 0.1)} w={9} /></div>)}
      {mv > 0 && <>
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(0 0 10px rgba(217,98,79,.5))'}}>
          {ppl.map(([px, py], j) => {const u = clamp(spread * 1.3 - j * 0.15); const x0 = 430, y0 = 950; const n = 7;
            let d = `M ${x0} ${y0}`; for (let s = 1; s <= n; s++) {const f = s / n; const xx = lerp(x0, px - 50, f), yy = lerp(y0, py, f) + (s % 2 ? -20 : 20) * (s < n ? 1 : 0); d += ` L ${xx.toFixed(1)} ${yy.toFixed(1)}`;}
            return u <= 0 ? null : <path key={j} d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - u} stroke={RED} strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" />;})}
        </svg>
        {ppl.map(([px, py], j) => {const r = clamp(red * 1.3 - j * 0.15); return <React.Fragment key={j}>
          <Dot x={px} y={py} r={22} o={clamp(mv * 2)} />
          {r > 0 && <div style={{position: 'absolute', left: px - 40, top: py - 40, width: 80, height: 80, borderRadius: '50%', opacity: r, boxShadow: `0 0 0 6px ${RED}, 0 0 30px rgba(217,98,79,.7)`,
            background: 'radial-gradient(closest-side, rgba(217,98,79,.55), rgba(217,98,79,0))'}} />}
        </React.Fragment>;})}
      </>}
    </AbsoluteFill>
  );
};

// ---------- scene H: small acts of reform wipe the mirror clean ----------
const SceneSmall: React.FC<{t: number}> = ({t}) => {
  const ent = sp(t, ST[18] - 0.1, 13, 140);
  const rows = [
    {w: wt(18, 'apology'), icon: 'message-heart', l: 'AN APOLOGY'},
    {w: wt(19, 'right'), icon: 'arrow-back-up', l: 'RETURNING A RIGHT'},
    {w: wt(20, 'argument'), icon: 'message-off', l: 'ENDING AN ARGUMENT'},
    {w: wt(21, 'anger'), icon: 'share', l: 'NOT SHARING ANGER'},
  ];
  const ticks = rows.map((r) => outQuint((t - r.w - 0.05) / 0.35));
  const clean = rows.reduce((s, r) => s + 0.25 * inOut((t - r.w - 0.05) / 0.5), 0);
  const flame = 1 - clamp((t - rows[0].w) / 0.6);
  return (
    <AbsoluteFill style={{opacity: clamp(ent * 2)}}>
      <Line1 y={404}><KType text="REFORM MAY BEGIN WITH" t={t} tin={ST[18] - 0.1} size={56} color={GOLDT} /></Line1>
      {rows.map((r, j) => {const p = sp(t, (j === 0 ? ST[18] : r.w - 0.6) - 0.05, 13, 160); const y = 720 + j * 130; const on = ticks[j];
        return p <= 0 ? null : <div key={j} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: clamp(p * 2), transform: `translateX(${(1 - Math.min(1, p)) * -40}px)`}}>
          <div style={{position: 'absolute', left: 60, top: y - 50, width: 610, height: 100, borderRadius: 18, background: `rgba(36,52,86,${0.35 + 0.3 * on})`,
            boxShadow: `inset 0 0 0 1.5px rgba(241,208,138,${0.25 + 0.5 * on})`}} />
          <Icon name={r.icon} x={118} y={y} size={66} p={1} sw={5} c={GOLDL} glow={0.2} />
          <div style={{position: 'absolute', left: 170, top: y - 22, fontFamily: F.cinzelB, fontSize: 31, letterSpacing: '0.04em', color: on > 0.5 ? GOLDL : CREAM}}>{r.l}</div>
          {j === 3 && <Mark kind="ban" x={118} y={y} size={84} p={1} sw={6} />}
          <CheckMark x={630} y={y} s={52} p={on} />
        </div>;})}
      <Mirror id="s" x={865} y={930} s={0.66 * Math.min(1.04, 0.85 + 0.15 * ent)} dust={1} clean={clean} flame={flame} light={0.6 + 0.4 * clean} gleam={clamp((clean - 0.9) * 10)} t={t} />
    </AbsoluteFill>
  );
};

// ---------- scene I: callback to frame 1 → the first mirror is the self ----------
const SceneCallback: React.FC<{t: number}> = ({t}) => {
  const enter = outQuint((t - ST[22] + 0.12) / 0.3);
  const sw2 = quint((t - ST[23] + 0.35) / 0.25);
  const m = sp(t, ST[23] - 0.3, 12, 150), gl = clamp((t - wt(23, 'clean') + 0.1) / 0.6);
  return (
    <AbsoluteFill style={{opacity: enter, transform: `scale(${1.04 - 0.04 * enter})`, transformOrigin: `${CX}px 800px`}}>
      <div style={{opacity: 1 - sw2, transform: `translateY(${-30 * sw2}px)`}}>
        <Line1 y={376}><span style={{fontFamily: F.cinzelB, fontSize: 70, letterSpacing: '0.05em', color: CREAM}}>WHO SHOULD YOU</span></Line1>
        <Line1 y={458}><span style={{...bigTxt(96)}}>FIX FIRST?</span></Line1>
        <div style={{opacity: 0.4 * (1 - clamp(m * 2))}}>
          {THEM.map((x, j) => <Person key={j} x={x} y={1030} p={1} r={26} />)}
          <div style={{position: 'absolute', left: CX - 200, top: 1100, width: 400, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 40, letterSpacing: '0.2em', color: CREAM}}>
            <StrikeIn p={1} sw={9}><span>THEM</span></StrikeIn></div>
        </div>
      </div>
      <Head2 t={t} a="THE FIRST MIRROR" b="THE SELF" tin={ST[23] - 0.3} />
      <Glow x={540} y={980} r={330} o={0.6 * gl} />
      <Mirror id="c" x={540} y={960} s={0.78 * Math.min(1.04, m)} o={clamp(m * 2)} gleam={gl} light={1} t={t} />
    </AbsoluteFill>
  );
};

// ---------- scene J: the end question ----------
const SceneAsk: React.FC<{t: number}> = ({t}) => {
  const a = sp(t, wt(25, 'apology') - 0.25, 12, 150), b = sp(t, wt(25, 'sharing') - 0.3, 12, 150);
  const ha = win(t, wt(25, 'apology') - 0.15, wt(25, 'or') + 0.05, 0.15, 0.25), hb = win(t, wt(25, 'sharing') - 0.2, ST[26] + 0.1, 0.15, 0.25);
  const or = outQuint((t - wt(25, 'or') + 0.05) / 0.3);
  const tell = sp(t, ST[26] - 0.1, 12, 150);
  const Card2: React.FC<{x: number; p: number; icon: string; label: string; hi: number; ban?: boolean}> = ({x, p, icon, label, hi, ban}) => p <= 0 ? null :
    <div style={{position: 'absolute', left: x, top: 660, width: 400, height: 430, opacity: clamp(p * 2), transform: `scale(${Math.min(1.03, 0.75 + 0.25 * p) + 0.025 * hi})`}}>
      <Glass x={0} y={0} w={400} h={430} o={1} active={0.3 + 0.7 * hi} />
      <Icon name={icon} x={200} y={185} size={210} p={clamp(p * 1.3)} sw={7} c={GOLDL} />
      {ban && <Mark kind="ban" x={200} y={185} size={250} p={clamp(p * 1.3 - 0.3)} sw={10} />}
      <div style={{position: 'absolute', top: 340, width: 400, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 36, letterSpacing: '0.04em', color: CREAM}}>{label}</div>
    </div>;
  return (
    <AbsoluteFill>
      <Head2 t={t} a="WHICH IS HARDER" b="FOR YOU?" tin={ST[24] - 0.08} sa={60} sb={84} />
      {a <= 0 && <Mirror id="a" x={540} y={900} s={0.5} o={outQuint((t - ST[24] + 0.1) / 0.4)} gleam={1} t={t} />}
      <Card2 x={50} p={a} icon="message-heart" label="AN APOLOGY" hi={ha} />
      <Card2 x={630} p={b} icon="share" label="NOT SHARING" hi={hb} ban />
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
  const a = clamp((te + 0.25) / 0.35), q = k(t, VEND - 0.1, 0.8, outExpo), q2 = k(t, VEND + 0.2, 0.7, outExpo), q3 = k(t, LINES[28].start - 0.1, 0.6, outExpo);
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
  {a: ST[3] - 0.2, b: ST[4] - 0.05, C: SceneBowl, tout: fadeOut(ST[4] - 0.05, 0.22)},
  {a: ST[4] - 0.2, b: ST[5] - 0.02, C: SceneWorld, tout: fadeOut(ST[5] - 0.02, 0.15)},
  {a: ST[5] - 0.12, b: ST[12] - 0.05, C: SceneReach, tout: fadeOut(ST[12] - 0.05, 0.25)},
  {a: ST[12] - 0.2, b: ST[14] - 0.05, C: SceneCarry, tout: fadeOut(ST[14] - 0.05)},
  {a: ST[14] - 0.15, b: ST[15] - 0.05, C: SceneHard},
  {a: ST[15] - 0.2, b: ST[18] - 0.05, C: SceneWithin, tout: fadeOut(ST[18] - 0.05)},
  {a: ST[18] - 0.2, b: ST[22] - 0.05, C: SceneSmall, tout: fadeOut(ST[22] - 0.05)},
  {a: ST[22] - 0.13, b: ST[24] - 0.05, C: SceneCallback, tout: fadeOut(ST[24] - 0.05)},
  {a: ST[24] - 0.2, b: VEND + 0.12, C: SceneAsk, tin: fadeIn(ST[24] - 0.2), tout: fadeOut(VEND + 0.12, 0.25)},
];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  const dim = win(t, ST[14] - 0.4, ST[15] - 0.1, 0.6, 0.8);
  const ex = EX as any;
  return (
    <AbsoluteFill>
      <Background t={t} dim={dim} />
      {t < VEND + 0.35 && <>
        {SCN.map((s, j) => <SceneLayer key={j} s={s} t={t} />)}
        <Card t={t} t0={ST[9] - 0.15} t1={ST[12] - 0.2} refTxt={'SURAH HUD  ·  11:88'} ar={ex['11:88']} hl={[]} fs={58} lh={104}
          hlT={[[3, wt(9, 'reform') - 0.05], [4, wt(10, 'able') - 0.1], [5, wt(10, 'able') - 0.1]]} lines={['“I desire only to bring reform', 'as far as I am able.”']} />
        {LINES.map((_, i) => (i >= 1 && i <= 26 ? <Caption key={i} t={t} i={i} /> : null))}
        <Chrome t={t} />
      </>}
      {!noEnd && <EndCard t={t} />}
    </AbsoluteFill>
  );
};

export const Ep12: React.FC = () => {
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
