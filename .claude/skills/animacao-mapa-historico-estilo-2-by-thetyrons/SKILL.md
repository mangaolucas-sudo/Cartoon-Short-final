---
name: animacao-mapa-historico-estilo-2-by-thetyrons
description: Cria shorts 9:16 de história com mapa animado, em português do Brasil, no estilo OverSimplified (historical map animation, 2º estilo de vídeo de exemplo), da ideia ao MP4 finalizado: 10 ideias de tema, um roteiro limpo de 1:00 a 1:30, depois locução → ficha de elenco → imagens de storyboard → linha do tempo de efeitos sonoros → vídeo renderizado com fronteiras e bandeiras corretas para a época, câmera suave e personagens chibi (peões) consistentes.
---

# Animação de Mapa Histórico - Estilo 2 - Skill by TheTyrons (peões chibi em um mapa de relevo)

**Idioma:** converse com o usuário, escreva ideias, roteiro, tabela de cenas, rótulos, legendas, balões, textos de cartões e notas do storyboard em **português do Brasil**, com acentuação correta. Nomes de arquivos, código, comandos, chaves do `story.json` e valores técnicos (`pose`, `hold`, `icon`, `env` etc.) ficam em inglês, porque o motor depende deles. Os **nomes de países e regiões usados em `match`** também ficam em inglês, exatamente como estão no arquivo de fronteiras históricas (ex.: `"match": ["France"]`); o texto exibido na tela (`label`) vai em português (ex.: `"label": "França"`).

Shorts de história verticais em **1080×1920, 30 fps**. Personagens chibi, como bonecos de peão, ficam sobre um mapa de pergaminho em relevo cujas **fronteiras são reais e correspondem ao ano da história**. Os países se preenchem com cor chapada, contornos pretos grossos, rótulos serifados e pequenas bandeiras. A câmera desliza entre os lugares e, a cada 1,5-3 s, algo significativo acontece na tela. O visual é construído em código (Remotion + SVG), então todo personagem fica idêntico em todo plano e nada depende da sorte de um gerador de imagens.

## Quatro etapas - rode na ordem, pare após cada uma para o usuário

### Etapa 1 - 10 ideias de tema (assim que a skill for carregada sem tema)
Dê exatamente **10** ideias em uma tabela: `# | Título | Virada da abertura (1 linha) | O que o mapa mostra`. Regras:
- Toda ideia precisa ser **mapeável**: mudanças de território, jornadas, invasões, acordos, fronteiras, impérios subindo e caindo. Evite temas que são só sobre uma pessoa em uma sala.
- Misture épocas e regiões (antiguidade, Idade Média, início da era moderna, século XIX, século XX; Europa, Ásia, Oriente Médio e Sul da Ásia, Américas, África). Inclua histórias do Brasil e da América Latina quando fizer sentido.
- Cada título tem uma virada real e verificável (comprou um país inteiro sem querer, uma guerra perdida para mosquitos, uma fronteira traçada em uma tarde...). Nenhum mito apresentado como fato.
- Termine com: "Escolha um número (ou me dê o seu próprio tema)." Depois **pare**.

### Etapa 2 - pesquisa + roteiro limpo (1:00-1:30)
1. **Pesquise primeiro** na web: datas, nomes, valores, número de tropas, quem governava o quê naquele ano. Anote de 3 a 6 fatos com fontes. Se as fontes divergirem, use o número mais cauteloso.
2. Escreva a locução: **145-215 palavras** (≈ 60-90 s em ritmo natural de fala em português; o inglês de referência usa 170-240 palavras, mas o português tem palavras mais longas). Estrutura (do vídeo de referência):
   - **Abertura fria (0-8 s):** a virada mais maluca primeiro, dita de forma seca ("...e acabou comprando meio continente pelo preço de uma cidade.").
   - **Frase de rebobinar:** "Mas vamos começar do começo. **[ANO].**"
   - **Construção:** quem quer o quê e por quê, em batidas curtas, cada uma uma imagem.
   - **Escalada:** o problema piora (guerra, doença, dinheiro).
   - **Virada:** "Mas aí..." / "Então...": a decisão que inverte tudo.
   - **Desfecho:** o resultado mais uma última frase irônica ("...por apenas quatro centavos o acre.").
   - Presente quando soar natural, frases curtas (menos de 20 palavras), **números específicos**, sem perguntas ao espectador, sem chamada para ação, humor leve, palavras simples. Português brasileiro falado e natural, sem gírias que envelheçam rápido. Números e anos escritos como se falam ("mil oitocentos e três").
3. Entregue duas coisas:
   - **Roteiro limpo:** só as palavras a serem faladas, sem títulos, colchetes ou indicações de cena, pronto para colar em uma ferramenta de voz.
   - **Tabela de cenas (beats):** `# | palavras | o que VEMOS | mapa / cena | por que é preciso`. Cada linha precisa dizer o que é literalmente mostrado quando aquelas palavras são faladas.
4. **Passada de precisão:** releia cada afirmação contra a pesquisa. Corrija ou suavize o que você não puder sustentar. Depois **pare** e peça a locução. Se o usuário quiser ElevenLabs, gere **uma única tomada**, com uma voz em português do Brasil e o modelo multilíngue.

### Etapa 3 - locução → ficha de elenco → imagens de storyboard → linha do tempo de SFX
Quando a locução (mp3/wav/m4a) for enviada:
1. Rode a **configuração do projeto** abaixo (uma vez por pasta de vídeo). Copie o áudio para `public/voice.<ext>`. Meça a duração com `ffprobe`.
2. **Tempos das palavras.** Tente, nesta ordem: `creative_transcribe_audio` do ElevenLabs (se estiver conectado), depois `whisper`/`whisper.cpp` local **configurado para português** (idioma `pt`, modelo multilíngue, não um modelo só de inglês como `base.en`), depois peça um SRT. Último recurso: espalhe as palavras do roteiro limpo pelo áudio em proporção ao tamanho das palavras, e diga que fez isso. Salve como `words` no story.json (formato `{w,start,end}` em segundos).
3. **Plano de cenas → `public/story.json`.** Siga as *Regras visuais* abaixo. Para 60-90 s são em geral **24-36 cenas**, cerca de 85% cenas de mapa e cerca de 15% cenas `scene` (closes ao nível do chão para momentos humanos: uma batalha, uma sala do trono, uma praia). Todo texto exibido (rótulos, balões, destaques, anos, títulos) em português.
4. **Ficha de elenco.** Defina cada personagem uma única vez em `story.cast` (o figurino é o visual permanente; nunca o mude por cena). Renderize `npx remotion still src/index.ts CastSheet out/cast.png` e mostre. O usuário aprova os visuais.
5. **Imagens de storyboard.** Rode `python3 scripts/storyboard.py public/story.json out/storyboard`. Isso renderiza um quadro real por cena mais uma folha de contato numerada com notas. Envie a folha (e quadros individuais se pedirem). O usuário aprova ou pede mudanças; edite o story.json e rode de novo só as cenas alteradas.
6. **Linha do tempo de SFX.** Gere os sons com `python3 scripts/make_sfx.py public/sfx`, adicione as deixas em `story.sfx`, depois rode `python3 scripts/sfx_timeline.py public/story.json out/sfx_timeline.html`. Publique ou envie essa página: cada efeito é clicável ao lado de sua cena. **Só mixe os SFX no vídeo depois que o usuário aprovar.**

### Etapa 4 - renderizar, conferir, entregar
1. Renderize: `npx remotion render src/index.ts MapShort out/<slug>.mp4 --concurrency=<núcleos>`. Em um sandbox sem o download do Chrome do Remotion, passe `--browser-executable` apontando para qualquer chrome-headless-shell instalado (por exemplo em `/opt/pw-browsers`). Velocidade: cerca de 1 s por quadro com 2 núcleos; um vídeo de 90 s leva cerca de 45 min ali e muito menos em um PC normal. Use `--scale=0.5` para uma prévia rápida.
2. **Controle de qualidade antes de enviar.** Extraia um quadro a cada ~1,5 s (`ffmpeg -vf fps=0.7`) e olhe. Confira: texto cortado na borda, um rótulo escondido atrás de um personagem, ação minúscula e ilegível, um país errado aceso, um personagem sem nada na mão em uma pose de "segurando", deriva do áudio em relação às legendas, **e acentos e cedilha (ã, ç, é, ô etc.) aparecendo corretamente em todo texto**. Corrija e renderize de novo.
3. Entregue o MP4 **e** um zip da pasta do projeto sem `node_modules` (para o usuário renderizar de novo localmente com `npm i && npx remotion render …`). Em uma linha, diga o que cada etapa aprovou.

## Regras visuais (o que deixa profissional)

**Mostre a coisa, grande e literal.** Toda cena tem um assunto claro. Quando a narração diz "mandou um exército", uma seta de ataque cresce pelo mapa. "Comprou" significa que um saco de dinheiro troca de mãos. "Morreu de febre" significa que os soldados ficam amarelos e tombam. Se mandam um personagem embora, ele realmente se afasta. Improvise a ação que cada frase pede e acrescente uma piada onde couber (queixo caído, espada de baguete, adagas escondidas atrás de um aperto de mão).

**Câmera** (`beat.camera`): desliza do enquadramento anterior ao longo de `move` segundos (padrão 1,1 s, easing cúbico, leve recuo em viagens longas), depois segura com uma aproximação lenta de 4%. Nunca corte entre duas cenas de mapa; deixe a câmera viajar. Guia de zoom (Mercator):
| Enquadramento | zoom |
|---|---|
| Mundo inteiro | 1–1,4 |
| Travessia oceânica (Atlântico, Índico) | 2–2,6 |
| Continente (Europa, América do Norte) | 3,5–5 |
| Região / grupo de países (França+Grã-Bretanha, Bálcãs, Punjab) | 8–12 |
| País único / ilha (Haiti, Sicília, Malta) | 14–22 |
| Cidade / local de batalha | 25–40 |
Escolha o zoom para que a ação preencha os 70% do meio do quadro. Se um país parecer pequeno, aproxime.

**Fronteiras e bandeiras (precisão).**
- `basemap` = o arquivo de historical-basemaps **mais próximo do ano da história sem ser posterior a ele** (`world_1800`, `world_1815`, `world_1914`, `world_bc323`…). Para histórias modernas use `world_2010`.
- Descubra os nomes exatos com `python3 scripts/list_regions.py public/basemap/borders.geojson <texto>` (os nomes saem em inglês, como no conjunto de dados). Case por `NAME` para uma única entidade política, ou por `SUBJECTO` para um império com todas as suas colônias.
- O conjunto de dados tem erros conhecidos (o arquivo de 1800 coloca Quebec sob a França). Olhe o quadro do storyboard de cada destaque. Se uma região errada acender, case por uma lista de `NAME` ou use `clearHighlights`.
- Destaques persistem de uma cena para outra até serem limpos, para que impérios não pisquem. Quando um território muda de mãos, destaque-o de novo com a cor do novo dono.
- As bandeiras vêm de `flag-icons` (modernas). Se a bandeira histórica for diferente (Otomano, Mogol, Espanha 1785, Prússia, Império Russo, SPQR romano…), escreva um SVG simples em `public/flags/<code>.svg`. Nunca mostre uma bandeira anacrônica.
- Código de cores (mantenha consistente dentro de um vídeo): Grã-Bretanha `#C92828`, França `#2B4AA8`, EUA `#2A95A8`, Espanha `#C76D20`, Portugal `#2E8B57`, Otomano `#B22234`/`#8E1B2C`, Rússia `#3C8D3C`, Prússia/Alemanha `#4A4A4A`, Áustria `#E8C547`, Mogol `#3A7D44`, rebeldes `#21335E`, neutro pergaminho.

**Personagens.**
- Um figurino por personagem durante o vídeo inteiro, definido em `cast`. O mesmo `id` em cenas consecutivas fica no lugar (sem reaparecer) e continua de onde estava.
- Tamanho: no mapa têm cerca de 270 px de altura (`size` 1). Use `size` 1,2–1,4 para o personagem principal em uma cena-chave. Nas cenas (`scene`) são muito maiores.
- Posicione-os **de frente um para o outro** ou voltados para aquilo em que atuam (`face: left/right`). Dois personagens conversando ficam a cerca de 250–350 px de distância na tela. Evite todo mundo de frente para a câmera.
- Os itens ficam sempre **na luva** (`hold`). Poses: idle, wave, point, cheer, shock, hold, fight, sad, shrug, think, give. Expressões: smile, grin, open, shock, jawdrop, sad, angry, dead, smug, worried. Mude-as no meio da cena com `poseAt`.
- Coloque os personagens **ao lado** do rótulo de um país, não em cima: desloque cerca de 3–6° no zoom de continente e cerca de 1–2° no zoom de região. Os rótulos sempre são desenhados acima dos personagens de qualquer forma.
- Balões: 1–4 palavras, totalmente dentro do quadro (o motor os limita). Nunca escreva diálogos longos.

**Destaque e foco.** Use preenchimento e flash do território, brilho, selo de destaque com seta desenhada à mão (`callout`), aproximação da câmera ou um ícone que aparece com pop. **Nunca use destaques de círculo em malha/grade.** Na ação principal, aproxime rápido (`camera.move` 0,5–0,7) sobre o objeto na mão do personagem.

**Ritmo.** Um novo evento visual a cada 1,5–3 s: um pop, uma seta, um preenchimento, uma troca de pose ou um movimento de câmera. Cenas `scene` (`mode: "scene"`, `env` = desert, field, beach, sea, snow, palace, throne, battlefield, city, forest, night ou tent) duram 3–5 s e voltam ao mapa com um rápido flash branco. Use `rewind: true` na última cena da abertura fria e `year` na primeira cena depois dela.

**Texto.** Cartões de ano são grandes, serifados e brancos. As legendas têm 2–3 palavras, em Anton, com a palavra atual em amarelo, a cerca de 76% da altura. Todo rótulo, selo e cartão precisa ficar totalmente dentro do quadro, sem nada cortado; confira isso no controle de qualidade. As fontes Gelasio e Anton suportam os acentos do português, mas confira em um teste.

**Som.** Voz em nível total. SFX com ganho 0,4–0,8, sincronizados com a ação exata: whoosh nos movimentos de câmera, pop nas aparições, giz nos preenchimentos, ondas sob os navios, seta mais explosão nos ataques, choque nas lutas, moedas para dinheiro, queixo caído para a piada, rebobinar no rewind, sino para mortes, torcida para vitória. Deixe silêncio limpo entre os golpes. Sem trilha em loop, a menos que o usuário peça.

## Esquema do story.json (todos os tempos em segundos; relativos à cena, salvo indicação)
As chaves e valores técnicos ficam em inglês; os comentários abaixo são só explicação. Todo texto visível (`label`, `text`, `title`, `subtitle`, `note`, `year`) deve ser escrito em português.
```jsonc
{
  "title": "…", "fps": 30, "durationSec": 84.2,           // durationSec = duração da locução
  "voice": "voice.mp3", "basemap": "basemap/borders.geojson",
  "cast": { "napoleon": { "name": "Napoleão", "costume": { "coat": "#1f3a8a", "vest": "#f1ead6", "sash": "#c62828", "hat": "bicorne", "hair": "short", "epaulets": true, "collar": "cravat" } } },
  "beats": [{
    "start": 0, "end": 3.1, "mode": "map",                 // segundos absolutos na locução
    "camera": { "center": [-40, 35], "zoom": 2.2, "move": 1.1, "drift": 0.04, "shake": 0 },
    "highlights": [{ "match": ["France"], "by": "NAME", "fill": "#2B4AA8", "label": "França", "flag": "fr", "t": 0.3, "labelAt": [2.5, 46.5] }],
    "routes": [{ "from": [-74, 39], "to": [-4, 47], "kind": "ship|attack|trade|march|line", "t0": 0.4, "t1": 2.6, "sailFlag": "us", "count": 3, "color": "#C92828", "label": "Atlântico" }],
    "pins": [{ "at": [-90.07, 29.95], "label": "Nova Orleans", "icon": "city", "t": 1.2, "labelSide": "right" }],
    "props": [{ "icon": "coins", "at": [-72, 19], "t": 1.0, "count": 4, "label": "$$$", "moveTo": [-60, 30] }],
    "characters": [{ "id": "napoleon", "at": [6, 47], "face": "left", "pose": "point", "expr": "smug", "hold": "sword", "enter": 0.3,
                     "moveTo": [10, 48], "moveStart": 0.8, "moveEnd": 2, "fall": null, "tint": null,
                     "poseAt": [{ "t": 1.8, "expr": "jawdrop", "pose": "shock" }], "bubble": { "text": "É MEU!", "t": 1.2, "style": "speech|cloud|badge" } }],
    "callout": { "text": "O TERRITÓRIO INTEIRO?!", "at": [-95, 41], "t": 1.5 },
    "year": "1802", "rewind": false, "clearHighlights": false,
    "env": "beach", "bgImage": null,                        // modo scene: os personagens usam x,y (0..1) em vez de at
    "title": "…", "subtitle": "…",                          // modo card
    "note": "nota do storyboard: o que acontece + por que é preciso"
  }],
  "words": [{ "w": "O", "start": 0.12, "end": 0.25 }],
  "sfx": [{ "t": 0.1, "file": "whoosh.wav", "gain": 0.6 }]   // segundos absolutos
}
```
Chapéus: none, bicorne, tricorne, crown, tophat, shako, turban, roman, fez, pickelhaube, kepi, viking, cap, wig, laurel, headscarf, pith. Cabelos: none, short, long, curly, bun, wig. Barbas: full, moustache, goatee. Itens na mão: sword, dagger, musket, spear, flag (`holdFlag`), scroll, letter, map, moneybag, briefcase, baguette, crown, goblet, torch, pointer, coin. Ícones: city, capital, castle, battle, fire, bomb, skull, coins, gold, moneybag, crown, cannon, tent, ship, scroll, treaty, church, mosque, pyramid, tree, mountain, wheat, barrel, sugar, check, cross, question, exclaim, sword, plague. Se uma história precisar de uma peça de figurino, ícone ou item que não existe, **acrescente em Chibi.tsx / Props.tsx** no mesmo estilo chapado com contorno. Não improvise com algo sem relação.

## Configuração do projeto (rode uma vez por vídeo)
```bash
mkdir -p ~/map-<slug> && cd ~/map-<slug>
npm init -y >/dev/null
npm i remotion@4 @remotion/cli@4 @remotion/fonts@4 react@19 react-dom@19 d3-geo topojson-client world-atlas flag-icons
npm i -D typescript @types/react @types/d3-geo @types/topojson-client
pip install numpy scipy pillow --break-system-packages -q 2>/dev/null || true
mkdir -p src scripts public/{flags,fonts,sfx,basemap} out
# fontes (rótulos serifados em negrito + legendas Anton): copie as do sistema, senão baixe do repositório google/fonts
for f in "gelasio/Gelasio[wght].ttf:Gelasio.ttf" "anton/Anton-Regular.ttf:Anton.ttf"; do src=${f%%:*}; dst=${f##*:}
  cp "/usr/share/fonts/truetype/google-fonts/ofl/$src" public/fonts/$dst 2>/dev/null || curl -sL "https://raw.githubusercontent.com/google/fonts/main/ofl/$src" -o public/fonts/$dst; done
# litoral (real, Natural Earth 1:50m)
node -e "const t=require('topojson-client'),l=require('world-atlas/land-50m.json');require('fs').writeFileSync('public/basemap/land.geojson',JSON.stringify(t.feature(l,l.objects.land)))"
# fronteiras da época: escolha o arquivo do ano (world_1800, world_1914, world_bc323 …)
curl -sL https://raw.githubusercontent.com/aourednik/historical-basemaps/master/geojson/world_YEAR.geojson -o public/basemap/borders.geojson
# bandeiras de que você precisa (ISO alfa-2): 
for c in fr gb us es; do cp node_modules/flag-icons/flags/4x3/$c.svg public/flags/; done
```
Depois escreva todo arquivo da seção **Código-fonte do motor** abaixo exatamente como está (src/…, scripts/…, tsconfig.json), escreva `public/story.json` e confira com `npx tsc -p .`. Ao editar o motor para um efeito novo, mantenha a API existente funcionando: adicione opções novas, não remova as antigas.

## Armadilhas aprendidas na construção
- Orientação de anéis no GeoJSON de GIS: o `geo.ts` corrige anéis anti-horários. Sem isso, um país preenche o globo inteiro.
- Os preenchimentos de território são recortados pelo litoral real, porque os polígonos históricos são mais grosseiros que a costa.
- A textura de relevo vive no espaço do mapa, então se move e escala com o mapa em vez de "ferver". A região do filtro é limitada à janela visível para continuar rápido.
- Rótulos e bandeiras são renderizados no espaço da tela em uma camada **acima** dos personagens, para ficarem nítidos e nunca cobertos.
- O `--concurrency` do Remotion não pode passar do número de núcleos da CPU.
- Personagens que não estão na próxima cena encolhem e saem nos últimos 0,22 s de uma cena, para que nada desapareça de repente no meio de um movimento de câmera.
- Virar para a esquerda espelha a figura inteira (imagens de bandeira seguradas também espelham). Para uma bandeira legível, vire para a direita ou use uma bandeira do mapa.
- **Texto em português:** os rótulos de países vêm do `label` do story.json (em português), enquanto `match` continua usando os nomes em inglês do conjunto de dados. Não traduza o `match`, ou nenhum país vai acender.

## Código-fonte do motor

### `tsconfig.json`
````json
{ "compilerOptions": { "target": "ES2020", "module": "ESNext", "moduleResolution": "bundler", "jsx": "react-jsx", "strict": true, "skipLibCheck": true, "esModuleInterop": true, "resolveJsonModule": true, "noEmit": true }, "include": ["src"] }
````

### `src/index.ts`
````ts
import { registerRoot } from "remotion";
import { Root } from "./Root";
registerRoot(Root);
````

### `src/Root.tsx`
````tsx
import React from "react";
import { Composition, staticFile } from "remotion";
import { loadFonts } from "./fonts";
import { MapVideo } from "./Video";
import { CastSheet } from "./CastSheet";
import type { Story } from "./types";

loadFonts();

const loadStory = async (props: { story: Story | null }) => {
  const story: Story = props.story ?? (await fetch(staticFile("story.json")).then((r) => r.json()));
  return story;
};

export const Root: React.FC = () => (
  <>
  <Composition
    id="CastSheet"
    component={CastSheet as any}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={1}
    defaultProps={{ story: null as unknown as Story }}
    calculateMetadata={async ({ props }) => ({ props: { story: await loadStory(props as any) } })}
  />
  <Composition
    id="MapShort"
    component={MapVideo as any}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={300}
    defaultProps={{ story: null as unknown as Story }}
    calculateMetadata={async ({ props }) => {
      const story: Story = props.story ?? (await fetch(staticFile("story.json")).then((r) => r.json()));
      return { props: { story }, fps: story.fps ?? 30, durationInFrames: Math.ceil(story.durationSec * (story.fps ?? 30)) };
    }}
  />
  </>
);
````

### `src/types.ts`
````ts
export type LonLat = [number, number];

export type Costume = {
  skin?: string; // face colour
  coat: string; // main body colour
  vest?: string; // front panel colour (omit for none)
  sash?: string; // diagonal sash colour
  belt?: string;
  hat?: "none" | "bicorne" | "tricorne" | "crown" | "tophat" | "shako" | "turban" | "roman" | "fez" | "pickelhaube" | "kepi" | "viking" | "cap" | "wig" | "laurel" | "headscarf" | "pith";
  hatColor?: string;
  plume?: string;
  hair?: "none" | "short" | "long" | "curly" | "bun" | "wig";
  hairColor?: string;
  beard?: "none" | "full" | "moustache" | "goatee";
  beardColor?: string;
  epaulets?: boolean;
  collar?: "none" | "cravat" | "ruff" | "tie";
};

export type CastMember = { name: string; costume: Costume };

export type Pose = "idle" | "wave" | "point" | "cheer" | "shock" | "hold" | "fight" | "sad" | "shrug" | "think" | "give";
export type Expr = "smile" | "grin" | "open" | "shock" | "jawdrop" | "sad" | "angry" | "dead" | "smug" | "worried";
export type HoldItem = "none" | "sword" | "scroll" | "moneybag" | "baguette" | "flag" | "musket" | "spear" | "map" | "crown" | "goblet" | "briefcase" | "torch" | "dagger" | "pointer" | "coin" | "letter";

export type CharacterInBeat = {
  id: string; // key into story.cast
  at?: LonLat; // map mode: geographic position
  x?: number; // scene mode: 0..1 across the screen
  y?: number; // scene mode: 0..1 ground line (default 0.78)
  moveTo?: LonLat | [number, number]; // map: lon/lat, scene: [x,y]
  moveStart?: number; // seconds from beat start
  moveEnd?: number;
  hop?: boolean; // bouncy walk while moving (default true)
  enter?: number; // seconds from beat start when it pops in
  exit?: number; // seconds from beat start when it pops out
  pose?: Pose;
  poseAt?: { t: number; pose?: Pose; expr?: Expr; hold?: HoldItem; face?: "left" | "right" | "front" }[];
  expr?: Expr;
  face?: "left" | "right" | "front";
  hold?: HoldItem;
  holdFlag?: string; // flag code when hold = "flag"
  size?: number; // 1 = default (≈ 230px tall on map, larger in scenes)
  fall?: number; // seconds from beat start: tips over
  tint?: string; // e.g. sick yellow
  bubble?: { text: string; t: number; style?: "cloud" | "speech" | "badge"; dur?: number };
};

export type Highlight = {
  match: string[]; // names to match
  by?: "NAME" | "SUBJECTO" | "PARTOF";
  fill: string;
  label?: string;
  labelAt?: LonLat;
  labelSize?: number;
  flag?: string; // file in public/flags without .svg
  t?: number; // seconds from beat start when it fills in
  pulse?: boolean;
};

export type Route = {
  from: LonLat;
  to: LonLat;
  via?: LonLat; // control point for the curve
  kind: "attack" | "ship" | "trade" | "march" | "line";
  color?: string;
  t0?: number;
  t1?: number;
  label?: string;
  sailFlag?: string; // ship sail colour/flag
  count?: number; // ships in a fleet
};

export type Pin = { at: LonLat; label?: string; icon?: PropIcon; t?: number; size?: number; labelSide?: "left" | "right" | "top" | "bottom" };

export type PropIcon = "city" | "castle" | "capital" | "battle" | "skull" | "coins" | "gold" | "crown" | "cannon" | "tent" | "fire" | "ship" | "scroll" | "moneybag" | "church" | "mosque" | "pyramid" | "tree" | "mountain" | "wheat" | "barrel" | "sugar" | "check" | "cross" | "question" | "exclaim" | "sword" | "treaty" | "bomb" | "plague";

export type PropInBeat = {
  icon: PropIcon;
  at?: LonLat;
  x?: number;
  y?: number;
  t?: number;
  size?: number;
  moveTo?: LonLat | [number, number];
  moveStart?: number;
  moveEnd?: number;
  label?: string;
  count?: number; // repeat in a small cluster (e.g. coins, soldiers)
};

export type Camera = { center: LonLat; zoom: number; move?: number; drift?: number; shake?: number };

export type Beat = {
  start: number; // seconds in the voice-over
  end: number;
  mode?: "map" | "scene" | "card";
  camera?: Camera; // map mode
  env?: "desert" | "field" | "beach" | "sea" | "snow" | "palace" | "battlefield" | "city" | "forest" | "night" | "throne" | "tent";
  bgImage?: string; // optional scene background image in public/
  highlights?: Highlight[];
  routes?: Route[];
  pins?: Pin[];
  characters?: CharacterInBeat[];
  props?: PropInBeat[];
  year?: string;
  rewind?: boolean; // VHS rewind overlay at the end of this beat
  title?: string; // big centred title card (card mode)
  subtitle?: string;
  callout?: { text: string; at?: LonLat; x?: number; y?: number; t?: number };
  clearHighlights?: boolean | string[]; // drop persisted highlights (all, or by match key "A|B")
  note?: string; // storyboard note: what happens and why
};

export type Word = { w: string; start: number; end: number };
export type Sfx = { t: number; file: string; gain?: number };

export type Story = {
  title: string;
  fps: number;
  durationSec: number;
  voice?: string; // file in public/
  voiceGain?: number;
  music?: string;
  musicGain?: number;
  basemap: string; // e.g. "basemap/borders.geojson"
  cast: Record<string, CastMember>;
  beats: Beat[];
  words?: Word[];
  sfx?: Sfx[];
  showCaptions?: boolean;
};
````

### `src/fonts.ts`
````ts
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";
export const SERIF = "MapSerif, Gelasio, Georgia, serif";
export const DISPLAY = "MapDisplay, Anton, Impact, sans-serif";
export const loadFonts = () =>
  Promise.all([
    loadFont({ family: "MapSerif", url: staticFile("fonts/Gelasio.ttf"), weight: "100 900" }),
    loadFont({ family: "MapDisplay", url: staticFile("fonts/Anton.ttf") }),
  ]);
````

### `src/geo.ts`
````ts
import { geoArea, geoCentroid, geoMercator, geoPath } from "d3-geo";
import { useEffect, useState } from "react";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";
import type { Camera, LonLat } from "./types";

export const W = 1080;
export const H = 1920;
// Fixed world projection. zoom 1 = whole world (360° of longitude) across the 1080px width.
export const projection = geoMercator()
  .scale(W / (2 * Math.PI))
  .translate([0, 0])
  .precision(0.2);
const pathGen = geoPath(projection);

export const project = (p: LonLat): [number, number] => {
  const r = projection(p);
  return r ? [r[0], r[1]] : [0, 0];
};

// GeoJSON from GIS tools is often counter-clockwise; d3-geo needs clockwise outer rings or
// a polygon becomes "the whole world minus the country". Fix each polygon.
const fixWinding = (geom: any) => {
  if (!geom) return geom;
  const fixPoly = (rings: number[][][]) => {
    const area = geoArea({ type: "Polygon", coordinates: rings } as any);
    if (area > 2 * Math.PI) return rings.map((r) => [...r].reverse());
    return rings;
  };
  if (geom.type === "Polygon") return { ...geom, coordinates: fixPoly(geom.coordinates) };
  if (geom.type === "MultiPolygon") return { ...geom, coordinates: geom.coordinates.map(fixPoly) };
  return geom;
};

export type Region = { name: string; subj: string; partof: string; d: string; centroid: [number, number] };
export type Geo = { landD: string; regions: Region[] };

const cache: Record<string, Promise<Geo>> = {};
const load = (basemap: string): Promise<Geo> => {
  if (!cache[basemap]) {
    cache[basemap] = (async () => {
      const [land, borders] = await Promise.all([
        fetch(staticFile("basemap/land.geojson")).then((r) => r.json()),
        fetch(staticFile(basemap)).then((r) => r.json()),
      ]);
      const landFeatures = (land.features ?? [land]).map((f: any) => ({ ...f, geometry: fixWinding(f.geometry) }));
      const landD = landFeatures.map((f: any) => pathGen(f) ?? "").join(" ");
      const regions: Region[] = (borders.features ?? [])
        .filter((f: any) => f.geometry)
        .map((f: any) => {
          const fixed = { ...f, geometry: fixWinding(f.geometry) };
          const c = geoCentroid(fixed);
          return {
            name: f.properties?.NAME ?? "",
            subj: f.properties?.SUBJECTO ?? "",
            partof: f.properties?.PARTOF ?? "",
            d: pathGen(fixed) ?? "",
            centroid: project(c as LonLat),
          };
        });
      return { landD, regions };
    })();
  }
  return cache[basemap];
};

export const useGeo = (basemap: string): Geo | null => {
  const [geo, setGeo] = useState<Geo | null>(null);
  const [handle] = useState(() => delayRender("Loading map data"));
  useEffect(() => {
    load(basemap)
      .then((g) => {
        setGeo(g);
        continueRender(handle);
      })
      .catch((e) => cancelRender(e));
  }, [basemap, handle]);
  return geo;
};

// ---- Camera -------------------------------------------------------------
export type CamState = { cx: number; cy: number; z: number; rot: number };

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const camFor = (c: Camera): CamState => {
  const [x, y] = project(c.center);
  return { cx: x, cy: y, z: c.zoom, rot: 0 };
};

/**
 * Smooth camera: glides from the previous beat's framing to this one over `move` seconds
 * (log-space zoom so zoom-ins feel even), then holds with a slow push-in drift.
 * If both framings are far apart it pulls out a little mid-move (fly-to arc).
 */
export const cameraAt = (prev: Camera | undefined, cur: Camera, tInBeat: number, beatLen: number, frame: number): CamState => {
  const to = camFor(cur);
  const move = cur.move ?? 1.1;
  const driftAmt = cur.drift ?? 0.04;
  let s: CamState;
  if (!prev || tInBeat >= move) {
    s = { ...to };
  } else {
    const from = camFor(prev);
    const p = easeInOut(Math.min(1, Math.max(0, tInBeat / move)));
    const dist = Math.hypot(to.cx - from.cx, to.cy - from.cy) * Math.max(from.z, to.z);
    const arc = Math.min(0.55, dist / 2600); // pull back when travelling far
    const lz = Math.log(from.z) + (Math.log(to.z) - Math.log(from.z)) * p - arc * Math.sin(Math.PI * p);
    s = { cx: from.cx + (to.cx - from.cx) * p, cy: from.cy + (to.cy - from.cy) * p, z: Math.exp(lz), rot: 0 };
  }
  // drift after the move settles: slow push-in over the remaining beat
  const settle = prev ? move : 0;
  const rest = Math.max(0.001, beatLen - settle);
  const dp = Math.min(1, Math.max(0, (tInBeat - settle) / rest));
  s.z *= 1 + driftAmt * dp;
  if (cur.shake && tInBeat < 0.6) {
    const a = cur.shake * (1 - tInBeat / 0.6) * 6;
    s.cx += (Math.sin(frame * 2.3) * a) / s.z;
    s.cy += (Math.cos(frame * 3.1) * a) / s.z;
  }
  return s;
};

export const toScreen = (cam: CamState, p: [number, number]): [number, number] => [W / 2 + (p[0] - cam.cx) * cam.z, H * 0.46 + (p[1] - cam.cy) * cam.z];
export const geoToScreen = (cam: CamState, ll: LonLat) => toScreen(cam, project(ll));
export const camTransform = (cam: CamState) => `translate(${W / 2} ${H * 0.46}) scale(${cam.z}) translate(${-cam.cx} ${-cam.cy})`;
````

### `src/MapLayer.tsx`
````tsx
import React from "react";
import { interpolate, staticFile } from "remotion";
import { camTransform, CamState, Geo, H, project, toScreen, W } from "./geo";
import type { Highlight } from "./types";
import { SERIF } from "./fonts";

const OCEAN = "#4B7282";
const OCEAN_DEEP = "#3A5F70";
const SHALLOW = "#7FA6AE";
const LAND = "#D2BE94";
const BORDER = "#6B5A3E";

type Props = { geo: Geo; cam: CamState; highlights: { h: Highlight; t: number }[]; fps: number };

const regionMatches = (r: Geo["regions"][number], h: Highlight) => {
  const key = h.by ?? "NAME";
  const v = key === "SUBJECTO" ? r.subj : key === "PARTOF" ? r.partof : r.name;
  return h.match.some((m) => m.toLowerCase() === v.toLowerCase());
};

export const MapLayer: React.FC<Props> = ({ geo, cam, highlights }) => {
  // visible window in map space (filter regions are clamped to it to keep rendering fast)
  const vx = cam.cx - W / 2 / cam.z;
  const vy = cam.cy - (H * 0.46) / cam.z;
  const vw = W / cam.z;
  const vh = H / cam.z;
  const reliefFreq = 0.16; // map-space noise -> moves and scales with the map, never "boils"

  const lit = highlights.map(({ h, t }) => {
    const regs = geo.regions.filter((r) => regionMatches(r, h));
    const appear = interpolate(t, [0, 0.45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return { h, regs, appear, t };
  });

  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="ocean" cx="50%" cy="42%" r="75%">
          <stop offset="0%" stopColor="#5A8494" />
          <stop offset="70%" stopColor={OCEAN} />
          <stop offset="100%" stopColor={OCEAN_DEEP} />
        </radialGradient>
        <clipPath id="landClip" clipPathUnits="userSpaceOnUse">
          <path d={geo.landD} />
        </clipPath>
        {/* raised-relief hillshade: fractal noise lit from the north-west */}
        <filter id="relief" filterUnits="userSpaceOnUse" x={vx} y={vy} width={vw} height={vh} colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency={reliefFreq} numOctaves={4} seed={7} result="n" />
          <feDiffuseLighting in="n" surfaceScale={1.4 / Math.sqrt(cam.z)} lightingColor="#fff" diffuseConstant={1.0} result="light0">
            <feDistantLight azimuth={225} elevation={48} />
          </feDiffuseLighting>
          {/* compress the lighting so it reads as gentle terrain, not crumpled paper */}
          <feComponentTransfer in="light0" result="light">
            <feFuncR type="linear" slope={0.3} intercept={0.74} />
            <feFuncG type="linear" slope={0.3} intercept={0.74} />
            <feFuncB type="linear" slope={0.3} intercept={0.74} />
          </feComponentTransfer>
          <feComposite in="light" in2="SourceGraphic" operator="in" result="lightIn" />
          <feBlend in="SourceGraphic" in2="lightIn" mode="multiply" />
        </filter>
        {/* screen-space shadow + shallow-water halo so land looks raised above the sea */}
        <filter id="coast" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation={4} result="d" />
          <feGaussianBlur in="d" stdDeviation={10} result="db" />
          <feFlood floodColor={SHALLOW} floodOpacity={0.55} />
          <feComposite in2="db" operator="in" result="halo" />
          <feGaussianBlur in="SourceAlpha" stdDeviation={5} result="sb" />
          <feOffset in="sb" dx={5} dy={8} result="so" />
          <feFlood floodColor="#0d1f26" floodOpacity={0.55} />
          <feComposite in2="so" operator="in" result="shadow" />
          <feMerge>
            <feMergeNode in="halo" />
            <feMergeNode in="shadow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={7} />
        </filter>
        <radialGradient id="vignette" cx="50%" cy="45%" r="70%">
          <stop offset="60%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.38} />
        </radialGradient>
      </defs>

      <rect width={W} height={H} fill="url(#ocean)" />

      <g filter="url(#coast)">
        <g transform={camTransform(cam)}>
          <path d={geo.landD} fill={LAND} filter="url(#relief)" />
        </g>
      </g>

      <g transform={camTransform(cam)}>
        {/* territory fills, clipped to the real coastline */}
        <g clipPath="url(#landClip)">
          {lit.map(({ h, regs, appear }, i) => (
            <g key={i} opacity={appear} filter="url(#relief)">
              {regs.map((r, j) => (
                <path key={j} d={r.d} fill={h.fill} />
              ))}
            </g>
          ))}
        </g>
        {/* all borders of the era, thin */}
        <g fill="none" stroke={BORDER} strokeOpacity={0.55} strokeWidth={1.3} vectorEffect="non-scaling-stroke" clipPath="url(#landClip)">
          {geo.regions.map((r, i) => (
            <path key={i} d={r.d} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
        {/* coastline */}
        <path d={geo.landD} fill="none" stroke="#3B3122" strokeWidth={2.2} vectorEffect="non-scaling-stroke" />
        {/* highlighted territories: bold black outline + a brief white flash on arrival */}
        {lit.map(({ h, regs, appear, t }, i) => {
          const flash = h.pulse === false ? 0 : interpolate(t, [0.1, 0.35, 0.9], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <g key={i} clipPath="url(#landClip)" opacity={appear}>
              {flash > 0 &&
                regs.map((r, j) => (
                  <path key={"f" + j} d={r.d} fill="none" stroke="#FFF6C8" strokeOpacity={flash} strokeWidth={14} vectorEffect="non-scaling-stroke" filter="url(#glow)" />
                ))}
              {regs.map((r, j) => (
                <path key={j} d={r.d} fill="none" stroke="#141414" strokeWidth={3.6} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
          );
        })}
      </g>

      <rect width={W} height={H} fill="url(#vignette)" pointerEvents="none" />
    </svg>
  );
};

/** Country labels + flags, drawn ABOVE characters and props so they are never hidden. */
export const MapLabels: React.FC<Props> = ({ geo, cam, highlights }) => {
  const lit = highlights.map(({ h, t }) => {
    const regs = geo.regions.filter((r) => regionMatches(r, h));
    const appear = interpolate(t, [0, 0.45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return { h, regs, appear, t };
  });
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      {/* labels + flags in screen space so they stay crisp and readable at any zoom */}
      {lit.map(({ h, regs, appear, t }, i) => {
        if (!h.label || regs.length === 0) return null;
        let p: [number, number];
        if (h.labelAt) {
          p = toScreen(cam, project(h.labelAt));
        } else {
          // centroid of the biggest matching piece
          const big = regs.reduce((a, b) => (b.d.length > a.d.length ? b : a));
          p = toScreen(cam, big.centroid);
        }
        const s = interpolate(t, [0.15, 0.4, 0.55], [0.6, 1.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const size = h.labelSize ?? 58;
        const flagW = size * 1.15;
        return (
          <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${s})`} opacity={appear}>
            {h.flag && (
              <g transform={`translate(${-flagW / 2} ${-size * 1.95})`}>
                <rect x={-4} y={-4} width={flagW + 8} height={flagW * 0.75 + 8} rx={6} fill="#fff" stroke="#141414" strokeWidth={3} />
                <image href={staticFile(`flags/${h.flag}.svg`)} width={flagW} height={flagW * 0.75} preserveAspectRatio="none" />
              </g>
            )}
            <text textAnchor="middle" fontFamily={SERIF} fontWeight={800} fontSize={size} fill="#fff" stroke="#141414" strokeWidth={size * 0.16} paintOrder="stroke" strokeLinejoin="round">
              {h.label}
            </text>
          </g>
        );
      })}

    </svg>
  );
};
````

### `src/Chibi.tsx`
````tsx
import React from "react";
import { staticFile } from "remotion";
import type { Costume, Expr, HoldItem, Pose } from "./types";

// Chibi peg-doll: legless bell/pawn body, big round head (≈1:2 head:body), two black dot eyes,
// no nose, simple line mouth, thin black stick arms with white cartoon gloves.
// Local canvas 240 x 330, feet (base) at (120, 318). Everything a character holds sits IN the glove.

const INK = "#161616";
const OUT = 5;

type ArmSet = { l: [number, number]; r: [number, number]; lElbow?: [number, number]; rElbow?: [number, number] };
const SH_L: [number, number] = [86, 196];
const SH_R: [number, number] = [154, 196];

const ARMS: Record<Pose, ArmSet> = {
  idle: { l: [66, 262], r: [174, 262] },
  wave: { l: [66, 262], r: [204, 128], rElbow: [196, 178] },
  point: { l: [70, 258], r: [230, 186], rElbow: [196, 196] },
  cheer: { l: [44, 120], r: [196, 120], lElbow: [56, 170], rElbow: [184, 170] },
  shock: { l: [78, 128], r: [162, 128], lElbow: [58, 178], rElbow: [182, 178] },
  hold: { l: [70, 258], r: [196, 222], rElbow: [184, 232] },
  fight: { l: [62, 240], r: [206, 142], rElbow: [198, 190] },
  sad: { l: [100, 272], r: [140, 272] },
  shrug: { l: [40, 168], r: [200, 168], lElbow: [58, 210], rElbow: [182, 210] },
  think: { l: [70, 258], r: [146, 152], rElbow: [190, 210] },
  give: { l: [70, 258], r: [222, 214], rElbow: [190, 214] },
};

const Hat: React.FC<{ c: Costume }> = ({ c }) => {
  const col = c.hatColor ?? "#1b1b1b";
  const plume = c.plume ?? "#c62828";
  switch (c.hat) {
    case "bicorne":
      return (
        <g>
          <path d="M 22 66 Q 120 -18 218 66 Q 170 44 120 46 Q 70 44 22 66 Z" fill={col} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
          <path d="M 30 62 Q 120 52 210 62" fill="none" stroke="#d4a72c" strokeWidth={6} />
          <circle cx={120} cy={30} r={11} fill="#1f4fbf" stroke="#fff" strokeWidth={5} />
          <circle cx={120} cy={30} r={4} fill="#d62828" />
        </g>
      );
    case "tricorne":
      return (
        <g>
          <path d="M 34 60 Q 60 6 120 10 Q 180 6 206 60 Q 160 40 120 52 Q 80 40 34 60 Z" fill={col} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
          <path d="M 40 58 Q 80 40 120 52 Q 160 40 200 58" fill="none" stroke="#d4a72c" strokeWidth={5} />
        </g>
      );
    case "crown":
      return (
        <g>
          <path d="M 64 56 L 60 6 L 88 30 L 120 0 L 152 30 L 180 6 L 176 56 Z" fill="#F2C230" stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
          <circle cx={120} cy={40} r={8} fill="#c62828" stroke={INK} strokeWidth={3} />
          <circle cx={86} cy={44} r={6} fill="#1f4fbf" stroke={INK} strokeWidth={3} />
          <circle cx={154} cy={44} r={6} fill="#2e8b3a" stroke={INK} strokeWidth={3} />
        </g>
      );
    case "tophat":
      return (
        <g>
          <rect x={72} y={-30} width={96} height={86} rx={6} fill={col} stroke={INK} strokeWidth={OUT} />
          <rect x={72} y={30} width={96} height={14} fill="#7a1c1c" />
          <ellipse cx={120} cy={58} rx={72} ry={12} fill={col} stroke={INK} strokeWidth={OUT} />
        </g>
      );
    case "shako":
      return (
        <g>
          <path d="M 76 60 L 82 -6 L 158 -6 L 164 60 Z" fill={col} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
          <path d="M 70 62 Q 120 78 170 62 L 168 54 Q 120 66 72 54 Z" fill="#111" stroke={INK} strokeWidth={3} />
          <path d="M 82 4 L 158 4" stroke="#d4a72c" strokeWidth={6} />
          <ellipse cx={120} cy={-26} rx={11} ry={22} fill={plume} stroke={INK} strokeWidth={3} />
          <circle cx={120} cy={28} r={9} fill="#d4a72c" stroke={INK} strokeWidth={3} />
        </g>
      );
    case "turban":
      return (
        <g>
          <path d="M 52 70 Q 44 8 120 2 Q 196 8 188 70 Q 120 50 52 70 Z" fill={col === "#1b1b1b" ? "#f4f1e8" : col} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
          <path d="M 60 52 Q 120 24 180 52 M 64 34 Q 120 10 176 34" fill="none" stroke={INK} strokeOpacity={0.35} strokeWidth={4} />
          <circle cx={120} cy={40} r={10} fill="#c62828" stroke="#F2C230" strokeWidth={4} />
          <path d="M 120 30 Q 110 0 132 -12" fill="none" stroke={plume} strokeWidth={7} strokeLinecap="round" />
        </g>
      );
    case "roman":
      return (
        <g>
          <path d="M 52 74 Q 50 6 120 4 Q 190 6 188 74 L 170 74 Q 166 36 120 34 Q 74 36 70 74 Z" fill="#D9A93A" stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
          <path d="M 70 16 Q 120 -44 170 16 Q 120 -6 70 16 Z" fill={plume} stroke={INK} strokeWidth={4} />
        </g>
      );
    case "fez":
      return (
        <g>
          <path d="M 82 54 L 90 0 L 150 0 L 158 54 Z" fill={col === "#1b1b1b" ? "#b81d24" : col} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
          <path d="M 120 0 Q 150 10 152 44" fill="none" stroke="#111" strokeWidth={4} />
        </g>
      );
    case "pickelhaube":
      return (
        <g>
          <path d="M 56 66 Q 56 10 120 8 Q 184 10 184 66 Z" fill={col} stroke={INK} strokeWidth={OUT} />
          <path d="M 112 10 L 120 -34 L 128 10 Z" fill="#d4a72c" stroke={INK} strokeWidth={3} />
          <circle cx={120} cy={40} r={10} fill="#d4a72c" stroke={INK} strokeWidth={3} />
        </g>
      );
    case "kepi":
      return (
        <g>
          <path d="M 70 62 L 78 10 L 162 10 L 170 62 Z" fill={col} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
          <path d="M 60 64 Q 120 84 180 64 L 172 56 L 68 56 Z" fill="#111" />
        </g>
      );
    case "viking":
      return (
        <g>
          <path d="M 56 70 Q 56 10 120 8 Q 184 10 184 70 Z" fill="#9aa3ad" stroke={INK} strokeWidth={OUT} />
          <path d="M 58 46 Q 20 30 26 -10 Q 46 30 72 34" fill="#f1ead6" stroke={INK} strokeWidth={4} />
          <path d="M 182 46 Q 220 30 214 -10 Q 194 30 168 34" fill="#f1ead6" stroke={INK} strokeWidth={4} />
          <path d="M 120 10 L 120 70" stroke={INK} strokeWidth={4} />
        </g>
      );
    case "cap":
      return (
        <g>
          <path d="M 60 62 Q 60 16 120 14 Q 180 16 180 62 Z" fill={col} stroke={INK} strokeWidth={OUT} />
          <path d="M 120 60 L 200 64 Q 198 76 120 72 Z" fill={col} stroke={INK} strokeWidth={4} />
        </g>
      );
    case "laurel":
      return (
        <g fill="#4f8a2b" stroke={INK} strokeWidth={3}>
          {Array.from({ length: 7 }).map((_, i) => (
            <ellipse key={i} cx={70 + i * 17} cy={52 - Math.sin((i / 6) * Math.PI) * 18} rx={10} ry={6} transform={`rotate(${-40 + i * 13} ${70 + i * 17} ${52 - Math.sin((i / 6) * Math.PI) * 18})`} />
          ))}
        </g>
      );
    case "headscarf":
      return <path d="M 50 110 Q 40 20 120 16 Q 200 20 190 110 Q 186 60 120 52 Q 54 60 50 110 Z" fill={col === "#1b1b1b" ? "#7b4a9a" : col} stroke={INK} strokeWidth={OUT} />;
    case "pith":
      return (
        <g>
          <ellipse cx={120} cy={60} rx={86} ry={14} fill="#e8dcb4" stroke={INK} strokeWidth={OUT} />
          <path d="M 66 60 Q 66 8 120 6 Q 174 8 174 60 Z" fill="#e8dcb4" stroke={INK} strokeWidth={OUT} />
        </g>
      );
    default:
      return null;
  }
};

const Hair: React.FC<{ c: Costume; back?: boolean }> = ({ c, back }) => {
  const col = c.hairColor ?? "#3a2717";
  if (c.hat === "wig" || c.hair === "wig") {
    // powdered wig with side curls
    const w = c.hairColor ?? "#f3f0ea";
    return back ? (
      <path d="M 60 150 Q 34 100 62 54 Q 120 10 178 54 Q 206 100 180 150 Z" fill={w} stroke={INK} strokeWidth={OUT} />
    ) : (
      <g fill={w} stroke={INK} strokeWidth={4}>
        <ellipse cx={58} cy={118} rx={16} ry={13} />
        <ellipse cx={182} cy={118} rx={16} ry={13} />
        <path d="M 66 70 Q 120 30 174 70 Q 150 52 120 56 Q 90 52 66 70 Z" />
      </g>
    );
  }
  if (back) {
    if (c.hair === "long") return <path d="M 58 168 Q 40 90 70 50 Q 120 22 170 50 Q 200 90 182 168 Z" fill={col} stroke={INK} strokeWidth={OUT} />;
    if (c.hair === "bun") return <circle cx={120} cy={30} r={24} fill={col} stroke={INK} strokeWidth={OUT} />;
    return null;
  }
  if (c.hair === "none" || !c.hair) return null;
  if (c.hair === "curly")
    return (
      <g fill={col} stroke={INK} strokeWidth={3}>
        {[70, 92, 116, 140, 164, 82, 152].map((x, i) => (
          <circle key={i} cx={x} cy={i > 4 ? 66 : 54 - Math.sin(((x - 70) / 94) * Math.PI) * 12} r={17} />
        ))}
      </g>
    );
  return <path d="M 60 96 Q 56 40 120 36 Q 184 40 180 96 Q 170 66 140 62 Q 120 74 96 62 Q 70 66 60 96 Z" fill={col} stroke={INK} strokeWidth={4} />;
};

const Mouth: React.FC<{ e: Expr; dx: number }> = ({ e, dx }) => {
  const cx = 120 + dx;
  switch (e) {
    case "grin":
      return <path d={`M ${cx - 20} 128 Q ${cx} 150 ${cx + 20} 128 Z`} fill="#5a1414" stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
    case "open":
      return <ellipse cx={cx} cy={134} rx={9} ry={11} fill="#5a1414" stroke={INK} strokeWidth={4} />;
    case "shock":
      return <ellipse cx={cx} cy={138} rx={13} ry={18} fill="#3a0d0d" stroke={INK} strokeWidth={4} />;
    case "jawdrop":
      // OverSimplified-style gag: the jaw drops way down the body
      return <rect x={cx - 15} y={124} width={30} height={120} rx={15} fill="#3a0d0d" stroke={INK} strokeWidth={4} />;
    case "sad":
    case "worried":
      return <path d={`M ${cx - 16} 140 Q ${cx} 128 ${cx + 16} 140`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    case "angry":
      return <path d={`M ${cx - 16} 140 Q ${cx} 130 ${cx + 16} 140`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
    case "dead":
      return <path d={`M ${cx - 14} 136 L ${cx + 14} 136`} stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    case "smug":
      return <path d={`M ${cx - 16} 132 Q ${cx + 4} 142 ${cx + 20} 126`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    default:
      return <path d={`M ${cx - 16} 130 Q ${cx} 142 ${cx + 16} 130`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
  }
};

export const HeldItem: React.FC<{ item: HoldItem; flag?: string }> = ({ item, flag }) => {
  // drawn with the grip at (0,0), pointing up/forward
  switch (item) {
    case "sword":
      return (
        <g>
          <path d="M -5 -12 L -4 -110 L 0 -124 L 4 -110 L 5 -12 Z" fill="#dfe6ee" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <rect x={-20} y={-14} width={40} height={8} rx={3} fill="#d4a72c" stroke={INK} strokeWidth={3} />
          <rect x={-4} y={-6} width={8} height={20} fill="#5b3a1e" stroke={INK} strokeWidth={2} />
        </g>
      );
    case "dagger":
      return (
        <g>
          <path d="M -4 -8 L -3 -52 L 0 -60 L 3 -52 L 4 -8 Z" fill="#dfe6ee" stroke={INK} strokeWidth={3} />
          <rect x={-12} y={-10} width={24} height={6} fill="#d4a72c" stroke={INK} strokeWidth={2} />
        </g>
      );
    case "musket":
      return (
        <g transform="rotate(-8) translate(0 40)">
          <rect x={-5} y={-130} width={10} height={160} rx={3} fill="#6b4423" stroke={INK} strokeWidth={3} />
          <rect x={-3} y={-150} width={6} height={30} fill="#aab4bf" stroke={INK} strokeWidth={2} />
        </g>
      );
    case "spear":
      return (
        <g>
          <rect x={-4} y={-150} width={8} height={190} fill="#7a5230" stroke={INK} strokeWidth={3} />
          <path d="M -12 -146 L 0 -186 L 12 -146 Z" fill="#cfd6de" stroke={INK} strokeWidth={3} />
        </g>
      );
    case "flag":
      return (
        <g>
          <rect x={-4} y={-150} width={8} height={170} fill="#7a5230" stroke={INK} strokeWidth={3} />
          <g transform="translate(4 -150)">
            <rect width={80} height={56} fill="#fff" stroke={INK} strokeWidth={4} />
            {flag && <image href={staticFile(`flags/${flag}.svg`)} width={80} height={56} preserveAspectRatio="none" />}
          </g>
        </g>
      );
    case "scroll":
    case "letter":
    case "map":
      return (
        <g>
          <rect x={-30} y={-46} width={60} height={50} rx={4} fill={item === "map" ? "#d8c79a" : "#f4ead0"} stroke={INK} strokeWidth={4} />
          <path d="M -20 -32 L 20 -32 M -20 -20 L 16 -20 M -20 -8 L 10 -8" stroke={INK} strokeOpacity={0.5} strokeWidth={3} />
        </g>
      );
    case "moneybag":
      return (
        <g>
          <path d="M -26 0 Q -34 -40 -10 -50 L -14 -62 L 14 -62 L 10 -50 Q 34 -40 26 0 Z" fill="#c9a25a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <text y={-12} textAnchor="middle" fontSize={26} fontWeight={900} fill="#2d6a1f" fontFamily="sans-serif">$</text>
        </g>
      );
    case "briefcase":
      return (
        <g>
          <rect x={-34} y={-10} width={68} height={48} rx={6} fill="#b9c2cc" stroke={INK} strokeWidth={4} />
          <path d="M -12 -10 L -12 -20 L 12 -20 L 12 -10" fill="none" stroke={INK} strokeWidth={4} />
        </g>
      );
    case "baguette":
      return <rect x={-9} y={-118} width={18} height={130} rx={9} fill="#d99a4e" stroke={INK} strokeWidth={4} />;
    case "crown":
      return <path d="M -26 0 L -28 -36 L -12 -20 L 0 -42 L 12 -20 L 28 -36 L 26 0 Z" fill="#F2C230" stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
    case "goblet":
      return <path d="M -16 -50 L 16 -50 Q 14 -24 3 -20 L 3 -4 L 12 0 L -12 0 L -3 -4 L -3 -20 Q -14 -24 -16 -50 Z" fill="#d4a72c" stroke={INK} strokeWidth={4} />;
    case "torch":
      return (
        <g>
          <rect x={-5} y={-70} width={10} height={80} fill="#6b4423" stroke={INK} strokeWidth={3} />
          <path d="M 0 -116 Q 22 -88 10 -70 L -10 -70 Q -22 -88 0 -116 Z" fill="#ff9f1c" stroke={INK} strokeWidth={3} />
        </g>
      );
    case "pointer":
      return <rect x={-3} y={-120} width={6} height={130} fill="#7a5230" stroke={INK} strokeWidth={2} transform="rotate(60)" />;
    case "coin":
      return (
        <g>
          <circle cx={0} cy={-16} r={18} fill="#F2C230" stroke={INK} strokeWidth={4} />
          <text y={-8} textAnchor="middle" fontSize={22} fontWeight={900} fill="#8a6410" fontFamily="sans-serif">$</text>
        </g>
      );
    default:
      return null;
  }
};

export type ChibiProps = {
  costume: Costume;
  pose?: Pose;
  expr?: Expr;
  face?: "left" | "right" | "front";
  hold?: HoldItem;
  holdFlag?: string;
  tint?: string;
  frame: number;
  wave?: number; // 0..1 phase for waving/idle
};

export const Chibi: React.FC<ChibiProps> = ({ costume: c, pose = "idle", expr = "smile", face = "right", hold = "none", holdFlag, tint, frame }) => {
  const flip = face === "left" ? -1 : 1;
  const dx = face === "front" ? 0 : 10; // eyes look toward the facing side (body is mirrored for "left")
  const skin = tint ?? c.skin ?? "#F3CFA8";
  const arms = ARMS[pose];
  const wig = pose === "wave" ? Math.sin(frame * 0.5) * 10 : 0;
  const r: [number, number] = [arms.r[0] + (pose === "wave" ? wig : 0), arms.r[1]];
  const arm = (sh: [number, number], hand: [number, number], el?: [number, number]) => (
    <path d={el ? `M ${sh[0]} ${sh[1]} Q ${el[0]} ${el[1]} ${hand[0]} ${hand[1]}` : `M ${sh[0]} ${sh[1]} L ${hand[0]} ${hand[1]}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
  );
  const glove = (p: [number, number]) => <circle cx={p[0]} cy={p[1]} r={13} fill="#fff" stroke={INK} strokeWidth={4} />;
  const eyeY = 104;
  const dead = expr === "dead";
  const itemAngle = pose === "point" || pose === "give" ? 60 : pose === "fight" ? 18 : 0;

  return (
    <g transform={face === "left" ? "translate(240 0) scale(-1 1)" : undefined}>
      <ellipse cx={120} cy={318} rx={74} ry={13} fill="#000" opacity={0.28} />
      <Hair c={c} back />
      {/* body */}
      <path d="M 52 312 Q 46 226 84 176 Q 100 158 120 158 Q 140 158 156 176 Q 194 226 188 312 Z" fill={c.coat} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
      <path d="M 60 300 Q 120 318 180 300" fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={10} />
      {c.vest && <path d="M 106 166 L 134 166 L 146 310 L 94 310 Z" fill={c.vest} stroke={INK} strokeWidth={3} />}
      {c.vest && [200, 228, 256].map((y) => <circle key={y} cx={120} cy={y} r={4} fill="#d4a72c" stroke={INK} strokeWidth={1.5} />)}
      {c.belt && <rect x={56} y={250} width={128} height={14} fill={c.belt} stroke={INK} strokeWidth={3} />}
      {c.sash && <path d="M 86 180 L 104 172 L 176 288 L 160 300 Z" fill={c.sash} stroke={INK} strokeWidth={3} />}
      {c.epaulets && (
        <g fill="#E0B23A" stroke={INK} strokeWidth={3}>
          <ellipse cx={84} cy={186} rx={20} ry={9} />
          <ellipse cx={156} cy={186} rx={20} ry={9} />
        </g>
      )}
      {c.collar === "cravat" && <path d="M 104 160 L 136 160 L 120 196 Z" fill="#fff" stroke={INK} strokeWidth={3} />}
      {c.collar === "ruff" && <ellipse cx={120} cy={162} rx={46} ry={12} fill="#fff" stroke={INK} strokeWidth={3} />}
      {c.collar === "tie" && <path d="M 114 162 L 126 162 L 130 210 L 120 222 L 110 210 Z" fill="#9b1c1c" stroke={INK} strokeWidth={3} />}
      {/* left arm behind */}
      {arm(SH_L, arms.l, arms.lElbow)}
      {glove(arms.l)}
      {/* head */}
      <circle cx={120} cy={100} r={64} fill={skin} stroke={INK} strokeWidth={OUT} />
      <ellipse cx={96 + dx} cy={122} rx={11} ry={7} fill="#ff8a8a" opacity={0.35} />
      <ellipse cx={146 + dx} cy={122} rx={11} ry={7} fill="#ff8a8a" opacity={0.35} />
      <Hair c={c} />
      {c.beard && c.beard !== "none" && (
        <g fill={c.beardColor ?? c.hairColor ?? "#3a2717"} stroke={INK} strokeWidth={3}>
          {c.beard === "full" && <path d="M 62 112 Q 70 168 120 172 Q 170 168 178 112 Q 160 150 120 150 Q 80 150 62 112 Z" />}
          {c.beard === "moustache" && <path d={`M ${100 + dx} 124 Q ${120 + dx} 114 ${140 + dx} 124 Q ${120 + dx} 132 ${100 + dx} 124 Z`} />}
          {c.beard === "goatee" && <path d={`M ${108 + dx} 146 Q ${120 + dx} 172 ${132 + dx} 146 Z`} />}
        </g>
      )}
      {/* eyes */}
      {dead ? (
        <g stroke={INK} strokeWidth={5} strokeLinecap="round">
          <path d={`M ${92 + dx} ${eyeY - 8} l 14 14 m 0 -14 l -14 14`} />
          <path d={`M ${136 + dx} ${eyeY - 8} l 14 14 m 0 -14 l -14 14`} />
        </g>
      ) : (
        <g fill={INK}>
          <ellipse cx={100 + dx} cy={eyeY} rx={7} ry={expr === "shock" || expr === "jawdrop" ? 10 : 8} />
          <ellipse cx={140 + dx} cy={eyeY} rx={7} ry={expr === "shock" || expr === "jawdrop" ? 10 : 8} />
        </g>
      )}
      {(expr === "angry" || expr === "smug") && (
        <g stroke={INK} strokeWidth={5} strokeLinecap="round">
          <path d={`M ${88 + dx} ${expr === "angry" ? 84 : 90} L ${110 + dx} ${expr === "angry" ? 92 : 88}`} />
          <path d={`M ${152 + dx} ${expr === "angry" ? 84 : 90} L ${130 + dx} ${expr === "angry" ? 92 : 88}`} />
        </g>
      )}
      {(expr === "sad" || expr === "worried") && (
        <g stroke={INK} strokeWidth={4} strokeLinecap="round">
          <path d={`M ${90 + dx} 90 L ${108 + dx} 84`} />
          <path d={`M ${150 + dx} 90 L ${132 + dx} 84`} />
        </g>
      )}
      {expr === "sad" && <path d={`M ${100 + dx} 114 q -7 14 0 20 q 7 -6 0 -20 Z`} fill="#5fb7ff" stroke={INK} strokeWidth={2} />}
      <Mouth e={expr} dx={dx} />
      <Hat c={c} />
      {/* right arm in front with held item in the glove */}
      {arm(SH_R, r, arms.rElbow)}
      {hold !== "none" && (
        <g transform={`translate(${r[0]} ${r[1]}) rotate(${itemAngle})`}>
          <HeldItem item={hold} flag={holdFlag} />
        </g>
      )}
      {glove(r)}
    </g>
  );
};
````

### `src/Props.tsx`
````tsx
import React from "react";
import { staticFile } from "remotion";
import { SERIF } from "./fonts";
import type { PropIcon } from "./types";

const INK = "#161616";

// All icons are drawn around (0,0) with their base at y=0, about 120px tall at size 1.
export const Icon: React.FC<{ icon: PropIcon; frame: number }> = ({ icon, frame }) => {
  switch (icon) {
    case "city":
    case "capital":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <rect x={-58} y={-56} width={36} height={56} fill="#e9dcc0" />
          <path d="M -62 -56 L -40 -80 L -18 -56 Z" fill="#b5523b" />
          <rect x={-18} y={-92} width={40} height={92} fill="#f2e6cc" />
          <path d="M -22 -92 L 2 -122 L 26 -92 Z" fill="#b5523b" />
          <rect x={24} y={-62} width={36} height={62} fill="#e9dcc0" />
          <path d="M 20 -62 L 42 -86 L 64 -62 Z" fill="#b5523b" />
          <rect x={-6} y={-60} width={14} height={20} fill="#3a6aa8" strokeWidth={2} />
          {icon === "capital" && <path d="M 2 -122 L 2 -150 L 26 -142 L 2 -134" fill="#F2C230" />}
        </g>
      );
    case "castle":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round" fill="#c7c0b2">
          <path d="M -70 0 L -70 -70 L -56 -70 L -56 -60 L -42 -60 L -42 -70 L -28 -70 L -28 -50 L 28 -50 L 28 -70 L 42 -70 L 42 -60 L 56 -60 L 56 -70 L 70 -70 L 70 0 Z" />
          <rect x={-22} y={-110} width={44} height={60} />
          <path d="M -14 0 L -14 -26 Q 0 -42 14 -26 L 14 0 Z" fill="#5b3a1e" />
          <path d="M 0 -110 L 0 -140 L 26 -132 L 0 -124" fill="#c62828" />
        </g>
      );
    case "battle":
    case "fire":
    case "bomb": {
      const s = 1 + Math.sin(frame * 0.6) * 0.06;
      return (
        <g transform={`scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M 0 -120 L 18 -78 L 60 -96 L 40 -56 L 78 -40 L 34 -26 L 44 0 L 0 -18 L -44 0 L -34 -26 L -78 -40 L -40 -56 L -60 -96 L -18 -78 Z" fill="#ff9f1c" />
          <path d="M 0 -84 L 10 -60 L 34 -66 L 22 -44 L 40 -34 L 14 -28 L 0 -16 L -14 -28 L -40 -34 L -22 -44 L -34 -66 L -10 -60 Z" fill="#ffe14d" strokeWidth={2} />
          {icon === "battle" && (
            <g transform="translate(0 -56)" strokeWidth={5}>
              <path d="M -30 -30 L 30 30 M 30 -30 L -30 30" stroke="#e6ebf0" strokeWidth={9} />
              <path d="M -30 -30 L 30 30 M 30 -30 L -30 30" stroke={INK} strokeWidth={3} />
            </g>
          )}
        </g>
      );
    }
    case "skull":
      return (
        <g stroke={INK} strokeWidth={4}>
          <path d="M -40 -50 Q -40 -110 0 -110 Q 40 -110 40 -50 Q 40 -30 24 -26 L 24 -6 L -24 -6 L -24 -26 Q -40 -30 -40 -50 Z" fill="#f4f1e8" />
          <circle cx={-15} cy={-60} r={11} fill={INK} />
          <circle cx={15} cy={-60} r={11} fill={INK} />
          <path d="M -10 -24 L -10 -6 M 0 -24 L 0 -6 M 10 -24 L 10 -6" strokeWidth={3} />
        </g>
      );
    case "coins":
    case "gold":
      return (
        <g stroke={INK} strokeWidth={4}>
          {[[-40, 0], [0, 0], [40, 0], [-20, -22], [20, -22], [0, -44]].map(([x, y], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y - 8} rx={26} ry={12} fill="#c9971f" />
              <ellipse cx={x} cy={y - 16} rx={26} ry={12} fill="#F2C230" />
            </g>
          ))}
          <path d="M -10 -86 L -4 -74 L 8 -72 L -2 -64 L 2 -52 L -10 -60 L -22 -52 L -18 -64 L -28 -72 L -16 -74 Z" fill="#fff8c4" strokeWidth={2} />
        </g>
      );
    case "moneybag":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M -48 0 Q -62 -70 -18 -88 L -26 -110 L 26 -110 L 18 -88 Q 62 -70 48 0 Z" fill="#c9a25a" />
          <text y={-24} textAnchor="middle" fontSize={54} fontWeight={900} fill="#2d6a1f" stroke="none" fontFamily="sans-serif">$</text>
        </g>
      );
    case "crown":
      return <path d="M -54 0 L -58 -74 L -26 -42 L 0 -92 L 26 -42 L 58 -74 L 54 0 Z" fill="#F2C230" stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
    case "cannon":
      return (
        <g stroke={INK} strokeWidth={4}>
          <rect x={-70} y={-62} width={110} height={30} rx={14} fill="#3b3b3b" transform="rotate(-14 -20 -46)" />
          <circle cx={-6} cy={-20} r={20} fill="#7a5230" />
          <circle cx={-6} cy={-20} r={6} fill={INK} />
        </g>
      );
    case "tent":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M -70 0 L 0 -100 L 70 0 Z" fill="#e9dcc0" />
          <path d="M -16 0 L 0 -40 L 16 0 Z" fill="#5b3a1e" />
          <path d="M 0 -100 L 0 -126 L 22 -118 L 0 -110" fill="#c62828" />
        </g>
      );
    case "ship":
      return <Ship sail="#f4ead0" frame={frame} />;
    case "scroll":
    case "treaty":
      return (
        <g stroke={INK} strokeWidth={4}>
          <rect x={-44} y={-110} width={88} height={104} rx={6} fill="#f4ead0" />
          <path d="M -30 -88 L 30 -88 M -30 -70 L 26 -70 M -30 -52 L 20 -52" strokeOpacity={0.5} strokeWidth={4} />
          {icon === "treaty" && <circle cx={22} cy={-26} r={14} fill="#c62828" />}
        </g>
      );
    case "church":
    case "mosque":
      return icon === "church" ? (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <rect x={-40} y={-70} width={80} height={70} fill="#efe3c8" />
          <path d="M -46 -70 L 0 -104 L 46 -70 Z" fill="#9b4a35" />
          <rect x={-6} y={-140} width={12} height={40} fill={INK} />
          <rect x={-18} y={-128} width={36} height={10} fill={INK} />
        </g>
      ) : (
        <g stroke={INK} strokeWidth={4}>
          <rect x={-46} y={-60} width={92} height={60} fill="#efe3c8" />
          <path d="M -32 -60 Q -32 -112 0 -116 Q 32 -112 32 -60 Z" fill="#3a8a6a" />
          <rect x={52} y={-130} width={14} height={130} fill="#efe3c8" />
        </g>
      );
    case "pyramid":
      return <path d="M -80 0 L 0 -110 L 80 0 Z" fill="#d9b36c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
    case "tree":
      return (
        <g stroke={INK} strokeWidth={4}>
          <rect x={-8} y={-40} width={16} height={40} fill="#6b4423" />
          <circle cx={0} cy={-70} r={40} fill="#4f8a2b" />
        </g>
      );
    case "mountain":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M -90 0 L -20 -110 L 50 0 Z" fill="#8f7d62" />
          <path d="M -20 -110 L -40 -78 L -20 -86 L 0 -78 Z" fill="#fff" />
        </g>
      );
    case "wheat":
      return (
        <g stroke={INK} strokeWidth={3} fill="#e8b84a">
          {[-24, 0, 24].map((x) => (
            <g key={x}>
              <path d={`M ${x} 0 L ${x} -90`} />
              {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={x} cy={-90 + k * 16} rx={9} ry={7} />)}
            </g>
          ))}
        </g>
      );
    case "barrel":
    case "sugar":
      return icon === "barrel" ? (
        <g stroke={INK} strokeWidth={4}>
          <path d="M -36 0 Q -46 -50 -36 -100 L 36 -100 Q 46 -50 36 0 Z" fill="#9a6a3a" />
          <path d="M -42 -30 L 42 -30 M -42 -70 L 42 -70" strokeWidth={6} />
        </g>
      ) : (
        <g stroke={INK} strokeWidth={3} fill="#fbfbf6">
          <rect x={-50} y={-40} width={40} height={40} />
          <rect x={-10} y={-40} width={40} height={40} />
          <rect x={-30} y={-80} width={40} height={40} />
        </g>
      );
    case "check":
      return (
        <g>
          <circle cx={0} cy={-60} r={56} fill="#3aa64a" stroke={INK} strokeWidth={5} />
          <path d="M -26 -60 L -6 -38 L 30 -82" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case "cross":
      return (
        <g>
          <circle cx={0} cy={-60} r={56} fill="#d43a3a" stroke={INK} strokeWidth={5} />
          <path d="M -24 -84 L 24 -36 M 24 -84 L -24 -36" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
        </g>
      );
    case "question":
    case "exclaim":
      return (
        <text y={-6} textAnchor="middle" fontSize={130} fontWeight={900} fontFamily={SERIF} fill="#FFE14D" stroke={INK} strokeWidth={8} paintOrder="stroke">
          {icon === "question" ? "?" : "!"}
        </text>
      );
    case "sword":
      return (
        <g transform="rotate(30)">
          <path d="M -6 -10 L -5 -120 L 0 -136 L 5 -120 L 6 -10 Z" fill="#dfe6ee" stroke={INK} strokeWidth={4} />
          <rect x={-24} y={-14} width={48} height={10} rx={3} fill="#d4a72c" stroke={INK} strokeWidth={3} />
        </g>
      );
    case "plague":
      return (
        <g stroke={INK} strokeWidth={3}>
          {[[-30, -40], [20, -70], [30, -20], [-10, -90]].map(([x, y], i) => (
            <circle key={i} cx={x + Math.sin(frame * 0.2 + i) * 4} cy={y} r={18 - i * 2} fill="#8bc34a" />
          ))}
        </g>
      );
    default:
      return null;
  }
};

export const Ship: React.FC<{ sail?: string; flag?: string; frame: number }> = ({ sail = "#f4ead0", flag, frame }) => {
  const rock = Math.sin(frame * 0.18) * 3;
  return (
    <g transform={`rotate(${rock})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <path d="M -70 -30 L 70 -30 L 52 0 L -54 0 Z" fill="#7a4e2a" />
      <path d="M -60 -30 L 60 -30" strokeWidth={6} stroke="#4a2e16" />
      <rect x={-4} y={-140} width={8} height={110} fill="#5b3a1e" />
      <path d="M -40 -128 Q -6 -100 -40 -44 L 40 -44 Q 8 -100 40 -128 Z" fill={sail} />
      {flag && <image href={staticFile(`flags/${flag}.svg`)} x={-30} y={-116} width={60} height={45} preserveAspectRatio="none" opacity={0.92} />}
      <path d="M 4 -140 L 34 -132 L 4 -124" fill="#c62828" />
    </g>
  );
};

// Quadratic curve helpers
export const qPoint = (a: number[], c: number[], b: number[], t: number): [number, number] => [
  (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
  (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1],
];
export const qTangent = (a: number[], c: number[], b: number[], t: number) => {
  const x = 2 * (1 - t) * (c[0] - a[0]) + 2 * t * (b[0] - c[0]);
  const y = 2 * (1 - t) * (c[1] - a[1]) + 2 * t * (b[1] - c[1]);
  return Math.atan2(y, x);
};
export const autoControl = (a: number[], b: number[], bend = 0.22): [number, number] => {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  return [mx - dy * bend, my + dx * bend];
};

/** Classic war-map attack arrow: tapered body in the attacker's colour, black outline, grows along its path. */
export const AttackArrow: React.FC<{ a: number[]; c: number[]; b: number[]; p: number; color: string; width?: number }> = ({ a, c, b, p, color, width = 34 }) => {
  if (p <= 0.001) return null;
  const N = 40;
  const left: [number, number][] = [];
  const right: [number, number][] = [];
  const tEnd = Math.max(0.02, p) * 0.94;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * tEnd;
    const [x, y] = qPoint(a, c, b, t);
    const ang = qTangent(a, c, b, t);
    const w = width * (0.35 + 0.65 * (i / N)) * 0.5;
    left.push([x + Math.cos(ang - Math.PI / 2) * w, y + Math.sin(ang - Math.PI / 2) * w]);
    right.push([x + Math.cos(ang + Math.PI / 2) * w, y + Math.sin(ang + Math.PI / 2) * w]);
  }
  const tip = qPoint(a, c, b, Math.min(1, tEnd + 0.06 * Math.max(p, 0.3)));
  const [ex, ey] = qPoint(a, c, b, tEnd);
  const ang = qTangent(a, c, b, tEnd);
  const hw = width * 1.05;
  const h1: [number, number] = [ex + Math.cos(ang - Math.PI / 2) * hw, ey + Math.sin(ang - Math.PI / 2) * hw];
  const h2: [number, number] = [ex + Math.cos(ang + Math.PI / 2) * hw, ey + Math.sin(ang + Math.PI / 2) * hw];
  const tipFar: [number, number] = [ex + Math.cos(ang) * width * 1.5, ey + Math.sin(ang) * width * 1.5];
  void tip;
  const pts = [...left, h1, tipFar, h2, ...right.reverse()];
  return (
    <g>
      <path d={"M " + pts.map((q) => q.join(" ")).join(" L ") + " Z"} fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={"M " + left.slice(2, -2).map((q) => q.join(" ")).join(" L ")} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={4} />
    </g>
  );
};

export const Bubble: React.FC<{ text: string; style?: "cloud" | "speech" | "badge"; s: number }> = ({ text, style = "speech", s }) => {
  const fs = 44;
  const w = Math.max(160, text.length * fs * 0.66 + 64);
  const h = fs + 44;
  const fill = style === "badge" ? "#1f3f9a" : "#fffdf5";
  const color = style === "badge" ? "#fff" : INK;
  return (
    <g transform={`scale(${s})`}>
      {style === "cloud" ? (
        <g fill={fill} stroke={INK} strokeWidth={5}>
          <circle cx={-14} cy={32} r={10} />
          <circle cx={-26} cy={56} r={6} />
        </g>
      ) : style === "speech" ? (
        <path d="M -18 4 L 0 40 L 18 4 Z" fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      ) : null}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={style === "cloud" ? h / 2 : 22} fill={fill} stroke={style === "badge" ? "#F2C230" : INK} strokeWidth={5} />
      {style === "speech" && <path d="M -15 2 L 15 2" stroke={fill} strokeWidth={8} />}
      <text y={-h / 2 + fs * 0.36} textAnchor="middle" fontFamily={SERIF} fontWeight={800} fontSize={fs} fill={color}>
        {text}
      </text>
    </g>
  );
};
````

### `src/SceneBg.tsx`
````tsx
import React from "react";
import { Img, staticFile } from "remotion";
import { H, W } from "./geo";
import type { Beat } from "./types";

const INK = "#161616";

type Env = NonNullable<Beat["env"]>;
const PAL: Record<Env, { sky: [string, string]; far: string; mid: string; ground: string; groundDark: string }> = {
  desert: { sky: ["#8fc7e8", "#f6dcaa"], far: "#e0b878", mid: "#d6a35c", ground: "#e8c27e", groundDark: "#c99a55" },
  field: { sky: ["#7fbde6", "#dff0f7"], far: "#8fb57a", mid: "#6e9e52", ground: "#86b45c", groundDark: "#628c3f" },
  beach: { sky: ["#6fb9e8", "#e4f4fb"], far: "#3d8fb0", mid: "#55a8c4", ground: "#eed9a4", groundDark: "#d4bb80" },
  sea: { sky: ["#6aa7d6", "#d7ecf6"], far: "#2f6f93", mid: "#3b82a8", ground: "#2f7aa0", groundDark: "#24607f" },
  snow: { sky: ["#a8c4dc", "#eef3f7"], far: "#c9d6e2", mid: "#dfe7ee", ground: "#f3f6f9", groundDark: "#cfdae4" },
  palace: { sky: ["#c99a5a", "#e8c98e"], far: "#b5864a", mid: "#a8743a", ground: "#7a1f24", groundDark: "#5c161a" },
  throne: { sky: ["#5c2a2a", "#8a4a3a"], far: "#6b3434", mid: "#7a3d3a", ground: "#7a1f24", groundDark: "#561418" },
  battlefield: { sky: ["#9a8f86", "#d9c7ad"], far: "#8a7d6a", mid: "#7a6a52", ground: "#8a7350", groundDark: "#6a573a" },
  city: { sky: ["#86bfe4", "#e8f2f6"], far: "#b9b2a2", mid: "#a79b86", ground: "#b8a88a", groundDark: "#968568" },
  forest: { sky: ["#7fb6d8", "#d8ecd8"], far: "#4d7a44", mid: "#3e6a36", ground: "#5c8a3c", groundDark: "#456c2c" },
  night: { sky: ["#0f1d3a", "#2b3f6b"], far: "#1d2c4f", mid: "#23365c", ground: "#2f3f5c", groundDark: "#202d45" },
  tent: { sky: ["#c9ad7a", "#e8d2a2"], far: "#b8975e", mid: "#a8874e", ground: "#8a6a3e", groundDark: "#6e532e" },
};

/** Ground-level diorama (Mode B). Layers drift at different speeds for parallax. */
export const SceneBg: React.FC<{ env: Env; t: number; bgImage?: string }> = ({ env, t, bgImage }) => {
  const p = PAL[env];
  const groundY = H * 0.66;
  const far = -t * 6;
  const mid = -t * 14;
  if (bgImage) {
    return (
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <Img src={staticFile(bgImage)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(3px) saturate(1.05)", transform: `scale(${1.08 + t * 0.006})` }} />
      </div>
    );
  }
  const interior = env === "palace" || env === "throne" || env === "tent";
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="1" stopColor={p.sky[1]} />
        </linearGradient>
        <linearGradient id="grd" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.ground} />
          <stop offset="1" stopColor={p.groundDark} />
        </linearGradient>
        <filter id="soft">
          <feGaussianBlur stdDeviation={3} />
        </filter>
      </defs>
      <rect width={W} height={H} fill="url(#sky)" />
      {env === "night" &&
        Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 263) % W} cy={(i * 137) % (H * 0.5)} r={2 + (i % 3)} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)}
      {!interior && <circle cx={W * 0.78} cy={H * 0.16} r={env === "night" ? 60 : 80} fill={env === "night" ? "#f4f1d0" : "#fff6c8"} opacity={0.9} />}

      {interior ? (
        <g filter="url(#soft)">
          <rect x={0} y={0} width={W} height={groundY} fill={p.far} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${((i * 280 + far) % (W + 280)) - 140} 0)`}>
              <rect x={-40} y={H * 0.08} width={80} height={groundY - H * 0.08} fill={p.mid} stroke="#00000033" strokeWidth={4} />
              <rect x={-56} y={H * 0.06} width={112} height={30} fill={p.mid} />
            </g>
          ))}
          {env !== "tent" && <path d={`M ${W * 0.2} 0 Q ${W * 0.5} ${H * 0.18} ${W * 0.8} 0`} fill="#c62828" opacity={0.6} />}
          {env === "throne" && (
            <g transform={`translate(${W / 2} ${groundY})`} stroke={INK} strokeWidth={6}>
              <rect x={-110} y={-420} width={220} height={420} rx={20} fill="#b8862c" />
              <rect x={-80} y={-380} width={160} height={260} rx={14} fill="#9b1c1c" />
            </g>
          )}
        </g>
      ) : (
        <g filter="url(#soft)">
          {env === "sea" || env === "beach" ? (
            <rect x={0} y={H * 0.5} width={W} height={H * 0.2} fill={p.far} />
          ) : (
            <path d={`M ${far % 400 - 400} ${H * 0.52} ${Array.from({ length: 8 }).map((_, i) => `Q ${far % 400 - 400 + i * 300 + 150} ${H * (0.4 + (i % 2) * 0.05)} ${far % 400 - 400 + (i + 1) * 300} ${H * 0.52}`).join(" ")} L ${W + 400} ${H} L -400 ${H} Z`} fill={p.far} />
          )}
          {env === "desert" && <path d={`M ${W * 0.62 + far} ${H * 0.54} L ${W * 0.74 + far} ${H * 0.4} L ${W * 0.86 + far} ${H * 0.54} Z`} fill="#c9a060" />}
          {env === "city" &&
            [0, 1, 2, 3, 4, 5, 6].map((i) => (
              <rect key={i} x={i * 170 + (mid % 170)} y={H * (0.36 + (i % 3) * 0.04)} width={130} height={H * 0.3} fill={p.mid} stroke="#00000022" strokeWidth={4} />
            ))}
          {(env === "forest" || env === "field") &&
            [0, 1, 2, 3, 4, 5].map((i) => (
              <g key={i} transform={`translate(${((i * 230 + mid) % (W + 230)) - 100} ${H * 0.6})`}>
                <rect x={-10} y={-60} width={20} height={60} fill="#5b3a1e" />
                <circle cx={0} cy={-100} r={env === "forest" ? 80 : 56} fill={p.mid} />
              </g>
            ))}
          {env === "battlefield" && [0, 1, 2].map((i) => <circle key={i} cx={W * (0.2 + i * 0.3) + far} cy={H * 0.48} r={120} fill="#6e6458" opacity={0.45} />)}
        </g>
      )}

      {/* foreground ground plane */}
      <path d={`M 0 ${groundY} Q ${W / 2} ${groundY - 30} ${W} ${groundY} L ${W} ${H} L 0 ${H} Z`} fill="url(#grd)" />
      {env === "sea" &&
        [0, 1, 2, 3].map((i) => (
          <path key={i} d={`M -100 ${groundY + 60 + i * 90} ${Array.from({ length: 10 }).map((_, k) => `q 60 ${-24} 120 0`).join(" ")}`} transform={`translate(${((t * 40 + i * 50) % 120) - 120} 0)`} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={6} />
        ))}
      {env === "beach" && <path d={`M 0 ${groundY - 6} Q ${W * 0.3} ${groundY + 14 + Math.sin(t * 2) * 8} ${W} ${groundY - 4}`} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={10} />}
      {(env === "palace" || env === "throne") && <rect x={W * 0.32} y={groundY} width={W * 0.36} height={H - groundY} fill="#a8262c" opacity={0.8} />}
    </svg>
  );
};
````

### `src/Video.tsx`
````tsx
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Chibi } from "./Chibi";
import { DISPLAY, SERIF } from "./fonts";
import { cameraAt, CamState, geoToScreen, H, project, toScreen, useGeo, W } from "./geo";
import { MapLabels, MapLayer } from "./MapLayer";
import { AttackArrow, autoControl, Bubble, Icon, qPoint, qTangent, Ship } from "./Props";
import { SceneBg } from "./SceneBg";
import type { Beat, CharacterInBeat, Highlight, LonLat, Story } from "./types";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const CH_SCALE_MAP = 0.82; // ≈ 270px tall characters on the map: big and readable
const CH_SCALE_SCENE = 1.65; // ground-level scenes: characters fill the frame

const beatAt = (beats: Beat[], t: number) => {
  let i = beats.findIndex((b) => t >= b.start && t < b.end);
  if (i < 0) i = t < (beats[0]?.start ?? 0) ? 0 : beats.length - 1;
  return i;
};

/** Highlights persist from beat to beat until a beat sets clearHighlights. */
const activeHighlights = (beats: Beat[], idx: number, t: number) => {
  const map = new Map<string, { h: Highlight; t0: number }>();
  for (let i = 0; i <= idx; i++) {
    const b = beats[i] as Beat & { clearHighlights?: boolean | string[] };
    if (b.clearHighlights === true) map.clear();
    if (Array.isArray(b.clearHighlights)) b.clearHighlights.forEach((k) => map.delete(k));
    for (const h of b.highlights ?? []) {
      const key = h.match.join("|");
      const prev = map.get(key);
      const t0 = b.start + (h.t ?? 0);
      map.set(key, { h, t0: prev && prev.h.fill === h.fill ? prev.t0 : t0 });
    }
  }
  return [...map.values()].map(({ h, t0 }) => ({ h, t: t - t0 })).filter((x) => x.t >= 0);
};

const prevMapCamera = (beats: Beat[], idx: number) => {
  for (let i = idx - 1; i >= 0; i--) if ((beats[i].mode ?? "map") === "map" && beats[i].camera) return beats[i].camera;
  return undefined;
};

const CharacterView: React.FC<{
  c: CharacterInBeat;
  story: Story;
  beat: Beat;
  prevBeat?: Beat;
  nextBeat?: Beat;
  tIn: number;
  cam?: CamState;
  scene: boolean;
}> = ({ c, story, beat, prevBeat, nextBeat, tIn, cam, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const member = story.cast[c.id];
  if (!member) return null;
  const carried = prevBeat?.characters?.find((p) => p.id === c.id) && (prevBeat?.mode ?? "map") === (beat.mode ?? "map");
  const enter = c.enter ?? 0;
  if (tIn < enter) return null;
  const popF = (tIn - enter) * fps;
  const pop = carried && c.enter === undefined ? 1 : spring({ frame: popF, fps, config: { damping: 9, stiffness: 170, mass: 0.6 } });
  const len = beat.end - beat.start;
  const staysNext = nextBeat?.characters?.some((n) => n.id === c.id) && (nextBeat?.mode ?? "map") === (beat.mode ?? "map");
  const autoExit = !staysNext && (beat.mode ?? "map") === "map" ? interpolate(tIn, [len - 0.22, len], [1, 0], clamp) : 1;
  const exitS = (c.exit !== undefined ? interpolate(tIn, [c.exit, c.exit + 0.25], [1, 0], clamp) : 1) * autoExit;
  if (exitS <= 0) return null;

  // position (moves with the map in map mode)
  const toXY = (p: number[] | undefined): [number, number] => {
    if (scene) return [((p?.[0] ?? 0.5) as number) * W, ((p?.[1] ?? 0.8) as number) * H];
    return cam ? geoToScreen(cam, (p ?? [0, 0]) as LonLat) : [W / 2, H / 2];
  };
  const startP = scene ? [c.x ?? 0.5, c.y ?? 0.8] : c.at;
  let [x, y] = toXY(startP);
  let hopY = 0;
  if (c.moveTo) {
    const ms = c.moveStart ?? 0.3;
    const me = c.moveEnd ?? ms + 1.4;
    const mp = easeIO(interpolate(tIn, [ms, me], [0, 1], clamp));
    const [x2, y2] = toXY(c.moveTo as number[]);
    x += (x2 - x) * mp;
    y += (y2 - y) * mp;
    if ((c.hop ?? true) && mp > 0 && mp < 1) hopY = -Math.abs(Math.sin((tIn - ms) * Math.PI * 3.2)) * 34;
  }
  // pose / expression changes over time
  let pose = c.pose ?? "idle";
  let expr = c.expr ?? "smile";
  let hold = c.hold ?? "none";
  let face = c.face ?? "right";
  for (const k of c.poseAt ?? []) {
    if (tIn >= k.t) {
      pose = k.pose ?? pose;
      expr = k.expr ?? expr;
      hold = k.hold ?? hold;
      face = k.face ?? face;
    }
  }
  const base = (scene ? CH_SCALE_SCENE : CH_SCALE_MAP) * (c.size ?? 1);
  const idle = Math.sin(frame * 0.12 + x * 0.01) * 0.012;
  const fallA = c.fall !== undefined ? interpolate(tIn, [c.fall, c.fall + 0.45], [0, 92], { ...clamp, easing: (q) => q * q }) : 0;
  const s = base * pop * exitS;
  const headTop = y - 330 * s;
  const b = c.bubble;
  const bubbleS = b ? spring({ frame: (tIn - b.t) * fps, fps, config: { damping: 10, stiffness: 180 } }) * interpolate(tIn, [b.t + (b.dur ?? 2.2), b.t + (b.dur ?? 2.2) + 0.25], [1, 0], clamp) : 0;
  return (
    <g>
      <g transform={`translate(${x} ${y + hopY}) rotate(${fallA * (face === "left" ? -1 : 1)}) scale(${s} ${s * (1 + idle)}) translate(-120 -318)`}>
        <Chibi costume={member.costume} pose={pose} expr={expr} face={face} hold={hold} holdFlag={c.holdFlag} tint={c.tint} frame={frame} />
      </g>
      {b && tIn >= b.t && bubbleS > 0.01 && (
        <g transform={`translate(${Math.min(W - 200, Math.max(200, x + (face === "left" ? -40 : 40)))} ${Math.max(140, headTop - 30)})`}>
          <Bubble text={b.text} style={b.style} s={bubbleS} />
        </g>
      )}
    </g>
  );
};

const RouteView: React.FC<{ r: NonNullable<Beat["routes"]>[number]; tIn: number; cam: CamState; frame: number }> = ({ r, tIn, cam, frame }) => {
  const a = geoToScreen(cam, r.from);
  const b = geoToScreen(cam, r.to);
  const cMap = r.via ? project(r.via) : autoControl(project(r.from), project(r.to), r.kind === "attack" ? 0.18 : 0.12);
  const c = toScreen(cam, cMap);
  const p = easeIO(interpolate(tIn, [r.t0 ?? 0.2, r.t1 ?? 1.8], [0, 1], clamp));
  if (p <= 0) return null;
  const color = r.color ?? (r.kind === "attack" ? "#c62828" : "#ffffff");
  if (r.kind === "attack") return <AttackArrow a={a} c={c} b={b} p={p} color={color} />;
  const pts = Array.from({ length: 41 }).map((_, i) => qPoint(a, c, b, (i / 40) * p));
  const d = "M " + pts.map((q) => q.join(" ")).join(" L ");
  const [hx, hy] = qPoint(a, c, b, p);
  const ang = (qTangent(a, c, b, Math.min(0.999, p)) * 180) / Math.PI;
  const goingLeft = Math.cos((ang * Math.PI) / 180) < 0;
  const n = r.count ?? 1;
  return (
    <g>
      <path d={d} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={12} strokeLinecap="round" transform="translate(3 5)" />
      <path d={d} fill="none" stroke={color} strokeWidth={8} strokeDasharray={r.kind === "line" ? undefined : "18 16"} strokeLinecap="round" />
      {(r.kind === "ship" || r.kind === "trade") &&
        Array.from({ length: n }).map((_, k) => {
          const pk = Math.max(0, p - k * 0.05);
          const [sx, sy] = qPoint(a, c, b, pk);
          const off = (k % 2 === 0 ? 1 : -1) * Math.ceil(k / 2) * 46;
          return (
            <g key={k} transform={`translate(${sx} ${sy + off}) scale(${(goingLeft ? -1 : 1) * 0.8} 0.8)`}>
              <path d="M -110 -4 Q -80 8 -60 -4 M -130 6 Q -95 18 -70 6" fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={5} strokeLinecap="round" />
              <Ship sail={r.kind === "trade" ? "#f4ead0" : "#f4ead0"} flag={r.sailFlag} frame={frame + k * 7} />
            </g>
          );
        })}
      {r.kind === "march" && (
        <g transform={`translate(${hx} ${hy})`}>
          <circle r={22} fill={color} stroke="#161616" strokeWidth={5} />
        </g>
      )}
      {r.label && p > 0.5 && (
        <text x={(a[0] + b[0]) / 2} y={(a[1] + b[1]) / 2 - 30} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={800} fontSize={42} fill="#fff" stroke="#161616" strokeWidth={8} paintOrder="stroke" opacity={interpolate(p, [0.5, 0.7], [0, 1], clamp)}>
          {r.label}
        </text>
      )}
    </g>
  );
};

const Captions: React.FC<{ story: Story; t: number }> = ({ story, t }) => {
  const words = story.words ?? [];
  if (!words.length || story.showCaptions === false) return null;
  // chunk into 2–3 word cards, broken at pauses or punctuation
  const chunks: { ws: typeof words; start: number; end: number }[] = [];
  let cur: typeof words = [];
  words.forEach((w, i) => {
    cur.push(w);
    const next = words[i + 1];
    const pause = next ? next.start - w.end > 0.25 : true;
    if (cur.length >= 3 || pause || /[.,!?;:]$/.test(w.w)) {
      chunks.push({ ws: cur, start: cur[0].start, end: next ? Math.min(next.start, w.end + 0.4) : w.end + 0.5 });
      cur = [];
    }
  });
  const ch = chunks.find((c) => t >= c.start && t < c.end);
  if (!ch) return null;
  const pop = interpolate(t - ch.start, [0, 0.08, 0.16], [0.86, 1.06, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: H * 0.76, textAlign: "center", transform: `scale(${pop})` }}>
      {ch.ws.map((w, i) => (
        <span key={i} style={{ fontFamily: DISPLAY, fontSize: 92, textTransform: "uppercase", color: w === [...ch.ws].reverse().find((q) => t >= q.start) ? "#FFE14D" : "#fff", WebkitTextStroke: "14px #111", paintOrder: "stroke", marginRight: 22, letterSpacing: 1, lineHeight: 1.05, textShadow: "0 8px 0 rgba(0,0,0,0.35)" }}>
          {w.w.replace(/[.,!?;:"]/g, "")}
        </span>
      ))}
    </div>
  );
};

export const MapVideo: React.FC<{ story: Story }> = ({ story }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const geo = useGeo(story.basemap);
  const beats = story.beats;
  const idx = beatAt(beats, t);
  const beat = beats[idx];
  const prevBeat = beats[idx - 1];
  const tIn = t - beat.start;
  const len = beat.end - beat.start;
  const mode = beat.mode ?? "map";
  const modeChanged = prevBeat && (prevBeat.mode ?? "map") !== mode;

  let cam: CamState | undefined;
  if (mode === "map" && geo) {
    const camDef = beat.camera ?? prevMapCamera(beats, idx) ?? { center: [0, 20] as LonLat, zoom: 1 };
    cam = cameraAt(modeChanged ? undefined : prevMapCamera(beats, idx), camDef, tIn, len, frame);
  }
  const flash = modeChanged ? interpolate(tIn, [0, 0.12], [0.85, 0], clamp) : 0;
  const yearS = beat.year ? spring({ frame: tIn * fps, fps, config: { damping: 11, stiffness: 140 } }) * interpolate(tIn, [1.9, 2.3], [1, 0], clamp) : 0;
  const rewindOn = beat.rewind && tIn > len - 0.9;

  return (
    <AbsoluteFill style={{ backgroundColor: "#4B7282", overflow: "hidden" }}>
      {mode === "map" && geo && cam && <MapLayer geo={geo} cam={cam} highlights={activeHighlights(beats, idx, t)} fps={fps} />}
      {mode === "scene" && <SceneBg env={beat.env ?? "field"} t={tIn} bgImage={beat.bgImage} />}
      {mode === "card" && (
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #efe2c0, #c9b48a)", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 120, color: "#1d1d1d", textAlign: "center", padding: 80, lineHeight: 1.05, transform: `scale(${spring({ frame: tIn * fps, fps, config: { damping: 12 } })})` }}>{beat.title}</div>
          {beat.subtitle && <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 56, color: "#4a3a22" }}>{beat.subtitle}</div>}
        </AbsoluteFill>
      )}

      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {cam && (beat.routes ?? []).map((r, i) => <RouteView key={i} r={r} tIn={tIn} cam={cam!} frame={frame} />)}
        {cam &&
          (beat.pins ?? []).map((p, i) => {
            if (tIn < (p.t ?? 0)) return null;
            const [x, y] = geoToScreen(cam!, p.at);
            const s = spring({ frame: (tIn - (p.t ?? 0)) * fps, fps, config: { damping: 9, stiffness: 180 } }) * (p.size ?? 1);
            const side = p.labelSide ?? "right";
            const lx = side === "right" ? 70 : side === "left" ? -70 : 0;
            const ly = side === "top" ? -150 : side === "bottom" ? 70 : -30;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
                {p.icon ? <g transform="scale(0.9)"><Icon icon={p.icon} frame={frame} /></g> : <circle r={16} fill="#FFE14D" stroke="#161616" strokeWidth={5} />}
                {p.label && (
                  <text x={lx} y={ly} textAnchor={side === "right" ? "start" : side === "left" ? "end" : "middle"} fontFamily={SERIF} fontWeight={800} fontSize={46} fill="#fff" stroke="#161616" strokeWidth={9} paintOrder="stroke">
                    {p.label}
                  </text>
                )}
              </g>
            );
          })}
        {(beat.props ?? []).map((pr, i) => {
          if (tIn < (pr.t ?? 0)) return null;
          let [x, y] = mode === "map" && cam && pr.at ? geoToScreen(cam, pr.at) : [(pr.x ?? 0.5) * W, (pr.y ?? 0.7) * H];
          if (pr.moveTo) {
            const mp = easeIO(interpolate(tIn, [pr.moveStart ?? 0.3, pr.moveEnd ?? 1.5], [0, 1], clamp));
            const [x2, y2] = mode === "map" && cam ? geoToScreen(cam, pr.moveTo as LonLat) : [(pr.moveTo[0] as number) * W, (pr.moveTo[1] as number) * H];
            x += (x2 - x) * mp;
            y += (y2 - y) * mp;
          }
          const s = spring({ frame: (tIn - (pr.t ?? 0)) * fps, fps, config: { damping: 9, stiffness: 180 } }) * (pr.size ?? 1) * (mode === "scene" ? 1.6 : 1);
          const n = pr.count ?? 1;
          return (
            <g key={i}>
              {Array.from({ length: n }).map((_, k) => {
                const ox = n > 1 ? ((k % 4) - 1.5) * 70 : 0;
                const oy = n > 1 ? Math.floor(k / 4) * 50 : 0;
                const ks = n > 1 ? spring({ frame: (tIn - (pr.t ?? 0)) * fps - k * 3, fps, config: { damping: 9 } }) : 1;
                return (
                  <g key={k} transform={`translate(${x + ox * s} ${y + oy * s}) scale(${s * ks})`}>
                    <Icon icon={pr.icon} frame={frame} />
                  </g>
                );
              })}
              {pr.label && (
                <text x={x} y={y + 64 * s} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={56} fill="#FFE14D" stroke="#161616" strokeWidth={10} paintOrder="stroke">
                  {pr.label}
                </text>
              )}
            </g>
          );
        })}
        {/* characters: sorted by screen y so nearer ones overlap farther ones */}
        {[...(beat.characters ?? [])]
          .sort((a, b) => (a.y ?? 0) - (b.y ?? 0))
          .map((c, i) => (
            <CharacterView key={c.id + i} c={c} story={story} beat={beat} prevBeat={prevBeat} nextBeat={beats[idx + 1]} tIn={tIn} cam={cam} scene={mode === "scene"} />
          ))}
        {beat.callout && tIn >= (beat.callout.t ?? 0) && (() => {
          const co = beat.callout!;
          const [px, py] = co.at && cam ? geoToScreen(cam, co.at) : [(co.x ?? 0.5) * W, (co.y ?? 0.4) * H];
          const s = spring({ frame: (tIn - (co.t ?? 0)) * fps, fps, config: { damping: 11 } });
          const bx = Math.min(W - 60, Math.max(60, px));
          const by = Math.max(170, py - 230);
          return (
            <g opacity={s}>
              <path d={`M ${bx} ${by + 40} Q ${bx + 60} ${(by + py) / 2} ${px} ${py - 26}`} fill="none" stroke="#FFE14D" strokeWidth={9} strokeLinecap="round" />
              <path d={`M ${px - 16} ${py - 46} L ${px} ${py - 20} L ${px + 18} ${py - 42}`} fill="none" stroke="#FFE14D" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
              <g transform={`translate(${bx} ${by}) scale(${s})`}>
                <Bubble text={co.text} style="badge" s={1} />
              </g>
            </g>
          );
        })()}
      </svg>

      {mode === "map" && geo && cam && <MapLabels geo={geo} cam={cam} highlights={activeHighlights(beats, idx, t)} fps={fps} />}

      {beat.year && yearS > 0.01 && (
        <AbsoluteFill style={{ alignItems: "center", top: H * 0.09, height: 260 }}>
          <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 210, color: "rgba(255,255,255,0.92)", WebkitTextStroke: "6px #161616", transform: `scale(${yearS})`, textShadow: "0 12px 0 rgba(0,0,0,0.3)" }}>{beat.year}</div>
        </AbsoluteFill>
      )}

      <Captions story={story} t={t} />

      {rewindOn && (
        <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0 3px, rgba(0,0,0,0.12) 3px 7px)", mixBlendMode: "screen" }}>
          <div style={{ position: "absolute", top: 120, left: 70, fontFamily: DISPLAY, fontSize: 110, color: "#fff", textShadow: "4px 0 #ff2a6d, -4px 0 #05d9e8", opacity: frame % 10 < 6 ? 1 : 0.5 }}>◀◀ REBOBINAR</div>
        </AbsoluteFill>
      )}
      {flash > 0 && <AbsoluteFill style={{ backgroundColor: "#fff", opacity: flash }} />}

      {story.voice && <Audio src={staticFile(story.voice)} volume={story.voiceGain ?? 1} />}
      {story.music && <Audio src={staticFile(story.music)} volume={story.musicGain ?? 0.12} loop />}
      {(story.sfx ?? []).map((s, i) => (
        <Sequence key={i} from={Math.round(s.t * fps)} layout="none">
          <Audio src={staticFile(`sfx/${s.file}`)} volume={s.gain ?? 0.7} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
````

### `src/CastSheet.tsx`
````tsx
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chibi } from "./Chibi";
import { SERIF } from "./fonts";
import type { Story } from "./types";

/** Model sheet: every cast member front / right / left + a key expression. Approve before the storyboard. */
export const CastSheet: React.FC<{ story: Story }> = ({ story }) => {
  const frame = useCurrentFrame();
  const ids = Object.keys(story.cast);
  const rowH = 1920 / Math.max(3, ids.length);
  const s = Math.min(0.9, (rowH - 70) / 330);
  return (
    <AbsoluteFill style={{ background: "#efe6cf" }}>
      <svg width={1080} height={1920}>
        {ids.map((id, r) => (
          <g key={id} transform={`translate(0 ${r * rowH})`}>
            <rect width={1080} height={rowH} fill={r % 2 ? "#e6dcc0" : "#efe6cf"} />
            <text x={30} y={46} fontFamily={SERIF} fontWeight={800} fontSize={40} fill="#222">{story.cast[id].name}  ·  id: {id}</text>
            {(["front", "right", "left", "front"] as const).map((face, k) => (
              <g key={k} transform={`translate(${60 + k * 250} ${rowH - 14}) scale(${s}) translate(0 -318)`}>
                <Chibi costume={story.cast[id].costume} face={face} pose={k === 3 ? "cheer" : "idle"} expr={k === 3 ? "grin" : "smile"} frame={frame} />
              </g>
            ))}
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
````

### `scripts/make_sfx.py`
````python
"""Procedural foley library for map shorts -> public/sfx/*.wav (44.1 kHz, 16-bit mono).
Usage: python3 scripts/make_sfx.py public/sfx
All sounds are synthesized (royalty-free). No background loops, no voice beeps."""
import sys, os, wave
import numpy as np
from scipy.signal import butter, lfilter

SR = 44100
rng = np.random.default_rng(7)

def bp(x, lo, hi, o=3):
    n = SR / 2
    b, a = butter(o, [max(lo / n, 1e-3), min(hi / n, 0.999)], btype="band")
    return lfilter(b, a, x)

def lp(x, c, o=3):
    b, a = butter(o, min(c / (SR / 2), 0.999), btype="low")
    return lfilter(b, a, x)

def T(d):
    return np.linspace(0, d, int(SR * d), endpoint=False)

def noise(d):
    return rng.normal(0, 1, int(SR * d))

def sweep(f0, f1, d):
    f = np.linspace(f0, f1, int(SR * d))
    return np.sin(2 * np.pi * np.cumsum(f) / SR)

def whoosh(d=0.5):
    t = T(d); n = noise(d)
    a = bp(n[: len(n) // 2], 150, 900); b = bp(n[len(n) // 2 :], 600, 3000)
    return np.concatenate([a, b]) * np.sin(np.pi * t / d) ** 1.8

def pop():  # characters / icons popping in
    d = 0.12; t = T(d)
    return sweep(300, 900, d) * np.exp(-t * 28) + bp(noise(d), 1500, 5000) * np.exp(-t * 60) * 0.3

def bounce():  # wooden pawn landing
    d = 0.3; t = T(d)
    return sweep(220, 70, d) * np.exp(-t * 16) + bp(noise(d), 400, 1800) * np.exp(-t * 40) * 0.5

def chalk(d=0.6):  # map fill / territory paint
    t = T(d)
    return bp(noise(d), 2000, 7000) * (0.6 + 0.4 * np.sin(2 * np.pi * 11 * t)) * np.sin(np.pi * t / d)

def sword_draw(d=0.6):
    t = T(d)
    ring = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in [(2400, 5), (3600, 7), (5200, 9)])
    return bp(noise(d), 3000, 9000) * np.exp(-t * 6) * 0.6 + ring * 0.35 * np.clip(t / 0.15, 0, 1)

def clash():
    d = 0.7; t = T(d)
    ring = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in [(1800, 6), (2750, 8), (4100, 10), (5300, 12)])
    return ring * 0.5 + bp(noise(d), 2000, 8000) * np.exp(-t * 40)

def rewind(d=0.8):
    t = T(d)
    return (sweep(2200, 400, d) * 0.4 + bp(noise(d), 800, 4000) * 0.4) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 18 * t))) * np.sin(np.pi * t / d)

def waves(d=4.0):
    t = T(d)
    return lp(noise(d), 700) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.35 * t)) * np.minimum(1, np.minimum(t, d - t) / 0.4) * 1.5

def horn(d=1.4, f=147.0):
    t = T(d); env = np.minimum(1, t / 0.2) * np.minimum(1, (d - t) / 0.4)
    return lp(sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 8)), 1800) * env * 0.6

def arrow():
    d = 0.35; t = T(d)
    return bp(noise(d), 1500, 6000) * np.exp(-((t - 0.15) ** 2) / 0.004)

def boom(d=1.2):  # cannon / explosion / battle icon
    t = T(d)
    return lp(noise(d), 260) * np.exp(-t * 4) * 3 + sweep(90, 35, d) * np.exp(-t * 5)

def jawdrop():
    d = 0.6; t = T(d)
    return sweep(500, 90, d) * np.exp(-t * 3) * 0.7 + bp(noise(d), 300, 2000) * (np.sin(2 * np.pi * 22 * t) > 0) * np.exp(-t * 5) * 0.3

def march(d=3.0):
    out = np.zeros(int(SR * d))
    for k in np.arange(0, d - 0.1, 0.27):
        i = int(k * SR); s = bp(noise(0.08), 200, 2500) * np.exp(-T(0.08) * 50)
        out[i : i + len(s)] += s * (0.7 + 0.3 * rng.random())
    return out

def bell(d=2.6, f=196.0):
    t = T(d)
    return sum(np.sin(2 * np.pi * f * m * t) * np.exp(-t * k) * a for m, k, a in [(1, 1.2, 1), (2.76, 2.0, 0.5), (5.4, 3, 0.25)])

def tear():
    d = 0.9; t = T(d)
    return bp(noise(d), 800, 5000) * (rng.random(len(t)) > 0.6) * np.sin(np.pi * t / d)

def chime(f=1046.5, d=0.5):
    t = T(d)
    return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2 * t)) * np.exp(-t * 7)

def coins():
    out = np.zeros(int(SR * 0.8))
    for k in range(7):
        i = int((0.05 + k * 0.09 + rng.random() * 0.03) * SR); f = 3000 + rng.random() * 2500
        s = np.sin(2 * np.pi * f * T(0.15)) * np.exp(-T(0.15) * 30)
        out[i : i + len(s)] += s * 0.5
    return out

def cheer(d=2.5):
    t = T(d)
    return bp(noise(d), 300, 3500) * (0.7 + 0.3 * np.sin(2 * np.pi * 3 * t)) * np.minimum(1, np.minimum(t / 0.3, (d - t) / 0.8))

def sad_trombone():
    out = []
    for f, d in [(294, 0.35), (277, 0.35), (262, 0.35), (247, 0.9)]:
        t = T(d)
        out.append(lp(sum(np.sin(2 * np.pi * f * (1 + 0.01 * np.sin(2 * np.pi * 6 * t)) * k * t) / k for k in range(1, 6)), 2000) * np.minimum(1, (d - t) / 0.08))
    return np.concatenate(out) * 0.5

def ding():
    return chime(1568, 0.7) * 0.8

def paper():
    d = 0.4; t = T(d)
    return bp(noise(d), 1200, 6000) * np.sin(np.pi * t / d) * (rng.random(len(t)) > 0.3)

LIB = {
    "whoosh": whoosh, "pop": pop, "bounce": bounce, "chalk": chalk, "sword_draw": sword_draw, "clash": clash,
    "rewind": rewind, "waves": waves, "horn": horn, "arrow": arrow, "boom": boom, "jawdrop": jawdrop,
    "march": march, "bell": bell, "tear": tear, "chime": chime, "coins": coins, "cheer": cheer,
    "sad_trombone": sad_trombone, "ding": ding, "paper": paper,
}

def write(path, x):
    x = np.asarray(x, dtype=np.float64)
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "public/sfx"
    os.makedirs(out, exist_ok=True)
    for name, fn in LIB.items():
        write(os.path.join(out, name + ".wav"), fn())
    print("wrote", len(LIB), "sfx to", out)
````

### `scripts/sfx_timeline.py`
````python
"""Build a clickable SFX timeline page (approve before mixing).
Usage: python3 scripts/sfx_timeline.py public/story.json out/sfx_timeline.html"""
import sys, json, base64, os, html
story = json.load(open(sys.argv[1]))
root = os.path.dirname(sys.argv[1])
beats = story["beats"]
def beat_for(t):
    for i, b in enumerate(beats):
        if b["start"] <= t < b["end"]:
            return i, b
    return len(beats) - 1, beats[-1]
cache = {}
def src(f):
    if f not in cache:
        cache[f] = "data:audio/wav;base64," + base64.b64encode(open(os.path.join(root, "sfx", f), "rb").read()).decode()
    return cache[f]
rows = []
for s in sorted(story.get("sfx", []), key=lambda s: s["t"]):
    i, b = beat_for(s["t"])
    what = b.get("note") or b.get("year") or b.get("mode", "map")
    rows.append(f"""<tr><td>{s['t']:.2f}s</td><td>Cena {i+1}</td><td>{html.escape(str(what))}</td>
<td><button onclick="new Audio('{src(s['file'])}').play()">&#9654; {html.escape(s['file'])}</button></td><td>{s.get('gain',0.7)}</td></tr>""")
page = f"""<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Linha do tempo de SFX – {html.escape(story['title'])}</title>
<style>body{{font-family:system-ui,sans-serif;background:#f4efe3;margin:24px;color:#222}}table{{border-collapse:collapse;width:100%}}
td,th{{padding:10px;border-bottom:1px solid #d8ccb0;text-align:left}}button{{padding:8px 14px;border-radius:8px;border:2px solid #222;background:#ffe14d;font-weight:700;cursor:pointer}}</style></head>
<body><h1>Linha do tempo de SFX – {html.escape(story['title'])}</h1><p>Clique para ouvir cada efeito junto da sua cena. Aprove ou peça mudanças antes de ele ser mixado no vídeo.</p>
<table><tr><th>Tempo</th><th>Cena</th><th>Visual</th><th>Efeito</th><th>Ganho</th></tr>{''.join(rows)}</table></body></html>"""
open(sys.argv[2], "w").write(page)
print("wrote", sys.argv[2], len(rows), "cues")
````

### `scripts/storyboard.py`
````python
"""Render one still per beat (mid-beat, after the camera settles) and a numbered contact sheet.
Usage: python3 scripts/storyboard.py public/story.json out/storyboard  [--browser-executable=PATH]"""
import sys, json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
story = json.load(open(sys.argv[1])); out = sys.argv[2]; extra = sys.argv[3:]
os.makedirs(out, exist_ok=True); fps = story.get("fps", 30); paths = []
for i, b in enumerate(story["beats"]):
    t = b["start"] + min(b["end"] - b["start"] - 0.1, max(1.4, (b["end"] - b["start"]) * 0.6))
    p = os.path.join(out, f"beat_{i+1:02d}.png")
    subprocess.run(["npx", "remotion", "still", "src/index.ts", "MapShort", p, f"--frame={int(t*fps)}", "--log=error", *extra], check=True)
    paths.append((p, b))
cols = 4; tw, th = 360, 640; rows = (len(paths) + cols - 1) // cols
sheet = Image.new("RGB", (cols * tw, rows * (th + 90)), "#f4efe3"); d = ImageDraw.Draw(sheet)
try: font = ImageFont.truetype("public/fonts/Gelasio.ttf", 20)
except Exception: font = ImageFont.load_default()
for k, (p, b) in enumerate(paths):
    x, y = (k % cols) * tw, (k // cols) * (th + 90)
    sheet.paste(Image.open(p).resize((tw, th)), (x, y))
    note = f"{k+1}. {b['start']:.1f}-{b['end']:.1f}s  " + (b.get("note") or "")
    for j in range(0, min(len(note), 90), 30):
        d.text((x + 8, y + th + 6 + j // 30 * 26), note[j:j+30], fill="#222", font=font)
sheet.save(os.path.join(out, "storyboard_sheet.png")); print("storyboard:", len(paths), "beats")
````

### `scripts/list_regions.py`
````python
"""List polity names in a historical basemap so highlight `match` values are exact.
Usage: python3 scripts/list_regions.py public/basemap/borders.geojson [filter-text]"""
import sys, json
d = json.load(open(sys.argv[1]))
q = (sys.argv[2] if len(sys.argv) > 2 else "").lower()
seen = set()
for f in d["features"]:
    p = f["properties"]; key = (p.get("NAME"), p.get("SUBJECTO"), p.get("PARTOF"))
    if key in seen: continue
    seen.add(key)
    if q in " ".join(str(x) for x in key).lower():
        print(f"NAME={key[0]!r:45} SUBJECTO={key[1]!r:35} PARTOF={key[2]!r}")
````
