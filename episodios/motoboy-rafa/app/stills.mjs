import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path';
const [,, comp, framesArg, outDir, scale='0.5'] = process.argv;
const frames = framesArg.split(',').map(Number);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const puppeteerInstance = await openBrowser('chrome', {browserExecutable});
const composition = await selectComposition({serveUrl, id: comp, puppeteerInstance});
for (const f of frames) {
  await renderStill({composition, serveUrl, frame: f, output: `${outDir}/f${String(f).padStart(4,'0')}.png`, scale: Number(scale), puppeteerInstance});
  process.stdout.write(f + ' ');
}
await puppeteerInstance.close({silent: true});
console.log('done');
