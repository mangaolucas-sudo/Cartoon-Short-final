"""EP "Banco quebrou": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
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
        if out and w["w"].startswith("%"):
            out[-1]["w"] += w["w"]; out[-1]["e"] = w["e"]; continue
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
        if n == "central" and prev == "banco": out[i - 1]["w"] = "Banco"; w["w"] = "Central"
        if n == "conta" and prev == "bento" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "ai": w["w"] = "Contaê."; out[i + 1]["drop"] = True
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
    scene("s1", 0.0, [(0.0, "n_sala", 0)], punch=[0.07])
    if tt:
        t = at("o seu jorge vendeu")
        scene("s2", t, [(t, "n_praia", 0)], vendeu=at("vendeu", t), cdb=at("num cdb", t), cdi=at("140%", t))
        t = at("todo mes")
        scene("s3", t, [(t, "n_sala", 1)])
    if not tt:
        t = at("ate que")
        fe = at("fechou", t)
        scene("s4", t, [(t, "n_banco", 0)], punch=[fe], fechou=fe)
        t = at("calma que o bento")
        scene("s6", t, [(t, "raios", 0)], bento=at("bento", t))
        t = at("quando um banco")
        scene("s7", t, [(t, "lousa", 0), (at("ele devolve", t), "estudio", 0)], devolve=at("ele devolve", t), juros=at("ja contando", t))
        t = at("mas o seu jorge")
        out_ = at("os outros", t)
        scene("s9", t, [(t, "tribunal", 0), (out_, "tribunal", 2)], punch=[out_], voltam=at("voltam", t), outros=out_)
        t = at("passou de")
        scene("s11", t, [(t, "lousa", 1)], divide=at("divide", t))
        t = at("na semana seguinte")
        scene("s15", t, [(t, "n_sala", 1)], punch=[at("150%", t)], oferta=at("150%", t))
        return finish(name, sc, words, dur)
    t = at("ate que")
    fe = at("fechou", t)
    scene("s4", t, [(t, "n_banco", 0)], punch=[fe], fechou=fe, travou=at("travou", t), sumiu=at("sumiu", t))
    t = at("ele passou a noite")
    scene("s5", t, [(t, "n_quarto", 0)], punch=[t + 0.3])
    t = at("calma que o bento")
    scene("s6", t, [(t, "raios", 0)], bento=at("bento", t))
    t = at("quando um banco")
    scene("s7", t, [(t, "lousa", 0), (at("ele devolve", t), "estudio", 0)], devolve=at("ele devolve", t), juros=at("ja contando", t))
    if tt:
        t = at("vale para")
        scene("s8", t, [(t, "escritorio", 0), (at("cdb", t), "escritorio", 1)], conta=at("conta corrente", t), poupanca=at("poupanca", t), cdb=at("cdb", t), lci=at("lci", t), lca=at("lca", t))
    t = at("mas o seu jorge")
    out_ = at("os outros", t)
    scene("s9", t, [(t, "tribunal", 0), (out_, "tribunal", 2)], punch=[out_], voltam=at("voltam", t), outros=out_)
    if tt:
        t = at("e tambem nao e")
        scene("s10", t, [(t, "palco", 2), (at("uns dois meses", t), "raios", 1)], grande=at("num banco grande", t), meses=at("uns dois meses", t))
        t = at("entao faz assim")
        scene("s11", t, [(t, "lousa", 1)], divide=at("divide", t))
        t = at("desconfia")
        scene("s12", t, [(t, "raios", 2)])
        t = at("e se o seu banco quebrar")
        scene("s13", t, [(t, "escritorio", 2), (at("voce tem ate", t), "lousa", 0)], anos=at("voce tem ate", t))
        t = at("manda esse")
        scene("s14", t, [(t, "palco", 1), (at("e segue", t), "estudio", 0)], segue=at("e segue", t))
    t = at("na semana seguinte")
    scene("s15", t, [(t, "n_sala", 1)], punch=[at("150%", t)], oferta=at("150%", t))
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
        if k == "s2": add("stamp", c["vendeu"]); add("register", c["cdb"]); add("chime", c["cdi"]); add("cheer", c["cdi"] + 0.1, d=0.8)
        if k == "s3": [add("tick", s0 + 0.1 + j * 0.2, g=-4) for j in range(12)]; add("ding", s0 + 2.2)
        if k == "s4": add("kachunk", c["fechou"]); add("impact", c["fechou"] + 0.2); add("buzz", c["travou"]); add("womp", c["sumiu"])
        if k == "s5": add("heartbeat", s0, d=1.6)
        if k == "s6": add("tada", c["bento"])
        if k == "s7": add("pop", s0 + 0.1); add("chime", s0 + 0.4); add("pen", c["devolve"], d=0.8); add("ding", c["juros"])
        if k == "s8":
            for j, kk in enumerate(("conta", "poupanca", "cdb", "lci", "lca")): add("pop", c[kk]); add("blip", c[kk] + 0.05, n=j)
        if k == "s9": add("pop", s0 + 0.1); add("register", c["voltam"]); add("ding", c["voltam"] + 0.2); add("whoosh_s", c["outros"]); add("womp", c["outros"] + 0.3)
        if k == "s10": [add("flip", c["grande"] + j * 0.4) for j in range(3)]; add("ding", c["meses"])
        if k == "s11": add("pop", s0 + 0.1); add("whoosh_s", c["divide"]); add("ding", c["divide"] + 0.3); add("ding", c["divide"] + 0.5)
        if k == "s12": add("pop", s0 + 0.1); add("alarm", s0 + 0.33, d=0.6)
        if k == "s13": add("pop", s0 + 0.1); add("click", s0 + 0.8); add("chime", c["anos"])
        if k == "s14":
            add("pop", s0 + 0.1)
            if "segue" in c: q["tap"] = round(c["segue"] + 0.4, 3); add("click", q["tap"]); add("chime", q["tap"] + 0.1)
        if k == "s15": add("blip", s0 + 0.2, n=2); add("buzz", c["oferta"]); add("chime", c["oferta"] + 0.1)
    # trocas de plano (1–2 s) com swish
    for sh in SHOTS:
        if not sh.get("first"): add("swish", sh["at"] - 0.03)
    for j, b in enumerate(bgs):
        if j: add("whoosh" if bgs[j - 1]["kind"] != b["kind"] else "swish", b["at"] - 0.1)
    AMB = {"n_quarto": "night", "n_praia": "wind", "n_banco": "crowd", "n_sala": "room", "raios": "room", "lousa": "room", "escritorio": "clock", "palco": "drone", "tribunal": "room", "estudio": "room"}
    ends = [b["at"] for b in bgs[1:]] + [dur]
    for b, e in zip(bgs, ends):
        add("amb", b["at"], d=round(e - b["at"], 3), a=AMB.get(b["kind"], "room"))
    fx = [e for e in fx if e["t"] >= 0 or e["k"] == "amb"]
    fx.sort(key=lambda x: x["t"])
    return fx


import os; os.makedirs("video/src/data", exist_ok=True)
for n in sys.argv[1:] or ["youtube", "tiktok"]: build(n)
