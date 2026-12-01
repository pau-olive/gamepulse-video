# Orquestador: voz -> línea de tiempo -> render de fotogramas -> pista de audio -> MP4 final.
#
# Uso:
#   python pipeline/video.py                                  vídeo completo (unos 17 min), voz edge-tts
#   python pipeline/video.py --motor silencio --escenas portada --hilos 2     prueba corta sin red
#   python pipeline/video.py --escenas portada,historia --segundos 20         solo los primeros 20 s
#   python pipeline/video.py --maquinas maquinas.json                         render repartido por SSH
#   python pipeline/video.py --solo-montar                                    solo concatenar y mezclar
#
# Todo lo generado va a work/ (se puede cambiar con --work). El resultado es work/final.mp4.
import argparse, json, os, shutil, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PIPE = os.path.join(RAIZ, "pipeline")


def cargar_env():
    """Lee un .env sencillo (CLAVE=valor) de la raíz del repo, sin pisar variables ya definidas."""
    p = os.path.join(RAIZ, ".env")
    if not os.path.exists(p): return
    for linea in open(p, encoding="utf-8"):
        linea = linea.strip()
        if linea and not linea.startswith("#") and "=" in linea:
            k, v = linea.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip().strip('"'))


cargar_env()
ap = argparse.ArgumentParser(description="Genera el vídeo explicativo de GamePulse")
ap.add_argument("--work", default=os.path.join(RAIZ, "work"))
ap.add_argument("--motor", default=os.environ.get("GP_TTS", "edge"), choices=["edge", "espeak", "silencio"])
ap.add_argument("--escenas", default=os.environ.get("GP_ESCENAS", ""), help="ids separados por comas (vacío = todas)")
ap.add_argument("--segundos", type=float, default=0, help="renderizar solo los primeros N segundos")
ap.add_argument("--hilos", type=int, default=int(os.environ.get("GP_HILOS", "2")), help="navegadores en paralelo (modo local)")
ap.add_argument("--trozo", type=int, default=450, help="fotogramas por trozo (450 = 15 s)")
ap.add_argument("--codec", default=os.environ.get("GP_CODEC", "x264"), choices=["x264", "nvenc"])
ap.add_argument("--maquinas", help="JSON con máquinas remotas (ver maquinas.example.json); sin él, todo en local")
ap.add_argument("--solo-montar", action="store_true")
a = ap.parse_args()
W = os.path.abspath(a.work); SITE = os.path.join(W, "site")
os.makedirs(W, exist_ok=True)


def run(cmd):
    print("$", " ".join(cmd), flush=True)
    subprocess.check_call(cmd)


def trabajos(TL):
    """Lista de trozos escena:f0:f1, cortada en --segundos si se pide."""
    limite = int(a.segundos * 30) if a.segundos else None
    out, g = [], 0
    for sid, v in TL.items():
        for f0 in range(0, v["frames"], a.trozo):
            f1 = min(f0 + a.trozo, v["frames"])
            if limite is not None:
                if g + f0 >= limite: return out
                f1 = min(f1, limite - g)
            out.append((sid, f0, f1))
        g += v["frames"]
    return out


if not a.solo_montar:
    t0 = time.time()
    # 1. voz y línea de tiempo
    tts = [sys.executable, os.path.join(PIPE, "tts.py"), os.path.join(RAIZ, "src"), W, "--motor", a.motor]
    if a.escenas: tts += ["--escenas", a.escenas]
    run(tts)
    # 2. sitio a renderizar: copia de src/ con la línea de tiempo recién calculada
    shutil.rmtree(SITE, ignore_errors=True)
    shutil.copytree(os.path.join(RAIZ, "src"), SITE)
    shutil.copy(os.path.join(W, "timeline.js"), os.path.join(SITE, "timeline.js"))
    TL = json.load(open(os.path.join(W, "timeline.json")))
    jobs = trabajos(TL)
    chunks = os.path.join(W, "chunks"); shutil.rmtree(chunks, ignore_errors=True); os.makedirs(chunks)
    # 3. render
    if a.maquinas:
        run([sys.executable, os.path.join(PIPE, "dispatch.py"), W, a.maquinas, str(a.trozo), a.escenas])
    else:
        ff = os.environ.get("GP_FFMPEG", "ffmpeg")
        reparto = [jobs[i::a.hilos] for i in range(a.hilos)]
        def lanzar(lote):
            if not lote: return 0
            return subprocess.call([sys.executable, os.path.join(PIPE, "render.py"), SITE, chunks, ff, a.codec,
                                    *[f"{s}:{f0}:{f1}" for s, f0, f1 in lote]])
        with ThreadPoolExecutor(a.hilos) as ex:
            rcs = list(ex.map(lanzar, reparto))
        if any(rcs): sys.exit("algún proceso de render ha fallado")
    # 4. pista de voz
    run([sys.executable, os.path.join(PIPE, "audio.py"), W])
    print(f"render terminado en {time.time() - t0:.0f} s")

# 5. montar: concatenar los trozos en orden y mezclar la voz
TL = json.load(open(os.path.join(W, "timeline.json")))
jobs = trabajos(TL)
lista, falta = [], []
for sid, f0, _ in jobs:
    p = os.path.join(W, "chunks", f"{sid}_{f0:05d}.mp4")
    (lista if os.path.exists(p) else falta).append(p)
if falta: sys.exit(f"faltan {len(falta)} trozos, p. ej. {falta[:3]}")
open(os.path.join(W, "lista.txt"), "w").write("".join(f"file '{p}'\n" for p in lista))
run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", os.path.join(W, "lista.txt"), "-c", "copy", os.path.join(W, "video.mp4")])
run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(W, "video.mp4"), "-i", os.path.join(W, "voz.m4a"), "-map", "0:v", "-map", "1:a",
     "-c", "copy", "-movflags", "+faststart", "-shortest", os.path.join(W, "final.mp4")])
print(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_name,width,height",
                               "-of", "compact", os.path.join(W, "final.mp4")], text=True))
print("listo:", os.path.join(W, "final.mp4"))
