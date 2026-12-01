<p align="center"><img src="docs/cover.png" alt="GamePulse Video" width="100%"></p>

# GamePulse Video

Vídeo explicativo de unos 17 minutos, hecho entero con código: cada escena es una página HTML animada,
la voz se sintetiza por frase y un Chromium headless graba los fotogramas uno a uno. Explica, paso a paso,
un análisis de Power BI sobre GamePulse, un videojuego inventado para una práctica de Business Intelligence.

![Licencia MIT](https://img.shields.io/badge/licencia-MIT-38bdf8)
![JavaScript](https://img.shields.io/badge/escenas-JavaScript-f7df1e)
![Python](https://img.shields.io/badge/pipeline-Python%203-3776ab)
![Estado](https://img.shields.io/badge/estado-funcional-3ddc97)

**Demo en el navegador:** https://pau-olive.github.io/gamepulse-video/ (reproduce las 39 escenas con
subtítulos, sin voz).

## Qué hace

- **39 escenas animadas en HTML/CSS/JS** (portada, 12 partes, gráficos, tablas de KPI, dashboards) con un
  motor propio y determinista: `seek(t)` pinta el estado exacto de la escena en el segundo `t`.
- **Voz y subtítulos sincronizados**: el guion se escribe una sola vez; el TTS devuelve los tiempos de cada
  palabra y las animaciones se enganchan a ellos (`K.c(i)` = inicio de la frase `i`, `K.w(i, "palabra")`).
- **Render fotograma a fotograma** con Playwright: 1920x1080 a 30 fps, sin perder ni duplicar fotogramas
  aunque la máquina vaya lenta, y codificación con ffmpeg (x264 o NVENC).
- **Render repartido opcional** entre varias máquinas por SSH con una cola dinámica (`maquinas.example.json`);
  por defecto todo se hace en una sola máquina local.
- **Tres motores de voz**: edge-tts (por defecto, gratis y sin clave), espeak-ng (local, sin red) y
  `silencio` (sin voz, para probar el render en cualquier sitio).
- **Visor web** (`index.html`) para ver y recorrer el vídeo en el navegador sin renderizar nada.

## Capturas

Fragmento real del render (escena «La reunión», 9 s, reducido a GIF):

<p align="center"><img src="docs/demo.gif" alt="Fragmento del render" width="720"></p>

| | |
|---|---|
| ![Portada](docs/screenshots/portada.png) | ![La reunión](docs/screenshots/reunion.png) |
| ![Los 8 KPI](docs/screenshots/kpis.png) | ![Dashboard ejecutivo](docs/screenshots/dash_ejec.png) |
| ![Cinco insights](docs/screenshots/insights.png) | ![Conclusión](docs/screenshots/conclusion.png) |

Visor web (la misma escena que se renderiza, controlada con `seek`):

![Visor](docs/screenshots/visor.png)

Todas las capturas son fotogramas reales sacados con `pipeline/render.py` en modo PNG o con Playwright
sobre el visor.

## Arquitectura

```mermaid
flowchart LR
  G[src/guion.js<br/>frases por escena] --> T[pipeline/tts.py<br/>voz + tiempos por palabra]
  T --> TL[work/timeline.json<br/>timeline.js]
  E[src/escenas.js + lib.js<br/>animaciones] --> P[src/player.html?scene=id]
  TL --> P
  P --> R[pipeline/render.py<br/>Chromium headless<br/>seek t, captura JPEG]
  R --> F[ffmpeg<br/>trozos MP4 de 15 s]
  T --> A[pipeline/audio.py<br/>pista de voz + loudnorm]
  F --> M[pipeline/video.py<br/>concat + mezcla]
  A --> M --> V[work/final.mp4]
  D[pipeline/dispatch.py<br/>opcional: varias máquinas por SSH] -.-> R
```

- **Guion** (`src/guion.js`): lista de escenas con su etiqueta, parte y frases. El marcado
  `{visible|hablado}` permite que el subtítulo diga «Power BI» y la voz lea «Pauer Bi Ai».
- **TTS** (`pipeline/tts.py`): sintetiza cada frase (con caché por hash), calcula la duración de cada
  escena, parte los subtítulos en líneas legibles y escribe la línea de tiempo.
- **Escenas** (`src/escenas.js`, `src/lib.js`): cada escena registra elementos con su instante de entrada
  y salida (`A(elemento, t0, {k: "pop"})`) y efectos continuos (`fx(t => ...)`); nada depende del reloj real.
- **Render** (`pipeline/render.py`): abre `player.html?scene=id`, llama a `seek(f / 30)` para cada
  fotograma, hace la captura y la manda por tubería a ffmpeg.
- **Montaje** (`pipeline/video.py`): orquesta todo, concatena los trozos sin recodificar y mezcla la voz.

## Tecnologías

- JavaScript sin dependencias para las escenas (HTML + CSS + SVG), fuentes Montserrat y Lato
- Python 3: Playwright (Chromium headless), NumPy, Pillow
- edge-tts (voz neuronal es-ES), espeak-ng como alternativa local
- ffmpeg / ffprobe (x264 o h264_nvenc, AAC, loudnorm)
- Node.js (solo para leer el guion desde Python)

## Puesta en marcha

Requisitos: Python 3.10 o superior, Node.js 18 o superior, ffmpeg y ffprobe en el PATH. Opcional:
espeak-ng para el motor de voz local.

```bash
git clone https://github.com/pau-olive/gamepulse-video.git
cd gamepulse-video
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
python -m playwright install chromium
cp .env.example .env      # opcional: motor de voz, escenas, hilos, códec
```

No hace falta ninguna clave de API. El motor por defecto (edge-tts) usa el servicio de voz gratuito de
Microsoft Edge y necesita internet; si no hay red, usa `--motor espeak` o `--motor silencio`.

### Ver el vídeo en el navegador (sin renderizar)

```bash
python3 -m http.server 8000
# abrir http://localhost:8000/  (o http://localhost:8000/#kpis para ir a una escena)
```

El visor necesita servirse por HTTP (no con `file://`) porque controla la escena dentro de un iframe.
Una escena suelta también se puede abrir en `http://localhost:8000/src/player.html?scene=portada`.

### Modo demo: un tramo corto sin voz

```bash
python pipeline/video.py --motor silencio --escenas portada --segundos 6 --hilos 1
# -> work/final.mp4 (6 s, 1920x1080, pista de audio en silencio)
```

Tarda entre medio minuto y dos minutos según la máquina (de 2 a 6 fotogramas por segundo por navegador).

## Uso

```bash
# Dos escenas con voz real (edge-tts)
python pipeline/video.py --escenas portada,historia

# Lo mismo con voz local sin internet
python pipeline/video.py --motor espeak --escenas portada,historia

# Vídeo completo: 39 escenas, unos 30 000 fotogramas (en una sola máquina con 6 hilos, más de 1 h)
python pipeline/video.py --hilos 6

# Con GPU NVIDIA
python pipeline/video.py --codec nvenc --hilos 6

# Render repartido entre varias máquinas por SSH
cp maquinas.example.json maquinas.json   # editar hosts, rutas, códec e hilos
python pipeline/video.py --maquinas maquinas.json

# Solo volver a montar (si ya están los trozos en work/chunks)
python pipeline/video.py --solo-montar

# Capturas PNG sueltas de cualquier fotograma
python pipeline/render.py src docs/screenshots - png kpis:2200 portada:400
```

Opciones de `pipeline/video.py`: `--motor edge|espeak|silencio`, `--escenas a,b`, `--segundos N`
(solo los primeros N segundos, modo local), `--hilos N`, `--trozo 450`, `--codec x264|nvenc`,
`--maquinas fichero.json`, `--work carpeta`, `--solo-montar`.

Para cambiar el texto del vídeo basta con editar `src/guion.js` y volver a lanzar el pipeline: las
duraciones, los subtítulos y los instantes de las animaciones se recalculan solos. Para que el visor
web use la nueva línea de tiempo, ejecuta `python pipeline/tts.py src work --actualizar-src`.

## Estructura del repositorio

```
index.html               visor web (GitHub Pages)
src/
  player.html            reproduce una escena: ?scene=<id>, expone seek(t) y READY
  guion.js               guion: escenas, partes y frases
  escenas.js             las 39 escenas animadas
  lib.js                 motor de animación, iconos SVG, gráficos, subtítulos
  timeline.js            línea de tiempo calculada con la voz edge-tts (la usa el visor)
  assets/                fuentes (OFL) y capturas del informe de Power BI
pipeline/
  video.py               orquestador: voz, render, audio y montaje
  tts.py                 voz por frase + línea de tiempo
  render.py              captura fotogramas con Chromium y codifica con ffmpeg
  audio.py               pista de voz completa, normalizada
  dispatch.py            render repartido por SSH (opcional)
  monthly.py             series mensuales desde los CSV del dataset
  sheet.py               hoja de contactos de capturas para revisar
datos/monthly.json       series mensuales usadas en los gráficos
docs/                    portada, capturas, GIF y un borrador más largo del guion
maquinas.example.json    ejemplo de máquinas para el render repartido
.env.example             configuración opcional (sin claves)
```

## Decisiones técnicas

- **Animación determinista en vez de grabar la pantalla.** Cada escena es una función pura del tiempo:
  `seek(t)` recalcula opacidades, posiciones y contadores para ese instante. Así el render puede ir más
  lento que el tiempo real, partirse en trozos de 15 s y repartirse entre procesos o máquinas, y el
  resultado es idéntico fotograma a fotograma.
- **La voz manda.** Primero se sintetiza y luego se anima: la duración de cada escena sale de su audio y
  las animaciones se anclan a frases y palabras (`K.c`, `K.w`). Si cambia una frase, todo se recoloca solo.
- **Caché por hash de frase.** Cada frase se guarda con el hash de motor + voz + velocidad + texto; reescribir
  una frase solo vuelve a sintetizar esa.
- **Trozos independientes y concatenación sin recodificar.** Todos los trozos usan el mismo códec, GOP y
  fps, de modo que ffmpeg los une con `-c copy` en segundos. La cola dinámica de `dispatch.py` deja que
  la máquina más rápida coja más trozos, y los fallidos vuelven a la cola.
- **Modo sin voz para cualquiera.** El motor `silencio` estima la duración de cada frase a partir del
  número de palabras, así que el pipeline completo funciona sin red, sin claves y sin TTS instalado.

## Sobre los datos

GamePulse es una empresa inventada: los datos vienen de un **dataset sintético** que se entregó para la
práctica (sesiones, compras, tickets de soporte, regiones y plataformas de jugadores ficticios). No hay
datos de personas reales. El dataset original no se incluye en el repositorio; `datos/monthly.json` son
las series mensuales agregadas que calcula `pipeline/monthly.py` a partir de esos CSV, y las cifras que
aparecen en las escenas están escritas en `src/escenas.js`. Las capturas de `src/assets/` son del informe
de Power BI hecho sobre ese mismo dataset.

## Estado y siguientes pasos

Funcional: el visor web y el pipeline (voz, render local o repartido, montaje) están probados. El MP4
completo no se incluye por tamaño; se genera con `python pipeline/video.py`.

Pendiente o mejorable:

- El render completo en una sola máquina es lento (unos 5 fotogramas por segundo por navegador); con
  varias máquinas y NVENC baja mucho, pero sería interesante probar a capturar con `CDP screencast`.
- Con los motores `espeak` y `silencio` los tiempos por palabra son estimados, así que alguna animación
  anclada a una palabra concreta puede ir un poco adelantada o retrasada.
- El visor web no reproduce la voz (habría que publicar los MP3 de cada frase).
- `docs/guion_largo.js` es un primer borrador más largo que no encaja con las escenas actuales.

## Licencia

Código bajo licencia MIT (ver [LICENSE](LICENSE)), © 2026 Pau Olivé. Las fuentes Montserrat y Lato
de `src/assets/` se distribuyen bajo la SIL Open Font License.

## Autor

Pau Olivé - https://pau-olive.github.io - https://github.com/pau-olive
