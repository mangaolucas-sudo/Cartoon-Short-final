"""EP "Mandava R$ 3 mil pra mãe": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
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
        if out and out[-1]["w"].endswith("$ ") and norm(w["w"]).isdigit():
            out[-1]["w"] += w["w"]; out[-1]["e"] = w["e"]; continue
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
        if n == "diz" and i + 2 < len(out) and norm(out[i + 1]["w"]) == "que" and norm(out[i + 2]["w"]) == "sem":
            w["w"] = "Disque"; w["e"] = out[i + 1]["e"]; out[i + 1]["drop"] = True; out[i + 2]["w"] = "100"
        if n == "hoje" and i == len(out) - 1: w["w"] = "hoje?"
        if n == "cartao" and prev == "o" and w["w"].endswith("?"): w["w"] = "cartão,"
        if n == "so" and prev == "cartao": w["w"] = "só"
        if n == "nada" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "todo": w["w"] = "nada."; out[i + 1]["w"] = "Todo"
        if n == "mes" and prev == "todo" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "mandava": w["w"] = "mês,"; out[i + 1]["w"] = "mandava"
        if n == "estatuto": w["w"] = "Estatuto"
        if n == "idosa" and prev == "pessoa" and i > 3 and norm(out[i - 3]["w"]) == "estatuto": w["w"] = "Idosa,"; out[i - 1]["w"] = "Pessoa"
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
    scene("s1", 0.0, [(0.0, "cozinha", 0)], punch=[0.07])
    if tt:
        t = at("o rafael mudou")
        scene("s2", t, [(t, "escritorio", 0)])
    t = at("todo mes")
    scene("s3", t, [(t, "escritorio", 0), (at("dona rosa", t), "casa", 0)], rosa=at("dona rosa", t))
    t = at("quem cuidava")
    scene("s4", t, [(t, "sala", 0)], claudio=at("o claudio", t))
    t = at("ele tinha")
    scene("s5", t, [(t, "sala", 1)], procuracao=at("procuracao", t))
    t = at("no natal")
    scene("s6", t, [(t, "natal", 0)], surpresa=at("surpresa", t))
    t = at("abriu a geladeira")
    ov = at("um ovo", t); lz = at("a luz", t)
    scene("s7", t, [(t, "cozinha", 1)], punch=[ov, lz], abriu=t + 0.15, ovo=ov, luz=lz)
    if tt:
        t = at("a mae falou")
        scene("s8", t, [(t, "cozinha", 2)], claudio=at("o claudio", t))
    t = at("na garagem")
    cz = at("carro zero", t)
    scene("s9", t, [(t, "garagem", 0)], punch=[cz], carro=cz)
    if tt:
        t = at("calma que")
        scene("s10", t, [(t, "cozinha", 0)])
    t = at("desviar")
    scene("s11", t, [(t, "cozinha", 1)], punch=[at("crime", t)])
    t = at("esta no")
    scene("s12", t, [(t, "cozinha", 2)], anos=at("1 a 4", t))
    if tt:
        t = at("e nao adianta")
        scene("s13", t, [(t, "cozinha", 0)], punch=[t + 0.05], familia=at("ser da familia", t))
        t = at("entao faz")
        scene("s14", t, [(t, "cartorio", 0)], cartorio=at("vai no cartorio", t), cancela=at("cancela", t))
        t = at("coloca o dinheiro")
        scene("s15", t, [(t, "banco", 0)], acesso=at("com acesso", t))
        t = at("e denuncia")
        scene("s16", t, [(t, "delegacia", 0)], disque=at("disque", t), delegacia=at("delegacia", t))
        t = at("o rafael fez")
        scene("s17", t, [(t, "cozinha", 1)], geladeira=at("e a geladeira", t))
        t = at("manda esse")
        scene("s18", t, [(t, "cozinha", 2)], segue=at("e segue", t))
    else:
        t = at("vai no cartorio")
        scene("s14", t, [(t, "cartorio", 0)], cartorio=t, cancela=at("cancela", t))
    t = at("no mes seguinte")
    em = at("me empresta", t)
    scene("s19", t, [(t, "cozinha", 0)], punch=[em], empresta=em)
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
        if k == "s1": add("blip", 0.0, n=2); add("impact", 0.07); add("womp", 0.3)
        if k == "s2": add("whoosh", s0); add("click", s0 + 0.5); add("click", s0 + 0.7)
        if k == "s3": [add("register", s0 + 0.2 + j * 0.27) for j in range(4)]; add("chime", c["rosa"])
        if k == "s4": add("pop", s0 + 0.13); add("hmpf", c["claudio"]); add("pop", c["claudio"])
        if k == "s5": add("clink", s0 + 0.2); add("paper", c["procuracao"]); add("pop", c["procuracao"])
        if k == "s6": add("stamp", s0); q["steps"] = [round(s0 + 0.1 + j * 0.2, 3) for j in range(4)]; [add("step", tt_) for tt_ in q["steps"]]; add("chime", c["surpresa"])
        if k == "s7": add("creak", c["abriu"]); add("impact", c["ovo"]); add("womp", c["ovo"] + 0.15); add("kachunk", c["luz"]); add("impact", c["luz"] + 0.05)
        if k == "s8": add("hmpf", c["claudio"])
        if k == "s9": add("whoosh", s0); add("impact", c["carro"]); add("cymbal", c["carro"] + 0.05)
        if k == "s10": q["steps"] = [round(s0 + 0.05 + j * 0.15, 3) for j in range(4)]; [add("step", tt_) for tt_ in q["steps"]]; add("tada", s0 + 0.6)
        if k == "s12": add("paper", s0 + 0.05); add("gavel", c["anos"])
        if k == "s13": add("impact", s0 + 0.05); add("paper", s0 + 0.2); add("buzz", c["familia"])
        if k == "s14":
            if c["cartorio"] > s0 + 0.2: add("pop", s0 + 0.1)
            add("paper", c["cartorio"]); add("stamp", c["cancela"]); add("thud", c["cancela"])
        if k == "s15": add("pop", s0 + 0.1); add("ding", c["acesso"])
        if k == "s16": add("pop", s0 + 0.1); [add("beep", c["disque"] + j * 0.17) for j in range(3)]; add("alarm", c["delegacia"], d=0.6)
        if k == "s17": add("stamp", s0); add("ding", s0 + 1.4); add("creak", c["geladeira"]); add("tada", c["geladeira"] + 0.2)
        if k == "s18":
            add("pop", s0 + 0.1)
            if "segue" in c: q["tap"] = round(c["segue"] + 0.4, 3); add("click", q["tap"]); add("chime", q["tap"] + 0.1)
        if k == "s19": [add("buzz", s0 + 0.2 + j * 0.6) for j in range(3)]; add("impact", c["empresta"]); add("womp", c["empresta"] + 0.2)
    # carimbos na tela (GOLPE! / CRIME!)
    for w in WORDS:
        if norm(w["w"]) in ("golpe", "crime"):
            add("stamp", w["s"]); add("impact", w["s"] + 0.02); add("alarm", w["s"] + 0.1, d=0.6)
    # trocas de plano (1–2 s) com swish
    for sh in SHOTS:
        if not sh.get("first"): add("swish", sh["at"] - 0.03)
    for j, b in enumerate(bgs):
        if j: add("whoosh" if bgs[j - 1]["kind"] != b["kind"] else "swish", b["at"] - 0.1)
    AMB = {"cozinha": "room", "escritorio": "clock", "casa": "wind", "natal": "night", "sala": "clock", "garagem": "hum", "cartorio": "room", "banco": "room", "delegacia": "wind", "raios": "room", "lousa": "room", "escritorio": "clock", "palco": "drone", "tribunal": "room", "estudio": "room"}
    ends = [b["at"] for b in bgs[1:]] + [dur]
    for b, e in zip(bgs, ends):
        add("amb", b["at"], d=round(e - b["at"], 3), a=AMB.get(b["kind"], "room"))
    fx = [e for e in fx if e["t"] >= 0 or e["k"] == "amb"]
    fx.sort(key=lambda x: x["t"])
    return fx


import os; os.makedirs("video/src/data", exist_ok=True)
for n in sys.argv[1:] or ["youtube", "tiktok"]: build(n)
