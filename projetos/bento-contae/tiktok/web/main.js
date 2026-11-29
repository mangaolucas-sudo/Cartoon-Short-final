import * as THREE from './lib/three.module.js';
import * as T from './toon.js';
import * as P from './paint.js';
import { TOTAL, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt } from './story.js';

const W = 1080, H = 1920;
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.08, 1500);
const rx = (a) => a * Math.PI / 180;

// ---------- materials ----------
const grad = (() => { const d = new Uint8Array([90, 90, 90, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (opts) => new THREE.MeshToonMaterial({ gradientMap: grad, ...opts });
const texM = (c, rx_ = 1, ry_ = 1, color = '#ffffff') => toon({ map: P.tex(c, rx_, ry_), color });
// ---------- ink / normal-depth contract ----------
const NOINK = 'noink'; // userData flag: never outlined (cards, fx, water handled specially)
const ndMat = new THREE.ShaderMaterial({
  vertexShader: `varying vec3 vN; varying float vD; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vD = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying float vD; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; gl_FragColor = vec4(n*.5+.5, vD); }`,
  side: THREE.DoubleSide,
});
const cardNd = (map) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map } },
  vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv=uv; vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vD; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(0.,0.,0.,vD); }`,
  side: THREE.DoubleSide,
});
const waterNd = new THREE.ShaderMaterial({
  vertexShader: `varying float vD; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `varying float vD; void main(){ gl_FragColor=vec4(.5,1.,.5,vD); }`,
});

// ---------- helpers ----------
const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, opts = {}) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = opts.cast ?? true; m.receiveShadow = true; parent.add(m); return m;
};
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const uvScale = (geo, su, sv) => { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv); return geo; };
/** box with world-scaled UVs per face (texel density 1 tile per `t` metres) */
const tbox = (w, h, d, t = 2) => {
  const g = box(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / t, uv.getY(i) * dims[f][1] / t); }
  return g;
};
// ---------- sky ----------
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, sunCol: { value: new THREE.Color() }, sunSize: { value: 0 } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sunDir, sunCol; uniform float sunSize; varying vec3 vP;
    void main(){ float h = clamp(vP.y,0.,1.); vec3 c = mix(hor, top, pow(h, .55)); if(vP.y<0.) c = hor;
      float s = dot(normalize(vP), normalize(sunDir)); c += sunCol * (smoothstep(1.-sunSize, 1.-sunSize*.6, s) + .35*pow(max(s,0.), 24.)*step(.001,sunSize));
      gl_FragColor = vec4(c,1.); }`,
}));
sky.userData.sky = true; scene.add(sky);

// ---------- lights ----------
const hemi = new THREE.HemisphereLight('#ffffff', '#ffffff', 1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 2;
scene.add(sun); scene.add(sun.target);
scene.fog = new THREE.Fog('#ffffff', 40, 600);
// ---------- world: Bento Contaê — casino street (x ~ 0) + casino hall (x ~ IX) ----------
const DECK = 0, IX = 200;
const world = new THREE.Group(); scene.add(world);
const cvs = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const glow = (c) => new THREE.MeshBasicMaterial({ color: c, fog: false });
const R_ = P.rng(77);
// painted textures
const asphalt = (() => { const [c, g] = cvs(512, 512), r = P.rng(3); g.fillStyle = '#2b2933'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { g.fillStyle = ['#36343f', '#24222b', '#3d3a47'][i % 3]; g.fillRect(r() * 512, r() * 512, 2 + r() * 3, 2 + r() * 3); }
  for (let i = 0; i < 5; i++) { g.strokeStyle = '#1d1b22'; g.lineWidth = 2; g.beginPath(); let x = r() * 512, y = r() * 512; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += r() * 50 - 25; y += r() * 50 - 25; g.lineTo(x, y); } g.stroke(); } return c; })();
const sidewalk = (() => { const [c, g] = cvs(512, 512), r = P.rng(5); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = `hsl(250,8%,${36 + r() * 6}%)`; g.fillRect(i * 128, j * 128, 128, 128); }
  g.strokeStyle = '#1f1d26'; g.lineWidth = 5; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke(); } return c; })();
const facadeT = (() => { const [c, g] = cvs(512, 512); g.fillStyle = '#3a1f4f'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#43255c' : '#371c4a'; g.fillRect(i * 64, 0, 64, 512); g.fillStyle = '#c9a24a'; g.fillRect(i * 64, 0, 4, 512); }
  g.fillStyle = '#c9a24a'; g.fillRect(0, 250, 512, 8); return c; })();
const brick = (hue) => { const [c, g] = cvs(512, 512), r = P.rng(hue); g.fillStyle = `hsl(${hue},25%,18%)`; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) { g.fillStyle = `hsl(${hue + r() * 10},${28 + r() * 10}%,${26 + r() * 8}%)`; g.fillRect(x * 64 + (y % 2) * 32 + 3, y * 32 + 3, 58, 26); } return c; };
const carpet = (() => { const [c, g] = cvs(512, 512); g.fillStyle = '#3b1240'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 128 + 64, y = j * 128 + 64; g.strokeStyle = '#c9a24a'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y - 46); g.lineTo(x + 46, y); g.lineTo(x, y + 46); g.lineTo(x - 46, y); g.closePath(); g.stroke(); g.fillStyle = '#7a1f4a'; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); g.fillStyle = '#c9a24a'; g.fillRect(i * 128 - 2, j * 128 - 2, 6, 6); } return c; })();
const wallT = (() => { const [c, g] = cvs(256, 512); g.fillStyle = '#2a0f30'; g.fillRect(0, 0, 256, 512); for (let i = 0; i < 4; i++) { g.fillStyle = '#3a1640'; g.fillRect(i * 64 + 10, 0, 30, 512); } g.fillStyle = '#c9a24a'; g.fillRect(0, 380, 256, 10); g.fillStyle = '#1a0820'; g.fillRect(0, 390, 256, 122); return c; })();
// roulette numbers (european order); colour of each number
const ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
const REDS = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
const numCol = (n) => n === 0 ? '#1f9d4a' : REDS.has(n) ? '#c8232c' : '#16141a';
const wheelTex = (() => { const [c, g] = cvs(1024, 1024), C = 512; g.fillStyle = '#6a3a1e'; g.fillRect(0, 0, 1024, 1024);
  const a0 = -Math.PI / 2 - Math.PI / 37;
  for (let i = 0; i < 37; i++) { const a = a0 + i * 2 * Math.PI / 37, b = a + 2 * Math.PI / 37; g.fillStyle = numCol(ORDER[i]); g.beginPath(); g.moveTo(C, C); g.arc(C, C, 500, a, b); g.closePath(); g.fill();
    g.strokeStyle = '#e8c35a'; g.lineWidth = 4; g.stroke();
    g.save(); g.translate(C, C); g.rotate((a + b) / 2 + Math.PI / 2); g.fillStyle = '#fff'; g.font = 'bold 40px Arial'; g.textAlign = 'center'; g.fillText(String(ORDER[i]), 0, -440); g.restore(); }
  g.fillStyle = '#7a4424'; g.beginPath(); g.arc(C, C, 330, 0, 7); g.fill(); g.strokeStyle = '#e8c35a'; g.lineWidth = 8; g.stroke();
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.fillStyle = i % 2 ? '#8e5530' : '#6a3a1e'; g.beginPath(); g.moveTo(C, C); g.arc(C, C, 320, a, a + Math.PI / 4); g.closePath(); g.fill(); }
  g.fillStyle = '#e8c35a'; g.beginPath(); g.arc(C, C, 60, 0, 7); g.fill(); return c; })();
const feltT = (() => { const [c, g] = cvs(1024, 512); g.fillStyle = '#1f7a44'; g.fillRect(0, 0, 1024, 512);
  g.strokeStyle = '#f4f1e6'; g.lineWidth = 4; const x0 = 140, cw = 64, rh = 90, y0 = 200;
  g.fillStyle = '#1f9d4a'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 - 70, y0 + 1.5 * rh); g.lineTo(x0, y0 + 3 * rh); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#fff'; g.font = 'bold 44px Arial'; g.textAlign = 'center'; g.fillText('0', x0 - 26, y0 + 1.5 * rh + 15);
  for (let col = 0; col < 12; col++) for (let row = 0; row < 3; row++) { const n = col * 3 + (3 - row), x = x0 + col * cw, y = y0 + row * rh;
    g.fillStyle = REDS.has(n) ? '#c8232c' : '#16141a'; g.fillRect(x + 6, y + 14, cw - 12, rh - 28); g.strokeRect(x, y, cw, rh); g.fillStyle = '#fff'; g.font = 'bold 30px Arial'; g.fillText(String(n), x + cw / 2, y + rh / 2 + 11); }
  const yb = 20; // outside bets (far side, under the players): black then red diamond
  for (const [i, col] of [[0, '#16141a'], [1, '#c8232c']]) { const x = x0 + 230 + i * 300, y = yb + 70; g.strokeRect(x - 140, yb, 280, 140); g.fillStyle = col; g.beginPath(); g.moveTo(x, y - 55); g.lineTo(x + 100, y); g.lineTo(x, y + 55); g.lineTo(x - 100, y); g.closePath(); g.fill(); g.stroke(); }
  return c; })();
const signTex = (txt, col, w = 1024, h = 256, font = 170) => { const [c, g] = cvs(w, h); g.font = `900 ${font}px Arial Black, Arial`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = col; g.shadowBlur = 40; g.lineWidth = 14; g.strokeStyle = col; g.strokeText(txt, w / 2, h / 2); g.shadowBlur = 20; g.strokeText(txt, w / 2, h / 2); g.shadowBlur = 0; g.fillStyle = '#fff6fb'; g.fillText(txt, w / 2, h / 2); return c; };
const billT = (() => { const [c, g] = cvs(256, 128); g.fillStyle = '#58b56a'; g.fillRect(0, 0, 256, 128); g.strokeStyle = '#2f7d3c'; g.lineWidth = 8; g.strokeRect(8, 8, 240, 112);
  g.fillStyle = '#2f7d3c'; g.beginPath(); g.arc(128, 64, 30, 0, 7); g.fill(); g.fillStyle = '#e9f6e4'; g.font = 'bold 30px Arial'; g.textAlign = 'center'; g.fillText('R$', 128, 75); return c; })();
const winT = (() => { const [c, g] = cvs(256, 512), r = P.rng(9); g.fillStyle = '#1c1a26'; g.fillRect(0, 0, 256, 512);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { g.fillStyle = r() < 0.45 ? '#f3c96a' : '#2e2b3a'; g.fillRect(x * 64 + 12, y * 64 + 12, 40, 44); } return c; })();

const MT = {
  asphalt: texM(asphalt, 30, 30), sidewalk: texM(sidewalk, 18, 3), facade: texM(facadeT, 4, 2),
  brickA: texM(brick(330), 6, 3), brickB: texM(brick(220), 6, 3), win: texM(winT, 3, 2), carpet: texM(carpet, 24, 24), wall: texM(wallT, 20, 1),
  wood: toon({ color: '#5a2e1c' }), woodL: toon({ color: '#8e5530' }), gold: toon({ color: '#e0b64a' }), dark: toon({ color: '#1c1822' }), rope: toon({ color: '#b8233a' }),
  felt: texM(feltT, 1, 1), wheelTop: texM(wheelTex, 1, 1), bill: texM(billT, 1, 1), white: toon({ color: '#f4f1ea' }), chipR: toon({ color: '#d63a3a' }), chipP: toon({ color: '#7b3fd0' }),
  slot: toon({ color: '#8a1f3a' }), slotB: toon({ color: '#c9a24a' }), lampPole: toon({ color: '#2a2633' }),
};
MT.felt.map.wrapS = MT.felt.map.wrapT = THREE.ClampToEdgeWrapping; MT.wheelTop.map.wrapS = MT.wheelTop.map.wrapT = THREE.ClampToEdgeWrapping;
const doorT = (() => { const [c, g] = cvs(256, 320); const gr = g.createRadialGradient(128, 230, 10, 128, 200, 230); gr.addColorStop(0, '#ffd9a0'); gr.addColorStop(0.45, '#e0884a'); gr.addColorStop(1, '#5a2350'); g.fillStyle = gr; g.fillRect(0, 0, 256, 320);
  for (let i = 0; i < 7; i++) { g.fillStyle = 'rgba(40,10,40,.55)'; const x = 20 + i * 34, h = 120 + (i % 3) * 18; g.beginPath(); g.ellipse(x, 320 - h * 0.55, 14, h * 0.55, 0, 0, 7); g.fill(); g.beginPath(); g.arc(x, 320 - h * 1.1 - 10, 13, 0, 7); g.fill(); } return c; })();
const N = { pink: glow('#ff4fd8'), cyan: glow('#4ff0ff'), purple: glow('#a24bff'), warm: glow('#ffd28a'), bulb: glow('#fff1b8'), bulbOff: glow('#7a5a3a'), green: glow('#3dff7a'), screen: glow('#7fe8ff'), door: new THREE.MeshBasicMaterial({ map: P.tex(doorT), fog: false }) };

// ---- exterior ----
const ground = add(new THREE.PlaneGeometry(400, 400), MT.asphalt, 0, 0, 0, world, { cast: false }); ground.rotation.x = -Math.PI / 2;
const walk = add(new THREE.PlaneGeometry(120, 7), MT.sidewalk, 0, 0.012, -4.5, world, { cast: false }); walk.rotation.x = -Math.PI / 2;
add(tbox(120, 0.16, 0.25, 1), MT.lampPole, 0, 0.08, -1.0, world, { cast: false });
const facade = add(tbox(26, 10, 1, 4), MT.facade, 0, 5, -8.5, world);
const doorG = add(new THREE.PlaneGeometry(2.8, 3.4), N.door, 0, 1.7, -7.98, world, { cast: false });
for (const s of [-1, 1]) add(tbox(0.3, 3.8, 0.3, 1), MT.gold, s * 1.55, 1.9, -7.9, world);
add(tbox(3.4, 0.3, 0.3, 1), MT.gold, 0, 3.8, -7.9, world);
// marquee canopy with chase bulbs
const canopy = add(tbox(7, 0.5, 2.6, 2), MT.dark, 0, 4.25, -6.8, world);
const bulbs = []; for (let i = 0; i < 22; i++) { const x = -3.4 + i * 6.8 / 21; const b = add(new THREE.SphereGeometry(0.09, 8, 6), N.bulb, x, 4.0, -5.48, world, { cast: false }); bulbs.push(b); }
for (let i = 0; i < 10; i++) { const z = -5.5 - i * 0.25; for (const s of [-1, 1]) bulbs.push(add(new THREE.SphereGeometry(0.09, 8, 6), N.bulb, s * 3.52, 4.0, z, world, { cast: false })); }
// neon sign
const sign = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.25), new THREE.MeshBasicMaterial({ map: P.tex(signTex('CASSINO', '#ff3fd2')), transparent: true, fog: false, depthWrite: false }));
sign.position.set(0, 6.9, -7.95); sign.userData.ndSkip = true; world.add(sign);
const star = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: P.tex(signTex('★', '#ffd24f', 256, 256, 200)), transparent: true, fog: false, depthWrite: false }));
star.position.set(-6.2, 6.9, -7.94); star.userData.ndSkip = true; world.add(star);
const star2 = star.clone(); star2.position.x = 6.2; world.add(star2);
for (const [x, m] of [[-12.8, N.cyan], [12.8, N.cyan]]) add(tbox(0.18, 9.6, 0.18, 1), m, x, 5, -7.95, world, { cast: false });
add(tbox(25.6, 0.18, 0.18, 1), N.purple, 0, 9.9, -7.95, world, { cast: false });
add(tbox(25.6, 0.14, 0.14, 1), N.pink, 0, 5.6, -7.95, world, { cast: false });
// red carpet + velvet ropes
const rug = add(new THREE.PlaneGeometry(2.4, 7), toon({ color: '#b3202f' }), 0, 0.02, -4.6, world, { cast: false }); rug.rotation.x = -Math.PI / 2;
for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = -6.8 + i * 1.6; add(new THREE.CylinderGeometry(0.05, 0.08, 0.95, 10), MT.gold, s * 1.6, 0.47, z, world); add(new THREE.SphereGeometry(0.09, 10, 8), MT.gold, s * 1.6, 0.98, z, world);
  if (i < 3) { const r = add(new THREE.CylinderGeometry(0.035, 0.035, 1.6, 6), MT.rope, s * 1.6, 0.8, z + 0.8, world); r.rotation.x = Math.PI / 2; } }
// side buildings
for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const w = 7 + R_() * 4, h = 9 + R_() * 10, x = s * (14.5 + i * 9 + R_() * 2);
  add(tbox(w, h, 8, 4), i % 2 ? MT.brickA : MT.brickB, x, h / 2, -12, world); const wn = add(new THREE.PlaneGeometry(w * 0.8, h * 0.75), MT.win, x, h * 0.55, -7.98, world, { cast: false }); }
// street lamps
const lampHeads = [];
for (const x of [-7.5, 7.5, -22, 22]) { add(new THREE.CylinderGeometry(0.08, 0.12, 5, 8), MT.lampPole, x, 2.5, -1.4, world); const h = add(new THREE.SphereGeometry(0.32, 12, 10), N.warm, x, 5.1, -1.4, world, { cast: false }); lampHeads.push(h); }
// far skyline
for (let i = 0; i < 26; i++) { const x = -120 + i * 10 + R_() * 4, h = 20 + R_() * 40; add(tbox(9, h, 9, 6), MT.dark, x, h / 2, -60 - R_() * 30, world, { cast: false }); }
const extLights = [new THREE.PointLight('#c04bff', 40, 26, 1.2), new THREE.PointLight('#ffb070', 18, 14, 1.2)];
extLights[0].position.set(0, 5, -5); extLights[1].position.set(0, 2.2, -6.5); extLights.forEach((l) => scene.add(l));


// ---- Zé and Dona Cida's living room (x ~ HX) ----
const HX = -200;
const home = new THREE.Group(); home.position.set(HX, 0, 0); world.add(home);
const plankF = texM(P.planks(21), 6, 6), wallY = texM(P.plaster(31, 44), 3, 1, '#f3d79a'), wallB = toon({ color: '#d8b36a' });
const hf = add(new THREE.PlaneGeometry(14, 12), plankF, 0, 0.01, 0, home, { cast: false }); hf.rotation.x = -Math.PI / 2;
add(tbox(14, 3.2, 0.3, 3), wallY, 0, 1.6, -4, home); add(tbox(0.3, 3.2, 12, 3), wallY, -6, 1.6, 0, home); add(tbox(0.3, 3.2, 12, 3), wallY, 6, 1.6, 0, home); add(tbox(14, 3.2, 0.3, 3), wallY, 0, 1.6, 6, home);
add(tbox(14, 0.18, 0.06, 1), wallB, 0, 0.09, -3.82, home);
// sofa
const sofa = new THREE.Group(); sofa.position.set(-1.6, 0, -3.1); home.add(sofa);
const sofaM = toon({ color: '#3f7f6a' }), cushM = toon({ color: '#5aa08a' });
add(tbox(2.4, 0.45, 0.9, 1), sofaM, 0, 0.225, 0, sofa); add(tbox(2.4, 0.75, 0.25, 1), sofaM, 0, 0.75, -0.35, sofa);
for (const sx of [-1, 1]) add(tbox(0.25, 0.65, 0.9, 1), sofaM, sx * 1.2, 0.33, 0, sofa);
for (const sx of [-0.55, 0.55]) add(tbox(1.05, 0.14, 0.7, 1), cushM, sx, 0.5, 0.05, sofa);
// rug, side table, lamp
const hrug = add(new THREE.CircleGeometry(1.6, 40), toon({ color: '#b8523a' }), -1.4, 0.015, -1.4, home, { cast: false }); hrug.rotation.x = -Math.PI / 2; hrug.scale.set(1.4, 1, 1);
add(tbox(0.5, 0.55, 0.5, 1), MT.woodL, 0.3, 0.275, -3.3, home);
add(new THREE.CylinderGeometry(0.03, 0.05, 0.5, 8), MT.gold, 0.3, 0.8, -3.3, home);
add(new THREE.CylinderGeometry(0.16, 0.24, 0.26, 16, 1, true), glow('#ffe7a8'), 0.3, 1.15, -3.3, home, { cast: false });
// cabinet (armário) with the hidden tin
const cab = new THREE.Group(); cab.position.set(2.6, 0, -3.55); home.add(cab);
add(tbox(1.4, 2.0, 0.6, 1), toon({ color: '#9a6238' }), 0, 1.0, 0, cab);
add(tbox(1.3, 0.04, 0.5, 1), MT.woodL, 0, 1.35, 0.06, cab);
const cabDoor = new THREE.Group(); cabDoor.position.set(0.68, 0, 0.31); cab.add(cabDoor);
add(tbox(0.66, 0.9, 0.04, 1), toon({ color: '#b5784a' }), -0.33, 1.6, 0, cabDoor); add(new THREE.SphereGeometry(0.03, 8, 6), MT.gold, -0.6, 1.6, 0.04, cabDoor);
add(tbox(0.62, 0.9, 0.04, 1), toon({ color: '#b5784a' }), -1.02 + 0.33, 1.6, 0.0, cab).position.set(-0.34, 1.6, 0.31);
const tin = new THREE.Group(); tin.position.set(0.34, 1.37, 0.1); cab.add(tin);
add(new THREE.CylinderGeometry(0.09, 0.09, 0.16, 20), toon({ color: '#d63a3a' }), 0, 0.08, 0, tin);
add(new THREE.CylinderGeometry(0.095, 0.095, 0.03, 20), toon({ color: '#e8c35a' }), 0, 0.17, 0, tin);
add(tbox(0.6, 0.06, 0.5, 1), MT.woodL, 0, 2.03, 0, cab);
// front door + window + frame
const hdoor = add(tbox(1.1, 2.2, 0.08, 1), toon({ color: '#7a4a2a' }), 4.6, 1.1, -3.84, home); add(new THREE.SphereGeometry(0.04, 8, 6), MT.gold, 4.2, 1.05, -3.78, home);
add(new THREE.PlaneGeometry(1.4, 1.0), glow('#203a7a'), -3.8, 1.8, -3.84, home, { cast: false });
add(tbox(1.5, 0.08, 0.08, 1), MT.woodL, -3.8, 1.8, -3.82, home); add(tbox(0.08, 1.1, 0.08, 1), MT.woodL, -3.8, 1.8, -3.82, home);
add(tbox(0.8, 0.6, 0.04, 1), toon({ color: '#e8c35a' }), -1.6, 2.15, -3.83, home); add(new THREE.PlaneGeometry(0.66, 0.46), toon({ color: '#6fa8d6' }), -1.6, 2.15, -3.8, home, { cast: false });
const homeLight = new THREE.PointLight('#ffcf7a', 22, 12, 1.2); homeLight.position.set(HX + 0.3, 2.2, -2.2); scene.add(homeLight);
// ---- casino hall ----
const hall = new THREE.Group(); hall.position.set(IX, 0, 0); world.add(hall);
const floor = add(new THREE.PlaneGeometry(40, 40), MT.carpet, 0, 0.01, 0, hall, { cast: false }); floor.rotation.x = -Math.PI / 2;
add(tbox(40, 7, 0.5, 4), MT.wall, 0, 3.5, -12, hall); add(tbox(40, 7, 0.5, 4), MT.wall, 0, 3.5, 14, hall); add(tbox(0.5, 7, 40, 4), MT.wall, -16, 3.5, 0, hall); add(tbox(0.5, 7, 40, 4), MT.wall, 16, 3.5, 0, hall);
add(tbox(39, 0.15, 0.15, 1), N.pink, 0, 5.2, -11.7, hall, { cast: false }); add(tbox(39, 0.12, 0.12, 1), N.cyan, 0, 2.6, -11.7, hall, { cast: false });
for (const s of [-1, 1]) add(tbox(0.15, 0.15, 39, 1), N.purple, s * 15.7, 5.2, 0, hall, { cast: false });
const hsign = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.5), new THREE.MeshBasicMaterial({ map: P.tex(signTex('JACKPOT', '#4ff0ff')), transparent: true, fog: false, depthWrite: false }));
hsign.position.set(-4, 4.4, -11.7); hsign.userData.ndSkip = true; hall.add(hsign);
// slot machines along the back wall
const slotScreens = [];
for (let i = 0; i < 12; i++) { const x = -14 + i * 2.2; if (x > 4 && x < 11) continue; const g = new THREE.Group(); g.position.set(x, 0, -10.6); hall.add(g);
  add(tbox(1.3, 1.9, 1.0, 1), MT.slot, 0, 0.95, 0, g); add(tbox(1.35, 0.25, 1.05, 1), MT.slotB, 0, 1.98, 0, g);
  slotScreens.push(add(new THREE.PlaneGeometry(0.9, 0.55), N.screen, 0, 1.35, 0.51, g, { cast: false }));
  add(new THREE.SphereGeometry(0.12, 10, 8), i % 2 ? N.pink : N.green, 0, 2.25, 0, g, { cast: false }); }
// chandeliers
for (const [x, z] of [[-6, -3], [6, -3], [-5, 7], [5, 7]]) { const g = new THREE.Group(); g.position.set(x, 5.6, z); hall.add(g);
  add(new THREE.CylinderGeometry(0.02, 0.02, 1.6, 4), MT.gold, 0, 0.9, 0, g, { cast: false });
  for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; add(new THREE.SphereGeometry(0.12, 8, 6), N.bulb, Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6, g, { cast: false }); }
  add(new THREE.TorusGeometry(0.6, 0.04, 6, 24), MT.gold, 0, 0, 0, g, { cast: false }).rotation.x = Math.PI / 2; }
// roulette table builder: returns parts that animate
const TABLE_H = 0.8;
const rouletteTable = (x, z, rot = 0) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; hall.add(g);
  add(tbox(3.7, TABLE_H - 0.06, 1.4, 1), MT.wood, 0, (TABLE_H - 0.06) / 2, 0, g);
  const top = add(new THREE.PlaneGeometry(2.5, 1.2), MT.felt, 0.55, TABLE_H + 0.002, 0, g, { cast: false }); top.rotation.x = -Math.PI / 2;
  add(tbox(3.8, 0.09, 0.12, 1), MT.woodL, 0, TABLE_H - 0.02, 0.68, g); add(tbox(3.8, 0.09, 0.12, 1), MT.woodL, 0, TABLE_H - 0.02, -0.68, g); add(tbox(0.12, 0.09, 1.45, 1), MT.woodL, 1.88, TABLE_H - 0.02, 0, g);
  const wheelFelt = add(new THREE.PlaneGeometry(1.2, 1.2), toon({ color: '#1f7a44' }), -1.25, TABLE_H + 0.001, 0, g, { cast: false }); wheelFelt.rotation.x = -Math.PI / 2;
  const bowl = add(new THREE.CylinderGeometry(0.56, 0.5, 0.16, 48, 1, true), MT.wood, -1.25, TABLE_H + 0.08, 0, g);
  add(new THREE.TorusGeometry(0.56, 0.03, 8, 48), MT.gold, -1.25, TABLE_H + 0.16, 0, g).rotation.x = Math.PI / 2;
  const track = add(new THREE.CylinderGeometry(0.55, 0.55, 0.01, 48), MT.woodL, -1.25, TABLE_H + 0.11, 0, g, { cast: false });
  const disc = new THREE.Group(); disc.position.set(-1.25, TABLE_H + 0.125, 0); g.add(disc);
  add(new THREE.CylinderGeometry(0.45, 0.45, 0.03, 64), [MT.wood, MT.wheelTop, MT.wood], 0, 0, 0, disc, { cast: false }).rotation.y = window.WHEEL_OFF ?? 1.5708;
  add(new THREE.ConeGeometry(0.07, 0.12, 12), MT.gold, 0, 0.07, 0, disc); for (let k = 0; k < 4; k++) { const b = add(tbox(0.2, 0.02, 0.02, 1), MT.gold, 0, 0.12, 0, disc); b.rotation.y = k * Math.PI / 4; }
  const zero = add(new THREE.RingGeometry(0.295, 0.445, 4, 1, Math.PI / 2 - Math.PI / 37, 2 * Math.PI / 37), new THREE.MeshBasicMaterial({ color: '#5dff8a', fog: false, side: THREE.DoubleSide }), 0, 0.0175, 0, disc, { cast: false }); zero.rotation.x = -Math.PI / 2; zero.visible = false;
  const ball = add(new THREE.SphereGeometry(0.022, 12, 10), MT.white, -1.25, TABLE_H + 0.15, 0.5, g, { cast: false });
  // chip stacks for life
  for (let k = 0; k < 5; k++) { const c = add(new THREE.CylinderGeometry(0.045, 0.045, 0.015 * (2 + k % 3), 16), k % 2 ? MT.chipR : MT.chipP, 0.2 + k * 0.35, TABLE_H + 0.02, 0.5 - (k % 2) * 0.95, g); }
  return { g, disc, ball, zero };
};
const T0 = rouletteTable(0, 0);
const tables = [T0, rouletteTable(0, -5), rouletteTable(0, 5), rouletteTable(-6.5, -2.5), rouletteTable(6.5, -2.5)];
// the chip Zé bets (3D)
const betChip = new THREE.Group(); hall.add(betChip);
add(new THREE.CylinderGeometry(0.05, 0.05, 0.016, 20), MT.chipR, 0, 0, 0, betChip); add(new THREE.TorusGeometry(0.04, 0.006, 6, 20), MT.white, 0, 0.009, 0, betChip).rotation.x = Math.PI / 2;
const pile = []; for (let k = 0; k < 24; k++) { const m = add(new THREE.CylinderGeometry(0.05, 0.05, 0.016, 20), k % 3 ? MT.chipR : MT.chipP, 0.93 + (k % 3) * 0.11 - 0.11, TABLE_H + 0.009 + Math.floor(k / 3) * 0.017, -0.4 + (k % 3 === 1 ? 0.08 : 0), hall); m.visible = false; pile.push(m); }
// counting desk for A Casa (back right)
const desk = new THREE.Group(); desk.position.set(9, 0, -8); hall.add(desk);
add(tbox(2.6, 0.9, 1.0, 1), MT.wood, 0, 0.45, 0, desk); add(tbox(2.7, 0.06, 1.1, 1), MT.woodL, 0, 0.92, 0, desk);
const backPanel = add(new THREE.PlaneGeometry(6, 4.2), glow('#7a2bd6'), 0, 2.3, -2.0, desk, { cast: false });
add(tbox(0.12, 4.0, 0.12, 1), N.pink, -2.2, 2.2, -1.9, desk, { cast: false }); add(tbox(0.12, 4.0, 0.12, 1), N.pink, 2.2, 2.2, -1.9, desk, { cast: false });
const stacks = []; for (let i = 0; i < 6; i++) for (let k = 0; k < 10; k++) { const m = add(new THREE.BoxGeometry(0.34, 0.032, 0.17), [MT.bill, MT.bill, MT.bill, MT.bill, MT.bill, MT.bill], -1.15 + (i % 3) * 0.36, 0.97 + k * 0.034, 0.25 - Math.floor(i / 3) * 0.22, desk); m.visible = false; m.rotation.y = (R_() - 0.5) * 0.15; stacks.push(m); }
const hallLights = [new THREE.PointLight('#b44bff', 60, 30, 1.3), new THREE.PointLight('#ff5fae', 30, 20, 1.3), new THREE.PointLight('#9a4bff', 30, 9, 1.2)];
hallLights[0].position.set(IX, 5, 2); hallLights[1].position.set(IX - 8, 4, -6); hallLights[2].position.set(IX + 9, 2.5, -9.5); hallLights.forEach((l) => scene.add(l));

// ---------- cards (texture cache keyed by pose; mesh pool) ----------
const CM = 2.25;
const cardGeo = new THREE.PlaneGeometry(CM * 0.6, CM); cardGeo.translate(0, CM / 2 - CM * 0.025, 0);
const blobTex = P.tex(P.radial('10,6,18', 0.7));
const TEXC = new Map(); let tick = 0; const MAXTEX = 90;
const dummy = new THREE.CanvasTexture(document.createElement('canvas'));
const getTex = (key, draw, lo) => {
  let e = TEXC.get(key);
  if (!e) {
    const cw = lo ? 480 : 1200, ch = lo ? 800 : 2000;
    const c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d');
    g.setTransform(cw / 600, 0, 0, ch / 1000, 0, 0); draw(new T.Pen(g));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    e = { t, last: 0 }; TEXC.set(key, e);
    if (TEXC.size > MAXTEX) { let k0 = null, l0 = Infinity; for (const [k, v] of TEXC) if (v.last < l0 && v.last < tick) { l0 = v.last; k0 = k; } if (k0) { TEXC.get(k0).t.dispose(); TEXC.delete(k0); } }
  }
  e.last = ++tick; return e.t;
};
const rimU = { rimCol: { value: new THREE.Color('#c77dff') }, rimDir: { value: new THREE.Vector2(-0.7, 0.7) }, rimK: { value: 0.85 } };
class Card {
  constructor() {
    this.mat = new THREE.MeshBasicMaterial({ map: dummy, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: true });
    this.mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, rimU);
      sh.fragmentShader = 'uniform vec3 rimCol; uniform vec2 rimDir; uniform float rimK;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
        { vec4 tx = texture2D(map, vMapUv); float lum = dot(tx.rgb, vec3(.3,.59,.11));
          float o1 = texture2D(map, vMapUv + vec2(rimDir.x*.03, rimDir.y*.018)).a;
          float rim = step(.5, tx.a) * (1. - step(.5, o1)) * step(.13, lum);
          diffuseColor.rgb = mix(diffuseColor.rgb, rimCol, rim * rimK); }`);
    };
    this.nd = cardNd(dummy);
    this.mesh = new THREE.Mesh(cardGeo, this.mat); this.mesh.userData.nd = this.nd; this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: dummy, alphaTest: 0.5 });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, fog: true }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.userData.ndSkip = true; this.blob.renderOrder = 1;
    scene.add(this.mesh); scene.add(this.blob); this.mesh.visible = this.blob.visible = false;
  }
  use(t) { this.mat.map = t; this.nd.uniforms.map.value = t; this.mesh.customDepthMaterial.map = t; }
}
const cards = []; const getCard = (i) => cards[i] || (cards[i] = new Card());

// ---------- render targets & post ----------
const rtColor = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
const rtNd = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const rtInk = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsGeo = new THREE.PlaneGeometry(2, 2);
const fs = (mat) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(fsGeo, mat)); return s; };
const inkU = { col: { value: rtColor.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, px: { value: 1.6 }, fogCol: { value: new THREE.Color() },
  sat: { value: 1.08 }, lift: { value: new THREE.Color(0, 0, 0) }, gain: { value: new THREE.Color(1, 1, 1) }, vig: { value: 0.22 }, flash: { value: 0 } };
const inkScene = fs(new THREE.ShaderMaterial({ uniforms: inkU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D col, nd; uniform vec2 res; uniform float px, sat, vig, flash; uniform vec3 fogCol, lift, gain; varying vec2 vUv;
  float edgeAt(vec2 uv, float r){
    vec4 c = texture2D(nd, uv); if (dot(c.rgb,c.rgb) < .01) return 0.; float d = c.a; vec3 n = c.rgb*2.-1.;
    float e = 0.; float rr = r * clamp(7./d, .62, 1.25);
    for (int i=0;i<16;i++){ float a = float(i)*.785398 + (i>7 ? .39 : 0.); float k = i>7 ? .5 : 1.;
      vec2 o = vec2(cos(a), sin(a))*rr*k/res; vec4 s = texture2D(nd, uv+o);
      float ds = s.a; bool card = dot(s.rgb,s.rgb) < .01;
      if (card && ds > 0.) continue;            // character cards: never outlined by the world ink
      if (card) ds = 1e4;                        // sky
      vec3 ns = s.rgb*2.-1.;
      e = max(e, smoothstep(.006, .02, (ds - d)/d));                           // depth jump, near side only
      if (!card && abs(ds-d)/d < .06) e = max(e, smoothstep(.88, .72, dot(n, ns)) * .9); // crease
    }
    return e * (1. - smoothstep(140., 520., d)*.8);
  }
  void main(){
    vec3 c = texture2D(col, vUv).rgb;
    float e = edgeAt(vUv, px);
    c = mix(c, vec3(.012,.01,.014), e);
    if (flash < -0.5) c = vec3(e);
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat);
    c = c*gain + lift;
    vec2 q = vUv-.5; c *= 1. - vig*dot(q*vec2(1.,.75), q*vec2(1.,.75))*2.2;
    c = mix(c, vec3(1.), flash);
    gl_FragColor = vec4(c,1.); }` }));
const dofU = { src: { value: rtInk.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, focus: { value: 5 }, cinf: { value: 0 }, near: { value: 1 } };
const dofScene = fs(new THREE.ShaderMaterial({ uniforms: dofU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D src, nd; uniform vec2 res; uniform float focus, cinf, near; varying vec2 vUv;
  float coc(vec2 uv){ float d = texture2D(nd, uv).a; if (d <= 0.) d = 2000.; float k = 1. - focus/d; return k > 0. ? cinf*k : min(-k*cinf*near, cinf*1.4); }
  void main(){
    float c0 = coc(vUv);
    if (cinf < .5 || c0 < .6) { gl_FragColor = linearToOutputTexel(vec4(texture2D(src, vUv).rgb, 1.)); return; }
    vec3 acc = vec3(0.); float wsum = 0.;
    for (int i=0;i<48;i++){ float fi = float(i); float r = sqrt((fi+.5)/48.); float a = fi*2.39996;
      vec2 o = vec2(cos(a), sin(a))*r*c0/res; float cs = coc(vUv+o);
      float w = smoothstep(r*c0-1.5, r*c0+.5, cs + .5);
      acc += texture2D(src, vUv+o).rgb*w; wsum += w; }
    gl_FragColor = linearToOutputTexel(vec4(acc/max(wsum,1e-3), 1.)); }` }));
// final copy with sRGB handled by the renderer output (we render to screen with linear->sRGB in the shader chunk)
dofScene.children[0].material.toneMapped = false;
// ---------- per-frame state ----------
const tmpV = new THREE.Vector3();
function applyLight(L, f) {
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun); sun.intensity = L.sunI;
  scene.fog.color.set(L.fog); scene.fog.near = L.fogNear; scene.fog.far = L.fogFar;
  skyU.top.value.set(L.skyTop); skyU.hor.value.set(L.skyHor); skyU.sunCol.value.set(L.sunDisc || '#000'); skyU.sunSize.value = L.sunSize || 0;
  inkU.sat.value = L.sat; inkU.gain.value.set(L.gain || '#ffffff'); inkU.lift.value.set(L.lift || '#000000');
  rimU.rimCol.value.set(L.rim || '#c77dff'); rimU.rimK.value = L.rimK ?? 0.8;
}
function placeSun(L, focus) {
  // sun direction from azimuth/elevation in world space
  const az = rx(L.az), el = rx(L.el); tmpV.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
  skyU.sunDir.value.copy(tmpV);
  sun.position.copy(focus).addScaledVector(tmpV, 80); sun.target.position.copy(focus);
  const ext = L.shadowExt || 30, sc = sun.shadow.camera; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 1; sc.far = 200; sc.updateProjectionMatrix();
}
// ---------- per-frame world state ----------
function worldState(S, f) {
  // marquee chase bulbs + slot screens flicker
  bulbs.forEach((b, i) => { b.material = ((i + Math.floor(f / 3)) % 3) ? N.bulb : N.bulbOff; });
  slotScreens.forEach((s, i) => { s.material = ((i * 7 + Math.floor(f / 5)) % 9) ? N.screen : N.pink; });
  const W = S;
  for (const [i, t] of tables.entries()) {
    const sp = i === 0 ? (W.wheel ?? f * 0.05) : f * 0.04 + i;
    t.disc.rotation.y = sp;
    let ba = i === 0 ? (W.ball ?? -f * 0.11) : -f * 0.09 + i * 2, br = i === 0 ? (W.ballR ?? 0.5) : 0.5;
    if (i === 0 && W.ballLock) { ba = Math.atan2(-Math.cos(sp), -Math.sin(sp)); br = 0.4; }
    t.ball.position.set(-1.25 + Math.cos(ba) * br, TABLE_H + (br < 0.47 ? 0.15 : 0.13), Math.sin(ba) * br);
    t.zero.visible = i === 0 && !!W.zeroGlow;
  }
  betChip.visible = !!W.chip; if (W.chip) betChip.position.set(...W.chip);
  cabDoor.rotation.y = -(W.cab || 0) * 1.7; tin.visible = W.tin !== false; hdoor.rotation.y = 0;
  pile.forEach((m, i) => { m.visible = i < (W.pile || 0); });
  const nStack = Math.round((W.stack || 0) * stacks.length); stacks.forEach((m, i) => { m.visible = i < nStack; });
  
}
function drawActors(list, cam) {
  cards.forEach((c) => { c.mesh.visible = c.blob.visible = false; });
  list.forEach((a, i) => {
    const c = getCard(i);
    c.use(getTex(a.key + (a.lo ? '|lo' : ''), a.draw, a.lo));
    c.mesh.visible = true; c.mesh.position.set(a.x, a.y, a.z);
    const s = a.s || 1; c.mesh.scale.set(s * (a.flip ? -1 : 1) * (a.sx || 1), s * (a.sy || 1), s);
    c.mesh.rotation.set(0, Math.atan2(cam.position.x - a.x, cam.position.z - a.z) + (a.yaw || 0), a.roll || 0);
    c.mat.color.set(a.tint || '#ffffff'); c.mat.opacity = a.alpha ?? 1;
    c.mesh.castShadow = a.shadow !== false;
    c.mesh.renderOrder = a.order || 2;
    if (a.blob !== false) { const gy = a.ground ?? 0; c.blob.visible = true; c.blob.position.set(a.x, gy + 0.015, a.z); const h = Math.max(0, a.y - gy); const k = 1 / (1 + h * 1.5); c.blob.scale.set(0.95 * s * k, 0.6 * s * k, 1); }
  });
}

const swapForNd = (on) => {
  scene.traverse((o) => {
    if (!o.isMesh) return;
    if (on) {
      o.userData.mat0 = o.material;
      if (o.userData.ndSkip) { o.userData.vis0 = o.visible; o.visible = false; return; }
      if (o === sky || o.userData.sky) { o.userData.vis0 = o.visible; o.visible = false; return; }
      o.material = o.userData.nd || ndMat;
    } else {
      o.material = o.userData.mat0; if (o.userData.vis0 !== undefined) { o.visible = o.userData.vis0; delete o.userData.vis0; }
    }
  });
};
window.renderFrame = (f) => {
  const S = shotAt(f), L = lightFor(S, f), C = camAt(f);
  applyLight(L, f);
  camera.position.set(...C.pos); camera.up.set(0, 1, 0); camera.lookAt(...C.look); camera.rotateZ(rx(C.roll || 0));
  camera.fov = C.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const W_ = worldAt(f); worldState(W_, f);
  placeSun(L, new THREE.Vector3(...(C.shadowAt || C.look)));
  drawActors([...actorsAt(f, T), ...fxAt(f, T)], camera);
  sky.position.copy(camera.position);
  renderer.setRenderTarget(rtColor); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
  const fog = scene.fog; scene.fog = null; const sm = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.shadowMap.autoUpdate = false;
  swapForNd(true); renderer.setRenderTarget(rtNd); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera); swapForNd(false);
  scene.fog = fog; renderer.shadowMap.enabled = sm; renderer.shadowMap.autoUpdate = true;
  if (window.DEBUG_ND) { const dm = new THREE.MeshBasicMaterial({ map: rtNd.texture }); const ds = fs(dm); renderer.setRenderTarget(null); renderer.render(ds, fsCam); return true; }
  const D = dofAt(f);
  inkU.px.value = 2.5; inkU.flash.value = window.DEBUG_E ? -1 : (C.flash || 0); inkU.vig.value = L.vig ?? 0.22;
  renderer.setRenderTarget(rtInk); renderer.render(inkScene, fsCam);
  dofU.focus.value = D.focus; dofU.cinf.value = D.cinf; dofU.near.value = D.near ?? 1;
  renderer.setRenderTarget(null); renderer.render(dofScene, fsCam);
  return true;
};
window.TOTAL = TOTAL;
window.ready = true;
