import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame, staticFile, delayRender, continueRender} from 'remotion';

// =====================================================================================
// THE LIST — weekly list reel (Wednesdays 20:00 SGT, from 2 Dec 2026).
// Modelled on @islaminsketches "Every prophet named in the Qur'an, all 25" (1.9M views, 44K saves, studied 27 Nov):
// frame 1 promises the whole set, one card per item (number badge, the word in Arabic + English, one hand-drawn
// object, one line, a tiny source), and an end card that asks viewers to comment one item.
// Cream sketchbook paper, ink line art that draws itself, no people. Driven by list/lNN.json.
// Timeline: intro INTRO s · each item ITEM s · outro OUTRO s (last 0.5 s returns to frame 1 for the loop).
// =====================================================================================

export const FPS = 30, W = 1080, H = 1920;
export const INTRO = 3.5, ITEM = 8.0, OUTRO = 7.5;
export const listLength = (spec: any) => INTRO + spec.items.length * ITEM + OUTRO;

const C = {ink: '#25221f', ink2: '#4a4540', acc: '#d8692d', accL: '#f2a565', teal: '#3f7b8c', mute: '#8f8271', line: 'rgba(37,34,31,0.18)', chip: 'rgba(37,34,31,0.05)'};

const FONTS: [string, string, string][] = [
  ['LPop5', 'trackb/poppins-latin-500-normal.woff2', '500'], ['LPop6', 'trackb/poppins-latin-600-normal.woff2', '600'],
  ['LPop7', 'trackb/poppins-latin-700-normal.woff2', '700'], ['LAmiri', 'Amiri-Bold.ttf', '700'], ['LQuran', 'AmiriQuran.ttf', '400'],
  ['LCorm', 'CormorantGaramond-Italic.ttf', '400'], ['LHand', 'caveat-latin-700-normal.woff2', '700'],
];
let asked = false;
const loadFonts = () => {
  if (asked || typeof document === 'undefined') return; asked = true;
  const h = delayRender('list-fonts');
  Promise.all(FONTS.map(([f, file, w]) => new FontFace(f, `url(${staticFile('fonts/' + file)})`, {weight: w}).load().then((ff) => (document as any).fonts.add(ff))))
    .then(() => continueRender(h)).catch((e) => {console.error(e); continueRender(h);});
};
loadFonts();

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const oc = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const ob = (x: number) => {x = clamp(x); const c1 = 1.6, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);};
const k = (t: number, a: number, d: number, e = oc) => e((t - a) / d);

// ---------- hand-drawn objects: [d, accent?] in a 600x420 box; each path draws itself ----------
const HEART = (cx: number, cy: number, s: number) =>
  `M${cx} ${cy + 1.6 * s} C${cx - 1.9 * s} ${cy + 0.4 * s} ${cx - 1.6 * s} ${cy - 1.1 * s} ${cx - 0.6 * s} ${cy - 1.0 * s} C${cx - 0.25 * s} ${cy - 0.96 * s} ${cx - 0.05 * s} ${cy - 0.7 * s} ${cx} ${cy - 0.5 * s} C${cx + 0.05 * s} ${cy - 0.7 * s} ${cx + 0.25 * s} ${cy - 0.96 * s} ${cx + 0.6 * s} ${cy - 1.0 * s} C${cx + 1.6 * s} ${cy - 1.1 * s} ${cx + 1.9 * s} ${cy + 0.4 * s} ${cx} ${cy + 1.6 * s} Z`;
const DROP = (x: number, y: number) => `M${x} ${y} q-13 24 0 32 q13 -8 0 -32`;
const STAR = (x: number, y: number, r: number) => `M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z`;
const SYMBOLS: Record<string, [string, boolean?][]> = {
  seed: [['M40 300 H560'], ['M170 300 Q300 170 430 300'], [DROP(170, 70), true], [DROP(300, 40), true], [DROP(430, 80), true],
    ['M282 276 C274 258 298 246 312 256 C326 268 310 288 290 286 C286 285 284 282 282 276 Z', true], ['M120 330 h8 M250 340 h10 M380 335 h8 M480 328 h10']],
  feather: [['M170 370 Q300 230 440 50'], ['M440 50 Q330 90 245 300 Q300 290 330 250'], ['M440 50 Q450 170 300 290'],
    ['M330 170 L300 150 M360 140 L335 118 M385 115 L365 95 M300 210 L340 200 M340 170 L380 165 M370 130 L405 125'], ['M470 330 q25 -30 0 -60 M510 345 q40 -45 0 -90', true]],
  links: [['M100 230 a75 75 0 1 0 150 0 a75 75 0 1 0 -150 0'], ['M370 160 h140 v140 h-140 Z'], ['M300 40 L360 140 H240 Z', true],
    ['M255 200 Q300 175 365 205'], ['M195 155 Q215 100 255 95'], ['M345 95 Q395 105 420 155']],
  letter: [['M140 130 H430 V330 H140 Z'], ['M140 130 L285 240 L430 130'], ['M140 330 L250 235 M430 330 L320 235'],
    ['M285 240 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0', true], ['M460 230 H565 M538 202 L565 230 L538 258', true]],
  heartlock: [[HEART(290, 215, 118)], ['M290 178 m-22 0 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0 M280 196 L268 252 H312 L300 196', true],
    ['M470 70 m-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0 M452 88 L520 160 M498 136 l-16 16 M512 152 l-14 14']],
  cup: [['M195 215 H405 V290 Q405 355 300 355 Q195 355 195 290 Z'], ['M405 235 Q460 235 460 272 Q460 310 405 310'], ['M150 375 H450'],
    ['M255 185 q-18 -28 0 -54 q18 -26 0 -54'], ['M300 180 q-18 -28 0 -54 q18 -26 0 -54'], ['M345 185 q-18 -28 0 -54 q18 -26 0 -54'], [HEART(300, 260, 22), true]],
  edge: [['M40 300 H390 V410'], ['M330 150 V300', false], ['M330 150 L385 170 L330 190', true], ['M70 255 Q300 170 480 270'], ['M455 248 L482 271 L452 284', true],
    ['M430 330 q20 10 40 0 M440 370 q20 10 40 0']],
  bridge: [['M40 410 V255 H200 V410'], ['M400 410 V255 H560 V410'], ['M200 255 Q300 165 400 255'], ['M200 255 H400'],
    ['M235 225 V255 M270 205 V255 M300 200 V255 M330 205 V255 M365 225 V255'], [HEART(300, 110, 20), true]],
  scale: [['M300 100 V340'], ['M215 365 H385 M250 340 H350'], ['M130 140 H470'], ['M150 140 L105 245 M150 140 L195 245 M450 140 L405 245 M450 140 L495 245'],
    ['M90 245 Q150 290 210 245 Z'], ['M390 245 Q450 290 510 245 Z'], ['M300 88 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0', true]],
  // L02 (du'as)
  wing: [['M100 300 C170 150 330 85 505 75'], ['M505 75 Q440 135 472 158 Q398 198 440 224 Q356 258 392 284 Q280 304 100 300'],
    ['M190 270 Q260 200 360 150 M250 288 Q330 235 420 200'], [HEART(240, 352, 24), true]],
  moon: [['M291 65 A150 150 0 1 0 437 276 A128 128 0 0 1 291 65 Z'], [STAR(470, 90, 26), true], [STAR(520, 200, 18), true], [STAR(430, 320, 14), true]],
  rings: [['M140 215 a110 110 0 1 0 220 0 a110 110 0 1 0 -220 0'], ['M240 215 a110 110 0 1 0 220 0 a110 110 0 1 0 -220 0'], [HEART(300, 215, 22), true]],
  eye: [['M80 215 Q300 40 520 215 Q300 390 80 215 Z'], ['M300 215 m-78 0 a78 78 0 1 0 156 0 a78 78 0 1 0 -156 0'], [HEART(300, 218, 30), true]],
  tree: [['M300 395 V235 M300 300 L235 240 M300 270 L362 210'], ['M300 60 C230 40 160 90 175 150 C120 175 140 255 215 250 C250 285 350 285 385 250 C460 255 480 175 425 150 C440 90 370 40 300 60 Z'],
    ['M300 395 Q262 405 232 412 M300 395 Q338 405 368 412 M150 412 H450'], ['M240 130 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 M350 110 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 M330 200 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0', true]],
  mat: [['M195 55 H405 V385 H195 Z'], ['M220 80 H380 V360 H220 Z'], ['M250 190 V140 Q300 80 350 140 V190'], ['M300 255 l26 32 l-26 32 l-26 -32 Z', true],
    ['M210 385 v20 M240 385 v20 M270 385 v20 M300 385 v20 M330 385 v20 M360 385 v20 M390 385 v20']],
  house: [['M60 400 H540'], ['M95 250 L300 85 L505 250'], ['M140 222 V400 H460 V222'], ['M262 400 V318 Q300 280 338 318 V400'], ['M368 262 h58 v58 h-58 Z', true], ['M180 262 h58 v58 h-58 Z']],
  // L03 (du'as of the prophets for forgiveness)
  leaf: [['M80 370 Q250 320 520 110'], ['M190 336 Q150 240 225 190 Q250 280 190 336 Z'], ['M300 290 Q350 200 440 210 Q400 285 300 290 Z'],
    ['M265 305 Q290 380 380 385 Q345 310 265 305 Z'], ['M190 336 Q205 265 225 190 M300 290 Q370 240 440 210 M265 305 Q330 345 380 385'], ['M430 168 Q395 90 450 40 Q485 115 430 168 Z', true]],
  ark: [['M80 245 H520 L455 335 H145 Z'], ['M215 245 V180 H385 V245'], ['M195 182 L300 122 L405 182'], ['M300 214 m-17 0 a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0 Z', true],
    ['M40 360 q40 -26 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0']],
  kaaba: [['M160 140 H370 V350 H160 Z'], ['M370 140 L465 98 V300 L370 350'], ['M160 140 L255 98 H465'], ['M160 192 H370 L465 150', true],
    ['M265 350 V270 H325 V350'], ['M90 365 H530']],
  door: [['M80 365 H520'], ['M200 365 V160 Q300 40 400 160 V365'], ['M240 365 V176 Q300 100 360 176 V365'], [STAR(300, 242, 44), true],
    ['M300 170 V148 M245 202 l-16 -14 M355 202 l16 -14 M300 315 V340']],
  crown: [['M140 320 L118 140 L215 232 L300 95 L385 232 L482 140 L460 320 Z'], ['M140 320 H460 M150 365 H450 M140 320 L150 365 M460 320 L450 365'],
    ['M118 128 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 M300 82 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0 M482 128 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0'],
    ['M300 268 l24 26 l-24 26 l-24 -26 Z', true]],
  fish: [['M110 220 Q260 85 420 220 Q260 355 110 220 Z'], ['M420 220 L515 150 L498 220 L515 290 Z'], ['M190 205 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0'],
    ['M245 160 Q275 220 245 280 M300 150 Q335 220 300 290'], ['M40 70 q40 -24 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 M60 360 q40 -22 80 0 t80 0 t80 0 t80 0 t80 0 t80 0'],
    ['M80 150 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 Z', true]],
  // L04 (verses on the one Ummah)
  banner: [['M150 150 H450 V270 H150 Z'], ['M150 190 H70 L105 245 L70 300 H180 V270'], ['M450 190 H530 L495 245 L530 300 H420 V270'],
    ['M200 196 H400 M230 228 H370'], [STAR(300, 78, 34), true]],
  lanterns: [['M50 58 Q300 128 550 58'], ['M190 86 V130 M410 86 V130'], ['M160 130 H220 L232 152 H148 Z M380 130 H440 L452 152 H368 Z'],
    ['M148 152 L135 290 H245 L232 152 M368 152 L355 290 H465 L452 152'], ['M150 318 H230 M370 318 H450 M190 290 V318 M410 290 V318'],
    [HEART(300, 222, 28), true]],
  bricks: [['M80 380 H520 V140 H80 Z'], ['M80 320 H520 M80 260 H520 M80 200 H520'],
    ['M227 320 V380 M373 320 V380 M153 260 V320 M300 260 V320 M447 260 V320 M227 200 V260 M373 200 V260 M153 140 V200 M447 140 V200'],
    ['M300 140 H447 V200 H300 Z', true], ['M120 406 H480']],
  hearts: [[HEART(195, 210, 68)], [HEART(405, 210, 68)], ['M262 160 L338 160 M262 200 L338 200 M262 240 L338 240', true],
    ['M300 40 V75 M245 55 l14 22 M355 55 l-14 22']],
  rope: [['M150 30 H450'], ['M190 30 Q300 110 300 160 M410 30 Q300 110 300 160 M300 30 V160'],
    ['M300 175 C335 210 265 245 300 280 C335 315 265 350 300 385'], ['M300 175 C265 210 335 245 300 280 C265 315 335 350 300 385'],
    ['M300 166 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0 Z', true]],
  sail: [['M130 280 H470 L415 338 H185 Z'], ['M300 280 V40'], ['M310 57 Q440 160 310 262 Z'], ['M290 81 L185 262 H290'],
    ['M40 105 q40 -22 80 0 M30 170 q50 -24 100 0 M55 235 q40 -22 80 0', true], ['M40 368 q40 -22 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0']],
  lamp: [['M130 285 Q150 360 300 360 Q450 360 470 285 Z'], ['M470 285 L545 255 L520 298'], ['M130 295 Q75 295 88 255 Q102 225 138 255'],
    ['M235 360 L215 396 H385 L365 360'], ['M528 248 Q505 195 540 140 Q582 198 552 248 Z', true], ['M488 132 l-18 -18 M540 108 V82 M592 132 l18 -18']],
  // L05 (your whole prayer, line by line)
  book: [['M110 245 C170 225 240 225 300 262 C360 225 430 225 490 245 V105 C430 85 360 85 300 122 C240 85 170 85 110 105 Z'], ['M300 122 V262'],
    ['M150 140 Q205 128 262 145 M150 172 Q205 160 262 177 M150 204 Q205 192 262 209 M338 145 Q395 128 450 140 M338 177 Q395 160 450 172 M338 209 Q395 192 450 204'],
    ['M200 395 L400 262 M400 395 L200 262'], ['M140 400 H460'], ['M300 262 L286 330 L300 315 L314 330 Z', true]],
  path: [['M40 210 Q120 160 200 210 M390 210 Q480 150 560 210'], ['M40 210 H560'], ['M140 410 Q250 300 288 210'], ['M460 410 Q350 300 312 210'],
    ['M300 398 v-28 M300 340 v-20 M300 292 v-14 M300 252 v-9'], [STAR(300, 105, 42), true]],
  wheat: [['M110 352 H490'], ['M228 352 C236 262 290 168 380 118'], ['M380 118 C435 105 478 140 490 205'],
    ['M244 292 Q178 272 164 208 Q234 232 244 292 Z'], ['M262 236 Q298 186 358 184 Q320 232 262 236 Z'],
    ['M393 116 Q402 134 422 134 Q413 116 393 116 Z M393 116 Q413 112 417 92 Q398 96 393 116 Z M414 116 Q418 136 438 141 Q434 121 414 116 Z M414 116 Q435 117 444 99 Q424 98 414 116 Z M434 122 Q432 142 450 152 Q452 132 434 122 Z M434 122 Q453 128 467 113 Q448 107 434 122 Z M451 132 Q444 151 459 165 Q466 146 451 132 Z M451 132 Q468 143 485 133 Q468 121 451 132 Z M466 147 Q455 164 466 181 Q477 164 466 147 Z M466 147 Q480 162 499 156 Q485 141 466 147 Z M478 167 Q463 181 471 200 Q485 186 478 167 Z M478 167 Q488 184 508 182 Q498 164 478 167 Z M487 190 Q470 202 474 221 Q490 210 487 190 Z M487 190 Q494 209 514 210 Q507 191 487 190 Z', true]],
  near: [['M80 352 H520'], ['M200 352 L232 318 H368 L400 352'], ['M250 336 H350'], ['M300 290 V262 M300 236 V208 M300 182 V158'],
    [STAR(300, 92, 44), true], ['M236 70 l-22 -10 M364 70 l22 -10 M240 128 l-22 10 M360 128 l22 10']],
  sunrise: [['M40 300 H560'], ['M190 300 A110 110 0 0 1 410 300'], ['M300 160 V112 M205 200 l-32 -32 M395 200 l32 -32 M168 262 h-46 M432 262 h46'],
    ['M110 338 H490 M180 368 H420'], ['M300 252 m-34 0 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0 Z', true]],
  // L06 (8 manners from Surah al-Hujurat)
  magnifier: [['M250 175 m-115 0 a115 115 0 1 0 230 0 a115 115 0 1 0 -230 0'], ['M190 140 H310 M190 178 H310 M190 216 H275'],
    ['M333 258 L430 355 M358 233 L455 330 M430 355 Q455 372 470 355 Q482 342 455 330'], ['M440 92 l26 30 l56 -66', true]],
  bubble: [['M130 80 H470 Q515 80 515 125 V240 Q515 285 470 285 H270 L195 355 L212 285 H130 Q85 285 85 240 V125 Q85 80 130 80 Z'],
    ['M165 190 q22 -46 44 0 q22 -46 44 0 M300 190 q22 -46 44 0 q22 -46 44 0'], ['M95 370 L505 55', true]],
  tag: [['M140 135 H400 L480 210 L400 285 H140 Z'], ['M420 210 m-17 0 a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0'], ['M437 210 Q520 195 548 110'],
    ['M180 188 H350 M180 232 H310'], ['M110 360 L480 70', true]],
  cloud: [['M185 255 C120 255 110 170 172 162 C168 100 252 78 288 122 C318 70 415 82 418 145 C485 145 492 238 430 250 C420 295 330 300 300 266 C268 298 192 294 185 255 Z'],
    ['M150 322 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0 M105 378 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0'],
    ['M268 168 Q268 132 302 132 Q338 132 338 164 Q338 188 302 198 V218 M302 244 V246', true]],
  chair: [['M300 80 V380'], ['M300 245 H470 V380'], ['M300 80 Q300 62 318 62'], ['M300 120 H330 M300 165 H330 M300 210 H330'], ['M250 380 H520'],
    ['M90 170 q26 28 0 56 M135 140 q50 58 0 116 M180 112 q74 86 0 172', true]],
  // L07 (8 words the Qur'an uses for marriage)
  sprout: [['M120 372 H480'], ['M300 372 V232'], ['M300 236 Q205 250 148 152 Q262 136 300 236 Z'], ['M300 236 Q395 250 452 152 Q338 136 300 236 Z'],
    ['M300 396 m-15 0 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0 Z', true]],
  nest: [['M100 232 Q300 420 500 232'], ['M92 232 Q300 286 508 232'], ['M150 276 Q300 334 450 276 M190 318 Q300 360 410 318'],
    ['M92 232 l-34 -20 M508 232 l34 -20 M120 258 l-40 4 M480 258 l40 4'], ['M232 190 m-44 0 a44 54 0 1 0 88 0 a44 54 0 1 0 -88 0'],
    ['M362 196 m-44 0 a44 54 0 1 0 88 0 a44 54 0 1 0 -88 0 Z', true]],
  umbrella: [['M90 232 Q300 40 510 232'], ['M90 232 q52.5 -34 105 0 q52.5 -34 105 0 q52.5 -34 105 0 q52.5 -34 105 0'], ['M300 136 V112'],
    ['M300 232 V360 q0 34 -32 34 q-30 0 -30 -28'], [DROP(100, 40) + ' ' + DROP(500, 40) + ' ' + DROP(200, 12) + ' ' + DROP(410, 8) + ' ' + DROP(560, 140), true]],
  robe: [['M300 100 V78 Q300 48 324 48 Q348 48 348 72'], ['M300 100 L150 160 H450 Z'],
    ['M190 160 L128 232 L176 262 L205 222 V392 H395 V222 L424 262 L472 232 L410 160'], ['M262 160 L300 214 L338 160'], ['M300 214 V392'],
    [HEART(300, 300, 22), true]],
  scroll: [['M130 96 H470 a22 22 0 0 1 0 44 H130 a22 22 0 0 1 0 -44 Z'], ['M150 140 V330 M450 140 V330'], ['M130 330 H470 a22 22 0 0 1 0 44 H130 a22 22 0 0 1 0 -44 Z'],
    ['M195 188 H405 M195 230 H405 M195 272 H320'], ['M372 300 L360 352 L380 340 M408 300 L420 352 L400 340'],
    ['M390 282 m-32 0 a32 32 0 1 0 64 0 a32 32 0 1 0 -64 0 Z', true]],
  mended: [['M90 168 H510 Q500 330 300 340 Q100 330 90 168 Z'], ['M90 168 Q300 214 510 168'], ['M230 337 L214 382 H386 L370 337'],
    ['M548 122 l22 -22 M560 170 h30 M512 96 v-30'], ['M332 186 L300 232 L340 268 L302 304 L318 338', true]],
  minaret: [['M110 373H490'], ['M255 373V156M345 373V156'], ['M228 156H372M244 156L258 178M356 156L342 178'],
    ['M270 156V78M330 156V78'], ['M260 78H340M264 78Q300 12 336 78'], ['M300 32V8'], ['M284 308V274Q300 250 316 274V308'],
    ['M392 90Q416 117 392 144M420 72Q456 117 420 162M208 90Q184 117 208 144M180 72Q144 117 180 162', true]],
};

const Sketch: React.FC<{name: string; p: number; t: number; y: number; s?: number}> = ({name, p, t, y, s = 1}) => {
  const P = SYMBOLS[name] || []; const n = P.length;
  const wob = Math.sin(t * 1.3) * 1.2;
  return (
    <svg data-qa="fig:sketch" width={W} height={460 * s} viewBox="0 0 600 420" style={{position: 'absolute', left: (W - 600 * s * 1.1) / 2, top: y, width: 600 * s * 1.1, transform: `rotate(${wob * 0.4}deg)`}}>
      {P.map(([d, acc], i) => {
        const q = clamp(p * (n + 1.2) - i * 0.9);
        return <path key={i} d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - q} fill={acc && d.includes('Z') ? 'rgba(216,105,45,' + 0.85 * clamp(q * 2 - 1) + ')' : 'none'}
          stroke={acc ? C.acc : C.ink} strokeWidth={acc ? 6.5 : 7.5} strokeLinecap="round" strokeLinejoin="round" />;
      })}
    </svg>
  );
};

const Badge: React.FC<{n: number; of: number; p: number; x?: number; y: number}> = ({n, of, p, x = 540, y}) => (
  <div data-qa="text:l167" style={{position: 'absolute', left: x - 78, top: y, width: 156, height: 156, borderRadius: 78, background: C.acc, color: '#fffaf2', display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center', transform: `scale(${p}) rotate(${(1 - p) * -40}deg)`, boxShadow: '0 6px 0 rgba(37,34,31,0.15)'}}>
    <div style={{fontFamily: 'LPop7', fontSize: 64, lineHeight: 1}}>{n}</div>
    <div style={{fontFamily: 'LPop6', fontSize: 22, letterSpacing: 2, opacity: 0.9}}>OF {of}</div>
  </div>
);

const Words: React.FC<{text: string; t: number; a: number; per: number; style: React.CSSProperties}> = ({text, t, a, per, style}) => (
  <div data-qa="text:words" style={style}>{text.replace(/ (\S+)$/, '\u00a0$1').split(' ').map((w, i) => {
    const q = k(t, a + i * per, 0.3);
    return <span key={i} style={{display: 'inline-block', marginRight: '0.24em', opacity: q, transform: `translateY(${(1 - q) * 12}px)`}}>{w}</span>;
  })}</div>
);

export const List: React.FC<{spec: any}> = ({spec}) => {
  const t = useCurrentFrame() / FPS;
  const I = spec.items as any[]; const N = I.length; const TOTAL = listLength(spec);
  const loopIn = k(t, TOTAL - 0.5, 0.45);
  const qi = Math.floor((t - INTRO) / ITEM); const inI = t >= INTRO && qi < N; const lt = t - INTRO - qi * ITEM;
  const outroT = t - (INTRO + N * ITEM);
  const introO = t < INTRO ? 1 - k(t, INTRO - 0.25, 0.25) : loopIn;
  // growth sprint 10 Dec 2026: frame 0 is blank paper; the promise builds in (kicker+number 0.1 s, sub 0.7 s, Arabic 1.2 s, save line 1.8 s)
  const en = (s0: number): React.CSSProperties => {const p = t < INTRO ? k(t, s0, 0.35) : 1; return {opacity: p, transform: `translateY(${(1 - p) * 28}px)`};};

  return (
    <AbsoluteFill style={{background: '#f4ecdf'}}>
      <Img src={staticFile('list/paper.jpg')} style={{position: 'absolute', inset: 0, width: W, height: H}} />
      {/* sketchbook margin + series mark */}
      <div data-qa="text:l195" style={{position: 'absolute', left: 64, top: 0, bottom: 0, width: 3, background: 'rgba(216,105,45,0.18)'}} />
      <div data-qa="text:l196" style={{position: 'absolute', top: 176, left: 0, right: 0, textAlign: 'center', fontFamily: 'LPop6', fontSize: 26, letterSpacing: 6, color: C.mute,
        opacity: inI ? 1 : 0}}>{spec.header}</div>

      {/* ---------- intro: builds in from blank paper (growth sprint, 10 Dec 2026) ---------- */}
      {introO > 0 && <div data-qa="text:l200" style={{position: 'absolute', inset: 0, opacity: introO}}>
        <div data-qa="text:l201" style={{position: 'absolute', top: 380, left: 0, right: 0, textAlign: 'center', fontFamily: 'LPop7', fontSize: 40, letterSpacing: 8, color: C.acc, ...en(0.1)}}>{spec.hook.kicker}</div>
        <div data-qa="text:l202" style={{position: 'absolute', top: 470, left: 70, right: 70, textAlign: 'center', fontFamily: 'LPop7', fontSize: 150, lineHeight: 1.0, color: C.ink, letterSpacing: -3, ...en(0.25)}}>
          {spec.hook.big}</div>
        <div data-qa="text:l204" style={{position: 'absolute', top: 800, left: 80, right: 80, textAlign: 'center', fontFamily: 'LCorm', fontSize: 78, lineHeight: 1.1, color: C.ink2, ...en(0.7)}}>{spec.hook.sub}</div>
        <div data-qa="text:l205" style={{position: 'absolute', top: 1010, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 22, alignItems: 'baseline', ...en(1.2)}}>
          {I.map((it, i) => <div key={i} dir="rtl" lang="ar" style={{fontFamily: it.ar_font === 'quran' ? 'LQuran' : 'LAmiri', fontSize: 50, color: i % 2 ? C.ink : C.acc,
            opacity: 0.35 + 0.65 * clamp(Math.sin(t * 2.2 - i * 0.5) * 0.5 + 0.5)}}>{it.ar_intro || it.ar}</div>).slice(0, Math.ceil(N / 2))}
        </div>
        <div data-qa="text:l209" style={{position: 'absolute', top: 1095, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 22, alignItems: 'baseline', ...en(1.3)}}>
          {I.map((it, i) => <div key={i} dir="rtl" lang="ar" style={{fontFamily: it.ar_font === 'quran' ? 'LQuran' : 'LAmiri', fontSize: 50, color: i % 2 ? C.ink : C.acc,
            opacity: 0.35 + 0.65 * clamp(Math.sin(t * 2.2 - i * 0.5) * 0.5 + 0.5)}}>{it.ar_intro || it.ar}</div>).slice(Math.ceil(N / 2))}
        </div>
        <div data-qa="text:l213" style={{position: 'absolute', top: 1235, left: 0, right: 0, textAlign: 'center', fontFamily: 'LHand', fontSize: 54, color: C.teal, transform: `rotate(-2deg) translateY(${(1 - (t < INTRO ? k(t, 1.8, 0.35) : 1)) * 28}px)`, opacity: t < INTRO ? k(t, 1.8, 0.35) : 1}}>{spec.hook.save}</div>
      </div>}

      {/* ---------- one card per item ---------- */}
      {inI && (() => {
        const it = I[qi];
        const inP = k(lt, 0, 0.32), outP = k(lt, ITEM - 0.25, 0.25);
        const o = inP * (1 - outP); const slide = (1 - inP) * 120 - outP * 120;
        return <div data-qa="text:l221" style={{position: 'absolute', inset: 0, opacity: o, transform: `translateX(${slide}px) rotate(${(1 - inP) * 1.5 - outP * 1.5}deg)`}}>
          <Badge n={qi + 1} of={N} p={k(lt, 0.1, 0.45, ob)} y={236} />
          <Sketch name={it.symbol} p={k(lt, 0.25, 2.0, (x) => clamp(x))} t={t} y={398} s={1.0} />   {/* 15 Dec: 1.06 let the sketch's base touch the Arabic word (QA TEXT-ON-FIGURE, l07) */}
          <div data-qa="text:l224" dir="rtl" lang="ar" style={{position: 'absolute', top: it.ar_font === 'quran' ? 860 : 888, left: 40, right: 40, textAlign: 'center', fontFamily: it.ar_font === 'quran' ? 'LQuran' : 'LAmiri',
            fontSize: it.ar_font === 'quran' ? Math.max(64, Math.min(104, 2300 / it.ar.length)) : 128, lineHeight: it.ar_font === 'quran' ? 1.75 : 1.45, color: C.ink,
            opacity: k(lt, 0.6, 0.4), transform: `scale(${0.85 + 0.15 * k(lt, 0.6, 0.5, ob)})`}}>{it.ar}</div>
          <div data-qa="text:l227" style={{position: 'absolute', top: 1085, left: 0, right: 0, textAlign: 'center', opacity: k(lt, 1.0, 0.4), transform: `translateY(${(1 - k(lt, 1.0, 0.4)) * 14}px)`}}>
            <span style={{fontFamily: 'LPop7', fontSize: 50, letterSpacing: 4, color: C.acc}}>{it.key}</span>
            <span style={{fontFamily: 'LPop5', fontSize: 42, color: C.ink2}}>{'  ·  ' + it.gloss}</span>
          </div>
          <Words text={'“' + it.line + '”'} t={lt} a={1.6} per={Math.min(0.11, 1.6 / it.line.split(' ').length)}
            style={{position: 'absolute', top: 1172, left: 140, right: 140, textAlign: 'center', fontFamily: 'LCorm', fontSize: 50, lineHeight: 1.22, color: C.ink}} />
          <div data-qa="text:l233" style={{position: 'absolute', top: 1365, left: 0, right: 0, textAlign: 'center', opacity: k(lt, 3.2, 0.5)}}>
            <div dir="rtl" lang="ar" style={{fontFamily: 'LQuran', fontSize: 40, lineHeight: 1.9, color: C.teal}}>{it.verse_ar}</div>
            <div style={{fontFamily: 'LPop5', fontSize: 24, letterSpacing: 2, color: C.mute, marginTop: 4}}>{it.ref.toUpperCase()}  ·  {it.page.toUpperCase()}</div>
          </div>
        </div>;
      })()}

      {/* ---------- end card ---------- */}
      {outroT >= 0 && (() => {
        const p = (d: number) => k(outroT, d - 0.1, 0.45, ob); const o = 1 - loopIn;
        return <div data-qa="text:l243" style={{position: 'absolute', inset: 0, opacity: o}}>
          <div data-qa="text:l244" style={{position: 'absolute', top: 300, left: 0, right: 0, textAlign: 'center', fontFamily: 'LPop7', fontSize: 104, color: C.ink, letterSpacing: -2,
            opacity: p(0.1), transform: `scale(${0.85 + 0.15 * p(0.1)})`}}>{spec.end.done}</div>
          <div data-qa="text:l246" style={{position: 'absolute', top: 455, left: 60, right: 60, textAlign: 'center', fontFamily: 'LCorm', fontSize: 60, lineHeight: 1.15, color: C.ink2, opacity: p(0.6)}}>{spec.end.ask}</div>
          <div data-qa="text:l247" style={{position: 'absolute', top: 640, left: 110, right: 110, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 18}}>
            {I.map((it, i) => <div key={i} style={{padding: '14px 26px', borderRadius: 40, border: `3px solid ${C.ink}`, background: C.chip, fontFamily: 'LPop7', fontSize: 38, letterSpacing: 2,
              color: C.ink, opacity: p(1.0 + i * 0.12), transform: `translateY(${(1 - p(1.0 + i * 0.12)) * 20}px) rotate(${((i * 37) % 7) - 3}deg)`}}>{it.key}</div>)}
          </div>
          <div data-qa="text:l251" style={{position: 'absolute', top: 1040, left: 0, right: 0, textAlign: 'center', fontFamily: 'LPop7', fontSize: 74, color: '#fffaf2', opacity: p(2.4)}}>
            <span style={{background: C.acc, padding: '10px 40px', borderRadius: 24, display: 'inline-block', transform: `scale(${0.8 + 0.2 * p(2.4)}) rotate(-1.5deg)`}}>{spec.end.cta}</span></div>
          <div data-qa="text:l253" style={{position: 'absolute', top: 1215, left: 0, right: 0, textAlign: 'center', fontFamily: 'LHand', fontSize: 56, color: C.teal, opacity: p(3.2)}}>{spec.end.follow}</div>
        </div>;
      })()}
    </AbsoluteFill>
  );
};
