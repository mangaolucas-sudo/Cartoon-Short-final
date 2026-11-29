#!/usr/bin/env python3
"""HUD + karaoke captions + split screen on top of rendered frames.
usage: python3 overlay.py frames final work/words.json [from-to]"""
import json, sys, os, re, math
from multiprocessing import Pool
from PIL import Image, ImageDraw, ImageFont

SRC, DST, WORDS = sys.argv[1], sys.argv[2], sys.argv[3]
RANGE = sys.argv[4] if len(sys.argv) > 4 else None
W, H, FPS, SPLIT = 1080, 1920, 30, 10000
FB = "/usr/share/fonts/opentype/inter/InterDisplay-Black.otf"
EMO = "/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf"
_fc = {}
def font(sz):
    if sz not in _fc: _fc[sz] = ImageFont.truetype(FB, sz)
    return _fc[sz]
_ec = {}
def emoji(ch, sz):
    k = (ch, sz)
    if k not in _ec:
        f = ImageFont.truetype(EMO, 109); im = Image.new("RGBA", (160, 160)); ImageDraw.Draw(im).text((10, 10), ch, font=f, embedded_color=True)
        bb = im.getbbox(); im = im.crop(bb) if bb else im
        _ec[k] = im.resize((int(sz * im.width / im.height), sz), Image.LANCZOS)
    return _ec[k]

YEL, GRN, RED, WHT, PUR = (255, 216, 77), (93, 255, 138), (255, 77, 90), (255, 255, 255), (214, 140, 255)
ease_back = lambda t: 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2 if t < 1 else 1.0

# ---------------- karaoke ----------------
WD = [(w["w"], round(w["s"] * FPS), round(w["e"] * FPS)) for w in json.load(open(WORDS))]
KEY = {"cem": YEL, "trinta": YEL, "sete": YEL, "rindo": GRN, "azar": RED, "matemática": GRN, "reais": YEL, "dez": YEL, "vermelho": RED,
       "detalhe": YEL, "zero": GRN, "verde": GRN, "perde": RED, "ganhou": GRN, "perdeu": RED, "dobro": YEL, "feliz": GRN, "voltou": RED,
       "casa": PUR, "ganha": PUR, "mil": YEL, "dois": YEL, "seiscentos": YEL, "perca": RED, "jogando": RED, "um": YEL, "comenta": GRN,
       "amanhã": YEL, "pessoas": WHT}
norm = lambda w: re.sub(r"[^\wáéíóúâêôãõç]", "", w.lower())
groups, cur = [], []
for i, w in enumerate(WD):
    cur.append(i)
    brk = re.search(r"[.,!?…]$", w[0]) or len(cur) == 3 or (len(cur) == 2 and i + 1 < len(WD) and re.search(r"[.,!?…]$", WD[i + 1][0]) and len(WD[i + 1][0]) > 6)
    if brk: groups.append(cur); cur = []
if cur: groups.append(cur)
GSPAN = []
for gi, g in enumerate(groups):
    a = WD[g[0]][1]; nxt = WD[groups[gi + 1][0]][1] if gi + 1 < len(groups) else WD[g[-1]][2] + 20
    b = min(nxt, WD[g[-1]][2] + 14)
    GSPAN.append((a, b, g))

def stroke_text(d, xy, txt, fnt, fill, sw):
    d.text(xy, txt, font=fnt, fill=fill, stroke_width=sw, stroke_fill=(16, 8, 24))

def draw_karaoke(img, f):
    if f >= SPLIT: return
    for a, b, g in GSPAN:
        if a <= f < b: break
    else: return
    k = ease_back(min(1, (f - a) / 5)); sc = 0.55 + 0.45 * k
    sz = 92; fnt = font(sz); words = [re.sub(r"[.,…;:]+$", "", WD[i][0]).upper() for i in g]
    sp = int(sz * 0.28); ws = [fnt.getbbox(w)[2] for w in words]; tot = sum(ws) + sp * (len(ws) - 1)
    if tot > 960: sz = int(sz * 960 / tot); fnt = font(sz); ws = [fnt.getbbox(w)[2] for w in words]; sp = int(sz * 0.28); tot = sum(ws) + sp * (len(ws) - 1)
    lay = Image.new("RGBA", (tot + 60, sz + 70)); d = ImageDraw.Draw(lay); x = 30
    for i, w, wd in zip(g, words, ws):
        s, e = WD[i][1], WD[i][2]
        col = KEY.get(norm(WD[i][0]), WHT)
        active = s <= f < max(e, s + 4)
        y = 25 - (6 if active else 0)
        if active and col == WHT: col = YEL
        stroke_text(d, (x, y), w, fnt, col if (f >= s or col == WHT) else col, 10)
        x += wd + sp
    if sc != 1: lay = lay.resize((max(1, int(lay.width * sc)), max(1, int(lay.height * sc))), Image.LANCZOS)
    img.alpha_composite(lay, (W // 2 - lay.width // 2, 1250 - lay.height // 2))

# ---------------- HUD ----------------
def money(v): return "R$ " + f"{int(round(v)):,}".replace(",", ".")
def lerpc(f, a, b, v0, v1): t = min(1, max(0, (f - a) / max(1, b - a))); t = t * t * (3 - 2 * t); return v0 + (v1 - v0) * t
def hud_items(f):
    """list of (emoji or None, text, color, appear_frame)"""
    if f < 70: return [("👥", "100 ENTRARAM", WHT, 0)]
    if f < 145:
        n = round(lerpc(f, 85, 125, 100, 37)); return [("😄", f"{n} SAÍRAM RINDO", GRN if f > 124 else WHT, 70)]
    if f < 221: return [(None, "NÃO FOI AZAR", RED, 152)] if f < 178 else [("🧮", "É MATEMÁTICA", GRN, 178)]
    if f < 275: return [("💵", "R$ 100 × 100", YEL, 225)]
    if f < 336: return [("🔴", "R$ 10 NO VERMELHO", RED, 280)]
    if f < 425: return [(None, "18 🔴   18 ⚫", WHT, 340)] + ([("🟢", "+ 1 ZERO", GRN, 397)] if f >= 397 else [])
    if f < 533: return [(None, "18 EM 37", WHT, 430)] + ([(None, "= 48,6%", RED, 455)] if f >= 455 else [])
    if f < 597: return [("🎰", "ZÉ: " + money(110 if f >= 575 else 100), GRN if f >= 575 else WHT, 533 if f < 575 else 575)]
    if f < 675:
        v = 120 if f < 615 else 110 if f < 635 else 120 if f < 651 else 110
        a = 597 if f < 615 else 615 if f < 635 else 635 if f < 651 else 651
        return [("🎰", "ZÉ: " + money(v), GRN if v == 120 else RED, a)]
    if f < 767: n = round(lerpc(f, 690, 760, 0, 63)); return [("💀", f"{n} QUEBRARAM", RED, 680)]
    if f < 835: return [("✅", "ZÉ: R$ 200", GRN, 772)]
    if f < 877: return [(None, "SÓ QUE…", RED, 835)]
    if f < 933: return [("😭", "ZÉ: R$ 0", RED, 890)]
    if f < 1041: return [("🏦", "CASA: " + money(round(lerpc(f, 945, 1009, 0, 2640) / 10) * 10), PUR if f < 1009 else YEL, 936)]
    if f < 1104: return []
    if f < 1154: return [(None, "CONTINUE JOGANDO", RED, 1126)] if f >= 1126 else []
    if f < 1304: return [(None, "1 OU 2?", YEL, 1250)] if f >= 1250 else []
    return [("👥", "AMANHÃ: +100", YEL, 1310)]

def pill(img, y, em, txt, col, age):
    sz = 76; fnt = font(sz)
    parts = re.split(r"(🔴|⚫|🟢)", txt)
    widths = [(emoji(p, 62).width if p in ("🔴", "⚫", "🟢") else fnt.getbbox(p)[2]) for p in parts if p]
    ew = emoji(em, 72).width + 18 if em else 0
    tw = sum(widths) + ew; pw, ph = tw + 80, 120
    lay = Image.new("RGBA", (pw + 20, ph + 20)); d = ImageDraw.Draw(lay)
    d.rounded_rectangle((10, 10, pw + 10, ph + 10), radius=60, fill=(20, 10, 30, 215), outline=col, width=6)
    x = 50
    if em: e = emoji(em, 72); lay.alpha_composite(e, (x, 10 + (ph - e.height) // 2)); x += e.width + 18
    for p in parts:
        if not p: continue
        if p in ("🔴", "⚫", "🟢"): e = emoji(p, 62); lay.alpha_composite(e, (x, 10 + (ph - e.height) // 2)); x += e.width
        else: d.text((x, 10 + ph // 2), p, font=fnt, fill=col, anchor="lm"); x += fnt.getbbox(p)[2]
    k = ease_back(min(1, age / 6)); sc = 0.4 + 0.6 * k
    if sc != 1: lay = lay.resize((max(1, int(lay.width * sc)), max(1, int(lay.height * sc))), Image.LANCZOS)
    img.alpha_composite(lay, (W // 2 - lay.width // 2, y - lay.height // 2))

def draw_hud(img, f):
    for i, (em, txt, col, a) in enumerate(hud_items(f)):
        pill(img, 300 + i * 150, em, txt, col, f - a)

# ---------------- split screen ----------------
def split_frame(f):
    a = Image.open(f"{SRC}/f{f:04d}.jpg").convert("RGBA"); b = Image.open(f"{SRC}/f{f + SPLIT:05d}.jpg" if f + SPLIT > 9999 else f"{SRC}/f{f + SPLIT:04d}.jpg").convert("RGBA")
    out = Image.new("RGBA", (W, H)); out.paste(a.crop((270, 0, 810, H)), (0, 0)); out.paste(b.crop((270, 0, 810, H)), (540, 0))
    d = ImageDraw.Draw(out); d.rectangle((536, 0, 543, H), fill=(255, 255, 255, 255))
    for x, lab, at in ((270, "1", 1175), (810, "2", 1214)):
        if f < at: continue
        k = ease_back(min(1, (f - at) / 6)); r = int(78 * (0.3 + 0.7 * k))
        d.ellipse((x - r, 520 - r, x + r, 520 + r), fill=(255, 216, 77, 255), outline=(16, 8, 24, 255), width=8)
        fnt = font(int(110 * (0.3 + 0.7 * k))); d.text((x, 520), lab, font=fnt, fill=(16, 8, 24), anchor="mm")
    return out

def one(f):
    out = f"{DST}/f{f:04d}.jpg"
    if os.path.exists(out) and os.environ.get("RESUME"): return
    img = split_frame(f) if 1154 <= f <= 1303 else Image.open(f"{SRC}/f{f:04d}.jpg").convert("RGBA")
    draw_hud(img, f); draw_karaoke(img, f)
    img.convert("RGB").save(out, quality=94)

if __name__ == "__main__":
    os.makedirs(DST, exist_ok=True)
    a, b = map(int, RANGE.split("-")) if RANGE and "-" in RANGE else (0, len(os.listdir(SRC)))
    fr = [int(x) for x in RANGE.split(",")] if RANGE and "," in RANGE else list(range(a, b + 1))
    with Pool(int(os.environ.get("JOBS", 2))) as p: p.map(one, fr)
    print("overlay done", len(fr))
