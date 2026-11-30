// One Word kit QA: renders every Nth frame with inputProps {qa: true} (no images written) and collects the kit's overlap /
// zone / edge reports from the browser console. Exit 1 if any. Usage: COMP=ep13 node qa_oneword.mjs [everyNth=5]
import {bundle} from '@remotion/bundler';
import {renderFrames, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path';
const nth = Number(process.argv[2] || 5);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browser = await openBrowser('chrome', {browserExecutable: '/usr/bin/google-chrome'});
const inputProps = {qa: true};
const composition = await selectComposition({serveUrl, id: process.env.COMP, inputProps, puppeteerInstance: browser});
const found = [];
await renderFrames({composition, serveUrl, inputProps, imageFormat: 'none', everyNthFrame: nth, concurrency: 2, puppeteerInstance: browser,
  outputDir: null, onStart: () => {}, onFrameUpdate: () => {},
  onBrowserLog: (log) => {if (log.text.startsWith('QA ')) found.push(log.text);}});
await browser.close({silent: true});
const seen = new Map();
for (const l of found) {for (const issue of l.replace(/^QA t=\S+ /, '').split(' | ')) {if (!seen.has(issue)) seen.set(issue, l.split(' ')[1]);}}
for (const [issue, at] of seen) console.log(`${at}  ${issue}`);
console.log(seen.size ? `QA FAILED: ${seen.size} distinct issues` : 'QA PASSED');
process.exit(seen.size ? 1 : 0);
