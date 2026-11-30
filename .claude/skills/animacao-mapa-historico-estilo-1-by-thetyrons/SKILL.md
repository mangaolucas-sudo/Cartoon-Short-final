---
name: animacao-mapa-historico-estilo-1-by-thetyrons
description: 'Cria vídeos verticais 9:16 de animação de mapa histórico 2.5D, em português do Brasil, sincronizados com a locução (.mp3) do usuário (historical map animation, 1º estilo de vídeo de exemplo). Usa uma arquitetura física em várias camadas: placas de mapa de relevo topográfico 3D sombreado (dia e noite), dioramas 2.5D ao nível do chão, personagens chibi (peões) em RGBA recortados de chroma key, embarcações, objetos físicos (correntes de ferro, tábuas, barris 3D, caixotes de carga, feixes de junco, torres de vigia, bandeiras de acampamento, chamas e brasas compostas com alfa), interações com braços de palito articulados, câmera suave em curva S, legendas com ajuste automático e efeitos sonoros (foley) esparsos de uma só vez, sem linhas de rota neon. Segue um fluxo de 4 etapas: (1) 10 ideias de título virais, (2) roteiro de locução cronometrado e storyboard cena a cena, (3) geração de placas de mapa limpas e sprites em tela verde e (4) renderização em 30 FPS em várias camadas com checagem visual.'
---

# Animação de Mapa Histórico - Estilo 1 - Skill by TheTyrons (Tudo-em-um 2.5D físico)

**Idioma:** converse com o usuário e escreva ideias, roteiro, tabela de storyboard, rótulos de mapa, legendas e textos na tela em **português do Brasil**, com acentuação correta (ã, ç, é, ô etc.). Nomes de arquivos, código, funções e valores técnicos ficam em inglês. Os **prompts de geração de imagem** da Etapa 3 ficam em inglês (geradores de imagem respondem melhor assim); só os trechos entre colchetes (`[GEOGRAPHIC_REGION]`, `[COSTUME_AND_HELMET_DETAILS]` etc.) são preenchidos com a descrição da cena, em inglês também. Como as placas e os sprites não têm texto, nada nelas depende do idioma.

## Resumo

Produza shorts verticais (`9:16`, `720x1280`, `30 FPS`) de animação de mapa histórico 2.5D, sincronizados com uma locução (`.mp3`) fornecida pelo usuário, usando uma arquitetura rígida de composição física em 5 camadas, **sem nenhuma linha de rota colorida em neon**:

1. **Camada 0 (Mapa de relevo 3D limpo e placas de diorama 2.5D)**: mapas de relevo topográfico 3D sombreados de alto detalhe (`900x1600` com sobra de borda/overscan), com iluminação de dia e de noite com luar combinando, terreno em tom pergaminho quente (`#B59F78`), penhascos cor de terracota, picos nevados (`#F4F7FA`), rios/oceanos em verde-azulado ardósia (`#4B7282`) e sutis tons chapados e translúcidos de território, além de dioramas 2.5D de convés/acampamento ao nível do chão. Estritamente placas vazias, sem personagens, navios ou texto embutidos.
2. **Camada 1 (Água atmosférica, vento e rótulos clássicos de mapa)**: ondulações sutis de cristas de água à deriva, fitas translúcidas de rajadas de vento e rótulos de mapa clássicos em serifa itálica negrito (`DejaVuSerif-BoldItalic.ttf`) com sombras nítidas.
3. **Camada 2 (Objetos físicos 2.5D tangíveis e construções)**: toda ação narrativa é mostrada por objetos físicos, não por linhas abstratas: correntes de ferro com elos que se travam em sequência (`draw_iron_chain`), pontes de tábuas de madeira (`draw_timber_plank_bridge`), barris de madeira 3D (`draw_3d_wooden_barrel`), caixotes de carga isométricos (`draw_3d_cargo_crate`), feixes de junco (`draw_reed_bundle`), torres de vigia de madeira, bandeiras de acampamento tremulando, pergaminhos voando em parábola e aglomerados translúcidos de chamas/brasas compostos com alfa (`draw_flame_cluster`).
4. **Camada 3 (Sprites recortados articulados e esqueleto de braços de palito)**: sprites RGBA recortados com chroma key (personagens, navios de guerra, barcos incendiários, esquifes de fuga, cavaletes de campanha) extraídos de placas de tela verde `#00FF00` por máscara HSV + supressão de vazamento de verde (`extract_green_screen_sprite`), animados com entradas em escala `spring_pop` (`0.0 -> 1.16 -> 0.96 -> 1.0`), arcos `parabolic_hop`, ciclos `walk_bob`, tons verdes de enjoo no rosto, finos braços de palito pretos com mãos de luva branca segurando objetos (`pointer`, `sword`, `spear`, `jug`, `log`, `scroll`, `torch`), sobrancelhas dinâmicas (`neutral`, `angry`, `shocked`) e estalos de inclinação de cabeça com motion blur direcional de 8 quadros.
5. **Camada 4 (Câmera contínua em curva S, legendas com ajuste automático e foley esparso de uma só vez)**: câmera virtual suave com `smootherstep` (`900x1600 -> 720x1280`), com rotação opcional de inclinação do convés e tremida de impacto, legendas no terço inferior de 2 a 4 palavras que encolhem sozinhas para preservar as margens laterais, e acentos de foley procedural esparsos, únicos e de um só disparo, mixados suavemente sob a narração em primeiro plano (sem loops repetitivos de áudio por cena).

## Fluxo obrigatório de 4 etapas

### Etapa 1: Apresentar 10 ideias virais de título e gancho de abertura (se nenhum tema foi dado)

Se o usuário ainda não escolheu um tema histórico, apresente **10 conceitos virais de animação de mapa histórico** (formato de `60–180 s`). Para cada conceito, inclua:
* **Título**: um título que desperte muita curiosidade.
* **Gancho de abertura (00:00–00:10)**: a virada geográfica ou estratégica mais afiada.
* **Piada visual de mapa e sprites**: a construção física 2.5D característica, a coreografia de embarcações ou a piada com objeto e braço de palito (nunca linhas de rota neon).

Misture épocas e regiões e inclua histórias do Brasil e da América Latina quando fizer sentido. Se o usuário já deu um tema, pule a Etapa 1 e vá direto para a Etapa 2.

### Etapa 2: Entregar o roteiro de locução cronometrado e o storyboard cena a cena

Antes de escrever, **pesquise na web** os fatos (datas, nomes, números, quem controlava o quê naquele ano) e use o valor mais cauteloso quando as fontes divergirem. Não apresente lendas como fatos. Escreva:
1. Um **roteiro de locução cronometrado** (`00:00–02:15`, ~290–320 palavras em português; o original em inglês usa 320–350, mas o português tem palavras mais longas) mais uma versão limpa, pronta para copiar, quando pedido, para o usuário gravar ou gerar o `.mp3`. Português brasileiro falado e natural, frases curtas, números e anos escritos como se falam.
2. Uma **tabela de storyboard multicamada cena a cena** (`10–14 cenas`) especificando para cada cena:
   * Marca de tempo e batida da locução
   * Placa de fundo limpa da Camada 0 (reutilizando 3–4 placas com panorâmicas contínuas de câmera para que a geografia continue conectada)
   * Objetos físicos 2.5D, construções e rótulos serifados de mapa das Camadas 1 e 2
   * Coreografia dos sprites recortados da Camada 3 e piadas com objetos nos braços de palito
   * Trajetória de câmera em curva S da Camada 4 e deixa de foley esparso de um só disparo

**Espere o arquivo `.mp3` da locução** (ou aprovação explícita) antes de rodar as Etapas 3 e 4, para que toda transição de cena, batida de ação, legenda e golpe de foley se sincronize com os tempos exatos do áudio. Se o usuário quiser ElevenLabs, gere uma única tomada, com uma voz em português do Brasil e o modelo multilíngue.

### Etapa 3: Gerar placas limpas de mapa 3D e sprites recortados isolados em `#00FF00`

Os prompts abaixo são enviados ao gerador de imagens **em inglês**, como estão. Preencha só os trechos entre colchetes.

#### A. Placa de mapa de relevo topográfico 3D limpa (`aspect_ratio="9:16"`)
```
Vertical 9:16 top-down 3D shaded topographic relief map of [GEOGRAPHIC_REGION], rendered in the exact style of a clean historical strategy map background plate. High-detail 3D mountain ridges, valleys, and coastlines with warm parchment-tan and olive-green terrain (#B59F78), snow-capped peaks (#F4F7FA), and slate-teal ocean and river waters (#4B7282). [OPTIONAL_TERRITORY_TINT: e.g., Subtle flat translucent dark-slate territory tint over the north and muted crimson-gold tint over the south with clean dark ink coastline borders]. Strictly an empty environment background plate only: NO characters, NO people, NO soldiers, NO animals, NO ships, NO text labels, NO UI, NO watermarks.
```

#### B. Placa de mapa de relevo 3D limpa, noite/crepúsculo (`aspect_ratio="9:16"`)
```
Vertical 9:16 top-down 3D shaded topographic relief map of [GEOGRAPHIC_REGION] at night under cool silver-blue moonlight, rendered in the exact style of a clean historical strategy map background plate. High-detail 3D terrain with moonlit dark-parchment land, deep navy-teal river/ocean waters, and dramatic shaded cliffs. Strictly an empty environment background plate only: NO characters, NO people, NO soldiers, NO animals, NO ships, NO text labels, NO UI, NO watermarks.
```

#### C. Placa de diorama 2.5D limpa ao nível do chão (`aspect_ratio="9:16"`)
```
Vertical 9:16 2.5D ground-level historical environment background plate of [ENVIRONMENT_DESCRIPTION, e.g., the wide wooden plank deck of an ancient river warship]. Shallow depth-of-field misty background cliffs/terrain with a clear, well-lit foreground ground/deck plane where 2D cutout characters will stand. Warm historical cel-shaded illustration lighting. Strictly an empty environment background plate only: NO characters, NO people, NO soldiers, NO animals, NO text, NO watermarks.
```

#### D. Sprite isolado de personagem chibi (peão) em `#00FF00` (`aspect_ratio="1:1"`)
```
1:1 square isolated 2D vector cartoon character sprite on a solid, flat, uniform pure neon green (#00FF00) chroma-key background. Cute 2D chibi peg-doll historical character with a bell-shaped legless pawn body (smooth flat-bottomed pawn base, NO legs or feet), 1:2 head-to-body ratio, large round head, two solid black dot eyes, no nose, simple clean line mouth, bold dark-brown/black ink outlines, and soft cel-shading: [COSTUME_AND_HELMET_DETAILS]. Armless pawn torso so procedural stick-arms can be attached cleanly. Centered full-body cutout, NO drop shadow on background, NO text, NO green on the character costume.
```

#### E. Sprites isolados de embarcações e objetos em `#00FF00` (`aspect_ratio="1:1"`)
```
1:1 square isolated 2D vector cartoon sprite on a solid, flat, uniform pure neon green (#00FF00) background. 2D cel-shaded [VESSEL_OR_PROP_DESCRIPTION, e.g., ancient wooden river warship / covered fire-boat / escape rowboat skiff / wooden A-frame campaign easel] in side-3/4 view with bold black ink outlines. Centered, NO water waves attached, NO shadow, NO text, NO green on the object.
```

### Etapa 4: Composição 2.5D multicamada e motor de foley esparso de um só disparo (`Python 3`)

Meça a duração do `.mp3` enviado com `ffprobe`, extraia todos os sprites `#00FF00` para PNGs RGBA, sintetize deixas de foley esparsas de um só disparo, mixadas suavemente sob a narração, envie quadros RGB24 de `30 FPS` e `720x1280` por pipe ao `ffmpeg` (`libx264 -preset fast -crf 20 -pix_fmt yuv420p`, AAC 192k, `-movflags +faststart`) e exporte de 5 a 7 quadros-chave de QA ao longo das cenas principais para verificação visual antes da entrega.

**Texto na tela:** rótulos de mapa e legendas são escritos em português. As legendas seguem as palavras da locução. Use fontes que tenham os caracteres do português (a `DejaVuSerif-BoldItalic.ttf` dos rótulos tem; para as legendas escolha uma fonte negrito que tenha ã, õ, ç, é, ê etc.) e confira em um quadro de teste que nenhum acento vira quadradinho ou some.

#### Funções auxiliares do motor, verificadas
```python
import math
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFont

W, H = 720, 1280
OV_W, OV_H = 900, 1600
FPS = 30
SR = 44100


def smoothstep(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return t * t * (3.0 - 2.0 * t)


def smootherstep(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0)


def spring_pop(t: float, dur: float = 0.38) -> float:
    if t <= 0.0:
        return 0.0
    u = t / dur
    if u >= 1.0:
        return 1.0
    if u < 0.55:
        return 1.16 * smoothstep(u / 0.55)
    elif u < 0.82:
        return 1.16 - 0.20 * smoothstep((u - 0.55) / 0.27)
    return 0.96 + 0.04 * smoothstep((u - 0.82) / 0.18)


def parabolic_hop(t: float, t0: float, t1: float, p0: tuple, p1: tuple, hop_height: float = 48.0):
    if t <= t0:
        return p0[0], p0[1], 0.0, 0.0
    if t >= t1:
        return p1[0], p1[1], 0.0, 0.0
    u = smootherstep((t - t0) / max(1e-4, t1 - t0))
    x = p0[0] + (p1[0] - p0[0]) * u
    y_linear = p0[1] + (p1[1] - p0[1]) * u
    lift = math.sin(u * math.pi) * hop_height
    tilt = math.sin(u * math.pi * 2.0) * 8.5
    return x, y_linear - lift, lift, tilt


def extract_green_screen_sprite(img_path: str, out_png_path: str, target_max_dim: int = 420) -> Image.Image:
    bgr = cv2.imread(img_path)
    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)
    green_mask = cv2.inRange(hsv, np.array([32, 65, 65]), np.array([90, 255, 255]))
    fg_mask = cv2.bitwise_not(green_mask)
    fg_mask[:8, :] = fg_mask[-8:, :] = fg_mask[:, :8] = fg_mask[:, -8:] = 0

    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    fg_mask = cv2.morphologyEx(fg_mask, cv2.MORPH_OPEN, kernel, iterations=1)
    fg_mask = cv2.morphologyEx(fg_mask, cv2.MORPH_CLOSE, kernel, iterations=2)
    fg_mask = cv2.erode(fg_mask, np.ones((3, 3), np.uint8), iterations=1)
    alpha = cv2.GaussianBlur(fg_mask, (3, 3), 0)

    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB).astype(np.float32)
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    spill = np.maximum(0.0, g - np.maximum(r, b))
    rgb[:, :, 1] = g - spill * 0.80
    rgba = np.dstack([np.clip(rgb, 0, 255).astype(np.uint8), alpha])

    ys, xs = np.where(alpha > 20)
    if len(xs) > 0 and len(ys) > 0:
        h, w = fg_mask.shape
        rgba = rgba[max(0, int(ys.min()) - 4):min(h, int(ys.max()) + 5),
                    max(0, int(xs.min()) - 4):min(w, int(xs.max()) + 5)]

    pil_sp = Image.fromarray(rgba, mode="RGBA")
    if max(pil_sp.size) > target_max_dim:
        sc = target_max_dim / float(max(pil_sp.size))
        pil_sp = pil_sp.resize((max(8, int(pil_sp.size[0] * sc)), max(8, int(pil_sp.size[1] * sc))), Image.Resampling.LANCZOS)
    pil_sp.save(out_png_path)
    return pil_sp


def draw_flame_cluster(canvas_pil: Image.Image, cx: float, cy: float, t: float, intensity: float = 1.0, seed: int = 0):
    """Alpha-composited soft fire glow + animated tongues + rising embers (never overwrites canvas alpha)."""
    if intensity <= 0.02:
        return
    s = intensity
    pad = int(max(90, 115 * s))
    patch = Image.new("RGBA", (pad * 2, pad * 2), (0, 0, 0, 0))
    pd = ImageDraw.Draw(patch, "RGBA")
    pc = pad
    for mult, alpha_v in [(1.0, 26), (0.72, 42), (0.45, 65)]:
        gr = int(76 * s * mult * (0.94 + 0.06 * math.sin(t * 13.0 + seed)))
        pd.ellipse([pc - gr, pc - gr, pc + gr, pc + gr], fill=(255, 110, 20, int(alpha_v * min(1.0, s))))
    for k in range(5):
        ph = t * (10.0 + k * 2.1) + seed * 1.7 + k * 1.3
        ox = (k - 2) * 14 * s + math.sin(ph) * 5 * s
        fh = (44 + (k % 3) * 18) * s * (0.85 + 0.22 * abs(math.sin(ph)))
        fw = (15 + (k % 2) * 5) * s
        pd.polygon([
            (pc + ox - fw, pc + 8 * s),
            (pc + ox - fw * 0.6, pc - fh * 0.45),
            (pc + ox + math.sin(ph * 1.3) * 7 * s, pc - fh),
            (pc + ox + fw * 0.6, pc - fh * 0.45),
            (pc + ox + fw, pc + 8 * s),
        ], fill=(242, 82, 18, int(225 * min(1.0, s))))
        pd.polygon([
            (pc + ox - fw * 0.48, pc + 5 * s),
            (pc + ox + math.sin(ph * 1.3) * 4 * s, pc - fh * 0.62),
            (pc + ox + fw * 0.48, pc + 5 * s),
        ], fill=(255, 226, 92, int(240 * min(1.0, s))))
    for e in range(5):
        ep = (t * 1.1 + seed * 0.23 + e * 0.21) % 1.0
        ex = pc + math.sin(ep * 6.0 + e * 2.0 + seed) * 28 * s - ep * 20 * s
        ey = pc - 18 * s - ep * (pad - 12)
        er = max(2, int((1.0 - ep) * 4.5 * s))
        pd.ellipse([ex - er, ey - er, ex + er, ey + er], fill=(255, 210, 85, int((1.0 - ep) * 230)))
    canvas_pil.alpha_composite(patch, (int(cx - pad), int(cy - pad)))
```

## Armadilhas críticas e checklist de QA visual

* **Zero linhas de rota neon**: represente toda marcha, cerco, travessia naval ou cadeia de suprimentos com objetos 2.5D tangíveis (navios, correntes de ferro, tábuas, barris, caixotes, bandeiras, torres de vigia, chamas) e panorâmicas de câmera conectadas sobre placas de mapa compartilhadas.
* **Efeitos translúcidos exigem `alpha_composite`**: nunca desenhe brilhos semitransparentes direto em um canvas `RGBA` com `ImageDraw.Draw(canvas, "RGBA")` (o Pillow sobrescreve o alfa em vez de misturar). Sempre renderize brilhos translúcidos em um patch transparente e aplique `canvas.alpha_composite(patch, (x, y))`.
* **Ângulos de braço de palito para fora**: mantenha os ângulos dos braços levantados/comemorando/chocados entre `-45°` e `-68°` (onde `cos(ang) > 0` e `sin(ang) < 0`), para que os braços se estendam limpos para fora e para cima, em vez de cruzar para dentro sobre o rosto do personagem.
* **Legendas de terço inferior com ajuste automático**: meça a largura do texto com `draw.textbbox()` e reduza o tamanho da fonte automaticamente (`34pt -> 28pt`) sempre que `tw > W - 56`, para que as legendas nunca sejam cortadas nas bordas da tela. Palavras em português tendem a ser mais longas, então esse ajuste é ainda mais importante.
* **Encerramento limpo do pipe do FFmpeg (Python 3.11+)**: feche `proc.stdin.close()`, leia `proc.stderr.read()` e chame `proc.wait()` em vez de `proc.communicate()` depois de fechar o `stdin`.
* **Somente foley esparso de um só disparo**: mantenha a narração em primeiro plano cristalina (`0 dB`) e dispare acentos de foley únicos e breves (ganho `0.20–0.28`) apenas nos golpes visuais principais; nunca faça loop de SFX ambiente repetitivo por cena.
* **QA obrigatório de quadros-chave**: salve de 5 a 7 quadros representativos durante a renderização e inspecione-os visualmente quanto a halos de alfa, colisões de braços, cortes de rótulos, margem das legendas **e acentos/cedilha do português**, antes de entregar o `.mp4`.
