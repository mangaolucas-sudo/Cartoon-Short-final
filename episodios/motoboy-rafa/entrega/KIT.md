# Bento Contaê — Motoboy Rafa (versão-teste)

## O que foi criado no `Kit.tsx` (reaproveitável nos próximos episódios de profissão)

Não havia `Kit.tsx`, `PADRAO_VIDEO.md` nem projeto Remotion neste repositório, então o kit foi criado do zero em `app/src/Kit.tsx`, no estilo 2D do canal.

**Personagens**
- `Bento`: montado com as peças oficiais da skill `bento-personagem` (tronco, quadril, pernas, braços, mãos e rostos montados por `montar_rosto.py`). Nada foi redesenhado.
  - Braços com ombro e cotovelo: `armL` / `armR = {a, b, hand}`. `aim: [x, y]` calcula o ângulo para o dedo apontar exatamente para um ponto da tela.
  - Mãos: `relaxada`, `apontando`, `punho`, `aberta`, `joinha`, `dois` (dois dedos, desenhada no mesmo traço).
  - Expressões: `serio`, `calmo`, `confiante`, `feliz`, `alerta`, `pensativo`, `firme`.
  - Fala sincronizada pela amplitude da voz (bocas A/E/O/fechada), piscada automática e respiração.
  - Correções de rig: o antebraço fica atrás do braço (cotovelo sem emenda), cada peça é rotacionada para o próprio eixo, o ombro do paletó cobre o topo do braço e o quadril é recortado sobre as pernas (sem linha na virilha).
- `Rafa` (motoboy): personagem secundário fixo, com proporções de cerca de 3 cabeças e cores menos saturadas que as do Bento. Jaqueta verde-escura, camiseta clara, mochila quadrada sem marca e tênis.
  - Braços em traço contínuo (ombro, cotovelo e punho num só traçado, sem emenda) e ombreira recortada.
  - Rostos: `cansado`, `satisfeito`, `atento`, `susto`, `preocupado`, `duvida`, `alivio`, `sorriso`.
  - Mãos/objetos: `mao`, `punho`, `celular`, `capacete`, `sacola`, `aponta`.
  - Também tem `slump` (ombros caídos), `breathe` (respirar fundo), `walking` (passo frontal) e `look` (direção do olhar).
- `Moto`: moto simples, sem marca.

**Cenários (no máximo 3)**: `Street` (rua com prédios baixos, porta animável e parallax), `Sunburst` (fundo de explicação) e `Phone` + `PixRow` (celular genérico, sem logo de banco).

**Didática**: `LimitChart` (barra anual × linha tracejada dos R$ 55 mil, barras empilhadas, contorno tracejado do valor bruto e reescala animada), `TopBar`, `Card`, `Mark` (✓/✗ desenhado), `Icon` (gasolina, pneu, chave, moto, bike, carro, calendário, boleto, play, enviar, moeda), `Captions` (2–3 palavras, contorno forte, destaque só no número ou palavra-chave) e `Header` (BENTO CONTAÊ).

**Áudio**: `audio.py` sintetiza trilha e SFX por seção e faz o mix travado em relação à voz: música a −6 dB (RMS com gate) e SFX a −6 dB ou menos, com pico limitado a 0,7× o pico da voz. Só ganho linear mais limitador.

## Como reaproveitar em outro episódio de profissão
1. Transcrever a locução com `transcribe.py` (faster-whisper, timestamps por palavra) e gerar `captions.json` com `captions.py`.
2. Rodar `prep.py`: rostos do Bento, antebraços sem mão e envelope da voz.
3. Copiar `Episode.tsx` e trocar as cenas. O `Rafa` vira o personagem da profissão (mudando as cores em `RC` e o acessório na mão).
4. Ajustar a tabela de deixas no `audio.py`.
5. Renderizar: `npx remotion render src/index.ts Motoboy out.mp4 --codec=h264 --crf=16 --muted` e depois juntar o `mix.wav`.
