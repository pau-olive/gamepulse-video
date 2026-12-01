// Escenas. Cada una recibe K = {c(i): inicio de la frase i, e(i): fin, D: duración}.
const SCENES = {};
const M10 = ["sep", "oct", "nov", "dic", "ene", "feb", "mar", "abr", "may", "jun"];

// tarjeta de título de parte (para p1…p12)
function partCard(K) {
  const n = K.meta.parte, col = PCOL[n];
  const circ = box(1180, 140, 620, 620, "", "", { borderRadius: "50%", background: col + "22" });
  A(circ, 0.05, { k: "pop", d: 1.0 });
  const c2 = box(80, 620, 380, 380, "", "", { borderRadius: "50%", background: col + "14" });
  A(c2, 0.2, { k: "pop", d: 1.0 });
  fx(t => { circ.style.transform += ` translate(${-30 * t}px, ${10 * t}px)`; c2.style.transform += ` translate(${25 * t}px, ${-8 * t}px)`; });
  const big = n === 12 ? "Defensa" : String(n);
  A(box(200, 270, null, null, "h1", n === 12 ? "BLOQUE FINAL" : "PARTE", { fontSize: "44px", color: C.mut, letterSpacing: "4px" }), 0.1, { k: "right" });
  A(box(190, 320, null, null, "h1", big, { fontSize: n === 12 ? "170px" : "230px", lineHeight: 1, color: col }), 0.25, { k: "pop", d: .8 });
  A(box(200, n === 12 ? 520 : 570, 1400, null, "h1", PARTES[n], { fontSize: "84px" }), 0.45, { k: "up" });
  const ln = box(204, n === 12 ? 640 : 690, 360, 8, "", "", { background: col, borderRadius: "4px" });
  A(ln, 0.7, { k: "wipe", d: .8 });
}
for (let i = 1; i <= 12; i++) SCENES["p" + i] = partCard;

// ── PORTADA ────────────────────────────────────────────────────────────
SCENES.portada = K => {
  const c = K.c;
  icon("pad", 870, 150, 180, C.blue, 0.1, 1.2, 1.5);
  const fl = [["euro", 220, 170, C.yellow], ["ticket", 1620, 180, C.red], ["monitor", 110, 470, C.blue], ["server", 1726, 470, C.teal], ["bars", 170, 790, C.teal], ["users", 1670, 790, C.purple], ["zap", 560, 130, C.orange], ["globe", 1280, 120, C.green]];
  fl.forEach((f, i) => {
    const e = icon(f[0], f[1], f[2], 84, f[3], 0.4 + i * .12, 1.0, 1.7);
    fx(t => { e.style.transform = `translateY(${10 * Math.sin(t * 1.3 + i)}px)`; e.style.opacity = .85; });
  });
  A(box(0, 360, W, null, "h1", "GamePulse", { textAlign: "center", fontSize: "150px", color: C.teal }), 0.5, { k: "pop", d: .9 });
  A(box(0, 545, W, null, "h1", "¿Ha sido realmente un éxito la Temporada 4?", { textAlign: "center", fontSize: "58px" }), c(1), { k: "up" });
  A(box(0, 640, W, null, "", "Práctica de Power BI · Sistemas de Big Data · dataset sintético", { textAlign: "center", fontSize: "28px", color: C.mut }), c(1) + .6, { k: "fade" });
  const chips = [["book", "Informe (14 págs.)", C.yellow], ["layers", "Modelo", C.purple], ["code", "134 medidas", C.blue], ["dash", "2 dashboards", C.teal]];
  chips.forEach((ch, i) => {
    const e = box(330 + i * 320, 712, 300, 64, "badge", iconHTML(ch[0], 30, "#0c1628", 2.2) + " " + ch[1], { background: ch[2], color: "#0c1628", fontSize: "25px", textAlign: "center", boxSizing: "border-box", padding: "13px 10px" });
    A(e, c(2) + 2.2 + i * .35, { k: "pop" });
  });
  A(box(0, 800, W, null, "h1", "Entrega final · explicada paso a paso", { textAlign: "center", fontSize: "30px", color: C.yellow }), c(2) + 4, { k: "fade" });
};

// ── LA HISTORIA ───────────────────────────────────────────────────────
SCENES.historia = K => {
  const c = K.c;
  title("La historia", c(0) - .4, 108, C.txt, 50);
  const pl = [["monitor", "PC", C.blue], ["pad", "PlayStation", C.purple], ["pad", "Xbox", C.green]];
  pl.forEach((p, i) => {
    const e = card(250 + i * 300, 210, 260, 230, p[2], `<div style="height:110px"></div><div class="h1" style="font-size:32px;text-align:center">${p[1]}</div>`, c(0) + .3 + i * .3, { out: c(1) - .3 });
    icon(p[0], 85, 30, 90, p[2], c(0) + .5 + i * .3, .9, 1.6, e);
  });
  const rg = ["Europa", "Norteamérica", "LATAM", "Asia-Pacífico"];
  const gw = card(1200, 210, 500, 230, C.teal, `<div class="row" style="gap:20px"><div style="width:90px;height:90px"></div><div class="h1" style="font-size:30px">4 regiones</div></div><div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px">${rg.map(r => `<span class="badge" style="background:#22365c;color:#dbe5f5;font-size:22px;padding:6px 14px">${r}</span>`).join("")}</div>`, c(0) + 1.4, { out: c(1) - .3 });
  icon("globe", 30, 26, 90, C.teal, c(0) + 1.6, 1, 1.6, gw);
  // línea de tiempo sep 2025 → jun 2026
  const X0 = 160, MW = 160, Y = 470;
  const g = svgLayer();
  const t1 = c(1);
  const xd = (m, d, dm) => X0 + MW * (m + (d - 1) / dm);
  const bT3 = box(X0, Y - 34, MW * 6, 68, "", "", { background: C.blue + "33", border: `2px solid ${C.blue}`, borderRadius: "14px", boxSizing: "border-box" });
  A(bT3, t1 + .2, { k: "wipe", d: 1.2 });
  const tT4 = K.w(1, "Temporada", 1);
  const bT4 = box(X0 + MW * 6, Y - 34, MW * 4, 68, "", "", { background: C.teal + "40", border: `2px solid ${C.teal}`, borderRadius: "14px", boxSizing: "border-box" });
  A(bT4, tT4, { k: "wipe", d: .9 });
  A(box(X0, Y - 20, MW * 6, null, "h1", "Temporada 3 · 6 meses", { textAlign: "center", fontSize: "28px", color: C.blue }), t1 + .9, { k: "fade" });
  A(box(X0 + MW * 6, Y - 20, MW * 4, null, "h1", "Temporada 4 · 4 meses", { textAlign: "center", fontSize: "28px", color: C.teal }), tT4 + .6, { k: "fade" });
  M10.forEach((m, i) => A(box(X0 + MW * i, Y + 44, MW, null, "", m + (i === 0 ? " 2025" : i === 6 ? " 2026" : ""), { textAlign: "center", fontSize: "24px", color: i >= 6 ? C.txt : C.mut, fontWeight: i === 6 ? 700 : 400 }), t1 + .1 + i * .06, { k: "fade" }));
  const s1 = box(X0 + MW * 6 - 70, Y - 150, 140, null, "", `<div style="text-align:center">${iconHTML("flag", 50, C.teal, 2)}</div><div class="h1" style="text-align:center;font-size:24px;color:${C.teal}">1 mar</div>`);
  A(s1, K.w(1, "marzo"), { k: "pop" });
  // eventos: tarjetas en fila, unidas con su fecha por una línea en codo
  const ev = [[6, 5, 31, "pack", "Founder Pack", "5 mar", C.yellow], [6, 18, 31, "zap", "Versión 4.1", "18 mar", C.red], [7, 12, 30, "cog", "Parche 4.1.2", "12 abr", C.orange], [8, 5, 31, "server", "LATAM + v4.2", "5 may", C.green]];
  const CX = [700, 1010, 1320, 1630], YC = 680;
  ev.forEach((e, i) => {
    const x = xd(e[0], e[1], e[2]), t = [K.w(2, "marzo"), K.w(2, "18"), K.w(2, "abril"), K.w(2, "mayo")][i];
    const yk = Y + 92 + i * 14;
    drawn(g, `M${x},${Y + 36} L${x},${yk} L${CX[i]},${yk} L${CX[i]},${YC}`, { stroke: e[6], "stroke-width": 3 }, t - .1, .5);
    const dot = sv(g, "circle", { cx: x, cy: Y + 36, r: 0, fill: e[6], stroke: "#0c1628", "stroke-width": 3 });
    fx(tt => dot.setAttribute("r", 10 * easeBack(clamp((tt - t + .1) / .4))));
    const lb = box(CX[i] - 145, YC, 290, 120, "", `<div style="background:#15233f;border:2px solid ${e[6]};border-radius:16px;padding:12px 16px;height:100%;box-sizing:border-box"><div class="row" style="gap:12px">${iconHTML(e[3], 40, e[6], 2)}<div class="h1" style="font-size:28px;color:${e[6]}">${e[5]}</div></div><div class="b" style="font-size:24px;margin-top:8px;white-space:nowrap">${e[4]}</div></div>`);
    A(lb, t + .3, { k: "up" });
  });
  const hl = box(X0 + MW * 6 - 12, Y - 175, MW * 4 + 24, 520, "", "", { border: `3px dashed ${C.yellow}`, borderRadius: "22px", boxSizing: "border-box" });
  A(hl, c(3) + .2, { k: "fade" });
  A(box(130, 690, 400, null, "h1", "Quédate con<br>estas fechas", { fontSize: "40px", color: C.yellow, lineHeight: 1.2 }), c(3), { k: "right" });
};

// ── LA REUNIÓN ────────────────────────────────────────────────────────
SCENES.reunion = K => {
  const c = K.c;
  title("La reunión", c(0) - .3, 108, "#9fb3d6", 46);
  const g = svgLayer();
  const tb = box(140, 600, 1640, 26, "", "", { background: "#5a4535", borderRadius: "8px", boxShadow: "0 8px 0 #3d2e23" });
  A(tb, c(0), { k: "wipe", d: .8 });
  const dep = [["Marketing", C.purple, "trend", "«Tenemos muchos más jugadores»"], ["Finanzas", C.yellow, "euro", "«Los ingresos han crecido»"], ["Soporte", C.red, "ticket", "«Las quejas han aumentado»"], ["Tecnología", C.blue, "alert", "«Hay problemas de rendimiento»"]];
  dep.forEach((d, i) => {
    const cx = 340 + i * 413;
    const head = box(cx - 34, 450, 68, 68, "", "", { borderRadius: "50%", background: d[1] });
    const body = box(cx - 66, 528, 132, 76, "", "", { borderRadius: "66px 66px 0 0", background: d[1] });
    A(head, c(0) + .3 + i * .15, { k: "pop" }); A(body, c(0) + .35 + i * .15, { k: "up" });
    A(box(cx - 110, 648, 220, null, "badge", d[0], { background: d[1], color: "#0c1628", fontSize: "26px", textAlign: "center", boxSizing: "border-box" }), c(0) + .5 + i * .15, { k: "pop" });
    const b = box(cx - 185, 175, 370, 220, "", `<div style="height:70px"></div><div class="b" style="font-size:30px;line-height:1.25;text-align:center;color:#1b2440">${d[3]}</div>`, { background: C.cream, borderRadius: "22px", borderTop: `10px solid ${d[1]}`, padding: "18px 22px", boxSizing: "border-box", boxShadow: "0 18px 40px #0007" });
    const tail = box(cx - 20, 392, 40, 40, "", "", { background: C.cream, clipPath: "polygon(0 0,100% 0,50% 100%)" });
    A(b, c(i + 1), { k: "pop" }); A(tail, c(i + 1) + .1, { k: "fade" });
    icon(d[2], 150, 18, 60, d[1] === C.yellow ? "#c99400" : d[1], c(i + 1) + .2, .8, 2, b);
  });
  const q = box(560, 730, 800, 150, "card", `<div class="row" style="gap:26px"><div style="width:90px;height:90px"></div><div><div class="h1" style="font-size:34px">Cada uno mira solo sus números</div><div style="font-size:28px;color:${C.teal};margin-top:6px" class="b">→ la dirección quiere una respuesta con datos</div></div></div>`, { borderColor: C.teal });
  A(q, c(5), { k: "up" });
  icon("db", 32, 30, 90, C.teal, c(5) + .3, 1, 1.7, q);
};

// ── ¿QUÉ ES UN KPI? ───────────────────────────────────────────────────
SCENES.kpi = K => {
  const c = K.c;
  A(box(0, 120, W, null, "h1", `KPI = <span style="color:${C.yellow}">indicador clave</span>`, { textAlign: "center", fontSize: "64px" }), c(0), { k: "pop" });
  A(box(0, 205, W, null, "", "Key Performance Indicator", { textAlign: "center", fontSize: "28px", color: C.mut, fontStyle: "italic" }), c(0) + .8, { k: "fade" });
  const L = card(170, 290, 700, 330, C.red, `<div class="row" style="gap:24px"><div style="width:100px;height:100px"></div><div class="h1" style="font-size:44px">«He ido mucho»</div></div><div style="font-size:30px;margin-top:30px;color:${C.red}" class="b">✗ No se puede comprobar</div><div style="font-size:26px;margin-top:10px" class="mut">¿Mucho comparado con qué?</div>`, c(1));
  icon("gym", 30, 26, 100, C.red, c(1) + .2, 1, 1.6, L);
  const R = card(1050, 290, 700, 330, C.green, `<div class="row" style="gap:24px"><div style="width:100px;height:100px"></div><div class="h1" style="font-size:40px">12 días · meta 10</div></div><div style="position:relative;height:40px;margin:34px 0 12px;background:#0c1628;border-radius:20px;overflow:hidden"><div id="kbar" style="position:absolute;left:0;top:0;bottom:0;width:0;background:${C.green};border-radius:20px"></div><div style="position:absolute;left:83%;top:-6px;bottom:-6px;width:4px;background:${C.yellow}"></div></div><div class="row" style="justify-content:space-between;font-size:26px"><span class="b" style="color:${C.green}">✓ Un número + una meta</span><span id="kd" class="h1" style="font-size:30px">0 días</span></div>`, c(2));
  icon("gym", 30, 26, 100, C.green, c(2) + .2, 1, 1.6, R);
  const kb = R.querySelector("#kbar"), kd = R.querySelector("#kd");
  fx(t => { const p = prog(t, c(2) + 1.0, 2.2, easeInOut); kb.style.width = (100 * p) + "%"; kd.textContent = Math.round(12 * p) + " días"; });
  const dec = [["check", "¿Cumples?", "Sigue igual", C.green], ["x", "¿No cumples?", "Cambia algo", C.red]];
  dec.forEach((d, i) => {
    const e = card(400 + i * 600, 660, 520, 120, d[3], `<div class="row" style="gap:20px"><div style="width:64px;height:64px"></div><div><div class="b" style="font-size:28px">${d[1]}</div><div class="h1" style="font-size:32px;color:${d[3]}">→ ${d[2]}</div></div></div>`, c(3) + .3 + i * 1.6);
    icon(d[0], 26, 26, 64, d[3], c(3) + .5 + i * 1.6, .6, 2.4, e);
  });
  const f = box(0, 820, W, null, "h1", `Número <span style="color:${C.mut}">+</span> meta <span style="color:${C.mut}">+</span> decisión <span style="color:${C.mut}">=</span> <span style="color:${C.yellow}">KPI</span>`, { textAlign: "center", fontSize: "44px" });
  A(f, c(3) + 4.2, { k: "pop", out: K.D - 3 });
};

// ── PARTE 1 · ÉXITO ───────────────────────────────────────────────────
const COND = [
  ["trend", "Crecimiento real", "Más jugadores e ingresos netos por mes", C.teal, ["Jugadores activos/mes", "Ingresos netos/mes"]],
  ["users", "Crecimiento sostenido", "Los nuevos se quedan y compran", C.blue, ["Conversión a pago", "Nuevos activos al 4.º mes"]],
  ["zap", "Calidad técnica", "Pocos crashes y poca latencia (lag)", C.purple, ["Tasa de crashes", "Latencia fuera de objetivo"]],
  ["msg", "Soporte y monetización sanos", "Pocas quejas y pocos reembolsos", C.orange, ["Tickets / 1.000 sesiones", "Tasa de reembolso"]],
];
SCENES.exito = K => {
  const c = K.c;
  ["¿Real?", "¿Sostenido?", "¿Sano?"].forEach((w, i) => A(box(560 + i * 290, 120, 260, null, "badge", w, { background: [C.teal, C.blue, C.orange][i], color: "#0c1628", fontSize: "34px", textAlign: "center", boxSizing: "border-box" }), K.w(0, ["real", "sostenido", "sano"][i]), { k: "pop", out: c(1) }));
  A(box(0, 120, W, null, "h1", "Éxito = 4 condiciones <span style='color:" + C.yellow + "'>a la vez</span>", { textAlign: "center", fontSize: "52px" }), c(1) + .2, { k: "up" });
  COND.forEach((d, i) => {
    const x = 110 + i * 435, tt = c(2 + i);
    const fr = box(x, 225, 400, 400, "", "", { border: `2px dashed ${C.line}`, borderRadius: "22px", boxSizing: "border-box" });
    A(fr, c(1) + .6 + i * .15, { k: "fade", out: tt });
    const e = card(x, 225, 400, 400, d[3], `<div style="height:100px"></div><div class="h1" style="font-size:20px;color:${d[3]}">CONDICIÓN ${i + 1}</div><div class="h1" style="font-size:32px;line-height:1.15;margin-top:6px">${d[1]}</div><div style="font-size:25px;margin-top:12px;color:#c8d4ea">${d[2]}</div>`, tt, { k: "pop", top: true });
    icon(d[0], 26, 22, 84, d[3], tt + .2, .9, 1.8, e);
    d[4].forEach((k, j) => {
      const ch = box(x, 645 + j * 62, 400, 52, "", `<span style="color:${d[3]};font-weight:900">KPI</span>&nbsp; ${k}`, { background: "#1b2d50", border: `2px solid ${d[3]}66`, borderRadius: "12px", fontSize: "23px", fontWeight: 700, padding: "10px 16px", boxSizing: "border-box", whiteSpace: "nowrap" });
      A(ch, c(6) + .2 + i * .35 + j * .15, { k: "up" });
    });
  });
  const tot = box(0, 790, W, null, "h1", "", { textAlign: "center", fontSize: "50px", color: C.yellow });
  A(tot, c(6) + 2.2, { k: "pop" });
  fx(t => { tot.textContent = "4 × 2 = " + Math.round(8 * prog(t, c(6) + 2.2, 1.0)) + " KPI"; });
  const rule = box(1330, 790, 480, 70, "", `${iconHTML("scale", 40, C.red, 2)} <span>Una no compensa otra</span>`, { background: "#3a1f2e", border: `2px solid ${C.red}`, borderRadius: "14px", fontSize: "27px", fontWeight: 700, padding: "12px 18px", boxSizing: "border-box" });
  A(rule, K.w(6, "compensa") - .6, { k: "left" });
};

SCENES.preguntas = K => {
  const c = K.c;
  const P = [["P1", "Crecimiento", "trend"], ["P2", "Retención", "users"], ["P3", "Engagement", "pad"], ["P4", "Monetización", "euro"], ["P5", "Calidad de ingresos", "refund"], ["P6", "Calidad técnica", "zap"], ["P7", "Soporte", "msg"], ["P8", "Operaciones", "cal"]];
  P.forEach((p, i) => {
    const x = 110 + (i % 4) * 435, y = 120 + Math.floor(i / 4) * 118;
    const e = card(x, y, 400, 100, PCOL[1], `<div class="row" style="gap:14px;margin-top:-6px"><span class="h1" style="font-size:34px;color:${C.teal}">${p[0]}</span><span style="width:40px"></span><span class="b" style="font-size:26px">${p[1]}</span></div>`, c(0) + .4 + i * .18, { k: "pop" });
    e.style.padding = "22px 24px";
    icon(p[2], 86, 26, 38, C.teal, c(0) + .6 + i * .18, .7, 2, e);
  });
  const qs = ["¿Hay más jugadores al mes que en la T3?", "¿Los nuevos se quedan?", "¿Paga más gente, o cada uno gasta más?", "¿Dónde y cuándo falla el juego?"];
  const qc = card(110, 380, 1050, 290, C.blue, "", c(1));
  qs.forEach((q, i) => A(box(30, 24 + i * 62, 990, null, "", `${iconHTML("help", 34, C.blue, 2)}&nbsp; ${q}`, { fontSize: "29px", fontWeight: 700 }, qc), K.w(1, ["Hay", "nuevos", "Paga", "Dónde"][i]) - .2, { k: "left" }));
  const bad = card(1220, 380, 590, 290, C.red, `<div class="h1" style="font-size:32px;color:${C.mut};position:relative;display:inline-block">«¿Cuántas sesiones hay?»<div id="strike" style="position:absolute;left:0;top:52%;height:5px;width:0;background:${C.red}"></div></div><div class="h1" style="font-size:34px;color:${C.red};margin-top:40px">Contar ≠ investigar</div><div style="font-size:25px;margin-top:12px;color:#c8d4ea">Una buena pregunta compara y lleva a una decisión</div>`, c(2));
  const st = bad.querySelector("#strike");
  fx(t => st.style.width = (100 * prog(t, c(2) + 1.0, .6)) + "%");
  const us = [["Dirección · Marketing · Finanzas", "Dashboard ejecutivo", C.yellow, "dash"], ["Tecnología · Live Ops · Soporte", "Dashboard Live Operations", C.teal, "gauge"]];
  us.forEach((u, i) => {
    const e = card(110 + i * 860, 705, 840, 150, u[2], `<div class="row" style="gap:22px"><div style="width:80px;height:80px"></div><div><div class="b" style="font-size:27px;color:#c8d4ea">${u[0]}</div><div class="h1" style="font-size:32px;color:${u[2]};margin-top:4px">→ ${u[1]}</div></div></div>`, K.w(3, ["dirección", "Tecnología"][i]));
    icon(u[3], 30, 34, 80, u[2], K.w(3, ["dirección", "Tecnología"][i]) + .2, .9, 1.8, e);
  });
};

// ── PARTE 2 · DATOS ──────────────────────────────────────────────────
SCENES.hechos = K => {
  const c = K.c;
  title("Dos tipos de tablas", c(0), 112, C.txt, 48);
  const H_ = card(150, 210, 760, 640, C.blue, `<div class="row" style="gap:22px"><div style="width:80px;height:80px"></div><div><div class="h1" style="font-size:40px;color:${C.blue}">HECHOS</div><div class="b" style="font-size:26px">= registro de llamadas</div></div></div><div id="calls" style="margin-top:20px;height:390px;overflow:hidden;position:relative"></div><div class="b" style="font-size:24px;color:${C.blue};text-align:center">Una fila por cada cosa que pasa · miles de filas</div>`, c(1));
  icon("phone", 34, 26, 80, C.blue, c(1) + .2, .8, 1.8, H_);
  const calls = H_.querySelector("#calls");
  const nums = ["555 010 201", "555 010 302", "555 010 201", "555 010 403", "555 010 201", "555 010 302", "555 010 504", "555 010 403", "555 010 201", "555 010 302", "555 010 504", "555 010 201", "555 010 403", "555 010 302"];
  const rows = nums.map((n, i) => mk("div", "", `<span style="color:${C.mut}">Llamada</span> · <b class="nm">${n}</b> · ${2 + (i * 7) % 9} min`, { position: "absolute", left: "10px", top: (i * 54) + "px", fontSize: "28px", opacity: 0 }, calls));
  fx(t => { const p = t - c(1) - .6; rows.forEach((r, i) => { r.style.opacity = clamp((p - i * .25) / .3); }); const sc = Math.min(270, Math.max(0, (p - 2.5) * 22)); calls.scrollTop = 0; rows.forEach((r, i) => r.style.transform = `translateY(${-Math.min(sc, 300)}px)`); });
  const D_ = card(1010, 210, 760, 640, C.purple, `<div class="row" style="gap:22px"><div style="width:80px;height:80px"></div><div><div class="h1" style="font-size:40px;color:${C.purple}">DIMENSIONES</div><div class="b" style="font-size:26px">= agenda de contactos</div></div></div><div id="ag" style="margin-top:20px;height:390px;position:relative"></div><div class="b" style="font-size:24px;color:${C.purple};text-align:center">Una fila por persona o cosa · pocas filas</div>`, c(2));
  icon("book", 34, 26, 80, C.purple, c(2) + .2, .8, 1.8, D_);
  const ag = D_.querySelector("#ag");
  const ct = [["555 010 201", "Mamá"], ["555 010 302", "Amiga (clase)"], ["555 010 403", "Entrenador"], ["555 010 504", "Pizzería"]];
  const ar = ct.map((x, i) => mk("div", "", `<b>${x[0]}</b> → <span style="color:${C.purple}" class="b">${x[1]}</span>`, { position: "absolute", left: "10px", top: (i * 70) + "px", fontSize: "30px", padding: "6px 12px", borderRadius: "10px" }, ag));
  ar.forEach((r, i) => A(r, c(2) + .6 + i * .3, { k: "left" }));
  // flecha: llamada a 555 010 201 → Mamá
  const g = svgLayer();
  arrow(g, 640, 412, 1040, 412, C.yellow, c(3) + 1.2, .8, -.12, 5);
  fx(t => { const p = prog(t, c(3) + 1.0, .4); ar[0].style.background = `rgba(255,200,69,${.22 * p})`; rows.forEach(r => { if (r.querySelector(".nm").textContent === "555 010 201") r.style.color = p > 0 ? C.yellow : ""; }); });
};

SCENES.granularidad = K => {
  const c = K.c;
  A(box(0, 112, W, null, "h1", `Granularidad = <span style="color:${C.yellow}">qué representa una fila</span>`, { textAlign: "center", fontSize: "50px" }), c(0), { k: "up" });
  const F = [["FactSesiones", "1 fila = 1 sesión de juego", 290000, "pad", C.blue], ["FactCompras", "1 fila = 1 compra", 52000, "cart", C.yellow], ["FactSoporte", "1 fila = 1 ticket (queja)", 22000, "ticket", C.red]];
  F.forEach((f, i) => {
    const x = 150 + i * 570, t = c(1 + i);
    const e = card(x, 215, 480, 300, f[4], `<div class="row" style="gap:18px"><div style="width:70px;height:70px"></div><div class="h1" style="font-size:30px">${f[0]}</div></div><div class="h1 cnt" style="font-size:76px;color:${f[4]};margin-top:14px">0</div><div class="b" style="font-size:26px;color:#c8d4ea">${f[1]}</div>`, t, { k: "pop" });
    icon(f[3], 30, 26, 70, f[4], t + .2, .8, 1.8, e);
    counter(e.querySelector(".cnt"), t + .3, 0, f[2], 0, "", "", 1.3);
  });
  const g = svgLayer();
  [[630, 365], [1200, 365]].forEach((p, i) => {
    const xm = box(p[0] - 30, p[1] - 30, 60, 60, "", iconHTML("x", 60, C.red, 3));
    A(xm, c(4) + .4 + i * .2, { k: "pop" });
  });
  const dims = box(250, 590, 1420, 80, "", `<span class="h1" style="color:${C.purple}">Se cruzan por lo que comparten:</span>&nbsp; fecha · jugador · plataforma · región · temporada · versión`, { background: "#22204a", border: `2px solid ${C.purple}`, borderRadius: "16px", fontSize: "28px", fontWeight: 700, padding: "20px 26px", boxSizing: "border-box", textAlign: "center" });
  A(dims, c(4) + 1.6, { k: "up" });
  [390, 960, 1530].forEach((x, i) => arrow(g, x, 590, x, 525, C.purple, c(4) + 2.4 + i * .2, .4, 0, 4));
  const ck = [["key", "Claves principales únicas"], ["layers", "0 filas duplicadas"], ["link", "19 claves externas, 0 rotas"]];
  ck.forEach((k, i) => {
    const e = box(150 + i * 570, 720, 520, 76, "", `${iconHTML("check", 40, C.green, 3)}&nbsp; ${k[1]}`, { background: "#163a35", border: `2px solid ${C.green}`, borderRadius: "14px", fontSize: "28px", fontWeight: 700, padding: "14px 20px", boxSizing: "border-box" });
    A(e, K.w(5, ["claves", "duplicados", "19"][i]) - .2, { k: "up" });
  });
};

SCENES.limitaciones = K => {
  const c = K.c;
  title("Las trampas de los datos (y qué hizo el grupo)", c(0), 112, C.txt, 44);
  A(box(110, 195, 1700, 50, "", `<span style="width:700px;display:inline-block">LIMITACIÓN</span><span>QUÉ HEMOS HECHO</span>`, { fontFamily: "Montserrat", fontWeight: 700, fontSize: "22px", color: C.mut, letterSpacing: "2px", padding: "0 30px", boxSizing: "border-box" }), c(0) + .5, { k: "fade" });
  const R = [
    ["cal", "La T3 dura 6 meses; la T4, solo 4", "Comparar siempre medias por mes o tasas, nunca totales", c(1), C.yellow],
    ["users", "516 compradores sin ninguna sesión", "Conversión = compradores distintos / jugadores activos del mes", c(2), C.blue],
    ["cart", "Las compras no traen la versión", "Deducirla por la fecha (DimVersiones)", c(3), C.purple],
    ["monitor", "FPS: consolas ≈ 60, PC ≈ 100", "Compararlos solo dentro de la misma plataforma", K.w(3, "efe"), C.teal],
    ["euro", "No hay costes ni encuestas", "No se calcula el ROI; se dice claramente", c(4), C.orange],
  ];
  R.forEach((r, i) => {
    const y = 250 + i * 124;
    const e = box(110, y, 1700, 108, "card", `<div class="row" style="height:100%;gap:0"><div style="width:76px"></div><div class="b" style="width:620px;font-size:29px">${r[1]}</div><div style="width:60px">${iconHTML("arrowR", 40, r[4], 2.4)}</div><div style="font-size:28px;color:#d6e0f2">${r[2]}</div></div>`, { borderColor: r[4] + "99", padding: "0 26px" });
    A(e, r[3], { k: "left" });
    icon(r[0], 24, 30, 50, r[4], r[3] + .2, .7, 2, e);
  });
  // mini-visual de meses para la fila 1
  const mv = box(1390, 130, 420, 50, "", "", {});
  for (let i = 0; i < 10; i++) {
    const b = box(i * 42, 0, 36, 36, "", "", { background: i < 6 ? C.blue : C.teal, borderRadius: "6px" }, mv);
    A(b, c(1) + .6 + i * .1, { k: "pop" });
  }
  A(mv, c(1) + .5, { k: "fade", out: c(2) });
};

// ── PARTE 3 · MODELO ─────────────────────────────────────────────────
function miniTable(x, y, w, name, cols, rows, color, t0, o = {}) {
  const rh = o.rh || 46;
  let h = `<div class="h1" style="font-size:26px;padding:12px 18px;background:${color}33;color:${color};border-bottom:2px solid ${color}66">${iconHTML("table", 28, color, 2)} ${name}</div>`;
  h += `<div class="row" style="padding:6px 18px;font-size:20px;color:${C.mut};font-weight:700">${cols.map((cc, i) => `<div style="width:${o.cw[i]}px">${cc}</div>`).join("")}</div>`;
  rows.forEach((r, i) => { h += `<div class="row trow" style="padding:0 18px;height:${rh}px;font-size:24px;border-top:1px solid #2a3f66">${r.map((v, j) => `<div class="cell c${j}" style="width:${o.cw[j]}px">${v}</div>`).join("")}</div>`; });
  const e = box(x, y, w, null, "", h, { background: "#15233f", border: `2px solid ${color}88`, borderRadius: "16px", overflow: "hidden" });
  A(e, t0, { k: o.k || "up" });
  return e;
}
SCENES.pkfk = K => {
  const c = K.c;
  title("Claves: cómo se conectan las tablas", c(0), 112, C.txt, 46);
  const dim = miniTable(140, 260, 470, "DimPlataformas", ["plataforma_id", "plataforma"], [["PL01", "PC"], ["PL02", "PlayStation"], ["PL03", "Xbox"]], C.purple, c(0) + .6, { cw: [210, 220], rh: 58 });
  const fr = [["S…001", "PL01"], ["S…002", "PL03"], ["S…003", "PL01"], ["S…004", "PL02"], ["S…005", "PL01"], ["S…006", "PL01"], ["S…007", "PL03"], ["S…008", "PL01"], ["S…009", "PL02"]];
  const fact = miniTable(1060, 200, 640, "FactSesiones", ["sesion_id", "plataforma_id", "crash"], fr.map((r, i) => [r[0], r[1], i % 4 === 1 ? 1 : 0]), C.blue, c(0) + 1.0, { cw: [200, 230, 140], rh: 52 });
  // PK
  const pkc = [...dim.querySelectorAll(".c0")];
  fx(t => { const p = prog(t, c(1) + .3, .5); pkc.forEach(e => { e.style.color = p > 0 ? C.yellow : ""; e.style.fontWeight = p > 0 ? 900 : 400; }); });
  const pk = box(140, 520, 470, null, "", `<div class="row" style="gap:14px">${iconHTML("key", 48, C.yellow, 2)}<div><div class="h1" style="font-size:30px;color:${C.yellow}">PK · clave principal</div><div style="font-size:24px" class="b">Cada valor, una sola vez</div></div></div>`, {});
  const fkc = [...fact.querySelectorAll(".c1")];
  fx(t => { const p = prog(t, c(2) + .3, .5); fkc.forEach(e => { const on = e.textContent === "PL01"; e.style.color = p > 0 ? (on ? C.yellow : C.blue) : ""; e.style.fontWeight = p > 0 && on ? 900 : 400; }); });
  const fk = box(1060, 790, 640, null, "", `<div class="row" style="gap:14px">${iconHTML("link", 44, C.blue, 2)}<div><div class="h1" style="font-size:30px;color:${C.blue}">FK · clave externa</div><div style="font-size:24px" class="b">El mismo valor, repetido muchas veces</div></div></div>`, {});
  A(fk, c(2) + .5, { k: "up" });
  // flechas desde cada PL01 del hecho a PL01 de la dimensión
  const g = svgLayer();
  const rowsY = [0, 2, 4, 5, 7].map(i => 200 + 52 + 34 + 52 * i + 26);
  rowsY.forEach((y, k) => arrow(g, 1080, y, 615, 390, C.yellow, c(2) + 1.6 + k * .25, .6, .08, 3.5));
  const card1 = box(700, 560, 280, null, "", `<div class="h1" style="font-size:34px;text-align:center;color:${C.yellow}">* → 1</div><div class="b" style="font-size:26px;text-align:center">varios a uno</div>`, { background: "#2c2a1c", border: `2px solid ${C.yellow}`, borderRadius: "16px", padding: "14px" });
  A(card1, c(3) + .2, { k: "pop" });
  // filtro en un sentido
  const fl = box(140, 640, 470, 220, "card", `<div class="row" style="gap:12px">${iconHTML("filter", 40, C.teal, 2)}<span class="h1" style="font-size:28px;color:${C.teal}">Eliges «PC» →</span></div><div style="margin-top:14px;display:flex;flex-direction:column;gap:8px;font-size:26px" class="b"><div class="f1">${iconHTML("check", 28, C.green, 3)} sus sesiones</div><div class="f2">${iconHTML("check", 28, C.green, 3)} sus compras</div><div class="f3">${iconHTML("check", 28, C.green, 3)} sus tickets</div></div>`, { borderColor: C.teal });
  A(fl, c(4) + .2, { k: "up" });
  ["f1", "f2", "f3"].forEach((k, i) => A(fl.querySelector("." + k), c(4) + 1.2 + i * .4, { k: "left" }));
  A(pk, c(1) + .5, { k: "up", out: c(4) - .2 });
  const fdot = sv(g, "circle", { r: 10, fill: C.teal });
  fx(t => { const p = clamp((t - c(4) - .5) / 1.6); const pe = easeInOut(p % 1); const x = lerp(615, 1060, pe), y = lerp(330, 300, pe); fdot.setAttribute("cx", x); fdot.setAttribute("cy", y); fdot.style.opacity = p > 0 && p < 1 ? 1 : 0; });
  const ln = drawn(g, "M620,330 L1050,300", { stroke: C.teal, "stroke-width": 4, "stroke-dasharray": "1 1" }, c(4) + .3, .5);
};

SCENES.modelo = K => {
  const c = K.c;
  const t3 = c(2);
  A(box(0, 108, W, null, "h1", `Una <span style="color:${C.purple}">constelación</span> de hechos`, { textAlign: "center", fontSize: "48px" }), c(0), { k: "up", out: t3 - .4 });
  const wrap = box(0, 0, W, H, "", "", {});
  A(wrap, 0, { k: "fade", out: t3 - .3, d: .01 });
  const g = svgLayer(wrap);
  const facts = [["FactSesiones", 560], ["FactSoporte", 960], ["FactCompras", 1360]];
  const top = [["DimCalendario", 560], ["DimTemporadas", 960], ["DimVersiones", 1360]];
  const bot = [["DimJugadores", 560], ["DimPlataformas", 960], ["DimRegiones", 1360]];
  const node = (name, x, y, col, t, w = 300) => { const e = box(x - w / 2, y - 34, w, 68, "", `${iconHTML("table", 28, col, 2)} ${name}`, { background: "#15233f", border: `3px solid ${col}`, borderRadius: "14px", fontFamily: "Montserrat", fontWeight: 700, fontSize: "24px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", boxSizing: "border-box" }, wrap); A(e, t, { k: "pop" }); return e; };
  const YF = 500, YT = 250, YB = 750;
  facts.forEach((f, i) => node(f[0], f[1], YF, C.blue, c(0) + 1.0 + i * .3, 300));
  const TD = ["calendario", "temporadas", "versiones", "jugadores", "plataformas", "regiones"].map(x => K.w(1, x) - .15);
  [...top, ...bot].forEach((d, i) => {
    const y = i < 3 ? YT : YB, tt = TD[i];
    node(d[0], d[1], y, C.purple, tt, 300);
    facts.forEach((f, j) => drawn(g, `M${d[1]},${y + (i < 3 ? 34 : -34)} L${f[1]},${YF + (i < 3 ? -34 : 34)}`, { stroke: C.purple + "aa", "stroke-width": 3 }, tt + .3 + j * .1, .5));
  });
  const own = [["DimModos", 175, YF, 560, "Sesiones"], ["DimContenido", 1745, YF, 1360, "Compras"]];
  own.forEach((o, i) => {
    const tt = K.w(1, ["modos", "contenido"][i]) - .15;
    node(o[0], o[1], o[2], C.teal, tt, 250);
    drawn(g, `M${o[1] + (i ? -125 : 125)},${o[2]} L${o[3] + (i ? 150 : -150)},${YF}`, { stroke: C.teal, "stroke-width": 3.5 }, tt + .3, .4);
  });
  const tEv = K.w(1, "contenido") + 1.3;
  node("EventosJuego", 175, YT, C.orange, tEv, 250);
  drawn(g, `M300,${YT} L410,${YT}`, { stroke: C.orange, "stroke-width": 3.5 }, tEv + .3, .4);
  const cnt = box(1580, 140, 280, null, "", "", { fontFamily: "Montserrat", fontWeight: 700, fontSize: "30px", color: C.yellow, textAlign: "right" }, wrap);
  A(cnt, c(1), { k: "fade" });
  const TO = [K.w(1, "modos") + .15, K.w(1, "contenido") + .15, tEv + .3];
  fx(t => { let n = 0; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) n += t > TD[i] + .3 + j * .1 + .25 ? 1 : 0; TO.forEach(x => n += t > x + .2 ? 1 : 0); cnt.textContent = n + " relaciones"; });
  // captura real
  const sh = shot("assets/modelo.png", 2650, 1300, 180, 112, 1560, 765, [{ t: 0, r: [0, 0, 2650, 1300] }, { t: c(3) + 1.5, r: [0, 0, 2650, 1300], d: 1 }]);
  A(sh.vp, t3, { k: "zoom", d: .8 });
  hlRect(sh, 420, 520, 1360, 340, C.blue, K.w(2, "hechos") - .2, c(3) - .2, 6);
  hlRect(sh, 400, 10, 1400, 320, C.purple, K.w(2, "dimensiones") - .2, c(3) - .2, 6);
  hlRect(sh, 400, 1010, 1400, 280, C.purple, K.w(2, "dimensiones"), c(3) - .2, 6);
  const chips = [["21 relaciones", C.yellow], ["varios a uno (* → 1)", C.purple], ["filtro en un sentido", C.teal], ["calendario = tabla de fechas", C.blue]];
  chips.forEach((ch, i) => {
    const e = box(250 + [0, 300, 700, 1080][i], 800, null, null, "badge", ch[0], { background: ch[1], color: "#0c1628", fontSize: "26px", boxShadow: "0 8px 24px #000a" });
    A(e, c(3) + [.3, 2.2, 3.6, 6.0][i], { k: "pop" });
  });
  A(box(180, 112, 1560, null, "", `<span class="badge" style="background:#0c1628cc;color:${C.txt};font-size:24px">Modelo final en Power BI · captura del informe</span>`, {}), t3 + .6, { k: "fade" });
};

// ── PARTE 4 · MEDIDAS ────────────────────────────────────────────────
SCENES.medidas = K => {
  const c = K.c;
  const code = box(110, 120, 1700, 130, "", `<div style="font-size:24px;color:${C.mut};font-family:Montserrat;font-weight:700;letter-spacing:1px">UNA MEDIDA DAX (del informe)</div><div class="mono" style="font-size:34px;margin-top:10px"><span style="color:${C.yellow}">Tasa de crashes</span> = <span style="color:${C.blue}">DIVIDE</span>( <span style="color:${C.blue}">SUM</span>(FactSesiones[crash]), <span style="color:${C.blue}">COUNTROWS</span>(FactSesiones) )</div>`, { background: "#101c33", border: `2px solid ${C.yellow}88`, borderRadius: "18px", padding: "20px 30px", boxSizing: "border-box" });
  A(code, c(0) + .3, { k: "wipe", d: 1.2 });
  const req = box(110, 290, 330, 170, "card", `<div class="mut b" style="font-size:24px">Se pedían</div><div class="h1" style="font-size:64px;color:${C.mut}">≥ 10</div>`, { borderColor: C.line });
  A(req, c(1), { k: "up" });
  const base = box(470, 290, 330, 170, "card", `<div class="b" style="font-size:24px">Medidas base</div><div class="h1 cnt" style="font-size:64px;color:${C.yellow}">0</div>`, { borderColor: C.yellow });
  A(base, c(1) + 1.0, { k: "up" });
  counter(base.querySelector(".cnt"), c(1) + 1.2, 0, 30, 0, "", "~", 1.2);
  const fol = [["Actividad", C.teal], ["Monetización", C.yellow], ["Calidad técnica", C.purple], ["Soporte", C.red], ["Contexto", C.blue]];
  fol.forEach((f, i) => {
    const e = box(840 + i * 196, 290, 180, 170, "card", `<div style="height:64px"></div><div class="b" style="font-size:21px;text-align:center;line-height:1.15">${f[0]}</div>`, { borderColor: f[1] + "88", padding: "18px 10px" });
    A(e, c(1) + 2.4 + i * .25, { k: "pop" });
    icon("folder", 58, 12, 60, f[1], c(1) + 2.6 + i * .25, .7, 1.8, e);
  });
  const vars = ["valor T3", "valor T4", "variación", "meta", "¿cumple?", "color"];
  vars.forEach((v, i) => {
    const e = box(110 + i * 215, 510, 200, 70, "", v, { background: "#1b2d50", border: `2px solid ${C.blue}88`, borderRadius: "14px", fontSize: "26px", fontWeight: 700, textAlign: "center", padding: "16px 0", boxSizing: "border-box" });
    A(e, c(2) + .5 + i * .45, { k: "up" });
  });
  const tot = box(1440, 480, 370, 140, "card", `<div class="b" style="font-size:24px">Medidas en total</div><div class="h1 cnt" style="font-size:66px;color:${C.blue}">0</div>`, { borderColor: C.blue });
  A(tot, c(2) + 3.6, { k: "pop" });
  counter(tot.querySelector(".cnt"), Math.max(c(2) + 3.8, K.w(2, "134") - 1.4), 30, 134, 0, "", "", 1.6);
  // validación
  const val = box(110, 640, 1700, 240, "card", `<div class="row" style="gap:30px;height:100%"><div style="width:300px;text-align:center"><div class="h1" style="font-size:30px;color:${C.yellow}">Power BI</div></div><div style="width:120px;text-align:center">${iconHTML("scale", 70, C.mut, 1.8)}</div><div style="width:300px;text-align:center"><div class="h1" style="font-size:30px;color:${C.blue}">Python + CSV</div></div><div id="grid" style="position:relative;width:520px;height:120px"></div><div style="text-align:center"><div class="h1 v40" style="font-size:70px;color:${C.green}">0/40</div><div class="b" style="font-size:24px">valores idénticos</div></div></div>`, { borderColor: C.green });
  A(val, c(3), { k: "up" });
  const grid = val.querySelector("#grid");
  for (let i = 0; i < 40; i++) {
    const s = box((i % 20) * 26, Math.floor(i / 20) * 34 + 26, 20, 26, "", "", { background: C.line, borderRadius: "5px" }, grid);
    fx(t => { const on = t > c(3) + 1.2 + i * .07; s.style.background = on ? C.green : C.line; });
  }
  fx(t => { val.querySelector(".v40").textContent = Math.min(40, Math.max(0, Math.floor((t - c(3) - 1.2) / .07) + 1)) + "/40"; });
};

SCENES.tasas = K => {
  const c = K.c;
  A(box(0, 112, W, null, "h1", `Tasas, <span style="color:${C.red}">no</span> totales`, { textAlign: "center", fontSize: "60px" }), c(0), { k: "pop" });
  const fr = box(460, 210, 1000, 190, "card", `<div class="row" style="gap:36px;justify-content:center;height:100%"><div style="text-align:center"><div class="b" style="font-size:30px;padding-bottom:10px;border-bottom:4px solid ${C.txt}">sesiones con crash</div><div class="b" style="font-size:30px;padding-top:10px">todas las sesiones</div></div><div class="h1" style="font-size:50px">=</div><div class="h1" style="font-size:40px;color:${C.yellow}">tasa de crashes</div></div>`, { borderColor: C.yellow });
  A(fr, c(1), { k: "up" });
  // barras de reparto
  const bars = [["% de los crashes de la T4", 71, C.red, c(2)], ["% de las sesiones de la T4", 43, C.blue, c(3)]];
  bars.forEach((b, i) => {
    const y = 450 + i * 150;
    A(box(160, y, 600, null, "b", b[0], { fontSize: "30px" }), b[3], { k: "left" });
    const tr = box(160, y + 50, 1400, 64, "", "", { background: "#1b2d50", borderRadius: "14px", overflow: "hidden" });
    A(tr, b[3], { k: "fade" });
    const fill = box(0, 0, 0, 64, "", "", { background: b[2], borderRadius: "14px" }, tr);
    const lb = box(20, 12, null, null, "h1", "", { fontSize: "32px", color: "#0c1628" }, tr);
    const rest = box(1100, 12, 280, null, "b", "consolas", { fontSize: "28px", color: C.mut, textAlign: "right" }, tr);
    fx(t => { const p = prog(t, b[3] + .5, 1.2, easeInOut); fill.style.width = (14 * b[1] * p) + "px"; lb.textContent = "PC " + Math.round(b[1] * p) + " %"; rest.style.opacity = p; });
  });
  A(box(1580, 590, 240, null, "", `<div class="h1" style="font-size:28px;color:${C.yellow};line-height:1.2">más juego,<br>más crashes</div>`, {}), c(3) + 3, { k: "left" });
  const q = [["SUMA", "¿cuántos?", C.mut], ["TASA", "¿con qué frecuencia?", C.yellow]];
  q.forEach((x, i) => {
    const e = box(360 + i * 640, 760, 560, 110, "card", `<div class="row" style="gap:20px;justify-content:center;height:100%"><span class="h1" style="font-size:36px;color:${x[2]}">${x[0]}</span><span class="h1" style="font-size:34px">→ ${x[1]}</span></div>`, { borderColor: x[2], padding: "0 20px" });
    A(e, i ? K.w(4, "tasa") : c(4) + .2, { k: "up" });
  });
};

SCENES.comprador = K => {
  const c = K.c;
  A(box(0, 112, W, null, "h1", `Compra <span style="color:${C.red}">≠</span> comprador`, { textAlign: "center", fontSize: "60px" }), c(0), { k: "pop" });
  const L = card(150, 220, 760, 300, C.yellow, `<div class="row" style="gap:20px"><div style="width:80px;height:80px"></div><div class="b" style="font-size:30px">Compras (filas)</div></div><div class="h1 cnt" style="font-size:96px;color:${C.yellow};margin-top:20px">0</div>`, c(1));
  icon("cart", 30, 26, 80, C.yellow, c(1) + .2, .8, 1.8, L);
  counter(L.querySelector(".cnt"), c(1) + .3, 0, 52000, 0, "", "", 1.3);
  const R = card(1010, 220, 760, 300, C.blue, `<div class="row" style="gap:20px"><div style="width:80px;height:80px"></div><div class="b" style="font-size:30px">Compradores (personas distintas)</div></div><div class="h1 cnt" style="font-size:96px;color:${C.blue};margin-top:20px">0</div>`, K.w(1, "compradores") - 1.2);
  icon("user", 30, 26, 80, C.blue, K.w(1, "compradores") - 1.0, .8, 1.8, R);
  counter(R.querySelector(".cnt"), K.w(1, "compradores") - 1.0, 0, 3853, 0, "", "", 1.2);
  const one = box(1080, 455, 620, 60, "", `${iconHTML("user", 34, "#0c1628", 2.4)} Un solo jugador: <b>229 compras</b>`, { background: C.orange, color: "#0c1628", borderRadius: "14px", fontSize: "28px", fontWeight: 700, padding: "10px 20px", boxSizing: "border-box" });
  A(one, K.w(1, "Uno"), { k: "pop" });
  const k1 = box(150, 560, 760, 90, "", `<span class="mono" style="color:${C.yellow}">Compras</span> <span class="mono">= <span style="color:${C.blue}">COUNTROWS</span>(FactCompras)</span>`, { background: "#101c33", border: `2px solid ${C.yellow}66`, borderRadius: "14px", fontSize: "28px", padding: "26px 26px", boxSizing: "border-box" });
  const k2 = box(1010, 560, 760, 90, "", `<span class="mono" style="color:${C.blue}">Compradores</span> <span class="mono">= <span style="color:${C.blue}">DISTINCTCOUNT</span>(…[jugador_id])</span>`, { background: "#101c33", border: `2px solid ${C.blue}66`, borderRadius: "14px", fontSize: "28px", padding: "26px 26px", boxSizing: "border-box" });
  A(k1, c(2) + .3, { k: "up" }); A(k2, K.w(2, "compradores"), { k: "up" });
  const net = box(260, 700, 1400, 160, "card", `<div class="row" style="justify-content:center;gap:30px;height:100%;font-size:30px" class="b"><div style="text-align:center"><div class="mut b" style="font-size:22px">COBRADO</div><div class="h1 n1" style="font-size:42px">601.678 €</div></div><div class="h1" style="font-size:44px">−</div><div style="text-align:center"><div class="mut b" style="font-size:22px">REEMBOLSADO</div><div class="h1" style="font-size:42px;color:${C.red}">17.066 €</div></div><div class="h1" style="font-size:44px">=</div><div style="text-align:center"><div class="b" style="font-size:22px;color:${C.green}">INGRESOS NETOS</div><div class="h1" style="font-size:48px;color:${C.green}">584.611 €</div></div></div>`, { borderColor: C.green });
  A(net, c(3) + .2, { k: "up" });
  A(box(260, 664, 1400, null, "", "Todo el periodo (T3 + T4)", { textAlign: "right", fontSize: "22px", color: C.mut }), c(3) + .6, { k: "fade" });
};

// ── PARTE 5 · LOS 8 KPI ──────────────────────────────────────────────
SCENES.kpis = K => {
  const c = K.c;
  A(box(110, 108, 1700, null, "h1", "Los 8 KPI", { fontSize: "44px" }), c(0) - .3, { k: "up" });
  A(box(500, 120, 1310, null, "", `Meta: <b>Objetivos.csv</b> · si no hay meta, la referencia es <b>la T3</b>`, { fontSize: "27px", color: "#c8d4ea", textAlign: "right" }), c(0) + 3, { k: "fade" });
  const cw = [90, 560, 250, 300, 250, 250];
  const hdr = ["", "KPI", "T3", "T4", "Meta", "Estado"];
  A(box(110, 180, 1700, 46, "", `<div class="row" style="padding:0 24px">${hdr.map((h, i) => `<div style="width:${cw[i]}px">${h}</div>`).join("")}</div>`, { fontFamily: "Montserrat", fontWeight: 700, fontSize: "22px", color: C.mut, letterSpacing: "2px" }), c(0) + .6, { k: "fade" });
  const R = [
    [1, "Jugadores activos / mes", 11192, 24027, 0, "", "≥ 14.841", true],
    [1, "Ingresos netos / mes", 31548, 98830, 0, " €", "≥ 47.000 €", true],
    [2, "Conversión a pago", 14.1, 11.6, 1, " %", "≥ 13,1 %", false],
    [2, "Nuevos activos al 4.º mes", 34.4, 65.6, 1, " %", "≥ T3", true],
    [3, "Tasa de crashes", 1.52, 2.36, 2, " %", "≤ 3 %", true],
    [3, "Latencia fuera de objetivo", 14.6, 25.6, 1, " %", "≤ T3", false],
    [4, "Tickets / 1.000 sesiones", 79.2, 74.2, 1, "", "≤ 60", false],
    [4, "Tasa de reembolso", 2.03, 2.54, 2, " %", "≤ 4 %", true],
  ];
  const tStart = [c(1), K.w(1, "Ingresos") - .3, c(2), K.w(2, "Nuevos") - .3, c(3), K.w(3, "Sesiones") - .3, c(4), K.w(4, "Reembolsos") - .3];
  const tSt = [K.w(1, "Cumple", 0), K.w(1, "Cumple", 1), K.w(2, "No"), K.w(2, "Cumple"), K.w(3, "Cumple"), K.w(3, "No"), K.w(4, "No"), K.w(4, "Cumple")];
  const rowsE = [];
  R.forEach((r, i) => {
    const y = 232 + i * 80, col = COND[r[0] - 1][3], t = tStart[i];
    const e = box(110, y, 1700, 72, "", `<div class="row" style="height:100%;padding:0 24px">
      <div style="width:${cw[0]}px"><span class="h1" style="display:inline-flex;width:46px;height:46px;border-radius:12px;background:${col};color:#0c1628;align-items:center;justify-content:center;font-size:24px">${r[0]}</span></div>
      <div class="b" style="width:${cw[1]}px;font-size:30px">${r[1]}</div>
      <div class="v3" style="width:${cw[2]}px;font-size:30px;color:#c8d4ea"></div>
      <div class="h1 v4" style="width:${cw[3]}px;font-size:32px"></div>
      <div style="width:${cw[4]}px;font-size:28px;color:${C.yellow}" class="b">${r[6]}</div>
      <div style="width:${cw[5]}px"><span class="st badge" style="font-size:24px;background:${r[7] ? C.green : C.red};color:#0c1628">${r[7] ? "✓ Cumple" : "✗ No cumple"}</span></div></div>`, { background: i % 2 ? "#15233f" : "#192a4a", borderRadius: "14px", borderLeft: `6px solid ${col}` });
    A(e, t, { k: "left" });
    counter(e.querySelector(".v3"), t + .2, 0, r[2], r[4], r[5], "", .8);
    counter(e.querySelector(".v4"), t + 1.0, r[2], r[3], r[4], r[5], "", Math.max(.8, Math.min(2.2, tSt[i] - t - 1.2)));
    A(e.querySelector(".st"), tSt[i], { k: "pop" });
    rowsE.push(e);
  });
  // marcador 5/8
  const sc = box(560, 300, 800, 420, "card", `<div class="h1" style="font-size:30px;color:${C.mut};text-align:center;letter-spacing:3px">KPI EN OBJETIVO</div><div class="h1" style="font-size:200px;text-align:center;line-height:1.1"><span style="color:${C.green}">5</span><span style="color:${C.mut}">/</span>8</div><div class="h1" style="font-size:44px;text-align:center;color:${C.yellow}">ÉXITO PARCIAL</div>`, { borderColor: C.yellow, boxShadow: "0 30px 90px #000d", background: "#13213c" });
  A(sc, c(5), { k: "pop", out: c(6) + .8 });
  const dim = box(0, 0, W, H, "", "", { background: "#0b152799" });
  A(dim, c(5) - .1, { k: "fade", out: c(6) + .8 });
  ROOT.appendChild(sc);
  // descartado
  fx(t => { const p = prog(t, c(6) + 1.0, .5) * (1 - prog(t, K.D - 1.2, .4)); rowsE.forEach((e, i) => { if (i !== 5) e.style.filter = `brightness(${1 - .55 * p})`; else e.style.boxShadow = `0 0 0 ${4 * p}px ${C.yellow}`; }); });
  const ds = box(1020, 100, 790, 120, "", `<div class="row" style="gap:16px">${iconHTML("x", 44, C.red, 3)}<div><div class="h1" style="font-size:26px;color:${C.red}">Descartada: latencia media global (85 ms)</div><div class="b" style="font-size:24px">Cada región tiene su objetivo: Europa 65 ms · LATAM 95 ms</div></div></div>`, { background: "#2a1830", border: `2px solid ${C.red}`, borderRadius: "16px", padding: "16px 22px", boxSizing: "border-box" });
  A(ds, c(6) + 1.0, { k: "down" });
};

// ── PARTE 6 · DASHBOARD EJECUTIVO ────────────────────────────────────
SCENES.dash_ejec = K => {
  const c = K.c, S = 2; // la imagen está a 2× del original
  const R = (x, y, w, h) => [x * S, y * S, w * S, h * S];
  const sh = shot("assets/dash_ejec.png", 3034, 1704, 140, 112, 1640, 780, [
    { t: 0, r: R(0, 0, 1517, 852) },
    { t: c(1), r: R(560, 0, 957, 240), d: 1.4 },
    { t: c(2), r: R(0, 80, 1517, 160), d: 1.4 },
    { t: c(3), r: R(0, 225, 1517, 600), d: 1.4 },
    { t: c(4), r: R(0, 520, 1517, 332), d: 1.4 },
    { t: c(5), r: R(0, 0, 1517, 852), d: 1.4 },
  ]);
  A(sh.vp, c(0), { k: "zoom", d: .9 });
  hlRect(sh, ...R(893, 10, 395, 78), C.yellow, c(1) + .8, c(2) - .3);
  hlRect(sh, ...R(1302, 10, 197, 78), C.yellow, c(1) + 2.2, c(2) - .3);
  [[19, 101], [393, 101], [766, 101], [1139, 101]].forEach((p, i) => hlRect(sh, ...R(p[0], p[1], 360, 118), [C.green, C.yellow, C.yellow, C.red][i], K.w(2, ["Marketing", "Finanzas", "Soporte", "Tecnología"][i]) - .2, c(3) - .3));
  hlRect(sh, ...R(20, 233, 695, 292), C.teal, c(3) + .6, c(4) - .3);
  hlRect(sh, ...R(728, 233, 780, 293), C.blue, K.w(3, "tendencias") - .2, c(4) - .3);
  hlRect(sh, ...R(18, 539, 737, 271), C.blue, K.w(3, "tendencias"), c(4) - .3);
  hlRect(sh, ...R(766, 539, 368, 271), C.red, K.w(4, "reembolsos") - .2, c(5) - .3);
  hlRect(sh, ...R(1139, 539, 360, 271), C.teal, K.w(4, "retención") - .2, c(5) - .3);
  hlRect(sh, ...R(18, 822, 1480, 22), C.yellow, K.w(4, "eventos") - .2, c(5) - .3);
  const nb = box(1380, 120, 380, null, "", `<div class="row" style="gap:12px;background:#0c1628ee;border:2px solid ${C.green};border-radius:16px;padding:14px 18px">${iconHTML("filter", 40, C.mut, 2)}<div><div class="h1" style="font-size:26px;color:${C.green}">Sin segmentadores</div><div class="b" style="font-size:22px">se lee en &lt; 1 minuto</div></div></div>`, {});
  A(nb, c(5) + .6, { k: "pop" });
  A(box(150, 838, null, null, "badge", "Captura real del dashboard", { background: "#0c1628dd", color: C.txt, fontSize: "22px" }), c(0) + .8, { k: "fade", out: c(1) });
};

// ── PARTE 7 · LIVE OPS ───────────────────────────────────────────────
SCENES.dash_ops = K => {
  const c = K.c, S = 2;
  const R = (x, y, w, h) => [x * S, y * S, w * S, h * S];
  const sh = shot("assets/dash_ops.png", 3034, 1704, 140, 112, 1640, 780, [
    { t: 0, r: R(0, 0, 1517, 852) },
    { t: c(1), r: R(0, 85, 1517, 170), d: 1.4 },
    { t: c(2), r: R(0, 250, 810, 290), d: 1.4 },
    { t: c(3), r: R(0, 250, 1517, 600), d: 1.4 },
    { t: c(4), r: R(760, 250, 760, 300), d: 1.4 },
    { t: c(5), r: R(560, 540, 957, 312), d: 1.4 },
  ]);
  A(sh.vp, c(0), { k: "zoom", d: .9 });
  hlRect(sh, ...R(345, 92, 1155, 68), C.teal, c(1) + .3, c(2) - .3);
  hlRect(sh, ...R(18, 168, 1480, 80), C.yellow, K.w(1, "siete") - .2, c(2) - .3);
  hlRect(sh, ...R(18, 258, 778, 278), C.red, c(2) + .4, c(3) - .3);
  hlRect(sh, ...R(808, 258, 692, 278), C.red, K.w(3, "versión") - .2, c(4) - .4);
  hlRect(sh, ...R(18, 548, 555, 290), C.teal, K.w(3, "región") - .2, c(4) - .4);
  hlRect(sh, ...R(866, 426, 138, 24), C.yellow, c(4) + 1.2, c(5) - .3, 4);
  // «clic»: anillo que pulsa sobre la celda PC × 4.1
  const ring = sv(sh.hl, "circle", { cx: 935 * S, cy: 438 * S, r: 10, fill: "none", stroke: C.yellow, "stroke-width": 6 });
  fx(t => { const p = (t - c(4) - 1.8); const on = p > 0 && t < c(5) - .3; const q = on ? (p % 1.2) / 1.2 : 0; ring.setAttribute("r", 20 + 70 * q); ring.style.opacity = on ? 1 - q : 0; });
  const hand = box(0, 0, 70, 70, "", iconHTML("hand", 70, C.yellow, 2));
  fx(t => { const vis = t > c(4) + 1.6 && t < c(5) - .3; hand.style.opacity = vis ? 1 : 0; const s = sh.inner._s || 1; const m = sh.inner.style.transform.match(/translate\(([-\d.]+)px, ([-\d.]+)px\)/); if (m) { hand.style.left = (140 + +m[1] + 935 * S * s - 30) + "px"; hand.style.top = (112 + +m[2] + 438 * S * s + 6) + "px"; } });
  hlRect(sh, ...R(585, 548, 296, 290), C.blue, K.w(5, "modos") - .2, null);
  hlRect(sh, ...R(892, 548, 297, 290), C.blue, K.w(5, "tickets") - .2, null);
  hlRect(sh, ...R(1200, 548, 300, 290), C.blue, K.w(5, "eventos") - .2, null);
  A(box(150, 838, null, null, "badge", "Captura real del dashboard", { background: "#0c1628dd", color: C.txt, fontSize: "22px" }), c(0) + .8, { k: "fade", out: c(1) });
  const tag = [["¿Cuándo?", c(2)], ["¿Dónde?", c(3)], ["Un clic filtra todo", c(4)], ["¿En qué contexto?", c(5)]];
  tag.forEach((g, i) => A(box(1460, 124, 300, null, "badge", g[0], { background: C.pink, color: "#0c1628", fontSize: "28px", textAlign: "center", boxSizing: "border-box", boxShadow: "0 8px 24px #000a" }), g[1] + .2, { k: "pop", out: i < 3 ? tag[i + 1][1] - .2 : null }));
};

// ── PARTE 8 · PREGUNTAS DE DIRECCIÓN ─────────────────────────────────
function qCard(n, text, t0, out, col = C.red) {
  const e = box(110, 110, 1700, 96, "", `<div class="row" style="gap:20px;height:100%"><span class="h1" style="display:inline-flex;width:62px;height:62px;border-radius:50%;background:${col};color:#0c1628;align-items:center;justify-content:center;font-size:32px">${n}</span><div><div class="h1" style="font-size:20px;color:${col};letter-spacing:1px">PREGUNTA ${n} DE 5</div><div class="h1" style="font-size:33px">${text}</div></div></div>`, { background: "#1a2a4a", borderRadius: "18px", padding: "0 24px", boxSizing: "border-box" });
  A(e, t0, { k: "down", out });
  return e;
}
function tile(x, y, w, h, big, label, col, t0, o = {}) {
  const e = box(x, y, w, h, "card", `<div class="h1 big" style="font-size:${o.fs || 64}px;color:${col};line-height:1.1">${big}</div><div class="b" style="font-size:${o.ls || 26}px;margin-top:8px;color:#d6e0f2">${label}</div>`, { borderColor: col + "aa" });
  A(e, t0, { k: o.k || "up", out: o.out });
  return e;
}
SCENES.pd1 = K => {
  const c = K.c, o1 = c(3) - .3;
  qCard(1, "Más actividad y más ingresos, ¿basta para hablar de éxito?", c(0), o1);
  badge(110, 240, "NO · solo demuestra la condición 1", C.red, c(1) + .2, { size: 30, out: o1 });
  const tj = K.w(1, "jugadores") - 1.0, ti = K.w(1, "ingresos") - .3;
  const t1 = tile(110, 330, 540, 210, "+115 %", "jugadores activos al mes", C.teal, tj, { out: o1 });
  counter(t1.querySelector(".big"), tj + .2, 0, 115, 0, " %", "+", 1.0);
  const t2 = tile(690, 330, 540, 210, "×3,1", "ingresos netos al mes", C.yellow, ti, { out: o1 });
  counter(t2.querySelector(".big"), ti + .2, 1, 3.1, 1, "", "×", 1.0);
  A(box(1270, 330, 540, 210, "card", `<div class="row" style="gap:16px">${iconHTML("check", 60, C.green, 3)}<div class="h1" style="font-size:34px;color:${C.green}">El crecimiento es real</div></div><div class="b" style="font-size:25px;margin-top:16px;color:#d6e0f2">Comparado por mes y con ingresos netos de reembolsos</div>`, { borderColor: C.green }), ti + 1.4, { k: "up", out: o1 });
  tile(110, 580, 820, 210, "3,17 %", "crashes en abril (máximo: 3 %)", C.red, c(2) + .3, { out: o1 });
  tile(990, 580, 820, 210, "4 de 4", "meses con tickets por encima de la meta", C.red, K.w(2, "tickets") - .2, { out: o1 });
  // Pregunta 2
  qCard(2, "Una plataforma acumula más incidencias, ¿funciona peor?", c(3), null);
  badge(110, 240, "NO NECESARIAMENTE · más jugadores = más incidencias", C.yellow, K.w(3, "necesariamente") - .3, { size: 30 });
  const ch = chart({ x: 110, y: 340, w: 1000, h: 520, labels: ["PC (T4)", "PlayStation (T4)", "PC antes de 4.1"], ymin: 0, ymax: 4.5, ticks: [0, 1, 2, 3, 4], fmtY: v => v + " %",
    series: [{ type: "bar", vals: [3.86, 1.15, 1.73], colors: [C.red, C.blue, C.mut], labels: ["3,86 %", "1,15 %", "1,7 %"], bw: .5 }], t0: c(4) + 1.2, dur: 4.5 });
  A(box(130, 330, 600, null, "b", "Tasa de crashes", { fontSize: "26px", color: C.mut }), c(4), { k: "fade" });
  A(box(1180, 380, 630, 260, "card", `<div class="h1" style="font-size:34px;color:${C.yellow}">No es la plataforma:</div><div class="h1" style="font-size:34px">es una versión en esa plataforma</div><div class="b" style="font-size:25px;margin-top:16px;color:#d6e0f2">Antes de la 4.1, el PC estaba en el 1,7-2,0 %</div>`, { borderColor: C.yellow }), K.w(4, "plataforma") - .4, { k: "left" });
  A(box(1180, 670, 630, 170, "card", `<div class="b" style="font-size:25px;color:#d6e0f2">Tickets por 1.000 sesiones</div><div class="h1" style="font-size:40px;margin-top:6px">PC 77,7 <span style="color:${C.mut}">vs</span> Xbox 66,1</div>`, { borderColor: C.blue }), K.w(4, "plataforma") + 2.4, { k: "left" });
};

SCENES.pd3 = K => {
  const c = K.c;
  qCard(3, "Una región concentra problemas de conexión, ¿qué hay que saber antes de actuar?", c(0), null);
  const steps = [
    ["Normalizar", "LATAM: 24 % de las sesiones, 34 % de los tickets de conectividad", c(1) + .2],
    ["Su propio objetivo", "95 ms, no la meta global de 85 ms", K.w(1, "usar") - .2],
    ["Cuándo", "93 % de sesiones fuera de objetivo (1 mar - 4 may), peor de noche", c(2) + .2],
    ["Plataforma", "Las tres a 102 ms → es el servidor, no el aparato", c(3) + .2],
    ["Grupo de control", "El resto de regiones, estable en 59 ms", K.w(3, "resto") - .2],
    ["Carga", "Sesiones diarias de LATAM ×2,8", K.w(3, "sesiones") - .2],
  ];
  steps.forEach((s, i) => {
    const e = box(110, 236 + i * 108, 900, 96, "", `<div class="row" style="gap:16px;height:100%"><span class="h1" style="display:inline-flex;min-width:46px;height:46px;border-radius:12px;background:${C.red};color:#0c1628;align-items:center;justify-content:center;font-size:24px">${i + 1}</span><div><div class="h1" style="font-size:25px;color:${C.red}">${s[0]}</div><div class="b" style="font-size:24px">${s[1]}</div></div></div>`, { background: "#15233f", borderRadius: "14px", padding: "0 18px", boxSizing: "border-box" });
    A(e, s[2], { k: "left" });
  });
  const lat = [81.6, 81.7, 82.2, 81.6, 82.1, 81.8, 117.2, 117.0, 91.1, 86.8];
  A(box(1060, 240, 760, null, "h1", "Latencia media en LATAM (ms)", { fontSize: "26px", color: C.mut }), c(1) + 5, { k: "fade" });
  chart({ x: 1040, y: 280, w: 780, h: 520, labels: M10, ymin: 60, ymax: 130, ticks: [60, 80, 100, 120], hl: [6, 7], meta: { v: 95, label: "objetivo LATAM 95 ms", color: C.yellow, t0: c(1) + 7.5 },
    series: [{ vals: lat, color: C.red, labels: ["82", "", "", "", "", "", "117", "", "", "87"], t0: c(1) + 5.6, dur: 3.5 }],
    marks: [{ i: 8.13, label: "5 may", color: C.green, t0: c(4) + .5 }], bands: [{ i0: 6, i1: 8.13, color: C.red, label: "", t0: c(2) + .5 }] });
  A(box(1060, 812, 760, 80, "", `${iconHTML("server", 40, C.green, 2)}&nbsp; Ampliación del 5 de mayo: <b style="color:${C.green}">117 → 87 ms</b>`, { background: "#163a35", border: `2px solid ${C.green}`, borderRadius: "14px", fontSize: "26px", fontWeight: 700, padding: "16px 20px", boxSizing: "border-box" }), c(4) + 1.2, { k: "up" });
};

SCENES.pd4 = K => {
  const c = K.c;
  qCard(4, "Un contenido genera muchos ingresos pero muchos reembolsos, ¿funciona?", c(0), null);
  const t1 = tile(110, 240, 560, 200, "0 €", "Legendary Founder Pack · 2.º en ingresos netos de la T4 (14 %)", C.yellow, c(1), { fs: 64, ls: 23 });
  counter(t1.querySelector(".big"), c(1) + .3, 0, 57159, 0, " €", "", 1.4);
  // donut 48 %
  const dn = box(110, 470, 560, 220, "card", `<div class="row" style="gap:26px;height:100%"><svg width="160" height="160" viewBox="0 0 42 42"><circle cx="21" cy="21" r="15.9" fill="none" stroke="#2a3f66" stroke-width="7"/><circle class="arc" cx="21" cy="21" r="15.9" fill="none" stroke="${C.red}" stroke-width="7" stroke-dasharray="0 100" transform="rotate(-90 21 21)"/></svg><div><div class="h1 pc" style="font-size:64px;color:${C.red}">0 %</div><div class="b" style="font-size:23px">de todo el dinero reembolsado<br>(6.315 de 13.091 €)</div></div></div>`, { borderColor: C.red + "aa" });
  const t48 = K.w(2, "48") - .6;
  A(dn, t48, { k: "up" });
  fx(t => { const p = prog(t, t48 + .3, 1.4, easeInOut); dn.querySelector(".arc").setAttribute("stroke-dasharray", `${48 * p} ${100 - 48 * p}`); dn.querySelector(".pc").textContent = Math.round(48 * p) + " %"; });
  const tl = box(110, 720, 560, 150, "card", `<div class="b" style="font-size:23px;color:#d6e0f2">Reembolsos del pack</div><div class="h1" style="font-size:31px;margin-top:6px;white-space:nowrap"><span style="color:${C.red}">20 %</span> 1.ª semana → <span style="color:${C.green}">2,5 %</span> abril</div>`, { borderColor: C.orange + "aa" });
  A(tl, c(3) + .3, { k: "up" });
  A(box(740, 240, 1070, null, "h1", "Tasa de reembolso por contenido (T4)", { fontSize: "26px", color: C.mut }), c(2), { k: "fade" });
  const items = [["Legendary Founder Pack", 10.02], ["Pack Ranked Elite", 3.35], ["Summer Bundle", 3.23], ["Skin Night Circuit", 2.89], ["Pack Co-op Heroes", 2.40], ["Starter Pack T4", 2.09]];
  items.forEach((it, i) => {
    const y = 290 + i * 62, col = i === 0 ? C.red : "#5d6f96";
    A(box(740, y + 8, 330, null, "b", it[0], { fontSize: "24px", textAlign: "right" }), c(2) + .2 + i * .15, { k: "fade" });
    const b = box(1090, y, 0, 46, "", "", { background: col, borderRadius: "8px" });
    const lb = box(1100, y + 8, 120, null, "h1", "", { fontSize: "24px" });
    fx(t => { const p = prog(t, c(2) + .3 + i * .15, 1.0); b.style.width = (60 * it[1] * p) + "px"; lb.style.left = (1100 + 60 * it[1] * p) + "px"; lb.textContent = p > 0 ? fmt(it[1] * p, 1) + " %" : ""; });
  });
  const mx = 1090 + 60 * 4;
  const ml = box(mx - 2, 280, 4, 390, "", "", { background: C.yellow });
  A(ml, c(2) + 1.6, { k: "fade" });
  A(box(mx + 10, 668, 200, null, "h1", "meta 4 %", { fontSize: "22px", color: C.yellow }), c(2) + 1.6, { k: "fade" });
  A(box(740, 700, 1070, 170, "card", `<div class="h1" style="font-size:32px;color:${C.green}">Funciona en dinero…</div><div class="h1" style="font-size:32px;color:${C.orange}">…pero falló en expectativas al salir</div><div class="b" style="font-size:25px;margin-top:8px">→ Cambiar cómo se presenta, no retirarlo</div>`, { borderColor: C.yellow }), K.w(3, "Funciona") - .2, { k: "left" });
};

SCENES.pd5 = K => {
  const c = K.c;
  qCard(5, "El juego empeora tras una actualización, ¿es la causa?", c(0), null);
  const vs = ["3.8", "3.9", "4.0", "4.1", "4.1.2", "4.2"];
  A(box(130, 230, 900, null, "h1", "Tasa de crashes por versión", { fontSize: "26px", color: C.mut }), c(1), { k: "fade" });
  chart({ x: 110, y: 260, w: 1000, h: 600, labels: vs, ymin: 0, ymax: 9, ticks: [0, 2, 4, 6, 8], fmtY: v => v + " %", hl: [3],
    series: [
      { vals: [2.01, 1.86, 1.73, 7.90, 4.49, 2.48], color: C.red, labels: ["", "", "1,73", "7,90", "4,49", "2,48"], t0: c(1) + .8, dur: 7.5 },
      { vals: [1.19, 1.04, 1.23, 1.18, 1.02, 1.16], color: C.blue, t0: c(2) + .3, dur: 2.0, r: 6, sw: 4 },
      { vals: [1.51, 1.16, 1.49, 1.26, 1.35, 1.32], color: C.green, t0: c(2) + .6, dur: 2.0, r: 6, sw: 4 },
    ] });
  A(box(140, 280, 700, null, "", `<span style="color:${C.red}">● PC</span> &nbsp; <span style="color:${C.blue}">● PlayStation</span> &nbsp; <span style="color:${C.green}">● Xbox</span>`, { fontSize: "24px", fontWeight: 700 }), c(1) + .5, { k: "fade" });
  A(box(560, 330, 520, null, "badge", "consolas: grupo de control (1-1,5 %)", { background: C.blue, color: "#0c1628", fontSize: "24px" }), K.w(2, "control") - .3, { k: "pop" });
  const v = box(1170, 250, 640, 300, "card", `<div class="h1" style="font-size:34px;color:${C.yellow}">Asociación fuerte</div><div class="h1" style="font-size:34px;margin-top:4px">≠ causalidad demostrada</div><div class="row" style="gap:12px;margin-top:22px"><span class="badge" style="background:${C.red};color:#0c1628;font-size:30px">Correlación ≠ causa</span></div>`, { borderColor: C.yellow });
  A(v, c(3) + .2, { k: "left" });
  const ab = box(1170, 580, 640, 290, "card", `<div class="b" style="font-size:24px;color:#d6e0f2">Para demostrarlo: test A/B</div><div class="row" style="gap:20px;margin-top:16px;justify-content:space-around"><div style="text-align:center"><div class="g1"></div><div class="h1" style="font-size:30px;color:${C.blue}">v4.0</div></div><div class="h1" style="font-size:34px;color:${C.mut}">vs</div><div style="text-align:center"><div class="g2"></div><div class="h1" style="font-size:30px;color:${C.red}">v4.1</div></div></div><div class="b" style="font-size:23px;text-align:center;margin-top:8px">a la vez, mismos jugadores de PC</div>`, { borderColor: C.purple });
  A(ab, c(4) + .3, { k: "up" });
  ab.querySelector(".g1").innerHTML = iconHTML("users", 80, C.blue, 1.8);
  ab.querySelector(".g2").innerHTML = iconHTML("users", 80, C.red, 1.8);
};

// ── PARTE 9 · INSIGHTS ───────────────────────────────────────────────
SCENES.insights = K => {
  const c = K.c;
  const pz = [["Contexto", C.blue], ["Comparación", C.purple], ["Patrón", C.teal], ["Decisión", C.yellow]];
  pz.forEach((p, i) => {
    A(box(300 + i * 340, 120, 280, 64, "badge", p[0], { background: p[1], color: "#0c1628", fontSize: "30px", textAlign: "center", boxSizing: "border-box", padding: "13px 0" }), K.w(0, ["contexto", "comparación", "patrón", "decisión"][i]) - .1, { k: "pop" });
    if (i < 3) A(box(588 + i * 340, 132, 40, 40, "", iconHTML("arrowR", 40, C.mut, 2.4)), K.w(0, ["contexto", "comparación", "patrón", "decisión"][i]) + .3, { k: "fade" });
  });
  const I = [
    ["7,9 %", "crashes PC con la 4.1", "Fue una versión en PC, no el crecimiento", "QA que pueda frenar un despliegue", C.red, "zap"],
    ["117 ms", "latencia LATAM mar-abr", "LATAM: cuello de botella de capacidad", "Ampliar antes de cada campaña", C.orange, "server"],
    ["+79 %", "compradores (jugadores +115 %)", "Dos palancas, pero una se debilita", "Convertir a los nuevos", C.yellow, "euro"],
    ["48 %", "de lo reembolsado: 1 pack", "Un KPI verde escondía un contenido rojo", "Vigilar cada pack al lanzarlo", C.pink, "refund"],
    ["65,6 %", "nuevos activos al 4.º mes", "Retiene mejor, en todos los canales", "Presupuesto según coste de captar", C.green, "users"],
  ];
  I.forEach((x, i) => {
    const t = c(1 + i);
    const e = box(90 + i * 352, 220, 330, 660, "card", `<div style="height:62px"></div><div class="h1" style="font-size:22px;color:${x[4]}">INSIGHT ${i + 1}</div><div class="h1" style="font-size:58px;color:${x[4]};line-height:1.15;margin-top:6px">${x[0]}</div><div class="b" style="font-size:21px;color:${C.mut};min-height:52px">${x[1]}</div><div class="h1" style="font-size:27px;line-height:1.2;margin-top:14px;min-height:130px">${x[2]}</div><div style="border-top:2px solid ${C.line};margin:6px 0 12px"></div><div class="h1" style="font-size:19px;color:${C.yellow};letter-spacing:1px">DECISIÓN</div><div class="b" style="font-size:25px;line-height:1.25;margin-top:6px">${x[3]}</div>`, { borderColor: x[4] + "aa", padding: "22px 22px" });
    A(e, t, { k: "up" });
    icon(x[5], 22, 20, 56, x[4], t + .2, .8, 1.8, e);
    fx(tt => { const act = tt >= t && (i === 4 || tt < c(2 + i)); e.style.boxShadow = act ? `0 0 0 4px ${x[4]}, 0 20px 50px #0008` : "0 18px 40px #0006"; });
  });
};

// ── PARTE 10 · RECOMENDACIONES ───────────────────────────────────────
SCENES.recos = K => {
  const c = K.c;
  const hd = [["search", "EVIDENCIA", C.blue], ["target", "RECOMENDACIÓN", C.yellow], ["gauge", "KPI DE SEGUIMIENTO", C.green]];
  const X = [360, 940, 1460], Wd = [520, 460, 360];
  hd.forEach((h, i) => A(box(X[i], 112, Wd[i], 50, "", `${iconHTML(h[0], 32, h[2], 2.2)}&nbsp; ${h[1]}`, { fontFamily: "Montserrat", fontWeight: 700, fontSize: "24px", color: h[2], letterSpacing: "1px" }), c(0) + 1.5 + i * 1.2, { k: "down" }));
  const RR = [
    ["R1", "Tecnología", "monitor", C.red, "La 4.1 multiplicó por 4,6 los crashes en PC (7,90 %) durante 25 días", "Lanzar cada versión de PC al 5 % de los jugadores 48 h; parar si los crashes > 3 %", "Crashes por versión × plataforma en 7 días (alerta > 3 %)"],
    ["R2", "Infraestructura y Marketing", "server", C.orange, "LATAM 82 → 117 ms con ×2,8 sesiones; se recuperó dos meses después", "Plan de capacidad por región antes de cada campaña (Free Weekend, T5)", "% sesiones fuera de objetivo (alerta > 20 % tres días)"],
    ["R3", "Monetización", "euro", C.yellow, "Conversión 11,6 % < 13,1 % los 4 meses; Founder Pack = 48 % de lo reembolsado", "Ofertas de primera compra y vista previa en los packs premium", "Conversión (meta 13,1 %) y reembolso por contenido en 14 días"],
  ];
  const g = svgLayer();
  RR.forEach((r, i) => {
    const y = 172 + i * 240, t = c(1 + i);
    const lab = box(100, y, 240, 220, "", `<div class="h1" style="font-size:54px;color:${r[3]}">${r[0]}</div><div style="height:66px;margin:4px 0"></div><div class="h1" style="font-size:24px;line-height:1.2">${r[1]}</div>`, {});
    A(lab, t, { k: "right" });
    icon(r[2], 0, 80, 60, r[3], t + .2, .8, 1.8, lab);
    const tt = [t + .4, K.w(1 + i, ["Lanzar", "Plan", "Ofertas"][i]) - .2, K.w(1 + i, ["parar", "empezando", "vista"][i]) + .6];
    [r[4], r[5], r[6]].forEach((txt, j) => {
      const e = box(X[j], y, Wd[j], 220, "card", `<div class="b" style="font-size:${j === 2 ? 25 : 27}px;line-height:1.3">${txt}</div>`, { borderColor: hd[j][2] + "aa", padding: "22px 24px", display: "flex", alignItems: "center" });
      A(e, tt[j], { k: "left" });
      if (j < 2) arrow(g, X[j] + Wd[j] + 6, y + 110, X[j + 1] - 8, y + 110, C.mut, tt[j + 1] - .5, .4, 0, 4);
    });
  });
};

// ── PARTE 11 · CONCLUSIÓN ────────────────────────────────────────────
SCENES.conclusion = K => {
  const c = K.c;
  const P = [
    ["Negocio", "Jugadores +115 %, ingresos ×3,1", C.green, "euro", "✓", K.w(0, "Negocio") - .2],
    ["Producto", "Los nuevos se quedan el doble (66 % vs 34 %)", C.green, "pad", "✓", K.w(0, "producto") - .2],
    ["Monetización", "Conversión 11,6 % (meta 13,1); 1 pack = 48 % reemb.", C.yellow, "cart", "◐", c(1)],
    ["Tecnología", "PC y LATAM: localizadas; corregidas a medias / del todo", C.yellow, "zap", "◐", K.w(1, "Tecnología") - .2],
    ["Operaciones", "Tickets sobre la meta 4/4 meses (109 → 61)", C.red, "msg", "✗", c(2)],
    ["Experiencia", "Mar-abr malos en PC y LATAM; junio normal", C.yellow, "smile", "◐", K.w(2, "experiencia") - .2],
  ];
  P.forEach((p, i) => {
    const x = 110 + (i % 3) * 580, y = 112 + Math.floor(i / 3) * 196;
    const e = box(x, y, 550, 180, "card", `<div class="row" style="gap:16px"><div style="width:56px;height:56px"></div><div class="h1" style="font-size:31px">${p[0]}</div><div style="flex:1"></div><span class="h1" style="font-size:40px;color:${p[2]}">${p[4]}</span></div><div class="b" style="font-size:24px;margin-top:12px;color:#d6e0f2;line-height:1.25">${p[1]}</div>`, { borderColor: p[2] + "aa", padding: "20px 24px" });
    A(e, p[5], { k: "pop" });
    icon(p[3], 24, 20, 56, p[2], p[5] + .2, .7, 1.8, e);
  });
  const v = box(110, 525, 1700, 150, "", `<div class="row" style="gap:36px;height:100%;padding:0 34px"><div><div class="h1" style="font-size:22px;color:#0c1628;letter-spacing:3px">VEREDICTO</div><div class="h1" style="font-size:62px;color:#0c1628">ÉXITO PARCIAL</div></div><div class="b" style="font-size:28px;color:#0c1628;line-height:1.3">El crecimiento llegó antes que la capacidad técnica y de soporte</div></div>`, { background: C.yellow, borderRadius: "22px", boxSizing: "border-box", boxShadow: "0 20px 60px #0009" });
  A(v, c(3) + .1, { k: "pop" });
  A(box(110, 700, 800, null, "h1", "Será un éxito pleno si…", { fontSize: "30px", color: C.green }), c(4), { k: "fade" });
  const ck = ["Conversión vuelve al 13,1 %", "Tickets bajan de 60 / 1.000 ses.", "PC recupera sus crashes previos"];
  ck.forEach((k, i) => {
    const e = box(110 + i * 580, 750, 550, 100, "", `<div class="row" style="gap:14px;height:100%"><span class="bx" style="display:inline-flex;width:52px;height:52px;border:3px solid ${C.green};border-radius:10px;align-items:center;justify-content:center"></span><span class="b" style="font-size:27px">${k}</span></div>`, { background: "#15233f", border: `2px solid ${C.green}88`, borderRadius: "16px", padding: "0 20px", boxSizing: "border-box" });
    const tk = K.w(4, ["conversión", "tickets", "PC"][i]) - .3;
    A(e, tk, { k: "up" });
    const bx = e.querySelector(".bx");
    bx.innerHTML = iconHTML("check", 40, C.green, 3.4);
    const p = bx.querySelector("path"); p.setAttribute("pathLength", 1); p.style.strokeDasharray = 1;
    fx(t => p.style.strokeDashoffset = 1 - prog(t, tk + .6, .5));
  });
};

// ── PARTE 12 · DEFENSA ───────────────────────────────────────────────
SCENES.defensa1 = K => {
  const c = K.c;
  const ck = box(110, 112, 560, 110, "", `<div class="row" style="gap:18px">${iconHTML("clock", 70, C.purple, 1.8)}<div><div class="h1" style="font-size:44px">5-7 minutos</div><div class="b mut" style="font-size:24px">defensa oral del grupo</div></div></div>`, {});
  A(ck, c(0), { k: "right" });
  const S_ = [["flag", "La respuesta", "Éxito parcial · 5/8 KPI", C.yellow], ["layers", "Qué es éxito", "4 condiciones · 8 KPI", C.teal], ["dash", "Ejecutivo", "Se lee en 1 minuto", C.blue], ["hand", "Live Ops", "Clic en PC × 4.1", C.pink], ["target", "Cierre", "3 recomendaciones + «éxito pleno si…»", C.green]];
  const g = svgLayer();
  S_.forEach((s, i) => {
    const x = 110 + i * 350, t = i === 0 ? c(1) - .1 : K.w(1, ["respuesta", "cuatro", "dashboard", "clic", "recomendaciones"][i]) - .2;
    const e = box(x, 290, 310, 330, "card", `<div class="h1" style="font-size:22px;color:${s[3]}">PASO ${i + 1}</div><div style="height:86px;margin:10px 0"></div><div class="h1" style="font-size:31px">${s[1]}</div><div class="b" style="font-size:24px;margin-top:8px;color:#d6e0f2;line-height:1.25">${s[2]}</div>`, { borderColor: s[3] + "aa", padding: "24px 24px" });
    A(e, t, { k: "up" });
    icon(s[0], 24, 66, 80, s[3], t + .2, .8, 1.8, e);
    if (i < 4) arrow(g, x + 314, 455, x + 346, 455, C.mut, t + .5, .3, 0, 4);
  });
  const q = box(460, 680, 1000, 150, "card", `<div class="row" style="gap:24px;height:100%">${iconHTML("cap", 80, C.purple, 1.8)}<div class="h1" style="font-size:38px">Y las preguntas del profesor…</div></div>`, { borderColor: C.purple });
  A(q, c(2), { k: "pop" });
};
SCENES.defensa2 = K => {
  const c = K.c;
  const Q = [
    ["¿Por qué no relacionáis las tablas de hechos entre sí?", "Granularidades distintas y sin clave común: unirlas por jugador sería muchos a muchos y duplicaría cifras. Se cruzan por las dimensiones."],
    ["¿Por qué el filtro va en un solo sentido?", "Para que vaya siempre de la dimensión al hecho y no llegue a una tabla por dos caminos (sin ambigüedad)."],
    ["¿Por qué comparáis medias mensuales?", "La T3 dura 6 meses y la T4, 4: comparar totales favorecería a la T3."],
    ["¿Cómo sabéis que las medidas están bien?", "Cálculo independiente en Python desde los CSV: 40 de 40 valores idénticos."],
    ["¿La versión 4.1 causó los crashes?", "Asociación fuerte, no causalidad demostrada. Hay grupo de control (consolas); faltaría un test A/B."],
    ["¿Por qué «éxito parcial»?", "Éxito = 4 condiciones a la vez y una no compensa otra. 5 de 8 KPI en objetivo."],
  ];
  Q.forEach((q, i) => {
    const x = 90 + (i % 2) * 880, y = 108 + Math.floor(i / 2) * 262, t = c(i);
    const e = box(x, y, 860, 245, "card", `<div class="row" style="gap:14px;align-items:flex-start"><span class="h1" style="display:inline-flex;min-width:44px;height:44px;border-radius:50%;background:${C.purple};color:#0c1628;align-items:center;justify-content:center;font-size:24px">${i + 1}</span><div class="h1" style="font-size:27px;color:${C.yellow};line-height:1.2">${q[0]}</div></div><div class="ans b" style="font-size:25px;margin-top:14px;line-height:1.3;color:#e6edf8">${q[1]}</div>`, { borderColor: C.purple + "88", padding: "20px 24px" });
    A(e, t, { k: "up" });
    A(e.querySelector(".ans"), t + 1.6, { k: "fade" });
    fx(tt => { const act = tt >= t && (i === 5 || tt < c(i + 1)); e.style.borderColor = act ? C.yellow : C.purple + "88"; });
  });
};
SCENES.cierre = K => {
  const c = K.c;
  const ch = [["db", "Datos", C.blue], ["bars", "Métricas", C.purple], ["target", "KPI", C.yellow], ["bulb", "Insights", C.teal], ["flag", "Decisiones", C.green]];
  const g = svgLayer();
  ch.forEach((x, i) => {
    const cx = 260 + i * 350, t = c(0) + i * .8;
    const e = box(cx - 120, 300, 240, 240, "card", `<div style="height:110px"></div><div class="h1" style="font-size:${x[1].length > 8 ? 26 : 32}px;text-align:center">${x[1]}</div>`, { borderColor: x[2], borderRadius: "50%", padding: "50px 10px" });
    A(e, t, { k: "pop" });
    icon(x[0], 65, 40, 70, x[2], t + .2, .7, 1.8, e);
    if (i < 4) arrow(g, cx + 128, 420, cx + 222, 420, C.mut, t + .5, .4, 0, 4);
  });
  A(box(0, 640, W, null, "h1", "GamePulse · Temporada 4", { textAlign: "center", fontSize: "54px", color: C.teal }), c(0) + 4.5, { k: "up" });
  A(box(0, 730, W, null, "h1", "¡Mucha suerte en la defensa!", { textAlign: "center", fontSize: "40px", color: C.yellow }), c(0) + 6.0, { k: "up" });
};
