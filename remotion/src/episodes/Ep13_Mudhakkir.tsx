import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, continueRender, delayRender, spring} from 'remotion';
import TL from './timeline_ep13.json';
import EX from '../excerpts.json';
import {Icon, Mark, Strike, StrikeIn} from '../lib/icons';

// =====================================================================================
// One Word · 13 · mudhakkir — same design system as Ep04 (reference), Ep08–Ep12 (kinetic type, drawn objects, solid arrows)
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
      ONE WORD &nbsp;·&nbsp; 13 &nbsp;·&nbsp; FROM THE MIRROR</div>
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
const KEY: Record<number, string> = {1: "job.", 2: "remind.", 3: "mudhakkir.", 4: "reminds.", 5: "Qur'an", 6: "remind", 7: "reminds.", 8: "control", 9: "points",
  10: 'force', 11: 'heart,', 12: 'control', 13: 'Explain,', 14: 'Invite,', 15: 'hard', 16: 'distant', 17: 'searching', 18: 'lost', 19: 'God,', 20: 'truth.',
  21: 'No.', 22: 'Remind,', 23: 'created', 24: 'first:', 25: 'heart?', 26: 'below.'};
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
// Source: The Mirror Ch.2 p.16 (88:21–22 in the book's English; "A person who reminds others points towards the truth but does not
// force them towards it. He speaks to the mind and heart but does not attempt to take control of either."; "Someone who appears distant
// from faith today may be quietly searching for it. Someone we consider lost may, in the sight of God, be moving towards truth."),
// p.13 ("Our task is to explain, not to control; to invite, not to force"; "The judgement of hearts belongs to the One who created them").
// Through-line: a gold SIGNPOST (the reminder: it points, it never drags) against a ROPE (control: it lassoes a person). The rope is
// thrown on frame 1, is crossed out, comes back at the callback and snaps; the signpost answers it every time. The person is a cool
// point of light ("THEM"): far off at first, later found on the road to the lamp of TRUTH.
//  0 Control their faith?                → frame 1 at full brightness: CONTROL / THEIR FAITH? + مُذَكِّر; a rope already flying from the
//                                          left towards a distant light labelled THEM, its loop swinging (motion from frame 1)
//  1 Not your job.                       → CONTROL struck red; the rope turns red, ✗ on it
//  2 You only remind.                    → the rope drops away; ONLY REMIND in gold; a signpost springs up beside THEM, its arm pointing
//                                          to a small lamp: TRUTH
//  3 One word: mudhakkir.                → headline and picture lift away; ONE WORD; the Arabic word swells: "mudhakkir"
//  4 One who reminds.                    → "· one who reminds" turns gold under the word; a small signpost pops up below it
//  5 The Qur'an tells the Prophet:       → verse window (calm, no music): IN THE QUR'AN / TO THE PROPHET (words only, no figure)
//  6–8 "So remind them; … one who        → card SURAH AL-GHASHIYAH · 88:21–22, مُذَكِّرࣱ lights on "reminds", بِمُصَيۡطِرٍ on "control";
//       reminds. You are not appointed     under it two calm panels: the signpost ONE WHO REMINDS ✓ | a lock and chain TO CONTROL ✗
//       to control them."
//  9 A reminder points towards the truth → POINTS TOWARDS / THE TRUTH: a road climbs to a lamp on the horizon (TRUTH); the signpost at the
//                                          roadside swings its arm along the road; a person stands at the foot of the road
// 10 but does not force anyone towards it→ a red hand rises behind the person with a red push arrow; on "force" ✗ and FORCE struck
// 11 He speaks to the mind and the heart → SPEAKS TO / MIND & HEART: a speech bubble sends two arrows, one to a bulb (MIND), one to a heart
//                                          (HEART), each lit as it is said
// 12 but does not take control of either → two red padlocks drop onto the bulb and the heart; on "control" each is banned and falls off
// 13–14 Explain, not control. Invite,    → OUR TASK: a two-row ladder, EXPLAIN ✓ | CONTROL ✗, INVITE ✓ | FORCE ✗, each marked as said
//       not force.
// 15 Here's the hard part.               → the light dims: THE HARD PART
// 16 Someone who seems distant … today   → SEEMS DISTANT / FROM FAITH: darkness, a viewfinder frames one faint cool light far away
// 17 may be quietly searching for it.    → QUIETLY / SEARCHING: zoom on it; a magnifier circles the light and it warms a little
// 18 Someone we call lost                → the tag LOST appears under the framed light
// 19 may, in the sight of God,           → IN THE SIGHT OF GOD: scale reveal, the frame pulls back to the whole valley and the road it is on
// 20 be moving towards truth.            → LOST struck; the light travels up the road towards the lamp: MOVING TOWARDS TRUTH; lamps light
// 21 So, control their faith? No.        → callback to frame 1: the same headline, the rope reaching THEM; on "No" CONTROL struck, the rope snaps
// 22–23 Remind, and leave the heart to   → REMIND: the signpost springs up and points; the person's light becomes a gold heart that rises
//       the One who created it.            softly into the light above (no figure); "and leave the heart / to the One who created it"
// 24–26 end question                     → WHICH DO YOU / REACH FIRST?; two cards THE MIND (bulb) | THE HEART (heart), OR between, each lit
//                                          as it is said; TELL ME BELOW with a speech bubble and a down arrow
// 27–28 follow line                      → end card: the book, ONE QUR'ANIC WORD A DAY / Follow for tomorrow's.
// SILENT TEST: muted, the rope struck and replaced by a signpost, the verse card over REMINDS ✓ | CONTROL ✗, the signpost pointing up a
// road to TRUTH while a pushing hand is crossed out, arrows reaching mind and heart while the padlocks fall off, the ✓/✗ ladder, the
// faint far light that the camera finds searching and then shows on the road to truth, the rope snapping at the callback and the heart
// rising, and the MIND | HEART choice carry the argument. Each picture belongs to its own line.
// =====================================================================================

const WORD = 'مُذَكِّر';
const ArW: React.FC<{y: number; size: number; o?: number; zoom?: number; x?: number}> = ({y, size, o = 1, zoom = 0, x = 0}) => o <= 0 ? null : (
  <div style={{opacity: o}}>
    <Glow x={CX + x} y={y + size * 0.75} r={size * 1.4 + 60 * zoom} o={0.5 + 0.25 * zoom} />
    <div dir="rtl" lang="ar" style={{position: 'absolute', left: x, top: y, width: W, height: size * 1.5, textAlign: 'center', fontFamily: F.arw, fontSize: size, lineHeight: `${size * 1.5}px`,
      color: '#efc874', transform: `scale(${1 + 0.12 * zoom})`, transformOrigin: '50% 60%', textShadow: `0 10px 30px rgba(0,0,0,.55), 0 0 ${60 + 40 * zoom}px rgba(241,208,138,${0.35 + 0.25 * zoom})`}}>{WORD}</div>
  </div>
);
const Translit: React.FC<{y: number; o?: number; size?: number; hi?: number}> = ({y, o = 1, size = 50, hi = 0}) => o <= 0 ? null :
  <Line1 y={y}><span style={{opacity: o, fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: size, color: CREAM}}>mudhakkir · <span style={hi > 0.5 ? {...GOLDT, padding: '0.12em 0.2em 0.04em 0.06em', margin: '-0.12em -0.14em -0.04em -0.06em'} : {}}>one who reminds</span></span></Line1>;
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

// ---------- the signpost (through-line): a gold post with one arm; s = size, p = spring pop, swing = arm angle offset ----------
const Signpost: React.FC<{x: number; y: number; s?: number; p?: number; o?: number; label?: string; rot?: number; glow?: number; flip?: boolean}> =
  ({x, y, s = 1, p = 1, o = 1, label = 'TRUTH', rot = -10, glow = 0, flip}) => {
  if (p <= 0.001 || o <= 0) return null;
  const sc = s * Math.min(1.05, p); const dir = flip ? -1 : 1;
  return <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: o * clamp(p * 2), overflow: 'visible',
    filter: glow > 0 ? `drop-shadow(0 0 ${22 * glow}px rgba(241,208,138,${0.7 * glow}))` : 'drop-shadow(0 14px 22px rgba(0,0,0,.5))'}}>
    <g transform={`translate(${x} ${y}) scale(${sc})`}>
      <ellipse cx={0} cy={4} rx={70} ry={12} fill="rgba(0,0,0,.35)" />
      <path d="M -46 6 C -40 -14 40 -14 46 6 Z" fill="#3a3324" stroke={GOLD} strokeWidth={3} />
      <rect x={-11} y={-330} width={22} height={334} rx={5} fill="url(#goldF)" stroke={BROWN} strokeWidth={3} />
      <circle cx={0} cy={-336} r={13} fill="url(#goldF)" stroke={BROWN} strokeWidth={3} />
      <g transform={`translate(0 -270) rotate(${rot * dir}) scale(${dir} 1)`}>
        <path d="M 4 -42 H 210 L 262 0 L 210 42 H 4 Z" fill="url(#goldF)" stroke={BROWN} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 16 -30 H 204 L 244 0 L 204 30 H 16 Z" fill="none" stroke="#fff3cf" strokeWidth={2} opacity={0.6} />
        <circle cx={22} cy={0} r={5} fill={BROWN} />
        <text x={124} y={12} textAnchor="middle" transform={flip ? 'scale(-1 1) translate(-248 0)' : undefined}
          style={{fontFamily: F.cinzelB, fontSize: 34, letterSpacing: '0.08em', fill: INK}}>{label}</text>
      </g>
    </g>
  </svg>;
};
// ---------- the rope (control): thrown from the left edge, its loop around the target ----------
const Rope: React.FC<{x1: number; y1: number; p: number; red?: number; o?: number; t: number; fall?: number; snap?: number}> = ({x1, y1, p, red = 0, o = 1, t, fall = 0, snap = 0}) => {
  if (p <= 0 || o <= 0) return null;
  const sw = Math.sin(t * 5.2) * 10 * (1 - red);
  const d = `M -40 ${1240} C 180 ${1300} 300 ${y1 - 220} ${x1 - 150} ${y1 - 30 + sw} S ${x1 - 72} ${y1 + sw * 0.5} ${x1 - 66} ${y1}`;
  const loop = `M ${x1 - 66} ${y1} A 66 50 0 1 1 ${x1 - 65.9} ${y1 + 1}`;
  const c = red > 0.5 ? RED : SAND;
  const pr = clamp(p * 1.25), pl = clamp((p - 0.7) / 0.3);
  return <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: o, overflow: 'visible',
    transform: `translateY(${fall * 260}px) rotate(${fall * 8}deg)`, transformOrigin: `${x1}px ${y1}px`, filter: 'drop-shadow(0 8px 14px rgba(0,0,0,.5))'}}>
    <g style={{clipPath: snap > 0 ? `inset(0 ${snap * 60}% 0 0)` : undefined}}>
      <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pr} stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d={d} pathLength={1} strokeDasharray="0.012 0.018" stroke={red > 0.5 ? '#7a2a22' : BROWN} strokeWidth={13} fill="none" opacity={pr >= 1 ? 0.7 : 0} />
    </g>
    {pl > 0 && <g transform={`rotate(${sw * 0.6} ${x1} ${y1})`} opacity={1 - snap}>
      <path d={loop} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pl} stroke={c} strokeWidth={12} fill="none" strokeLinecap="round" />
    </g>}
  </svg>;
};
const BulbPic: React.FC<{x: number; y: number; s: number; on?: number; o?: number}> = ({x, y, s, on = 0, o = 1}) => o <= 0 ? null : <>
  <Glow x={x} y={y - s * 0.08} r={s * 0.9} o={0.7 * on * o} />
  <div style={{opacity: o}}><Icon name="bulb" x={x} y={y} size={s} p={1} sw={Math.max(5, s * 0.05)} c={on > 0.5 ? GOLDL : CREAM} glow={0.3 + 0.6 * on} /></div>
</>;
const Padlock: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => o <= 0 ? null :
  <div style={{opacity: o}}><Icon name="lock" x={x} y={y} size={s} p={1} sw={Math.max(5, s * 0.07)} c={RED} glow={0} /></div>;

// ---------- the road to the lamp of TRUTH (Ep04's valley, set lower so headlines stay clear) ----------
const RC = (u: number) => {const y = 1250 - 520 * Math.pow(u, 0.82), x = 540 + 190 * Math.sin(u * 7.2 + 0.4) * (1 - u) ** 1.1, w = 46 * (1 - u) ** 1.6 + 3; return [x, y, w];};
const ROADPOLY = (() => {const L: string[] = [], R: string[] = [];
  for (let i = 0; i <= 80; i++) {const u = i / 80, [x, y, w] = RC(u), [x2, y2] = RC(Math.min(1, u + 0.01)), dx = x2 - x, dy = y2 - y, n = Math.hypot(dx, dy) || 1;
    L.push(`${(x - (dy / n) * w).toFixed(1)},${(y + (dx / n) * w).toFixed(1)}`); R.push(`${(x + (dy / n) * w).toFixed(1)},${(y - (dx / n) * w).toFixed(1)}`);}
  return 'M' + L.join(' L') + ' L' + R.reverse().join(' L') + ' Z';})();
const CENTRE = 'M' + new Array(81).fill(0).map((_, i) => {const [x, y] = RC(i / 80); return `${x.toFixed(1)},${y.toFixed(1)}`;}).join(' L');
const VMASK = 'linear-gradient(180deg, rgba(0,0,0,0) 600px, #000 700px, #000 1190px, rgba(0,0,0,0) 1275px)';
const LAMPU = [0.1, 0.22, 0.34, 0.46, 0.58, 0.69, 0.79, 0.88];
const hill = (y0: number, amp: number, f: number, ph: number) => {let d = `M -60 1300 L -60 ${y0}`; for (let x = -60; x <= 1140; x += 20) d += ` L ${x} ${(y0 - amp * Math.sin(x * f + ph) - amp * 0.4 * Math.sin(x * f * 2.7 + ph * 2)).toFixed(1)}`; return d + ' L 1140 1300 Z';};
const Valley: React.FC<{lit?: number; road?: number; lamps?: (i: number) => number; truth?: number}> = ({lit = 1, road = 1, lamps = () => 0, truth = 1}) => {
  const [tx, ty] = RC(1);
  return <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
    <defs><linearGradient id="valleySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1328" /><stop offset="1" stopColor="#1b2a4d" /></linearGradient></defs>
    <rect x={-60} y={560} width={1200} height={260} fill="url(#valleySky)" opacity={0.6 * lit} />
    {new Array(34).fill(0).map((_, j) => <circle key={j} cx={(j * 263) % 1080} cy={600 + ((j * 97) % 150)} r={j % 5 ? 1.4 : 2.2} fill={CREAM} opacity={(0.25 + 0.35 * ((j * 13) % 7) / 7) * lit} />)}
    <circle cx={tx} cy={ty - 18} r={150} fill="url(#haloW)" opacity={truth} />
    <path d={hill(760, 24, 0.006, 1.2)} fill="#1f2f52" stroke="rgba(201,164,87,.28)" strokeWidth={2} opacity={lit} />
    <path d={hill(850, 30, 0.0045, 3.0)} fill="#182643" stroke="rgba(201,164,87,.22)" strokeWidth={2} opacity={lit} />
    <path d={hill(960, 36, 0.0038, 0.4)} fill="#121e37" stroke="rgba(201,164,87,.18)" strokeWidth={2} opacity={lit} />
    <path d={ROADPOLY} fill="#2b3a5e" opacity={0.9 * road} />
    <path d={ROADPOLY} fill={SAND} opacity={0.12 * road} />
    <path d={CENTRE} stroke={GOLDL} strokeWidth={2} fill="none" strokeDasharray="10 14" opacity={0.55 * road} />
    {LAMPU.map((u, i) => {const [x, y, w] = RC(u); const side = i % 2 ? 1 : -1; const s = 1.2 * (1 - u) ** 1.2 + 0.25; const lx = x + side * (w + 14 * (1 - u) + 4); const on = lamps(i);
      return <g key={i} opacity={road}>
        <line x1={lx} y1={y} x2={lx} y2={y - 24 * s} stroke={SLATE} strokeWidth={2.2 * s} opacity={0.6} />
        <Light x={lx} y={y - 24 * s} r={6 * s + 2} c={on > 0.5 ? '#fff6dc' : '#55607a'} halo={on * 1.2} />
      </g>;})}
    <g opacity={truth}>
      <line x1={tx} y1={ty} x2={tx} y2={ty - 30} stroke={GOLD} strokeWidth={4} />
      <rect x={tx - 16} y={ty - 66} width={32} height={38} rx={6} fill="#fff6dc" stroke={GOLD} strokeWidth={4} />
      <path d={`M ${tx - 20} ${ty - 66} L ${tx} ${ty - 82} L ${tx + 20} ${ty - 66} Z`} fill="url(#goldF)" />
    </g>
  </svg>;
};

// ---------- scene A: hook (frame 1) → not your job → only remind → one word ----------
const THEMX = 800, THEMY = 1010;
const SceneHook: React.FC<{t: number}> = ({t}) => {
  const tNot = wt(1, 'not'), tRem = wt(2, 'remind');
  const st = outQuint((t - tNot - 0.05) / 0.35);
  const redP = clamp((t - tNot) / 0.15);
  const fall = inOut((t - ST[2] + 0.05) / 0.5);
  const sign = sp(t, ST[2] + 0.05, 12, 150);
  const rem = clamp((t - ST[2] + 0.22) / 0.18);
  const out = quint((t - ST[3] + 0.3) / 0.25);
  const z = inOut((t - ST[3] + 0.2) / 0.6);
  const leave = inQuint((t - ST[5] + 0.35) / 0.3);
  const small = sp(t, ST[4] - 0.05, 12, 150);
  const rope = 0.62 + 0.38 * outCubic(t / 0.9);
  return (
    <AbsoluteFill style={{opacity: 1 - leave}}>
      <div style={{opacity: 1 - out, transform: `translateY(${-40 * out}px)`}}>
        <div style={{opacity: 1 - rem}}>
          <Line1 y={372}><span style={{...bigTxt(110)}}><StrikeIn p={st} sw={12}><span>CONTROL</span></StrikeIn></span></Line1>
        </div>
        <Line1 y={372}><KType text="ONLY REMIND" t={t} tin={ST[2] + 0.0} size={104} color={GOLDT} tr={0.04} /></Line1>
        <div style={{opacity: 1 - rem}}><Line1 y={506}><span style={{fontFamily: F.cinzelB, fontSize: 64, letterSpacing: '0.06em', color: CREAM}}>THEIR FAITH?</span></Line1></div>
        <Person x={THEMX} y={THEMY} p={1} r={24} warm={false} />
        <Tag x={THEMX} y={THEMY + 74} p={1} c={SLATE} size={30} w={240}>THEM</Tag>
        <Rope x1={THEMX} y1={THEMY} p={rope} red={redP} o={1 - fall} t={t} fall={fall} />
        {fall < 0.98 && <div style={{opacity: 1 - fall}}><Mark kind="x" x={330} y={1080} size={120} p={outQuint((t - tNot - 0.05) / 0.3)} sw={15} /></div>}
        <Glow x={930} y={830} r={90} o={0.7 * clamp(sign * 2)} />
        {sign > 0 && <Icon name="lamp" x={930} y={830} size={84 * Math.min(1.05, sign)} p={1} sw={5} c={GOLDL} glow={0.6} />}
        <Signpost x={600} y={1235} s={0.78} p={sign} label="TRUTH" rot={-18} />
      </div>
      <Line1 y={420}><KType text="ONE WORD" t={t} tin={ST[3] - 0.1} size={84} color={GOLDT} /></Line1>
      <ArW y={lerp(640, 600, z)} size={lerp(96, 170, z)} zoom={z} />
      <Translit y={lerp(1000, 900, z)} o={outQuint((t - wt(3, 'mudhakkir') + 0.1) / 0.4)} hi={clamp((t - ST[4] + 0.1) / 0.2)} />
      <Signpost x={500} y={1240} s={0.62} p={small} label="REMIND" rot={-6} glow={0.4} />
    </AbsoluteFill>
  );
};

// ---------- scene B: the verse (88:21–22): REMINDS ✓ | CONTROL ✗ under the card ----------
const SceneVerse: React.FC<{t: number}> = ({t}) => {
  const pA = outQuint((t - ST[6] + 0.1) / 0.5), pB = outQuint((t - ST[8] + 0.2) / 0.5);
  const okA = outQuint((t - wt(7, 'reminds') - 0.05) / 0.35), xB = outQuint((t - wt(8, 'control') - 0.05) / 0.35);
  const settle = 0.5 + 0.5 * Math.sin(t * 0.8);
  return (
    <AbsoluteFill>
      {t < ST[6] + 0.1 && <Head2 t={t} a="IN THE QUR'AN" b="TO THE PROPHET" tin={ST[5] - 0.1} tout={ST[6] - 0.5} sa={56} sb={74} y={420} />}
      {t < ST[6] + 0.3 && <Signpost x={540} y={1210} s={0.66} p={outQuint((t - ST[5] - 0.02) / 0.4)} o={1 - clamp((t - ST[6] + 0.3) / 0.25)} label="REMIND" rot={-6} />}
      {pA > 0 && <div style={{position: 'absolute', left: 60, top: 850, width: 460, height: 390, opacity: pA, transform: `translateY(${(1 - pA) * 20}px)`}}>
        <Glass x={0} y={0} w={460} h={390} o={1} active={0.25 + 0.6 * okA} />
      </div>}
      {pA > 0 && <div style={{opacity: pA}}><Signpost x={262} y={1160} s={0.6} p={1} label="REMIND" rot={-6 + 2 * settle} glow={0.5 * okA} /></div>}
      <Tag x={290} y={1182} p={pA} c={GOLDL} size={28} w={440}>ONE WHO REMINDS</Tag>
      <CheckMark x={470} y={900} s={60} p={okA} />
      {pB > 0 && <div style={{position: 'absolute', left: 560, top: 850, width: 460, height: 390, opacity: pB, transform: `translateY(${(1 - pB) * 20}px)`}}>
        <Glass x={0} y={0} w={460} h={390} o={1} active={0.2} />
        <Icon name="lock" x={230} y={150} size={170} p={1} sw={8} c={CREAM} glow={0} />
        <Icon name="link" x={110} y={250} size={90} p={1} sw={6} c={SLATE} glow={0} rot={30} />
        <Icon name="link" x={350} y={250} size={90} p={1} sw={6} c={SLATE} glow={0} rot={-30} />
        <div style={{position: 'absolute', top: 330, width: 460, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 28, letterSpacing: '0.2em', color: CREAM}}>TO CONTROL</div>
      </div>}
      <Mark kind="x" x={790} y={1000} size={170} p={xB} sw={16} />
    </AbsoluteFill>
  );
};

// ---------- scene C: points towards the truth, never forces ----------
const SceneRoad: React.FC<{t: number}> = ({t}) => {
  const ent = sp(t, ST[9] - 0.1, 13, 140);
  const arm = inOut((t - wt(9, 'points') + 0.1) / 0.6);
  const lampOn = clamp((t - wt(9, 'truth') + 0.2) / 0.4);
  const swapH = quint((t - ST[10] + 0.3) / 0.25);
  const hand = sp(t, wt(10, 'but') - 0.05, 12, 150);
  const push = clamp((t - wt(10, 'does') + 0.05) / 0.5);
  const x = outQuint((t - wt(10, 'force') - 0.02) / 0.3);
  const [px, py] = RC(0.07);
  return (
    <AbsoluteFill style={{opacity: clamp(ent * 2)}}>
      <div style={{opacity: 1 - swapH}}><Head2 t={t} a="POINTS TOWARDS" b="THE TRUTH" tin={ST[9] - 0.1} sa={60} sb={92} /></div>
      {t > ST[10] - 0.35 && <>
        <Line1 y={384}><KType text="DOES NOT" t={t} tin={ST[10] - 0.1} size={60} color={{color: CREAM}} /></Line1>
        <Line1 y={460}><span style={{opacity: clamp((t - ST[10] + 0.05) / 0.3)}}><StrikeIn p={outQuint((t - wt(10, 'force') - 0.02) / 0.35)} sw={12}>
          <KType text="FORCE" t={t} tin={ST[10] + 0.05} size={96} color={{color: RED}} /></StrikeIn></span></Line1>
      </>}
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `scale(${Math.min(1.03, 0.9 + 0.1 * ent)})`, transformOrigin: '540px 1000px', WebkitMaskImage: VMASK, maskImage: VMASK}}>
        <Valley lit={1} road={1} truth={0.5 + 0.5 * lampOn} lamps={(i) => clamp(lampOn * 3 - i * 0.3)} />
        <Tag x={RC(1)[0] + 150} y={RC(1)[1] - 70} p={lampOn} c={GOLDL} size={30} w={240}>TRUTH</Tag>
        <Signpost x={250} y={1240} s={0.7} p={1} label="TRUTH" rot={lerp(20, -32, arm)} glow={0.3 * arm} />
        <Dot x={px + 40} y={py - 50} r={20} warm={false} />
        {hand > 0 && <div style={{opacity: clamp(hand * 2) * (1 - 0.5 * x)}}>
          <Icon name="hand-stop" x={px + 200} y={py - 40} size={140 * Math.min(1.05, hand)} p={1} sw={7} c={RED} glow={0} rot={-80} />
          <Arrow x0={px + 140} y0={py - 50} cx={px + 60} cy={py - 140} x1={px + 10} y1={py - 210} p={push} c={RED} w={9} />
        </div>}
        <Mark kind="x" x={px + 170} y={py - 70} size={170} p={x} sw={16} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- scene D: speaks to the mind and the heart, controls neither ----------
const SceneMind: React.FC<{t: number}> = ({t}) => {
  const ent = sp(t, ST[11] - 0.1, 13, 140);
  const aM = clamp((t - wt(11, 'mind') + 0.25) / 0.45), aH = clamp((t - wt(11, 'heart') + 0.25) / 0.45);
  const onM = outQuint((t - wt(11, 'mind') - 0.05) / 0.3), onH = outQuint((t - wt(11, 'heart') - 0.05) / 0.3);
  const swapH = quint((t - ST[12] + 0.3) / 0.25);
  const lk = [sp(t, wt(12, 'take') - 0.15, 11, 170), sp(t, wt(12, 'take') - 0.0, 11, 170)];
  const ban = [outQuint((t - wt(12, 'control') - 0.02) / 0.3), outQuint((t - wt(12, 'control') - 0.12) / 0.3)];
  const drop = [inOut((t - wt(12, 'either') + 0.05) / 0.5), inOut((t - wt(12, 'either') - 0.05) / 0.5)];
  const free = clamp((t - wt(12, 'either')) / 0.5);
  return (
    <AbsoluteFill style={{opacity: clamp(ent * 2)}}>
      <div style={{opacity: 1 - swapH}}><Head2 t={t} a="SPEAKS TO" b="MIND & HEART" tin={ST[11] - 0.1} sa={60} sb={92} /></div>
      {t > ST[12] - 0.35 && <>
        <Line1 y={384}><StrikeIn p={outQuint((t - wt(12, 'control') - 0.02) / 0.35)} sw={10}><KType text="TAKES CONTROL" t={t} tin={ST[12] - 0.1} size={66} color={{color: RED}} /></StrikeIn></Line1>
        <Line1 y={474}><KType text="OF NEITHER" t={t} tin={wt(12, 'either') - 0.15} size={86} color={GOLDT} /></Line1>
      </>}
      <Bubble x={250} y={960} w={260} h={170} kind="gold" s={Math.min(1.04, 0.8 + 0.2 * ent)} icon="message-2" glow={0.3} />
      <Arrow x0={385} y0={925} cx={540} cy={790} x1={680} y1={820} p={aM} w={10} />
      <Arrow x0={385} y0={1000} cx={540} cy={1140} x1={680} y1={1130} p={aH} w={10} />
      <BulbPic x={815} y={830} s={190} on={Math.max(onM * (1 - lk[0] * (1 - free)), free)} o={clamp(ent * 2)} />
      <Tag x={815} y={930} p={ent} c={GOLDL} size={30} w={260}>MIND</Tag>
      {aH > 0.3 || onH > 0 ? <Heart x={815} y={1120} s={86} glow={0.3 + 0.7 * Math.max(onH * (1 - lk[1] * (1 - free)), free)} /> : <Heart x={815} y={1120} s={86} glow={0.1} o={clamp(ent * 2) * 0.6} />}
      <Tag x={815} y={1206} p={ent} c={GOLDL} size={30} w={260}>HEART</Tag>
      {[[815, 800], [815, 1105]].map(([x, y], j) => lk[j] <= 0 ? null : <React.Fragment key={j}>
        <div style={{transform: `translateY(${-60 * (1 - Math.min(1, lk[j])) + drop[j] * 110}px)`, opacity: 1 - clamp(drop[j] * 1.4), position: 'absolute', left: 0, top: 0, width: W, height: H}}>
          <Padlock x={x + 70} y={y + 30} s={110} />
          <Mark kind="ban" x={x + 70} y={y + 30} size={140} p={ban[j]} sw={11} />
        </div>
      </React.Fragment>)}
    </AbsoluteFill>
  );
};

// ---------- scene E: our task — explain, not control; invite, not force ----------
const SceneTask: React.FC<{t: number}> = ({t}) => {
  const ent = sp(t, ST[13] - 0.1, 13, 140);
  const rows = [
    {y: 800, ok: 'EXPLAIN', okI: 'speakerphone', no: 'CONTROL', noI: 'lock', tOk: wt(13, 'explain'), tNo: wt(13, 'control')},
    {y: 1100, ok: 'INVITE', okI: 'door-enter', no: 'FORCE', noI: 'hand-grab', tOk: wt(14, 'invite'), tNo: wt(14, 'force')},
  ];
  return (
    <AbsoluteFill style={{opacity: clamp(ent * 2)}}>
      <Line1 y={404}><KType text="OUR TASK" t={t} tin={ST[13] - 0.1} size={100} color={GOLDT} /></Line1>
      {rows.map((r, j) => {const pin = sp(t, r.tOk - 0.25, 13, 160), okP = outQuint((t - r.tOk - 0.1) / 0.3), pno = sp(t, r.tNo - 0.3, 13, 160), xP = outQuint((t - r.tNo - 0.02) / 0.3);
        return <React.Fragment key={j}>
          {pin > 0 && <div style={{position: 'absolute', left: 60, top: r.y - 110, width: 450, height: 220, opacity: clamp(pin * 2), transform: `scale(${Math.min(1.03, 0.85 + 0.15 * pin)})`}}>
            <Glass x={0} y={0} w={450} h={220} o={1} active={0.3 + 0.6 * okP} />
            <Icon name={r.okI} x={95} y={110} size={110} p={1} sw={6} c={GOLDL} glow={0.3} />
            <div style={{position: 'absolute', left: 170, top: 86, fontFamily: F.cinzelB, fontSize: 40, letterSpacing: '0.06em', color: okP > 0.5 ? GOLDL : CREAM}}>{r.ok}</div>
          </div>}
          <CheckMark x={480} y={r.y - 100} s={64} p={okP} />
          {pno > 0 && <div style={{position: 'absolute', left: 570, top: r.y - 110, width: 450, height: 220, opacity: clamp(pno * 2) * (1 - 0.35 * xP), transform: `scale(${Math.min(1.03, 0.85 + 0.15 * pno)})`}}>
            <Glass x={0} y={0} w={450} h={220} o={1} active={0.1} />
            <Icon name={r.noI} x={95} y={110} size={110} p={1} sw={6} c={RED} glow={0} />
            <div style={{position: 'absolute', left: 170, top: 86, fontFamily: F.cinzelB, fontSize: 40, letterSpacing: '0.06em', color: CREAM}}><StrikeIn p={xP} sw={9}><span>{r.no}</span></StrikeIn></div>
          </div>}
          <Mark kind="x" x={990} y={r.y - 100} size={64} p={xP} sw={11} />
        </React.Fragment>;})}
    </AbsoluteFill>
  );
};

// ---------- scene F: the hard part ----------
const SceneHard: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <Line1 y={720}><KType text="THE HARD PART" t={t} tin={ST[15] - 0.05} tout={ST[16] - 0.45} size={96} color={GOLDT} tr={0.03} /></Line1>
  </AbsoluteFill>
);

// ---------- scene G: distant → searching → lost? → in the sight of God, the whole road → moving towards truth ----------
const U0 = 0.42;
const SceneSearch: React.FC<{t: number}> = ({t}) => {
  const ent = outQuint((t - ST[16] + 0.15) / 0.4);
  const zpush = inOut((t - ST[16] - 0.1) / 2.2);              // distant: the camera finds one faint light far up the valley
  const zin = inOut((t - ST[17] + 0.1) / 0.9);                 // searching: tighter on the light
  const zout = inOut((t - wt(19, 'sight') + 0.2) / 1.6);       // in the sight of God: pull back to the whole valley
  const move = inOut((t - ST[20] + 0.05) / 1.6);
  const u = lerp(U0, 0.86, move);
  const [fx0, fy0] = RC(U0); const [lx, ly] = RC(u);
  const s = lerp(lerp(lerp(1.0, 2.2, zpush), 2.9, zin), 1.0, zout);
  const za = zpush * (1 - zout);
  const tx = (CX - fx0) * za, ty = (980 - fy0) * za;
  const warm = clamp((t - wt(17, 'searching') + 0.1) / 0.8);
  const lostP = outQuint((t - wt(18, 'lost') + 0.1) / 0.35), lostX = outQuint((t - ST[20] + 0.05) / 0.35);
  const lit = lerp(0.3, 1, zout);
  const mag = clamp((t - wt(17, 'quietly')) / 0.4) * (1 - zout);
  const ma = (t - ST[17]) * 3.2;
  const pulse = 0.85 + 0.15 * Math.sin(t * 3.1);
  const vf = lerp(lerp(lerp(760, 360, zpush), 300, zin), 900, zout);
  return (
    <AbsoluteFill style={{opacity: ent}}>
      {t < ST[17] - 0.1 && <Head2 t={t} a="SEEMS DISTANT" b="FROM FAITH" tin={ST[16] - 0.1} tout={ST[17] - 0.45} sa={60} sb={84} bc={{color: SLATE}} />}
      {t > ST[17] - 0.4 && t < ST[18] - 0.1 && <Head2 t={t} a="QUIETLY" b="SEARCHING" tin={ST[17] - 0.1} tout={ST[18] - 0.45} sa={60} sb={92} />}
      {t > ST[18] - 0.4 && t < ST[19] - 0.1 && <Line1 y={404}><KType text="WE CALL THEM LOST" t={t} tin={ST[18] - 0.1} tout={ST[19] - 0.45} size={64} color={{color: CREAM}} /></Line1>}
      {t > ST[19] - 0.4 && t < ST[20] - 0.1 && <Head2 t={t} a="IN THE SIGHT" b="OF GOD" tin={ST[19] - 0.1} tout={ST[20] - 0.45} sa={60} sb={92} />}
      {t > ST[20] - 0.4 && <Head2 t={t} a="MOVING TOWARDS" b="TRUTH" tin={ST[20] - 0.1} sa={60} sb={96} />}
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, clipPath: 'inset(600px 0 640px 0)', WebkitMaskImage: VMASK, maskImage: VMASK}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `translate(${tx}px, ${ty}px) scale(${s})`, transformOrigin: `${fx0}px ${fy0}px`}}>
          <Valley lit={lit} road={lerp(0.25, 1, zout)} truth={zout} lamps={(i) => (move > 0 ? clamp((lerp(U0, 0.86, move) - LAMPU[i] + 0.06) / 0.06) : 0) + (LAMPU[i] < U0 ? lit : 0)} />
          <Dot x={lx} y={ly - 10} r={lerp(lerp(9, 7, zpush), 8, warm) * lerp(1, 2.1, zout)} warm={warm > 0.5} o={(0.7 + 0.3 * warm) * pulse} />
        </div>
      </div>
      {mag > 0 && <div style={{opacity: mag}}><Icon name="search" x={CX + 80 * Math.cos(ma)} y={980 + 60 * Math.sin(ma)} size={110} p={1} sw={6} c={GOLDL} glow={0.5} /></div>}
      <Icon name="viewfinder" x={lerp(fx0, CX, zpush)} y={lerp(fy0, 980, zpush)} size={vf} p={clamp((t - ST[16] - 0.2) / 0.6)} sw={5} c={CREAM} glow={0} o={1 - zout} />
      {lostP > 0 && <div style={{position: 'absolute', left: CX - 200, top: 1150, width: 400, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 46, letterSpacing: '0.2em', color: SLATE,
        opacity: lostP * (1 - zout * 0.2) * (1 - clamp((t - ST[20] - 0.4) / 0.4))}}><StrikeIn p={lostX} sw={10}><span>LOST?</span></StrikeIn></div>}
    </AbsoluteFill>
  );
};

// ---------- scene H: callback to frame 1 → the rope snaps → remind, leave the heart to its Creator ----------
const SceneCallback: React.FC<{t: number}> = ({t}) => {
  const enter = outQuint((t - ST[21] + 0.08) / 0.3);
  const tNo = wt(21, 'no');
  const st = outQuint((t - tNo - 0.02) / 0.3);
  const snap = clamp((t - tNo) / 0.35), fall = inOut((t - tNo - 0.15) / 0.6);
  const sw2 = quint((t - ST[22] + 0.22) / 0.2);
  const sign = sp(t, ST[22] - 0.1, 12, 150);
  const rise = inOut((t - ST[23] + 0.1) / 1.4);
  const hb = clamp((t - wt(22, 'heart') + 0.2) / 0.4);
  return (
    <AbsoluteFill style={{opacity: enter, transform: `scale(${1.04 - 0.04 * enter})`, transformOrigin: `${CX}px 800px`}}>
      <div style={{opacity: 1 - sw2, transform: `translateY(${-30 * sw2}px)`}}>
        <Line1 y={372}><span style={{...bigTxt(110)}}><StrikeIn p={st} sw={12}><span>CONTROL</span></StrikeIn></span></Line1>
        <Line1 y={506}><span style={{fontFamily: F.cinzelB, fontSize: 64, letterSpacing: '0.06em', color: CREAM}}>THEIR FAITH?</span></Line1>
        <Rope x1={THEMX} y1={THEMY} p={1} red={snap > 0 ? 1 : 0} o={1 - fall} t={t} fall={fall} snap={snap} />
        <Stamp x={330} y={760} p={sp(t, tNo - 0.02, 11, 190)} text="NO." rot={-8} size={70} w={300} />
      </div>
      <Line1 y={384}><KType text="REMIND" t={t} tin={ST[22] - 0.04} size={104} color={GOLDT} /></Line1>
      <Line1 y={516}><span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 58, color: CREAM, opacity: hb}}>and leave the heart</span></Line1>
      <Line1 y={590}><span style={{fontFamily: F.it, fontStyle: 'italic', fontWeight: 600, fontSize: 58, color: CREAM, opacity: outQuint((t - ST[23] + 0.1) / 0.4)}}>to the One who created it</span></Line1>
      <Signpost x={300} y={1235} s={0.72} p={sign} label="TRUTH" rot={-24} glow={0.3} />
      <Glow x={THEMX} y={lerp(THEMY, 760, rise) } r={lerp(120, 260, rise)} o={0.5 * hb + 0.3 * rise} />
      {hb <= 0 ? <Person x={THEMX} y={THEMY} p={1} r={24} warm={false} />
        : <Heart x={THEMX} y={lerp(THEMY, 780, rise)} s={lerp(30, 80, Math.min(1, hb + rise))} glow={0.4 + 0.6 * rise} o={hb} />}
    </AbsoluteFill>
  );
};

// ---------- scene I: the end question ----------
const SceneAsk: React.FC<{t: number}> = ({t}) => {
  const a = sp(t, ST[24] + 0.25, 12, 150), b = sp(t, ST[24] + 0.5, 12, 150);
  const ha = win(t, wt(25, 'mind') - 0.15, wt(25, 'or') + 0.05, 0.15, 0.25), hb = win(t, wt(25, 'heart') - 0.2, ST[26] + 0.1, 0.15, 0.25);
  const or = outQuint((t - wt(25, 'or') + 0.05) / 0.3);
  const tell = sp(t, ST[26] - 0.1, 12, 150);
  return (
    <AbsoluteFill>
      <Head2 t={t} a="WHICH DO YOU" b="REACH FIRST?" tin={ST[24] - 0.08} sa={60} sb={84} />
      {a > 0 && <div style={{position: 'absolute', left: 50, top: 660, width: 400, height: 430, opacity: clamp(a * 2), transform: `scale(${Math.min(1.03, 0.75 + 0.25 * a) + 0.025 * ha})`}}>
        <Glass x={0} y={0} w={400} h={430} o={1} active={0.3 + 0.7 * ha} />
        <div style={{position: 'absolute', top: 340, width: 400, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 38, letterSpacing: '0.06em', color: CREAM}}>THE MIND</div>
      </div>}
      {a > 0 && <BulbPic x={250} y={845} s={200} on={ha} o={clamp(a * 2)} />}
      {b > 0 && <div style={{position: 'absolute', left: 630, top: 660, width: 400, height: 430, opacity: clamp(b * 2), transform: `scale(${Math.min(1.03, 0.75 + 0.25 * b) + 0.025 * hb})`}}>
        <Glass x={0} y={0} w={400} h={430} o={1} active={0.3 + 0.7 * hb} />
        <div style={{position: 'absolute', top: 340, width: 400, textAlign: 'center', fontFamily: F.cinzelB, fontSize: 38, letterSpacing: '0.06em', color: CREAM}}>THE HEART</div>
      </div>}
      {b > 0 && <Heart x={830} y={855} s={100} glow={0.2 + 0.8 * hb} o={clamp(b * 2)} />}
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
  {a: -1, b: ST[5] + 0.05, C: SceneHook},
  {a: ST[5] - 0.2, b: ST[9] - 0.05, C: SceneVerse, tout: fadeOut(ST[9] - 0.05, 0.22)},
  {a: ST[9] - 0.2, b: ST[11] - 0.05, C: SceneRoad, tout: fadeOut(ST[11] - 0.05, 0.22)},
  {a: ST[11] - 0.2, b: ST[13] - 0.05, C: SceneMind, tout: fadeOut(ST[13] - 0.05, 0.22)},
  {a: ST[13] - 0.2, b: ST[15] - 0.05, C: SceneTask, tout: fadeOut(ST[15] - 0.05)},
  {a: ST[15] - 0.15, b: ST[16] - 0.05, C: SceneHard},
  {a: ST[16] - 0.2, b: ST[21] - 0.1, C: SceneSearch, tout: fadeOut(ST[21] - 0.1, 0.18)},
  {a: ST[21] - 0.13, b: ST[24] - 0.05, C: SceneCallback, tout: fadeOut(ST[24] - 0.05)},
  {a: ST[24] - 0.2, b: VEND + 0.12, C: SceneAsk, tin: fadeIn(ST[24] - 0.2), tout: fadeOut(VEND + 0.12, 0.25)},
];

const Frame: React.FC<{t: number; noEnd?: boolean}> = ({t, noEnd}) => {
  const dim = win(t, ST[15] - 0.4, ST[16] + 0.6, 0.6, 0.8);
  const ex = EX as any;
  return (
    <AbsoluteFill>
      <Background t={t} dim={dim} />
      {t < VEND + 0.35 && <>
        {SCN.map((s, j) => <SceneLayer key={j} s={s} t={t} />)}
        <Card t={t} t0={ST[6] - 0.15} t1={ST[9] - 0.2} refTxt={'SURAH AL-GHASHIYAH  ·  88:21–22'} ar={`${ex['88:21']} | ${ex['88:22']}`} hl={[]} fs={50} lh={96}
          hlT={[[3, wt(7, 'reminds') - 0.05], [7, wt(8, 'control') - 0.05]]} lines={['“So remind them; you are only one who reminds.', 'You are not appointed to control them.”']} />
        {LINES.map((_, i) => (i >= 1 && i <= 26 ? <Caption key={i} t={t} i={i} /> : null))}
        <Chrome t={t} />
      </>}
      {!noEnd && <EndCard t={t} />}
    </AbsoluteFill>
  );
};

export const Ep13: React.FC = () => {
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
