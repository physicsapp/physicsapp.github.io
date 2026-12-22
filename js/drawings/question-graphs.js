/* What you see: the graphs inside review questions (GRAPH blocks in the notes), including tapping on them. */
"use strict";

/* graph items */
function graphSVG(it, q) {
  const p = it.plot,
    W = 320,
    H = 214,
    L = 44,
    R = 308,
    T = 24,
    B = 184;
  const X = (t) => L + ((t - p.t0) / (p.t1 - p.t0)) * (R - L),
    Y = (y) => B - ((y - p.y0) / (p.y1 - p.y0)) * (B - T);
  const step = (lo, hi) => {
    const span = hi - lo;
    for (const s of [0.5, 1, 2, 5, 10, 20, 25, 50, 100]) if (span / s <= 7) return s;
    return span / 5;
  };
  const ts = step(p.t0, p.t1),
    ys = step(p.y0, p.y1);
  let g = "";
  for (let y = Math.ceil(p.y0 / ys) * ys; y <= p.y1 + 1e-9; y += ys) {
    g += `<line x1="${L}" x2="${R}" y1="${Y(y)}" y2="${Y(y)}" stroke="var(--grid-line)"/><text x="${L - 6}" y="${Y(y) + 4}" text-anchor="end">${fmtNum(y)}</text>`;
  }
  for (let t = Math.ceil(p.t0 / ts) * ts; t <= p.t1 + 1e-9; t += ts) {
    g += `<line y1="${T}" y2="${B}" x1="${X(t)}" x2="${X(t)}" stroke="var(--grid-line)"/><text x="${X(t)}" y="${B + 16}" text-anchor="middle">${fmtNum(t)}</text>`;
  }
  const zero = p.y0 < 0 && p.y1 > 0 ? Y(0) : B;
  g += `<line x1="${L}" x2="${R}" y1="${zero}" y2="${zero}" stroke="var(--ink)" stroke-width="1.2"/><line x1="${L}" x2="${L}" y1="${T}" y2="${B}" stroke="var(--ink)" stroke-width="1.2"/>`;
  let d = "";
  for (let k = 0; k <= 120; k++) {
    const t = p.t0 + ((p.t1 - p.t0) * k) / 120;
    let y = evalExpr(p.expr, { t, x: t, th: t });
    y = Math.max(p.y0 - 1e3, Math.min(p.y1 + 1e3, y));
    d += (k ? "L" : "M") + X(t).toFixed(1) + " " + Y(y).toFixed(1);
  }
  g += `<clipPath id="clip"><rect x="${L}" y="${T}" width="${R - L}" height="${B - T}"/></clipPath><path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.6" clip-path="url(#clip)"/>`;
  g += `<text x="${L}" y="${T - 9}" text-anchor="start" font-weight="600">${p.name} (${esc(p.unit)})</text><text x="${R}" y="${H - 2}" text-anchor="end" font-weight="600">${p.h === "x" ? "x (m)" : p.h === "θ" ? "θ (rad)" : "t (s)"}</text>`;
  if (it.tap && q.answered) {
    for (const t of it.tap.ts)
      g += `<line x1="${X(t)}" x2="${X(t)}" y1="${T}" y2="${B}" stroke="var(--good)" stroke-width="2" stroke-dasharray="5 4"/>`;
    g += `<line x1="${X(q.tapT)}" x2="${X(q.tapT)}" y1="${T}" y2="${B}" stroke="${q.ok ? "var(--good)" : "var(--bad)"}" stroke-width="2.5"/><circle cx="${X(q.tapT)}" cy="${B}" r="5" fill="${q.ok ? "var(--good)" : "var(--bad)"}"/>`;
  }
  const tapAttrs =
    it.tap && !q.answered
      ? ` class="graph tappable" tabindex="0" aria-label="Graph of ${p.name} versus ${p.h === "x" ? "position. Tap a position" : p.h === "θ" ? "angle. Tap an angle" : "time. Tap a moment"}, or use the left and right arrow keys and Enter."`
      : ` class="graph" aria-label="Graph of ${p.name} versus ${p.h === "x" ? "position" : "time"}"`;
  return `<div class="graphwrap"><svg viewBox="0 0 ${W} ${H}" role="img"${tapAttrs} data-l="${L}" data-r="${R}" data-b="${B}" data-t="${T}" font-family="IBM Plex Mono, monospace" font-size="11" fill="var(--muted)">${g}<line id="cursor" x1="-10" x2="-10" y1="${T}" y2="${B}" stroke="var(--accent)" stroke-width="2" opacity=".6"/><line id="selmark" x1="-10" x2="-10" y1="${T}" y2="${B}" stroke="var(--accent)" stroke-width="3" visibility="hidden"/></svg></div>`;
}
function wireTap(it, q, onSel) {
  const svg = main.querySelector("svg.tappable");
  if (!svg) return;
  const p = it.plot,
    L = +svg.dataset.l,
    R = +svg.dataset.r;
  const toT = (x) => Math.max(p.t0, Math.min(p.t1, p.t0 + ((x - L) / (R - L)) * (p.t1 - p.t0)));
  const cur = svg.querySelector("#cursor"),
    sel = svg.querySelector("#selmark");
  let kt = (p.t0 + p.t1) / 2;
  const xOf = (t) => L + ((t - p.t0) / (p.t1 - p.t0)) * (R - L);
  const place = (t) => {
    const x = xOf(t);
    cur.setAttribute("x1", x);
    cur.setAttribute("x2", x);
  };
  const pick = (t) => {
    q.tapT = t;
    kt = t;
    const x = xOf(t);
    sel.setAttribute("x1", x);
    sel.setAttribute("x2", x);
    sel.removeAttribute("visibility");
    onSel && onSel();
  };
  svg.addEventListener("click", (e) => {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const m = svg.getScreenCTM();
    if (!m) return;
    pick(toT(pt.matrixTransform(m.inverse()).x));
  });
  svg.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const m = svg.getScreenCTM();
    if (m) place(toT(pt.matrixTransform(m.inverse()).x));
  });
  svg.addEventListener("keydown", (e) => {
    const st = (p.t1 - p.t0) / 40;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      kt = Math.max(p.t0, Math.min(p.t1, kt + (e.key === "ArrowRight" ? st : -st)));
      place(kt);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(kt);
    }
  });
  if (q.tapT != null) pick(q.tapT);
}
