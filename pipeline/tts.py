# Genera la voz por frase, con tiempos por palabra, y la línea de tiempo del vídeo.
# Uso: python pipeline/tts.py <src_dir> <work_dir> [--motor edge|espeak|silencio] [--escenas a,b,c]
#   edge     voz neuronal de Microsoft Edge (edge-tts): gratis y sin clave, pero necesita internet.
#   espeak   espeak-ng local (sin red); los tiempos por palabra se estiman por longitud.
#   silencio sin voz: duraciones estimadas, útil para probar el render sin red ni TTS.
import argparse, asyncio, json, os, re, subprocess, sys, hashlib

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("work")
ap.add_argument("--motor", default=os.environ.get("GP_TTS", "edge"), choices=["edge", "espeak", "silencio"])
ap.add_argument("--actualizar-src", action="store_true", help="copiar también timeline.js a src/ (para previsualizar en el navegador)")
ap.add_argument("--escenas", default=os.environ.get("GP_ESCENAS", ""), help="ids separados por comas (vacío = todas)")
args = ap.parse_args()
SRC, WORK = os.path.abspath(args.src), os.path.abspath(args.work)
VOICE = os.environ.get("GP_VOZ", "es-ES-AlvaroNeural")
RATE = os.environ.get("GP_VELOCIDAD", "+12%")
FPS = 30
LEAD, GAP, TAIL = 0.7, 0.45, 1.0
os.makedirs(f"{WORK}/audio", exist_ok=True)

g = json.loads(subprocess.check_output(["node", "-e", "const m=require(process.argv[1]);console.log(JSON.stringify(m))", os.path.join(SRC, "guion.js")]))
GUION = g["GUION"]
if args.escenas:
    pedidas = [x.strip() for x in args.escenas.split(",") if x.strip()]
    ids = {sc["id"] for sc in GUION}
    falta = [x for x in pedidas if x not in ids]
    if falta: sys.exit(f"escenas desconocidas: {falta}. Disponibles: {', '.join(sc['id'] for sc in GUION)}")
    GUION = [sc for sc in GUION if sc["id"] in pedidas]

TOK = re.compile(r"\{([^|}]*)\|([^}]*)\}|(\S+)")

def tokens(seg):
    """Lista de (visible, hablado) por palabra; el marcado {a|b} es un único token."""
    out = []
    for m in TOK.finditer(seg):
        if m.group(3) is not None:
            w = m.group(3)
            # el marcado puede ir pegado a puntuación: «{A|B}.» -> resolver dentro
            if "{" in w:
                sh = re.sub(r"\{([^|}]*)\|([^}]*)\}", r"\1", w); sp = re.sub(r"\{([^|}]*)\|([^}]*)\}", r"\2", w)
                out.append((sh, sp))
            else:
                out.append((w, w))
        else:
            out.append((m.group(1), m.group(2)))
    # pegar puntuación suelta que haya quedado separada («{X|Y}.» se parte en token + «.»)
    fixed = []
    for sh, sp in out:
        if fixed and re.fullmatch(r"[.,;:!?»)]+", sh):
            a, b = fixed[-1]; fixed[-1] = (a + sh, b + sp)
        else:
            fixed.append((sh, sp))
    return fixed

def spoken_text(seg):
    t = re.sub(r"\{([^|}]*)\|([^}]*)\}", r"\2", seg)
    t = re.sub(r"×(\d)", r"por \1", t)
    t = re.sub(r"(\d) ms\b", r"\1 milisegundos", t)
    return t

def estimate_words(text, total):
    """Reparte la duración entre las palabras según su longitud (para motores sin marcas de tiempo)."""
    ws = text.split(); n = sum(len(w) + 1 for w in ws) or 1
    out, t = [], 0.05
    for w in ws:
        d = (total - 0.1) * (len(w) + 1) / n
        out.append((round(t, 3), round(t + d, 3), w.strip("«»¿?¡!.,;:")))
        t += d
    return out

async def synth_local(text, path):
    if args.motor == "espeak":
        wav = path + ".wav"
        subprocess.check_call(["espeak-ng", "-v", "es", "-s", "165", "-w", wav, text])
        subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-i", wav, "-ar", "48000", "-b:a", "128k", path])
        os.remove(wav)
    else:  # silencio: unas 2,6 palabras por segundo
        d = max(1.0, len(text.split()) / 2.6)
        subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono", "-t", f"{d:.2f}", "-b:a", "64k", path])
    json.dump(estimate_words(text, dur(path)), open(path + ".json", "w"))

async def synth(text, path):
    if args.motor != "edge":
        return await synth_local(text, path)
    import edge_tts
    words = []
    for attempt in range(5):
        try:
            words = []
            c = edge_tts.Communicate(text, VOICE, rate=RATE, boundary="WordBoundary")
            with open(path + ".tmp", "wb") as f:
                async for ch in c.stream():
                    if ch["type"] == "audio": f.write(ch["data"])
                    elif ch["type"] == "WordBoundary":
                        words.append((ch["offset"] / 1e7, (ch["offset"] + ch["duration"]) / 1e7, ch["text"]))
            os.replace(path + ".tmp", path)
            json.dump(words, open(path + ".json", "w"))
            return
        except Exception as e:
            print("reintento", attempt, e, file=sys.stderr); await asyncio.sleep(2 + attempt * 2)
    raise RuntimeError("TTS falló: " + text)

def dur(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]))

async def main():
    sem = asyncio.Semaphore(6)
    jobs = []
    for sc in GUION:
        for i, seg in enumerate(sc["seg"]):
            sp = spoken_text(seg)
            h = hashlib.sha1((args.motor + VOICE + RATE + sp).encode()).hexdigest()[:12]
            path = f"{WORK}/audio/{sc['id']}_{i:02d}_{h}.mp3"
            sc.setdefault("_files", []).append((path, sp))
            if not (os.path.exists(path) and os.path.exists(path + ".json")):
                async def run(sp=sp, path=path):
                    async with sem: await synth(sp, path)
                jobs.append(run())
    print("frases a sintetizar:", len(jobs))
    await asyncio.gather(*jobs)

asyncio.run(main())

def chunks(seg, sp_full, words):
    toks = tokens(seg)
    # posición de cada token en el texto hablado
    cur = 0; pos = []
    for sh, sp in toks:
        sp2 = spoken_text(sp) if sp == sh else sp
        k = sp_full.find(sp2.split()[0] if sp2.split() else sp2, cur)
        if k < 0: k = cur
        pos.append(k); cur = k + 1
    # tiempos de cada palabra en el texto hablado
    cur = 0; wpos = []
    for t0, t1, w in words:
        k = sp_full.find(w, cur)
        if k < 0: continue
        wpos.append((k, t0, t1)); cur = k + max(1, len(w) // 2)
    def t_at(charpos):
        best = None
        for k, t0, t1 in wpos:
            if k >= charpos: return t0
            best = t0
        return best if best is not None else 0.0
    out = []; cur_ch = []; n = 0
    for idx, (sh, sp) in enumerate(toks):
        cur_ch.append(idx); n += len(sh) + 1
        end = sh[-1]
        brk = (end in ".?!:;»" and n >= 28) or (end == "," and n >= 50) or n >= 78
        nxt = len(toks[idx + 1][0]) if idx + 1 < len(toks) else 0
        rest = sum(len(x[0]) + 1 for x in toks[idx + 1:])
        if brk and 0 < rest < 18 and n + rest <= 96: brk = False
        if not brk and n + nxt > 92: brk = True
        if brk or idx == len(toks) - 1:
            out.append(cur_ch); cur_ch = []; n = 0
    res = []
    for ch in out:
        text = " ".join(toks[i][0] for i in ch)
        res.append([t_at(pos[ch[0]]), text])
    return res

TL = {}
total_frames = 0
for sc in GUION:
    t = LEAD if not sc.get("titulo") else 0.5
    segs, subs = [], []
    for (path, sp), seg in zip(sc["_files"], sc["seg"]):
        d = dur(path); words = json.load(open(path + ".json"))
        segs.append({"t0": round(t, 3), "t1": round(t + d, 3), "file": os.path.basename(path), "w": [[round(t + w[0], 3), w[2]] for w in words]})
        ch = chunks(seg, sp, words)
        for j, (ct, text) in enumerate(ch):
            st = t + (0 if j == 0 else ct)
            en = t + (ch[j + 1][0] if j + 1 < len(ch) else d - 0.05)
            subs.append({"t0": round(st, 3), "t1": round(en, 3), "text": text})
        t += d + GAP
    D = t - GAP + (TAIL if not sc.get("titulo") else 0.9)
    frames = int(round(D * FPS))
    TL[sc["id"]] = {"dur": frames / FPS, "frames": frames, "segs": segs, "subs": subs, "start": total_frames / FPS}
    total_frames += frames
json.dump(TL, open(f"{WORK}/timeline.json", "w"), ensure_ascii=False, indent=1)
TLJS = "const TL=" + json.dumps(TL, ensure_ascii=False) + ";\n"
open(f"{WORK}/timeline.js", "w").write(TLJS)
if args.actualizar_src: open(os.path.join(SRC, "timeline.js"), "w").write(TLJS)
print("duración total: %.1f s (%d:%02d), %d fotogramas" % (total_frames / FPS, total_frames // FPS // 60, total_frames // FPS % 60, total_frames))
for sc in GUION:
    s = TL[sc["id"]]["start"]; print("%2d:%02d  %-14s %.1f s" % (s // 60, s % 60, sc["id"], TL[sc["id"]]["dur"]))
