"""EP "Leilão ocupado": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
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
        if n == "emissao": w["w"] = "imissão"
        if n == "justica": w["w"] = w["w"].replace("justiça", "Justiça")
        if n == "leilao" and w["w"].startswith("L") and i and not out[i - 1]["w"].endswith("."): w["w"] = "l" + w["w"][1:]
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
    scene("s1", 0.0, [(0.0, "n_rua", 0)], punch=[0.07])
    if tt:
        t = at("o davi juntou")
        scene("s2", t, [(t, "n_apto", 0)])
    t = at("achou uma casa")
    a = at("arrematou", t)
    scene("s3", t, [(t, "n_apto", 1)], punch=[a], valia=at("valia", t), arrematou=a)
    if tt:
        t = at("comemorou")
        scene("s4", t, [(t, "n_rua", 1)])
    t = at("mas a chave")
    fe = at("a fechadura", t)
    scene("s5", t, [(t, "n_porta", 0)], punch=[fe], fechadura=fe)
    t = at("la de dentro")
    sa = at("daqui eu", t)
    scene("s6", t, [(t, "n_rua", 0)], punch=[sa], saio=sa)
    if not tt:
        t = at("calma que o bento")
        scene("s8", t, [(t, "n_rua", 1)])
        t = at("primeiro")
        cr = at("e crime", t)
        scene("s9", t, [(t, "n_rua", 0)], punch=[cr], crime=cr)
        t = at("leilao de banco tem")
        scene("s10", t, [(t, "n_forum", 0)], imissao=at("imissao", t))
        t = at("tres meses")
        oc = at("ocupada", t)
        scene("s17", t, [(t, "n_apto", 0)], punch=[oc], ocupada=oc)
        return finish(name, sc, words, dur)
    t = at("e ainda tinha")
    v = at("12 mil", t)
    scene("s7", t, [(t, "n_rua", 2)], punch=[v], v12=v, arrombar=at("o davi quis", t))
    t = at("calma que o bento")
    scene("s8", t, [(t, "n_rua", 1)])
    t = at("primeiro")
    cr = at("e crime", t)
    scene("s9", t, [(t, "n_rua", 0)], punch=[cr], crime=cr)
    t = at("leilao de banco tem")
    scene("s10", t, [(t, "n_forum", 0)], imissao=at("imissao", t))
    if tt:
        t = at("a lei da")
        scene("s11", t, [(t, "n_rua", 2)])
        t = at("e enquanto")
        scene("s12", t, [(t, "n_rua", 1)])
        t = at("agora a divida")
        av = at("se o edital", t)
        scene("s13", t, [(t, "n_apto", 0)], punch=[av], avisou=av)
        t = at("entao antes")
        scene("s14", t, [(t, "n_apto", 1), (at("puxa a", t), "n_cartorio", 0), (at("passa na frente", t), "n_rua", 0), (at("e coloca", t), "n_apto", 2)],
              edital=at("le o edital", t), matricula=at("puxa a", t), frente=at("passa na frente", t), conta=at("e coloca", t))
    t = at("barato no")
    scene("s15", t, [(t, "n_apto", 2)])
    if tt:
        t = at("manda esse")
        scene("s16", t, [(t, "n_rua", 1)], segue=at("e segue", t))
    t = at("tres meses")
    oc = at("ocupada", t)
    scene("s17", t, [(t, "n_apto", 0)], punch=[oc], ocupada=oc)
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
        if k == "s1": add("impact", 0.07); add("hmpf", 0.15); add("alarm", 0.1, d=0.6)
        if k == "s2": [add("clink", s0 + 0.15 + j * 0.25) for j in range(7)]
        if k == "s3": add("click", s0 + 0.2); add("pop", c["valia"]); add("gavel", c["arrematou"]); add("gavel", c["arrematou"] + 0.3); add("cheer", c["arrematou"] + 0.35, d=1.0)
        if k == "s4": q["steps"] = [round(s0 + 0.1 + j * 0.3, 3) for j in range(5)]; [add("step", tt_) for tt_ in q["steps"]]; add("clink", s0 + 1.5)
        if k == "s5": [add("click", s0 + 0.2 + j * 0.18) for j in range(4)]; add("buzz", c["fechadura"]); add("thud", c["fechadura"] + 0.05)
        if k == "s6": add("hmpf", s0 + 0.3); add("impact", c["saio"])
        if k == "s7": add("paper", s0 + 0.1); add("impact", c["v12"]); add("register", c["v12"] + 0.1); add("swish", c["arrombar"])
        if k == "s8": q["steps"] = [round(s0 + 0.05 + j * 0.15, 3) for j in range(4)]; [add("step", tt_) for tt_ in q["steps"]]; add("tada", s0 + 0.6)
        if k == "s9": add("thud", s0 + 0.2); add("buzz", s0 + 0.25)
        if k == "s10": add("whoosh", s0 + 0.05); add("paper", c["imissao"]); add("stamp", c["imissao"] + 0.3)
        if k == "s11": [add("flip", s0 + 0.1 + j * 0.12) for j in range(8)]; add("ding", s0 + 1.1)
        if k == "s12": [add("tick", s0 + 0.1 + j * 0.25, g=-3) for j in range(16)]; add("register", s0 + 0.5)
        if k == "s13": add("paper", s0 + 0.1); add("pen", c["avisou"], d=0.5); add("impact", c["avisou"] + 0.2)
        if k == "s14":
            for j, kk in enumerate(("edital", "matricula", "frente", "conta")): add("pop", c[kk]); add("blip", c[kk] + 0.05, n=j)
        if k == "s15": [add("register", s0 + 0.6 * j) for j in range(1, 4)]; add("ding", s0 + 2.5)
        if k == "s16":
            add("pop", s0 + 0.1)
            if "segue" in c: q["tap"] = round(c["segue"] + 0.4, 3); add("click", q["tap"]); add("chime", q["tap"] + 0.1)
        if k == "s17": add("click", s0 + 0.3); add("gavel", s0 + 1.0); add("buzz", c["ocupada"]); add("impact", c["ocupada"])
    # carimbos na tela (GOLPE! / CRIME!)
    for w in WORDS:
        if norm(w["w"]) in ("golpe", "crime"):
            add("stamp", w["s"]); add("impact", w["s"] + 0.02); add("alarm", w["s"] + 0.1, d=0.6)
    # trocas de plano (1–2 s) com swish
    for sh in SHOTS:
        if not sh.get("first"): add("swish", sh["at"] - 0.03)
    for j, b in enumerate(bgs):
        if j: add("whoosh" if bgs[j - 1]["kind"] != b["kind"] else "swish", b["at"] - 0.1)
    AMB = {"n_rua": "crowd", "n_apto": "room", "n_porta": "room", "n_forum": "room", "n_cartorio": "clock", "raios": "room", "lousa": "room", "escritorio": "clock", "palco": "drone", "tribunal": "room", "estudio": "room"}
    ends = [b["at"] for b in bgs[1:]] + [dur]
    for b, e in zip(bgs, ends):
        add("amb", b["at"], d=round(e - b["at"], 3), a=AMB.get(b["kind"], "room"))
    fx = [e for e in fx if e["t"] >= 0 or e["k"] == "amb"]
    fx.sort(key=lambda x: x["t"])
    return fx


import os; os.makedirs("video/src/data", exist_ok=True)
for n in sys.argv[1:] or ["youtube", "tiktok"]: build(n)
