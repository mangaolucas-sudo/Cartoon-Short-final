"""Short vertical "A pílula de farinha": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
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
        if n == "recebo": w["w"] = w["w"].replace("recebo", "recibo")
        if n == "beto" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "conta": w["w"] = "Bento"; out[i + 1]["w"] = "conta."
        if n == "a" and prev == "brigando" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "via": w["w"] = ""; out[i + 1]["w"] = "havia"
        if n == "conjuje": w["w"] = "cônjuge"
        if n == "idcmd": w["w"] = "ITCMD."
        if n in ("nade", "neide"): w["w"] = w["w"].replace("Nade", "Neide").replace("neide", "Neide")
        if n == "a" and prev == "vira" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "briga": w["w"] = ""
        if n == "tonhao": w["w"] = w["w"].replace("tonhão", "Tonhão")
        if n == "mega": w["w"] = w["w"].replace("mega", "Mega")
        if n == "virada" and prev == "da": w["w"] = w["w"].replace("virada", "Virada")
        if n == "art": w["w"] = "artigo"
        if n == "1660": w["w"] = "1.660."
        if n == "pix": w["w"] = w["w"].replace("PIX", "Pix")
        if n == "contae": w["w"] = "Contaê"
        if n == "dentro" and prev == "o": w["w"] = "Bento"
        if n == "rei" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "1808": w["w"] = "rei."
        if n == "barao": w["w"] = "Barão"
        if n == "maua": w["w"] = "Mauá,"
        if n == "a" and prev == "tira" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "foto": w["w"] = ""
        if n == "certinho" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "mas": w["w"] = "certinho."; out[i + 1]["w"] = "Mas"
        if n == "microvlar": w["w"] = w["w"].replace("microvlar", "Microvlar")
        if n == "justica": w["w"] = w["w"].replace("justiça", "Justiça")
        if n == "farinha" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "1998": w["w"] = "farinha."
        if n == "sumiu" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "e": w["w"] = "sumiu."; out[i + 1]["w"] = "E"
        if n == "quebrou" and prev == "encol" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "710": w["w"] = "quebrou."
        if n == "para" and i + 1 < len(out) and norm(out[i + 1]["w"]) in ("terminar", "quem", "aquela", "isso", "jogar", "entrar"): w["w"] = w["w"].replace("ara", "ra")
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



# (id, frase de início, cenário, {cue: frase}, [cues com punch-in], [(som, cue|offset)])
S = [
 ("p1", None, "banheiro", {"tom": "todo dia", "grav": "e engravidou", "far": "a pilula era"}, ["grav", "far"], [("pop", 0.3), ("ding", "tom"), ("heartbeat", "grav"), ("impact", "grav"), ("stamp", "far"), ("impact", "far")]),
 ("p2", "1998", "farmacia", {"micro": "o microvlar"}, [], [("stamp", 0.0), ("register", "micro")]),
 ("p3", "o laboratorio queria", "fabrica", {"maq": "uma maquina"}, [], [("step", 0.1), ("step", 0.3), ("kachunk", "maq"), ("beep", "maq+0.3")]),
 ("p4", "fez comprimidos", "fabrica", {"farinha": "so de farinha"}, ["farinha"], [("pop", 0.1), ("pop", 0.3), ("stamp", "farinha"), ("boing", "farinha+0.2")]),
 ("p5", "era pra jogar", "fabrica", {}, [], [("whoosh", 0.1), ("thud", 0.5)]),
 ("p6", "mas as cartelas", "farmacia", {"farm": "nas farmacias"}, ["farm"], [("whoosh", 0.05), ("register", "farm"), ("impact", "farm+0.25")]),
 ("p7", "e ninguem percebia", "farmacia", {"igual": "a cartela era"}, [], [("register", 0.1), ("pop", "igual"), ("ding", "igual+0.6")]),
 ("p8", "semanas depois", "clinica", {"grav": "estavam gravidas", "certo": "tomando a pilula"}, ["grav"], [("tick", 0.1), ("heartbeat", "grav"), ("impact", "grav"), ("pop", "certo")]),
 ("p8", "muitas mulheres", "clinica", {"grav": "estavam gravidas", "certo": "tomando a pilula"}, ["grav"], [("heartbeat", "grav"), ("impact", "grav"), ("pop", "certo")]),
 ("p9", "o laboratorio disse", "fabrica", {"roub": "foram roubadas", "colou": "nao colou"}, ["colou"], [("click", 0.1), ("hmpf", "roub"), ("buzz", "colou"), ("stamp", "colou")]),
 ("p10", "a justica condenou", "tribunal", {"milhao": "1 milhao"}, ["milhao"], [("gavel", 0.2), ("gavel", 0.45), ("register", "milhao")]),
 ("p11", "mas muita mulher", "tribunal", {"pq": "sabe por que", "prova": "nao conseguiu"}, ["prova"], [("womp", 0.2), ("pop", "pq"), ("buzz", "prova"), ("paper", "prova+0.2")]),
 ("p12", "e se acontecer", "hoje", {}, [0.3], [("womp", 0.1), ("impact", 0.3)]),
 ("p13", "calma que o bento", "hoje", {}, [], [("step", 0.05), ("step", 0.2), ("step", 0.35), ("tada", 0.6)]),
 ("p14", "pelo codigo", "hoje", {"resp": "o fabricante responde", "culpa": "nem precisa"}, [], [("paper", 0.1), ("gavel", "resp"), ("ding", "culpa")]),
 ("p15", "mas voce precisa", "hoje", {"nota": "a nota fiscal", "caixa": "a caixinha e", "lote": "o numero do lote", "foto": "tira foto"}, [], [("pop", 0.1), ("ding", "nota"), ("ding", "caixa"), ("ding", "lote"), ("click", "foto")]),
 ("p15", "entao guarda", "hoje", {"nota": "a nota fiscal", "caixa": "a caixinha e", "lote": "o numero do lote", "foto": "tira foto"}, [], [("ding", "nota"), ("ding", "caixa"), ("ding", "lote"), ("click", "foto")]),
 ("p16", "viu noticia", "hoje", {"grat": "de graca"}, [], [("alarm", 0.1), ("tada", "grat")]),
 ("p17", "e voce tem", "hoje", {}, [], [("stamp", 0.3), ("tick", 0.6)]),
 ("p18", "e voce guarda", "hoje", {"coment": "comenta ai", "manda": "e manda"}, [], [("pop", 0.1), ("blip", "coment"), ("pop", "manda")]),
 ("p19", "porque tudo comecou", "banheiro", {"tom": "ela tomou", "grav": "e engravidou"}, ["grav"], [("pop", 0.05), ("heartbeat", "grav"), ("impact", "grav")]),
 ("p19", "ela tomou", "banheiro", {"tom": "ela tomou", "grav": "e engravidou"}, ["grav"], [("heartbeat", "grav"), ("impact", "grav")]),
]
AMB = {"banheiro": "room", "farmacia": "room", "hoje": "room", "fabrica": "room", "clinica": "room", "tribunal": "room"}


def build(name):
    words, dur = load(name)
    at = finder(words)
    sc = []
    t = 0.0
    for sid, ph, place, cues, punch, fx in S:
        try:
            t2 = 0.0 if ph is None else at(ph, t)
        except SystemExit:
            continue
        t = t2
        cc = {}
        for k, v in cues.items():
            try: cc[k] = at(v, t)
            except SystemExit: pass
        nxt = None
        punch = [p for p in punch if not isinstance(p, str) or p in cc]
        fx = [e for e in fx if not isinstance(e[1], str) or e[1].split("+")[0] in cc]
        pu = [cc[p] if isinstance(p, str) else t + p for p in punch]
        sc.append({"id": sid, "start": t, "cues": cc, "bg": [(t, place, 0)], "punch": pu, "fx": fx})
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
    pass  # print("  cenários:", [(b["kind"], b["v"], round(b["at"], 2), l) for b, l in zip(bgs, lens)])
    bad = [(b["kind"], l) for b, l in zip(bgs, lens) if (l > 4.4 and not b["kind"].startswith("n_")) or l < 1.4]
    if bad: print("  ATENÇÃO:", bad)


def sequences(sc, bgs, dur):
    fx = []
    add = lambda k, t, **kw: fx.append({"k": k, "t": round(t, 3), **kw})
    for i, s in enumerate(sc):
        c, s0 = s["cues"], s["start"]
        s["seq"] = {}
        for k, ref in s.pop("fx"):
            if isinstance(ref, (int, float)): tt_ = s0 + ref
            elif "+" in ref: a, b = ref.split("+"); tt_ = c[a] + float(b)
            else: tt_ = c[ref]
            if k == "drone": continue
            kw = {"d": 1.0} if k == "heartbeat" else {"d": 0.8} if k in ("cheer",) else {"d": 0.6} if k in ("pen", "alarm") else {"n": 2} if k == "blip" else {}
            add(k, tt_, **kw)
    for w in WORDS:
        if norm(w["w"]) in ("golpe", "crime"):
            add("stamp", w["s"]); add("impact", w["s"] + 0.02); add("alarm", w["s"] + 0.1, d=0.6)
    for sh in SHOTS:
        if not sh.get("first"): add("swish", sh["at"] - 0.03)
    for j, b in enumerate(bgs):
        if j: add("whoosh" if bgs[j - 1]["kind"] != b["kind"] else "swish", b["at"] - 0.1)
    ends = [b["at"] for b in bgs[1:]] + [dur]
    for b, e in zip(bgs, ends):
        add("amb", b["at"], d=round(e - b["at"], 3), a=AMB.get(b["kind"], "room"))
    fx = [e for e in fx if e["t"] >= 0 or e["k"] == "amb"]
    fx.sort(key=lambda x: x["t"])
    return fx


import os; os.makedirs("video/src/data", exist_ok=True)
for n in sys.argv[1:] or ["tiktok", "youtube"]: build(n)
