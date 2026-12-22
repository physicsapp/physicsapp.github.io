/* What you see: every plant. plantSVG is one plant in a pot. miniPlant, grassSVG and plotSVG are the small ones in the
   whole garden. The flowers themselves are in flowers.js, and the pen and color tools are in sketch.js. */
"use strict";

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
/* Which flower a section grows: chapter n, section i (counting from 0). Each chapter starts somewhere else in the list
   and takes the next ones in order, so no flower repeats inside a chapter and neighbor chapters look different. */
function flowerFor(n, i) {
  const start = Math.floor(((n * 0.618) % 1) * FLOWERS.length);
  return FLOWERS[(start + i) % FLOWERS.length];
}

/* ---------- one plant in a pot ---------- */
const BUD = 0.58 /* the bud shows from here on */,
  SOIL_Y = 86;
const LEAF = [
  [0, 0, 1],
  [0.26, -0.3],
  [0.62, -0.36],
  [1, -0.13, 1],
  [0.7, 0.15],
  [0.32, 0.19],
];
const THIN_LEAF = [
  [0, 0, 1],
  [0.3, -0.17],
  [0.68, -0.21],
  [1, -0.09, 1],
  [0.7, 0.06],
  [0.32, 0.09],
];
/* how far up the stem, which side, when it starts to grow, how long it gets */
const LEAVES = [
  [0.2, 1, 0.12, 26],
  [0.4, -1, 0.26, 25],
  [0.6, 1, 0.42, 19],
  [0.76, -1, 0.56, 13.6],
];
function leafArt(t, x, y, angle, len, side, thin) {
  if (len < 4) return "";
  const at = (p) => place(p, x, y, angle, side * len, len),
    big = len > 14;
  let g = t.shape(at(thin ? THIN_LEAF : LEAF), "leaf", len < 9 ? 0.62 : big ? 1 : 0.8);
  if (len >= 9)
    g += t.line(
      at([
        [0.03, 0],
        [0.45, thin ? -0.05 : -0.1],
        [0.88, thin ? -0.08 : -0.13],
      ]),
      big ? 0.85 : 0.6,
    );
  if (big && !thin)
    g += t.lines(
      [
        [
          [0.3, -0.07],
          [0.42, -0.23],
        ],
        [
          [0.52, -0.11],
          [0.66, -0.27],
        ],
        [
          [0.36, -0.06],
          [0.5, 0.08],
        ],
        [
          [0.58, -0.1],
          [0.72, 0.03],
        ],
      ].map(at),
      0.6,
    );
  return g;
}
/* the long leaves of a tulip or a daffodil, straight from the soil */
function bladeArt(t, side, size, lean) {
  if (size < 0.3) return "";
  const at = (p) => place(p, 50 + side * 1.6, SOIL_Y + 1, side * lean, side * size, size);
  return (
    t.shape(
      at([
        [-0.6, 1, 1],
        [0.6, -16],
        [5.4, -29],
        [13, -40, 1],
        [11.4, -24],
        [7.6, -10],
        [5.4, 1, 1],
      ]),
      "leaf",
      size < 0.4 ? 0.7 : 1,
    ) +
    t.line(
      at([
        [2.6, -1],
        [4.6, -16],
        [9.6, -31],
      ]),
      0.75,
    )
  );
}
/* The parts that never change are drawn once and kept, so the growing animation stays smooth on a phone. */
const KEPT = {};
const keep = (key, make) => KEPT[key] || (KEPT[key] = make());
const potArt = (i) =>
  keep("pot" + (i % 3), () => {
    const t = sketch(61 + (i % 3));
    const pot = [
      [30, 95, 1],
      [31.7, 103],
      [33.4, 111],
      [35, 116.8, 1],
      [42, 117.5],
      [50, 117.7],
      [58, 117.5],
      [65, 116.8, 1],
      [66.6, 111],
      [68.3, 103],
      [70, 95, 1],
      [50, 95.6],
    ];
    const rim = [
      [25.4, 87.2, 1],
      [38, 86.8],
      [50, 87],
      [62, 86.8],
      [74.6, 87.2, 1],
      [74, 91],
      [73, 95.2, 1],
      [50, 95.7],
      [27, 95.2, 1],
      [26, 91],
    ];
    const painted = [
      () =>
        t.line(
          Array.from({ length: 9 }, (_, k) => [33.4 + k * 4.15, k % 2 ? 108.6 : 103.4, 1]),
          1.35,
          "page",
        ),
      () =>
        t.line(
          [
            [32.6, 104],
            [41, 104.8],
            [50, 105],
            [59, 104.8],
            [67.6, 104],
          ],
          1.5,
          "page",
        ) +
        t.line(
          [
            [33.3, 108.4],
            [41, 109.2],
            [50, 109.4],
            [59, 109.2],
            [66.8, 108.4],
          ],
          1,
          "page",
        ),
      () => [36.6, 43.4, 50.2, 57, 63.4].map((x, k) => t.dot(x, 106.2 + (k % 2) * 0.5, 1.5, "page")).join(""),
    ];
    const ground = [
      [31, 119],
      [50, 119.4],
      [80, 118.7],
    ];
    return t.shape(pot, "clay", 1.1) + painted[i % 3]() + t.shape(rim, "clay", 1.1) + t.line(ground, 1, "ground");
  });
const soilArt = () =>
  keep("soil", () => {
    const t = sketch(43);
    return (
      t.shape(
        [
          [29, 89, 1],
          [35, 84.6],
          [43, 83.4],
          [50, 82.4],
          [58, 83.6],
          [65, 84.6],
          [71, 89, 1],
        ],
        "soil",
        0.9,
      ) +
      t.dot(38, 86, 0.6) +
      t.dot(61, 85.6, 0.6) +
      t.dot(56, 85.2, 0.4)
    );
  });
const seedArt = () =>
  keep("seed", () => {
    const t = sketch(47);
    return (
      t.shape(ring(50, 80.6, 5, 8, 3.6), "seed", 0.85) +
      t.line(
        [
          [47.6, 80],
          [50, 78.9],
          [52.6, 79.6],
        ],
        0.5,
      )
    );
  });
const bloomArt = (F) => keep("bloom " + F.name, () => F.draw(sketch(83)));
function budArt(t, F, r) {
  if (F.bud) return F.bud(t, r);
  const at = (p) => place(p, 0, 0, 0, r);
  const petal = [
    [0, -1.75, 1],
    [0.66, -1],
    [0.82, -0.1],
    [0, 0.6],
    [-0.82, -0.1],
    [-0.66, -1],
  ];
  const cup = [
    [-0.98, -0.42, 1],
    [-0.52, 0.02],
    [-0.3, -0.52, 1],
    [0, 0],
    [0.3, -0.52, 1],
    [0.52, 0.02],
    [0.98, -0.42, 1],
    [0.74, 0.6],
    [0, 0.98],
    [-0.74, 0.6],
  ];
  return (
    t.shape(at(petal), F.color, 0.95) +
    t.line(
      at([
        [0, -1.55],
        [-0.3, -0.8],
        [-0.12, -0.1],
      ]),
      0.7,
    ) +
    t.line(
      at([
        [0.12, -1.3],
        [0.42, -0.8],
        [0.36, -0.3],
      ]),
      0.55,
    ) +
    t.shape(at(cup), "leaf", 0.85)
  );
}
const ladybugArt = () =>
  keep("ladybug", () => {
    const t = sketch(53);
    return (
      t.shape(ring(0, 0, 2.5, 8, 2), "red", 0.62, 0.3) +
      t.dot(2.2, 0.5, 1.05) +
      t.dot(-0.8, -0.6, 0.45) +
      t.dot(0.5, 0.6, 0.45) +
      t.line(
        [
          [-2.4, 0],
          [2.2, 0.2],
        ],
        0.4,
      )
    );
  });
const beeArt = () =>
  keep("bee", () => {
    const t = sketch(59);
    const stripes = [
      [
        [-0.9, -2],
        [-1.1, 2],
      ],
      [
        [0.9, -2],
        [0.8, 2],
      ],
    ];
    return (
      '<path d="M5 13q5 -4 1 -7q-4 -2 -3 -4" stroke="var(--art-ground)" stroke-width=".8" stroke-dasharray="1.6 2" stroke-linecap="round" fill="none"/>' +
      t.shape(ring(-0.4, -2.8, 1.7, 7, 2.3), null, 0.5) +
      t.shape(ring(2, -2.6, 1.5, 7, 2.1), null, 0.5) +
      t.shape(ring(0, 0, 3.3, 8, 2.3), "yellow", 0.65, 0.35) +
      t.lines(stripes, 0.85) +
      t.dot(-2.5, -0.3, 0.42)
    );
  });
const put = (art, x, y, size = 1) =>
  `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})${size === 1 ? "" : ` scale(${size.toFixed(3)})`}">${art}</g>`;

/* f: how grown it is, 0 to 1. i: which section, counting from 0. F: which flower, if not the one its section grows. */
function plantSVG(f, i, label, F = flowerFor(CH, i)) {
  f = Math.max(0, Math.min(1, f));
  let g = soilArt();
  if (f <= 0) g += seedArt();
  else {
    const t = sketch(41 + (i % 12) * 7),
      H = 9 + ((F.tall || 54) - 9) * ease(f),
      sway = (i % 2 ? -1 : 1) * 5 * ease(f);
    /* the stem is a gentle curve; at(0) is in the soil and at(1) is the top */
    const from = [50, SOIL_Y + 2],
      bend = [50 - sway * 1.6, SOIL_Y - H * 0.5],
      top = [50 + sway * 0.6, SOIL_Y - H];
    const at = (s) => [0, 1].map((k) => (1 - s) ** 2 * from[k] + 2 * s * (1 - s) * bend[k] + s * s * top[k]);
    const w = 1.1 + 0.95 * f,
      steps = [0, 0.25, 0.5, 0.75, 1],
      edge = (s, out) => [at(s)[0] + out, at(s)[1], s === 0 || s === 1 ? 1 : 0];
    const stem = [
      ...steps.map((s) => edge(s, -w * (1.15 - 0.4 * s))),
      ...steps.map((s) => edge(1 - s, w * (0.75 + 0.4 * s))),
    ];
    g += t.shape(stem, "stem", 0.8, 0.5);
    if (F.leaves === "blade") {
      const size = ease(Math.min(1, f / 0.8));
      g += bladeArt(t, -1, size * 0.94, 7) + bladeArt(t, 1, size * 0.72, 12);
    } else
      for (const [s, side, start, len] of LEAVES) {
        const [x, y] = at(s),
          grown = ease(Math.max(0, Math.min(1, (f - start) / 0.45)));
        g += leafArt(t, x + side * w * 0.8, y, side * (F.leaves ? -38 : -28), len * grown, side, F.leaves === "thin");
      }
    if (f < BUD) {
      const len = 9 + 5 * f;
      g += leafArt(t, top[0], top[1] + 1, 38, len, -1) + leafArt(t, top[0], top[1] + 1, -38, len, 1);
    } else {
      /* the flower opens at the very end of the growing animation */
      const open = f >= BLOOM ? 1 : (f - 0.97) / 0.03;
      if (open <= 0) g += put(budArt(t, F, 5 + (6 * (f - BUD)) / (1 - BUD)), top[0], top[1]);
      else g += put(bloomArt(F), top[0], top[1], 0.5 + 0.5 * ease(open));
    }
    if (f >= BLOOM && F.guest === "bee") g += put(beeArt(), top[0] + (F.name === "bluebells" ? -19 : 25), top[1] - 15);
    if (f >= BLOOM && F.guest === "ladybug") {
      const [x, y] = at(0.2);
      g += F.leaves === "blade" ? put(ladybugArt(), 65, 84.8) : put(ladybugArt(), x + 18, y - 15);
    }
  }
  return `<svg viewBox="10 2 80 119" role="img" aria-label="${esc(label)}">${g}${potArt(i)}</svg>`;
}

/* ---------- the whole garden ---------- */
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
/* the same look with far fewer lines, since these are only a few millimeters tall */
function miniTools(s) {
  const n = (v) => v.toFixed(1),
    tidy = (d) => d.replace(/-?\d+\.\d+/g, (v) => n(+v)),
    pen = `stroke="var(--art-pen)" stroke-width="${n(0.9 * s)}" stroke-linejoin="round" stroke-linecap="round"`;
  const blob = (d, tone) => {
    d = tidy(d);
    return `<path d="${d}" fill="var(--art-page)"/><path d="${d}" fill="var(--art-${tone})" transform="translate(${n(0.7 * s)} ${n(0.5 * s)})"/><path d="${d}" fill="none" ${pen}/>`;
  };
  return {
    blob,
    ball: (x, y, r, tone) =>
      blob(`M${n(x - r)} ${n(y)} a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0 a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`, tone),
    speck: (x, y, r, tone) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="var(--art-${tone})"/>`,
    stalk: (d, tone = "stem", w = 1.5) =>
      `<path d="${tidy(d)}" fill="none" stroke="var(--art-${tone})" stroke-width="${n(w * s)}" stroke-linecap="round"/>`,
  };
}
function miniFlower(m, x, y, r, F) {
  const M = F.mini;
  if (M.draw) return M.draw(x, y, r, m);
  /* every petal in one path, each one round at the end */
  const ringOf = (R, turn) =>
    Array.from({ length: M.petals }, (_, k) => {
      const a = ((k + turn) * 2 * Math.PI) / M.petals,
        dx = Math.sin(a) * R * M.long,
        dy = -Math.cos(a) * R * M.long,
        at = (up, out) => `${(x + dx * up - dy * out).toFixed(1)} ${(y + dy * up + dx * out).toFixed(1)}`,
        W = M.wide;
      return `M${at(0, 0)}C${at(0.35, 1.5 * W)} ${at(1.06, 1.1 * W)} ${at(1, 0)} ${at(1.06, -1.1 * W)} ${at(0.35, -1.5 * W)} ${at(0, 0)}`;
    }).join("");
  return (
    (M.back ? m.blob(ringOf(r * 1.08, 0.5), M.back) : "") +
    m.blob(ringOf(r, 0), F.color) +
    m.ball(x, y, r * (M.eyeSize || 0.32), M.eye || "center") +
    (M.pupil ? m.speck(x, y, r * 0.2, M.pupil) : "")
  );
}
function miniPlant(x, y, f, i, s, F) {
  const m = miniTools(s);
  if (f <= 0) return m.ball(x, y - 0.6 * s, 2.2 * s, "seed");
  const low = (F.mini && F.mini.low) || 1,
    h = (8 + 33 * ease(f)) * s * (f >= BLOOM ? low : 1),
    sw = (i % 2 ? 1 : -1) * 2.2 * ease(f) * s,
    tx = x + sw,
    ty = y - h,
    side = i % 2 ? 1 : -1;
  const stem = `M${x.toFixed(1)} ${y.toFixed(1)} Q${(x - sw).toFixed(1)} ${(y - h * 0.55).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`;
  const leaf = (up, way, L) => {
    const lx = x + (tx - x) * 0.3,
      ly = y - h * up,
      a = way * L;
    return m.blob(
      `M${lx.toFixed(1)} ${ly.toFixed(1)}q${a * 0.4} ${-L * 0.72} ${a * 1.05} ${-L * 0.42}q${-a * 0.3} ${L * 0.72} ${-a * 1.05} ${L * 0.42}Z`,
      "leaf",
    );
  };
  const tipLeaf = (way) =>
    m.blob(
      `M${tx.toFixed(1)} ${ty.toFixed(1)}q${way * 1.2 * s} ${-3.6 * s} ${way * 4.6 * s} ${-3.2 * s}q${-way * 0.8 * s} ${3.4 * s} ${-way * 4.6 * s} ${3.2 * s}Z`,
      "leaf",
    );
  const L = (5.4 + 5.6 * f) * s;
  let g = m.stalk(stem, "pen", 2.6) + m.stalk(stem, "stem", 1.3) + leaf(0.25, side, L);
  if (f >= 0.3) g += leaf(0.48, -side, L * 0.86);
  if (f >= BLOOM) return g + miniFlower(m, tx, ty, 9 * s, F);
  if (f >= BUD) {
    const r = (2.4 + (2.6 * (f - BUD)) / (1 - BUD)) * s;
    return (
      g +
      m.blob(
        `M${tx.toFixed(1)} ${(ty + r * 0.6).toFixed(1)}q${-r * 1.7} ${-r * 0.9} 0.0 ${-r * 2.5}q${r * 1.7} ${r * 1.6} 0.0 ${r * 2.5}Z`,
        F.color,
      )
    );
  }
  /* two young leaves at the top */
  return g + tipLeaf(-1) + tipLeaf(1);
}
const BED = [
  [8, 71],
  [12, 60.5],
  [28, 54],
  [50, 52],
  [72, 54],
  [88, 60.5],
  [92, 71],
  [87, 83],
  [72, 90],
  [50, 92],
  [28, 90],
  [13, 83],
];
function grassSVG(n, g) {
  if (g <= 0) return "";
  const F = (v) => v.toFixed(1);
  /* a green layer fades in under the tufts, so a fully grown chapter has no bare dirt */
  let o = `<g opacity="${F(Math.pow(g, 1.6))}">${sketch(n + 5).fill(BED, "turf", 0)}</g>`;
  const N = Math.round(8 + 40 * g),
    tufts = ["", ""];
  for (let i = 0; i < N; i++) {
    /* sunflower spacing spreads the tufts evenly over the bed */
    const rr = 0.93 * Math.sqrt((i + 0.5) / N),
      a = i * 2.39996 + rnd01(n * 53 + i) * 0.6;
    const x = 50 + Math.cos(a) * 38 * rr,
      y = 72.5 + Math.sin(a) * 16 * rr,
      h = (1.8 + 4.4 * g) * (0.75 + 0.5 * rnd01(n + i * 3));
    tufts[i % 2] +=
      `M${F(x - 1.7)} ${F(y)}l-1 ${F(-h * 0.8)}M${F(x)} ${F(y)}l.3 ${F(-h)}M${F(x + 1.7)} ${F(y)}l1.2 ${F(-h * 0.78)}`;
  }
  return (
    o +
    tufts
      .map(
        (d, k) =>
          `<path d="${d}" fill="none" stroke="var(--art-${k ? "leaf" : "stem"})" stroke-width="1.1" stroke-linecap="round"/>`,
      )
      .join("")
  );
}
/* the little white fence a chapter gets when every plant is in bloom */
const fenceArt = () =>
  keep("fence", () => {
    const m = miniTools(1);
    let p = m.blob("M4.0 92.4h92v1.9h-92Z", "white") + m.blob("M4.0 96.2h92v1.9h-92Z", "white");
    for (let x = 7; x <= 94; x += 7.2) p += m.blob(`M${x - 1.8} 99.4v-9.0l1.8 -2.2l1.8 2.2v9.0Z`, "white");
    return p;
  });
/* the chapter number, on a small sign at the front corner so it never hides a flower */
const signArt = (n) => {
  const t = sketch(n + 11),
    post = [
      [14, 78],
      [14.2, 93],
    ];
  const board = [
    [1.8, 64.4, 1],
    [14, 63.8],
    [26.2, 64.4, 1],
    [26.6, 72],
    [26, 80.4, 1],
    [14, 81],
    [2.2, 80.4, 1],
    [1.6, 72],
  ];
  return (
    t.line(post, 3.4) +
    t.line(post, 1.6, "wood") +
    t.shape(board, "wood", 1.2) +
    `<text x="14.4" y="77.2" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--art-pen)" font-family="var(--font-mono)">${cn(n)}</text>`
  );
};
/* fr: growth of each section (0 to 1), or null for a chapter that isn't ready yet */
function plotSVG(n, fr, label) {
  const art = keep(`plot ${n} ${fr ? fr.map((f) => f.toFixed(3)) : "soon"}`, () => {
    let g = sketch(n + 3).shape(BED, "soil", 1.2, 0.8);
    if (!fr) {
      const rows = [62, 71, 80].map((y) => `M${22 - (y - 62) * 0.5} ${y}H${78 + (y - 62) * 0.5}`).join("");
      g += `<path d="${rows}" stroke="var(--art-seed)" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="3 4" opacity=".7"/>`;
    } else {
      if (fr.length) g += grassSVG(n, fr.reduce((a, b) => a + b, 0) / fr.length);
      const rows = clumpRows(fr.length),
        ys = rows.length === 1 ? [76] : rows.length === 2 ? [64, 81] : [60, 71, 83];
      let i = 0;
      rows.forEach((m, r) => {
        const sc = 0.8 + (0.2 * (r + 1)) / rows.length,
          gap = Math.min(25, (rows.length > 1 && r === 0 ? 60 : 68) / Math.max(1, m - 0.4)),
          /* rows are staggered, so a flower in front never stands right in front of another */
          shift = rows.length > 1 ? ((r % 2 ? 1 : -1) * gap) / 4 : 0;
        for (let j = 0; j < m; j++, i++) {
          const x = 50 + shift + (j - (m - 1) / 2) * gap + (rnd01(n * 31 + i) - 0.5) * 3,
            y = ys[r] + (rnd01(n * 17 + i * 7) - 0.5) * 4;
          g += miniPlant(x, y, fr[i], i, sc, flowerFor(n, i));
        }
      });
      if (fr.length && fr.every((f) => f >= BLOOM)) g += fenceArt();
    }
    return g + signArt(n);
  });
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${esc(label)}">${art}</svg>`;
}
