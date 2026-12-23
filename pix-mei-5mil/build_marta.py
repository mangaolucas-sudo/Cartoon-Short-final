"""Short vertical "Taxa do Pix em 2027? O golpe que usa a Receita": gera video/src/data/<versao>.json a partir dos timestamps do Whisper.
Cenas, gatilhos, cenários (2–4 s) e efeitos sonoros ancorados no início das frases."""
import json, re, subprocess, unicodedata, sys

FPS = 30
LEAD = 2 / FPS  # reação visual 2 quadros antes da palavra


def norm(w):
    w = unicodedata.normalize("NFD", w.lower())
    w = "".join(c for c in w if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9%]", "", w)


SENT = {}

def load(name):
    d = json.load(open(f"timestamps/{name}.json"))
    words = [dict(w) for s in d["segments"] for w in s["words"]]
    out = []
    for w in words:
        # "19" + ",90" -> "19,90" ; "10" + ",962"/".962" -> "10.962"
        if out and w["w"][:1] == "." and w["w"][1:2].isalpha():
            out[-1]["w"] += w["w"]; out[-1]["e"] = w["e"]; continue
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
        if w["w"].startswith("-mail") and prev == "e": out[i - 1]["w"] = "MEI,"; out[i - 1]["e"] = w["e"]; w["w"] = ""; continue
        if w["w"].startswith("-") and out and i and out[i - 1]["w"]:
            out[i - 1]["w"] += w["w"] if not out[i - 1]["w"].lower().endswith("nano") else w["w"][1:]; out[i - 1]["e"] = w["e"]; w["w"] = ""; continue
        if n == "farao": w["w"] = w["w"].replace("faraó", "Faraó")
        if n == "bitcoins" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "voce": w["w"] = "Bitcoins."; out[i + 1]["w"] = "Você"
        if n == "bitcoins": w["w"] = w["w"].replace("bitcoins", "Bitcoins")
        if n == "oferecer" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "em": w["w"] = "oferecerem"; out[i + 1]["w"] = ""
        if n == "defensoria": w["w"] = w["w"].replace("defensoria", "Defensoria")
        if n == "caiu" and w["w"].endswith(","): w["w"] = "Caiu?"
        if i == 0: w["w"] = w["w"][:1].upper() + w["w"][1:]
        if n == "ele" and prev == "assim": w["w"] = "Ele"
        if n == "microvlar": w["w"] = w["w"].replace("microvlar", "Microvlar")
        if n == "justica": w["w"] = w["w"].replace("justiça", "Justiça")
        if n == "farinha" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "1998": w["w"] = "farinha."
        if n == "sumiu" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "e": w["w"] = "sumiu."; out[i + 1]["w"] = "E"
        if n == "quebrou" and prev == "encol" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "710": w["w"] = "quebrou."
        if n == "para" and i + 1 < len(out) and norm(out[i + 1]["w"]) in ("terminar", "quem", "aquela", "isso", "jogar", "entrar"): w["w"] = w["w"].replace("ara", "ra")
        if n == "voucher" and prev == "ofereceu": w["w"] = w["w"].lower()
        if n in ("as", "a") and i + 1 < len(out) and norm(out[i + 1]["w"]) == "123": w["w"] = "A"
        if n == "milhas" and prev == "123": w["w"] = "Milhas"
        if n == "vendiam" and i > 1 and norm(out[i - 2]["w"]) == "123": w["w"] = "vendia"
        if n == "e" and prev == "calma" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "o": w["w"] = "que"
        if n == "procon": w["w"] = "Procon"
        if n == "para" and prev == "" and i and out[i - 1]["w"].endswith(".") or (n == "para" and i + 1 < len(out) and norm(out[i + 1]["w"]) in ("salvar", "outros", "quem")): w["w"] = w["w"].replace("ara", "ra")
        if n == "central" and prev == "banco": w["w"] = w["w"].replace("central", "Central"); out[i - 1]["w"] = out[i - 1]["w"].replace("banco", "Banco")
        if n == "la" and w["w"].endswith("?") and i + 1 < len(out) and norm(out[i + 1]["w"]) == "nao": w["w"] = "lá"; out[i + 1]["w"] = "não"
        if n == "casa" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "um" and norm(out[i + 2]["w"]) == "quarteirao": w["w"] = "casa"; out[i + 1]["w"] = "a um"
        if n == "vista" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "um" and i + 2 < len(out) and norm(out[i + 2]["w"]) == "dinheiro": w["w"] = "vista,"; out[i + 1]["w"] = "com"
        if n == "o" and prev == "e" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "registro": out[i - 1]["w"] = "É"; w["w"] = "um"
        if n == "registro" and w["w"] == "registro" and prev in ("o", "um"): w["w"] = "registro,"
        if n == "fortaleza" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "2005": w["w"] = "Fortaleza,"
        if n == "calma" and not w["w"].endswith(","): w["w"] = "Calma,"
        if n == "sumula": w["w"] = "Súmula"
        if n == "brasil" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "e" and norm(out[i + 2]["w"]) == "o": w["w"] = "Brasil."
        if n == "casa" and prev == "o": out[i - 1]["w"] = "a"
        if n == "2000" and prev == "anos" and w["w"].endswith(","): w["w"] = "2000."; out[i + 1]["w"] = "Uma" if norm(out[i + 1]["w"]) == "uma" else out[i + 1]["w"]
        if n == "pararam" and prev == "pagamentos": pass
        if n == "ouro" and prev == "de" and w["w"].endswith(","): w["w"] = "ouro:"
        if n in ("lua", "mel") and w["w"][:1].isupper() and prev in ("a", "de"): w["w"] = w["w"].lower()
        if n == "pansa" or (n == "panca" and prev == "ou"): out[i - 1]["w"] = "poupança,"; w["w"] = ""; out[i - 2]["w"] = "conta,"
        if n == "seus" and prev == "fiscaliza": w["w"] = "os"
        if w["w"].startswith("3.300"): w["w"] = "3 mil: 300"
        if n in ("cbe", "cbes"): w["w"] = w["w"].replace("CBE", "CBS")
        if n == "que" and i + 2 < len(out) and norm(out[i + 1]["w"]) == "ela" and norm(out[i + 2]["w"]) == "recebe" and (i == 0 or out[i - 1]["w"].endswith(".")): w["drop"] = True; out[i + 1]["w"] = "Ela"
        if n == "o" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "mayer": w["w"] = "uma"
        if n == "mayer": w["w"] = "air"
        if n == "falou" and prev == "me": w["w"] = w["w"].replace("falou", "fala")
        if n == "tunico": w["w"] = w["w"].replace("tunico", "Tonico")
        if n == "air" and i and not out[i - 1]["w"].endswith((".", "?", "!")): w["w"] = w["w"].replace("Air", "air")
        if n.startswith("fryer"): w["w"] = w["w"].replace("Fryer", "fryer")
        if n == "natal": w["w"] = w["w"].replace("natal", "Natal")
        if n == "central" and prev == "da" and i + 1 < len(out) and norm(out[i + 1]["w"]) != "do": w["w"] = w["w"].replace("Central", "central")
        if n == "para" and i + 1 < len(out) and norm(out[i + 1]["w"]) in ("cancelar", "roubar", "instalar", "sua"): w["w"] = w["w"].replace("para", "pra")
        if n == "cb": w["w"] = w["w"].replace("CB", "CBS")
        if n == "um" and prev == "recebe": w["w"] = "uns"
        if n == "para" and i + 1 < len(out) and norm(out[i + 1]["w"]) in ("a", "o") and i + 2 < len(out) and norm(out[i + 2]["w"]) in ("gasolina", "carro", "manutencao", "volante", "motorista", "limite"):
            w["w"] = "pro" if norm(out[i + 1]["w"]) == "o" else "pra"; out[i + 1]["drop"] = True
        if n == "r75": w["w"] = "75" if i + 1 < len(out) and norm(out[i + 1]["w"]) == "centavos" else "75 centavos."
        if n == "sid" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "digital": w["w"] = "Cide-Digital,"; out[i + 1]["drop"] = True
        if n == "mentira" and prev == "a" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "nao": w["w"] = "mentira:"
        if n == "para" and prev == "vao" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "o": w["w"] = "pro"; out[i + 1]["drop"] = True
        if n == "para" and prev == "iria": w["w"] = "pra"
        if n == "b" and prev == "ou": w["w"] = "B,"
        if n == "verdade" and prev == "a" and w["w"].endswith("."): w["w"] = "verdade:"
        if n == "sim" and prev == "vai": w["w"] = "sim,"
        if n == "nem" and prev == "b": w["w"] = "nem"
        if n == "seu" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "ze": w["w"] = w["w"].replace("seu", "Seu")
        if n == "jornal" and w["w"].endswith(","): w["w"] = "jornal:"
        if n == "hacker": w["w"] = "hacker"
        if n == "caixa": w["w"] = w["w"].replace("caixa", "Caixa")
        if n == "para" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "o" and i + 2 < len(out) and norm(out[i + 2]["w"]) == "banco": w["w"] = "pro"; out[i + 1]["drop"] = True
        if n == "para" and i + 1 < len(out) and norm(out[i + 1]["w"]) in ("proteger", "voce"): w["w"] = "pra"
        if n == "quero" and prev == "banco": w["w"] = "Quero"; out[i - 1]["w"] = "banco:"
        if n == "ta" and w["w"].startswith("Tá,"): w["w"] = "Tá."; out[i + 1]["w"] = "O"
        if n == "tudo" and prev == "sacar": w["w"] = "tudo!"; out[i + 1]["w"] = "Meu"
        if n == "ned": w["w"] = "MED"
        if n == "a" and prev == "comenta": w["w"] = "A,"
        if n == "fiquei": w["w"] = "fiquei,"
        if n == "ou" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "b": w["w"] = "ou"; out[i + 1]["w"] = "B,"
        if n == "to" and prev == "b": w["w"] = "tô"
        if n == "tranquilo": w["w"] = "tranquilo."; out[i + 1]["w"] = "O" if i + 1 < len(out) else ""
        if n == "celular" and w["w"].endswith("."): w["w"] = "celular:"
        if n == "vai" and prev == "2027" and i < 25: out[i - 1]["w"] = "2027."; w["w"] = "Vai"
        if n == "gelou": w["w"] = "gelou:"
        if n in ("imposto", "federal", "novo", "reforma", "tributaria") and i > 40 and i < 70: w["w"] = w["w"].lower()
        if n == "detalhe": w["w"] = "detalhe:"
        if n == "verdade" and prev == "a" and w["w"].endswith(","): w["w"] = "verdade:"
        if n == "mentira" and prev == "a" and w["w"].endswith((".", ",")): w["w"] = "mentira:"
        if n == "meia" and prev == "ser": w["w"] = "MEI."
        if n == "para" and i + 2 < len(out) and norm(out[i + 1]["w"]) == "a" and norm(out[i + 2]["w"]) == "atividade": w["w"] = "pra"; out[i + 1]["drop"] = True
        if n == "cnpj" and w["w"].endswith("?") and prev == "o": w["w"] = "CNPJ,"
        if n == "imposto" and i + 2 < len(out) and norm(out[i + 2]["w"]) == "renda": w["w"] = "Imposto"; out[i + 2]["w"] = "Renda" + out[i + 2]["w"][5:]
        if w["w"] == "0" and i + 1 < len(out) and out[i + 1]["w"].startswith(",1"): w["w"] = "0" + out[i + 1]["w"]; out[i + 1]["drop"] = True
        if n == "cnpj" and prev == "tirar" and i < 30: w["w"] = "CNPJ!"
        if n == "alivia": w["w"] = "A Lívia"
        if n == "vou" and prev == "gelou": w["w"] = "Vou"
        if w["w"].endswith(",") and i + 1 < len(out) and (n, norm(out[i + 1]["w"])) in SENT:
            p = SENT[(n, norm(out[i + 1]["w"]))]; w["w"] = w["w"][:-1] + p
            if p in ".?!": out[i + 1]["w"] = out[i + 1]["w"][:1].upper() + out[i + 1]["w"][1:]
        if n == "tem" and prev == "saida": w["w"] = "Tem,"
        if n == "receita" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "te": w["w"] = "Receita"
        if n == "o" and prev == "ganhou": w["drop"] = True
        if n == "acida": w["w"] = w["w"].replace("Acida", "Cida")
        if n == "receita": w["w"] = w["w"].replace("receita", "Receita")
        if n == "para": w["w"] = w["w"].replace("para", "pra")
        if n == "a" and prev in ("para", "pra") and i + 1 < len(out) and norm(out[i + 1]["w"]) in ("receita", "conta"): w["drop"] = True
        if n == "recebe" and w["w"].endswith(".") and prev in ("acida", "cida"): w["w"] = "recebe?"
        if n == "mensagem" and w["w"].endswith("?") and prev == "essa": pass
        if n == "recebi" and prev == "ja": w["w"] = "recebi,"
        if n == "vi" and prev == "nunca": w["w"] = "vi."
        if n == "sem" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "medo": w["w"] = "Sem"; out[i + 1]["w"] = "Medo"
        if n == "estava" and prev == "ja": w["w"] = "tava"
        if n == "esta" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "na": w["w"] = "tá"
        if n == "piques": w["w"] = w["w"].replace("piques", "Pix")
        if n == "bloqueada": w["w"] = w["w"].replace("bloqueada", "bloqueado")
        if n == "federal" and w["w"].endswith(",") and i + 1 < len(out) and norm(out[i + 1]["w"]) == "sua": w["w"] = "Federal."; out[i + 1]["w"] = "Sua"
        if n == "presente" and prev == "de" and w["w"].endswith(".") and i + 2 < len(out) and norm(out[i + 1]["w"]) == "nao": w["w"] = "presente?"
        if n == "motoboy" and i > 0 and not out[i - 1]["w"].endswith((".", "?", "!")): w["w"] = w["w"].replace("Motoboy", "motoboy")
        if n in ("4800", "57600", "55000", "14400", "220000") and not w["w"].startswith("R$"): w["w"] = "R$ " + w["w"]
        if n == "pix": w["w"] = w["w"].replace("PIX", "Pix")
        if n == "nadie": w["w"] = w["w"].replace("Nadie", "Neide")
        if n == "parsei": w["w"] = w["w"].replace("parsei", "passei")
        if n == "cnposha": w["w"] = "CNPJ"
        if n.startswith("nano"): w["w"] = w["w"].replace("nano-empreendedor", "nanoempreendedor").replace("nano -empreendedor", "nanoempreendedor")
        if n == "para" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "o": w["w"] = "pro"; out[i + 1]["drop"] = True
        if n == "esta" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "com": w["w"] = "tá"
        if n == "ele" and prev == "com" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "e": w["w"] = "ele."; out[i + 1]["w"] = "E"
        if n == "faturo" and prev == "comenta": w["w"] = "FATURO"
        if n == "lucro" and prev == "e" and i > 0 and i > len(out) - 40: w["w"] = "LUCRO"
        if n == "caiu" and i == 0: w["w"] = "Caiu"
        if n == "pix": w["w"] = w["w"].replace("pix", "Pix")
        if n == "eu" and prev == "calma" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "bento": w["w"] = "que o"
        if n == "devolver" and prev == "botao": w["w"] = w["w"].replace("Devolver", "“Devolver”")
        nx = norm(out[i + 1]["w"]) if i + 1 < len(out) else ""
        if n in ("1621", "1743"): w["w"] = w["w"][0] + "." + w["w"][1:]
        if n == "furum" and nx in ("2", "3"): w["w"] = "Furo " + nx + ":"; out[i + 1]["drop"] = True
        elif n == "furum": w["w"] = "Furo 1:"
        if n == "37" and nx == "": pass
        if n == "37" and out[i + 1]["w"].startswith("%"): w["w"] = "37%"; out[i + 1]["drop"] = True
        if n == "sete" and nx == "e": w["w"] = "7,5%."; out[i + 1]["drop"] = True; out[i + 2]["drop"] = True
        if n == "migalia": w["w"] = w["w"].replace("migália", "migalha")
        if n == "conquista" and prev == "comenta": w["w"] = "CONQUISTA"
        if n == "migalia" and i > 1 and norm(out[i - 2]["w"]) == "conquista" and out[i - 2]["w"] == "CONQUISTA": w["w"] = "MIGALHA."
        if n == "mais" and prev == "a" and nx == "e" and w["w"].endswith("."): w["w"] = "mais?"
        if n == "e" and prev == "calma" and nx == "o": w["w"] = "que"
        if n == "segunda" and i + 1 < len(out) and out[i + 1]["w"].startswith("-feira"): w["w"] = "segunda-feira."; out[i + 1]["drop"] = True
        if n == "may": w["w"] = w["w"].replace("May", "MEI")
        if n == "manicuri": w["w"] = w["w"].replace("Manicuri", "manicure")
        if n == "cadastra" and i + 1 < len(out) and out[i + 1]["w"].startswith("-se"): w["w"] = "Cadastre-se"; out[i + 1]["drop"] = True
        if n == "gov" and i + 1 < len(out) and out[i + 1]["w"].startswith(".br"): w["w"] = "gov" + out[i + 1]["w"]; out[i + 1]["drop"] = True
        if n == "juiz": w["w"] = w["w"].replace("Juiz", "juiz")
        if n == "aprender": w["w"] = w["w"].replace("aprender", "apreender")
        if n == "para" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "quitar": w["w"] = w["w"].replace("para", "pra")
        if w["w"].lower().startswith("nano-"): w["w"] = w["w"].replace("nano-", "nano")
        if n == "sempre" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "10": w["w"] = ""; out[i + 1]["w"] = "110"
        if n == "receita" and i + 1 < len(out) and norm(out[i + 1]["w"]) in ("federal", "vai"): w["w"] = w["w"].replace("receita", "Receita")
        if n == "federal" and prev == "receita": w["w"] = w["w"].replace("federal", "Federal")
        if n == "para" and i + 2 < len(out) and norm(out[i + 1]["w"]) == "o" and norm(out[i + 2]["w"]).startswith("governo"): w["w"] = "pro"; out[i + 1]["drop"] = True
        elif n == "para" and i + 1 < len(out) and norm(out[i + 1]["w"]) in ("110", "sempre", "quem"): w["w"] = "pra"
        if w["w"] == "10" and i + 1 < len(out) and out[i + 1]["w"].startswith(",5"): w["w"] = "10,5%"; out[i + 1]["drop"] = True
        if n == "todo" and prev == "recebe" and i + 1 < len(out) and norm(out[i + 1]["w"]) == "o": out[i + 1]["drop"] = True
    for w in out:
        if w["w"].endswith(".-feira."): w["w"] = "segunda-feira."
        if w["w"] == "Caixa": w["w"] = "caixa"
        w["w"] = w["w"].replace("-se-se", "-se")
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




S = [
 ("m1", None, "salao", {"dz": "dizendo"}, ["dz"], [("buzz", 0.1), ("blip", "dz"), ("ding", "dz+0.4")]),
 ("m2", "calma", "lei", {}, [], [("step", 0.05), ("step", 0.2), ("step", 0.35), ("tada", 0.6)]),
 ("m3", "a marta e", "salao", {"mani": "manicure", "zap": "recebeu no"}, ["zap"], [("pop", 0.1), ("buzz", "zap"), ("blip", "zap+0.2")]),
 ("m4", "cadastrese agora", "lei", {}, [], [("whoosh", 0.05), ("blip", 0.4), ("ding", 1.2)]),
 ("m5", "ela quase clicou", "salao", {}, [], [("riser", 0.05), ("scratch", 0.6)]),
 ("m6", "porque o programa", "gov", {"ver": "de verdade"}, ["ver"], [("whoosh", 0.05), ("tada", "ver")]),
 ("m7", "o pix mei promete", "salao", {"sem": "sem devolver", "inv": "investir"}, ["sem"], [("register", 0.4), ("ding", "sem"), ("pop", "inv")]),
 ("m8", "maquina", "salao", {"fer": "ferramenta", "eq": "equipamento"}, [], [("pop", 0.05), ("pop", "fer"), ("pop", "eq")]),
 ("m9", "mas presta", "lei", {"esc": "esconde"}, ["esc"], [("tick", 0.1), ("click", "esc"), ("ding", "esc+0.3")]),
 ("m10", "o programa e pra", "lei", {"ano": "2027"}, ["ano"], [("flip", 0.2), ("flip", "ano"), ("tada", "ano+0.2")]),
 ("m11", "hoje", "lei", {"din": "dinheiro liberado"}, ["din"], [("kachunk", 0.1), ("buzz", "din")]),
 ("m12", "quem manda link", "lei", {"g": "golpe"}, ["g"], [("blip", 0.2), ("alarm", "g"), ("stamp", "g+0.1")]),
 ("m13", "e tem mais", "lei", {"taxa": "taxa", "dep": "deposito", "ch": "chave pix"}, [], [("pop", 0.1), ("scratch", "taxa"), ("scratch", "dep"), ("scratch", "ch")]),
 ("m14", "pediu dinheiro", "lei", {"g": "e golpe"}, ["g"], [("blip", 0.1), ("impact", "g"), ("stamp", "g+0.1")]),
 ("m15", "quando abrir", "lei", {"site": "site oficial"}, [], [("whoosh", 0.05), ("ding", "site")]),
 ("m16", "com regra publicada", "lei", {"pri": "prioridade"}, ["pri"], [("paper", 0.1), ("stamp", 0.6), ("tada", "pri")]),
 ("m17", "a marta apagou", "salao", {"gua": "e guardou"}, [], [("click", 0.4), ("whoosh", 0.8), ("kachunk", "gua")]),
 ("m18", "e voce essa", "lei", {"nc": "nao chegou"}, [], [("pop", 0.1), ("pop", "nc")]),
 ("m19", "comenta um", "lei", {}, [], [("blip", 0.1), ("pop", 0.6), ("pop", 1.0)]),
 ("m20", "manda esse video", "salao", {"fim": "porque o golpe"}, ["fim"], [("whoosh", 0.1), ("impact", "fim"), ("ding", "fim+0.5")]),
]
AMB = {"salao": "room", "lei": "room", "gov": "wind"}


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
        if sc and sc[-1]["id"] == sid: continue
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
            kw = {"d": 1.0} if k == "heartbeat" else {"d": 0.8} if k in ("cheer", "shrink", "riser", "counter") else {"d": 0.6} if k in ("pen", "alarm") else {"n": 2} if k == "blip" else {}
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
