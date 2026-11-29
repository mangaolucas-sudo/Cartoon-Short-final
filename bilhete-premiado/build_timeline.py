"""EP "Bilhete premiado": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
Cenas, gatilhos, cenários (2–4 s) e efeitos sonoros ancorados no início das frases."""
import json, re, subprocess, unicodedata, sys

FPS = 30
LEAD = 2 / FPS


def norm(w):
    w = unicodedata.normalize("NFD", w.lower())
    w = "".join(c for c in w if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9%]", "", w)


FIX = {"bento": "Bento"}


def load(name):
    d = json.load(open(f"timestamps/{name}.json"))
    words = [dict(w) for s in d["segments"] for w in s["words"]]
    for w in words:
        n = norm(w["w"])
        if n in FIX: w["w"] = FIX[n] + re.sub(r"^[\wÀ-ÿ]+", "", w["w"].strip())
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                          "-of", "csv=p=0", f"narracao_{name}.mp3"]))
    return words, dur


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

    # 1. gancho: senhor com o bilhete
    scene("s1", 0.0, [(0.0, "rua_dia", 0), (at("500"), "rua_dia", 2)], n500=at("500"), dividir=at("dividir"))
    if tt:
        # 2. segue o Bento
        t = at("segue")
        scene("s2", t, [(t, "estudio", 0)])
    # 3. não sabe ler / não consegue sacar
    t = at("ele diz") if tt else at("ele nao consegue")
    scene("s3", t, [(t, "rua_dia", 1)] + ([(at("documento"), "agencia", 0)] if tt else []),
          doc=at("documento") if tt else t, sacar=at("sacar"))
    # 4. homem bem vestido
    t = at("ai aparece")
    scene("s4", t, [(t, "rua_dia", 0)] + ([(at("confere"), "rua_dia", 2)] if tt else [(at("e confirma"), "rua_dia", 2)]),
          conf=at("confere") if tt else at("e confirma"), premiado=at("ta premiado") if tt else at("esta premiado"))
    # 5. a proposta: R$ 2.000
    t = at("o senhor propoe")
    scene("s5", t, [(t, "rua_dia", 1), (at("2 mil"), "rua_dia", 0)], mil2=at("2 mil"))
    # 6. ajuda ou corre
    t = at("e ai voce") if tt else at("ajuda ou")
    scene("s6", t, [(t, "raios", 0)] + ([(at("comenta"), "raios", 1)] if tt else []), comenta=at("comenta"))
    # 7. trabalham juntos
    t = at("se voce pagou") if tt else at("se pagou")
    scene("s7", t, ([(t, "rua", 0), (at("trabalham"), "rua", 1), (at("nao vale nada"), "raios", 2)] if tt else [(t, "rua", 0), (at("e o bilhete"), "rua", 1)]), juntos=at("trabalham"), rasga=at("nao vale nada"))
    if tt:
        # 8. golpe antigo
        t = at("esse e o golpe")
        scene("s8", t, [(t, "jornal", 0), (at("existe desde"), "anos40", 0), (at("principalmente"), "anos40", 1)],
              anos=at("existe desde"), idosos=at("principalmente"))
    # 9. estelionato
    t = at("pela lei") if tt else at("isso e estelionato")
    scene("s9", t, [(t, "tribunal", 0)] + ([(at("artigo"), "escritorio", 0), (at("de 1 a"), "escritorio", 1), (at("e se a vitima"), "tribunal", 2)] if tt else []),
          art=at("artigo") if tt else at("ate 5"), **({"idosa": at("e se a vitima")} if tt else {}))
    if tt:
        # 10. o que fazer
        t = at("se acontecer")
        scene("s10", t, [(t, "raios", 1), (at("se afasta"), "rua_dia", 1)], nada=at("nao entrega"), afasta=at("se afasta"), liga=at("liga 190"))
    # 11. loop: volta ao visual da cena 1
    t = at("manda")
    scene("s11", t, [(t, "rua_dia", 0)], lembra=at("lembra"))

    for i, s in enumerate(sc):
        if i: s["start"] = max(0.0, s["start"] - LEAD)
        s["cues"] = {k: max(0.0, v - LEAD) for k, v in s["cues"].items()}
        s["bg"] = [{"at": max(0.0, b[0] - LEAD), "kind": b[1], "v": b[2]} for j, b in enumerate(s["bg"])]
    frames = round(dur * FPS)
    bgs = [b for s in sc for b in s["bg"]]
    sfx = sequences(sc, bgs, dur)
    out = {"name": name, "fps": FPS, "duration": dur, "frames": frames, "scenes": sc, "sfx": sfx, "duck": None,
           "words": [{"w": w["w"], "s": round(w["s"], 3), "e": round(w["e"], 3)} for w in words]}
    json.dump(out, open(f"video/src/data/{name}.json", "w"), ensure_ascii=False, indent=1)
    print(name, f"{dur:.3f}s", frames, "frames")
    for s in sc: print(f'  {s["id"]:4} {s["start"]:6.2f}', {k: round(v, 2) for k, v in s["cues"].items()})
    ends = [b["at"] for b in bgs[1:]] + [dur]
    lens = [round(e - b["at"], 2) for b, e in zip(bgs, ends)]
    print("  cenários:", [(b["kind"], b["v"], round(b["at"], 2), l) for b, l in zip(bgs, lens)])
    bad = [(b["kind"], b["v"], round(b["at"], 1), l) for b, l in zip(bgs, lens) if l > 4.0 or l < 1.2]
    if bad: print("  ATENÇÃO:", bad)


def sequences(sc, bgs, dur):
    fx = []
    add = lambda k, t, **kw: fx.append({"k": k, "t": round(t, 3), **kw})
    for i, s in enumerate(sc):
        c, s0 = s["cues"], s["start"]
        end = sc[i + 1]["start"] if i + 1 < len(sc) else dur
        q = s["seq"] = {}
        k = s["id"]
        if k == "s1": add("chime", 0.05); add("ding", c["n500"]); add("pop", c["dividir"])
        if k == "s2": add("pop", s0 + 0.1); q["tap"] = round(s0 + 1.6, 3); add("click", q["tap"]); add("chime", q["tap"] + 0.1)
        if k == "s3": add("hmpf", s0 + 0.2); add("stamp", c["doc"] + 0.1); add("buzz", c["sacar"])
        if k == "s4":
            q["steps"] = [round(s0 + 0.1 + j * 0.22, 3) for j in range(4)]
            for t in q["steps"]: add("step", t)
            add("beep", c["conf"] + 0.3); add("ding", c["premiado"]); add("cheer", c["premiado"] + 0.05, d=1.0)
        if k == "s5": add("pop", s0 + 0.2); add("register", c["mil2"])
        if k == "s6": add("pop", s0 + 0.2); add("pop", s0 + 0.45); add("blip", c["comenta"], n=4)
        if k == "s7": add("womp", s0 + 0.1); add("click", c["juntos"]); add("rip", c["rasga"])
        if k == "s8": add("paper", s0 + 0.2); add("projector", c["anos"], d=c["idosos"] - c["anos"]); add("pop", c["idosos"])
        if k == "s9":
            add("gavel", s0 + 0.35); add("gavel", s0 + 0.75); add("stamp", c["art"])
            if "idosa" in c: add("impact", c["idosa"] + 0.1)
        if k == "s10":
            for kk, n in (("nada", 0), ("afasta", 2), ("liga", 4)): add("pop", c[kk]); add("blip", c[kk] + 0.05, n=n)
        if k == "s11": add("chime", s0 + 0.05)
    for j, b in enumerate(bgs):
        if j: add("whoosh" if bgs[j - 1]["kind"] != b["kind"] else "swish", b["at"] - 0.1)
    AMB = {"rua_dia": "crowd", "rua": "night", "raios": "room", "escritorio": "clock", "tribunal": "room", "estudio": "room",
           "agencia": "crowd", "jornal": "room", "anos40": "room"}
    ends = [b["at"] for b in bgs[1:]] + [dur]
    for b, e in zip(bgs, ends):
        add("amb", b["at"], d=round(e - b["at"], 3), a=AMB.get(b["kind"], "room"))
    fx.sort(key=lambda x: x["t"])
    return fx


import os; os.makedirs("video/src/data", exist_ok=True)
for n in sys.argv[1:] or ["youtube", "tiktok"]: build(n)
