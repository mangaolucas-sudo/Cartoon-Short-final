"""EP "Encomenda presa": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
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
        if w["w"].startswith("R$ 150"): w["w"] = "R$ 150."
        if n == "calma" and prev == "r150": w["w"] = "Calma,"
        if n == "tennis": w["w"] = w["w"].replace("Tennis", "tênis")
        if n == "correios": w["w"] = w["w"].replace("correios", "Correios")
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
        t = at("ela clicou")
        scene("s4", t, [(t, "n_casa", 0)], clicou=t, pagou=at("pagou", t), tranquila=at("ficou tranquila", t))
        t = at("no dia seguinte outra")
        scene("s5", t, [(t, "n_casa", 1)], frete=at("agora faltava", t), mais=at("mais r$150", t))
        t = at("calma que o bento")
        scene("s6", t, [(t, "raios", 0)], bento=at("bento", t))
        t = at("isso e o golpe")
        scene("s7", t, [(t, "lousa", 0)])
        t = at("os correios nao cobram")
        scene("s9", t, [(t, "tribunal", 0), (at("ou no whatsapp", t), "tribunal", 1)], link=at("link", t), zap=at("ou no whatsapp", t))
        t = at("abre o site")
        scene("s10", t, [(t, "lousa", 0), (at("digita o codigo", t), "lousa", 2), (at("la nao tem", t), "raios", 0)],
              abre=t, digita=at("digita o codigo", t), nada=at("la nao tem", t), golpe=at("e golpe", t))
        t = at("no dia seguinte o celular")
        v = at("vibrou", t)
        scene("s14", t, [(t, "n_casa", 0)], vibrou=v, presa=round(v + 0.6, 3))
        return finish(name, sc, words, dur)
    if tt:
        t = at("a carla comprou")
        scene("s2", t, [(t, "n_casa", 1)], natal=at("pro natal", t), sms=at("chegou um sms", t))
    t = at("sua encomenda esta retida")
    scene("s3", t, [(t, "n_casa", 2)], retida=at("retida", t), pague=at("pague a taxa", t), volta=at("ou ela volta", t))
    t = at("tinha logo")
    scene("s4", t, [(t, "n_casa", 0)], hoje=at("so hoje", t), clicou=at("ela clicou", t), pagou=at("pagou", t), tranquila=at("ficou tranquila", t))
    t = at("no dia seguinte outra")
    scene("s5", t, [(t, "n_casa", 1)], frete=at("agora faltava", t), mais=at("mais r$150", t))
    t = at("calma que o bento")
    scene("s6", t, [(t, "raios", 0)], bento=at("bento", t))
    t = at("isso e o golpe")
    scene("s7", t, [(t, "lousa", 0), (at("o link leva", t), "escritorio", 0)], link=at("o link leva", t), falso=at("site falso", t))
    t = at("e o codigo de rastreio")
    scene("s8", t, [(t, "raios", 1)], inventado=at("inventado", t))
    t = at("os correios nao cobram")
    scene("s9", t, [(t, "tribunal", 0), (at("ou no whatsapp", t), "tribunal", 1)], link=at("link", t), zap=at("ou no whatsapp", t))
    t = at("entao antes")
    scene("s10", t, [(t, "escritorio", 2), (at("abre o site", t), "lousa", 0), (at("digita o codigo", t), "lousa", 2), (at("la nao tem", t), "raios", 0)],
          abre=at("abre o site", t), digita=at("digita o codigo", t), nada=at("la nao tem", t), golpe=at("e golpe", t))
    t = at("ja pagou")
    scene("s11", t, [(t, "raios", 2), (at("e faz o boletim", t), "tribunal", 2)], liga=at("liga pro banco", t), med=at("pede o med", t), bo=at("faz o boletim", t))
    t = at("e o tenis")
    scene("s12", t, [(t, "n_casa", 2)], chegou=at("chegou dois dias", t), sem=at("sem taxa", t))
    t = at("manda esse")
    scene("s13", t, [(t, "estudio", 0), (at("e segue", t), "estudio", 1)], segue=at("e segue", t))
    t = at("no dia seguinte o celular")
    scene("s14", t, [(t, "n_casa", 0)], vibrou=at("vibrou", t), presa=at("sua encomenda esta presa", t))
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
        if k == "s1": add("blip", 0.0, n=2); add("buzz", 0.05); add("impact", 0.1); add("kachunk", 0.2); add("hmpf", 0.4)
        if k == "s2": add("pop", s0 + 0.1); add("chime", c["natal"]); add("buzz", c["sms"]); add("blip", c["sms"] + 0.05, n=2)
        if k == "s3": add("pop", s0 + 0.1); add("kachunk", c["retida"]); add("click", c["retida"] + 0.25); add("pop", c["pague"]); add("swish", c["volta"]); add("womp", c["volta"] + 0.1)
        if k == "s4":
            add("pop", s0 + 0.1); add("alarm", c["hoje"], d=0.8); add("click", c["clicou"])
            for j in range(6): add("tick", c["clicou"] + 0.05 + j * 0.06, g=-4)
            add("register", c["pagou"]); [add("whoosh_s", c["pagou"] + 0.1 + j * 0.17) for j in range(3)]; add("chime", c["tranquila"])
        if k == "s5":
            for j in range(2): add("flip", s0 + j * 0.25)
            add("buzz", s0 + 0.15); add("pop", c["frete"]); add("register", c["mais"]); add("register", c["mais"] + 0.2); add("impact", c["mais"] + 0.47)
        if k == "s6": add("tada", c["bento"])
        if k == "s7": add("kachunk", s0 + 0.2); add("click", s0 + 0.4); add("pop", c["link"]); add("swish", c["falso"]); add("buzz", c["falso"] + 0.4)
        if k == "s8":
            for j in range(12): add("tick", s0 + 0.05 + j * 0.065, g=-3)
            add("stamp", c["inventado"])
        if k == "s9": add("pop", s0 + 0.1); add("buzz", c["link"] + 0.13); add("pop", c["zap"]); add("buzz", c["zap"] + 0.13)
        if k == "s10":
            add("pop", c["abre"])
            for j in range(13): add("tick", c["digita"] + j * 0.075, g=-2)
            add("ding", c["nada"]); add("chime", c["nada"] + 0.1); add("buzz", c["golpe"])
        if k == "s11":
            for j, kk in enumerate(k2 for k2 in ("liga", "med", "bo") if k2 in c): add("pop", c[kk]); add("blip", c[kk] + 0.05, n=j * 2)
        if k == "s12":
            q["steps"] = [round(s0 + 0.1 + j * 0.2, 3) for j in range(4)]
            for t in q["steps"]: add("step", t)
            add("paper", c["chegou"] + 0.2); add("tada", c["chegou"] + 0.4); add("ding", c["sem"])
        if k == "s13":
            add("pop", s0 + 0.1)
            if "segue" in c: q["tap"] = round(c["segue"] + 0.4, 3); add("click", q["tap"]); add("chime", q["tap"] + 0.1)
        if k == "s14": add("buzz", c["vibrou"]); add("buzz", c["vibrou"] + 0.4); add("impact", c["presa"])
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
