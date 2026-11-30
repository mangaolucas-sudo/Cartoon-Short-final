"""EP "Pix trocado": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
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
        if out and w["w"][:1] in ".," and norm(out[-1]["w"]).isdigit() and norm(w["w"]).isdigit():
            tail = w["w"]
            if norm(out[-1]["w"]) == "10" and norm(tail).startswith("962"): tail = "." + tail[1:]
            out[-1]["w"] += tail; out[-1]["e"] = w["e"]; continue
        out.append(w)
    for i, w in enumerate(out):
        n = norm(w["w"]); prev = norm(out[i - 1]["w"]) if i else ""
        if n == "ned": w["w"] = "MED" + ("." if i + 1 < len(out) and norm(out[i + 1]["w"]) == "no" else ",")
        if n == "seguinte" and prev == "dia": w["w"] = "seguinte,"
        if n == "disse": w["w"] = "diz"
        if n == "no" and prev in ("ned", "med"): w["w"] = "No"
        if n == "a" and prev == "seguinte" and w["w"] == "A": w["w"] = "a"
        if n == "olhe": w["w"] = "olha"
        if n == "prontar": w["w"] = "pra um tal"
        if n == "j" and i + 1 < len(out) and out[i + 1]["w"] == ".S.": w["w"] = "J.S."; w["e"] = out[i + 1]["e"]; out[i + 1]["drop"] = True
        if n == "mecamismo": w["w"] = "Mecanismo"
        if n == "jss": w["w"] = "J.S."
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


def build(name):
    words, dur = load(name)
    at = finder(words)
    sc = []

    def scene(sid, start, bg, **cues):
        sc.append({"id": sid, "start": start, "cues": cues, "bg": bg})
    tt = name == "tiktok"
    scene("s1", 0.0, [(0.0, "n_casa", 0)])
    if not tt:
        t = at("ela mandou")
        scene("s4", t, [(t, "n_casa", 0)], mandou=t, resp=at("esse pix nao caiu", t))
        t = at("o dinheiro foi")
        scene("s5", t, [(t, "n_casa", 1)], jss=at("j.s.", t))
        t = at("calma que o bento")
        scene("s6", t, [(t, "raios", 0)], bento=at("bento", t))
        t = at("isso e o golpe")
        scene("s7", t, [(t, "lousa", 0)], troca=at("trocado", t))
        t = at("o valor e o mesmo")
        scene("s8", t, [(t, "raios", 1)], muda=at("o que muda", t))
        t = at("antes de confirmar")
        scene("s9", t, [(t, "escritorio", 2), (at("olha o nome", t), "lousa", 0), (at("nao e o nome", t), "raios", 0)],
              nome=at("olha o nome", t), naoe=at("nao e o nome", t), cancela=at("cancela", t))
        t = at("ja pagou")
        scene("s10", t, [(t, "raios", 2)], liga=at("liga para", t), med=at("pede o med", t))
        t = at("no dia seguinte")
        scene("s13", t, [(t, "n_casa", 2)], pagar=at("foi pagar", t), nome=at("e o nome que", t))
        return finish(name, sc, words, dur)
    t = at("a julia achou")
    if tt:
        scene("s2", t, [(t, "n_casa", 1)], n400=at("400", t), desconto=at("com desconto", t))
        t = at("copiou o codigo")
        scene("s3", t, [(t, "n_casa", 2)], pagou=at("pagou", t), comp=at("recebeu o comprovante", t), certinho=at("certinho", t))
        t = at("tres dias depois")
        scene("s4", t, [(t, "n_casa", 0)], nada=at("nada", t), mandou=at("ela mandou", t), resp=at("esse pix nao caiu", t))
        t = at("ela olhou de novo")
        scene("s5", t, [(t, "n_casa", 1)], jss=at("j.s.", t))
    t = at("calma que o bento")
    scene("s6", t, [(t, "raios", 0)], bento=at("bento", t))
    t = at("isso e o golpe")
    scene("s7", t, [(t, "lousa", 0), (at("um site falso", t), "escritorio", 0), (at("troca o codigo", t), "raios", 2)],
          site=at("um site falso", t), troca=at("troca o codigo", t))
    t = at("o valor e o mesmo")
    scene("s8", t, [(t, "raios", 1), (at("e a julia nao", t), "lousa", 1)], muda=at("o que muda", t), percebeu=at("e a julia nao", t))
    t = at("entao antes")
    scene("s9", t, [(t, "escritorio", 2), (at("olha o nome", t), "lousa", 0), (at("nao e o nome", t), "raios", 0)],
          nome=at("olha o nome", t), naoe=at("nao e o nome", t), cancela=at("cancela", t))
    t = at("ja pagou")
    scene("s10", t, [(t, "raios", 2), (at("o mecanismo", t), "escritorio", 1), (at("faz o boletim", t), "tribunal", 0)],
          liga=at("liga para", t), med=at("pede o med", t), mec=at("o mecanismo", t), bo=at("faz o boletim", t), avisa=at("avisa a loja", t))
    t = at("quanto mais rapido")
    scene("s11", t, [(t, "palco", 0)], volta=at("voltar", t))
    t = at("manda esse")
    scene("s12", t, [(t, "estudio", 0), (at("e segue", t), "estudio", 1)], segue=at("e segue", t))
    t = at("no dia seguinte")
    scene("s13", t, [(t, "n_casa", 2)], pagar=at("foi pagar", t), nome=at("e o nome que", t))
    finish(name, sc, words, dur)


def finish(name, sc, words, dur):
    for i, s in enumerate(sc):
        if i: s["start"] = max(0.0, s["start"] - LEAD)
        s["cues"] = {k: max(0.0, v - LEAD) for k, v in s["cues"].items()}
        s["bg"] = [{"at": (s["start"] if j == 0 else max(0.0, b[0] - LEAD)), "kind": b[1], "v": b[2]}
                   for j, b in enumerate(s["bg"])]
    frames = round(dur * FPS)
    bgs = [b for s in sc for b in s["bg"]]
    sfx = sequences(sc, bgs, dur)
    duck = next(([s["start"], sc[i + 1]["start"]] for i, s in enumerate(sc) if s["id"] == "none"), None)
    out = {"name": name, "fps": FPS, "duration": dur, "frames": frames, "scenes": sc, "sfx": sfx, "duck": duck,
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
        if k == "s1": add("blip", 0.0, n=2); add("buzz", 0.1); add("impact", 0.1); add("pop", 0.12); add("hmpf", 0.3)
        if k == "s2": add("pop", s0 + 0.1); add("ding", c["n400"]); add("register", c["desconto"])
        if k == "s3":
            for j in range(8): add("tick", s0 + 0.05 + j * 0.065, g=-4)
            add("click", s0 + 0.6); add("click", c["pagou"]); add("chime", c["pagou"] + 0.1); add("ding", c["comp"]); add("pop", c["certinho"])
        if k == "s4":
            for j in range(4): add("flip", s0 + j * 0.3)
            add("womp", c["nada"]); add("blip", c["mandou"], n=2); add("pop", c["mandou"] + 0.1); add("blip", c["resp"], n=0); add("buzz", c["resp"] + 0.05)
        if k == "s5": add("swish", s0 + 0.1); add("impact", c["jss"]); add("alarm", c["jss"] + 0.1, d=1.2)
        if k == "s6": add("tada", c["bento"])
        if k == "s7":
            for j in range(10): add("tick", s0 + 0.05 + j * 0.06, g=-4)
            add("boing", c["site"]); add("scratch", c["troca"]); add("alarm", c["troca"] + 0.1, d=0.8)
        if k == "s8": add("pop", s0 + 0.1); add("pop", s0 + 0.27); add("buzz", c["muda"]); add("ding", c["muda"] + 0.15); add("thud", c["percebeu"])
        if k == "s9": add("pop", s0 + 0.1); add("swish", c["nome"]); add("buzz", c["naoe"]); add("click", c["cancela"]); add("stamp", c["cancela"] + 0.15)
        if k == "s10":
            for j, kk in enumerate(("liga", "med", "bo", "avisa")): add("pop", c[kk]); add("blip", c[kk] + 0.05, n=j * 2)
        if k == "s11":
            for j in range(4): add("whoosh_s", s0 + 0.27 + j * 0.2)
            add("register", c["volta"]); add("chime", c["volta"] + 0.1)
        if k == "s12":
            add("pop", s0 + 0.1)
            if "segue" in c: q["tap"] = round(c["segue"] + 0.4, 3); add("click", q["tap"]); add("chime", q["tap"] + 0.1)
        if k == "s13":
            for j in range(8): add("tick", s0 + 0.05 + j * 0.065, g=-4)
            add("buzz", c["nome"]); add("impact", c["nome"])
    for j, b in enumerate(bgs):
        if j: add("whoosh" if bgs[j - 1]["kind"] != b["kind"] else "swish", b["at"] - 0.1)
    AMB = {"n_casa": "room", "raios": "room", "lousa": "room", "escritorio": "clock", "palco": "drone", "tribunal": "room", "estudio": "room"}
    ends = [b["at"] for b in bgs[1:]] + [dur]
    for b, e in zip(bgs, ends):
        add("amb", b["at"], d=round(e - b["at"], 3), a=AMB.get(b["kind"], "room"))
    fx = [e for e in fx if e["t"] >= 0 or e["k"] == "amb"]
    fx.sort(key=lambda x: x["t"])
    return fx


import os; os.makedirs("video/src/data", exist_ok=True)
for n in sys.argv[1:] or ["youtube", "tiktok"]: build(n)
