# Renderiza trozos de escenas con Chromium headless (Playwright) y los codifica con ffmpeg.
# Uso: python render.py <src_dir> <out_dir> <ffmpeg> <x264|nvenc> job1 job2 ...   (job = escena:f0:f1)
#      python render.py <src_dir> <out_dir> - png escena:frame [frame ...]    (capturas PNG sueltas)
import sys, os, subprocess, time, pathlib
from playwright.sync_api import sync_playwright
src, out, ff, codec = sys.argv[1:5]
jobs = sys.argv[5:]
os.makedirs(out, exist_ok=True)
CF = 0x08000000 if os.name == "nt" else 0  # CREATE_NO_WINDOW: ninguna consola visible en Windows
base = pathlib.Path(src).resolve().as_uri() + "/player.html"
with sync_playwright() as p:
    b = p.chromium.launch(headless=True, args=["--disable-gpu", "--hide-scrollbars", "--mute-audio", "--force-color-profile=srgb"])
    pg = b.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type in ("error", "warning") else None)
    cur = None
    for job in jobs:
        parts = job.split(":")
        sid = parts[0]
        if sid != cur:
            pg.goto(f"{base}?scene={sid}")
            nfr = pg.evaluate("window.READY")
            cur = sid
            if errs: print("AVISOS", sid, errs, flush=True); errs.clear()
        stage = pg.locator("#stage")
        if codec == "png":
            for fr in parts[1:]:
                t = int(fr) / 30
                pg.evaluate(f"seek({t})")
                pg.screenshot(path=f"{out}/{sid}_{int(fr):05d}.png", clip={"x": 0, "y": 0, "width": 1920, "height": 1080})
            continue
        f0, f1 = int(parts[1]), min(int(parts[2]), nfr)
        name = f"{out}/{sid}_{f0:05d}.mp4"
        enc = ["-c:v", "h264_nvenc", "-preset", "p6", "-tune", "hq", "-rc", "vbr", "-cq", "19", "-b:v", "0", "-profile:v", "high"] if codec == "nvenc" else ["-c:v", "libx264", "-preset", "medium", "-crf", "18"]
        cmd = [ff, "-v", "error", "-y", "-f", "image2pipe", "-framerate", "30", "-c:v", "mjpeg", "-i", "-", *enc, "-pix_fmt", "yuv420p", "-g", "60", "-r", "30", name + ".part.mp4"]
        pr = subprocess.Popen(cmd, stdin=subprocess.PIPE, creationflags=CF)
        t0 = time.time()
        for f in range(f0, f1):
            pg.evaluate(f"seek({f / 30})")
            pr.stdin.write(pg.screenshot(type="jpeg", quality=94, clip={"x": 0, "y": 0, "width": 1920, "height": 1080}))
        pr.stdin.close(); rc = pr.wait()
        if rc == 0: os.replace(name + ".part.mp4", name)
        print(f"OK {job} {f1 - f0} fot. {time.time() - t0:.1f}s rc={rc}", flush=True)
    b.close()
