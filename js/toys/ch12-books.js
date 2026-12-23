/* Chapter 12: Book stack
   What you see, and where it is in this file:
   TOYS.books: its name, the names of its parts, and its messages
   BOOKS_SHELF: every book, with its size and mass
   booksArt: how the books, the cat, the stool, the desk and the crane are drawn
   booksToy: the toy itself, drawn part by part as plants bloom
   booksQuestions: the minigame's questions and answers
   booksAnimation: the minigame's animation
   booksFree: free stacking, which opens after the three questions
   TOYS.books.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.books = {
  eyebrow: "The library",
  thing: "book stack",
  parts: ["stool", "textbooks", "standing book", "cat"],
  svg: booksToy,
  route: "stack",
  ready: "Your book stack is ready",
  readyText: "Answer three questions, then see how many books you can stack.",
  go: "Go to the library",
  count: (n, t) => `${n} of ${t} book stack parts`,
  wait: "Each plant that blooms adds a part. When all four bloom, you can stack.",
};

/* ---------- the books ----------
   n: the title, L: how long the spine is and T: how thick the book is (cm), m: mass (kg), c: color.
   Every book is 20 cm deep, from the spine to the edge of the pages. */
const BOOKS_DEEP = 20;
const BOOKS_SHELF = [
  { n: "PHYSICS", L: 25, T: 6, m: 3, c: "purple" },
  { n: "BIOLOGY", L: 24, T: 6, m: 3, c: "leaf" },
  { n: "CALCULUS", L: 24, T: 5, m: 2.5, c: "coral" },
  { n: "CHEMISTRY", L: 25, T: 5, m: 2.5, c: "teal" },
  { n: "HISTORY", L: 22, T: 5, m: 2, c: "clay" },
  { n: "MECHANICS", L: 23, T: 4, m: 2, c: "sky" },
  { n: "ASTRONOMY", L: 24, T: 4, m: 2, c: "lavender" },
  { n: "OPTICS", L: 20, T: 4, m: 1.5, c: "yellow" },
  { n: "ALGEBRA", L: 21, T: 4, m: 1.5, c: "pink" },
  { n: "FLUIDS", L: 19, T: 4, m: 1.5, c: "blue" },
  { n: "STATICS", L: 20, T: 3, m: 1, c: "orange" },
  { n: "GEOMETRY", L: 21, T: 3, m: 1, c: "lilac" },
  { n: "WAVES", L: 18, T: 3, m: 1, c: "teal" },
  { n: "ATOMS", L: 17, T: 3, m: 1, c: "red" },
  { n: "POETRY", L: 18, T: 3, m: 0.5, c: "blush" },
  { n: "LOGIC", L: 18, T: 3, m: 0.5, c: "cream" },
];
const bookNamed = (n) => BOOKS_SHELF.find((b) => b.n === n);

/* ---------- drawings ---------- */
const booksBox = (x0, y0, x1, y1, r = 2) =>
  sketch.corners(
    [
      [x0, y0],
      [x1, y0],
      [x1, y1],
      [x0, y1],
    ],
    r,
  );
/* Hand lettering: the pen strokes of each letter and digit, about 4 wide and 6 tall around (0, 0). A 1 after x, y is a sharp corner.
   The first number is how much room it takes in a word. */
const BOOKS_PEN = {
  A: [
    5,
    [
      [-1.9, 3],
      [0, -3, 1],
      [1.9, 3],
    ],
    [
      [-1.2, 1.1],
      [1.2, 1.1],
    ],
  ],
  B: [
    4.8,
    [
      [-1.5, -3, 1],
      [-1.5, 3, 1],
    ],
    [
      [-1.5, -3, 1],
      [0.8, -2.8],
      [1.2, -1.6],
      [0.5, -0.3],
      [-1.4, -0.1, 1],
      [1, 0.1],
      [1.7, 1.5],
      [0.8, 2.9],
      [-1.5, 3, 1],
    ],
  ],
  C: [
    4.7,
    [
      [1.6, -2.1],
      [0, -3],
      [-1.6, -1.5],
      [-1.7, 1.4],
      [0, 3],
      [1.7, 2.1],
    ],
  ],
  D: [
    4.9,
    [
      [-1.6, -3, 1],
      [-1.6, 3, 1],
    ],
    [
      [-1.6, -3, 1],
      [0.6, -2.7],
      [1.7, -0.9],
      [1.6, 1.2],
      [0.4, 2.8],
      [-1.6, 3, 1],
    ],
  ],
  E: [
    4.4,
    [
      [1.4, -3, 1],
      [-1.4, -3, 1],
      [-1.4, 3, 1],
      [1.5, 3, 1],
    ],
    [
      [-1.4, -0.1],
      [0.9, -0.1],
    ],
  ],
  F: [
    4.3,
    [
      [1.5, -3, 1],
      [-1.4, -3, 1],
      [-1.4, 3],
    ],
    [
      [-1.4, -0.1],
      [0.9, -0.1],
    ],
  ],
  G: [
    4.9,
    [
      [1.6, -2.1],
      [0, -3],
      [-1.6, -1.5],
      [-1.6, 1.5],
      [0, 3],
      [1.6, 2.1],
      [1.6, 0.4, 1],
      [0.3, 0.4],
    ],
  ],
  H: [
    4.8,
    [
      [-1.6, -3],
      [-1.6, 3],
    ],
    [
      [1.6, -3],
      [1.6, 3],
    ],
    [
      [-1.6, 0],
      [1.6, 0],
    ],
  ],
  I: [
    2.4,
    [
      [0, -3],
      [0, 3],
    ],
  ],
  L: [
    4.2,
    [
      [-1.2, -3],
      [-1.2, 3, 1],
      [1.5, 3],
    ],
  ],
  M: [
    5.8,
    [
      [-2.1, 3],
      [-1.9, -3, 1],
      [0, 0.8, 1],
      [1.9, -3, 1],
      [2.1, 3],
    ],
  ],
  N: [
    4.9,
    [
      [-1.6, 3],
      [-1.6, -3, 1],
      [1.6, 3, 1],
      [1.6, -3],
    ],
  ],
  O: [
    5,
    [
      [0, -3],
      [1.7, -1.5],
      [1.7, 1.5],
      [0, 3],
      [-1.7, 1.5],
      [-1.7, -1.5],
      [0, -3],
    ],
  ],
  P: [
    4.6,
    [
      [-1.4, 3],
      [-1.4, -3, 1],
      [0.8, -2.8],
      [1.6, -1.4],
      [0.8, 0.1],
      [-1.3, 0.2],
    ],
  ],
  Q: [
    5.1,
    [
      [0, -3],
      [1.7, -1.5],
      [1.7, 1.5],
      [0, 3],
      [-1.7, 1.5],
      [-1.7, -1.5],
      [0, -3],
    ],
    [
      [0.5, 1.4],
      [2, 3.3],
    ],
  ],
  R: [
    4.8,
    [
      [-1.5, 3],
      [-1.5, -3, 1],
      [0.8, -2.8],
      [1.5, -1.5],
      [0.7, -0.1],
      [-1.4, 0, 1],
    ],
    [
      [0.1, 0.1],
      [1.7, 3],
    ],
  ],
  S: [
    4.6,
    [
      [1.5, -2.2],
      [0, -3],
      [-1.5, -1.8],
      [-0.6, -0.4],
      [0.8, 0.4],
      [1.6, 1.7],
      [0, 3],
      [-1.6, 2.1],
    ],
  ],
  T: [
    4.7,
    [
      [-1.8, -3],
      [1.8, -3],
    ],
    [
      [0, -3],
      [0, 3],
    ],
  ],
  U: [
    4.8,
    [
      [-1.6, -3],
      [-1.6, 1.3],
      [0, 3],
      [1.6, 1.3],
      [1.6, -3],
    ],
  ],
  V: [
    4.8,
    [
      [-1.8, -3],
      [0, 3, 1],
      [1.8, -3],
    ],
  ],
  W: [
    6.2,
    [
      [-2.4, -3],
      [-1.2, 3, 1],
      [0, -1, 1],
      [1.2, 3, 1],
      [2.4, -3],
    ],
  ],
  X: [
    4.7,
    [
      [-1.6, -3],
      [1.6, 3],
    ],
    [
      [1.6, -3],
      [-1.6, 3],
    ],
  ],
  Y: [
    4.7,
    [
      [-1.7, -3],
      [0, 0, 1],
      [1.7, -3],
    ],
    [
      [0, 0],
      [0, 3],
    ],
  ],
  k: [
    3.7,
    [
      [-1, -2.8],
      [-1, 3],
    ],
    [
      [1.1, -0.4],
      [-0.9, 1.3, 1],
      [1.2, 3],
    ],
  ],
  g: [
    3.8,
    [
      [1, 0],
      [-0.3, -0.6],
      [-1.2, 0.9],
      [-0.3, 2.3],
      [1, 1.5],
    ],
    [
      [1, -0.5, 1],
      [1, 3.6],
      [-0.2, 4.7],
      [-1.2, 4],
    ],
  ],
  0: [
    4.3,
    [
      [0, -3],
      [1.6, -1.2],
      [1.5, 1.4],
      [0, 3],
      [-1.5, 1.4],
      [-1.6, -1.2],
      [0, -3],
    ],
  ],
  1: [
    3.1,
    [
      [-1, -1.8],
      [0.5, -3, 1],
      [0.4, 3],
    ],
  ],
  2: [
    4.4,
    [
      [-1.6, -1.7],
      [0, -3],
      [1.6, -1.6],
      [0.8, 0.3],
      [-1.7, 2.9, 1],
      [1.8, 2.8],
    ],
  ],
  3: [
    4.3,
    [
      [-1.5, -2.9, 1],
      [1.5, -2.8, 1],
      [-0.3, -0.6, 1],
      [1.5, 0.5],
      [1.2, 2.4],
      [-0.2, 3],
      [-1.6, 2.3],
    ],
  ],
  4: [
    4.5,
    [
      [0.6, -3, 1],
      [-1.8, 1, 1],
      [1.9, 1],
    ],
    [
      [0.8, -0.8],
      [0.8, 3],
    ],
  ],
  5: [
    4.3,
    [
      [1.5, -3, 1],
      [-1.2, -3, 1],
      [-1.4, -0.5],
      [0.4, -0.8],
      [1.6, 0.8],
      [0.8, 2.7],
      [-1.5, 2.6],
    ],
  ],
  6: [
    4.3,
    [
      [1.1, -2.9],
      [-0.8, -1.2],
      [-1.5, 1],
      [0, 3],
      [1.6, 1.4],
      [0.3, -0.3],
      [-1.3, 0.9],
    ],
  ],
  7: [
    4.2,
    [
      [-1.6, -2.9, 1],
      [1.7, -2.9, 1],
      [-0.3, 3],
    ],
  ],
  8: [
    4.4,
    [
      [0.1, -0.2],
      [-1.3, -1.6],
      [0, -3],
      [1.4, -1.6],
      [0.1, -0.2],
      [-1.6, 1.5],
      [0, 3.1],
      [1.7, 1.5],
      [0.1, -0.2],
    ],
  ],
  9: [
    4.3,
    [
      [1.4, -1.4],
      [0, 0],
      [-1.4, -1.4],
      [0, -3],
      [1.4, -1.5],
      [1.2, 0.7],
      [-0.2, 3],
    ],
  ],
  ".": [
    1.9,
    [
      [-0.1, 2.7],
      [0.1, 3],
    ],
  ],
  Σ: [
    4.6,
    [
      [1.6, -2.2],
      [1.5, -3, 1],
      [-1.6, -3, 1],
      [0.3, 0, 1],
      [-1.6, 3, 1],
      [1.6, 3, 1],
      [1.7, 2.2],
    ],
  ],
  τ: [
    4.4,
    [
      [-1.6, -1.4],
      [1.7, -1.7],
    ],
    [
      [0.1, -1.5],
      [0, 1.6],
      [0.6, 2.8],
      [1.4, 2.4],
    ],
  ],
  "=": [
    4.8,
    [
      [-1.5, -0.9],
      [1.5, -1],
    ],
    [
      [-1.5, 1],
      [1.5, 0.9],
    ],
  ],
  "?": [
    4.3,
    [
      [-1.4, -1.8],
      [0, -3],
      [1.5, -1.7],
      [0.3, 0],
      [0.1, 1.2],
    ],
    [
      [0, 2.8],
      [0.1, 3],
    ],
  ],
  " ": [2.2],
};
const booksWordWide = (s, size = 1) => [...s].reduce((w, c) => w + BOOKS_PEN[c][0], 0) * size;
/* a word centered on (x, y). size 1 is 6 tall. turn: degrees. */
function booksWord(t, s, x, y, size = 1, w = 1, turn = 0, tone = "pen") {
  let at = -booksWordWide(s) / 2;
  const lines = [];
  for (const c of s) {
    const [wide, ...strokes] = BOOKS_PEN[c];
    for (const l of strokes)
      lines.push(
        sketch.place(
          l.map(([u, v, k]) => [u + at + wide / 2, v, k]),
          x,
          y,
          turn,
          size,
        ),
      );
    at += wide;
  }
  /* one path for the whole word keeps the picture light */
  const d = lines.map((l) => /d="([^"]+)"/.exec(t.line(l, w * size))[1]).join("");
  return `<path d="${d}" fill="none" stroke="var(--art-${tone})" stroke-width="${(w * size * 1.03).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const booksArt = {
  /* A book lying down, seen from the spine, around (0, 0). u: drawing units per cm.
     label: true shows the mass, false shows nothing, and a word like "12" or "?" shows that. */
  flat(b, u, seed, label = true) {
    const t = sketch(seed),
      w = (b.L * u) / 2,
      h = (b.T * u) / 2,
      kg = label === true ? String(b.m) : label,
      s = Math.min(1, (2 * h - 3.4) / 6.6),
      unit = label === true ? "kg" : "",
      tag = label ? booksWordWide(kg + unit, s * 0.92) + (unit ? 1.6 * s : 0) + 4.4 : 0,
      left = -w + 7.4,
      right = w - (label ? tag + 7 : 5),
      room = right - left,
      size = Math.min(s, (room - 2) / booksWordWide(b.n));
    let g = t.shape(booksBox(-w, -h, w, h, 2.6), b.c, 1.15);
    g += t.lines(
      [
        [
          [-w + 3.6, -h + 0.6],
          [-w + 3.8, h - 0.6],
        ],
        [
          [-w + 5.7, -h + 0.6],
          [-w + 5.6, h - 0.6],
        ],
      ],
      0.75,
    );
    g += booksWord(t, b.n, (left + right) / 2, 0, size, 1.05);
    if (label) {
      const x = w - 4 - tag / 2,
        nw = booksWordWide(kg, s * 0.92),
        gw = unit ? booksWordWide(unit, s * 0.92) + 1.6 * s : 0,
        thin = 2 * h < 11,
        edge = thin ? 1.3 : 1.9,
        patch = booksBox(x - tag / 2, -h + edge, x + tag / 2, h - edge, 1.5);
      g +=
        (thin ? t.fill(patch, "page", 0) : t.shape(patch, "page", 0.75, 0)) +
        booksWord(t, kg, x - gw / 2, 0, s * 0.92, 1.15) +
        (unit ? booksWord(t, unit, x + (nw + 1.6 * s) / 2, thin ? -0.5 : 0, s * (thin ? 0.8 : 0.92), 0.85) : "");
    }
    return g;
  },
  /* The same book standing up. Its title reads from the top down, like on a shelf, and its mass is level. */
  up(b, u, seed, label = true) {
    const t = sketch(seed),
      w = (b.T * u) / 2,
      h = (b.L * u) / 2,
      kg = label === true ? String(b.m) : label || "",
      unit = label === true ? "kg" : "",
      s = Math.min(1, (2 * w - 3.4) / 6.6),
      n = kg ? Math.min(0.95, (2 * w - 4.6) / booksWordWide(kg)) : 0,
      gs = Math.min(0.8, (2 * w - 4.6) / booksWordWide("kg")),
      tag = kg ? n * 6 + (unit ? gs * 7.4 + 4.6 : 3.8) : 0,
      top = -h + 7.4,
      bottom = h - (label ? tag + 6 : 5),
      size = Math.min(s, (bottom - top - 2) / booksWordWide(b.n));
    let g = t.shape(booksBox(-w, -h, w, h, 2.6), b.c, 1.15);
    g += t.lines(
      [
        [
          [-w + 0.6, -h + 3.6],
          [w - 0.6, -h + 3.8],
        ],
        [
          [-w + 0.6, -h + 5.7],
          [w - 0.6, -h + 5.6],
        ],
      ],
      0.75,
    );
    g += booksWord(t, b.n, 0, (top + bottom) / 2, size, 1.05, 90);
    if (label) {
      const y = h - 3.4 - tag / 2;
      g +=
        t.shape(booksBox(-w + 1.7, y - tag / 2, w - 1.7, y + tag / 2, 1.5), "page", 0.75, 0) +
        booksWord(t, kg, 0, unit ? y - tag / 2 + 2 + n * 3 : y, n, 1.15) +
        (unit ? booksWord(t, unit, 0, y + tag / 2 - 2.6 - gs * 4.1, gs, 0.9) : "");
    }
    return g;
  },
  /* a wooden stool with its seat's top middle at (x, y). wide: the seat, tall: down to the floor. */
  stool(t, x, y, wide, tall, seat = 8) {
    const w = wide / 2,
      leg = (s) => sketch.beam([x + s * w * 0.72, y + seat - 1], [x + s * w * 0.9, y + tall], 5.4);
    return (
      t.shape(sketch.beam([x - w * 0.8, y + tall * 0.66], [x + w * 0.8, y + tall * 0.66], 3.8), "wood", 0.95) +
      t.shape(leg(-1), "wood", 1.1) +
      t.shape(leg(1), "wood", 1.1) +
      t.shape(booksBox(x - w, y, x + w, y + seat, 3), "wood", 1.2) +
      t.lines(
        [
          [
            [x - w * 0.7, y + seat * 0.52],
            [x - w * 0.2, y + seat * 0.5],
          ],
          [
            [x + w * 0.1, y + seat * 0.62],
            [x + w * 0.66, y + seat * 0.6],
          ],
        ],
        0.7,
      )
    );
  },
  /* The cat from the elevator, sitting with its feet at (x, y). arm: "push" or "lift". */
  cat(t, x, y, s = 1, arm = "") {
    const P = (p) => p.map(([u, v, k]) => [x + (u - 56) * s, y + (v - 136.8) * s, k]),
      tail = P(
        arm
          ? [
              [52, 134.6],
              [47, 133],
              [46.6, 127],
              [48.4, 125],
            ]
          : [
              [60.6, 134.6],
              [65, 133],
              [65, 127],
              [63.6, 125],
            ],
      ),
      limb = (p) => t.line(p, 5.4 * s) + t.line(p, 3.2 * s, "orange");
    const [a, b] = P([
      [53.2, 115],
      [58.8, 115],
    ]);
    return (
      t.line(tail, 2.7 * s) +
      t.line(tail, 1.2 * s, "orange") +
      (arm === "lift"
        ? limb(
            P([
              [52, 126],
              [45.4, 122],
              [43.6, 113],
            ]),
          )
        : "") +
      t.shape(
        P([
          [51, 136.4, 1],
          [50, 129],
          [51.6, 121.6],
          [56, 119],
          [60.4, 121.6],
          [62, 129],
          [61, 136.4, 1],
          [56, 137],
        ]),
        "orange",
        1,
      ) +
      t.line(
        P([
          [56, 131],
          [56, 136],
        ]),
        0.7,
      ) +
      t.shape(
        P([
          [49.4, 107.4, 1],
          [53, 110.4],
          [59, 110.4],
          [62.6, 107.4, 1],
          [63.6, 115],
          [61.6, 120],
          [56, 121.8],
          [50.4, 120],
          [48.4, 115],
        ]),
        "orange",
        1.05,
      ) +
      t.dot(a[0], a[1], 0.95 * s) +
      t.dot(b[0], b[1], 0.95 * s) +
      t.line(
        P([
          [54.4, 117.6],
          [55.3, 118.5],
          [56, 117.6],
          [56.7, 118.5],
          [57.6, 117.6],
        ]),
        0.65,
      ) +
      t.lines(
        [
          P([
            [55, 110.8],
            [55, 112.4],
          ]),
          P([
            [57, 110.8],
            [57, 112.4],
          ]),
        ],
        0.65,
      ) +
      (arm === "push"
        ? limb(
            P([
              [58.6, 127],
              [65, 126],
              [71.4, 126.6],
            ]),
          )
        : "")
    );
  },
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. have = false gives the dashed outline
   of a part that isn't earned yet. The stack would really stand: booksJoints says so, with the cat as heavy as a 4 kg book. */
const BOOKS_TOY = {
  u: 2.35 /* drawing units per cm */,
  x: 60,
  y: 130 /* the top of the stool */,
  tower: [
    ["CALCULUS", 0, -4.4],
    ["OPTICS", 0, 5.8],
    ["HISTORY", 1, -2],
    ["MECHANICS", 0, 4],
  ],
  cat: [4, -4.2],
};
function booksToy(have, label) {
  const [stool, flat, up, cat] = have,
    { u, x, y, tower } = BOOKS_TOY,
    at = [];
  let top = y;
  tower.forEach(([n, stand, dx]) => {
    const b = bookNamed(n),
      h = (stand ? b.L : b.T) * u,
      w = (stand ? b.T : b.L) * u;
    at.push({
      b,
      stand,
      cx: x + dx * u,
      cy: top - h / 2,
      box: booksBox(x + dx * u - w / 2, top - h, x + dx * u + w / 2, top, 2.4),
    });
    top -= h;
  });
  const t = sketch(1201),
    draw = (list, on) =>
      list
        .map((q, i) =>
          on
            ? `<g transform="translate(${q.cx.toFixed(1)} ${q.cy.toFixed(1)})">${booksArt[q.stand ? "up" : "flat"](q.b, u, 1211 + i * 31 + q.stand * 7, q.stand ? "12" : false)}</g>`
            : t.missing(q.box),
        )
        .join("");
  const floor = t.line(
      [
        [1, 168.6],
        [40, 168],
        [80, 169],
        [119, 168.4],
      ],
      1.15,
      "ground",
    ),
    cx = x + BOOKS_TOY.cat[1] * u,
    kt = sketch(337);
  return toyPicture(
    [
      (stool
        ? booksArt.stool(sketch(1203), x, y, 24 * u, 38)
        : t.missing(booksBox(x - 12 * u, y, x + 12 * u, y + 8, 3)) +
          t.missing(
            [
              [x - 9 * u, y + 8],
              [x - 11 * u, y + 38],
            ],
            false,
          ) +
          t.missing(
            [
              [x + 9 * u, y + 8],
              [x + 11 * u, y + 38],
            ],
            false,
          )) + floor,
      draw(
        at.filter((q) => !q.stand),
        flat,
      ),
      draw(
        at.filter((q) => q.stand),
        up,
      ),
      cat
        ? booksArt.cat(kt, cx, top)
        : t.missing(sketch.ring(cx, top - 21, 8, 10)) + t.missing(booksBox(cx - 6, top - 14, cx + 6, top, 5)),
      have.every(Boolean) &&
        sketch(1207).lines(
          [
            [
              [13, 62],
              [8.6, 69],
              [8.6, 77],
              [13, 84],
            ],
            [
              [19, 66],
              [16, 70.6],
              [16, 75.4],
              [19, 80],
            ],
            [
              [107, 62],
              [111.4, 69],
              [111.4, 77],
              [107, 84],
            ],
            [
              [101, 66],
              [104, 70.6],
              [104, 75.4],
              [101, 80],
            ],
          ],
          1.15,
          "ground",
        ),
    ],
    label,
  );
}

/* ---------- physics ----------
   parts: from the bottom up, {w: how wide, x: where its middle is, m: mass}. The first one is what everything stands on.
   A stack stands only if this is true at every joint: the center of mass of everything above the joint is over the strip where the
   two books touch. One entry per joint, from the top joint down: j: how many books are under it, a and b: the ends of the strip,
   cm: the center of mass of everything above, up: how many books are above, spare: how far cm is from the nearest end (cm). */
function booksJoints(parts) {
  const out = [];
  let mass = 0,
    sum = 0;
  for (let j = parts.length - 2; j >= 0; j--) {
    const up = parts[j + 1],
      low = parts[j];
    mass += up.m;
    sum += up.m * up.x;
    const a = Math.max(low.x - low.w / 2, up.x - up.w / 2),
      b = Math.min(low.x + low.w / 2, up.x + up.w / 2),
      cm = sum / mass;
    out.push({ j, a, b, cm, mass, up: parts.length - 1 - j, spare: Math.min(cm - a, b - cm) });
  }
  return out;
}

/* ---------- the three questions ----------
   g = 10 m/s². All three show the real answer and the student's.
   Mission 0 (12.1): the cat pushes a flat book, with a second one standing on it, off the right edge of the desk. They tip when
     their center of mass reaches the edge, so the flat book can stick out as far as x_CM measured from its right end.
   Mission 1 (12.2): a flat book lies across a prism like a seesaw, off center, with a book standing on its right side. Pick the
     mass that balances them from the left: m d = M s + m1 r1.
   Mission 2 (12.3, 12.4): n books on top of one that lies flat or stands up. Predict the stress F/A on the bottom book. At the end
     the books come off and it springs back.
   Tolerance 3% of the right answer. booksNewMission redraws until every wrong choice misses by at least 2.5 tolerances, every pair of
   choices differs by at least 6%, and in mission 1 every wrong book really tips it. */
const BOOKS_MISSIONS = ["Cat on the desk", "Save the stack", "The bottom book"],
  BOOKS_G = 10;
const booksTolerance = (m) => 0.03 * m.ans;
function booksQuestions(k) {
  const num = (x) => fmtNum(round3(x));
  const finish = (m, ch, unit) => {
    ch.forEach((c) => {
      c.v = round3(c.v);
      c.t = `${fmtNum(c.v)} ${unit}`;
    });
    return { kind: k, ...m, ans: ch[0].v, choices: dedupe(ch) };
  };
  if (k === 0) {
    const M = pickOne([1.5, 2, 2.5, 3]),
      L = pickOne([20, 22, 24, 26, 28]),
      m = pickOne([0.5, 1, 1.5, 2]),
      d = pickOne([3, 4, 5, 6]),
      x = (M * (L / 2) + m * d) / (M + m);
    const ch = [
      { v: x, ok: true },
      {
        v: L / 2,
        fb: "That's the middle of the flat book, where it would tip if it were alone. The standing book moves the center of mass to the right.",
      },
      {
        v: (L / 2 + d) / 2,
        fb: "That's the plain average of the two positions. The heavier book counts for more, so multiply each position by its mass first.",
      },
      {
        v: L - x,
        fb: "That's how far the center of mass is from the left end. The part that sticks out is measured from the right end.",
      },
    ];
    return finish(
      {
        M,
        L,
        m,
        d,
        x,
        q: `Your cat is pushing your books off the desk. The flat one is \\(${M}\\ \\text{kg}\\) and \\(${L}\\ \\text{cm}\\) long. A \\(${m}\\ \\text{kg}\\) book stands on it, with its middle \\(${d}\\ \\text{cm}\\) from the right end. How far past the edge of the desk does the flat book stick out when they tip?`,
        work: `\\begin{aligned}x_\\text{CM}&=\\frac{m_1x_1+m_2x_2}{m_1+m_2}\\\\&=\\frac{${M}(${L / 2})+${m}(${d})}{${M}+${m}}\\\\&=${num(x)}\\ \\text{cm}\\end{aligned}`,
        after: `Both positions are measured from the right end of the flat book. The books tip when their center of mass reaches the edge of the desk, because past it nothing underneath can balance gravity's torque. Try it with two of your own textbooks.`,
      },
      ch,
      "cm",
    );
  }
  if (k === 1) {
    const M = pickOne([1, 1.5, 2, 2.5]),
      s = pickOne([2, 3, 4]),
      m1 = pickOne([0.5, 1, 1.5, 2]),
      r1 = pickOne([8, 9, 10, 12]),
      d = pickOne([4, 5, 6, 7, 8]),
      m = (M * s + m1 * r1) / d;
    if (m * 2 !== Math.round(m * 2) || m > 4) return null;
    const ch = [
      { v: m, ok: true },
      {
        v: (m1 * r1) / d,
        fb: `That balances the standing book alone. The flat book's weight acts at its middle, ${s} cm to the right of the prism, so it has a torque too.`,
      },
      {
        v: M + m1,
        fb: "That matches the weights, but a seesaw balances when the torques match, and a torque depends on the distance too.",
      },
      {
        v: (m1 * r1 - M * s) / d,
        fb: "That counts the flat book as helping you. Its middle is to the right of the prism, so it turns the same way as the standing book.",
      },
      {
        v: (M * s + m1 * r1) / r1,
        fb: `Divide by the distance to your own book, ${d} cm, not by the distance to the one on the right.`,
      },
    ].filter((c) => c.v > 0);
    if (ch.length < 4) return null;
    const N = BOOKS_G * (M + m1 + m);
    return finish(
      {
        M,
        s,
        m1,
        r1,
        d,
        L: 30,
        q: `A \\(${M}\\ \\text{kg}\\) book lies across a glass prism like a seesaw. Its middle is \\(${s}\\ \\text{cm}\\) to the right of the prism, and a \\(${m1}\\ \\text{kg}\\) book stands \\(${r1}\\ \\text{cm}\\) to the right. The cat is holding that side up. What mass of book, standing \\(${d}\\ \\text{cm}\\) to the left, lets the cat let go?`,
        work: `\\begin{aligned}\\sum\\tau&=0\\\\mg(${d})&=${M}g(${s})+${m1}g(${r1})\\\\m&=\\frac{${num(M * s)}+${num(m1 * r1)}}{${d}}\\\\&=${num(m)}\\ \\text{kg}\\end{aligned}`,
        after: `Every term has \\(g\\), so it cancels. The prism pushes up with \\(${num(N)}\\ \\text{N}\\), the weight of all three books, but it pushes right at the pivot, so its torque is zero. That's why you measure the distances from there.`,
      },
      [ch[0], ...shuffle(ch.slice(1)).slice(0, 3)],
      "kg",
    );
  }
  const n = pickOne([4, 5, 6]),
    mb = pickOne([1.5, 2, 2.5, 3]),
    T = pickOne([4, 5]),
    stand = Math.random() < 0.6,
    W = n * mb * BOOKS_G,
    face = 0.05,
    edge = (T * BOOKS_DEEP) / 1e4,
    A = stand ? edge : face,
    kPa = W / A / 1000,
    other = W / (stand ? face : edge) / 1000,
    words = ["", "", "", "", "four", "five", "six"][n];
  const ch = [
    { v: kPa, ok: true },
    {
      v: other,
      fb: stand
        ? `You used the area of the cover. Standing up, the book holds the weight on its thin edge, ${T} cm by 20 cm.`
        : `You used the area of the thin edge. Lying flat, the whole cover holds the weight, 25 cm by 20 cm.`,
    },
    {
      v: kPa / BOOKS_G,
      fb: "That's the mass over the area. Stress is a force over an area, so turn the mass into a weight with g first.",
    },
    { v: kPa / n, fb: `That's the stress from one book. All ${words} of them press on the bottom one.` },
  ];
  return finish(
    {
      n,
      mb,
      T,
      stand,
      W,
      A,
      other,
      q: `${stand ? "A book stands upright. It's \\(25\\ \\text{cm}\\) tall, \\(20\\ \\text{cm}\\) deep and" : "A book lies flat. Its cover is \\(25\\ \\text{cm}\\) by \\(20\\ \\text{cm}\\), and it's"} \\(${T}\\ \\text{cm}\\) thick. You ${stand ? "balance" : "stack"} ${words} \\(${mb}\\ \\text{kg}\\) books on top of it. How much stress do they put on the bottom book? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}F&=mg=${n}(${mb})(10)\\\\&=${num(W)}\\ \\text{N}\\\\A&=${stand ? `(${T / 100})(0.20)` : "(0.25)(0.20)"}=${A}\\ \\text{m}^2\\\\\\frac{F}{A}&=\\frac{${num(W)}}{${A}}=${num(kPa * 1000)}\\ \\text{Pa}\\\\&=${num(kPa)}\\ \\text{kPa}\\end{aligned}`,
      after: stand
        ? `Lying flat, the same book would spread that weight over \\(0.05\\ \\text{m}^2\\), and the stress would be only \\(${num(other)}\\ \\text{kPa}.\\) When the books came off, it sprang back, so it was still elastic. Past its elastic limit it would stay bent, and that's plastic. (The squish is drawn much bigger than it really is.)`
        : `Standing up, the same book would hold that weight on a thin edge, and the stress would jump to \\(${num(other)}\\ \\text{kPa}.\\) When the books came off, it sprang back, so it was still elastic. Past its elastic limit it would stay squished, and that's plastic. (The squish is drawn much bigger than it really is.)`,
    },
    ch,
    "kPa",
  );
}
function booksNewMission(k) {
  for (let tries = 0; tries < 2000; tries++) {
    const m = booksQuestions(k);
    if (!m || m.choices.length < 4) continue;
    const tol = booksTolerance(m);
    if (!m.choices.every((c) => (c.ok ? Math.abs(c.v - m.ans) <= tol : Math.abs(c.v - m.ans) >= 2.5 * tol))) continue;
    const vs = m.choices.map((c) => c.v).sort((a, b) => a - b);
    if (vs.some((x, i) => i && x / vs[i - 1] < 1.06)) continue;
    return m;
  }
}

/* ---------- what moves in each question ----------
   Lengths in cm, x to the right and y up, angles in radians, clockwise positive. Falls are in slow motion.
   booksPhysics works out the whole run in steps of 1/60 s; at(t) gives where everything is at time t. */
const BOOKS_STEP = 1 / 60,
  BOOKS_SLOW = 160 /* gravity for the falls, cm/s² */,
  BOOKS_DESK = 21 /* the desk in mission 0 is drawn low, so the books can land on the floor */,
  BOOKS_PRISM = 5; /* how tall the prism is, cm */
/* a book that has come loose: it falls, bounces a little and ends up lying flat (or standing, if it stayed up) on the ground at y = 0 */
function booksLoose(q, dt) {
  if (q.still) return;
  q.vy -= BOOKS_SLOW * dt;
  q.x += q.vx * dt;
  q.y += q.vy * dt;
  q.turn += q.w * dt;
  const reach = (q.wide / 2) * Math.abs(Math.sin(q.turn)) + (q.tall / 2) * Math.abs(Math.cos(q.turn));
  if (q.y - reach >= 0) return;
  q.y = reach;
  q.vy *= -0.2;
  q.vx *= 0.72;
  /* gravity turns it onto its long side */
  const long = q.wide > q.tall ? 0 : Math.PI / 2;
  q.w = q.w * 0.6 - 1.5 * Math.sin(2 * (q.turn - long));
  const flat = Math.round((q.turn - long) / Math.PI) * Math.PI + long;
  if (Math.abs(q.turn - flat) < 0.12 && Math.abs(q.vy) < 14) {
    q.turn = flat;
    q.y = Math.min(q.wide, q.tall) / 2;
    q.still = true;
  }
}
/* where a point of a turned body goes: (x, y) turned by a about (px, py) */
const booksTurn = (x, y, px, py, a) => {
  const c = Math.cos(a),
    s = Math.sin(a),
    dx = x - px,
    dy = y - py;
  return [px + dx * c + dy * s, py - dx * s + dy * c];
};
function booksPhysics(m, c) {
  const frames = [],
    miss = Math.abs(c.v - m.ans),
    done = (tEnd, more) => ({
      tEnd,
      aim: c.v,
      miss,
      hit: miss <= booksTolerance(m),
      at: (t) => frames[Math.max(0, Math.min(frames.length - 1, Math.round(t / BOOKS_STEP)))],
      ...more,
    });
  if (m.kind === 0) {
    /* x = 0 at the edge of the desk, y = 0 at the top of the desk; the floor is BOOKS_DESK below */
    const T1 = 2.6,
      tEnd = 5.4,
      flat = { wide: m.L, tall: 5, m: m.M },
      up = { wide: 4, tall: 17, m: m.m },
      mass = m.M + m.m,
      h = (m.M * 2.5 + m.m * (5 + up.tall / 2)) / mass,
      d = 0.15,
      r2 = (b, x, y) => (b.m * (b.wide * b.wide + b.tall * b.tall)) / 12 + b.m * (x * x + y * y),
      I = r2(flat, m.x - m.L / 2, 2.5) + r2(up, m.x - m.d, 5 + up.tall / 2);
    let a = 0,
      w = 0,
      slid = 0,
      vs = 0,
      free = null,
      freeUp = null;
    for (let i = 0; i * BOOKS_STEP <= tEnd + 1e-9; i++) {
      const t = i * BOOKS_STEP,
        out = Math.min(1, t / T1) * m.x + slid;
      /* middles before turning */
      const fx = out - m.L / 2,
        ux = out - m.d;
      if (t > T1 && !free) {
        w += ((BOOKS_SLOW * mass * (d * Math.cos(a) + h * Math.sin(a) + slid * Math.cos(a))) / I) * BOOKS_STEP;
        a = Math.min(1.35, a + w * BOOKS_STEP);
        if (a > 0.3) {
          vs += BOOKS_SLOW * Math.sin(a) * BOOKS_STEP;
          slid += vs * BOOKS_STEP;
        }
      }
      const [x1, y1] = booksTurn(fx, 2.5, 0, 0, a),
        [x2, y2] = booksTurn(ux, 5 + up.tall / 2, 0, 0, a);
      if (a > 0.34 && !freeUp)
        freeUp = { ...up, x: x2, y: y2 + BOOKS_DESK, turn: a, vx: y2 * w * 0.4 + 3, vy: -x2 * w, w: w + 1.5 };
      if (!free && m.L - out < 1.5)
        free = {
          ...flat,
          x: x1,
          y: y1 + BOOKS_DESK,
          turn: a,
          vx: vs * Math.cos(a) + y1 * w,
          vy: -vs * Math.sin(a) - x1 * w,
          w: w * 0.7,
        };
      if (free) booksLoose(free, BOOKS_STEP);
      if (freeUp) booksLoose(freeUp, BOOKS_STEP);
      frames.push({
        out: Math.min(out, m.x),
        tipped: t > T1,
        sorry: !!free,
        flat: free ? { x: free.x, y: free.y - BOOKS_DESK, turn: free.turn } : { x: x1, y: y1, turn: a },
        up: freeUp ? { x: freeUp.x, y: freeUp.y - BOOKS_DESK, turn: freeUp.turn } : { x: x2, y: y2, turn: a },
      });
    }
    return done(tEnd, { h });
  }
  if (m.kind === 1) {
    /* x = 0 at the prism, y = 0 at the top of the desk */
    const land = 0.9,
      go = 1.35,
      tEnd = 4.4,
      half = m.L / 2,
      flat = { wide: m.L, tall: 4, m: m.M, x: m.s, y: BOOKS_PRISM + 2 },
      stand = (b, x) => ({ wide: 4, tall: b, x, y: BOOKS_PRISM + 4 + b / 2 }),
      right = { ...stand(18, m.r1), m: m.m1 },
      mine = { ...stand(20, -m.d), m: c.v },
      parts = [flat, right, mine],
      torque = m.M * m.s + m.m1 * m.r1 - c.v * m.d,
      level = Math.abs(torque) < 0.02 * m.ans * m.d,
      I = parts.reduce(
        (q, b) => q + (b.m * (b.wide * b.wide + b.tall * b.tall)) / 12 + b.m * (b.x * b.x + (b.y - BOOKS_PRISM) ** 2),
        0,
      ),
      high = parts.reduce((q, b) => q + b.m * (b.y - BOOKS_PRISM), 0),
      stopR = Math.asin(BOOKS_PRISM / (half + m.s)),
      stopL = -Math.asin(BOOKS_PRISM / (half - m.s));
    let a = 0,
      w = 0;
    const free = [null, null];
    for (let i = 0; i * BOOKS_STEP <= tEnd + 1e-9; i++) {
      const t = i * BOOKS_STEP;
      if (t > go) {
        if (level) a = 0.022 * Math.sin((t - go) * 9) * Math.exp(-(t - go) * 1.7);
        else {
          const load = [flat, free[0] ? null : right, free[1] ? null : mine].filter(Boolean),
            tau = free[0] || free[1] ? Math.sign(torque) * 6 : torque;
          w += ((BOOKS_SLOW * 1.3 * (tau * Math.cos(a) + (load.length > 2 ? high * Math.sin(a) : 0))) / I) * BOOKS_STEP;
          a += w * BOOKS_STEP;
          if (a > stopR) ((a = stopR), (w = -0.15 * w));
          if (a < stopL) ((a = stopL), (w = -0.15 * w));
        }
      }
      const pos = [right, mine].map((b, j) => {
        const [x, y] = booksTurn(b.x, b.y, 0, BOOKS_PRISM, a);
        if (!free[j] && Math.abs(a) > 0.19) {
          const s = Math.sign(a);
          free[j] = { ...b, x, y, turn: a, vx: s * 13 + (y - BOOKS_PRISM) * w, vy: -x * w, w: w + s * 2.1 };
        }
        if (free[j]) {
          booksLoose(free[j], BOOKS_STEP);
          return { x: free[j].x, y: free[j].y, turn: free[j].turn };
        }
        return { x, y, turn: a };
      });
      if (t < land) {
        /* your book comes down on the hook */
        const u = 1 - t / land;
        pos[1].y += 46 * u * u;
      }
      const [fx, fy] = booksTurn(flat.x, flat.y, 0, BOOKS_PRISM, a);
      frames.push({
        held: t <= go,
        hook:
          t < land + 0.12
            ? Math.max(0, 46 * (1 - t / land) ** 2 * (t < land))
            : 46 * Math.min(1, (t - land - 0.12) * 2.4),
        flat: { x: fx, y: fy, turn: a },
        right: pos[0],
        mine: pos[1],
      });
    }
    return done(tEnd, { torque, level });
  }
  /* mission 2: time each book lands, then lifts off again */
  const first = 0.6,
    every = 0.5,
    full = first + (m.n - 1) * every,
    lift = full + 1.3,
    tEnd = lift + 2.1;
  for (let i = 0; i * BOOKS_STEP <= tEnd + 1e-9; i++) {
    const t = i * BOOKS_STEP;
    let on = 0;
    const books = Array.from({ length: m.n }, (_, j) => {
      const at = first + j * every,
        u = (at - t) / 0.42;
      if (t >= lift) return { up: 60 * (t - lift) ** 2 * 1.6 };
      if (u <= 0) {
        on++;
        return { up: 0 };
      }
      return { up: u > 1 ? null : 34 * u * u };
    });
    const load = t >= lift ? 0 : on / m.n,
      since = t >= lift ? t - lift : on ? t - (first + (on - 1) * every) : 0,
      ring = Math.exp(-since * 7) * Math.cos(since * 26);
    frames.push({ books, load, squish: t >= lift ? ring * 0.9 : on ? load - (ring * 0.6) / m.n : 0 });
  }
  return done(tEnd, { full, lift });
}

/* ---------- the minigame's animation ----------
   An SVG, because the drawings come from sketch.js. renderGame makes a new empty one each time, booksScene fills it, and after that
   only the groups move. The picture is 180 by 170 units. */
const BOOKS_SCENE = [
  { u: 3, x: 112, y: 92 } /* x: the edge of the desk, y: the top of the desk */,
  { u: 3, x: 84, y: 128 } /* x: the prism */,
  { u: 2.4, x: 60, y: 146 } /* x: the middle of the stack */,
];
const booksText = (x, y, s, tone = "ink", anchor = "start", bold = false) =>
  `<text x="${x}" y="${y}" fill="var(--${tone})" text-anchor="${anchor}" font-family="var(--font-mono)" font-size="6.2" paint-order="stroke" stroke="var(--card)" stroke-width="2.6" stroke-linejoin="round"${bold ? ' font-weight="600"' : ""}>${s}</text>`;
const booksLine = (d, tone, w = 1, dash = "") =>
  `<path d="${d}" fill="none" stroke="var(--${tone})" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const booksPart = (id, art, hidden) => `<g data-b="${id}"${hidden ? ' style="display:none"' : ""}>${art}</g>`;
/* the black and white circle that marks a center of mass */
const booksCircle = (r = 5.4) =>
  `<circle r="${r + 1.4}" fill="var(--art-page)"/><circle r="${r}" fill="var(--art-page)" stroke="var(--art-pen)" stroke-width="1.4"/><path d="M0 0V${-r}A${r} ${r} 0 0 1 ${r} 0ZM0 0V${r}A${r} ${r} 0 0 1 ${-r} 0Z" fill="var(--art-pen)"/>`;
const BOOKS_EXTRA = ["OPTICS", "ATOMS", "WAVES", "HISTORY", "FLUIDS", "LOGIC"];
function booksScene(m, c) {
  const { u, x, y } = BOOKS_SCENE[m.kind],
    t = sketch(1301 + m.kind * 10);
  const desk = (x0, x1) =>
    t.shape(booksBox(x0, y, x1, y + 9, 2), "wood", 1.2) +
    t.lines(
      [
        [
          [x0 + 18, y + 4.6],
          [x0 + 40, y + 4.4],
        ],
        [
          [x1 - 44, y + 5.4],
          [x1 - 16, y + 5.2],
        ],
      ],
      0.7,
    );
  if (m.kind === 0) {
    const floor = y + BOOKS_DESK * u;
    let ruler = booksLine(`M${x} ${y + 3}H${x + 20 * u}`, "muted", 1);
    for (let i = 1; i <= 20; i++)
      ruler += booksLine(`M${x + i * u} ${y + 3}v${i % 5 ? 2.4 : 5}`, "muted", i % 5 ? 0.7 : 1);
    ruler += [5, 10, 15, 20].map((i) => booksText(x + i * u, y + 14.4, i, "muted", "middle")).join("");
    return (
      t.shape(sketch.beam([x - 9, y + 8], [x - 8, floor], 7), "wood", 1.1) +
      desk(-12, x) +
      t.line(
        [
          [-6, floor + 0.4],
          [60, floor],
          [120, floor + 0.8],
          [186, floor],
        ],
        1.15,
        "ground",
      ) +
      ruler +
      `<g data-b="you"></g>` +
      booksPart(
        "cat",
        booksPart("push", booksArt.cat(sketch(337), 0, 0, 1, "push")) +
          booksPart("sit", booksArt.cat(sketch(337), 0, 0), true),
      ) +
      booksPart("up", booksArt.up({ n: "POETRY", L: 17, T: 4, m: m.m, c: "pink" }, u, 1311)) +
      booksPart("flat", booksArt.flat({ n: "PHYSICS", L: m.L, T: 5, m: m.M, c: "purple" }, u, 1313)) +
      `<g data-b="cm"></g><g data-b="say"></g>`
    );
  }
  if (m.kind === 1) {
    const h = BOOKS_PRISM * u,
      arm = (to, row, tone) => {
        const e = x + to * u,
          s = Math.sign(to),
          yy = y + 17 + row * 11;
        return (
          booksLine(`M${x} ${yy}H${e}M${e - s * 3} ${yy - 2.2}L${e} ${yy}L${e - s * 3} ${yy + 2.2}`, tone, 1.1) +
          booksText(e + s * 3, yy + 2.2, `${Math.abs(to)} cm`, tone, s > 0 ? "start" : "end")
        );
      };
    return (
      desk(-12, 192) +
      booksLine(`M${x} ${y + 12}V${y + 31}`, "muted", 1, "2 2") +
      arm(-m.d, 0, "accent") +
      arm(m.s, 0, "muted") +
      arm(m.r1, 1, "muted") +
      t.shape(
        [
          [x - 9.4, y - 0.4, 1],
          [x, y - h, 1],
          [x + 9.4, y - 0.4, 1],
        ],
        "sky",
        1.1,
        0.4,
      ) +
      t.line(
        [
          [x - 3.6, y - 4],
          [x - 0.8, y - 8.8],
        ],
        1,
        "page",
      ) +
      booksPart("lift", booksArt.cat(sketch(337), 153, y, 1, "lift")) +
      booksPart("sit", booksArt.cat(sketch(337), 153, y), true) +
      booksPart("flat", booksArt.flat({ n: "ASTRONOMY", L: m.L, T: 4, m: m.M, c: "teal" }, u, 1321)) +
      booksPart("right", booksArt.up({ n: "HISTORY", L: 18, T: 4, m: m.m1, c: "clay" }, u, 1323)) +
      booksPart(
        "spot",
        sketch(1327).missing(booksBox(-6, -30, 6, 30, 2.6)) + booksWord(sketch(1329), "?", 0, 0, 1.6, 1, 0, "ground"),
      ) +
      booksPart(
        "hook",
        sketch(1331).rod(
          [
            [0, -130],
            [0.2, -60],
            [0, -3],
          ],
          "page",
          2.6,
        ) + sketch(1333).shape(sketch.ring(0, -1.6, 2.2, 7), "metal", 0.8, 0.2),
        true,
      ) +
      booksPart(
        "mine",
        c ? booksArt.up({ n: "FLUIDS", L: 20, T: 4, m: fmtNum(c.v), c: "yellow" }, u, 1325) : "",
        true,
      ) +
      `<g data-b="say"></g>`
    );
  }
  const top = 34,
    base = y - 4,
    max = Math.max(...m.choices.map((q) => q.v)) * 1.08,
    step = [0.1, 0.2, 0.5, 1, 2, 5, 10].find((v) => max / v <= 6) || 20,
    G = (v) => base - (v / max) * (base - top);
  let ticks = "";
  for (let v = 0; v <= max + 1e-9; v += step)
    ticks +=
      booksLine(`M141 ${G(v).toFixed(1)}h3`, "muted", 1) +
      booksText(146.4, (G(v) + 2.2).toFixed(1), oneDecimal(v), "muted");
  return (
    desk(-12, 192) +
    booksPart(
      "bottom",
      booksArt[m.stand ? "up" : "flat"]({ n: "PHYSICS", L: 25, T: m.T, m: 0, c: "purple" }, u, 1341, false),
    ) +
    Array.from({ length: m.n }, (_, i) =>
      booksPart("b" + i, booksArt.flat({ ...bookNamed(BOOKS_EXTRA[i]), L: 21, T: 4, m: m.mb }, u, 1351 + i * 13), true),
    ).join("") +
    booksPart(
      "hook",
      sketch(1343).rod(
        [
          [0, -130],
          [0.2, -40],
          [0, -9],
        ],
        "page",
        2.6,
      ) +
        sketch(1345).line(
          [
            [-15, 0, 1],
            [0, -9, 1],
            [15, 0, 1],
          ],
          1.1,
          "ground",
        ) +
        sketch(1347).shape(sketch.ring(0, -9, 2.1, 7), "metal", 0.8, 0.2),
      true,
    ) +
    booksArt.cat(sketch(337), 17, y) +
    booksLine(`M141 ${top - 4}V${base}`, "muted", 1.1) +
    ticks +
    booksText(176, top - 9, "stress (kPa)", "ink", "end") +
    `<g data-b="bar"></g><g data-b="you"></g><g data-b="say"></g>`
  );
}
function booksAnimation(t, F, m) {
  const sv = document.getElementById("cv");
  if (!sv) return;
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre,
    tt = pre ? 0 : Math.min(t, F.tEnd),
    f = F.at(tt),
    { u, x, y } = BOOKS_SCENE[m.kind];
  if (!sv.firstChild) sv.innerHTML = booksScene(m, c);
  const part = (id) => sv.querySelector(`[data-b="${id}"]`),
    show = (id, on) => (part(id).style.display = on ? "" : "none"),
    put = (id, q, scale = "") =>
      part(id).setAttribute(
        "transform",
        `translate(${(x + q.x * u).toFixed(2)} ${(y - q.y * u).toFixed(2)}) rotate(${((q.turn || 0) * 180) / Math.PI})${scale}`,
      ),
    /* two lines at the top: what's happening, then how it came out */
    say = (now, end) =>
      (part("say").innerHTML =
        booksText(4, 10, now) +
        (ended ? booksText(4, 20, F.hit ? "Spot on" : end, F.hit ? "good" : "bad", "start", true) : ""));
  if (m.kind === 0) {
    const cm = { x: f.out - m.x, y: F.h },
      yours = c && !pre;
    put("flat", f.flat);
    put("up", f.up);
    part("cat").setAttribute("transform", `translate(${(x + (f.out - m.L) * u - 15).toFixed(2)} ${y})`);
    show("push", !f.sorry);
    show("sit", f.sorry);
    part("cm").innerHTML = pre
      ? ""
      : booksLine(`M${(x + cm.x * u).toFixed(1)} ${(y - cm.y * u).toFixed(1)}V${y + 1}`, "art-page", 3.4) +
        booksLine(
          `M${(x + cm.x * u).toFixed(1)} ${(y - cm.y * u).toFixed(1)}V${y + 1}`,
          f.tipped ? "bad" : "art-pen",
          1.4,
          "3.4 2.6",
        ) +
        `<g transform="translate(${(x + cm.x * u).toFixed(1)} ${(y - cm.y * u).toFixed(1)})">${booksCircle()}</g>`;
    if (yours) {
      const at = x + Math.min(c.v, 21.5) * u;
      part("you").innerHTML =
        `<path d="M${at} ${y + 17}l-3 5h6Z" fill="var(--accent)"/>` +
        booksText(at, y + 29, `you: ${c.t}`, "accent", at > 146 ? "end" : "middle");
    }
    say(
      f.tipped ? `tipped at ${fmtNum(round3(m.x))} cm` : `sticking out ${f.out.toFixed(1)} cm`,
      `Not ${c ? c.t : ""}`,
    );
    return;
  }
  if (m.kind === 1) {
    put("flat", f.flat);
    put("right", f.right);
    put("spot", { x: -m.d, y: BOOKS_PRISM + 14 });
    show("spot", pre);
    show("lift", f.held);
    show("sit", !f.held);
    show("mine", !pre);
    show("hook", !pre && f.hook < 45.9);
    if (!pre) {
      put("mine", f.mine);
      part("hook").setAttribute(
        "transform",
        `translate(${x - m.d * u} ${(y - (BOOKS_PRISM + 24 + f.hook) * u).toFixed(2)})`,
      );
    }
    say(
      pre
        ? "Which book balances it?"
        : f.held
          ? `adding ${c.t}`
          : F.level
            ? "balanced"
            : `the ${F.torque > 0 ? "right" : "left"} side drops`,
      F.torque > 0 ? `${c ? c.t : ""} is too light` : `${c ? c.t : ""} is too heavy`,
    );
    return;
  }
  const max = Math.max(...m.choices.map((q) => q.v)) * 1.08,
    top = 34,
    base = y - 4,
    G = (v) => base - (v / max) * (base - top),
    tall = m.stand ? 25 : m.T,
    /* the squish: up to 1.6 cm on a standing book and 0.7 cm on a flat one, only so you can see it */
    low = 1 - (f.squish * (m.stand ? 1.6 : 0.7)) / tall,
    now = f.load * m.ans;
  part("bottom").setAttribute(
    "transform",
    `translate(${x} ${(y - (tall / 2) * low * u).toFixed(2)}) scale(${(1 + (1 - low) * (m.stand ? 1.6 : 0.4)).toFixed(3)} ${low.toFixed(3)})`,
  );
  f.books.forEach((q, i) => {
    show("b" + i, !pre && q.up !== null);
    if (q.up !== null) put("b" + i, { x: [0, 0.7, -0.5, 0.4, -0.8, 0.2][i], y: tall * low + 4 * (i + 0.5) + q.up });
  });
  const lifted = !pre && tt >= F.lift;
  show("hook", lifted);
  if (lifted) put("hook", { x: 0, y: tall * low + 4 * m.n + f.books[0].up });
  part("bar").innerHTML =
    !pre && now > 0 ? sketch(1361).shape(booksBox(128, G(now), 139, base, 1.4), "orange", 1, 0.4) : "";
  part("you").innerHTML =
    c && !pre
      ? booksLine(`M124 ${G(c.v).toFixed(1)}H144`, "accent", 1.6, "3.4 2.6") +
        booksText(122, (G(c.v) + 2.2).toFixed(1), "you", "accent", "end")
      : "";
  say(
    pre
      ? `${m.stand ? "standing" : "lying flat"}`
      : lifted
        ? "it springs back: elastic"
        : `stress ${fmtNum(round3(now))} kPa`,
    `It was ${fmtNum(round3(m.ans))} kPa`,
  );
}

/* ---------- free stacking ----------
   Opens after the three questions. The cat's crane slides a book back and forth and a tap drops it. About three books in ten come
   standing up. The stack stands until booksJoints finds a joint that can't hold, and nothing else decides that. Then the page shows
   which books tipped, where their center of mass was, and how much stress the bottom book was under.
   Lengths are in cm: x to the right from the middle of the stool, y up from its top. Books land on the nearest 0.1 cm, so the
   numbers in "Show the math" are exact. On screen 1 cm is BOOKS_FREE.u drawing units. */
const BOOKS_FREE = {
  u: 3,
  stool: 24 /* how wide the stool is */,
  floor: 34 /* the floor, in units below the top of the stool */,
  hang: 116 /* where the bottom of the held book is, in units from the top of the picture */,
  clear: 128 /* the top of the stack stays at least this far down */,
  high: 235 /* the picture shows at least this many units from top to bottom */,
};
const booksFree = (() => {
  const { u, stool, floor, hang, clear, high } = BOOKS_FREE,
    $ = (id) => document.getElementById(id),
    tenth = (v) => Math.round(v * 10) / 10,
    calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    named = (b) => b.n[0] + b.n.slice(1).toLowerCase(),
    area = (q) => ((q.up ? q.b.T : q.b.L) * BOOKS_DEEP) / 1e4;
  /* stack: the books that stand, from the bottom up: {b, up, w: how wide, h: how tall, x, y: the height of its bottom, seed, el} */
  let stack = [],
    phase = "ready" /* ready, drop, rest, hold, tip, over */,
    held = null,
    fall = null,
    tip = null,
    loose = [],
    rock = null,
    cx = 0,
    dir = 1,
    cam = 0,
    wait = 0,
    thud = 0,
    squish = { at: 0, v: 0 },
    mark = null /* what the circle and the strip show */,
    aim = null /* where they are going */,
    W = 180,
    H = 260,
    ground = 200 /* the top of the stool, in units from the top of the picture */,
    last = 0,
    P = {}; /* the parts of the page */
  let best = +store("books-best") || 0,
    ring = store("books-circle") !== false;
  const parts = () => [{ w: stool, x: 0, m: 0 }, ...stack.map((q) => ({ w: q.w, x: q.x, m: q.b.m }))],
    tall = () => stack.reduce((t, q) => t + q.h, 0),
    top = () => (stack.length ? stack[stack.length - 1] : { w: stool, x: 0 }),
    /* weight on the bottom book (N) and the stress it makes (kPa) */
    load = () => stack.slice(1).reduce((t, q) => t + q.b.m * BOOKS_G, 0),
    stress = () => (stack.length > 1 ? load() / area(stack[0]) / 1000 : 0),
    /* on screen, a height above the bottom book sinks with the squish */
    Y = (y) => -(y - (y > 0.01 ? squish.at : 0)) * u;

  /* ---------- drawings ---------- */
  function room() {
    const t = sketch(1401),
      cloud = (x, y, s) =>
        t.shape(
          sketch.place(
            [
              [-19, 6],
              [-21, 0],
              [-15, -5],
              [-9, -4],
              [-4, -11],
              [6, -11],
              [10, -5],
              [17, -4],
              [20, 2],
              [15, 7],
              [0, 7.6],
            ],
            x,
            y,
            0,
            s,
          ),
          "white",
          0.9,
          0.5,
        ),
      star = (x, y, r) =>
        t.shape(
          Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4,
              q = i % 2 ? r * 0.36 : r;
            return [x + q * Math.sin(a), y - q * Math.cos(a), 1];
          }),
          "yellow",
          0.8,
          0.3,
        ),
      nail = (x, y, w) =>
        t.line(
          [
            [x - w, y, 1],
            [x, y - 9, 1],
            [x + w, y, 1],
          ],
          0.8,
          "ground",
        );
    let g =
      t.line(
        [
          [-200, floor + 0.4],
          [-60, floor],
          [50, floor + 0.8],
          [200, floor],
        ],
        1.2,
        "ground",
      ) +
      /* a sign, a clock at 12 for Chapter 12, a poster and a window */
      nail(-62, -112, 13) +
      t.shape(booksBox(-83, -112, -41, -86, 2.4), "cream", 1.05) +
      booksWord(t, "QUIET", -62, -103.4, 0.95, 1) +
      booksWord(t, "PLEASE", -62, -93.6, 0.95, 1) +
      t.shape(sketch.ring(63, -104, 13, 13), "teal", 1.1) +
      t.shape(sketch.ring(63, -104, 9.6, 12), "page", 0.8, 0) +
      t.line(
        [
          [63, -104],
          [63.2, -111],
        ],
        1.4,
      ) +
      t.line(
        [
          [63, -104],
          [62.4, -109],
        ],
        1.9,
      ) +
      nail(62, -204, 12) +
      t.shape(booksBox(41, -204, 83, -178, 2), "blush", 1.05) +
      booksWord(t, "Στ=0", 62, -191, 1.5, 1) +
      t.shape(booksBox(-84, -232, -44, -178, 2), "wood", 1.1) +
      t.shape(booksBox(-80, -228, -48, -182, 1.4), "sky", 0.9, 0.3) +
      t.lines(
        [
          [
            [-64, -227],
            [-64, -183],
          ],
          [
            [-79, -205],
            [-49, -205.4],
          ],
        ],
        1.1,
      ) +
      /* the roof is open in the middle, so the stack can keep going */
      [-1, 1]
        .map((s) =>
          t.shape(
            [
              [s * 200, -262, 1],
              [s * 54, -318, 1],
              [s * 54, -330, 1],
              [s * 200, -274, 1],
            ],
            "clay",
            1.2,
            0.6,
          ),
        )
        .join("") +
      cloud(-60, -372, 0.95) +
      cloud(66, -440, 1.1) +
      cloud(-64, -540, 1.1) +
      cloud(58, -640, 0.9);
    for (let i = 0; i < 30; i++)
      g += star((i % 2 ? 1 : -1) * (46 + 36 * t.random()), -760 - i * 64 - 20 * t.random(), 4 + 2.4 * t.random());
    return g + booksArt.stool(sketch(1409), 0, 0, stool * u, floor, 9);
  }
  /* the cat runs the crane. It isn't on the stack, so it never adds to the center of mass. */
  function crane() {
    const t = sketch(1319),
      C = (p) => sketch.place(p, 0, 21, 0, 0.92);
    return (
      t.shape(sketch.ring(-7.6, 6, 3.4, 9), "metal", 1, 0.4) +
      t.shape(sketch.ring(7.6, 6, 3.4, 9), "metal", 1, 0.4) +
      t.shape(booksBox(-14.6, 9.4, 14.6, 32.6, 2.8), "red", 1.2) +
      t.shape(booksBox(-10.8, 12, 10.8, 29, 2.2), "cream", 0.95, 0.3) +
      t.shape(
        C([
          [-7.6, -7.6, 1],
          [-3.8, -4.4],
          [3.8, -4.4],
          [7.6, -7.6, 1],
          [8.6, 0.6],
          [6.4, 6.4],
          [0, 8.4],
          [-6.4, 6.4],
          [-8.6, 0.6],
        ]),
        "orange",
        1,
      ) +
      t.lines(
        [
          C([
            [-1.2, -4],
            [-1.2, -2.2],
          ]),
          C([
            [1.2, -4],
            [1.2, -2.2],
          ]),
        ],
        0.65,
      ) +
      `<g data-face="calm">${t.dot(-3, 20.8, 1)}${t.dot(3, 20.8, 1)}${t.line(
        C([
          [-1.8, 2.6],
          [-0.9, 3.5],
          [0, 2.6],
          [0.9, 3.5],
          [1.8, 2.6],
        ]),
        0.7,
      )}</g>` +
      `<g data-face="worried">${[-3.1, 3.1].map((x) => t.shape(sketch.ring(x, 20.6, 2, 8), "page", 0.65, 0) + t.dot(x, 21.1, 0.85)).join("")}${t.shape(sketch.ring(0, 24.8, 1.2, 7), "pen", 0.5, 0)}</g>` +
      `<g data-face="oops">${t.lines(
        [
          C([
            [-5, -1.8],
            [-2.6, -0.4, 1],
            [-5, 1],
          ]),
          C([
            [5, -1.8],
            [2.6, -0.4, 1],
            [5, 1],
          ]),
        ],
        0.95,
      )}${t.shape(sketch.ring(0, 24.8, 1.9, 8, 1.6), "pen", 0.6, 0)}</g>`
    );
  }
  function hook(q) {
    const t = sketch(1327),
      y = hang - q.h * u,
      w = Math.min((q.w * u) / 2 - 3, 15);
    return (
      t.rod(
        [
          [0, 32],
          [0.2, (32 + y - 8) / 2],
          [0, y - 8],
        ],
        "page",
        2.7,
      ) +
      t.line(
        [
          [-w, y, 1],
          [0, y - 8, 1],
          [w, y, 1],
        ],
        1.05,
        "ground",
      ) +
      t.shape(sketch.ring(0, y - 8, 1.8, 7), "metal", 0.8, 0.2)
    );
  }
  const drawBook = (q) => booksArt[q.up ? "up" : "flat"](q.b, u, q.seed),
    place = (el, x, y, a = 0) =>
      el.setAttribute(
        "transform",
        `translate(${x.toFixed(2)} ${y.toFixed(2)})${a ? ` rotate(${((a * 180) / Math.PI).toFixed(2)})` : ""}`,
      );
  function addBook(q) {
    q.el = document.createElementNS("http://www.w3.org/2000/svg", "g");
    q.el.innerHTML = drawBook(q);
    P.books.appendChild(q.el);
    return q;
  }
  const face = (name) =>
    P.cab.querySelectorAll("[data-face]").forEach((g) => (g.style.display = g.dataset.face === name ? "" : "none"));

  /* ---------- playing ---------- */
  function next() {
    const before = stack.length ? stack[stack.length - 1] : null,
      up = !!before && Math.random() < (before.up ? 0.12 : 0.42),
      /* not one of the last six, so the same book is never in the picture twice. The first one is a big one, lying flat. */
      pool = BOOKS_SHELF.filter(
        (b) => !stack.slice(-6).some((q) => q.b === b) && (up ? b.T >= 4 : before || b.L >= 23),
      ),
      b = pickOne(pool);
    held = { b, up, w: up ? b.T : b.L, h: up ? b.L : b.T, seed: 1400 + BOOKS_SHELF.indexOf(b) * 37 + (up ? 7 : 0) };
    P.held.innerHTML = drawBook(held);
    P.held.setAttribute("transform", `translate(0 ${hang - (held.h * u) / 2})`);
    P.hook.innerHTML = hook(held);
  }
  function drop(atX) {
    if (phase !== "ready" || !held) return;
    fall = addBook({ ...held, x: tenth(atX === undefined ? cx : atX), v: 0 });
    fall.fy = (hang - ground - cam) / u; /* cm below the top of the stool, down positive */
    P.held.innerHTML = P.hook.innerHTML = "";
    held = null;
    phase = "drop";
    hint();
  }
  /* what the circle shows: the center of mass of everything above joint q, and the strip that has to stay under it */
  function point(q, now) {
    const group = stack.slice(q.j),
      h = group.reduce((t, k) => t + k.b.m * (k.y + k.h / 2), 0) / q.mass;
    aim = { x: q.cm, y: h, base: stack[q.j].y, a: q.a, b: q.b, spare: q.spare };
    if (!mark || now || calm()) mark = { ...aim };
  }
  function land() {
    const q = fall,
      y = tall();
    fall = null;
    delete q.fy;
    q.y = y;
    stack.push(q);
    if (!calm()) {
      const t = sketch(1601);
      P.thud.innerHTML = [-1, 1]
        .map((s) => {
          const x = (q.x + (s * q.w) / 2) * u + s * 3.4,
            yy = Y(y);
          return t.lines(
            [
              [
                [x, yy - 1],
                [x + s * 5, yy - 2],
              ],
              [
                [x, yy - 4.4],
                [x + s * 4.2, yy - 8],
              ],
            ],
            1,
            "ground",
          );
        })
        .join("");
      thud = 0.22;
    }
    const js = booksJoints(parts()),
      bad = js.find((k) => k.spare < -1e-9);
    if (!bad) {
      const k = js.reduce((a, b) => (b.spare < a.spare ? b : a));
      point(k);
      tell(k.spare);
      face(k.spare < 0.8 ? "worried" : "calm");
      if (k.spare < 0.8 && !calm())
        rock = { j: k.j, at: k.b - k.cm < k.cm - k.a ? k.b : k.a, s: k.b - k.cm < k.cm - k.a ? 1 : -1, t: 0, a: 0 };
      phase = "rest";
      wait = 0.3;
      hint();
      return;
    }
    /* it can't stand: stop for a moment to show why, then let it go. The highest joint that can't hold gives way first. */
    const right = bad.cm > bad.b,
      px = right ? bad.b : bad.a,
      group = stack.slice(bad.j),
      py = stack[bad.j].y;
    let I = 0,
      h = 0;
    group.forEach((k) => {
      const dy = k.y + k.h / 2 - py;
      I += k.b.m * ((k.w * k.w + k.h * k.h) / 12 + (k.x - px) ** 2 + dy * dy);
      h += k.b.m * dy;
    });
    point(bad, true);
    tell(bad.spare);
    face("oops");
    tip = {
      ...bad,
      s: right ? 1 : -1,
      px,
      py,
      group,
      list: group.map((k) => ({ b: k.b, x: k.x })),
      d: Math.abs(bad.cm - px),
      h: h / bad.mass,
      I,
      a: 0,
      w: 0,
      ends: [bad.a, bad.b],
      stood: stack.length - 1,
      tallest: y,
      own: js[0].spare >= -1e-9 /* the last book was fine on the one under it */,
      bottom: stack[0],
      force: load(),
      kPa: stress(),
    };
    const t = sketch(1501);
    P.ghost.innerHTML = group
      .map((k) => t.missing(booksBox((k.x - k.w / 2) * u, Y(k.y + k.h), (k.x + k.w / 2) * u, Y(k.y), 2.4)))
      .join("");
    phase = "hold";
    wait = 0.8;
    /* a joint that breaks below the screen: go down and look */
    if (ground + cam + Y(py) > H - 24) {
      tip.look = H * 0.68 - ground - Y(py);
      wait = 1.3;
    }
  }
  function step(dt) {
    const wantCam = Math.max(0, tall() * u - (ground - clear));
    if (phase === "ready" || phase === "rest" || phase === "drop") {
      /* the crane sweeps over the top book, never so far that the held book would miss it, and never off the picture */
      const q = held || fall || { w: 20 },
        k = top(),
        edge = W / 2 / u - q.w / 2 - 0.5,
        reach = Math.min((q.w + k.w) / 2 - 0.6, 13),
        mid = Math.max(-edge + 4, Math.min(edge - 4, k.x)),
        lo = Math.max(mid - reach, -edge),
        hi = Math.min(mid + reach, edge),
        v = Math.min(28, 12 * (1 + 0.028 * stack.length), 3.2 * reach);
      cx += dir * v * dt * (cx < lo - 0.5 || cx > hi + 0.5 ? 2.2 : 1);
      if (cx > hi) dir = -1;
      if (cx < lo) dir = 1;
    }
    if (phase === "drop") {
      fall.v += 460 * dt;
      fall.fy += fall.v * dt;
      if (fall.fy * u >= Y(tall())) land();
    } else if (phase === "rest") {
      wait -= dt;
      if (wait <= 0 && Math.abs(wantCam - cam) < 1.5) {
        phase = "ready";
        next();
        hint();
      }
    } else if (phase === "hold") {
      wait -= dt;
      if (wait <= 0) phase = "tip";
    } else if (phase === "tip") {
      if (tip.group) {
        /* turning about the edge: gravity's torque over the moment of inertia, in slow motion */
        tip.w += ((BOOKS_SLOW * tip.mass * (tip.d * Math.cos(tip.a) + tip.h * Math.sin(tip.a))) / tip.I) * dt;
        tip.a += tip.w * dt;
        if (tip.a > 0.5) {
          const w = tip.w * tip.s;
          tip.group.forEach((k, i) => {
            const [x, y] = booksTurn(k.x, k.y + k.h / 2, tip.px, tip.py, tip.a * tip.s);
            loose.push({
              el: k.el,
              wide: k.w,
              tall: k.h,
              x,
              y: y + floor / u,
              turn: tip.a * tip.s,
              vx: (y - tip.py) * w,
              vy: -(x - tip.px) * w,
              w: w * (0.8 + 0.12 * Math.min(i, 5)),
            });
          });
          stack.length = tip.j;
          tip.group = null;
          wait = 1.1;
        }
      } else {
        wait -= dt;
        if (wait <= 0) finish();
      }
    }
    if (thud > 0 && (thud -= dt) <= 0) P.thud.innerHTML = "";
    if (rock) {
      rock.t += dt;
      rock.a = 0.026 * Math.abs(Math.sin(rock.t * 9)) * Math.exp(-rock.t / 0.35);
      if (rock.t > 1.6 || phase === "hold" || phase === "tip") rock = null;
    }
    loose.forEach((q) => booksLoose(q, dt));
    /* the bottom book squishes a little (drawn much bigger than it really is) and springs back when the books come off */
    const sq = Math.min(0.9, stress() * 0.14);
    squish.v += ((sq - squish.at) * 620 - squish.v * 13) * dt;
    squish.at += squish.v * dt;
    if (mark && aim) for (const k in aim) mark[k] += (aim[k] - mark[k]) * Math.min(1, dt * 12);
    const to =
      phase === "over"
        ? Math.min(tip.cam, H * 0.4 - ground - Y(tip.py))
        : phase === "tip" || phase === "hold"
          ? (tip.look ?? cam)
          : wantCam;
    cam += (to - cam) * Math.min(1, dt * 7);
  }
  function paint() {
    P.world.setAttribute("transform", `translate(${W / 2} ${(ground + cam).toFixed(2)})`);
    P.cab.setAttribute("transform", `translate(${(W / 2 + cx * u).toFixed(2)} 0)`);
    stack.forEach((q, i) => {
      const r = tip && tip.group && i >= tip.j ? tip : rock && i >= rock.j ? rock : null;
      let x = q.x,
        y = q.y + q.h / 2,
        a = 0;
      if (r) {
        a = r.a * r.s;
        [x, y] = booksTurn(x, y, r === tip ? tip.px : rock.at, stack[r.j].y, a);
      }
      if (i === 0 && !r) {
        /* the bottom book, squished toward the stool */
        const f = 1 - squish.at / q.h;
        q.el.setAttribute(
          "transform",
          `translate(${(x * u).toFixed(2)} ${((-q.h / 2) * f * u).toFixed(2)}) scale(${(1 + (1 - f) * 0.3).toFixed(4)} ${f.toFixed(4)})`,
        );
      } else place(q.el, x * u, -(y - squish.at) * u, a);
    });
    if (fall) place(fall.el, fall.x * u, (fall.fy - fall.h / 2) * u);
    loose.forEach((q) => place(q.el, q.x * u, -(q.y - floor / u) * u, q.turn));
    /* the circle, its plumb line, and the strip where the two books touch, with a thin line up from each end */
    if (!mark || (!ring && !tip)) {
      P.mark.innerHTML = "";
      return;
    }
    const tone = mark.spare < 0 ? "bad" : mark.spare < 0.8 ? "art-yellow-back" : "good",
      f = (v) => v.toFixed(1),
      a = f(mark.a * u),
      b = f(mark.b * u),
      x = f(mark.x * u),
      y = f(Y(mark.y)),
      base = f(Y(mark.base)),
      up = f(Y(mark.y) - 10),
      sides = `M${a} ${base}V${up}M${b} ${base}V${up}`;
    P.mark.innerHTML =
      booksLine(sides, "art-page", 3.2) +
      booksLine(sides, tone, 1.5) +
      booksLine(`M${a} ${base}H${b}`, "art-page", 5.6) +
      booksLine(`M${a} ${base}H${b}`, tone, 3.4) +
      booksLine(`M${x} ${y}V${+base + 3}`, "art-page", 3.4) +
      booksLine(`M${x} ${y}V${+base + 3}`, "art-pen", 1.4, "3.2 2.6") +
      `<g transform="translate(${x} ${y})">${booksCircle(5.6)}</g>`;
  }
  function tick(now) {
    if (!P.stage || !P.stage.isConnected) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    for (let left = dt; left > 1e-6; left -= 0.008) step(Math.min(0.008, left));
    paint();
    GAME.raf = requestAnimationFrame(tick);
  }

  /* ---------- words ---------- */
  function tell(spare) {
    const e = P.spare;
    e.className = spare === null ? "" : spare < 0 ? "bad" : spare < 0.8 ? "near" : "ok";
    e.textContent =
      spare === null ? "" : spare < 0 ? `${(-spare).toFixed(1)} cm too far` : `${spare.toFixed(1)} cm to spare`;
    const n = tip || spare < 0 ? stack.length - 1 : stack.length;
    P.n.textContent = Math.max(0, n);
    P.load.textContent = stack.length > 1 ? `Bottom book: ${stress().toFixed(1)} kPa` : "";
  }
  function hint() {
    P.hint.innerHTML =
      phase === "ready" && !stack.length
        ? `<p class="big"><span>Tap to drop</span></p><p><span>Heavier books count for more.</span></p>`
        : stack.length === 1 && phase !== "drop" && ring
          ? `<p><span>The circle is the center of mass. Keep it over the colored strip.</span></p>`
          : "";
  }
  const hundredth = (v) => Math.round(v * 100) / 100,
    signed = (v) => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v);
  function finish() {
    phase = "over";
    tip.cam = cam;
    const record = tip.stood > best,
      n = tip.list.length,
      last = tip.list[n - 1].b,
      past = tip.d < 0.05 ? "just past" : `${tip.d.toFixed(1)} cm past`,
      bottom = tip.bottom,
      A = area(bottom);
    if (record) store("books-best", (best = tip.stood));
    showBest();
    const why =
      n === 1
        ? `<p>${named(last)}'s center of mass was ${past} the edge of ${tip.j ? named(stack[tip.j - 1].b) : "the stool"}.</p>`
        : `<p>The top ${n} books tipped together. Their center of mass was ${past} the edge that held them up.${tip.own ? ` ${named(last)} was fine where it landed. It just pulled the whole group too far.` : ""}</p>`;
    const weight = tip.force
      ? `<p>The bottom book, ${named(bottom.b)}, was holding up ${numberText(tip.force)} N. That's a stress of ${tip.kPa.toFixed(1)} kPa on its cover. It springs back when the books come off, so it's still elastic.</p>`
      : "";
    /* measured from the edge it tipped over: past the edge is positive */
    const rows = tip.list.map((k) => ({ b: k.b, d: tenth(tip.s * (k.x - tip.px)) })).reverse(),
      sum = hundredth(rows.reduce((t, r) => t + r.b.m * r.d, 0));
    P.end.innerHTML = `
      <h2>${plural(tip.stood, "book")}, ${Math.round(tip.tallest)} cm tall${record && tip.stood > 1 ? ". Your best yet!" : ""}</h2>
      ${why}${weight}
      <div id="bk-math" class="stack" hidden>
        <table class="stacktable"><thead><tr><th>Book</th><th>Middle, past the edge (cm)</th><th>Mass × distance</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td>${named(r.b)}, ${r.b.m} kg</td><td>${signed(r.d)}</td><td>${signed(hundredth(r.b.m * r.d))}</td></tr>`).join("")}
        <tr class="sum"><td>Total, ${tip.mass} kg</td><td></td><td>${signed(sum)}</td></tr></tbody></table>
        <div class="eqbox">\\[x_\\text{CM}=\\frac{\\sum mx}{\\sum m}=\\frac{${sum}}{${tip.mass}}=${(sum / tip.mass).toFixed(2)}\\ \\text{cm}\\]</div>
        <p class="small">Distances are from the edge it tipped over. Plus is past the edge, where gravity's torque tips the stack. Minus is over the support, where it holds the stack down.</p>
        ${
          tip.force
            ? `<div class="eqbox">\\[\\frac{F}{A}=\\frac{${tip.force}\\ \\text{N}}{(${bottom.w / 100})(0.20)\\ \\text{m}^2}=${numberTex(tip.force / A)}\\ \\text{Pa}\\]</div>
        <p class="small">The stress on ${named(bottom.b)}, which is ${bottom.w} cm by 20 cm lying flat, using \\(g = 10\\ \\text{m/s}^2\\). It's drawn squishing much more than a real book would.</p>`
            : ""
        }
      </div>
      <div class="stackfoot"><button class="btn" id="bk-again">Stack again</button><button class="btn quiet" id="bk-show">Show the math</button></div>`;
    P.end.hidden = false;
    $("bk-again").onclick = start;
    $("bk-show").onclick = () => {
      const e = $("bk-math");
      e.hidden = !e.hidden;
      $("bk-show").textContent = e.hidden ? "Show the math" : "Hide the math";
      if (!e.hidden) typeset(P.end);
    };
    $("bk-again").focus({ preventScroll: true });
  }
  const showBest = () => (P.best.textContent = best ? `Best ${best}` : "");
  function start() {
    P.books.innerHTML = P.ghost.innerHTML = P.thud.innerHTML = "";
    stack = [];
    loose = [];
    fall = tip = rock = mark = aim = null;
    cam = 0;
    cx = -9;
    dir = 1;
    squish = { at: 0, v: 0 };
    P.end.hidden = true;
    phase = "ready";
    tell(null);
    face("calm");
    next();
    hint();
  }
  function size() {
    if (!P.stage || !P.stage.isConnected) return;
    const r = P.stage.getBoundingClientRect();
    if (!r.width || !r.height) return;
    H = Math.max(high, (180 * r.height) / r.width);
    W = (H * r.width) / r.height;
    ground = H - floor - 10;
    P.sv.setAttribute("viewBox", `0 0 ${W.toFixed(1)} ${H.toFixed(1)}`);
    P.rail.innerHTML = sketch(1321).rod(
      [
        [-8, 7.4],
        [W / 3, 7.7],
        [(2 * W) / 3, 7.4],
        [W + 8, 7.6],
      ],
      "metal",
      2.8,
    );
    paint();
  }
  /* draws the page. A stack that was standing is still there after a look at another tab. */
  function open() {
    main.innerHTML = `
    <div class="stackpage">
      <div class="stackhead"><button class="linkbtn" id="bk-back">‹ Questions</button><div>Books <b id="bk-n">0</b></div><div id="bk-best"></div>
        <div id="bk-spare"></div><div id="bk-load"></div></div>
      <div class="stackstage" id="bk-stage"><svg id="bk-sv" role="img" aria-label="A stack of books on a stool, with a cat in a crane above it holding the next book"></svg><div class="stackhint" id="bk-hint"></div></div>
      <div class="stackfoot"><button class="btn" id="bk-drop">Drop</button><button class="btn quiet" id="bk-ring"></button></div>
      <section class="stackend" id="bk-end" aria-live="polite" hidden></section>
    </div>`;
    P = {
      stage: $("bk-stage"),
      sv: $("bk-sv"),
      hint: $("bk-hint"),
      spare: $("bk-spare"),
      load: $("bk-load"),
      n: $("bk-n"),
      best: $("bk-best"),
      end: $("bk-end"),
    };
    P.sv.innerHTML = `<defs><pattern id="bk-grid" width="15" height="15" patternUnits="userSpaceOnUse"><path d="M15 0H0V15" fill="none" stroke="var(--grid)" stroke-width=".6"/></pattern></defs>
      <g data-p="world"><rect x="-400" y="-6000" width="800" height="6400" fill="url(#bk-grid)"/>${room()}<g data-p="ghost"></g><g data-p="books"></g><g data-p="thud"></g><g data-p="mark"></g></g>
      <g data-p="rail"></g><g data-p="cab"><g data-p="hook"></g><g data-p="held"></g>${crane()}</g>`;
    P.sv.querySelectorAll("[data-p]").forEach((g) => (P[g.dataset.p] = g));
    const again = stack.length && (phase === "ready" || phase === "rest" || phase === "drop") ? stack : null;
    if (again) {
      stack.forEach(addBook);
      loose = [];
      fall = rock = tip = null;
      phase = "ready";
      const k = booksJoints(parts()).reduce((a, b) => (b.spare < a.spare ? b : a));
      point(k, true);
      tell(k.spare);
      face(k.spare < 0.8 ? "worried" : "calm");
      next();
    } else start();
    showBest();
    const label = () => {
      $("bk-ring").textContent = ring ? "Hide the circle" : "Show the circle";
      $("bk-ring").setAttribute("aria-pressed", ring);
    };
    label();
    $("bk-ring").onclick = () => {
      store("books-circle", (ring = !ring));
      label();
    };
    $("bk-back").onclick = () => {
      GAME = { k: 0, m: null, pick: null, state: "pick", raf: 0 };
      renderGame();
      typeset(main);
      window.scrollTo(0, 0);
    };
    P.stage.addEventListener("pointerdown", (e) => {
      if (!e.button) drop();
    });
    /* a finger drops the book when it touches the button, not when it lifts, so the timing is right */
    $("bk-drop").addEventListener("pointerdown", (e) => {
      if (!e.button) drop();
    });
    $("bk-drop").addEventListener("click", (e) => {
      if (!e.detail) drop();
    });
    new ResizeObserver(size).observe(P.stage);
    size();
    if (again) cam = Math.max(0, tall() * u - (ground - clear));
    hint();
    last = 0;
    GAME.raf = requestAnimationFrame(tick);
  }
  document.addEventListener("keydown", (e) => {
    if (e.key !== " " || !P.stage || !P.stage.isConnected || e.target.closest("button,a,input")) return;
    e.preventDefault();
    drop();
  });
  return {
    open,
    /* for testing */
    test: {
      drop,
      next,
      start,
      state: () => ({ phase, n: stack.length, tip, cam, top: top(), held, kPa: stress(), tall: tall() }),
      give: (n, up) => {
        const b = bookNamed(n);
        held = { b, up: !!up, w: up ? b.T : b.L, h: up ? b.L : b.T, seed: 1400 };
      },
    },
  };
})();

TOYS.books.game = {
  svg: true,
  title: "Stack the books",
  intro: "A stack of books follows the rules of balance exactly. Predict what happens, then watch.",
  names: BOOKS_MISSIONS,
  free: { name: "Free stacking", go: "Free stacking", open: booksFree.open },
  make: booksNewMission,
  ms: (m) => [5600, 4800, 6600][m.kind],
  sim: (m) => booksPhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  draw: booksAnimation,
  outcome: (F, m) => {
    const v = fmtNum(round3(m.ans)),
      said = fmtNum(F.aim);
    if (m.kind === 0)
      return F.hit
        ? `They tipped at ${v} cm, just as you said.`
        : `They tipped when the flat book stuck out ${v} cm, not ${said} cm.`;
    if (m.kind === 1)
      return F.hit
        ? "It stayed level, and the cat could let go."
        : `The ${said} kg book was too ${F.torque > 0 ? "light, so the right side dropped" : "heavy, so the left side dropped"}.`;
    return F.hit
      ? `The bottom book felt ${v} kPa, just as you said.`
      : `The bottom book felt ${v} kPa, not ${said} kPa.`;
  },
  right: "Nice prediction!",
  go: "Play",
  pickFirst: "Pick an answer to play",
  again: "Play again with new numbers",
  cvLabel: "The library",
  notReadyTitle: "The book stack isn't built yet",
  notReady: "Each plant in your garden that blooms adds a part to the book stack. Bloom all four to play.",
};
