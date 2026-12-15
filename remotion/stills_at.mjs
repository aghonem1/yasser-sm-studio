// usage: node stills_at.mjs out/dir b20@7.5,l08@2,...  → full-size JPEG stills for review (QA.md step 3)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const dir = process.argv[2]; fs.mkdirSync(dir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browser = await openBrowser('chrome', {browserExecutable: '/usr/bin/google-chrome'});
const cache = {};
for (const it of process.argv[3].split(',')) {
  const [id, t] = it.split('@');
  cache[id] ??= await selectComposition({serveUrl, id, puppeteerInstance: browser});
  const frame = Math.min(cache[id].durationInFrames - 1, Math.round(parseFloat(t) * 30));
  await renderStill({composition: cache[id], serveUrl, frame, output: `${dir}/${id}_${t}.jpeg`, imageFormat: 'jpeg', jpegQuality: 85, puppeteerInstance: browser});
}
await browser.close({silent: true});
