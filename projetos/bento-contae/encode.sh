#!/usr/bin/env bash
# encode final/ + mix_raw.wav -> out/<name>.mp4, loudness -14 LUFS, QA sheet
set -e; N="$1"; mkdir -p out
ffmpeg -v error -y -i mix_raw.wav -af "loudnorm=I=-14:TP=-1.5:LRA=9" -ar 48000 -ac 2 mix.wav
ffmpeg -v error -y -framerate 30 -i final/f%04d.jpg -i mix.wav -map 0:v:0 -map 1:a:0 -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "out/$N.mp4"
ffprobe -v error -show_entries format=duration,size -show_entries stream=width,height,r_frame_rate -of compact "out/$N.mp4"
echo "--- QA"; ffmpeg -i "out/$N.mp4" -vf "freezedetect=n=0.0005:d=0.4,blackdetect=d=0.05" -an -f null - 2>&1 | grep -E "freeze_start|black_start" || echo "sem congelamentos/pretos"
ffmpeg -i "out/$N.mp4" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
ffmpeg -v error -y -i "out/$N.mp4" -vf "fps=1,scale=180:-1,tile=12x4" -frames:v 1 out/qa_sheet.jpg
