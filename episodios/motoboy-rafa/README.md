# Bento Contaê — Motoboy Rafa (versão-teste)

Entregas em `entrega/`: MP4 final (1080×1920, 30 fps, H.264 + AAC), `frame0.png`, `capa_A.png`, `capa_B.png`, `folha_de_contato.jpg`, `quadros/` e `KIT.md` (o que foi criado no Kit.tsx).

Recriar:
```bash
cd app && npm ci
cd .. && python3 prep.py            # rostos do Bento, antebraços, envelope da voz (precisa de app/public/voice.mp3 em ../voice.mp3)
python3 captions.py                  # legendas a partir de work/words.json
python3 audio.py                     # trilha + SFX + mix (work/mix_raw.wav)
cd app && npx remotion render src/index.ts Motoboy ../out/video_mudo.mp4 --codec=h264 --crf=16 --muted
```
