// node sprites.mjs list.json outdir   (list: [{name, who, opts, w?, h?}])
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
const [,, list, out] = process.argv; const L = JSON.parse(fs.readFileSync(list)); fs.mkdirSync(out, { recursive: true });
const root = path.resolve('web');
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); fs.createReadStream(p).pipe(s); }).listen(0);
await new Promise(r => srv.on('listening', r));
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', e => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/sprites.html`); await pg.waitForFunction(() => window.done);
for (const s of L) { const d = await pg.evaluate(([w, o, W, H]) => window.drawSprite(w, o, W, H), [s.who, s.opts, s.w || 300, s.h || 500]); fs.writeFileSync(path.join(out, s.name + '.png'), Buffer.from(d.split(',')[1], 'base64')); }
console.log('sprites', L.length); await b.close(); srv.close();
