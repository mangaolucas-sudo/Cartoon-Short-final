import json
from faster_whisper import WhisperModel
m=WhisperModel("small",device="cpu",compute_type="int8")
segs,_=m.transcribe(__import__("soundfile").read("work/v16.wav",dtype="float32")[0],language="pt",word_timestamps=True,beam_size=5)
out=[]
for s in segs:
    print(f"{s.start:7.2f}-{s.end:7.2f} {s.text}",flush=True)
    out.append({"start":s.start,"end":s.end,"text":s.text,"words":[{"w":w.word,"s":w.start,"e":w.end} for w in s.words]})
json.dump(out,open("work/words.json","w"),ensure_ascii=False,indent=1)
