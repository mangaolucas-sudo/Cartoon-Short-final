"""Vídeo longo 16:9 "O 13º da Dona Cida": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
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
        if n == "sida": w["w"] = w["w"].replace("Sida", "Cida"); n = "cida"
        if n == "oswaldo": w["w"] = w["w"].replace("Oswaldo", "Osvaldo"); n = "osvaldo"
        if n == "osso" and prev == "leu": w["w"] = "coçou"
        if n == "ameacar" and prev == "a": out[i - 1]["w"] = ""; w["w"] = "Ameaçar"
        if n == "de" and prev == "ameacar" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "emitir": w["w"] = "demitir"; w["e"] = out[i + 1]["e"]; out[i + 1]["drop"] = True
        if n == "um" and prev == "aquela": w["w"] = "com"; out[i - 1]["w"] = "Aquela"
        if n == "bonita" and prev == "letra": w["w"] = "bonita:"
        if n == "arriscada": w["w"] = w["w"].replace("arriscada", "riscada")
        if n == "vista" and prev == "a" and i > 1 and norm(out[i - 2]["w"]) == "compra": out[i - 1]["w"] = "à"
        if n == "razao" and prev == "tinha" and i < 40: w["w"] = "razão?"
        if n == "trabalha" and prev == "cida" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "tres": w["w"] = "trabalha há"
        if n == "nenhuma" and prev == "empresa" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "pede": w["w"] = "nenhuma"; out[i + 1]["w"] = "pede"
        if n == "natal": w["w"] = w["w"].replace("natal", "Natal")
        if n == "cida" and i + 2 < len(out) and norm(out[i + 1]["w"]) == "um" and norm(out[i + 2]["w"]) == "calendario": w["w"] = "Cida?"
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
 ("h1", None, "padaria", {"quatro": "quatro pessoas"}, ["quatro"], [("blip", 0.0), ("register", 0.3), ("impact", "quatro")]),
 ("h2", "tirar esse dinheiro", "padaria", {"patrao": "o patrao", "golp": "um golpista", "ger": "o gerente", "filho": "e o proprio"}, ["filho"], [("pop", "patrao"), ("pop", "golp"), ("pop", "ger"), ("impact", "filho")]),
 ("h3", "quem tinha", "padaria", {"fica": "fica comigo"}, [], [("womp", 0.1), ("pop", "fica")]),
 ("b1", "a dona cida", "padaria_c", {"quatro": "acorda as", "cafe": "faz o cafe", "limpa": "e limpa"}, [], [("whoosh", 0.0), ("tick", "quatro"), ("clink", "cafe"), ("pop", "limpa")]),
 ("b2", "ela tinha um plano", "casa", {"cartao": "pagar o cartao", "escola": "comprar o", "ceia": "e fazer a"}, [], [("paper", 0.1), ("pop", "cartao"), ("pop", "escola"), ("pop", "ceia")]),
 ("b3", "ela ja tinha", "casa", {}, [], [("paper", 0.1), ("ding", 0.6)]),
 ("c1", "trinta de novembro", "casa", {"app": "ela abriu", "nada": "nada"}, ["nada"], [("stamp", 0.0), ("click", "app"), ("womp", "nada")]),
 ("c2", "foi falar com", "padaria", {"resp": "e ele respondeu"}, [], [("whoosh", 0.0), ("step", 0.2), ("hmpf", "resp")]),
 ("c3", "cida esse ano", "padaria", {"jan": "so em janeiro"}, ["jan"], [("hmpf", 0.1), ("thud", "jan")]),
 ("c4", "e se ficar reclamando", "padaria", {"fila": "tem fila"}, ["fila"], [("impact", "fila")]),
 ("c5", "a dona cida voltou", "padaria", {}, [], [("womp", 0.1)]),
 ("e1", "calma que o bento", "padaria", {}, [], [("step", 0.05), ("step", 0.2), ("step", 0.35), ("tada", 0.6)]),
 ("e2", "decimo terceiro nao e favor", "padaria", {"lei": "e lei"}, ["lei"], [("pop", 0.1), ("gavel", "lei")]),
 ("e3", "esta na lei", "padaria", {}, [], [("paper", 0.05), ("ding", 0.5)]),
 ("e4", "quem trabalha de carteira", "padaria", {"dom": "e isso vale"}, [], [("pop", 0.1), ("ding", "dom")]),
 ("e5", "a primeira parcela tem que", "padaria", {"seg": "a segunda ate"}, [], [("paper", 0.05), ("ding", 0.3), ("ding", "seg")]),
 ("e6", "e em 2026", "padaria", {"dom": "cai num domingo", "sexta": "ate sexta"}, ["sexta"], [("pop", 0.1), ("buzz", "dom"), ("kachunk", "sexta")]),
 ("e7", "e se o patrao atrasar", "padaria", {"multa": "ele leva"}, [], [("pop", 0.1), ("register", "multa")]),
 ("e8", "a denuncia pode", "padaria", {"anon": "e pode ser"}, [], [("paper", 0.05), ("pop", "anon")]),
 ("e9", "e tem mais", "padaria", {"ameaca": "ameacar demitir"}, [], [("pop", 0.05), ("hmpf", "ameaca")]),
 ("e10", "se mandar embora", "padaria", {"ferias": "as ferias", "aviso": "o aviso", "multa": "e a multa"}, [], [("pop", 0.1), ("pop", "ferias"), ("pop", "aviso"), ("register", "multa")]),
 ("e11", "cobrar o que e seu", "padaria", {}, [0.05], [("stamp", 0.0), ("impact", 0.05)]),
 ("f1", "a dona cida imprimiu", "padaria", {"leu": "o seu osvaldo leu", "caiu": "e no dia seguinte"}, [], [("paper", 0.1), ("hmpf", "leu"), ("register", "caiu"), ("chime", "caiu+0.2")]),
 ("f2", "mas a semana", "padaria_c", {}, [0.05], [("impact", 0.05)]),
 ("g1", "na hora do almoco", "casa", {"msg": "chegou uma"}, [], [("whoosh", 0.0), ("blip", "msg")]),
 ("g2", "aquela com foto", "casa", {"antec": "antecipe a"}, [], [("pop", 0.1), ("blip", "antec")]),
 ("g3", "clique no link", "casa", {"cod": "e confirme"}, ["cod"], [("click", 0.1), ("beep", "cod")]),
 ("g5", "esse golpe volta", "casa", {}, [], [("womp", 0.1)]),
 ("g6", "empresa nenhuma", "casa", {"banco": "banco nao manda"}, [], [("buzz", 0.1), ("buzz", "banco")]),
 ("g7", "o codigo que chega", "casa", {"entrega": "quem passa"}, ["entrega"], [("pop", 0.1), ("impact", "entrega")]),
 ("g8", "e se a pessoa ja caiu", "casa", {"bo": "faz o boletim", "med": "pede para o banco"}, [], [("beep", 0.3), ("paper", "bo"), ("pop", "med")]),
 ("g9", "da para contestar", "casa", {"rapido": "mas quanto"}, [], [("tick", 0.2), ("tick", 0.6), ("ding", "rapido")]),
 ("g10", "a dona cida apagou", "casa", {"bloq": "e bloqueou"}, [], [("whoosh_s", 0.1), ("click", "bloq")]),
 ("i1", "mas tres dias depois", "casa", {"banco": "quem chamou"}, [], [("stamp", 0.0), ("buzz", "banco"), ("buzz", "banco+0.6")]),
 ("i2", "o gerente ligou", "agencia", {"benef": "dona cida a senhora"}, [], [("whoosh", 0.0), ("chime", "benef")]),
 ("i3", "antecipacao do decimo terceiro cai", "agencia", {"aceitar": "e so aceitar", "presente": "parece presente"}, [], [("register", 0.2), ("pop", "aceitar"), ("chime", "presente")]),
 ("i4", "mas presta atencao", "casa", {"emp": "e emprestimo", "juros": "tem juros"}, ["emp"], [("pop", 0.1), ("impact", "emp"), ("register", "juros")]),
 ("i5", "o banco te adianta", "casa", {"caro": "e depois"}, [], [("pop", 0.1), ("register", "caro")]),
 ("i6", "se a segunda parcela ja", "casa", {"juros": "pra que pagar"}, [], [("tick", 0.2), ("buzz", "juros")]),
 ("i7", "e tem outra conta", "casa", {}, [], [("pop", 0.1)]),
 ("i8", "o cartao atrasado", "casa", {"rot": "estava no rotativo", "caro": "que e um"}, ["caro"], [("paper", 0.1), ("buzz", "rot"), ("impact", "caro")]),
 ("i9", "o melhor destino", "casa", {"contas": "depois as contas", "pres": "so depois os"}, [], [("ding", 0.3), ("ding", "contas"), ("ding", "pres")]),
 ("k1", "dia 18 de dezembro a segunda", "casa", {"susto": "e a dona", "menor": "veio menor"}, ["menor"], [("stamp", 0.0), ("register", 0.6), ("impact", "menor")]),
 ("k2", "ela achou que", "casa", {"nao": "nao roubou"}, [], [("hmpf", 0.1), ("ding", "nao")]),
 ("k3", "a primeira parcela vem", "casa", {"seg": "os descontos"}, [], [("paper", 0.05), ("pop", "seg")]),
 ("k4", "la saiu inss", "casa", {"novid": "e aqui tem"}, [], [("register", 0.1), ("tada", "novid")]),
 ("k5", "desde 2026", "casa", {"isento": "ficou isento"}, ["isento"], [("pop", 0.1), ("kachunk", "isento"), ("cheer", "isento")]),
 ("k6", "entao para a dona cida", "casa", {"certo": "a conta fechou"}, [], [("paper", 0.1), ("ding", "certo")]),
 ("k7", "e uma regra", "casa", {"mes": "o decimo terceiro e contado"}, [], [("pop", 0.1), ("tick", "mes")]),
 ("k8", "cada mes com 15", "casa", {"prop": "quem entrou", "falta": "e falta"}, [], [("ding", 0.2), ("pop", "prop"), ("buzz", "falta")]),
 ("l1", "dinheiro na conta cartao", "casa", {"filho": "e ai apareceu"}, [], [("register", 0.1), ("chime", 0.4), ("whoosh", "filho")]),
 ("l2", "mae me empresta", "casa", {"cel": "eu compro", "juro": "juro"}, [], [("pop", 0.1), ("pop", "cel"), ("pop", "juro")]),
 ("l3", "e e aqui que muita", "casa", {"assina": "quem assina"}, [], [("womp", 0.1), ("pen", "assina")]),
 ("l4", "se o juninho parar", "casa", {"cobra": "cobra a dona", "serasa": "o nome que vai"}, ["serasa"], [("buzz", 0.3), ("thud", "cobra"), ("impact", "serasa")]),
 ("l5", "e o decimo terceiro que acabou", "casa", {"outra": "vira o comeco"}, [], [("register", 0.1), ("womp", "outra")]),
 ("l6", "a dona cida disse", "casa", {"ideia": "mas deu uma"}, [], [("stamp", 0.0), ("ding", "ideia")]),
 ("l7", "juninho trabalha", "padaria", {"vista": "junta e compra"}, [], [("whoosh", 0.0), ("register", "vista")]),
 ("m1", "30 dias depois olha", "padaria", {}, [], [("stamp", 0.0)]),
 ("m2", "o seu osvaldo pagou", "padaria", {"golp": "o golpista ficou", "ger": "o gerente ficou", "cart": "o cartao da", "jun": "e o juninho comprou"}, [], [("ding", 0.05), ("buzz", "golp"), ("buzz", "ger"), ("chime", "cart"), ("ding", "jun")]),
 ("m3", "e a ceia de natal", "ceia", {"lista": "com a lista"}, [], [("chime", 0.1), ("cheer", 0.3), ("pen", "lista")]),
 ("n1", "e voce ja recebeu", "ceia", {"pat": "ou o patrao", "coment": "comenta ai"}, [], [("pop", 0.1), ("hmpf", "pat"), ("blip", "coment")]),
 ("n2", "se essa historia", "padaria", {"inscr": "se inscreve", "manda": "e manda esse"}, [], [("pop", 0.1), ("click", "inscr"), ("chime", "inscr+0.1"), ("pop", "manda")]),
 ("n3", "porque no amigo secreto", "festa", {"osv": "adivinha o que", "cal": "um calendario", "verm": "marcados em vermelho"}, ["verm"], [("chime", 0.0), ("pop", "osv"), ("paper", "cal"), ("impact", "verm"), ("cheer", "verm+0.2")]),
]
AMB = {"padaria": "crowd", "padaria_c": "night", "casa": "clock", "agencia": "room", "ceia": "room", "festa": "crowd"}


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
