import sys, json, subprocess, numpy as np
from faster_whisper import WhisperModel
src, out = sys.argv[1], sys.argv[2]
raw = subprocess.run(["ffmpeg","-v","error","-i",src,"-f","s16le","-ac","1","-ar","16000","-"],capture_output=True).stdout
a = np.frombuffer(raw, np.int16).astype(np.float32)/32768
init = open(sys.argv[3]).read() if len(sys.argv)>3 else None
m = WhisperModel('small', compute_type='int8')
segs,_ = m.transcribe(a, word_timestamps=True, language='pt', initial_prompt=init)
W=[]
for s in segs:
    for w in s.words: W.append({"w":w.word.strip(),"s":round(w.start,3),"e":round(w.end,3)})
json.dump(W, open(out,"w"), ensure_ascii=False, indent=0)
print(" ".join(f"{w['w']}@{w['s']:.2f}" for w in W))
