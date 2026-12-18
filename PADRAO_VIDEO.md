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

## Tudo reto e alinhado (vídeos e capas)
- **Nada inclinado:** cartões, celulares, etiquetas, carimbos e capas ficam retos (0°). Só giram objetos em movimento (moedas, notas voando).
- **Colunas fixas:** objeto principal em x 330 (um só) ou em x 180 / 490 (par), sempre na mesma altura; personagem em x 760 (lei) ou 760–800 (história); etiquetas de apoio em x 760.
- **Legenda:** todas as palavras na mesma linha de base (a palavra falada só muda de cor, não sobe).
- **Títulos do topo** com no máximo 2 linhas (fonte menor se o texto passar de 18 letras); emoji só se couber na mesma linha.
- Os componentes de posição (`At`, `Abs`, capa) zeram qualquer inclinação estática de até 12°.

## Câmera viva, cortes rápidos e voz sem pausas (a partir do EP "R$ 412 à toa")
- **Zoom liberado só na camada da cena** (cenário + personagens): "punch-in" no rosto em sustos e reações fortes (até ~1,35x, por 0,5–1,5 s), sempre centrado no rosto. **Legenda, pílula do topo, títulos e cartões de informação ficam numa camada fixa, sem zoom**, para nada importante ser cortado no Shorts/TikTok.
- **Câmera sempre se mexendo devagar:** leve aproximação/afastamento e deslocamento contínuo (Ken Burns suave), nunca parada.
- **Troca de plano a cada 1–2 s:** corte de ângulo, novo objeto entrando ou mudança de enquadramento, sempre com efeito (whoosh, flash, pop, tremor).
- **Tremor de câmera** em choques, carimbos, valores altos e quedas.
- **Expressões fortes e animadas:** cada fala muda o rosto/pose do personagem (susto, raiva, alívio, alegria), com transição.
- **Voz sem pausas:** pausas cortadas para no máximo ~0,08 s em toda a narração (não só no gancho).
- Nas partes da lei, o zoom forte fica só no cenário; o Dr. Bento recebe no máximo ~1,06x, para nunca cobrir os cartões.

## Entrega de toda produção
- Junto com os vídeos, sempre colar **na própria resposta** (prontos para copiar): título, descrição e comentário fixado do **TikTok** e do **YouTube**. Também ficam no `PUBLICACAO.md` do episódio.

## Regras de tela (revisão do episódio do motoboy, dez/2026)
1. **Resposta principal até os 30 s.** O medo pode durar, mas o número que resolve aparece cedo; o resto aprofunda e traz as pegadinhas.
2. **No máximo dois textos simultâneos além da legenda.** Barra superior só nas viradas (gancho, "metade verdade, metade mentira", resultado, CTA). Nas cenas de conta, só o card com o número. O card nunca repete a frase da legenda: mostra número, palavra-chave ou ícone.
3. **Nenhum card ou placa sobre rosto.** Carimbos ("MENTIRA!", "TÁ FORA!") com no máximo 40% da largura, no terço superior, no lugar da barra de título.
4. **Nenhuma pose do Bento por mais de 6 s.** Gestos ligados à fala: palma aberta no "calma", apontar para o card na conta, duas mãos separando no "metade verdade, metade mentira", contagem nos dedos nas pegadinhas.
5. **O veículo/objeto da profissão tem que ser reconhecível no frame 0** sem ler o texto, e igual em todas as cenas.
6. **Cores:** verde = alívio/fora do imposto; vermelho = medo/alerta; amarelo = limite/atenção. Nunca inverter (ex.: valor abaixo do limite na balança é verde).
7. **Card de produto/guia nunca durante o CTA de compartilhamento.** No máximo uma faixa fina com texto grande ("GUIA PIX 2027 NA BIO"), sem miniatura de capa.
8. **Aviso "História fictícia baseada em situação real"** com fonte mínima de 28 px (em 1080 de largura), contraste alto, pelo menos 2 s na tela.
9. **Exportação:** sempre 1080x1920, 30 fps, H.264 + AAC, voz em -14 LUFS. Valores aproximados: "perto de R$ X", nunca "até ~R$ X".
