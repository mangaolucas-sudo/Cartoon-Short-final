"""EP "Dois milhões por engano": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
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
        if n == "vento": w["w"] = w["w"].replace("vento", "Bento"); n = "bento"
        if n == "bento": w["w"] = w["w"].replace("bento", "Bento")
        if n == "cairam" and i == 0: w["w"] = "Caíram"
        if n == "pix": w["w"] = w["w"].replace("PIX", "Pix")
        if n == "conta" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "devolveria": w["w"] = "conta,"; out[i + 1]["w"] = "devolveria?"
        if n == "a" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "vida" and prev == "coisa": w["w"] = ""; out[i + 1]["w"] = "havida"
        if n == "tudo" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "corrigido": w["w"] = "tudo,"; out[i + 1]["w"] = "corrigido."
        if n == "conta" and prev == "bento" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "primeiro": w["w"] = "conta."
        if n == "primeiro" and prev == "conta": w["w"] = "Primeiro,"
        if n == "a" and i + 1 < len(out) and norm(out[i + 1]["w"]) in ("forca", "vida") and prev in ("alguem", "juntou", "dinheiro"): w["w"] = "à" if norm(out[i + 1]["w"]) == "forca" else "a"
        if n == "dentro" and prev == "morando": w["w"] = "dentro?"
        if n == "achou" and prev == "dentro": w["w"] = "Achou"
        if n == "200" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "mas": w["w"] = "200."; out[i + 1]["w"] = "Mas"
        if n == "saio" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "calma": w["w"] = "saio."; out[i + 1]["w"] = "Calma,"
        if n == "o" and prev == "dentro": w["w"] = "O"
        if n == "conta" and prev == "bento" and i + 1 < len(out) and norm(out[i + 1]["w"]) in ("ai", "e"): w["w"] = "Contaê."; out[i + 1]["drop"] = True
        if n == "conta" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "e": w["w"] = "Contaê."; out[i + 1]["drop"] = True
        if n == "pix": w["w"] = w["w"].replace("PIX", "Pix")
        if n == "bento": w["w"] = w["w"].replace("bento", "Bento")
    out = [w for w in out if not w.get("drop") and w["w"] != ""]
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
    scene("s1", 0.0, [(0.0, "n_cozinha", 0)], punch=[0.07])
    if not tt:
        t = at("o toninho")
        px = at("recebido", t) - 0.25
        scene("s2", t, [(t, "n_cozinha", 1)], punch=[px], apitou=at("apitou", t), pix=px)
        t = at("dia 1")
        scene("s4", t, [(t, "n_cozinha", 0)])
        t = at("dia 2")
        scene("s5", t, [(t, "n_cozinha", 1)], pizza=at("a janta", t))
        t = at("uma semana")
        scene("s7", t, [(t, "n_cozinha", 0)])
        t = at("ele deu entrada")
        scene("s9", t, [(t, "n_carro", 0), (at("e fechou", t), "n_agencia", 0)], viagem=at("e fechou", t))
        t = at("no oitavo")
        bl = at("bloqueada", t); it = at("chegou uma", t)
        scene("s10", t, [(t, "n_cozinha", 2)], punch=[bl, it], bloqueada=bl, intimacao=it)
        t = at("calma que o bento")
        scene("s11", t, [(t, "n_cozinha", 0)])
        t = at("ficar com ele")
        cr = at("e crime", t)
        scene("s13", t, [(t, "n_cozinha", 2)], punch=[cr], aprop=at("apropriacao", t))
        t = at("e voce")
        cs = at("se caissem", t)
        scene("s18", t, [(t, "n_cozinha", 1)], punch=[cs], caissem=cs)
        return finish(name, sc, words, dur)
    t = at("o toninho")
    px = at("recebido", t) - 0.25
    scene("s2", t, [(t, "n_cozinha", 1)], punch=[px], apitou=at("apitou", t), pix=px)
    t = at("ele olhou")
    scene("s3", t, [(t, "n_cozinha", 2)])
    t = at("dia 1")
    scene("s4", t, [(t, "n_cozinha", 0)])
    t = at("dia 2")
    scene("s5", t, [(t, "n_cozinha", 1)], pizza=at("a janta", t))
    t = at("dia 3")
    scene("s6", t, [(t, "n_cozinha", 2)], disney=at("a filha", t))
    t = at("uma semana")
    scene("s7", t, [(t, "n_cozinha", 0)], sonhar=at("comecou a sonhar", t), casa=at("casa nova", t), carro=at("carro zero", t), aluguel=at("sair do", t))
    t = at("a esposa avisou")
    scene("s8", t, [(t, "n_cozinha", 1)], respondeu=at("ele respondeu", t))
    t = at("ele deu entrada")
    scene("s9", t, [(t, "n_carro", 0), (at("e fechou", t), "n_agencia", 0)], viagem=at("e fechou", t))
    t = at("no oitavo")
    bl = at("bloqueada", t); it = at("chegou uma", t)
    scene("s10", t, [(t, "n_cozinha", 2)], punch=[bl, it], bloqueada=bl, intimacao=it)
    t = at("calma que o bento")
    scene("s11", t, [(t, "n_cozinha", 0)])
    t = at("dinheiro que cai")
    scene("s12", t, [(t, "n_cozinha", 1)])
    t = at("ficar com ele")
    cr = at("e crime", t)
    scene("s13", t, [(t, "n_cozinha", 2)], punch=[cr], aprop=at("apropriacao", t))
    t = at("e quem recebeu")
    scene("s14", t, [(t, "n_cozinha", 0)], gastou=at("gastou", t))
    t = at("o certo")
    scene("s15", t, [(t, "n_cozinha", 1)], devolver=at("e devolver", t))
    t = at("e agora")
    scene("s16", t, [(t, "n_cozinha", 2)], punch=[at("milhoes", t)], carro=at("carro", t), viagem=at("viagem", t), milhoes=at("os 2", t))
    t = at("manda pra")
    scene("s17", t, [(t, "n_cozinha", 0)], segue=at("e segue", t))
    t = at("e voce")
    cs = at("se caissem", t)
    scene("s18", t, [(t, "n_cozinha", 1)], punch=[cs], caissem=cs)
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
    global SHOTS, WORDS
    SHOTS = make_shots(sc, dur)
    WORDS = words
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
        if k == "s1": add("blip", 0.0, n=2); add("impact", 0.07); add("cheer", 0.1, d=0.8)
        if k == "s2": [add("clink", s0 + 0.2 + j * 0.4) for j in range(3)]; add("buzz", c["apitou"]); add("blip", c["apitou"] + 0.05, n=2); add("register", c["pix"]); add("impact", c["pix"] + 0.05)
        if k == "s3": add("pop", s0 + 0.13)
        if k == "s4": add("stamp", s0); add("tick", s0 + 0.6); add("tick", s0 + 1.0)
        if k == "s5": add("stamp", s0); add("pop", c["pizza"]); add("ding", c["pizza"] + 0.1)
        if k == "s6": add("stamp", s0); add("pop", c["disney"]); add("chime", c["disney"] + 0.15)
        if k == "s7": add("stamp", s0); [add("pop", c[kk]) for kk in ("casa", "carro", "aluguel")]; add("chime", c["sonhar"])
        if k == "s8": add("pop", s0 + 0.13); add("hmpf", s0 + 0.3); add("pop", c["respondeu"])
        if k == "s9": add("whoosh", s0); add("pen", s0 + 0.3, d=0.6); add("register", s0 + 0.9); add("whoosh", c["viagem"] - 0.1); add("register", c["viagem"] + 0.3)
        if k == "s10": add("stamp", s0); add("buzz", c["bloqueada"]); add("impact", c["bloqueada"]); add("alarm", c["bloqueada"] + 0.05, d=0.6); add("thud", c["intimacao"] - 0.2); add("thud", c["intimacao"]); add("impact", c["intimacao"] + 0.1)
        if k == "s11": q["steps"] = [round(s0 + 0.05 + j * 0.15, 3) for j in range(4)]; [add("step", tt_) for tt_ in q["steps"]]; add("tada", s0 + 0.6)
        if k == "s12": add("pop", s0 + 0.1); add("buzz", s0 + 0.4)
        if k == "s13": add("paper", c["aprop"]); add("ding", c["aprop"] + 0.3)
        if k == "s14": add("paper", s0 + 0.1); add("register", s0 + 0.8); add("buzz", c["gastou"])
        if k == "s15": add("pop", s0 + 0.1); add("whoosh_s", c["devolver"]); add("chime", c["devolver"] + 0.4)
        if k == "s16": [add("register", c[kk]) for kk in ("carro", "viagem")]; add("impact", c["milhoes"]); add("womp", c["milhoes"] + 0.2)
        if k == "s17":
            add("pop", s0 + 0.1)
            if "segue" in c: q["tap"] = round(c["segue"] + 0.4, 3); add("click", q["tap"]); add("chime", q["tap"] + 0.1)
        if k == "s18": add("blip", s0 + 0.2, n=2); add("register", c["caissem"]); add("impact", c["caissem"])
    # carimbos na tela (GOLPE! / CRIME!)
    for w in WORDS:
        if norm(w["w"]) in ("golpe", "crime"):
            add("stamp", w["s"]); add("impact", w["s"] + 0.02); add("alarm", w["s"] + 0.1, d=0.6)
    # trocas de plano (1–2 s) com swish
    for sh in SHOTS:
        if not sh.get("first"): add("swish", sh["at"] - 0.03)
    for j, b in enumerate(bgs):
        if j: add("whoosh" if bgs[j - 1]["kind"] != b["kind"] else "swish", b["at"] - 0.1)
    AMB = {"n_cozinha": "night", "n_carro": "hum", "n_agencia": "room", "raios": "room", "lousa": "room", "escritorio": "clock", "palco": "drone", "tribunal": "room", "estudio": "room"}
    ends = [b["at"] for b in bgs[1:]] + [dur]
    for b, e in zip(bgs, ends):
        add("amb", b["at"], d=round(e - b["at"], 3), a=AMB.get(b["kind"], "room"))
    fx = [e for e in fx if e["t"] >= 0 or e["k"] == "amb"]
    fx.sort(key=lambda x: x["t"])
    return fx


import os; os.makedirs("video/src/data", exist_ok=True)
for n in sys.argv[1:] or ["youtube", "tiktok"]: build(n)
