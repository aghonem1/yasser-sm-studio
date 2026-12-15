// usage: node qa_layout.mjs fx1,fx2 [stepSeconds=0.5]   → exit 1 on any FAIL. Writes out/qa_<id>.json
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const ids = process.argv[2].split(','); const step = parseFloat(process.argv[3] || '0.5');
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browser = await openBrowser('chrome', {browserExecutable: '/usr/bin/google-chrome'});
const SAFE = {l: 40, r: 1040, t: 110, b: 1575};            // Instagram: bottom ~18% caption/handle, top ~110 px header
const BTN = {l: 945, t: 1050, r: 1080, b: 1920};            // right-hand like/comment/share column
const VIS = 0.2, MIN = 0.03;                                // visible above 20% opacity; overlaps above 3% of the smaller box
const inter = (a, b) => Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1])) * Math.max(0, Math.min(a[4], b[4]) - Math.max(a[2], b[2]));
const area = (a) => (a[3] - a[1]) * (a[4] - a[2]);
let fails = 0;
for (const id of ids) {
  const composition = await selectComposition({serveUrl, id, inputProps: {qa: true}, puppeteerInstance: browser});
  const n = composition.durationInFrames; const issues = [];
  for (let fr = 0; fr < n; fr += Math.max(1, Math.round(step * 30))) {
    let rec = null;
    await renderStill({composition, serveUrl, frame: fr, inputProps: {qa: true}, output: '/tmp/qa_tmp.jpeg', imageFormat: 'jpeg', scale: 0.2, puppeteerInstance: browser,
      onBrowserLog: (l) => {if (l.text.startsWith('QA')) rec = JSON.parse(l.text.slice(2));}});
    if (!rec) {issues.push({t: fr / 30, kind: 'NO-PROBE'}); continue;}
    if (process.env.DUMP) fs.appendFileSync(`out/qa_dump_${id}.jsonl`, JSON.stringify({t: fr / 30, rec}) + '\n');
    const vis = rec.out.filter((b) => b[5] >= VIS);
    const T = vis.filter((b) => b[0].startsWith('text:') || b[0].startsWith('over:')), F = vis.filter((b) => b[0].startsWith('fig:'));
    const t = +(fr / 30).toFixed(2);
    if (fr === 0 && T.length) issues.push({t, kind: 'TEXT-ON-FRAME-0', a: T.map((b) => b[0])});
    for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
      const v = inter(T[i], T[j]); if (v > MIN * Math.min(area(T[i]), area(T[j]))) issues.push({t, kind: 'TEXT-OVERLAP', a: T[i][0], b: T[j][0]});
    }
    for (const a of T.filter((b) => b[0].startsWith('text:'))) {
      for (const g of F) {const v = inter(a, g); if (v > MIN * Math.min(area(a), area(g))) issues.push({t, kind: 'TEXT-ON-FIGURE', a: a[0], b: g[0]});}
      if (a[1] < SAFE.l || a[3] > SAFE.r || a[2] < SAFE.t || a[4] > SAFE.b) issues.push({t, kind: 'OUTSIDE-SAFE-AREA', a: a[0], box: a.slice(1, 5)});
      if (inter(a, [0, BTN.l, BTN.t, BTN.r, BTN.b]) > 0) issues.push({t, kind: 'UNDER-IG-BUTTONS', a: a[0]});
    }
  }
  // collapse consecutive repeats into time ranges
  const key = (x) => [x.kind, x.a, x.b].join('|'); const runs = [];
  for (const x of issues) {const r = runs.find((r) => r.key === key(x) && x.t - r.t1 <= step + 0.01); if (r) r.t1 = x.t; else runs.push({key: key(x), kind: x.kind, a: x.a, b: x.b, box: x.box, t0: x.t, t1: x.t});}
  fs.writeFileSync(`out/qa_${id}.json`, JSON.stringify(runs, null, 1));
  console.log(`${id}: ${runs.length ? runs.length + ' FAIL' : 'PASS'}`);
  for (const r of runs) console.log(`  ${r.t0.toFixed(1)}-${r.t1.toFixed(1)}s ${r.kind} ${r.a ?? ''} ${r.b ?? ''} ${r.box ? JSON.stringify(r.box) : ''}`);
  fails += runs.length;
}
await browser.close({silent: true});
process.exit(fails ? 1 : 0);
