// Motor de animación determinista: seek(t) pinta el estado exacto de la escena en el instante t.
const W = 1920, H = 1080;
const C = { bg: "#0c1628", card: "#15233f", card2: "#1b2d50", line: "#2a3f66", txt: "#eef3fb", mut: "#93a4c3",
  teal: "#2ec4b6", blue: "#4a9eff", purple: "#a67afd", yellow: "#ffc845", orange: "#ff9f43", red: "#ff6b6b",
  green: "#3ddc97", pink: "#ff7eb6", cream: "#f6f1e7" };
const PCOL = [C.teal, C.teal, C.blue, C.purple, C.yellow, C.orange, C.green, C.pink, C.red, C.blue, C.teal, C.yellow, C.purple];

let ITEMS = [], FX = [], ROOT = null;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const easeOut = x => 1 - Math.pow(1 - x, 3);
const easeInOut = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const easeBack = x => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const prog = (t, t0, d = .6, e = easeOut) => e(clamp((t - t0) / d));
const lerp = (a, b, p) => a + (b - a) * p;

// número con formato español
function fmt(v, dec = 0, suf = "") {
  const s = Math.abs(v).toFixed(dec).split(".");
  if (s[0].length >= 4) s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (v < 0 ? "−" : "") + s.join(",") + suf;
}
function mk(tag, cls, html, st, parent) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  if (st) Object.assign(e.style, st);
  (parent || ROOT).appendChild(e);
  return e;
}
// caja absoluta: x,y,w,h en px
function box(x, y, w, h, cls, html, st, parent) {
  const s = Object.assign({ position: "absolute", left: x + "px", top: y + "px" }, st || {});
  if (w != null) s.width = w + "px";
  if (h != null) s.height = h + "px";
  return mk("div", cls, html, s, parent);
}
// registrar animación de entrada/salida
// kind: up, down, left, right, fade, pop, zoom, wipe
function A(e, t0, o = {}) {
  ITEMS.push({ e, t0, d: o.d || .6, kind: o.k || "up", out: o.out, dOut: o.dOut || .45, dist: o.dist || 40, base: o.base || "" });
  e.style.opacity = 0;
  return e;
}
function applyItem(it, t) {
  let p = clamp((t - it.t0) / it.d);
  let q = it.out != null ? clamp((t - it.out) / it.dOut) : 0;
  const pe = it.kind === "pop" ? easeBack(p) : easeOut(p);
  let tr = it.base;
  const D = it.dist * (1 - pe);
  switch (it.kind) {
    case "up": tr += ` translateY(${D}px)`; break;
    case "down": tr += ` translateY(${-D}px)`; break;
    case "left": tr += ` translateX(${D}px)`; break;
    case "right": tr += ` translateX(${-D}px)`; break;
    case "pop": tr += ` scale(${0.6 + 0.4 * pe})`; break;
    case "zoom": tr += ` scale(${1.08 - 0.08 * pe})`; break;
  }
  if (q > 0) tr += ` translateY(${-20 * easeInOut(q)}px)`;
  it.e.style.transform = tr;
  let op = clamp(p * 1.6) * (1 - easeInOut(q));
  if (it.kind === "wipe") { it.e.style.clipPath = `inset(0 ${100 - 100 * easeInOut(p)}% 0 0)`; op = 1 - easeInOut(q); }
  it.e.style.opacity = op;
  it.e.style.visibility = op <= 0.001 ? "hidden" : "visible";
}
function fx(f) { FX.push(f); }

// ── iconos (trazo, viewBox 24) ──────────────────────────────────────────
const IC = {
  pad: '<path d="M6 11h4M8 9v4"/><path d="M15 12h.01M18 10h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-4 3.6L2 15a3 3 0 0 0 5.4 1.8L9 15h6l1.6 1.8A3 3 0 0 0 22 15l-.7-6.4A4 4 0 0 0 17.3 5z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 21v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1"/><path d="M16 4.3a3.5 3.5 0 0 1 0 7.4M22 21v-1a5 5 0 0 0-3.5-4.8"/>',
  trend: '<path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/>',
  euro: '<circle cx="12" cy="12" r="10"/><path d="M15.5 8.5a4.2 4.2 0 1 0 0 7"/><path d="M7 10.8h6M7 13.2h6"/>',
  ticket: '<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M14 7v2M14 11v2M14 15v2"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
  table: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3 21 2M17 6l3 3M15 8l2 2"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20"/>',
  phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  gym: '<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
  bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0"/><path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><path d="M12 20h.01"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  refund: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
  msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',
  dash: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  bars: '<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  flag: '<path d="M4 22V4"/><path d="M4 4h13l-2 4 2 4H4"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10a7 7 0 0 1-14 0M12 17v5"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  pack: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  layers: '<path d="M12 2 2 7l10 5 10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
  folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',
  arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
  gauge: '<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  scale: '<path d="M12 3v18M7 21h10"/><path d="M3 7h18"/><path d="M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  hand: '<path d="M9 11V5a1.5 1.5 0 0 1 3 0v5"/><path d="M12 10V4a1.5 1.5 0 0 1 3 0v6"/><path d="M15 10V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.6-2.2L3 15a1.6 1.6 0 0 1 2.4-2L9 15.5V8a1.5 1.5 0 0 1 3 0"/>',
};
// icono con animación de trazo: devuelve el elemento; dibuja entre t0 y t0+d
function icon(name, x, y, size, color, t0, d = .9, sw = 1.8, parent) {
  const e = box(x, y, size, size, "ic", `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${IC[name]}</svg>`, null, parent);
  const ps = e.querySelectorAll("path,circle,rect,ellipse,polyline");
  ps.forEach(p => { p.setAttribute("pathLength", "1"); p.style.strokeDasharray = "1.02"; p.style.strokeDashoffset = "1.02"; });
  if (t0 != null) fx(t => { const p = prog(t, t0, d, easeInOut); ps.forEach((q, i) => { const pi = clamp(p * 1.3 - i * 0.1); q.style.strokeDashoffset = 1.02 * (1 - pi); }); });
  else ps.forEach(q => q.style.strokeDashoffset = 0);
  return e;
}
function iconHTML(name, size, color, sw = 1.8) {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle">${IC[name]}</svg>`;
}

// contador que cuenta de a→b entre t0 y t0+d
function counter(e, t0, a, b, dec = 0, suf = "", pre = "", d = 1.4) {
  fx(t => { const p = prog(t, t0, d, easeInOut); e.textContent = pre + fmt(lerp(a, b, p), dec, suf); });
}

// ── SVG ─────────────────────────────────────────────────────────────────
const NS = "http://www.w3.org/2000/svg";
function svgLayer(parent) {
  const s = document.createElementNS(NS, "svg");
  s.setAttribute("width", W); s.setAttribute("height", H); s.setAttribute("viewBox", `0 0 ${W} ${H}`);
  Object.assign(s.style, { position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" });
  (parent || ROOT).appendChild(s);
  return s;
}
function sv(parent, tag, attrs) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  parent.appendChild(e); return e;
}
// trazo que se dibuja (path con pathLength=1)
function drawn(parent, d, attrs, t0, dur = .8, e = easeInOut) {
  const p = sv(parent, "path", Object.assign({ d, fill: "none", pathLength: 1, "stroke-dasharray": "1 1", "stroke-dashoffset": 1, "stroke-linecap": "round", "stroke-linejoin": "round" }, attrs));
  fx(t => { const q = prog(t, t0, dur, e); p.setAttribute("stroke-dashoffset", 1 - q); p.style.opacity = q > 0 ? 1 : 0; });
  return p;
}
// flecha (curva) de (x1,y1) a (x2,y2) con punta
function arrow(parent, x1, y1, x2, y2, color, t0, dur = .7, bend = 0, sw = 4) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1;
  const cx = mx - dy * bend, cy = my + dx * bend;
  drawn(parent, `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`, { stroke: color, "stroke-width": sw }, t0, dur);
  const ang = Math.atan2(y2 - cy, x2 - cx), L = 16;
  const head = sv(parent, "path", { d: `M${x2 - L * Math.cos(ang - .45)},${y2 - L * Math.sin(ang - .45)} L${x2},${y2} L${x2 - L * Math.cos(ang + .45)},${y2 - L * Math.sin(ang + .45)}`, fill: "none", stroke: color, "stroke-width": sw, "stroke-linecap": "round", "stroke-linejoin": "round" });
  fx(t => { head.style.opacity = prog(t, t0 + dur * .85, .2); });
}

// gráfico de líneas/barras animado. o: {x,y,w,h, labels, series:[{vals,color,type:'line'|'bar',name}], ymin,ymax, ticks, fmtY, meta:{v,label,color}, t0, dur, marks:[{i,label,color}]}
function chart(o) {
  const g = svgLayer();
  const pl = 70, pb = 46, X0 = o.x + pl, Y0 = o.y + o.h - pb, CW = o.w - pl - 10, CH = o.h - pb - 10;
  const n = o.labels.length, step = CW / n;
  const yx = v => Y0 - (v - o.ymin) / (o.ymax - o.ymin) * CH;
  const xi = i => X0 + step * (i + .5);
  const fy = o.fmtY || (v => fmt(v));
  const axisT = o.t0 - .3;
  (o.ticks || []).forEach(v => {
    const l = sv(g, "line", { x1: X0, x2: X0 + CW, y1: yx(v), y2: yx(v), stroke: C.line, "stroke-width": 1.5 });
    const tx = sv(g, "text", { x: X0 - 12, y: yx(v) + 7, fill: C.mut, "font-size": 20, "text-anchor": "end", "font-family": "Lato" }); tx.textContent = fy(v);
    fx(t => { const q = prog(t, axisT, .5); l.style.opacity = q; tx.style.opacity = q; });
  });
  o.labels.forEach((lb, i) => {
    const tx = sv(g, "text", { x: xi(i), y: Y0 + 32, fill: o.hl && o.hl.includes(i) ? C.txt : C.mut, "font-size": 20, "text-anchor": "middle", "font-family": "Lato", "font-weight": o.hl && o.hl.includes(i) ? 700 : 400 }); tx.textContent = lb;
    fx(t => tx.style.opacity = prog(t, axisT, .5));
  });
  if (o.bands) o.bands.forEach(b => {
    const r = sv(g, "rect", { x: X0 + step * b.i0, y: Y0 - CH, width: step * (b.i1 - b.i0), height: CH, fill: b.color, opacity: 0 });
    const tx = sv(g, "text", { x: X0 + step * (b.i0 + b.i1) / 2, y: Y0 - CH + 26, fill: b.tcolor || C.mut, "font-size": 20, "text-anchor": "middle", "font-family": "Montserrat", "font-weight": 600 }); tx.textContent = b.label || "";
    fx(t => { const q = prog(t, b.t0 != null ? b.t0 : axisT, .6); r.style.opacity = q * (b.op || .12) / .12 * .12; tx.style.opacity = q; });
  });
  if (o.meta) {
    const yv = yx(o.meta.v);
    const l = sv(g, "line", { x1: X0, x2: X0 + CW, y1: yv, y2: yv, stroke: o.meta.color || C.yellow, "stroke-width": 3, "stroke-dasharray": "10 8" });
    const tx = sv(g, "text", { x: X0 + CW - 4, y: yv - 12, fill: o.meta.color || C.yellow, "font-size": 22, "text-anchor": "end", "font-family": "Montserrat", "font-weight": 700 }); tx.textContent = o.meta.label;
    const mt = o.meta.t0 != null ? o.meta.t0 : o.t0 + o.dur * .5;
    fx(t => { const q = prog(t, mt, .6); l.style.opacity = q; tx.style.opacity = q; l.setAttribute("x2", X0 + CW * q); });
  }
  o.series.forEach(s => {
    const st0 = s.t0 != null ? s.t0 : o.t0, sd = s.dur || o.dur;
    if (s.type === "bar") {
      const bw = step * (s.bw || .56);
      s.vals.forEach((v, i) => {
        const r = sv(g, "rect", { x: xi(i) - bw / 2 + (s.off || 0) * bw, y: Y0, width: bw, height: 0, rx: 4, fill: (s.colors && s.colors[i]) || s.color });
        fx(t => { const q = prog(t, st0 + i * sd / n * .7, .6); const hh = (yx(o.ymin) - yx(v)) * q; r.setAttribute("y", Y0 - hh); r.setAttribute("height", Math.max(0, hh)); });
        if (s.labels) {
          const tx = sv(g, "text", { x: xi(i) + (s.off || 0) * bw, y: yx(v) - 10, fill: C.txt, "font-size": 20, "text-anchor": "middle", "font-family": "Lato", "font-weight": 700 }); tx.textContent = s.labels[i] || "";
          fx(t => tx.style.opacity = prog(t, st0 + i * sd / n * .7 + .4, .3));
        }
      });
    } else {
      const pts = s.vals.map((v, i) => [xi(i), yx(v)]);
      let d = "M" + pts.map(p => p.join(",")).join(" L");
      drawn(g, d, { stroke: s.color, "stroke-width": s.sw || 5 }, st0, sd, x => x);
      pts.forEach((p, i) => {
        const c = sv(g, "circle", { cx: p[0], cy: p[1], r: s.r || 7, fill: s.color, stroke: C.bg, "stroke-width": 2.5 });
        const ti = st0 + sd * (i / Math.max(1, n - 1));
        fx(t => { const q = prog(t, ti - .05, .25); c.setAttribute("r", (s.r || 7) * q); });
        if (s.labels && s.labels[i]) {
          const tx = sv(g, "text", { x: p[0], y: p[1] + (s.lpos === "below" ? 34 : -18), fill: s.lcolor || C.txt, "font-size": 21, "text-anchor": "middle", "font-family": "Lato", "font-weight": 700 }); tx.textContent = s.labels[i];
          fx(t => tx.style.opacity = prog(t, ti, .3));
        }
      });
    }
  });
  (o.marks || []).forEach(m => {
    const x = X0 + step * m.i;
    const l = sv(g, "line", { x1: x, x2: x, y1: Y0, y2: Y0 - CH, stroke: m.color || C.mut, "stroke-width": 2.5, "stroke-dasharray": "6 6" });
    const tx = sv(g, "text", { x: x + 8, y: Y0 - CH + 22 + (m.dy || 0), fill: m.color || C.mut, "font-size": 20, "font-family": "Montserrat", "font-weight": 700 }); tx.textContent = m.label;
    fx(t => { const q = prog(t, m.t0 != null ? m.t0 : o.t0, .5); l.style.opacity = q; tx.style.opacity = q; });
  });
  return { g, xi, yx, X0, Y0, CW, CH, step };
}

// imagen con «cámara»: viewport fijo, keyframes de región [x,y,w,h] en px del original
function shot(src, origW, origH, vx, vy, vw, vh, keys, parent) {
  const vp = box(vx, vy, vw, vh, "shot", "", { overflow: "hidden" }, parent);
  const inner = mk("div", "", "", { position: "absolute", left: 0, top: 0, width: origW + "px", height: origH + "px", transformOrigin: "0 0" }, vp);
  const img = mk("img", "", null, { width: origW + "px", height: origH + "px", display: "block" }, inner);
  img.src = src;
  const hl = svgLayer(inner); hl.setAttribute("width", origW); hl.setAttribute("height", origH); hl.setAttribute("viewBox", `0 0 ${origW} ${origH}`);
  fx(t => {
    let r = keys[0].r;
    for (let i = 0; i < keys.length; i++) {
      if (t >= keys[i].t) r = keys[i].r;
      if (i + 1 < keys.length && t >= keys[i].t && t < keys[i + 1].t) {
        const p = easeInOut(clamp((t - keys[i + 1].t + (keys[i + 1].d || 1.2)) / (keys[i + 1].d || 1.2)));
        r = keys[i].r.map((v, j) => lerp(v, keys[i + 1].r[j], p));
      }
    }
    const s = Math.min(vw / r[2], vh / r[3]);
    const cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2;
    // que no se vea fuera de la imagen si la imagen cubre el visor
    const fit = (tr, view, size) => size * s >= view ? Math.min(0, Math.max(view - size * s, tr)) : (view - size * s) / 2;
    const tx = fit(vw / 2 - cx * s, vw, origW), ty = fit(vh / 2 - cy * s, vh, origH);
    inner.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
    inner._s = s;
  });
  return { vp, inner, hl, img };
}
// rectángulo resaltado dentro de una captura (coordenadas del original)
function hlRect(sh, x, y, w, h, color, t0, out, sw = 5) {
  const r = sv(sh.hl, "rect", { x, y, width: w, height: h, rx: 6, fill: "none", stroke: color, "stroke-width": sw, pathLength: 1, "stroke-dasharray": "1 1", "stroke-dashoffset": 1 });
  const glow = sv(sh.hl, "rect", { x, y, width: w, height: h, rx: 6, fill: color, opacity: 0 });
  fx(t => {
    const s = sh.inner._s || 1;
    r.setAttribute("stroke-width", sw / s);
    const p = prog(t, t0, .7, easeInOut), q = out != null ? prog(t, out, .4) : 0;
    r.setAttribute("stroke-dashoffset", 1 - p); r.style.opacity = 1 - q; glow.setAttribute("opacity", .10 * p * (1 - q));
  });
  return r;
}

// ── marco común ─────────────────────────────────────────────────────────
function chrome(meta, D) {
  const pc = PCOL[meta.parte] || C.teal;
  if (meta.etiqueta) {
    const tag = meta.parte ? `<span class="ptag" style="background:${pc}">PARTE ${meta.parte}</span>` : "";
    box(28, 24, null, null, "pill", tag + `<span>${meta.etiqueta}</span>`, null, document.getElementById("chrome"));
  }
  if (meta.id !== "portada") {
    let h = "";
    for (let i = 1; i <= 12; i++) {
      const cur = i === meta.parte, done = meta.parte && i < meta.parte;
      h += `<div class="sq${cur ? " cur" : ""}${done ? " done" : ""}" style="${cur ? `background:${PCOL[i]};color:#0c1628` : ""}">${i}</div>`;
    }
    box(null, 26, null, null, "strip", h, { right: "28px" }, document.getElementById("chrome"));
  }
}
function subtitles(subs) {
  const el = document.getElementById("sub");
  const inner = el.firstChild;
  let last = -2;
  fx(t => {
    let k = -1;
    for (let i = 0; i < subs.length; i++) if (t >= subs[i].t0 && t < subs[i].t1 + .25 && (i + 1 >= subs.length || t < subs[i + 1].t0)) k = i;
    if (k !== last) { inner.textContent = k >= 0 ? subs[k].text : ""; last = k; }
    if (k < 0) { el.style.opacity = 0; return; }
    const a = clamp((t - subs[k].t0) / .12), b = clamp((subs[k].t1 + .25 - t) / .15);
    el.style.opacity = Math.min(a, b, 1);
  });
}

// ── piezas reutilizables ────────────────────────────────────────────────
function title(text, t0, y = 118, color = C.txt, size = 54) {
  return A(box(0, y, W, null, "h1", text, { textAlign: "center", color, fontSize: size + "px" }), t0, { k: "up" });
}
function card(x, y, w, h, color, html, t0, o = {}) {
  const e = box(x, y, w, h, "card", html, { borderColor: color + (o.solid ? "" : "88"), boxShadow: `0 0 0 1px ${color}22, 0 18px 40px #0006` });
  if (o.top) e.style.borderTop = `8px solid ${color}`;
  A(e, t0, { k: o.k || "up", out: o.out, d: o.d });
  return e;
}
function badge(x, y, text, color, t0, o = {}) {
  return A(box(x, y, null, null, "badge", text, { background: color, color: o.dark === false ? C.txt : "#0c1628", fontSize: (o.size || 26) + "px" }), t0, { k: o.k || "pop", out: o.out });
}
