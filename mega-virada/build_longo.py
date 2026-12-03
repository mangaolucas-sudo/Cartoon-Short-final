"""Vídeo longo 16:9 "Ganhou R$ 1 bilhão na Mega da Virada": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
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
        if n == "caixa": w["w"] = w["w"].replace("caixa", "Caixa")
        if n == "mega": w["w"] = w["w"].replace("mega", "Mega")
        if n == "virada" and prev == "da": w["w"] = w["w"].replace("virada", "Virada")
        if n == "art": w["w"] = "artigo"
        if n == "1660": w["w"] = "1.660."
        if n == "pix": w["w"] = w["w"].replace("PIX", "Pix")
        if n == "contae": w["w"] = "Contaê"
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
 ("h1", None, "portaria", {"bi": "1 bilhao", "trinta": "30 dias"}, ["bi"], [("blip", 0.0), ("impact", 0.07), ("register", "bi"), ("cheer", "bi"), ("thud", "trinta")]),
 ("h2", "o colega", "portaria", {"esposa": "a propria", "irmao": "o irmao", "homem": "e um homem"}, ["homem"], [("pop", 0.05), ("pop", "esposa"), ("pop", "irmao"), ("impact", "homem")]),
 ("h3", "quem tinha", "portaria", {"fica": "fica comigo"}, [], [("womp", 0.1), ("pop", "fica")]),
 ("b1", "31 de dezembro", "portaria_n", {"bolao": "fizeram um", "dez": "10 reais"}, [], [("stamp", 0.0), ("chime", "bolao"), ("clink", "dez")]),
 ("b2", "o jair o tonhao", "portaria_n", {"tonhao": "o tonhao", "cida": "a dona", "beto": "o beto", "lima": "o seu"}, [], [("pop", 0.0), ("pop", "tonhao"), ("pop", "cida"), ("pop", "beto"), ("pop", "lima")]),
 ("b3", "o tonhao estava", "portaria_n", {"msg": "jair paga"}, [], [("hmpf", 0.2), ("blip", "msg")]),
 ("b4", "o jair pagou", "portaria_n", {}, [], [("register", 0.2)]),
 ("b5", "as 9", "loterica", {"reg": "ele registrou"}, [], [("whoosh", 0.0), ("tick", 0.3), ("kachunk", "reg")]),
 ("b6", "o papel", "loterica", {}, [], [("paper", 0.1)]),
 ("c1", "primeiro de janeiro", "sala", {}, [], [("stamp", 0.0), ("chime", 0.4)]),
 ("c2", "o jair conferiu", "sala", {}, [], [("paper", 0.2)]),
 ("c3", "um numero", "sala", {"n1": "um numero", "n2": "2", "n3": "3", "n4": "4", "n5": "5", "n6": "6"}, ["n6"], [("ding", "n1"), ("ding", "n2"), ("ding", "n3"), ("ding", "n4"), ("ding", "n5"), ("impact", "n6")]),
 ("c4", "um bilhete so", "sala", {"bi": "1 bilhao"}, ["bi"], [("cymbal", 0.0), ("register", "bi"), ("confetti", "bi"), ("cheer", "bi")]),
 ("d1", "e ai veio", "sala_d", {}, [], [("womp", 0.0)]),
 ("d2", "o bilhete esta", "sala_d", {}, [], [("pop", 0.1)]),
 ("d3", "o tonhao nem", "sala_d", {"recibo": "ninguem tem"}, [], [("hmpf", 0.1), ("pop", "recibo")]),
 ("d4", "e se eu ficar", "sala_d", {}, [0.05], [("impact", 0.05)]),
 ("e1", "calma que o bento", "sala", {}, [], [("step", 0.05), ("step", 0.2), ("step", 0.35), ("tada", 0.6)]),
 ("e2", "bolao informal", "sala", {"acordo": "continua sendo"}, [], [("paper", 0.05), ("ding", "acordo")]),
 ("e3", "e acordo vale", "sala", {}, [], [("pop", 0.1)]),
 ("e4", "a mensagem no grupo", "sala", {"print": "o print", "planilha": "a planilha", "test": "a testemunha", "prova": "tudo isso"}, [], [("pop", 0.05), ("pop", "print"), ("pop", "planilha"), ("pop", "test"), ("gavel", "prova")]),
 ("e5", "quem some", "sala", {"proc": "pode ser"}, ["proc"], [("thud", "proc"), ("thud", "proc+0.25"), ("thud", "proc+0.5"), ("impact", "proc+0.75")]),
 ("e6", "e o tonhao pediu", "sala", {"pagou": "voce pagou", "dentro": "ele esta dentro"}, [], [("pop", "pagou"), ("ding", "dentro")]),
 ("e7", "ele te deve", "sala", {"nao": "nao voce"}, [], [("clink", 0.2), ("register", "nao")]),
 ("e8", "200 milhoes sim", "sala", {"div": "um bilhao dividido"}, [], [("register", 0.05), ("kachunk", "div")]),
 ("e9", "o jair respirou", "portaria", {"deu": "deu a gente"}, [], [("blip", 0.3), ("cheer", "deu"), ("tada", "deu")]),
 ("f1", "mas a historia", "sala_d", {}, [0.05], [("impact", 0.05), ("drone", 0.0)]),
 ("f2", "porque agora", "casa", {"brig": "eles estavam"}, [], [("pop", 0.1), ("hmpf", "brig")]),
 ("f3", "e o jair pensou", "casa", {"div": "se eu pedir"}, [], [("pop", "div")]),
 ("f4", "nao fica", "casa", {}, [0.05], [("stamp", 0.0), ("impact", 0.05)]),
 ("f5", "casamento em comunhao", "casa", {"maioria": "que e o regime"}, [], [("paper", 0.05), ("pop", "maioria")]),
 ("f6", "premio de loteria", "casa", {"fato": "fato eventual"}, [], [("paper", 0.05), ("ding", "fato")]),
 ("f7", "esta no codigo", "casa", {"comunhao": "entra na", "casal": "e do casal"}, [], [("paper", 0.05), ("gavel", "comunhao"), ("ding", "casal")]),
 ("f8", "pode pedir divorcio", "casa", {"metade": "a metade"}, [], [("whoosh_s", 0.1), ("kachunk", "metade")]),
 ("f9", "e esconder", "casa", {"justica": "vira briga", "recebe": "e no fim"}, [], [("buzz", 0.2), ("gavel", "justica"), ("register", "recebe")]),
 ("g1", "o jair desistiu", "casa", {}, [], [("chime", 0.2)]),
 ("g2", "e eles foram", "agencia", {}, [], [("whoosh", 0.0), ("step", 0.3), ("step", 0.5)]),
 ("g3", "aqui muita gente", "agencia", {"agencia": "numa agencia", "doc": "com documento", "cpf": "cpf", "bil": "e o bilhete"}, [], [("pop", 0.05), ("ding", "agencia"), ("pop", "doc"), ("pop", "cpf"), ("pop", "bil")]),
 ("g4", "o prazo e", "agencia", {"passou": "passou disso"}, ["passou"], [("tick", 0.2), ("tick", 0.6), ("buzz", "passou"), ("impact", "passou")]),
 ("g5", "e o imposto", "agencia", {"trinta": "30%", "nao": "voce nao paga", "decl": "mas tem que"}, [], [("pop", 0.0), ("register", "trinta"), ("ding", "nao"), ("paper", "decl")]),
 ("i1", "dinheiro na conta", "casa", {}, [], [("register", 0.1), ("chime", 0.3)]),
 ("i2", "e no mesmo dia", "casa", {"ger": "seu jair aqui"}, [], [("buzz", 0.4), ("buzz", 1.0), ("whoosh", "ger")]),
 ("i3", "para liberar", "golpe", {"taxa": "uma taxa", "pix": "pode fazer"}, ["pix"], [("register", "taxa"), ("blip", "pix")]),
 ("i4", "golpe", "casa", {}, [], [("tada", 0.5)]),
 ("i5", "a caixa nao cobra", "casa", {"liga": "nao liga"}, [], [("buzz", 0.1), ("buzz", "liga")]),
 ("i6", "desligou liga", "casa", {}, [], [("click", 0.05), ("beep", 0.6)]),
 ("i7", "golpista adora", "golpe", {"vaza": "porque o nome"}, [], [("womp", 0.2), ("paper", "vaza")]),
 ("j1", "o jair desligou", "almoco", {"irmao": "mas ai", "cinco": "que nao aparecia"}, [], [("click", 0.05), ("whoosh", "irmao"), ("stamp", "cinco")]),
 ("j2", "mano me empresta", "almoco", {}, [0.3], [("pop", 0.1), ("register", 0.5)]),
 ("j3", "e e aqui que", "almoco", {"emp": "se for emprestimo", "briga": "sem papel"}, [], [("womp", 0.1), ("paper", "emp"), ("pen", "emp+0.4"), ("buzz", "briga")]),
 ("j4", "se for presente", "almoco", {"itcmd": "e doacao tem", "paga": "e quem recebe"}, [], [("pop", 0.05), ("paper", "itcmd"), ("register", "paga")]),
 ("j5", "dinheiro sem papel", "almoco", {"receita": "pode virar"}, [], [("buzz", "receita")]),
 ("j6", "o jair fez contrato", "almoco", {"leu": "o juca leu", "desist": "e desistiu"}, [], [("paper", 0.1), ("pen", 0.3), ("hmpf", "leu"), ("whoosh", "desist")]),
 ("k1", "30 dias depois olha", "portaria", {}, [], [("stamp", 0.0)]),
 ("k2", "o tonhao recebeu", "portaria", {"neide": "a neide", "pazes": "e os dois", "golp": "o golpista", "irmao": "e o irmao"}, [], [("ding", 0.05), ("ding", "neide"), ("chime", "pazes"), ("buzz", "golp"), ("whoosh", "irmao")]),
 ("l1", "e o jair investiu", "portaria", {"visit": "e continuou", "so": "so nao fez"}, [], [("register", 0.1), ("chime", "visit"), ("pop", "so")]),
 ("m1", "e voce se ganhasse", "portaria", {"coment": "comenta ai"}, [], [("pop", 0.1), ("blip", "coment")]),
 ("m2", "se essa historia", "portaria", {"inscr": "se inscreve", "manda": "e mande"}, [], [("pop", 0.1), ("click", "inscr"), ("chime", "inscr+0.1"), ("pop", "manda")]),
 ("m3", "porque no ano", "portaria", {"tonhao": "o tonhao", "esq": "e ele esqueceu"}, ["esq"], [("stamp", 0.0), ("pop", "tonhao"), ("impact", "esq"), ("womp", "esq+0.2")]),
]
AMB = {"portaria": "room", "portaria_n": "night", "loterica": "crowd", "sala": "clock", "sala_d": "drone", "casa": "clock", "agencia": "room", "golpe": "hum", "almoco": "wind"}


def build(name):
    words, dur = load(name)
    at = finder(words)
    sc = []
    t = 0.0
    for sid, ph, place, cues, punch, fx in S:
        t = 0.0 if ph is None else at(ph, t)
        cc = {k: at(v, t) for k, v in cues.items()}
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
            kw = {"d": 0.8} if k in ("cheer",) else {"d": 0.6} if k in ("pen", "alarm") else {"n": 2} if k == "blip" else {}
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
for n in sys.argv[1:] or ["longo"]: build(n)
