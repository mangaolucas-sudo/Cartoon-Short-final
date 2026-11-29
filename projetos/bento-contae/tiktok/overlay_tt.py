#!/usr/bin/env python3
"""TikTok cut: HUD + karaoke + 2D explainer scenes (phone ad, freeze, pie, 100-grid, call) + split screen.
usage: python3 overlay_tt.py frames final [from-to]"""
import json, sys, os, re, math
from multiprocessing import Pool
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps

SRC, DST = sys.argv[1], sys.argv[2]
RANGE = sys.argv[3] if len(sys.argv) > 3 else None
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
        _ec[k] = im.resize((max(1, int(sz * im.width / im.height)), sz), Image.LANCZOS)
    return _ec[k]
_sp = {}
def sprite(name, h):
    k = (name, h)
    if k not in _sp:
        im = Image.open(f"sprites/{name}.png").convert("RGBA"); _sp[k] = im.resize((int(h * im.width / im.height), h), Image.LANCZOS)
    return _sp[k]
_pl = {}
def plate(f, blur=0, dark=1.0, gray=False):
    k = (f, blur, dark, gray)
    if k not in _pl:
        im = Image.open(f"{SRC}/f{f:04d}.jpg").convert("RGB")
        if gray: im = ImageOps.grayscale(im).convert("RGB"); im = Image.blend(im, Image.new("RGB", im.size, (60, 40, 80)), 0.15)
        if blur: im = im.filter(ImageFilter.GaussianBlur(blur))
        if dark != 1: im = ImageEnhance.Brightness(im).enhance(dark)
        _pl[k] = im.convert("RGBA")
    return _pl[k].copy()

YEL, GRN, RED, WHT, PUR, INK = (255, 216, 77), (93, 255, 138), (255, 77, 90), (255, 255, 255), (214, 140, 255), (16, 8, 24)
ease_back = lambda t: 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2 if t < 1 else 1.0
smooth = lambda t: (lambda x: x * x * (3 - 2 * x))(min(1, max(0, t)))
rnd = lambda i, k: (lambda x: x - math.floor(x))(math.sin(i * 127.1 + k * 311.7) * 43758.5453)

WD = [tuple(w) for w in json.load(open("work/words_spk.json"))]
def talking(f, who): return any(k == who and a <= f < b and (f - a) % 6 < 3 for _, a, b, k in WD)

# ---------------- karaoke ----------------
KEY = {"dobrar": YEL, "cem": YEL, "spoiler": RED, "vinte": YEL, "cinco": YEL, "acabado": RED, "fácil": GRN, "latinha": YEL, "ruim": RED, "rei": YEL,
       "graça": GRN, "ficha": YEL, "ganhei": GRN, "gênio": YEL, "novo": GRN, "pausa": RED, "dezoito": YEL, "vermelhos": RED, "pretos": WHT, "zero": GRN,
       "verde": GRN, "casa": PUR, "tudo": RED, "quarenta": YEL, "oito": YEL, "vírgula": YEL, "seis": YEL, "cento": YEL, "metade": RED, "pessoas": YEL,
       "dez": YEL, "trinta": GRN, "sete": GRN, "dobram": GRN, "sessenta": RED, "três": RED, "perdem": RED, "mil": YEL, "dois": YEL, "seiscentos": YEL,
       "duzentos": GRN, "mais": YEL, "uma": YEL, "tapinha": PUR, "nada": WHT, "sorte": RED, "tempo": YEL, "ganha": PUR, "um": YEL, "marca": GRN, "amigo": GRN}
norm = lambda w: re.sub(r"[^\wáéíóúâêôãõç]", "", w.lower())
groups, cur = [], []
for i, w in enumerate(WD):
    cur.append(i)
    if re.search(r"[.,!?…:\"]$", w[0]) or len(cur) == 3: groups.append(cur); cur = []
if cur: groups.append(cur)
GSPAN = []
for gi, g in enumerate(groups):
    a = WD[g[0]][1]; nxt = WD[groups[gi + 1][0]][1] if gi + 1 < len(groups) else WD[g[-1]][2] + 20
    GSPAN.append((a, min(nxt, WD[g[-1]][2] + 14), g))
SPKCOL = {"ze": (240, 138, 44), "bento": (42, 157, 143), "cida": (242, 193, 78)}

def draw_karaoke(img, f):
    for a, b, g in GSPAN:
        if a <= f < b: break
    else: return
    k = ease_back(min(1, (f - a) / 5)); sc = 0.55 + 0.45 * k
    sz = 88; fnt = font(sz); words = [re.sub(r"[.,…;:\"“”]+", "", WD[i][0]).upper() for i in g]
    sp = int(sz * 0.28); ws = [fnt.getbbox(w)[2] for w in words]; tot = sum(ws) + sp * (len(ws) - 1)
    if tot > 800: sz = int(sz * 800 / tot); fnt = font(sz); ws = [fnt.getbbox(w)[2] for w in words]; sp = int(sz * 0.28); tot = sum(ws) + sp * (len(ws) - 1)
    lay = Image.new("RGBA", (tot + 60, sz + 70)); d = ImageDraw.Draw(lay); x = 30
    for i, w, wd in zip(g, words, ws):
        s, e = WD[i][1], WD[i][2]; col = KEY.get(norm(WD[i][0]), WHT); active = s <= f < max(e, s + 4)
        if active and col == WHT: col = YEL
        d.text((x, 25 - (6 if active else 0)), w, font=fnt, fill=col, stroke_width=10, stroke_fill=INK); x += wd + sp
    # speaker tab (who is talking)
    who = WD[g[0]][3]
    if sc != 1: lay = lay.resize((max(1, int(lay.width * sc)), max(1, int(lay.height * sc))), Image.LANCZOS)
    cx, cy = 500, (1530 if (280 <= f <= 369 or 1855 <= f <= 1916) else 1170)
    if 1402 <= f <= 1662:
        bd = ImageDraw.Draw(img); bd.rounded_rectangle((cx - lay.width // 2 - 10, cy - lay.height // 2 + 4, cx + lay.width // 2 + 10, cy + lay.height // 2 - 4), radius=30, fill=(20, 10, 30, 235))
    img.alpha_composite(lay, (cx - lay.width // 2, cy - lay.height // 2))
    if who != "ze":
        nm = {"bento": "BENTO", "cida": "DONA CIDA"}[who]; fs = font(34); tw = fs.getbbox(nm)[2]
        dd = ImageDraw.Draw(img); x0 = cx - tw // 2 - 18; y0 = cy - lay.height // 2 - 34
        dd.rounded_rectangle((x0, y0, x0 + tw + 36, y0 + 50), radius=25, fill=SPKCOL[who] + (255,), outline=INK, width=4)
        dd.text((x0 + 18, y0 + 25), nm, font=fs, fill=INK, anchor="lm")

# ---------------- HUD ----------------
def money(v): return "R$ " + f"{int(round(v)):,}".replace(",", ".")
def lerpc(f, a, b, v0, v1): return v0 + (v1 - v0) * smooth((f - a) / max(1, b - a))
def hud_items(f):
    if f < 93: return [(None, "POV: SÓ VOU DOBRAR", YEL, 0)]
    if f < 172: return [(None, "SPOILER", RED, 93)]
    if f < 279: return [("📅", "DIA 25", WHT, 178)]
    if f < 370: return []
    if f < 433: return [("💵", "R$ 100", YEL, 392)] if f >= 392 else []
    if f < 569: return []
    if f < 644: return [("👑", "VIP", YEL, 575)]
    if f < 720: return [("🍹", "GRÁTIS", GRN, 660)] if f >= 660 else []
    if f < 780: return [("🎰", "ZÉ: " + money(110 if f >= 755 else 100), GRN if f >= 755 else WHT, 755 if f >= 755 else 720)]
    if f < 827: return [("😎", "ZÉ: R$ 110", GRN, 780)]
    if f < 880: return [("🎰", "ZÉ: " + money(130 if f >= 840 else 120 if f >= 830 else 110), GRN, 840 if f >= 840 else 827)]
    if f < 992: return [("⏸️", "PAUSA", RED, 880)]
    if f < 1131: return [x for x in [(None, "18 🔴", RED, 992), (None, "18 ⚫", WHT, 1038), (None, "1 🟢", GRN, 1090)] if f >= x[3]]
    if f < 1201: return [("🟢", "= CASA", PUR, 1159)] if f >= 1159 else []
    if f < 1330: return []
    if f < 1402: return [("👥", "× 100", YEL, 1386)] if f >= 1386 else []
    if f < 1509: return [("💵", "R$ 100 × 100", YEL, 1430)] if f >= 1430 else []
    if f < 1567: return [("🎰", "RODADA APÓS RODADA", WHT, 1509)]
    if f < 1663: return [x for x in [("✅", "37 DOBRAM", GRN, 1567), ("❌", "63 QUEBRAM", RED, 1613)] if f >= x[3]]
    if f < 1783: return [("🏦", "CASA: " + money(round(lerpc(f, 1675, 1760, 0, 2640) / 10) * 10), PUR if f < 1760 else YEL, 1666)]
    if f < 1855: return [("✅", "ZÉ: R$ 200", GRN, 1820)] if f >= 1820 else []
    if f < 1917: return []
    if f < 1979: return [(None, "SÓ MAIS UMA", YEL, 1945)] if f >= 1945 else []
    if f < 2101:
        v, a = (200, 1979) if f < 1990 else (130, 1990) if f < 2026 else (60, 2026) if f < 2080 else (0, 2080)
        return [("🎰", "ZÉ: " + money(v), RED, a)]
    if f < 2184: return [("😭", "ZÉ: R$ 0", RED, 2101)]
    if f < 2276: return []
    if f < 2332: return [("🥫", "VAZIA", RED, 2290)] if f >= 2290 else []
    if f < 2506: return [(None, "ELA TEM TEMPO", YEL, 2393)] if f >= 2393 else []
    if f < 2637: return [(None, "1 OU 2?", YEL, 2600)] if f >= 2600 else []
    return [(None, "@ MARCA ELE", GRN, 2637)]

def pill(img, y, em, txt, col, age, cx=500):
    sz = 72; fnt = font(sz)
    parts = [p for p in re.split(r"(🔴|⚫|🟢)", txt) if p]
    ew = emoji(em, 68).width + 16 if em else 0
    tw = sum(emoji(p, 60).width if p in ("🔴", "⚫", "🟢") else fnt.getbbox(p)[2] for p in parts) + ew; pw, ph = tw + 76, 112
    lay = Image.new("RGBA", (pw + 20, ph + 20)); d = ImageDraw.Draw(lay)
    d.rounded_rectangle((10, 10, pw + 10, ph + 10), radius=56, fill=(20, 10, 30, 215), outline=col, width=6); x = 48
    if em: e = emoji(em, 68); lay.alpha_composite(e, (x, 10 + (ph - e.height) // 2)); x += e.width + 16
    for p in parts:
        if p in ("🔴", "⚫", "🟢"): e = emoji(p, 60); lay.alpha_composite(e, (x, 10 + (ph - e.height) // 2)); x += e.width
        else: d.text((x, 10 + ph // 2), p, font=fnt, fill=col, anchor="lm"); x += fnt.getbbox(p)[2]
    sc = 0.4 + 0.6 * ease_back(min(1, age / 6))
    if sc != 1: lay = lay.resize((max(1, int(lay.width * sc)), max(1, int(lay.height * sc))), Image.LANCZOS)
    img.alpha_composite(lay, (cx - lay.width // 2, y - lay.height // 2))
def draw_hud(img, f):
    for i, (em, txt, col, a) in enumerate(hud_items(f)): pill(img, 330 + i * 140, em, txt, col, f - a)

# ---------------- 2D scenes ----------------
def phone(img, cx, cy, w, h, screen_fn, shake=0):
    lay = Image.new("RGBA", (w + 40, h + 40)); d = ImageDraw.Draw(lay)
    d.rounded_rectangle((20, 20, w + 20, h + 20), radius=70, fill=(24, 22, 30, 255), outline=INK, width=10)
    scr = Image.new("RGBA", (w - 60, h - 120)); screen_fn(scr)
    m = Image.new("L", scr.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, scr.width, scr.height), radius=40, fill=255)
    lay.paste(scr, (50, 70), m); d.rounded_rectangle((w // 2 - 60, 38, w // 2 + 100, 56), radius=9, fill=(10, 10, 14, 255))
    img.alpha_composite(lay, (int(cx - lay.width / 2 + shake), int(cy - lay.height / 2)))

def scene_ad(f):
    img = plate(279, 10, 0.55); t = f - 279; k = ease_back(min(1, t / 9))
    def scr(s):
        d = ImageDraw.Draw(s); gw, gh = s.size
        for y in range(0, gh, 8): c = int(255 - 90 * y / gh); d.rectangle((0, y, gw, y + 8), fill=(255, c, 60 + int(80 * y / gh), 255))
        for i in range(26):  # money rain
            x = (rnd(i, 1) * gw + t * 3) % gw; y = (rnd(i, 2) * gh + t * (9 + 6 * rnd(i, 3))) % gh
            d.rounded_rectangle((x, y, x + 70, y + 34), radius=5, fill=(95, 191, 110, 255), outline=(47, 125, 60, 255), width=4)
        d.rounded_rectangle((60, gh - 140, gw - 60, gh - 150), radius=14, fill=(47, 125, 60, 255), outline=INK, width=5)
        sp = sprite(["ad_d1", "ad_d2", "ad_d3", "ad_d2"][(t // 6) % 4], 640); bob = abs(math.sin(t * 0.5)) * 30
        s.alpha_composite(sp, (gw // 2 - sp.width // 2, int(gh - 260 - sp.height + 40 - bob)))
        fs = font(70); d.text((gw // 2, 120), "GANHE FÁCIL", font=fs, fill=WHT, anchor="mm", stroke_width=8, stroke_fill=INK)
        e = emoji("💸", 80); s.alpha_composite(e, (gw // 2 - e.width // 2, 175))
        d.text((gw // 2, gh - 190), "CLIQUE AQUI", font=font(44), fill=WHT, anchor="mm")
        for i in range(3): d.ellipse((gw - 90, 300 + i * 110, gw - 30, 360 + i * 110), fill=(255, 255, 255, 200))
    phone(img, 540, 800 + (1 - k) * 1100, 600, 1100, scr); return img

def scene_pause(f):
    t = f - 880; z = 1 + 0.02 * smooth(t / 100)
    base = plate(879, 0, 0.8, gray=True)
    if z != 1: bw, bh = int(W * z), int(H * z); base = base.resize((bw, bh), Image.LANCZOS).crop(((bw - W) // 2, (bh - H) // 2, (bw - W) // 2 + W, (bh - H) // 2 + H))
    k = ease_back(min(1, t / 9)); name = "bento_pause" if talking(f, "bento") else "bento_pause2"
    if f >= 922: name = "bento_explain" if talking(f, "bento") else "bento_explain2"
    sp = sprite(name, 1150); x = int(W - sp.width * 0.8 + (1 - k) * 700) - 60
    base.alpha_composite(sp, (x, H - sp.height + 60)); d = ImageDraw.Draw(base)
    for i in range(2): d.rounded_rectangle((60 + i * 70, 560, 110 + i * 70, 720), radius=10, fill=(255, 255, 255, 200)) if t < 20 and (t // 4) % 2 == 0 else None
    return base

def scene_pie(f):
    img = plate(1130, 14, 0.45); d = ImageDraw.Draw(img); t = f - 1201
    cx, cy, r = 540, 820, 330; p = smooth((t - 6) / 70)
    d.ellipse((cx - r - 12, cy - r - 12, cx + r + 12, cy + r + 12), fill=INK + (255,))
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(60, 40, 80, 255))
    if p > 0:
        a1 = 360 * 0.486 * p; d.pieslice((cx - r, cy - r, cx + r, cy + r), -90, -90 + a1, fill=(93, 220, 120, 255), outline=INK, width=8)
        d.pieslice((cx - r, cy - r, cx + r, cy + r), -90 + a1, -90 + a1 + 360 * 0.514 * p, fill=(230, 60, 80, 255), outline=INK, width=8)
    if t > 70:
        k = ease_back(min(1, (t - 70) / 8)); fs = font(int(70 * k) + 1)
        d.text((cx + 175, cy - 40), "48,6%", font=fs, fill=WHT, anchor="mm", stroke_width=8, stroke_fill=INK); d.text((cx + 175, cy + 30), "VOCÊ", font=font(int(40 * k) + 1), fill=WHT, anchor="mm", stroke_width=6, stroke_fill=INK)
        d.text((cx - 175, cy - 40), "51,4%", font=fs, fill=WHT, anchor="mm", stroke_width=8, stroke_fill=INK); d.text((cx - 175, cy + 30), "CASA", font=font(int(40 * k) + 1), fill=WHT, anchor="mm", stroke_width=6, stroke_fill=INK)
    sp = sprite("bento_explain" if talking(f, "bento") else "bento_explain2", 800); img.alpha_composite(sp, (W - sp.width + 120, H - sp.height + 40))
    return img

WIN = set(sorted(range(100), key=lambda i: rnd(i, 21))[:37])
def scene_grid(f):
    img = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(img)
    for y in range(0, H, 10): c = y / H; d.rectangle((0, y, W, y + 10), fill=(int(40 + 30 * c), int(14 + 8 * c), int(60 + 20 * c), 255))
    bg = plate(1402, 18, 0.35); img = Image.blend(img, bg, 0.35)
    cw, ch, x0, y0 = 96, 112, 60, 520
    for i in range(100):
        r_, c_ = divmod(i, 10); x, y = x0 + c_ * cw, y0 + r_ * ch
        at = 1402 + (r_ + c_) * 2.2
        if f < at: continue
        k = ease_back(min(1, (f - at) / 6)); win = i in WIN
        tf = 1512 + rnd(i, 22) * 50
        if f >= 1567: st = "win" if win else "lose"
        elif f >= 1509 and not win and f >= tf: st = "lose"
        elif f >= 1509: st = "worry"
        else: st = "ok"
        sp = sprite(f"g{i % 16}_{st}", int(150 * k) + 1)
        if st == "lose": sp = sp.copy(); a = sp.getchannel("A"); g = ImageOps.grayscale(sp.convert("RGB")).convert("RGBA"); g.putalpha(a); sp = Image.blend(g, Image.new("RGBA", sp.size, (40, 30, 50, 0)), 0.25); sp.putalpha(a)
        bob = int(abs(math.sin((f + i) * 0.4)) * 14) if st == "win" else 0
        if st == "win" and f >= 1567:
            gl = ImageDraw.Draw(img); gl.ellipse((x + cw // 2 - 30, y + 6 - bob, x + cw // 2 + 30, y + 60 - bob), fill=(255, 216, 77, 70))
        img.alpha_composite(sp, (x + cw // 2 - sp.width // 2, y + ch - sp.height + 20 - bob))
    if 1509 <= f < 1567:  # small spinning wheel badge
        d = ImageDraw.Draw(img); cx, cy, r = 540, 430, 60
        for j in range(12): a0 = j * 30 + (f - 1509) * 25; d.pieslice((cx - r, cy - r, cx + r, cy + r), a0, a0 + 30, fill=[(200, 35, 44, 255), (22, 20, 26, 255)][j % 2])
        d.ellipse((cx - 18, cy - 18, cx + 18, cy + 18), fill=(232, 195, 90, 255))
    return img

def scene_call(f):
    img = plate(1854, 10, 0.5); t = f - 1855; k = ease_back(min(1, t / 8)); shake = math.sin(t * 2.4) * 10 if (t // 8) % 2 == 0 else 0
    def scr(s):
        d = ImageDraw.Draw(s); gw, gh = s.size
        for y in range(0, gh, 8): d.rectangle((0, y, gw, y + 8), fill=(30, 40 + int(60 * y / gh), 90 + int(60 * y / gh), 255))
        d.text((gw // 2, 150), "chamada recebida", font=font(40), fill=(220, 230, 255), anchor="mm")
        r = 170 + int(10 * math.sin(t * 0.5)); d.ellipse((gw // 2 - r - 20, 400 - r - 20, gw // 2 + r + 20, 400 + r + 20), fill=(255, 255, 255, 50))
        d.ellipse((gw // 2 - 170, 230, gw // 2 + 170, 570), fill=(242, 193, 78, 255), outline=INK, width=8)
        face = sprite("cida_face", 1100).crop((60, 120, 600, 660)).resize((320, 320), Image.LANCZOS)
        m = Image.new("L", (320, 320), 0); ImageDraw.Draw(m).ellipse((0, 0, 320, 320), fill=255); s.paste(face, (gw // 2 - 160, 240), m)
        d.text((gw // 2, 660), "MÃE", font=font(120), fill=WHT, anchor="mm", stroke_width=8, stroke_fill=INK)
        e = emoji("📞", 70)
        for x, col in ((gw // 2 - 150, (230, 60, 70, 255)), (gw // 2 + 150, (60, 200, 100, 255))):
            rr = 70 + (int(6 * math.sin(t * 0.6)) if col[1] > 100 else 0); d.ellipse((x - rr, gh - 140 - rr, x + rr, gh - 140 + rr), fill=col, outline=INK, width=6); s.alpha_composite(e, (x - e.width // 2, gh - 140 - e.height // 2))
    phone(img, 540, 800 + (1 - k) * 1000, 600, 1100, scr, shake); return img

def split_frame(f):
    a = Image.open(f"{SRC}/f{f:04d}.jpg").convert("RGBA"); b = Image.open(f"{SRC}/f{f + SPLIT}.jpg").convert("RGBA")
    out = Image.new("RGBA", (W, H)); out.paste(a.crop((270, 0, 810, H)), (0, 0)); out.paste(b.crop((270, 0, 810, H)), (540, 0))
    d = ImageDraw.Draw(out); d.rectangle((536, 0, 543, H), fill=WHT + (255,))
    for x, lab, at in ((270, "1", 2524), (810, "2", 2578)):
        if f < at: continue
        k = ease_back(min(1, (f - at) / 6)); r = int(78 * (0.3 + 0.7 * k))
        d.ellipse((x - r, 560 - r, x + r, 560 + r), fill=YEL + (255,), outline=INK + (255,), width=8)
        d.text((x, 560), lab, font=font(int(110 * (0.3 + 0.7 * k))), fill=INK, anchor="mm")
    return out

def base_for(f):
    if 280 <= f <= 369: return scene_ad(f)
    if 880 <= f <= 991: return scene_pause(f)
    if 1201 <= f <= 1329: return scene_pie(f)
    if 1402 <= f <= 1662: return scene_grid(f)
    if 1855 <= f <= 1916: return scene_call(f)
    if 2506 <= f <= 2636: return split_frame(f)
    return Image.open(f"{SRC}/f{f:04d}.jpg").convert("RGBA")
def one(f):
    out = f"{DST}/f{f:04d}.jpg"
    if os.path.exists(out) and os.environ.get("RESUME"): return
    img = base_for(f); draw_hud(img, f); draw_karaoke(img, f); img.convert("RGB").save(out, quality=94)

if __name__ == "__main__":
    os.makedirs(DST, exist_ok=True)
    if RANGE and "," in RANGE: fr = [int(x) for x in RANGE.split(",")]
    else: a, b = map(int, (RANGE or "0-2714").split("-")); fr = list(range(a, b + 1))
    with Pool(int(os.environ.get("JOBS", 2))) as p: p.map(one, fr)
    print("overlay done", len(fr))
