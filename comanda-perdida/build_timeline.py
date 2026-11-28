"""EP "Comanda perdida": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
Cenas, gatilhos, cenários (2–4 s) e efeitos sonoros ancorados no início das frases."""
import json, re, subprocess, unicodedata, sys

FPS = 30
LEAD = 2 / FPS


def norm(w):
    w = unicodedata.normalize("NFD", w.lower())
    w = "".join(c for c in w if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9%]", "", w)


FIX = {"bia": "Bia", "vento": "Bento", "bento": "Bento", "tuaquinha": "Plaquinha", "procom": "Procon", "procon": "Procon",
       "autoou": "autuou", "contae": "Contaê"}


def load(name):
    d = json.load(open(f"timestamps/{name}.json"))
    words = [dict(w) for s in d["segments"] for w in s["words"]]
    out = []
    for i, w in enumerate(words):
        n = norm(w["w"])
        # "Agora," antes de "o celular" foi alucinação do Whisper (conferido com o roteiro como referência)
        if n == "agora" and i + 2 < len(words) and norm(words[i + 1]["w"]) == "o" and norm(words[i + 2]["w"]) == "celular":
            continue
        if out and n == "%" and norm(out[-1]["w"]).isdigit():
            out[-1]["w"] += "%"; out[-1]["e"] = w["e"]; continue
        if n in FIX:
            punct = re.sub(r"^[\wÀ-ÿ]+", "", w["w"].strip())
            w["w"] = FIX[n] + punct
        out.append(w)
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

    # 1. gancho
    scene("s1", 0.0, [(0.0, "balada", 0)], n300=at("300"))
    # 2. segurança
    t = at("e o seguranca")
    scene("s2", t, [(t, "porta", 0)], sem=at("sem pagar", t))
    # 3. dois refrigerantes
    t = at("a bia tinha")
    scene("s3", t, [(t, "bar", 0)], dois=at("dois", t), doze=at("12", t))
    if tt:
        # 4. comanda caiu
        t = at("mas a comanda")
        scene("s4", t, [(t, "balada", 1)], caiu=at("caiu", t))
        # 5. plaquinha
        t = at("no caixa")
        scene("s5", t, [(t, "bar", 1), (at("comanda perdida", t), "bar", 2)], aponta=at("apontou", t), placa=at("comanda perdida", t),
              n300=at("300", t))
        # 6. câmeras
        t = at("ela pediu")
        scene("s6", t, [(t, "bar", 0)], nao=at("nao deixaram", t))
        # 7. sozinha
        t = at("os amigos")
        scene("s7", t, [(t, "porta", 1), (at("o celular", t), "balada", 2), (at("e o seguranca", t), "porta", 0)],
              cel=at("o celular", t), seg=at("e o seguranca", t))
        # 8. pagou
        t = at("ela pagou")
        scene("s8", t, [(t, "bar", 2), (at("por 12", t), "bar", 0)], por=at("por 12", t))
    else:
        t = at("e pagou")
        scene("s8", t, [(t, "bar", 2)], por=t)
    # 9. Bento
    t = at("calma")
    scene("s9", t, [(t, "raios", 0)], bento=at("bento", t))
    if tt:
        # 10. plaquinha não é lei
        t = at("plaquinha nao")
        scene("s10", t, [(t, "bar", 1)])
        # 11. controle é do bar
        t = at("quem tem que")
        scene("s11", t, [(t, "bar", 0)], bar=at("e o bar", t), voce=at("nao voce", t))
    # 12. multa fixa / Procon
    t = at("multa fixa")
    bg12 = [(t, "escritorio", 0), (at("o procon", t), "escritorio", 1)]
    if not tt: bg12 = [(t, "escritorio", 0), (at("quem controla", t), "bar", 0), (at("o procon", t), "escritorio", 1)]
    scene("s12", t, bg12, procon=at("o procon", t), **({} if tt else {"controla": at("quem controla", t)}))
    # 13. segurar na porta
    t = at("e segurar")
    scene("s13", t, [(t, "porta", 0)] + ([(at("isso e constrangimento", t), "tribunal", 0)] if tt else []),
          **({"constr": at("constrangimento", t)} if tt else {}), inden=at("indenizacao", t))
    # 14. detalhe (suspense)
    t = at("mas presta") if tt else at("so tem um")
    scene("s14", t, [(t, "palco", 0)])
    # 15. paga o que consumiu
    t = at("perder a comanda nao") if tt else at("voce paga o que")
    scene("s15", t, [(t, "bar", 0)] if tt else [])
    if tt:
        # 16. dez cervejas
        t = at("se o bar")
        scene("s16", t, [(t, "bar", 1), (at("voce paga as", t), "bar", 2)], c10=at("10 cervejas", t), paga=at("voce paga as", t))
    # 17. multa inventada
    t = at("so nao paga") if tt else at("multa inventada")
    scene("s17", t, [(t, "raios", 2)], rasga=at("inventada", t))
    # 18. em dobro
    t = at("e o melhor") if tt else at("e o que pagou")
    scene("s18", t, [(t, "raios", 1)] + ([(at("pode pedir", t), "escritorio", 2)] if tt else []), dobro=at("em dobro", t))
    # 19. faz assim
    t = at("entao perdeu") if tt else at("perdeu a comanda", at("dobro"))
    scene("s19", t, ([(t, "balada", 1), (at("fala o que", t), "bar", 0), (at("guarda o", t), "escritorio", 1)] if tt
                     else [(t, "bar", 0), (at("guarda o", t), "escritorio", 1)]),
          fala=at("fala o que", t), paga=at("paga so", t) if tt else at("guarda o", t), guarda=at("guarda o", t))
    # 20. manda / segue
    t = at("manda")
    scene("s20", t, [(t, "estudio", 0)] + ([(at("segue", t), "estudio", 1)] if tt else []), **({"segue": at("segue", t)} if tt else {}))
    # 21. loop
    t = at("na sexta")
    scene("s21", t, [(t, "porta", 1), (at("e guardou", t), "balada", 0)], guardou=at("e guardou", t), tras=at("de tras", t))

    for i, s in enumerate(sc):
        if i: s["start"] = max(0.0, s["start"] - LEAD)
        s["cues"] = {k: max(0.0, v - LEAD) for k, v in s["cues"].items()}
        s["bg"] = [{"at": (s["start"] if j == 0 else max(0.0, b[0] - LEAD)), "kind": b[1], "v": b[2]} for j, b in enumerate(s["bg"])]
    frames = round(dur * FPS)
    bgs = [b for s in sc for b in s["bg"]]
    sfx = sequences(sc, bgs, dur)
    duck = next(([s["start"], sc[i + 1]["start"]] for i, s in enumerate(sc) if s["id"] == "s14"), None)
    out = {"name": name, "fps": FPS, "duration": dur, "frames": frames, "scenes": sc, "sfx": sfx, "duck": duck,
           "words": [{"w": w["w"], "s": round(w["s"], 3), "e": round(w["e"], 3)} for w in words]}
    json.dump(out, open(f"video/src/data/{name}.json", "w"), ensure_ascii=False, indent=1)
    print(name, f"{dur:.3f}s", frames, "frames")
    for s in sc: print(f'  {s["id"]:4} {s["start"]:6.2f}', {k: round(v, 2) for k, v in s["cues"].items()})
    ends = [b["at"] for b in bgs[1:]] + [dur]
    lens = [round(e - b["at"], 2) for b, e in zip(bgs, ends)]
    print("  cenários:", [(b["kind"], b["v"], round(b["at"], 2), l) for b, l in zip(bgs, lens)])
    bad = [(b["kind"], b["v"], round(b["at"], 1), l) for b, l in zip(bgs, lens) if l > 4.3 or l < 1.4]
    if bad: print("  ATENÇÃO:", bad)


def sequences(sc, bgs, dur):
    fx = []
    add = lambda k, t, **kw: fx.append({"k": k, "t": round(t, 3), **kw})
    for i, s in enumerate(sc):
        c, s0 = s["cues"], s["start"]
        end = sc[i + 1]["start"] if i + 1 < len(sc) else dur
        q = s["seq"] = {}
        k = s["id"]
        if k == "s1": add("paper", 0.0); add("impact", 0.1); add("stamp", c["n300"])
        if k == "s2": add("step", s0 + 0.1); add("step", s0 + 0.35); add("hmpf", c["sem"])
        if k == "s3": add("pop", c["dois"]); add("pop", c["dois"] + 0.25); add("ding", c["doze"])
        if k == "s4": add("paper", c["caiu"]); add("thud", c["caiu"] + 0.55)
        if k == "s5": add("swish", c["aponta"]); add("stamp", c["placa"]); add("impact", c["n300"])
        if k == "s6": add("buzz", c["nao"]); add("stamp", c["nao"] + 0.15)
        if k == "s7":
            q["steps"] = [round(s0 + 0.1 + j * 0.25, 3) for j in range(5)]
            for t in q["steps"]: add("step", t)
            add("alarm", c["cel"], d=0.8); add("step", c["seg"]); add("hmpf", c["seg"] + 0.3)
        if k == "s8": add("beep", s0 + 0.3); add("register", s0 + 0.6); add("trombone", c["por"] + 0.3)
        if k == "s9": add("tada", c["bento"])
        if k == "s10": add("stamp", s0 + 0.3)
        if k == "s11": add("pop", s0 + 0.2); add("ding", c["bar"]); add("buzz", c["voce"])
        if k == "s12":
            add("pop", s0 + 0.1)
            if "controla" in c: add("ding", c["controla"])
            add("stamp", c["procon"])
        if k == "s13":
            add("thud", s0 + 0.2)
            if "constr" in c: add("stamp", c["constr"])
            add("gavel", c["inden"]); add("gavel", c["inden"] + 0.4)
        if k == "s14": add("heartbeat", s0, d=end - s0); add("riser", end - 1.0, d=1.0)
        if k == "s15": add("stamp", s0 + 0.5)
        if k == "s16":
            a, b = c["c10"] - 0.4, c["paga"] + 0.6
            q["beers"] = [round(a + (b - a) * j / 9, 3) for j in range(10)]
            for j, t in enumerate(q["beers"]): add("blip", t, n=j % 8)
            add("ding", b + 0.3)
        if k == "s17": add("rip", c["rasga"]); add("whoosh_s", c["rasga"] + 0.2)
        if k == "s18": add("pop", s0 + 0.1); add("counter", c["dobro"] - 0.5, d=0.6); add("ding", c["dobro"] + 0.2); add("cheer", c["dobro"] + 0.25, d=1.5)
        if k == "s19":
            for kk in ("fala", "paga", "guarda"): add("pop", c[kk]); add("blip", c[kk] + 0.05, n={"fala": 0, "paga": 2, "guarda": 4}[kk])
        if k == "s20":
            add("pop", s0 + 0.1)
            if "segue" in c: q["tap"] = round(c["segue"] + 0.4, 3); add("click", q["tap"]); add("chime", q["tap"] + 0.1)
        if k == "s21":
            q["steps"] = [round(s0 + 0.1 + j * 0.25, 3) for j in range(5)]
            for t in q["steps"]: add("step", t)
            add("swish", c["guardou"] + 0.2); add("paper", c["tras"] + 0.15)
    for j, b in enumerate(bgs):
        if j: add("whoosh" if bgs[j - 1]["kind"] != b["kind"] else "swish", b["at"] - 0.1)
    AMB = {"balada": "club", "porta": "club_far", "bar": "club_far", "raios": "room", "escritorio": "clock", "palco": "drone",
           "tribunal": "room", "estudio": "room"}
    ends = [b["at"] for b in bgs[1:]] + [dur]
    for b, e in zip(bgs, ends):
        add("amb", b["at"], d=round(e - b["at"], 3), a=AMB.get(b["kind"], "room"))
    fx.sort(key=lambda x: x["t"])
    return fx


import os; os.makedirs("video/src/data", exist_ok=True)
for n in sys.argv[1:] or ["youtube", "tiktok"]: build(n)
