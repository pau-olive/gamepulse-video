# Monta la pista de voz completa: cada frase en su instante exacto dentro de su escena.
# Uso: python pipeline/audio.py <work_dir>
import json, subprocess, numpy as np, sys
W = sys.argv[1] if len(sys.argv) > 1 else "work"; SR = 48000
TL = json.load(open(f"{W}/timeline.json"))
total = sum(v["frames"] for v in TL.values())
buf = np.zeros(int(round(total / 30 * SR)) + SR, dtype=np.float32)
for sid, v in TL.items():
    base = v["start"]
    for s in v["segs"]:
        raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", f"{W}/audio/{s['file']}", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"])
        a = np.frombuffer(raw, dtype=np.float32)
        i = int(round((base + s["t0"]) * SR))
        buf[i:i + len(a)] += a
buf = buf[:int(round(total / 30 * SR))]
pk = np.abs(buf).max(); print("pico", pk)
buf = buf / max(pk, 1e-6) * 0.89
buf.astype(np.float32).tofile(f"{W}/voz.f32")
subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", f"{W}/voz.f32",
  "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-c:a", "aac", "-b:a", "192k", f"{W}/voz.m4a"])
print("duración", total / 30)
