import sys, subprocess, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8")
for f in sys.argv[1:]:
    raw = subprocess.run(["ffmpeg","-loglevel","error","-i",f,"-f","f32le","-ac","1","-ar","16000","-"],capture_output=True).stdout
    a = np.frombuffer(raw, np.float32)
    segs, info = m.transcribe(a, language="pt")
    print("==", f.split("/")[-1]); print(" ".join(s.text.strip() for s in segs))
