/* What you see: every plant. plantSVG is one plant in a pot. miniPlant, grassSVG and plotSVG are the small ones in the whole garden. */
"use strict";

const PETALS = [5, 6, 8, 5, 6, 10];
const ease = (x) => 1 - Math.pow(1 - x, 2);
function stageName(f) {
  return f <= 0
    ? "Seed"
    : f < 0.2
      ? "Sprout"
      : f < 0.4
        ? "Growing"
        : f < 0.58
          ? "Leafy"
          : f < BLOOM
            ? "Budding"
            : "In bloom";
}
function plantSVG(f, idx, label) {
  f = Math.max(0, Math.min(1, f));
  const petal = `var(--petal-${(idx % 6) + 1})`,
    top = 92;
  const H = f > 0 ? 12 + 60 * ease(f) : 0,
    tipY = top - H,
    sway = (idx % 2 ? 1 : -1) * 4 * ease(f);
  let g = `<path d="M22 92 L78 92 L72 118 L28 118 Z" fill="var(--pot)"/><rect x="18" y="86" width="64" height="8" rx="2" fill="var(--pot-shade)"/><ellipse cx="50" cy="90" rx="28" ry="3.2" fill="var(--soil)"/>`;
  if (f <= 0) {
    g += `<ellipse cx="50" cy="88" rx="4" ry="2.6" fill="var(--soil-seed)"/>`;
  } else {
    const cx = 50 + sway;
    g += `<path d="M50 ${top - 1} Q${50 - sway} ${top - H * 0.55} ${cx} ${tipY}" fill="none" stroke="var(--stem)" stroke-width="${1.6 + 1.6 * f}" stroke-linecap="round"/>`;
    const nLeaves = Math.min(6, Math.floor(f * 7.5) + 1);
    for (let k = 0; k < nLeaves; k++) {
      const s = (k + 1) / (nLeaves + 1.4),
        y = top - H * s,
        x = 50 + (cx - 50) * s * s - (50 - sway - 50) * 2 * s * (1 - s) * -1;
      const side = k % 2 ? 1 : -1,
        L = (6 + 9 * f) * (1 - 0.25 * s);
      g += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} q${(side * L * 0.5).toFixed(1)} ${(-L * 0.55).toFixed(1)} ${(side * L).toFixed(1)} ${(-L * 0.15).toFixed(1)} q${(-side * L * 0.45).toFixed(1)} ${(L * 0.45).toFixed(1)} ${(-side * L).toFixed(1)} ${(L * 0.15).toFixed(1)}Z" fill="${k % 2 ? "var(--leaf)" : "var(--leaf2)"}"/>`;
    }
    if (f >= 0.58 && f < BLOOM) {
      const r = 3 + (5 * (f - 0.58)) / (1 - 0.58);
      g += `<ellipse cx="${cx}" cy="${tipY - r * 0.6}" rx="${r * 0.75}" ry="${r}" fill="${petal}" opacity=".85"/><path d="M${cx - r * 0.75} ${tipY} q${r * 0.75} ${-r * 0.9} ${r * 1.5} 0" fill="var(--leaf2)"/>`;
    }
    if (f >= BLOOM) {
      const n = PETALS[idx % PETALS.length],
        R = 14,
        cy = tipY - R * 0.5;
      for (let k = 0; k < n; k++) {
        const a = (k * 360) / n;
        g += `<ellipse cx="${cx}" cy="${cy - R * 0.55}" rx="${R * 0.32}" ry="${R * 0.6}" fill="${petal}" transform="rotate(${a} ${cx} ${cy})"/>`;
      }
      g += `<circle cx="${cx}" cy="${cy}" r="${R * 0.32}" fill="var(--center)"/>`;
    }
  }
  return `<svg viewBox="0 0 100 120" role="img" aria-label="${esc(label)}">${g}</svg>`;
}
function rnd01(a) {
  const x = Math.sin(a * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}
function clumpRows(k) {
  if (k <= 3) return [k];
  if (k <= 8) {
    const a = Math.floor(k / 2);
    return [a, k - a];
  }
  const a = Math.floor(k / 3),
    b = Math.floor((k - a) / 2);
  return [a, b, k - a - b];
}
function miniPlant(x, y, f, i, s) {
  const F = (v) => v.toFixed(1);
  if (f <= 0) return `<ellipse cx="${F(x)}" cy="${F(y)}" rx="${F(3 * s)}" ry="${F(1.9 * s)}" fill="var(--soil-seed)"/>`;
  const h = (8 + 33 * ease(f)) * s,
    sw = (i % 2 ? 1 : -1) * 2.2 * ease(f) * s,
    tx = x + sw,
    ty = y - h;
  let g = `<path d="M${F(x)} ${F(y)} Q${F(x - sw)} ${F(y - h * 0.55)} ${F(tx)} ${F(ty)}" fill="none" stroke="var(--stem)" stroke-width="${F((1 + 1 * f) * s)}" stroke-linecap="round"/>`;
  const leaf = (ly, side, L, c) =>
    `<path d="M${F(x + (tx - x) * 0.3)} ${F(ly)} q${F(side * L * 0.5)} ${F(-L * 0.55)} ${F(side * L)} ${F(-L * 0.15)} q${F(-side * L * 0.45)} ${F(L * 0.45)} ${F(-side * L)} ${F(L * 0.15)}Z" fill="var(${c})"/>`;
  const L = (4 + 5 * f) * s,
    side = i % 2 ? 1 : -1;
  g += leaf(y - h * 0.35, side, L, "--leaf2");
  if (f >= 0.3) g += leaf(y - h * 0.6, -side, L * 0.85, "--leaf");
  if (f >= 0.58 && f < BLOOM) {
    const r = (2 + (3.2 * (f - 0.58)) / (1 - 0.58)) * s;
    g += `<ellipse cx="${F(tx)}" cy="${F(ty - r * 0.6)}" rx="${F(r * 0.75)}" ry="${F(r)}" fill="var(--petal-${(i % 6) + 1})"/>`;
  }
  if (f >= BLOOM) {
    const n = PETALS[i % PETALS.length],
      R = 9.5 * s,
      cy = ty - R * 0.4;
    for (let k = 0; k < n; k++)
      g += `<ellipse cx="${F(tx)}" cy="${F(cy - R * 0.55)}" rx="${F(R * 0.32)}" ry="${F(R * 0.6)}" fill="var(--petal-${(i % 6) + 1})" transform="rotate(${F((k * 360) / n)} ${F(tx)} ${F(cy)})"/>`;
    g += `<circle cx="${F(tx)}" cy="${F(cy)}" r="${F(R * 0.32)}" fill="var(--center)"/>`;
  }
  return g;
}
function grassSVG(n, g) {
  if (g <= 0) return "";
  const F = (v) => v.toFixed(1);
  /* a green layer fades in under the tufts, so a fully grown chapter has no bare dirt */
  let o = `<path d="M8 70 C8 56 26 52 50 52 C74 52 92 56 92 70 C92 86 76 92 50 92 C24 92 8 86 8 70 Z" fill="var(--turf)" opacity="${F(Math.pow(g, 1.6))}"/>`;
  const N = Math.round(10 + 60 * g);
  for (let i = 0; i < N; i++) {
    /* sunflower spacing spreads the tufts evenly over the bed */
    const rr = 0.95 * Math.sqrt((i + 0.5) / N),
      a = i * 2.39996 + rnd01(n * 53 + i) * 0.6;
    const x = 50 + Math.cos(a) * 38 * rr,
      y = 72 + Math.sin(a) * 15 * rr,
      h = (1.5 + 5 * g) * (0.75 + 0.5 * rnd01(n + i * 3));
    const c = i % 2 ? "--leaf" : "--stem";
    o += `<path d="M${F(x - 2)} ${F(y)} Q${F(x - 1.8)} ${F(y - h * 0.6)} ${F(x - 2.8)} ${F(y - h * 0.9)} M${F(x)} ${F(y)} Q${F(x + 0.3)} ${F(y - h * 0.7)} ${F(x + 0.4)} ${F(y - h)} M${F(x + 2)} ${F(y)} Q${F(x + 1.8)} ${F(y - h * 0.6)} ${F(x + 3)} ${F(y - h * 0.85)}" fill="none" stroke="var(${c})" stroke-width="1" stroke-linecap="round"/>`;
  }
  return o;
}
/* fr: growth of each section (0 to 1), or null for a chapter that isn't ready yet */
function plotSVG(n, fr, label) {
  const bed = `<path d="M8 70 C8 56 26 52 50 52 C74 52 92 56 92 70 C92 86 76 92 50 92 C24 92 8 86 8 70 Z" fill="var(--soil)"/>`;
  let g = bed;
  if (!fr) {
    g += [62, 71, 80]
      .map(
        (y) =>
          `<path d="M${22 - (y - 62) * 0.5} ${y} H${78 + (y - 62) * 0.5}" stroke="var(--soil-seed)" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="3 4" opacity=".7"/>`,
      )
      .join("");
  } else {
    if (fr.length) g += grassSVG(n, fr.reduce((a, b) => a + b, 0) / fr.length);
    const rows = clumpRows(fr.length),
      ys = rows.length === 1 ? [76] : rows.length === 2 ? [64, 81] : [60, 71, 83];
    let i = 0;
    rows.forEach((m, r) => {
      const sc = 0.8 + (0.2 * (r + 1)) / rows.length,
        gap = Math.min(20, (rows.length > 1 && r === 0 ? 60 : 70) / Math.max(1, m - 0.4));
      for (let j = 0; j < m; j++, i++) {
        const x = 50 + (j - (m - 1) / 2) * gap + (rnd01(n * 31 + i) - 0.5) * 5,
          y = ys[r] + (rnd01(n * 17 + i * 7) - 0.5) * 4;
        g += miniPlant(x, y, fr[i], i, sc);
      }
    });
    if (fr.length && fr.every((f) => f >= BLOOM)) {
      let p = `<path d="M6 93 H94 M6 97 H94" stroke="var(--pot-shade)" stroke-width="1.4"/>`;
      for (let x = 8; x <= 92; x += 7)
        p += `<path d="M${x - 1.6} 99 V91 l1.6 -2 l1.6 2 V99 Z" fill="var(--pot)" stroke="var(--pot-shade)" stroke-width=".8"/>`;
      g += p;
    }
  }
  g += `<path d="M17 24 V60" stroke="var(--soil-seed)" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="4" y="6" width="26" height="19" rx="3" fill="var(--card)" stroke="var(--soil-seed)" stroke-width="1.6"/>
    <text x="17" y="20.5" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)" font-family="var(--font-mono)">${cn(n)}</text>`;
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${esc(label)}">${g}</svg>`;
}
