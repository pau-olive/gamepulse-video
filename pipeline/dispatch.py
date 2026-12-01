# Render distribuido (opcional): reparte los trozos de escenas entre varias máquinas por SSH con una
# cola dinámica, y luego trae los trozos con tar. Antes de empezar envía a cada máquina (tar por SSH)
# la carpeta pipeline/ y el sitio ya preparado (work/site). Cada máquina necesita Python con Playwright
# (y su Chromium) y ffmpeg; en Windows basta con el OpenSSH Server y el tar que trae el sistema.
# Uso: python pipeline/dispatch.py <work_dir> maquinas.json [trozo_fotogramas] [escenas]
# Formato de maquinas.json: ver maquinas.example.json
import json, subprocess, threading, queue, time, sys, os

W = sys.argv[1]
CFG = json.load(open(sys.argv[2]))
CH = int(sys.argv[3]) if len(sys.argv) > 3 else 450
only = sys.argv[4].split(",") if len(sys.argv) > 4 and sys.argv[4] else None
TL = json.load(open(os.path.join(W, "timeline.json")))
SEP = {"windows": "\\", "posix": "/"}

q = queue.Queue(); jobs = []
for sid, v in TL.items():
    if only and sid not in only: continue
    for f0 in range(0, v["frames"], CH):
        jobs.append(f"{sid}:{f0}:{min(f0 + CH, v['frames'])}")
for j in jobs: q.put(j)

# enviar pipeline/ y site/ a cada máquina y vaciar su carpeta de salida
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for m, c in CFG.items():
    if c.get("so") == "windows":
        remoto = f'cmd /c "(if not exist {c["base"]} mkdir {c["base"]}) & (if exist {c["base"]}\\out rmdir /s /q {c["base"]}\\out) & tar -xf - -C {c["base"]}"'
    else:
        remoto = f"mkdir -p {c['base']} && rm -rf {c['base']}/out && tar -xf - -C {c['base']}"
    tar = subprocess.Popen(["tar", "-cf", "-", "-C", W, "site", "-C", RAIZ, "pipeline"], stdout=subprocess.PIPE)
    r = subprocess.run(c["ssh"] + [remoto], stdin=tar.stdout); tar.wait()
    print(f"{m}: copia {'OK' if r.returncode == 0 else 'FALLO rc=%d' % r.returncode}", flush=True)
done = {}; lock = threading.Lock(); t0 = time.time()

def worker(m, k):
    c = CFG[m]; s = SEP[c.get("so", "posix")]; base = c["base"]
    while True:
        try: j = q.get_nowait()
        except queue.Empty: return
        cmd = c["ssh"] + [f"{c['python']} {base}{s}pipeline{s}render.py {base}{s}site {base}{s}out {c['ffmpeg']} {c.get('codec', 'x264')} {j}"]
        r = subprocess.run(cmd, capture_output=True, text=True, errors="replace")
        ok = "OK " in r.stdout and "rc=0" in r.stdout
        with lock:
            if ok: done[j] = m
            print(f"[{time.time() - t0:6.0f}s] {m}#{k} {'OK ' if ok else 'FALLO'} {j} {r.stdout.strip()[-60:]} {'' if ok else r.stderr[-400:]}", flush=True)
        if not ok:
            q.put(j); time.sleep(5)
            if r.returncode == 255: return  # la máquina no responde: este hilo se retira

ths = [threading.Thread(target=worker, args=(m, k)) for m in CFG for k in range(CFG[m].get("hilos", 4))]
for t in ths: t.start(); time.sleep(1.5)
for t in ths: t.join()
# traer los trozos (tar por ssh: scp desde Windows trunca descargas grandes)
os.makedirs(os.path.join(W, "chunks"), exist_ok=True)
for m, c in CFG.items():
    s = SEP[c.get("so", "posix")]
    remoto = f'cmd /c "tar -cf - -C {c["base"]}{s}out ."' if c.get("so") == "windows" else f"tar -cf - -C {c['base']}/out ."
    with subprocess.Popen(c["ssh"] + [remoto], stdout=subprocess.PIPE) as p:
        subprocess.run(["tar", "-xf", "-", "-C", os.path.join(W, "chunks")], stdin=p.stdout, check=False)
json.dump(done, open(os.path.join(W, "done.json"), "w"), indent=0)
print(f"FIN {len(done)}/{len(jobs)} trozos en {time.time() - t0:.0f}s; " + " ".join(f"{m}={sum(1 for v in done.values() if v == m)}" for m in CFG))
print("Para montar: python pipeline/video.py --solo-montar")
