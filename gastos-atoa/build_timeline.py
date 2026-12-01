"""EP "R$ 412 à toa": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
Cenas, gatilhos, cenários (2–4 s) e efeitos sonoros ancorados no início das frases."""
import json, re, subprocess, unicodedata, sys

FPS = 30
LEAD = 2 / FPS  # reação visual 2 quadros antes da palavra


def norm(w):
    w = unicodedata.normalize("NFD", w.lower())
    w = "".join(c for c in w if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9%]", "", w)


def load(name):
    d = json.load(open(f"timestamps/{name}.json"))
    words = [dict(w) for s in d["segments"] for w in s["words"]]
    out = []
    for w in words:
        # "19" + ",90" -> "19,90" ; "10" + ",962"/".962" -> "10.962"
        if out and out[-1]["w"] == "R" and w["w"][:1] == "$":
            out[-1]["w"] = "R$ " + w["w"][1:]; out[-1]["e"] = w["e"]; continue
        if out and w["w"][:1] in ".," and out[-1]["w"][-1:].isdigit() and norm(w["w"]).isdigit():
            out[-1]["w"] += w["w"]; out[-1]["e"] = w["e"]; continue
        if out and w["w"][:1] in ".," and norm(out[-1]["w"]).isdigit() and norm(w["w"]).isdigit():
            tail = w["w"]
            if norm(out[-1]["w"]) == "10" and norm(tail).startswith("962"): tail = "." + tail[1:]
            out[-1]["w"] += tail; out[-1]["e"] = w["e"]; continue
        out.append(w)
    for i, w in enumerate(out):
        n = norm(w["w"]); prev = norm(out[i - 1]["w"]) if i else ""
        if n == "prazo" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "so": w["w"] = "prazo:"
        if n == "hoje" and prev == "so" and w["w"].endswith(","): w["w"] = "hoje."
        if n == "bia": w["w"] = "Bia"
        if n == "lembrava" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "85": w["w"] = "lembrava,"
        if n == "85" and prev == "lembrava": w["w"] = "R$ 85."
        if n == "e" and prev in ("85", "r85"): w["w"] = "E"
        if n == "toa" and prev == "a": out[i - 1]["w"] = "à"
        if n == "5" and prev == "quase": w["w"] = "R$ 5"
        if n == "endevida": w["w"] = w["w"].replace("endevida", "indevida")
        if n == "junto" and prev == "delivery": w["w"] = "junta"
        if n == "contae": w["w"] = "Contaê."
        if n == "conta" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "e": w["w"] = "Contaê."; out[i + 1]["drop"] = True
        if n == "pix": w["w"] = w["w"].replace("PIX", "Pix")
        if n == "bento": w["w"] = w["w"].replace("bento", "Bento")
    out = [w for w in out if not w.get("drop")]
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                          "-of", "csv=p=0", f"narracao_{name}.mp3"]))
    return out, dur


def finder(words):
    keys = [norm(w["w"]) for w in words]

    def at(phrase, after=0.0, end=False):
        p = [norm(x) for x in phrase.split()]
        for i in range(len(keys) - len(p) + 1):
            if words[i]["s"] >= after - 0.01 and keys[i:i + len(p)] == p:
                return round((words[i + len(p) - 1]["e"] if end else words[i]["s"]), 3)
        raise SystemExit(f"frase não encontrada: {phrase!r} após {after}")
    return at


SHOTS = []
PATTERN = [1.0, 1.16, 1.28, 1.08, 1.2]


def make_shots(sc, dur):
    """troca de plano a cada ~1,5 s dentro de cada cena (corte seco com flash + swish)"""
    out = []
    for i, s in enumerate(sc):
        a = s["start"]; b = sc[i + 1]["start"] if i + 1 < len(sc) else dur
        n = max(1, round((b - a) / 1.5))
        step = (b - a) / n
        for j in range(n):
            out.append({"at": round(a + j * step, 3), "z": PATTERN[(i + j) % len(PATTERN)] if j else 1.0, "first": j == 0})
    return out


def build(name):
    words, dur = load(name)
    at = finder(words)
    sc = []

    def scene(sid, start, bg, punch=(), **cues):
        sc.append({"id": sid, "start": start, "cues": cues, "bg": bg, "punch": list(punch)})
    tt = name == "tiktok"
    scene("s1", 0.0, [(0.0, "n_quarto", 0)], punch=[0.07])
    if tt:
        t = at("a bia ganha")
        d20 = at("dia 20", t)
        scene("s2", t, [(t, "n_quarto", 1)], punch=[d20], dia20=d20, jurava=at("ela jurava", t), abriu=at("abriu o extrato", t))
        t = at("tres streamings")
        v = at("r$85", t)
        scene("s3", t, [(t, "n_quarto", 2)], punch=[v], v85=v)
        t = at("a academia")
        v = at("r$99", t)
        scene("s4", t, [(t, "n_academia", 0)], punch=[v], marco=at("desde marco", t), v99=v)
        t = at("taxa de entrega")
        v = at("r$140", t)
        scene("s5", t, [(t, "n_porta", 0)], punch=[v], v140=v)
        t = at("e duas cobrancas")
        p = at("nunca pediu", t)
        scene("s6", t, [(t, "n_quarto", 1)], punch=[p], seg=at("um seguro", t), pac=at("e um pacote", t))
    if not tt:
        t = at("tres streamings")
        v = at("r$85", t)
        scene("s3", t, [(t, "n_quarto", 2)], punch=[v], v85=v)
        t = at("e duas cobrancas")
        p = at("nunca pediu", t)
        scene("s6", t, [(t, "n_quarto", 1)], punch=[p], seg=at("um seguro", t), pac=at("e um pacote", t))
    t = at("somou tudo")
    v = at("r$412", t)
    scene("s7", t, [(t, "n_quarto", 0)], punch=[v], v412=v, ano=at("quase", t))
    t = at("calma que o bento")
    scene("s8", t, [(t, "raios", 0)], bento=at("bento", t))
    t = at("primeiro o que") if tt else at("seguro ou pacote")
    ind = at("cobranca indevida", t)
    dob = at("volta em dobro", t)
    scene("s9", t, [(t, "lousa", 0)] + ([(at("seguro ou pacote", t), "escritorio", 0)] if tt else []) + [(at("e pelo codigo", t), "tribunal", 0)], punch=[ind], indevida=ind, dobro=dob)
    if not tt:
        t = at("no mes seguinte")
        n = at("apareceu uma cobranca", t)
        scene("s14", t, [(t, "n_quarto", 0)], punch=[n], nova=n)
        return finish(name, sc, words, dur)
    t = at("segundo banco")
    scene("s10", t, [(t, "escritorio", 1), (at("pelo aplicativo", t), "lousa", 2), (at("e o cancelamento", t), "raios", 2)],
          app=at("pelo aplicativo", t), site=at("pelo site", t), zap=at("ate pelo whatsapp", t), hora=at("na hora", t))
    t = at("terceiro assinatura")
    scene("s11", t, [(t, "palco", 0), (at("e o delivery", t), "estudio", 0)], cancela=at("cancela hoje", t), entrega=at("e o delivery", t))
    t = at("a bia fez")
    v = at("r$400", t)
    scene("s12", t, [(t, "n_sala", 0)], punch=[v], v400=v)
    t = at("manda esse")
    scene("s13", t, [(t, "palco", 2), (at("e segue", t), "estudio", 1)], segue=at("e segue", t))
    t = at("no mes seguinte")
    n = at("apareceu uma cobranca", t)
    scene("s14", t, [(t, "n_quarto", 0)], punch=[n], nova=n)
    finish(name, sc, words, dur)


def finish(name, sc, words, dur):
    for i, s in enumerate(sc):
        if i: s["start"] = max(0.0, s["start"] - LEAD)
        s["cues"] = {k: max(0.0, v - LEAD) for k, v in s["cues"].items()}
        s["punch"] = [round(max(0.0, p - LEAD), 3) for p in s.get("punch", [])]
        s["bg"] = [{"at": (s["start"] if j == 0 else max(0.0, b[0] - LEAD)), "kind": b[1], "v": b[2]}
                   for j, b in enumerate(s["bg"])]
    frames = round(dur * FPS)
    bgs = [b for s in sc for b in s["bg"]]
    global SHOTS
    SHOTS = make_shots(sc, dur)
    sfx = sequences(sc, bgs, dur)
    duck = next(([s["start"], sc[i + 1]["start"]] for i, s in enumerate(sc) if s["id"] == "none"), None)
    out = {"name": name, "fps": FPS, "duration": dur, "frames": frames, "scenes": sc, "sfx": sfx, "duck": duck, "shots": [{"at": s["at"], "z": s["z"]} for s in SHOTS],
           "words": [{"w": w["w"], "s": round(w["s"], 3), "e": round(w["e"], 3)} for w in words]}
    json.dump(out, open(f"video/src/data/{name}.json", "w"), ensure_ascii=False, indent=1)
    print(name, f"{dur:.3f}s", frames, "frames")
    for s in sc: print(f'  {s["id"]:4} {s["start"]:6.2f}', {k: round(v, 2) for k, v in s["cues"].items()})
    ends = [b["at"] for b in bgs[1:]] + [dur]
    lens = [round(e - b["at"], 2) for b, e in zip(bgs, ends)]
    print("  cenários:", [(b["kind"], b["v"], round(b["at"], 2), l) for b, l in zip(bgs, lens)])
    bad = [(b["kind"], l) for b, l in zip(bgs, lens) if (l > 4.4 and not b["kind"].startswith("n_")) or l < 1.4]
    if bad: print("  ATENÇÃO:", bad)


def sequences(sc, bgs, dur):
    fx = []
    add = lambda k, t, **kw: fx.append({"k": k, "t": round(t, 3), **kw})
    for i, s in enumerate(sc):
        c, s0 = dict(s["cues"]), s["start"]
        c = type("C", (dict,), {"__missing__": lambda self, k: -100.0})(c)
        end = sc[i + 1]["start"] if i + 1 < len(sc) else dur
        q = s["seq"] = {}
        k = s["id"]
        if k == "s1": add("buzz", 0.0); add("impact", 0.07); add("alarm", 0.1, d=0.7)
        if k == "s2": add("register", s0 + 0.1); add("buzz", c["dia20"]); add("impact", c["dia20"]); add("hmpf", c["jurava"]); add("click", c["abriu"]); add("pop", c["abriu"] + 0.1)
        if k == "s3": add("pen", s0 + 0.13, d=0.3); [add("pop", s0 + 0.27 + j * 0.15) for j in range(3)]; add("register", c["v85"]); add("impact", c["v85"])
        if k == "s4": add("pop", s0 + 0.1); add("womp", c["marco"]); add("register", c["v99"]); add("impact", c["v99"])
        if k == "s5":
            q["steps"] = [round(s0 + 0.05 + j * 0.15, 3) for j in range(4)]
            for t in q["steps"]: add("step", t)
            [add("pop", s0 + 0.2 + j * 0.17) for j in range(7)]; add("register", c["v140"]); add("impact", c["v140"])
        if k == "s6": add("buzz", s0 + 0.05); add("pen", c["seg"], d=0.3); add("stamp", c["seg"] + 0.27); add("pen", c["pac"], d=0.3); add("stamp", c["pac"] + 0.27)
        if k == "s7":
            for j in range(14): add("tick", s0 + 0.05 + j * 0.06, g=-3)
            add("impact", c["v412"]); add("alarm", c["v412"] + 0.05, d=0.8); [add("whoosh_s", c["ano"] + j * 0.2) for j in range(4)]
        if k == "s8": add("tada", c["bento"])
        if k == "s9": add("pop", s0 + 0.1); add("stamp", c["indevida"]); add("register", c["dobro"]); add("chime", c["dobro"] + 0.3); add("ding", c["dobro"] + 0.5)
        if k == "s10": add("pop", s0 + 0.1); add("pop", c["app"]); add("pop", c["site"]); add("pop", c["zap"]); add("click", c["hora"]); add("chime", c["hora"] + 0.2)
        if k == "s11":
            add("pop", s0 + 0.1)
            for j in range(3): add("snip", c["cancela"] + j * 0.2)
            add("pop", c["entrega"]); add("ding", c["entrega"] + 0.27)
        if k == "s12": [add("clink", s0 + 0.2 + j * 0.27) for j in range(6)]; add("register", c["v400"]); add("cheer", c["v400"] + 0.1, d=1.2)
        if k == "s13":
            add("pop", s0 + 0.1)
            if "segue" in c: q["tap"] = round(c["segue"] + 0.4, 3); add("click", q["tap"]); add("chime", q["tap"] + 0.1)
        if k == "s14": add("click", s0 + 0.2); add("buzz", c["nova"]); add("impact", c["nova"])
    # trocas de plano (1–2 s) com swish
    for sh in SHOTS:
        if not sh.get("first"): add("swish", sh["at"] - 0.03)
    for j, b in enumerate(bgs):
        if j: add("whoosh" if bgs[j - 1]["kind"] != b["kind"] else "swish", b["at"] - 0.1)
    AMB = {"n_quarto": "night", "n_academia": "hum", "n_porta": "room", "n_sala": "room", "raios": "room", "lousa": "room", "escritorio": "clock", "palco": "drone", "tribunal": "room", "estudio": "room"}
    ends = [b["at"] for b in bgs[1:]] + [dur]
    for b, e in zip(bgs, ends):
        add("amb", b["at"], d=round(e - b["at"], 3), a=AMB.get(b["kind"], "room"))
    fx = [e for e in fx if e["t"] >= 0 or e["k"] == "amb"]
    fx.sort(key=lambda x: x["t"])
    return fx


import os; os.makedirs("video/src/data", exist_ok=True)
for n in sys.argv[1:] or ["youtube", "tiktok"]: build(n)
