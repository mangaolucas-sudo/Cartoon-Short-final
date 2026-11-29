# Bento Contaê — Por que a casa SEMPRE ganha?

Código-fonte dos dois cortes (Shorts 45,6 s e TikTok 90,5 s), feitos com o kit `cartoon-audio-short-final`.

- `shorts/` e `tiktok/`: `web/story.js` (planos, câmeras, ações), `web/main.js` (cenário: fachada do cassino, salão com roleta, casa da Dona Cida), `web/bento.js` (elenco), `overlay*.py` (HUD + legenda karaokê + cenas 2D), `audio_*.py` + `sfxlib.py` (efeitos e trilha sintetizados, mix), `work/words.json` (tempo de cada palavra).
- Para refazer: `bash ../../cartoon-audio-short-final/kit/tools/setup.sh <dir>`, copie estes arquivos por cima, coloque `voice.mp3`, rode `node render.mjs frames "0-N"`, `python3 overlay.py ...`, `python3 audio_shorts.py`, `bash encode.sh <nome>`.
- Vídeos finais em `videos/`.
