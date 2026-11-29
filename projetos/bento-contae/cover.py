#!/usr/bin/env python3
"""Covers for YouTube Shorts and TikTok (1080x1920), Bento Contaê style."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
W, H = 1080, 1920
FB = "/usr/share/fonts/opentype/inter/InterDisplay-Black.otf"
EMO = "/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf"
INK, YEL, GRN, RED, WHT, PUR = (16, 8, 24), (255, 216, 77), (93, 255, 138), (255, 77, 90), (255, 255, 255), (214, 140, 255)
SP = "tiktok/sprites/"
font = lambda s: ImageFont.truetype(FB, s)
def emoji(ch, sz):
    f = ImageFont.truetype(EMO, 109); im = Image.new("RGBA", (160, 160)); ImageDraw.Draw(im).text((10, 10), ch, font=f, embedded_color=True)
    im = im.crop(im.getbbox()); return im.resize((int(sz * im.width / im.height), sz), Image.LANCZOS)
def sprite(n, h, flip=False):
    im = Image.open(SP + n + ".png").convert("RGBA"); im = im.crop(im.getbbox()); im = im.resize((int(h * im.width / im.height), h), Image.LANCZOS)
    return im.transpose(Image.FLIP_LEFT_RIGHT) if flip else im
def bg(path, blur=6, dark=0.6):
    im = Image.open(path).convert("RGB").filter(ImageFilter.GaussianBlur(blur)); im = ImageEnhance.Brightness(im).enhance(dark)
    im = im.convert("RGBA"); v = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(v)
    for y in range(H): a = int(150 * (abs(y - H * 0.55) / (H * 0.55)) ** 2); d.line((0, y, W, y), fill=(10, 4, 18, a))
    im.alpha_composite(v); return im
def text(img, xy, s, sz, col, sw=16, anchor="mm", rot=0):
    lay = Image.new("RGBA", (W, sz * 2)); d = ImageDraw.Draw(lay)
    d.text((W // 2, sz), s, font=font(sz), fill=col, anchor="mm", stroke_width=sw, stroke_fill=INK)
    sh = Image.new("RGBA", lay.size); sh.paste((0, 0, 0, 150), mask=lay.getchannel("A")); sh = sh.filter(ImageFilter.GaussianBlur(6))
    if rot: lay = lay.rotate(rot, resample=Image.BICUBIC); sh = sh.rotate(rot, resample=Image.BICUBIC)
    x, y = xy; img.alpha_composite(sh, (x - W // 2 + 8, y - sz + 12)); img.alpha_composite(lay, (x - W // 2, y - sz))
def fit(s, sz, maxw):
    while font(sz).getbbox(s)[2] > maxw: sz -= 4
    return sz
def pill(img, cx, cy, s, sz, col, fill=(20, 10, 30, 235), em=None):
    f = font(sz); tw = f.getbbox(s)[2]; e = emoji(em, int(sz * 1.05)) if em else None; ew = e.width + 18 if e else 0
    w, h = tw + ew + 80, int(sz * 1.6); d = ImageDraw.Draw(img)
    d.rounded_rectangle((cx - w // 2, cy - h // 2, cx + w // 2, cy + h // 2), radius=h // 2, fill=fill, outline=col, width=8)
    x = cx - w // 2 + 40
    if e: img.alpha_composite(e, (x, cy - e.height // 2)); x += ew
    d.text((x, cy), s, font=f, fill=col, anchor="lm")
def brand(img, y=120):
    d = ImageDraw.Draw(img); s = "BENTO CONTAÊ"; f = font(46); tw = f.getbbox(s)[2]
    d.rounded_rectangle((W // 2 - tw // 2 - 34, y - 38, W // 2 + tw // 2 + 34, y + 38), radius=38, fill=(42, 157, 143, 255), outline=INK, width=6)
    d.text((W // 2, y), s, font=f, fill=WHT, anchor="mm")
def glow(img, cx, cy, r, col):
    g = Image.new("RGBA", (W, H)); ImageDraw.Draw(g).ellipse((cx - r, cy - r, cx + r, cy + r), fill=col + (150,)); img.alpha_composite(g.filter(ImageFilter.GaussianBlur(r // 2)))

# ---------------- YouTube Shorts ----------------
im = bg("bento/frames/f0410.jpg", 5, 0.55)
glow(im, 300, 1350, 380, (160, 60, 255)); glow(im, 820, 1380, 300, (42, 200, 170))
im.alpha_composite(sprite("cv_casa", 1000), (-60, 900))
im.alpha_composite(sprite("cv_bento", 860), (600, 1070))
brand(im, 130)
text(im, (W // 2, 330), "POR QUE A CASA", fit("POR QUE A CASA", 118, 960), WHT)
text(im, (W // 2, 490), "SEMPRE GANHA?", fit("SEMPRE GANHA?", 150, 1000), YEL, 18, rot=-3)
pill(im, W // 2, 690, "SÓ 37 DE 100 SAÍRAM RINDO", 52, GRN, em="🎰")
z = Image.new("RGBA", (220, 220)); d = ImageDraw.Draw(z); d.ellipse((10, 10, 210, 210), fill=(31, 157, 74, 255), outline=INK, width=12); d.text((110, 112), "0", font=font(150), fill=WHT, anchor="mm", stroke_width=8, stroke_fill=INK)
glow(im, 905, 860, 130, (60, 255, 120)); im.alpha_composite(z.rotate(12, resample=Image.BICUBIC), (795, 750))
text(im, (W // 2, 1840), "A RESPOSTA É MATEMÁTICA", 50, WHT, 10)
im.convert("RGB").save("capa_youtube_shorts.jpg", quality=95)

# ---------------- TikTok ----------------
im = bg("bento/frames/f0035.jpg", 4, 0.55)
glow(im, 540, 1250, 430, (255, 120, 60))
im.alpha_composite(sprite("cv_casa", 720, flip=True), (700, 900))
im.alpha_composite(sprite("cv_ze_cry", 1120), (W // 2 - 420, 760))
brand(im, 130)
text(im, (W // 2, 300), "POV:", 120, YEL)
text(im, (W // 2, 450), "SÓ IA DOBRAR", fit("SÓ IA DOBRAR", 140, 1000), WHT, 18)
text(im, (W // 2 - 30, 610), "OS R$ 100", 150, YEL, 18, rot=-3)
e = emoji("😭", 120); im.alpha_composite(e, (W // 2 + 150, 230))
pill(im, W // 2, 1760, "ESPERA O FINAL", 52, RED, em="👀")
im.convert("RGB").save("capa_tiktok.jpg", quality=95)
print("ok")
