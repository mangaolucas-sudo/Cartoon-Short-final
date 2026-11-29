"""EP "13º salário": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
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
        if n == "seia": w["w"] = w["w"].replace("seia", "ceia")
        if n == "contracheque": w["w"] = w["w"].replace("Contracheque", "contracheque")
        if n == "natal": w["w"] = w["w"].replace("natal", "Natal")
        if n == "vento": w["w"] = w["w"].replace("vento", "Bento"); n = "bento"
        if n == "um" and prev == "com" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "rh": w["w"] = "o"
        if n == "bento": w["w"] = w["w"].replace("bento", "Bento")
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
    tt = name == "tiktok"
    sc = []

    def scene(sid, start, bg, **cues):
        sc.append({"id": sid, "start": start, "cues": cues, "bg": bg})

    if not tt:
        return build_yt(name, words, dur, at)
    # HISTÓRIA (cenário novo) — bg "n_*" só serve para ambiência/whoosh
    scene("s1", 0.0, [(0.0, "n_sala", 0)], calma=at("calma"), patrao=at("nao foi o patrao"))
    t = at("o marcos ganha")
    scene("s2", t, [(t, "n_escritorio", 0)], nov=at("em novembro", t), p1=at("2.500", t), redondo=at("redondinho", t))
    t = at("ai ele ja fez")
    scene("s3", t, [(t, "n_rua", 0)], dez=at("em dezembro", t), presente=at("presente", t), viagem=at("viagem", t), ceia=at("ceia de natal", t))
    t = at("so que no dia")
    scene("s4", t, [(t, "n_sala", 1)], n1998=at("1.998", t), menos=at("500 reais a menos", t))
    t = at("ele foi direto")
    scene("s5", t, [(t, "n_rh", 0)], erro=at("erro ou golpe", t))
    # LEI (estilo original)
    t = at("calma que o bento")
    scene("s6", t, [(t, "raios", 0)], bento=at("bento", t))
    t = at("a primeira parcela vem")
    scene("s7", t, [(t, "lousa", 0), (at("e metade", t), "lousa", 1), (at("mas o inss", t), "escritorio", 0), (at("e esse desconto", t), "escritorio", 1)],
          inss=at("mas o inss", t), segunda=at("na segunda parcela", t))
    t = at("por isso ela")
    scene("s8", t, [(t, "raios", 1)], erro=at("nao e erro", t), regra=at("a regra", t))
    t = at("mas presta")
    scene("s9", t, [(t, "palco", 0), (at("porque aqui", t), "palco", 2)], atrasar=at("nao pode atrasar", t))
    t = at("a primeira parcela tinha")
    scene("s10", t, [(t, "lousa", 2), (at("a segunda ate", t), "lousa", 0), (at("esse ano", t), "escritorio", 1), (at("o certo", t), "raios", 2)],
          seg=at("a segunda ate", t), domingo=at("domingo", t), sexta=at("sexta", t))
    t = at("se a empresa deixou")
    scene("s11", t, [(t, "tribunal", 0), (at("e atraso", t), "tribunal", 1)], atrasou=at("ela atrasou", t), multa=at("multa", t))
    t = at("entao se o seu")
    scene("s12", t, [(t, "raios", 0), (at("guarda o", t), "escritorio", 2), (at("denuncia", t), "tribunal", 2)],
          rh=at("fala com o rh", t), cc=at("guarda o contracheque", t), mt=at("denuncia", t))
    t = at("e planeja")
    scene("s13", t, [(t, "n_sala", 2)], cheio=at("nao com o salario", t))
    t = at("manda esse")
    scene("s14", t, [(t, "estudio", 0), (at("e segue", t), "estudio", 1)], segue=at("e segue", t))
    t = at("no dia 18 o marcos")
    scene("s15", t, [(t, "n_sala", 0)], abriu=at("abriu", t), menor=at("veio menor de novo", t))

    finish(name, sc, words, dur)


def build_yt(name, words, dur, at):
    sc = []

    def scene(sid, start, bg, **cues):
        sc.append({"id": sid, "start": start, "cues": cues, "bg": bg})
    scene("s1", 0.0, [(0.0, "n_sala", 0)], patrao=at("nao foi o patrao"))
    t = at("o marcos ganha")
    scene("s2", t, [(t, "n_escritorio", 0)], nov=at("a primeira parcela veio", t), p1=at("2.500", t))
    t = at("a segunda", t)
    n = at("1.998", t)
    scene("s4", t, [(t, "n_sala", 1)], n1998=n, menos=round(n + 0.8, 3))
    t = at("calma que o bento")
    scene("s6", t, [(t, "raios", 0)], bento=at("bento", t))
    t = at("a primeira parcela vem")
    scene("s7", t, [(t, "lousa", 0), (at("o inss", t), "escritorio", 0), (at("sai todo", t), "escritorio", 1)],
          inss=at("o inss", t), segunda=at("na segunda", t))
    t = at("por isso ela")
    scene("s8", t, [(t, "raios", 1)], regra=at("menor", t), erro=at("mas tem prazo", t))
    t = at("primeira ate")
    scene("s10", t, [(t, "lousa", 2), (at("segunda ate", t), "lousa", 0), (at("esse ano", t), "raios", 2)],
          seg=at("segunda ate", t), domingo=at("esse ano", t), sexta=at("sexta", t))
    t = at("nao caiu")
    scene("s12", t, [(t, "raios", 0), (at("e se nao", t), "tribunal", 2)], rh=at("fala com", t), mt=at("ministerio", t))
    t = at("manda pra quem")
    scene("s14", t, [(t, "estudio", 0)])
    t = at("no dia 18 o marcos")
    scene("s15", t, [(t, "n_sala", 0)], abriu=at("abriu", t), menor=at("veio menor de novo", t))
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
    duck = next(([s["start"], sc[i + 1]["start"]] for i, s in enumerate(sc) if s["id"] == "s9"), None)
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
        c, s0 = s["cues"], s["start"]
        end = sc[i + 1]["start"] if i + 1 < len(sc) else dur
        q = s["seq"] = {}
        k = s["id"]
        if k == "s1": add("ding", 0.0); add("womp", 0.1); add("impact", 0.1); add("boing", 0.15); [add("pop", c[kk]) for kk in ("calma", "patrao") if kk in c]
        if k == "s2": add("paper", s0 + 0.05); add("ding", c["nov"]); add("register", c["p1"]); ("redondo" in c) and (add("cheer", c["redondo"], d=1.4), add("confetti", c["redondo"]))
        if k == "s3":
            q["steps"] = [round(s0 + 0.1 + j * 0.22, 3) for j in range(4)]
            for t in q["steps"]: add("step", t)
            add("chime", c["dez"])
            for kk in ("presente", "viagem", "ceia"): add("pop", c[kk]); add("register", c[kk] + 0.08)
        if k == "s4": add("blip", s0 + 0.2, n=2); add("buzz", c["n1998"]); add("impact", c["n1998"]); add("womp", c["menos"]); add("stamp", c["menos"] + 0.15)
        if k == "s5":
            q["steps"] = [round(s0 + 0.1 + j * 0.2, 3) for j in range(4)]
            for t in q["steps"]: add("step", t)
            add("hmpf", c["erro"]); add("thud", c["erro"] + 0.05)
        if k == "s6": add("tada", c["bento"])
        if k == "s7": add("pop", s0 + 0.1); add("ding", s0 + 0.5); add("pop", c["inss"]); add("thud", c["segunda"]); add("register", c["segunda"] + 0.15)
        if k == "s8": add("pop", s0 + 0.1); add("stamp", c["regra"])
        if k == "s9": add("heartbeat", s0, d=end - s0); add("tick", c["atrasar"]); add("riser", end - 1.0, d=1.0)
        if k == "s10":
            add("pop", s0 + 0.1); add("ding", s0 + 0.45); add("flip", c["seg"]); add("buzz", c["domingo"]); add("flip", c["sexta"]); add("ding", c["sexta"] + 0.2)
        if k == "s11":
            add("stamp", c["atrasou"])
            q["gavel"] = [round(c["multa"] + 0.25, 3), round(c["multa"] + 0.6, 3)]
            for t in q["gavel"]: add("gavel", t)
        if k == "s12":
            for j, kk in enumerate(k2 for k2 in ("rh", "cc", "mt") if k2 in c): add("pop", c[kk]); add("blip", c[kk] + 0.05, n=j * 2)
        if k == "s13": add("chime", s0 + 0.2); add("pen", c["cheio"], d=0.5); add("ding", c["cheio"] + 0.3)
        if k == "s14":
            add("pop", s0 + 0.1)
            if "segue" in c: q["tap"] = round(c["segue"] + 0.4, 3); add("click", q["tap"]); add("chime", q["tap"] + 0.1)
        if k == "s15":
            q["steps"] = [round(s0 + 0.1 + j * 0.22, 3) for j in range(4)]
            for t in q["steps"]: add("step", t)
            add("blip", c["abriu"], n=2); add("buzz", c["menor"])
    for j, b in enumerate(bgs):
        if j: add("whoosh" if bgs[j - 1]["kind"] != b["kind"] else "swish", b["at"] - 0.1)
    AMB = {"n_sala": "room", "n_escritorio": "clock", "n_rua": "crowd", "n_rh": "hum", "raios": "room", "lousa": "room",
           "escritorio": "clock", "palco": "drone", "tribunal": "room", "estudio": "room"}
    ends = [b["at"] for b in bgs[1:]] + [dur]
    for b, e in zip(bgs, ends):
        add("amb", b["at"], d=round(e - b["at"], 3), a=AMB.get(b["kind"], "room"))
    fx.sort(key=lambda x: x["t"])
    return fx


import os; os.makedirs("video/src/data", exist_ok=True)
for n in sys.argv[1:] or ["youtube", "tiktok"]: build(n)
