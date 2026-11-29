
// ---------------- Bento Contaê cast (our own designs) ----------------
FACE.cry = { eye: ["squeeze", "squeeze"], brow: [-5, 4], mouth: "O" };
FACE.sad = { eye: ["dot", "dot"], brow: [-5, 4], mouth: "frown" };
FACE.sly = { eye: ["lid", "lid"], brow: [4, -4], mouth: "smirk" };
FACE.wink = { eye: ["dot", "happy"], brow: [-1, -3], mouth: "smirk" };
FACE.excited = { eye: ["happy", "happy"], brow: [-5, -5], mouth: "laugh" };
FACE.worried = { eye: ["small", "small"], brow: [-5, 3], mouth: "wave" };
FACE.serious = { eye: ["dot", "dot"], brow: [3, -1], mouth: "dash" };
FACE.happy = { eye: ["happy", "happy"], brow: [-2, -2], mouth: "smileWide" };
// talking variants: open mouth frames
for (const k of Object.keys(FACE)) FACE[k + "_o"] = { ...FACE[k], mouth: ["laugh", "grin", "O"].includes(FACE[k].mouth) ? FACE[k].mouth : (k === "serious" || k === "stern" || k === "sad" ? "o" : "grin") };

const GOLD = "#f2c14e";
const glasses = (c) => {
  const { p, cx, hc, u, facing } = c, fx = cx + 7 * u * facing;
  for (const s of [-1, 1]) p.ell(fx + s * 13 * u, hc, 11 * u, 10 * u, null, 2.6 * u);
  p.stroke([[fx - 2.5 * u, hc - 1 * u], [fx + 2.5 * u, hc - 1 * u]], 2.4 * u);
};
const tears = (c) => {
  const { p, cx, hc, u, facing, opts } = c, fx = cx + 7 * u * facing, t = opts.tear || 0;
  for (const s of [-1, 1]) {
    const x = fx + s * 15 * u, y0 = hc + 6 * u;
    p.stroke([[x, y0], [x + s * 2 * u, y0 + 14 * u], [x + s * 1 * u, y0 + 26 * u + 6 * u * Math.sin(t * 6.28)]], 6 * u, "#9fd4ff");
    p.ell(x + s * 1 * u, y0 + 30 * u + ((t * 40) % 20) * u, 4 * u, 6 * u, "#9fd4ff", 1.5 * u);
  }
};
const topHat = (c) => {
  const { p, cx, hc, H, u, W, HH, ow, opts } = c, yb = hc - H.b * 0.62 - (opts.hatLift || 0) * 30 * u, ht = 0.78 * HH, wb = 0.36 * W, wt = 0.37 * W, col = "#1e1a26";
  const a = (opts.hatTilt || 0) * Math.PI / 180, R = (pts) => pts.map(([x, y]) => [cx + (x - cx) * Math.cos(a) - (y - yb) * Math.sin(a), yb + (x - cx) * Math.sin(a) + (y - yb) * Math.cos(a)]);
  const body = R([[cx - wb, yb], [cx + wb, yb], [cx + wt, yb - ht], [cx - wt, yb - ht]]);
  p.poly(body, col, ow * 0.85);
  p.poly(R([[cx - wb - 1, yb - 0.08 * HH], [cx + wb + 1, yb - 0.08 * HH], [cx + wb + 1, yb - 0.2 * HH], [cx - wb - 1, yb - 0.2 * HH]]), "#b8323a", 0);
  p.poly(R([[cx - 0.55 * W, yb + 4 * u], [cx + 0.55 * W, yb + 4 * u], [cx + 0.5 * W, yb - 7 * u], [cx - 0.5 * W, yb - 7 * u]]), "#15121b", ow * 0.85);
  p.stroke(R([[cx - wt + 8 * u, yb - ht + 12 * u], [cx - wt + 10 * u, yb - 0.3 * HH]]), 3 * u, "#ffffff44");
};
const bun = (c) => { const { p, cx, hc, H, u, ow } = c; p.ell(cx, hc - H.b * 1.02, 30 * u, 24 * u, "#c9c4bd", ow * 0.8); p.arc(cx, hc - H.b * 1.02, 16 * u, 10 * u, 200, 340, 2 * u, "#9a958e"); };
const bowtie = (c, col) => {
  const { p, tcx, chin, u } = c, y = chin + 10 * u;
  p.poly([[tcx, y], [tcx - 18 * u, y - 10 * u], [tcx - 18 * u, y + 10 * u]], col, 2.4 * u);
  p.poly([[tcx, y], [tcx + 18 * u, y - 10 * u], [tcx + 18 * u, y + 10 * u]], col, 2.4 * u);
  p.dot(tcx, y, 5 * u, col); p.ell(tcx, y, 5 * u, 5 * u, null, 2 * u);
};
const vest = (c) => { const { p, tcx, chin, torsoBot, u } = c; for (let i = 0; i < 3; i++) p.dot(tcx, chin + 40 * u + i * 26 * u, 4.5 * u, GOLD); p.stroke([[tcx - 30 * u, chin + 6 * u], [tcx, chin + 50 * u], [tcx + 30 * u, chin + 6 * u]], 3 * u, "#2a1840"); };
const hoodie = (c) => { const { p, tcx, chin, u } = c; p.stroke([[tcx - 10 * u, chin + 14 * u], [tcx - 12 * u, chin + 60 * u]], 2.4 * u, "#ffffff"); p.stroke([[tcx + 10 * u, chin + 14 * u], [tcx + 12 * u, chin + 60 * u]], 2.4 * u, "#ffffff"); };
const apron = (c) => { const { p, tcx, chin, torsoBot, u } = c; p.poly([[tcx - 34 * u, chin + 70 * u], [tcx + 34 * u, chin + 70 * u], [tcx + 40 * u, torsoBot + 40 * u], [tcx - 40 * u, torsoBot + 40 * u]], "#ffffff", 2.6 * u); p.poly([[tcx - 14 * u, chin + 100 * u], [tcx + 14 * u, chin + 100 * u], [tcx + 14 * u, chin + 122 * u], [tcx - 14 * u, chin + 122 * u]], "#f6e7c8", 2 * u); };

// held props, drawn at a hand
export const drawProp = (p, kind, x, y, u, k = 0) => {
  if (kind === "chip" || kind === "chipP") {
    const col = kind === "chip" ? "#d63a3a" : "#7b3fd0";
    p.ell(x, y + 4 * u, 17 * u, 8 * u, mul(col, [0.6, 0.6, 0.6]), 2.4 * u); p.ell(x, y, 17 * u, 8 * u, col, 2.4 * u);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; p.ell(x + Math.cos(a) * 13 * u, y + Math.sin(a) * 6 * u, 2.6 * u, 1.6 * u, "#ffffff", 0); }
    p.ell(x, y, 8 * u, 3.6 * u, "#ffffff", 0);
  } else if (kind === "notes") {
    for (let i = 0; i < 4; i++) { const a = (-25 + i * 15) * Math.PI / 180; const pts = [[0, 0], [52, -8], [56, -34], [4, -26]].map(([dx, dy]) => [x + (dx * Math.cos(a) - dy * Math.sin(a)) * u - 26 * u, y + (dx * Math.sin(a) + dy * Math.cos(a)) * u + 10 * u]); p.poly(pts, i % 2 ? "#5fbf6e" : "#4fae5e", 2.2 * u); }
    p.ell(x, y - 4 * u, 8 * u, 6 * u, "#2f7d3c", 0);
  } else if (kind === "wallet") {
    p.poly([[x - 26 * u, y - 14 * u], [x + 26 * u, y - 18 * u], [x + 28 * u, y + 12 * u], [x - 24 * u, y + 16 * u]], "#7a4a2a", 2.4 * u);
    p.poly([[x - 24 * u, y - 14 * u], [x + 24 * u, y - 18 * u], [x + 18 * u, y - 34 * u], [x - 20 * u, y - 30 * u]], "#9a623a", 2.4 * u);
  } else if (kind === "tin") {
    p.poly([[x - 20 * u, y - 30 * u], [x + 20 * u, y - 30 * u], [x + 20 * u, y + 14 * u], [x - 20 * u, y + 14 * u]], "#d63a3a", 2.4 * u);
    p.ell(x, y - 30 * u, 20 * u, 6 * u, "#e8c35a", 2.4 * u); p.stroke([[x - 20 * u, y - 8 * u], [x + 20 * u, y - 8 * u]], 3 * u, "#e8c35a");
  } else if (kind === "drink") {
    p.poly([[x - 12 * u, y - 40 * u], [x + 12 * u, y - 40 * u], [x + 9 * u, y + 4 * u], [x - 9 * u, y + 4 * u]], "#bfe8ff", 2.2 * u);
    p.poly([[x - 11 * u, y - 26 * u], [x + 11 * u, y - 26 * u], [x + 9 * u, y + 2 * u], [x - 9 * u, y + 2 * u]], "#f29a3a", 0);
    p.stroke([[x + 4 * u, y - 52 * u], [x, y - 20 * u]], 3 * u, "#e2453c");
  } else if (kind === "phone") {
    p.poly([[x - 12 * u, y - 24 * u], [x + 12 * u, y - 24 * u], [x + 12 * u, y + 20 * u], [x - 12 * u, y + 20 * u]], "#222", 2.4 * u);
    p.poly([[x - 9 * u, y - 20 * u], [x + 9 * u, y - 20 * u], [x + 9 * u, y + 15 * u], [x - 9 * u, y + 15 * u]], "#7fd3ff", 0);
  }
  p.dot(x, y, 5.5 * u); // hand on top
};

const handProps = (c) => {
  const { p, arms, u, opts } = c;
  if (opts.propR) { const [x, y] = arms[1].pts[2]; drawProp(p, opts.propR, x, y, u); }
  if (opts.propL) { const [x, y] = arms[0].pts[2]; drawProp(p, opts.propL, x, y, u); }
};
const shades = (c) => { const { p, cx, hc, u, facing } = c, fx = cx + 7 * u * facing; p.poly([[fx - 30 * u, hc - 9 * u], [fx - 2 * u, hc - 9 * u], [fx - 5 * u, hc + 8 * u], [fx - 26 * u, hc + 8 * u]], "#111", 2 * u); p.poly([[fx + 2 * u, hc - 9 * u], [fx + 30 * u, hc - 9 * u], [fx + 26 * u, hc + 8 * u], [fx + 5 * u, hc + 8 * u]], "#111", 2 * u); p.stroke([[fx - 2 * u, hc - 7 * u], [fx + 2 * u, hc - 7 * u]], 3 * u); p.stroke([[fx - 24 * u, hc - 5 * u], [fx - 16 * u, hc - 5 * u]], 2.5 * u, "#ffffff88"); };
const withFx = (fn) => (p, c) => { fn({ p, ...c }); if (c.opts.shades) shades({ p, ...c }); if (c.opts.tears) tears({ p, ...c }); if (c.opts.shimmer) shimmer({ p, ...c }); if (c.opts.sweat) sweat({ p, ...c }); };
const shimmer = (c) => { const { p, cx, hc, u, facing, opts } = c, fx = cx + 7 * u * facing, t = opts.shimmer;
  for (const s of [-1, 1]) { const x = fx + s * 13 * u, y = hc - 2 * u, r = (8 + 4 * Math.sin(t * 9)) * u; p.poly([[x, y - r * 1.8], [x + r * 0.35, y - r * 0.35], [x + r * 1.8, y], [x + r * 0.35, y + r * 0.35], [x, y + r * 1.8], [x - r * 0.35, y + r * 0.35], [x - r * 1.8, y], [x - r * 0.35, y - r * 0.35]], "#fff3a0", 1.5 * u); } };
const sweat = (c) => { const { p, cx, hc, H, u } = c; p.ell(cx + H.a * 0.95, hc - H.b * 0.5, 5 * u, 8 * u, "#9fd4ff", 2 * u); };

const CROWD = ["#4f7fb8", "#d9a441", "#5d8a3a", "#c25a7a", "#8a5d3b", "#3f6a6f", "#b84a3a", "#6a5aa8"];
const HAIR = ["#3b2a20", "#1e1714", "#5a3b2a", "#2b211c", "#8a6a4a", "#111111"];
const SKINS4 = [SKIN, "#f5c9a0", "#ecd0b6", "#c99067", "#a8714a"];
Object.assign(OUTFITS, {
  bento: { plain: 1, tunic: "#2a9d8f", skin: SKIN, hair: "#2b211c", headExtra: withFx(glasses), bodyExtra: (p, c) => bowtie({ p, ...c }, "#f2c14e"), handExtra: (p, c) => handProps({ p, ...c }) },
  ze: { plain: 1, tunic: "#f08a2c", skin: "#f5c9a0", cap: "#d63a3a", headExtra: withFx(() => {}), bodyExtra: (p, c) => hoodie({ p, ...c }), handExtra: (p, c) => handProps({ p, ...c }) },
  cida: { plain: 1, tunic: "#f2c14e", dress: "#f2c14e", skin: "#ecd0b6", hair: "#c9c4bd", headExtra: withFx((c) => { bun(c); glasses(c); }), bodyExtra: (p, c) => apron({ p, ...c }), handExtra: (p, c) => handProps({ p, ...c }) },
  casa: { plain: 1, tunic: "#4b2a7a", skin: "#f3d6bb", stout: true, moustache: "#2a1a2a", headExtra: withFx(topHat), bodyExtra: (p, c) => { vest({ p, ...c }); bowtie({ p, ...c }, "#b8323a"); }, handExtra: (p, c) => handProps({ p, ...c }) },
});
for (let i = 0; i < 16; i++) OUTFITS["c" + i] = { plain: 1, tunic: CROWD[i % 8], skin: SKINS4[(i * 3) % 5], hair: HAIR[(i * 5) % 6], dress: i % 4 === 1 ? CROWD[(i + 3) % 8] : undefined, stout: i % 5 === 2,
  headExtra: withFx(() => {}), handExtra: (p, c) => handProps({ p, ...c }) };
export const bean = (p, key, opts) => romanFront(p, key, opts);
