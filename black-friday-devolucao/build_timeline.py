"""EP "Black Friday: não devolvemos": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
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
    out = []
    for i, w in enumerate(words):
        n = norm(w["w"])
        # "quanto aê" = "Contaê"
        if n == "quanto" and i + 1 < len(words) and norm(words[i + 1]["w"]) == "ae":
            w["w"] = "Contaê" + re.sub(r"^[\wÀ-ÿ]+", "", words[i + 1]["w"].strip()); w["e"] = words[i + 1]["e"]; out.append(w); continue
        if n == "ae" and out and out[-1]["w"].startswith("Contaê"): continue
        if n in FIX: w["w"] = FIX[n] + re.sub(r"^[\wÀ-ÿ]+", "", w["w"].strip())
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

    # 1. gancho (algo novo a cada ~1 s)
    scene("s1", 0.0, [(0.0, "sala", 0), (at("e a loja"), "sala", 2)], bf=at("black"), loja=at("e a loja"), nao=at("nao devolvemos"))
    # 2. comprou online
    t = at("o tiago comprou")
    scene("s2", t, [(t, "sala", 1)],
          fone=at("fone", t), **({"arrep": at("se arrependeu", t)} if not tt else {}))
    if tt:
        # 3. chegou
        t = at("chegou ontem")
        scene("s3", t, [(t, "rua_dia", 0)], arrep=at("se arrependeu", t))
    # 4. chat da loja
    t = at("pediu para") if tt else at("e a loja falou")
    scene("s4", t, [(t, "sala", 2)] + ([(at("so trocamos"), "sala", 1)] if tt else []), defeito=at("so trocamos") if tt else at("so com defeito", t))
    # 5. frete por sua conta
    t = at("o frete da devolucao") if tt else at("e o frete e")
    scene("s5", t, [(t, "rua_dia", 1)])
    if tt:
        # 6. gaveta
        t = at("ele desistiu")
        scene("s6", t, [(t, "sala", 0), (at("400 reais jogados"), "sala", 1)], gaveta=at("gaveta", t), fora=at("400 reais jogados"))
    # 7. Bento
    t = at("calma")
    scene("s7", t, [(t, "raios", 0)], bento=at("bento", t))
    # 8. 7 dias
    t = at("comprou pela internet")
    scene("s8", t, [(t, "escritorio", 0), (at("contados", t), "escritorio", 1)], dias=at("7 dias", t), chega=at("chega", t))
    # 9. sem motivo
    t = at("sem precisar") if tt else at("sem dar motivo")
    scene("s9", t, ([(t, "raios", 1), (at("achou caro", t), "raios", 0)] if tt else []),
          **({"g": at("nao gostou", t), "a": at("se arrependeu", t), "c": at("achou caro", t), "pode": at("pode devolver", t)} if tt else {}))
    # 10. devolve tudo, inclusive frete
    t = at("e a loja tem") if tt else at("a loja devolve")
    scene("s10", t, [(t, "sala", 2)], frete=at("inclusive", t))
    # 11. frete da volta
    t = at("e o frete da volta")
    scene("s11", t, [(t, "rua_dia", 1)], loja=at("tambem", t))
    # 12. detalhe (suspense)
    t = at("mas presta") if tt else at("mas tem um")
    scene("s12", t, [(t, "palco", 0)] if tt else [])
    if tt:
        # 13. irmã na loja
        t = at("a irma")
        scene("s13", t, [(t, "loja", 0), (at("em casa", t), "sala", 0), (at("voltou na loja", t), "loja", 1)],
              casa=at("em casa", t), voltou=at("voltou na loja", t), nao=at("nao aceitaram", t))
        # 14. loja certa
        t = at("e dessa vez")
        scene("s14", t, [(t, "loja", 2)])
    # 15. loja física
    t = at("na loja fisica")
    scene("s15", t, [(t, "loja", 0), (at("la", t), "escritorio", 2)], la=at("la", t))
    # 16. guarda isso
    t = at("entao guarda") if tt else at("comprou online")
    scene("s16", t, [(t, "raios", 1)] + ([(at("comprou na loja", t), "loja", 1)] if tt else []),
          online=at("comprou online"), **({"loja": at("comprou na loja", t), "prometeu": at("ou se a loja", t)} if tt else {}))
    # 17. corre
    t = at("e corre")
    scene("s17", t, [(t, "escritorio", 0)])
    # 18. manda / segue
    t = at("manda")
    scene("s18", t, [(t, "estudio", 0)] + ([(at("segue", t), "estudio", 1)] if tt else []), **({"segue": at("segue", t)} if tt else {}))
    # 19. loop
    t = at("no dia seguinte")
    scene("s19", t, [(t, "sala", 1), (at("pegou", t), "sala", 0)], abriu=at("abriu", t), pegou=at("pegou", t), fim=at("400", t))

    for i, s in enumerate(sc):
        if i: s["start"] = max(0.0, s["start"] - LEAD)
        s["cues"] = {k: max(0.0, v - LEAD) for k, v in s["cues"].items()}
        s["bg"] = [{"at": max(0.0, b[0] - LEAD), "kind": b[1], "v": b[2]} for j, b in enumerate(s["bg"])]
    frames = round(dur * FPS)
    bgs = [b for s in sc for b in s["bg"]]
    sfx = sequences(sc, bgs, dur)
    duck = next(([s["start"], sc[i + 1]["start"]] for i, s in enumerate(sc) if s["id"] == "s12"), None)
    out = {"name": name, "fps": FPS, "duration": dur, "frames": frames, "scenes": sc, "sfx": sfx, "duck": duck,
           "words": [{"w": w["w"], "s": round(w["s"], 3), "e": round(w["e"], 3)} for w in words]}
    json.dump(out, open(f"video/src/data/{name}.json", "w"), ensure_ascii=False, indent=1)
    print(name, f"{dur:.3f}s", frames, "frames")
    for s in sc: print(f'  {s["id"]:4} {s["start"]:6.2f}', {k: round(v, 2) for k, v in s["cues"].items()})
    ends = [b["at"] for b in bgs[1:]] + [dur]
    lens = [round(e - b["at"], 2) for b, e in zip(bgs, ends)]
    print("  cenários:", [(b["kind"], b["v"], round(b["at"], 2), l) for b, l in zip(bgs, lens)])
    bad = [(b["kind"], b["v"], round(b["at"], 1), l) for b, l in zip(bgs, lens) if l > 4.3 or l < 1.2]
    if bad: print("  ATENÇÃO:", bad)


def sequences(sc, bgs, dur):
    fx = []
    add = lambda k, t, **kw: fx.append({"k": k, "t": round(t, 3), **kw})
    for i, s in enumerate(sc):
        c, s0 = s["cues"], s["start"]
        end = sc[i + 1]["start"] if i + 1 < len(sc) else dur
        q = s["seq"] = {}
        k = s["id"]
        if k == "s1": add("pop", 0.0); add("pop", c["bf"]); add("chime", c["loja"]); add("buzz", c["nao"]); add("impact", c["nao"] + 0.05)
        if k == "s2": add("click", s0 + 0.3); add("pop", c["fone"]); add("register", c["fone"] + 0.3)
        if k == "s3": add("step", s0 + 0.1); add("step", s0 + 0.35); add("thud", s0 + 0.7); add("paper", s0 + 1.0); add("hmpf", c["arrep"])
        if k == "s4": add("pop", s0 + 0.2); add("chime", s0 + 0.25); add("buzz", c["defeito"])
        if k == "s5": add("stamp", s0 + 0.5)
        if k == "s6": add("creak", c["gaveta"]); add("thud", c["gaveta"] + 0.4); add("trombone", c["fora"])
        if k == "s7": add("tada", c["bento"])
        if k == "s8":
            q["days"] = [round(c["chega"] - 0.2 + j * 0.16, 3) for j in range(7)]
            add("pop", c["dias"])
            for t in q["days"]: add("tick", t)
        if k == "s9":
            for kk in ("g", "a", "c"):
                if kk in c: add("pop", c[kk])
            if "pode" in c: add("ding", c["pode"])
            else: add("ding", s0 + 0.3)
        if k == "s10": add("counter", s0 + 0.3, d=0.8); add("ding", c["frete"])
        if k == "s11": add("whoosh_s", s0 + 0.2); add("stamp", c["loja"])
        if k == "s12": add("heartbeat", s0, d=end - s0); add("riser", end - 1.0, d=1.0)
        if k == "s13": add("pop", s0 + 0.3); add("swish", c["casa"]); add("step", c["voltou"]); add("buzz", c["nao"])
        if k == "s14": add("stamp", s0 + 0.3)
        if k == "s15": add("pop", s0 + 0.2); add("buzz", s0 + 0.5); add("pop", c["la"])
        if k == "s16":
            for kk in ("online", "loja", "prometeu"):
                if kk in c: add("pop", c[kk]); add("blip", c[kk] + 0.05, n={"online": 0, "loja": 2, "prometeu": 4}[kk])
        if k == "s17": add("amb", s0, d=end - s0, a="clock"); add("riser", s0, d=end - s0)
        if k == "s18":
            add("pop", s0 + 0.1)
            if "segue" in c: q["tap"] = round(c["segue"] + 0.4, 3); add("click", q["tap"]); add("chime", q["tap"] + 0.1)
        if k == "s19":
            add("step", s0 + 0.1); add("step", s0 + 0.35); add("creak", c["abriu"]); add("pop", c["pegou"])
    for j, b in enumerate(bgs):
        if j: add("whoosh" if bgs[j - 1]["kind"] != b["kind"] else "swish", b["at"] - 0.1)
    AMB = {"sala": "clock", "rua_dia": "crowd", "loja": "hum", "raios": "room", "escritorio": "clock", "palco": "drone", "estudio": "room"}
    ends = [b["at"] for b in bgs[1:]] + [dur]
    for b, e in zip(bgs, ends):
        add("amb", b["at"], d=round(e - b["at"], 3), a=AMB.get(b["kind"], "room"))
    fx.sort(key=lambda x: x["t"])
    return fx


import os; os.makedirs("video/src/data", exist_ok=True)
for n in sys.argv[1:] or ["youtube", "tiktok"]: build(n)
