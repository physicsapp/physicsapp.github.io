/* What you see: the small drawing at the top of each chapter page.
   heroFor has one block per chapter; look for "Chapter 7" and so on. Chapter 3's is heroGraph. */
"use strict";

for (const n of [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])
  if (CHAPTER_EXTRAS[n] && !CHAPTER_EXTRAS[n].hero) CHAPTER_EXTRAS[n].hero = () => heroFor(n);
function heroGraph() {
  // x = t^2 (a = 2 m/s^2 from rest), t from 0 to 4 s, x from 0 to 16 m, drawn to scale
  const X = (t) => 30 + t * 25,
    Y = (x) => 96 - x * 5;
  let d = "";
  for (let i = 0; i <= 40; i++) {
    const t = i / 10;
    d += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(t * t).toFixed(1);
  }
  let ticks = "";
  for (let t = 0; t <= 4; t++)
    ticks += `<line x1="${X(t)}" y1="96" x2="${X(t)}" y2="100" stroke="var(--muted)"/><text x="${X(t)}" y="110" text-anchor="middle">${t}</text>`;
  for (let x = 0; x <= 16; x += 8)
    ticks += `<line x1="26" y1="${Y(x)}" x2="30" y2="${Y(x)}" stroke="var(--muted)"/><text x="23" y="${Y(x) + 3}" text-anchor="end">${x}</text>`;
  return `<svg viewBox="0 0 140 122" role="img" aria-label="Position versus time graph for constant acceleration from rest, a parabola from 0 to 16 meters over 4 seconds" font-family="IBM Plex Mono, monospace" font-size="8" fill="var(--muted)">
  <line x1="30" y1="96" x2="132" y2="96" stroke="var(--ink)"/><line x1="30" y1="96" x2="30" y2="10" stroke="var(--ink)"/>${ticks}
  <path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
  <circle cx="${X(4)}" cy="${Y(16)}" r="3" fill="var(--accent)"/>
  <text x="134" y="92" text-anchor="end">t (s)</text><text x="34" y="8">x (m)</text></svg>`;
}
/* small title card drawings, one per chapter (Ch 3 uses heroGraph above). viewBox 140 by 122 like heroGraph. */
function heroArrow(x1, y1, x2, y2, c = "var(--ink)", w = 2) {
  const a = Math.atan2(y2 - y1, x2 - x1),
    h = 6,
    bx = x2 - h * Math.cos(a),
    by = y2 - h * Math.sin(a),
    p = [
      [x2, y2],
      [bx - 3.2 * Math.sin(a), by + 3.2 * Math.cos(a)],
      [bx + 3.2 * Math.sin(a), by - 3.2 * Math.cos(a)],
    ]
      .map((q) => q.map((v) => v.toFixed(1)).join(","))
      .join(" ");
  return `<line x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${c}" stroke-width="${w}"/><polygon points="${p}" fill="${c}"/>`;
}
function heroFor(n) {
  const A = heroArrow,
    svg = (label, body) =>
      `<svg viewBox="0 0 140 122" role="img" aria-label="${label}" font-family="IBM Plex Mono, monospace" font-size="8" fill="var(--muted)">${body}</svg>`;
  const axes = (xl, yl) =>
    `<line x1="30" y1="96" x2="132" y2="96" stroke="var(--ink)"/><line x1="30" y1="96" x2="30" y2="10" stroke="var(--ink)"/><text x="134" y="108" text-anchor="end">${xl}</text><text x="34" y="8">${yl}</text>`;
  /* Chapter 1 */
  if (n === 1) {
    let t = "";
    for (let i = 0; i <= 100; i++) {
      const x = 16 + i * 1.08,
        h = i % 10 ? (i % 5 ? 4 : 7) : 11;
      t += `<line x1="${x.toFixed(1)}" y1="70" x2="${x.toFixed(1)}" y2="${70 + h}" stroke="var(--muted)" stroke-width="${i % 10 ? 0.5 : 1}"/>`;
      if (i % 20 === 0) t += `<text x="${x.toFixed(1)}" y="92" text-anchor="middle">${i / 10}</text>`;
    }
    const e = 16 + 64 * 1.08;
    return svg(
      "A ruler in centimeters measuring a bar 6.4 plus or minus 0.1 centimeters long",
      `<rect x="12" y="66" width="116" height="30" rx="2" fill="none" stroke="var(--ink)"/>${t}
      <rect x="16" y="44" width="${(64 * 1.08).toFixed(1)}" height="14" rx="2" fill="var(--accent)" opacity=".85"/>
      <line x1="${(e - 1.1).toFixed(1)}" y1="38" x2="${(e + 1.1).toFixed(1)}" y2="38" stroke="var(--ink)"/><line x1="${e.toFixed(1)}" y1="35" x2="${e.toFixed(1)}" y2="62" stroke="var(--ink)" stroke-dasharray="2 2"/>
      <text x="16" y="28" fill="var(--ink)" font-size="10">6.4 ± 0.1 cm</text><text x="16" y="112">uncertainty 1.6%</text>`,
    );
  }
  /* Chapter 2 */
  if (n === 2) {
    let g = "";
    for (let i = 0; i <= 10; i++)
      g += `<line x1="${20 + i * 10}" y1="16" x2="${20 + i * 10}" y2="106" stroke="var(--grid-line)"/>`;
    for (let j = 0; j <= 9; j++)
      g += `<line x1="20" y1="${16 + j * 10}" x2="120" y2="${16 + j * 10}" stroke="var(--grid-line)"/>`;
    return svg(
      "Vector A plus vector B, drawn tail to head, equals the resultant R",
      `${g}${A(20, 106, 80, 86)}${A(80, 86, 108, 30)}${A(20, 106, 108, 30, "var(--accent)", 2.4)}
      <text x="52" y="106" fill="var(--ink)" font-style="italic" font-size="10">A</text><text x="100" y="66" fill="var(--ink)" font-style="italic" font-size="10">B</text><text x="52" y="58" fill="var(--accent)" font-style="italic" font-size="10">R</text>
      <text x="74" y="118" text-anchor="middle">R = A + B</text>`,
    );
  }
  /* Chapter 4 */
  if (n === 4) {
    const P = (s) => [20 + 110 * s, 96 - 280 * s * (1 - s)];
    let d = "";
    for (let i = 0; i <= 40; i++) {
      const q = P(i / 40);
      d += (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1);
    }
    const q = P(0.1),
      dx = 110,
      dy = -280 * (1 - 0.2),
      L = Math.hypot(dx, dy),
      vx = (dx / L) * 40,
      vy = (dy / L) * 40,
      tp = P(0.78);
    return svg(
      "A projectile arc with its velocity split into x and y components and gravity pointing down",
      `<line x1="10" y1="96" x2="134" y2="96" stroke="var(--ink)"/><path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-dasharray="1 4" stroke-linecap="round"/>
      ${A(q[0], q[1], q[0] + vx, q[1], "var(--muted)", 1.5)}${A(q[0], q[1], q[0], q[1] + vy, "var(--muted)", 1.5)}${A(q[0], q[1], q[0] + vx, q[1] + vy, "var(--ink)", 2)}
      <circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="3.5" fill="var(--accent)"/>${A(tp[0], tp[1] + 4, tp[0], tp[1] + 24, "var(--ink)", 1.5)}
      <text x="${(q[0] + vx + 3).toFixed(1)}" y="${(q[1] + 3).toFixed(1)}">v<tspan font-size="6" dy="2">x</tspan></text><text x="${(q[0] - 4).toFixed(1)}" y="${(q[1] + vy).toFixed(1)}" text-anchor="end">v<tspan font-size="6" dy="2">y</tspan></text><text x="${(q[0] + vx + 6).toFixed(1)}" y="${(q[1] + vy + 4).toFixed(1)}" fill="var(--ink)">v</text><text x="${tp[0] + 4}" y="${tp[1] + 22}">g</text>
      <text x="70" y="112" text-anchor="middle">x and y move separately</text>`,
    );
  }
  /* Chapter 5 */
  if (n === 5)
    return svg(
      "Free body diagram of a crate on the floor: normal force up, weight down, a push to the right and friction to the left",
      `<line x1="14" y1="84" x2="126" y2="84" stroke="var(--ink)"/>
      <rect x="54" y="52" width="32" height="32" rx="2" fill="var(--accent-soft)" stroke="var(--ink)"/><circle cx="70" cy="68" r="2" fill="var(--ink)"/>
      ${A(70, 68, 70, 18)}${A(70, 68, 70, 116)}${A(70, 68, 122, 68, "var(--accent)", 2.4)}${A(70, 68, 36, 68)}
      <text x="75" y="22" fill="var(--ink)">N</text><text x="75" y="114" fill="var(--ink)">mg</text><text x="112" y="62" fill="var(--accent)">F</text><text x="34" y="62" fill="var(--ink)">f</text>
      <text x="12" y="12">ΣF = ma</text>`,
    );
  /* Chapter 6 */
  if (n === 6)
    return svg(
      "A car going around a curve: velocity points along the track, the acceleration points toward the center",
      `<circle cx="66" cy="66" r="42" fill="none" stroke="var(--muted)" stroke-width="7" opacity=".35"/><circle cx="66" cy="66" r="1.8" fill="var(--ink)"/>
      <line x1="66" y1="66" x2="95.7" y2="95.7" stroke="var(--muted)" stroke-dasharray="2 2"/><text x="84" y="80">r</text>
      <rect x="59" y="19" width="14" height="10" rx="3" fill="var(--accent)"/>${A(74, 24, 112, 24)}${A(66, 31, 66, 52, "var(--accent)", 2.2)}
      <text x="114" y="27" fill="var(--ink)">v</text><text x="61" y="48" fill="var(--accent)" text-anchor="end">a</text><text x="70" y="118" text-anchor="middle">a = v²/r toward the center</text>`,
    );
  /* Chapter 7 */
  if (n === 7) {
    const X = (x) => 30 + x * 24,
      Y = (F) => 96 - F * 4.2;
    let d = "",
      ar = `M${X(0.5)} 96`;
    for (let i = 0; i <= 40; i++) {
      const x = i / 10,
        F = 4 + 3 * x;
      d += (i ? "L" : "M") + X(x) + " " + Y(F).toFixed(1);
      if (x >= 0.5 && x <= 3.5) ar += `L${X(x)} ${Y(F).toFixed(1)}`;
    }
    ar += `L${X(3.5)} 96Z`;
    return svg(
      "Force versus position graph; the shaded area under the line is the work done",
      `<path d="${ar}" fill="var(--accent)" opacity=".25"/>${axes("x (m)", "F (N)")}<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
      <text x="${X(2)}" y="74" text-anchor="middle" fill="var(--ink)" font-size="10">W</text><text x="${X(2)}" y="84" text-anchor="middle">= area</text>`,
    );
  }
  /* Chapter 8 */
  if (n === 8) {
    const X = (x) => 81 + x * 24,
      Y = (U) => 96 - U * 7;
    let d = "";
    for (let i = 0; i <= 40; i++) {
      const x = -2.1 + i * 0.105;
      d += (i ? "L" : "M") + X(x).toFixed(1) + " " + Y(2.6 * x * x).toFixed(1);
    }
    const E = 8.4,
      xt = Math.sqrt(E / 2.6);
    return svg(
      "Potential energy curve shaped like a bowl with the total energy line; the object turns around where they meet",
      `<line x1="22" y1="96" x2="136" y2="96" stroke="var(--ink)"/><line x1="22" y1="96" x2="22" y2="10" stroke="var(--ink)"/><text x="26" y="8">U (J)</text><text x="136" y="106" text-anchor="end">x (m)</text>
      <path d="${d}" fill="none" stroke="var(--ink)" stroke-width="2"/><line x1="26" y1="${Y(E)}" x2="134" y2="${Y(E)}" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3"/>
      <circle cx="${X(-xt).toFixed(1)}" cy="${Y(E)}" r="3" fill="var(--accent)"/><circle cx="${X(xt).toFixed(1)}" cy="${Y(E)}" r="3" fill="var(--accent)"/>
      <line x1="${X(0.55)}" y1="${Y(E) + 2}" x2="${X(0.55)}" y2="${Y(2.6 * 0.3) - 2}" stroke="var(--muted)"/><text x="${X(0.55) + 3}" y="70">K</text>
      <text x="${X(0)}" y="${Y(E) - 5}" text-anchor="middle" fill="var(--accent)">E</text><text x="24" y="119">turns where U = E</text>`,
    );
  }
  /* Chapter 9 */
  if (n === 9) {
    const ball = (x, y, r, c) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="var(--ink)" stroke-width="1"/>`;
    return svg(
      "Two balls before and after a collision; the total momentum is the same",
      `<text x="8" y="16">before</text><line x1="8" y1="46" x2="132" y2="46" stroke="var(--grid-line)"/>
      ${ball(30, 36, 9, "var(--accent)")}${A(41, 36, 76, 36)}${ball(104, 36, 7, "var(--muted)")}
      <text x="8" y="66">after</text><line x1="8" y1="96" x2="132" y2="96" stroke="var(--grid-line)"/>
      ${ball(58, 86, 9, "var(--accent)")}${A(69, 86, 80, 86)}${ball(104, 86, 7, "var(--muted)")}${A(113, 86, 136, 86)}
      <text x="70" y="116" text-anchor="middle">total p stays the same</text>`,
    );
  }
  /* Chapter 10 */
  if (n === 10) {
    const cx = 56,
      cy = 60,
      R = 34,
      a = (-40 * Math.PI) / 180,
      px = cx + R * Math.cos(a),
      py = cy + R * Math.sin(a),
      sp = [];
    for (let k = 0; k < 6; k++) {
      const b = (k * Math.PI) / 3 + 0.3;
      sp.push(
        `<line x1="${cx}" y1="${cy}" x2="${(cx + R * Math.cos(b)).toFixed(1)}" y2="${(cy + R * Math.sin(b)).toFixed(1)}" stroke="var(--muted)" stroke-width="1"/>`,
      );
    }
    const arc = (r, a0, a1) =>
      `M${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy + r * Math.sin(a0)).toFixed(1)} A${r} ${r} 0 0 0 ${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)}`;
    const e1 = (205 * Math.PI) / 180,
      e0 = (125 * Math.PI) / 180,
      ex = cx + 46 * Math.cos(e0),
      ey = cy + 46 * Math.sin(e0);
    return svg(
      "A wheel on a fixed axle: a force at the rim, at a right angle to the radius, makes a torque that spins it counterclockwise",
      `${sp.join("")}<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="2.4"/><circle cx="${cx}" cy="${cy}" r="3" fill="var(--ink)"/>
      <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="var(--ink)" stroke-width="1.6"/><text x="${(cx + 14).toFixed(1)}" y="${(cy - 2).toFixed(1)}" fill="var(--ink)">r</text>
      ${A(px, py, px + 30 * Math.sin(a), py - 30 * Math.cos(a), "var(--accent)", 2.4)}<text x="${(px - 14).toFixed(1)}" y="${(py - 24).toFixed(1)}" fill="var(--accent)">F</text>
      <path d="${arc(46, e1, e0 + 0.2)}" fill="none" stroke="var(--muted)" stroke-width="1.5"/>${A(cx + 46 * Math.cos(e0 + 0.25), cy + 46 * Math.sin(e0 + 0.25), ex, ey, "var(--muted)", 1.5)}<text x="2" y="62">ω</text>
      <text x="70" y="114" text-anchor="middle">τ = rF sin θ</text>`,
    );
  }
  /* Chapter 11 */
  if (n === 11) {
    const fig = (cx, arm, arc, lab) => {
      const r = arm,
        pts = [0, Math.PI].map((b) => [cx + r * Math.cos(b), 52]);
      const a0 = (200 * Math.PI) / 180,
        a1 = a0 + arc,
        R = arm + 9,
        P = (t) => [(cx + R * Math.cos(t)).toFixed(1), (52 + R * 0.55 * Math.sin(t)).toFixed(1)];
      const [x0, y0] = P(a0),
        [x1, y1] = P(a1),
        [xb, yb] = P(a1 - 0.18);
      return `<line x1="${pts[0][0]}" y1="52" x2="${pts[1][0]}" y2="52" stroke="var(--ink)" stroke-width="2"/>
      <circle cx="${cx}" cy="52" r="7" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>
      ${pts.map((q) => `<circle cx="${q[0]}" cy="52" r="4.5" fill="var(--accent)"/>`).join("")}
      <path d="M${x0} ${y0} A${R} ${(R * 0.55).toFixed(1)} 0 ${arc > Math.PI ? 1 : 0} 1 ${x1} ${y1}" fill="none" stroke="var(--muted)" stroke-width="1.5"/>${A(+xb, +yb, +x1, +y1, "var(--muted)", 1.5)}
      <text x="${cx}" y="96" text-anchor="middle">${lab}</text>`;
    };
    return svg(
      "A skater seen from above, arms out spinning slowly, then arms in spinning faster; angular momentum stays the same",
      `${fig(36, 26, 1.6, "arms out")}${fig(106, 12, 3.6, "arms in")}<text x="70" y="116" text-anchor="middle">L = Iω stays the same</text>`,
    );
  }
  /* Chapter 12 */
  if (n === 12) {
    const y = 52,
      lx = 28,
      rx = 118,
      px = lx + (rx - lx) / 3,
      box = (x, w, lab, c) =>
        `<rect x="${x - w / 2}" y="${y - 1.5 - w}" width="${w}" height="${w}" rx="1.5" fill="${c}" opacity=".85"/><text x="${x}" y="${y - 6 - w}" text-anchor="middle" fill="var(--ink)">${lab}</text>`;
    return svg(
      "A seesaw balanced on a pivot: a block of mass 2m at distance d balances a block of mass m at distance 2d, so the torques cancel",
      `<line x1="14" y1="${y}" x2="128" y2="${y}" stroke="var(--ink)" stroke-width="3"/>
      <path d="M${px} ${y + 1.5} L${px - 10} ${y + 20} L${px + 10} ${y + 20} Z" fill="var(--card)" stroke="var(--ink)" stroke-width="1.6"/><line x1="${px - 24}" y1="${y + 20}" x2="${px + 24}" y2="${y + 20}" stroke="var(--ink)"/>
      ${box(lx, 16, "2m", "var(--accent)")}${box(rx, 11, "m", "var(--muted)")}
      <line x1="${lx}" y1="${y + 30}" x2="${px}" y2="${y + 30}" stroke="var(--muted)"/><text x="${(lx + px) / 2}" y="${y + 41}" text-anchor="middle">d</text>
      <line x1="${px}" y1="${y + 30}" x2="${rx}" y2="${y + 30}" stroke="var(--muted)" stroke-dasharray="2 2"/><text x="${(px + rx) / 2}" y="${y + 41}" text-anchor="middle">2d</text>
      <text x="70" y="116" text-anchor="middle">Στ = 0 and ΣF = 0</text>`,
    );
  }
  /* Chapter 13 */
  if (n === 13) {
    const ex = 40,
      mx = 112,
      cy = 52;
    return svg(
      "Earth and the Moon pull on each other with equal and opposite gravitational forces along the line between their centers",
      `<circle cx="${ex}" cy="${cy}" r="22" fill="var(--accent)" opacity=".85"/><circle cx="${mx}" cy="${cy}" r="7" fill="var(--muted)"/>
      ${A(mx - 9, cy, mx - 25, cy, "var(--ink)", 2)}${A(ex + 24, cy, ex + 40, cy, "var(--ink)", 2)}<text x="${mx - 17}" y="${cy - 8}" text-anchor="middle" fill="var(--ink)">F</text><text x="${ex + 32}" y="${cy - 8}" text-anchor="middle" fill="var(--ink)">F</text>
      <text x="${ex}" y="${cy + 36}" text-anchor="middle">M</text><text x="${mx}" y="${cy + 20}" text-anchor="middle">m</text>
      <line x1="${ex}" y1="${cy + 46}" x2="${mx}" y2="${cy + 46}" stroke="var(--muted)"/><line x1="${ex}" y1="${cy + 42}" x2="${ex}" y2="${cy + 50}" stroke="var(--muted)"/><line x1="${mx}" y1="${cy + 42}" x2="${mx}" y2="${cy + 50}" stroke="var(--muted)"/><text x="${(ex + mx) / 2}" y="${cy + 43}" text-anchor="middle">r</text>
      <text x="70" y="116" text-anchor="middle">F = GMm / r²</text>`,
    );
  }
  /* Chapter 14 */
  if (n === 14) {
    const wy = 46,
      bx = 50,
      bw = 40,
      top = 34,
      bh = 30;
    return svg(
      "A block floating in water: the buoyant force pushes up and its weight pulls down, and the two are equal",
      `<rect x="8" y="${wy}" width="124" height="54" fill="var(--accent-soft)"/><line x1="8" y1="${wy}" x2="132" y2="${wy}" stroke="var(--accent)" stroke-width="1.6"/>
      <rect x="${bx}" y="${top}" width="${bw}" height="${bh}" rx="2" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>
      ${A(bx + bw / 2, top + bh, bx + bw / 2, top + bh + 22, "var(--ink)", 2)}<text x="${bx + bw / 2 + 5}" y="${top + bh + 20}" fill="var(--ink)">mg</text>
      ${A(bx + bw / 2 - 8, top + bh - 2, bx + bw / 2 - 8, top - 18, "var(--accent)", 2.4)}<text x="${bx + bw / 2 - 12}" y="${top - 12}" text-anchor="end" fill="var(--accent)">F<tspan baseline-shift="sub" font-size="6">B</tspan></text>
      <text x="128" y="${wy + 12}" text-anchor="end">water</text>
      <text x="70" y="116" text-anchor="middle">F<tspan baseline-shift="sub" font-size="6">B</tspan> = ρV<tspan baseline-shift="sub" font-size="6">sub</tspan>g</text>`,
    );
  }
  /* Chapter 15 */
  if (n === 15) {
    const x0 = 24,
      x1 = 132,
      y0 = 54,
      amp = 26,
      per = 54;
    let d = "";
    for (let i = 0; i <= 108; i++) {
      const x = x0 + i,
        y = y0 - amp * Math.cos((2 * Math.PI * i) / per);
      d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return svg(
      "Position against time for simple harmonic motion: a cosine curve with amplitude A and period T marked",
      `<line x1="${x0}" y1="${y0}" x2="${x1 + 2}" y2="${y0}" stroke="var(--muted)"/><line x1="${x0}" y1="${y0 - amp - 10}" x2="${x0}" y2="${y0 + amp + 10}" stroke="var(--muted)"/>
      <text x="${x1 + 2}" y="${y0 + 11}" text-anchor="end">t</text><text x="${x0 - 4}" y="${y0 - amp - 2}" text-anchor="end">x</text>
      <path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
      <line x1="${x0 + per / 2}" y1="${y0}" x2="${x0 + per / 2}" y2="${y0 + amp}" stroke="var(--ink)" stroke-dasharray="2 2"/><text x="${x0 + per / 2 - 4}" y="${y0 + amp / 2 + 3}" text-anchor="end" fill="var(--ink)">A</text>
      <line x1="${x0}" y1="${y0 + amp + 8}" x2="${x0 + per}" y2="${y0 + amp + 8}" stroke="var(--ink)"/><line x1="${x0}" y1="${y0 + amp + 5}" x2="${x0}" y2="${y0 + amp + 11}" stroke="var(--ink)"/><line x1="${x0 + per}" y1="${y0 + amp + 5}" x2="${x0 + per}" y2="${y0 + amp + 11}" stroke="var(--ink)"/><text x="${x0 + per + 4}" y="${y0 + amp + 11}" fill="var(--ink)">T</text>
      <text x="70" y="116" text-anchor="middle">x = A cos(ωt), T = 2π√(m/k)</text>`,
    );
  }
  return "";
}
