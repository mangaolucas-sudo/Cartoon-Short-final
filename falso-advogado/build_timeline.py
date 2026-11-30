"""EP "Falso advogado": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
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
        if out and w["w"][:1] == "," and out[-1]["w"][-1:].isdigit() and norm(w["w"]).isdigit():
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
        if n == "pedirao": w["w"] = "pediram"
        if n == "um" and prev == "era": w["w"] = "o"
        if n == "justica": w["w"] = w["w"].replace("justiça", "Justiça")
        if n == "ganha" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "18": w["w"] = "ganha:"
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
    scene("s1", 0.0, [(0.0, "n_cozinha", 0)], taxa=at("so falta pagar"))
    if tt:
        t = at("o seu antonio tinha")
        scene("s2", t, [(t, "n_varanda", 0)], anos=at("dois anos", t))
        t = at("numa terca")
        scene("s3", t, [(t, "n_cozinha", 1)], foto=at("foto do advogado", t), nome=at("nome do escritorio", t), numero=at("e o numero", t), certinho=at("certinho", t))
        t = at("parabens")
        scene("s4", t, [(t, "n_cozinha", 2)], valor=at("18 mil reais", t), liberar=at("pra liberar", t))
    if not tt:
        t = at("liberar")
        scene("s4", t, [(t, "n_cozinha", 2)], liberar=t)
    t = at("ele pagou na hora")
    scene("s5", t, [(t, "n_cozinha", 0)], seguinte=at("no dia seguinte", t), imposto=at("agora era", t))
    if not tt:
        t = at("calma que o bento")
        scene("s7", t, [(t, "tribunal", 0)], bento=at("bento", t))
        t = at("isso e o golpe")
        scene("s8", t, [(t, "palco", 0)])
        t = at("so que o dinheiro")
        scene("s11", t, [(t, "tribunal", 1), (at("ninguem cobra", t), "raios", 2)], ninguem=at("ninguem cobra", t))
        t = at("recebeu essa")
        scene("s12", t, [(t, "escritorio", 2), (at("liga", t), "lousa", 0)], liga=at("liga", t))
        t = at("no dia seguinte o celular")
        v = at("vibrou", t)
        scene("s15", t, [(t, "n_cozinha", 0)], vibrou=v, saiu=round(v + 0.6, 3))
        return finish(name, sc, words, dur)
    t = at("ai ele ligou")
    scene("s6", t, [(t, "n_escritorio", 0)], nem=at("nem sabia", t))
    t = at("calma que o bento")
    scene("s7", t, [(t, "tribunal", 0)], bento=at("bento", t))
    t = at("isso e o golpe")
    scene("s8", t, [(t, "palco", 0)])
    t = at("o processo e publico")
    scene("s9", t, [(t, "lousa", 0), (at("e ate o nome", t), "lousa", 1)], sabe=at("sabe o numero", t), numero=at("o numero", t), nome=at("o seu nome", t), adv=at("e ate o nome", t))
    t = at("ele copia")
    scene("s10", t, [(t, "escritorio", 0)], cria=at("cria um whatsapp", t))
    t = at("so que o dinheiro")
    scene("s11", t, [(t, "tribunal", 1), (at("ninguem cobra", t), "raios", 2)], ninguem=at("ninguem cobra", t))
    t = at("recebeu essa")
    scene("s12", t, [(t, "escritorio", 2), (at("nunca no numero", t), "raios", 0)],
          liga=at("liga pro seu", t), nunca=at("nunca no numero", t))
    t = at("ja pagou")
    scene("s13", t, [(t, "raios", 1), (at("faz o boletim", t), "tribunal", 2)], liga=at("liga pro banco", t), med=at("pede o med", t), bo=at("faz o boletim", t), avisa=at("avisa o seu", t))
    t = at("manda esse")
    scene("s14", t, [(t, "palco", 2), (at("e segue", t), "estudio", 1)], segue=at("e segue", t))
    t = at("no dia seguinte o celular")
    scene("s15", t, [(t, "n_cozinha", 0)], vibrou=at("vibrou", t), saiu=at("o processo saiu", t))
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
        if k == "s1": add("blip", 0.0, n=2); add("ding", 0.1); add("register", 0.12); add("cheer", 0.2, d=0.8); add("buzz", c["taxa"]); add("hmpf", c["taxa"] + 0.2)
        if k == "s2": add("paper", s0 + 0.1); [add("flip", c["anos"] + j * 0.33) for j in range(3)]; add("womp", c["anos"] + 0.9)
        if k == "s3":
            add("buzz", s0); add("blip", s0 + 0.1, n=2)
            for kk in ("foto", "nome", "numero"): add("pop", c[kk]); add("ding", c[kk] + 0.05)
            add("chime", c["certinho"])
        if k == "s4": add("pop", s0 + 0.1); add("stamp", s0 + 0.3); add("cheer", c["valor"], d=1.2); [add("clink", c["valor"] + 0.1 + j * 0.12) for j in range(6)]; add("pop", c["liberar"]); add("buzz", c["liberar"] + 0.1)
        if k == "s5":
            for j in range(6): add("tick", s0 + 0.05 + j * 0.06, g=-4)
            add("register", s0 + 0.5); [add("whoosh_s", s0 + 0.55 + j * 0.17) for j in range(3)]
            add("flip", c["seguinte"]); add("register", c["imposto"]); add("register", c["imposto"] + 0.2); add("impact", c["imposto"] + 0.4)
        if k == "s6": [add("blip", s0 + 0.1 + j * 0.35, n=j) for j in range(3)]; add("boing", c["nem"]); add("hmpf", c["nem"] + 0.2)
        if k == "s7": add("tada", c["bento"])
        if k == "s8": add("pop", s0 + 0.1); add("swish", s0 + 0.53); add("thud", s0 + 1.0); add("alarm", s0 + 1.0, d=0.8)
        if k == "s9":
            add("pop", s0 + 0.1)
            for kk in ("numero", "nome", "adv"): add("pop", c[kk]); add("blip", c[kk] + 0.05, n=2)
        if k == "s10": add("pop", s0 + 0.1); add("whoosh_s", s0 + 0.27); add("pop", s0 + 0.8); add("buzz", c["cria"])
        if k == "s11": add("pop", s0 + 0.1); add("whoosh_s", s0 + 0.3); add("ding", s0 + 1.0); add("pop", c["ninguem"]); add("buzz", c["ninguem"] + 0.17)
        if k == "s12": add("pop", s0 + 0.1); add("ding", c["liga"]); [add("blip", c["liga"] + 0.4 + j * 0.3, n=j) for j in range(3)]; add("buzz", c["nunca"])
        if k == "s13":
            for j, kk in enumerate(k2 for k2 in ("liga", "med", "bo", "avisa") if k2 in c): add("pop", c[kk]); add("blip", c[kk] + 0.05, n=j * 2)
        if k == "s14":
            add("pop", s0 + 0.1)
            if "segue" in c: q["tap"] = round(c["segue"] + 0.4, 3); add("click", q["tap"]); add("chime", q["tap"] + 0.1)
        if k == "s15": add("buzz", c["vibrou"]); add("buzz", c["vibrou"] + 0.4); add("ding", c["saiu"]); add("register", c["saiu"] + 0.05)
    for j, b in enumerate(bgs):
        if j: add("whoosh" if bgs[j - 1]["kind"] != b["kind"] else "swish", b["at"] - 0.1)
    AMB = {"n_cozinha": "room", "n_varanda": "wind", "n_escritorio": "clock", "raios": "room", "lousa": "room", "escritorio": "clock", "palco": "drone", "tribunal": "room", "estudio": "room"}
    ends = [b["at"] for b in bgs[1:]] + [dur]
    for b, e in zip(bgs, ends):
        add("amb", b["at"], d=round(e - b["at"], 3), a=AMB.get(b["kind"], "room"))
    fx = [e for e in fx if e["t"] >= 0 or e["k"] == "amb"]
    fx.sort(key=lambda x: x["t"])
    return fx


import os; os.makedirs("video/src/data", exist_ok=True)
for n in sys.argv[1:] or ["youtube", "tiktok"]: build(n)
