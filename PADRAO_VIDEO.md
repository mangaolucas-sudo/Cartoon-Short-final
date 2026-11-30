# Bento Contaê — padrão de todo vídeo

Vale para todo Short/TikTok do canal. Os personagens estão em [`personagens/PERSONAGENS.md`](personagens/PERSONAGENS.md).

## Enquadramento: sem zoom, tudo dentro da área visível
- **Nenhum zoom:** nada de zoom de câmera, de "soco" de zoom nos cortes nem de cenário ampliado. O quadro 1080x1920 aparece inteiro.
- Para dar movimento, use **deslocamento lateral do cenário**, troca de cenário a cada 2–4 s, objetos entrando com "pop" e o personagem andando ou mudando de cara.
- **Áreas cobertas pela interface do TikTok e do Shorts** (não colocar nada importante nelas):
  - coluna de botões à direita: x > 930 e y > 880;
  - nome, descrição e música embaixo: y > 1560;
  - barra de cima: y < 170.
- **Texto e números importantes:** entre x 60 e 900. Legenda centrada em y≈1350 (de 50 a 930). Título no terço superior (y≈300–520).
- Nenhum texto pode passar da borda da sua placa ou cédula: o texto se ajusta ao espaço (`fit.ts`).

## Retenção (o problema nº 1 do canal: as pessoas saem antes de 5 s)
1. **Primeira frase com conflito + número em até 2 s.** Sem nome, contexto ou "olá".
2. **Quadro 0 com um foco só,** fundo claro e uma pergunta no topo.
3. **Algo se mexe nos 10 primeiros quadros** (preço trocando, BIP, susto).
4. **Pergunta aberta e promessa** respondidas só no fim.
5. **Reganche a cada 8–10 s.**
6. **Voz rápida e com energia:**
   - ElevenLabs: velocidade 1,15, estabilidade 32%, similaridade 80%, estilo 40%, speaker boost ligado, 3 versões (escolher a de melhor começo).
   - Nada de reticências ("…") no gancho: ponto final seco e a palavra-chave em MAIÚSCULA.
   - Antes de montar, rodar `acelerar.py`: tira o silêncio do começo, encurta as pausas (máx. 0,10 s nos primeiros 6 s, 0,20 s depois) e acelera a fala 8% no gancho e 5% no resto, sem mudar o tom.
   - Conferir que o TikTok continua passando de 61 s.
7. **Loop:** a última imagem igual ao quadro 0, sem tela final e sem fade.

## Técnico
1080x1920, 30 fps, H.264 + AAC, duração = duração do áudio. Remotion + Whisper local (small, pt) para os tempos de cada palavra.
Voz a −14 LUFS, trilha bem abaixo (~−27 LUFS), whoosh nas trocas, efeitos sonoros nos momentos-chave e ambiência por cenário.
Legenda palavra por palavra, até 3 palavras, bold branco com contorno preto e palavra atual em amarela.

## Cenários sempre variados
- Cada vídeo novo usa **cenários diferentes** dos episódios anteriores: outro ambiente (sala, cozinha, quarto, escritório, rua, loja, portaria, ônibus, praça…) e outra paleta de cores.
- Dentro do mesmo vídeo, a história também muda de lugar quando a narração permite (ex.: casa → rua → loja), sem repetir o mesmo cenário mais de 2 vezes seguidas.
- Nas partes da lei, alternar os fundos (raios, lousa, escritório, tribunal, palco, estúdio) e não repetir a mesma sequência de um vídeo para o outro.

## Capas alinhadas
- Grade fixa: selo "O BENTO RESOLVE" (y 300) → título centralizado em 2 linhas (y 380–650) → duas colunas com eixos x 300 (objeto) e x 790 (personagem), centro em y ≈ 1060 → etiqueta centralizada em y 1560.
- Tudo dentro do miolo 3:4 (y 240–1680). Cenário da capa diferente do cenário principal do vídeo.
