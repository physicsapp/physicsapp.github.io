/* What you see: every kind of flower, one entry each in FLOWERS. The pot, stem and leaves are in plants.js.
   No flower shows up twice in a chapter as long as there are at least as many flowers as the biggest chapter has
   sections (8, Chapter 10). To add a flower, add an entry. To drop one, delete its entry.

   In each entry:
   color   its bud, and its small version in the whole garden
   draw    the open flower. (0, 0) is the top of the stem and up is negative. t has the pen and color tools (sketch.js).
   bud     only if its bud is special. r is how big the bud is.
   mini    its shape in the whole garden: petals (how many), long, wide, back (color of a second ring), eye and pupil (the
           middle), or its own drawing
   tall    how long the stem gets, if not the usual 54
   leaves  "blade" for long leaves from the soil, "thin" for narrow ones
   guest   "bee" or "ladybug", once it's in bloom */
"use strict";

const { place, ring } = sketch;

/* n petals around the middle of the flower. R: how long. marks: small pen lines on each petal. */
function petals(t, n, R, petal, tone, w = 1, turn = 0, marks = []) {
  let g = "";
  for (let k = 0; k < n; k++) {
    const at = (p) => place(p, 0, -3, (k * 360) / n + turn, R);
    g += t.shape(at(petal), tone, w) + t.lines(marks.map(at), 0.6);
  }
  return g;
}
const middle = (t, r, tone = "center", w = 0.9) => t.shape(ring(0, -3, r), tone, w);
/* dots spread evenly over the middle, the way seeds grow in a real sunflower */
function seeds(t, n, gap, size, tone = () => "pen") {
  let g = "";
  for (let i = 1; i <= n; i++) {
    const r = gap * Math.sqrt(i),
      a = i * 2.4;
    g += t.dot(r * Math.cos(a), r * Math.sin(a) - 3, size, tone(i));
  }
  return g;
}

/* a ring with n bumps between two sizes; turn: 0.5 puts the bumps halfway between the petals */
const star = (n, out, into, turn = 0) =>
  Array.from({ length: 2 * n }, (_, i) => {
    const a = ((i + 2 * turn) * Math.PI) / n - Math.PI / 2,
      r = i % 2 ? into : out;
    return [r * Math.cos(a), r * Math.sin(a) - 3];
  });
/* n dots in a circle near the edge of the middle */
const rim = (t, n, r, size, tone) =>
  Array.from({ length: n }, (_, i) =>
    t.dot(r * Math.cos((i * 2 * Math.PI) / n), r * Math.sin((i * 2 * Math.PI) / n) - 3, size, tone),
  ).join("");

const FLOWERS = [
  {
    name: "poppy",
    color: "coral",
    guest: "ladybug",
    mini: { petals: 5, long: 1, wide: 0.5, eye: "seedhead" },
    draw(t) {
      const petal = [
        [-0.1, -0.18],
        [-0.46, -0.5],
        [-0.4, -0.88],
        [-0.14, -1.04],
        [0, -0.93, 1],
        [0.18, -1.03],
        [0.42, -0.85],
        [0.46, -0.5],
        [0.1, -0.18],
      ];
      const marks = [
        [
          [-0.1, -0.38],
          [-0.15, -0.62],
        ],
        [
          [0, -0.36],
          [0, -0.7],
        ],
        [
          [0.1, -0.38],
          [0.15, -0.6],
        ],
      ];
      let g = petals(t, 5, 20.8, petal, "coral", 1, 6, marks);
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6 + 0.2,
          r = 7.4 + (i % 2) * 1.2,
          x = Math.cos(a),
          y = Math.sin(a);
        g += t.line(
          [
            [3 * x, 3 * y - 3],
            [r * x, r * y - 3],
          ],
          0.5,
        );
        g += t.dot(r * x, r * y - 3, 0.85, "center");
      }
      return g + middle(t, 4, "seedhead");
    },
  },
  {
    name: "sunflower",
    color: "yellow",
    guest: "bee",
    mini: { petals: 10, long: 1.05, wide: 0.24, back: "yellow-back", eye: "seedhead", eyeSize: 0.42 },
    draw(t) {
      const petal = [
        [0, -0.3],
        [-0.15, -0.62],
        [0, -1.06, 1],
        [0.15, -0.62],
      ];
      return (
        petals(t, 11, 21, petal, "yellow-back", 0.6, 16) +
        petals(t, 11, 19.4, petal, "yellow", 0.66, 0, [
          [
            [0, -0.5],
            [0, -0.78],
          ],
        ]) +
        middle(t, 8.2, "seedhead") +
        seeds(t, 21, 1.55, 0.5, (i) => (i % 3 ? "pen" : "yellow"))
      );
    },
  },
  {
    name: "aster",
    color: "purple",
    mini: { petals: 11, long: 1.05, wide: 0.17, eyeSize: 0.36 },
    draw(t) {
      /* one ring of slim petals, with a flat darker ring peeking out between them */
      const petal = [
        [0, -0.2],
        [-0.085, -0.5],
        [-0.105, -0.78],
        [0, -1.02, 1],
        [0.105, -0.78],
        [0.085, -0.5],
      ];
      let g = t.fill(star(16, 17.6, 9, 0.5), "purple-back", 0.7);
      for (let k = 0; k < 16; k++)
        g += t.shape(place(petal, 0, -3, k * 22.5, 19.4 + 1.5 * ((k * 7) % 3)), "purple", 0.66, 0.45);
      return (
        g +
        middle(t, 5.6) +
        rim(t, 9, 3.5, 0.5, "orange-back") +
        t.dot(-0.8, -3.6, 0.5, "orange-back") +
        t.dot(1.1, -2.3, 0.5, "orange-back")
      );
    },
  },
  {
    name: "tulip",
    color: "pink",
    leaves: "blade",
    guest: "ladybug",
    mini: {
      draw: (x, y, r, m) =>
        m.blob(
          `M${x} ${y + r * 0.7} q${-r} ${-r * 0.2} ${-r * 0.8} ${-r * 1.9} l${r * 0.45} ${r * 0.6} l${r * 0.35} ${-r * 0.85} l${r * 0.35} ${r * 0.85} l${r * 0.45} ${-r * 0.6} q${r * 0.2} ${r * 1.7} ${-r * 0.8} ${r * 1.9}Z`,
          "pink",
        ),
    },
    draw(t) {
      const at = (p) => place(p, 0, 3, 0, 12.5),
        side = [
          [0, -0.02],
          [-0.72, -0.2],
          [-1, -0.9],
          [-0.92, -1.75, 1],
          [-0.4, -1.3],
          [-0.06, -0.55],
        ];
      const back = [
        [-0.5, -0.3],
        [-0.62, -1.1],
        [-0.42, -1.95, 1],
        [0, -1.35],
        [0.42, -1.95, 1],
        [0.62, -1.1],
        [0.5, -0.3],
      ];
      const front = [
        [0, 0.02],
        [-0.5, -0.3],
        [-0.52, -0.95],
        [0, -1.62, 1],
        [0.52, -0.95],
        [0.5, -0.3],
      ];
      return (
        t.shape(at(back), "pink-back", 0.95) +
        t.shape(at(side), "pink") +
        t.shape(at(side.map(([x, y, k]) => [-x, y, k])), "pink") +
        t.shape(at(front), "pink", 1.05) +
        t.lines(
          [
            [
              [0, -0.3],
              [-0.04, -0.75],
              [0, -1.15],
            ],
            [
              [-0.2, -0.35],
              [-0.27, -0.75],
            ],
            [
              [0.2, -0.35],
              [0.27, -0.75],
            ],
          ].map(at),
          0.6,
        )
      );
    },
  },
  {
    name: "bluebells",
    color: "blue",
    guest: "bee",
    mini: {
      draw: (x, y, r, m) =>
        m.stalk(`M${x} ${y + r * 0.6} q${-r * 0.1} ${-r * 1.4} ${r * 1.3} ${-r * 1.2}`) +
        [
          [-0.45, -0.5],
          [0.5, -0.85],
          [1.4, -0.45],
        ]
          .map(([a, b]) =>
            m.blob(
              `M${x + a * r} ${y + b * r} q${r * 0.5} 0 ${r * 0.62} ${r * 1.15} h${-r * 1.24} q${r * 0.12} ${-r * 1.15} ${r * 0.62} ${-r * 1.15}Z`,
              "blue",
            ),
          )
          .join(""),
    },
    bud(t, r) {
      const arch = [
        [0, 3],
        [r * 0.05, -r * 0.7],
        [r * 0.6, -r * 1.15],
        [r * 1.05, -r * 0.7],
      ];
      return t.line(arch, 2.6) + t.line(arch, 1.1, "stem") + bluebell(t, r * 1.08, -r * 0.62, -8, r * 0.86, true);
    },
    draw(t) {
      const arch = [
        [0, 4],
        [-0.6, -6],
        [3, -14],
        [11, -16.6],
        [18, -12],
      ];
      return (
        t.line(arch, 3.4) +
        t.line(arch, 1.6, "stem") +
        bluebell(t, -1.6, -9, 14, 8.4) +
        bluebell(t, 8, -14, 4, 9.4) +
        bluebell(t, 18, -10.6, -14, 8.4)
      );
    },
  },
  {
    name: "gerbera",
    color: "orange",
    mini: { petals: 9, long: 1, wide: 0.3, back: "orange-back", eye: "yellow", eyeSize: 0.46, pupil: "seedhead" },
    draw(t) {
      /* wide round petals with flat darker ones peeking out between them, a yellow frill, and a dark eye */
      const petal = [
        [0, -0.2],
        [-0.14, -0.5],
        [-0.18, -0.8],
        [-0.1, -1],
        [0, -1.04],
        [0.1, -1],
        [0.18, -0.8],
        [0.14, -0.5],
      ];
      let back = "";
      for (let k = 0; k < 12; k++) back += t.fill(place(petal, 0, -3, k * 30 + 15, 20), "orange-back", 0.5);
      return (
        back +
        petals(t, 12, 20.4, petal, "orange", 0.85, 0, [
          [
            [0, -0.62],
            [0, -0.84],
          ],
        ]) +
        t.shape(star(15, 9, 7.2), "yellow", 0.7) +
        middle(t, 4.9, "seedhead") +
        rim(t, 9, 3, 0.55, "yellow")
      );
    },
  },
  {
    name: "daisy",
    color: "white",
    guest: "ladybug",
    mini: { petals: 9, long: 1, wide: 0.26, eyeSize: 0.38 },
    draw(t) {
      const petal = [
        [0, -0.2],
        [-0.17, -0.58],
        [-0.15, -0.94],
        [-0.03, -1.03],
        [0.02, -0.97],
        [0.1, -1.02],
        [0.17, -0.9],
        [0.17, -0.55],
      ];
      return (
        petals(t, 12, 20, petal, "white", 0.8, 0, [
          [
            [-0.05, -0.5],
            [-0.06, -0.78],
          ],
          [
            [0.06, -0.48],
            [0.07, -0.7],
          ],
        ]) +
        middle(t, 6.4) +
        seeds(t, 10, 1.6, 0.45)
      );
    },
  },
  {
    name: "rose",
    color: "red",
    mini: {
      draw: (x, y, r, m) =>
        m.ball(x, y - r * 0.8, r * 0.68, "red-back") +
        m.stalk(
          `M${x - r * 0.25} ${y - r * 0.75} q${r * 0.05} ${-r * 0.4} ${r * 0.35} ${-r * 0.3} q${r * 0.3} ${r * 0.15} ${r * 0.1} ${r * 0.4}`,
          "pen",
          0.8,
        ) +
        m.blob(
          `M${x - r} ${y - r * 0.8} q${-r * 0.1} ${r * 1.5} ${r} ${r * 1.55} q${r * 1.1} ${-r * 0.05} ${r} ${-r * 1.55} q${-r * 0.8} ${r * 0.15} ${-r} ${r * 0.85} q${-r * 0.2} ${-r * 0.7} ${-r} ${-r * 0.85}Z`,
          "red",
        ),
    },
    draw(t) {
      /* seen from the side and a little above: open petals behind, a cup in front, and a swirl on top */
      const sepals = [
        [
          [0, 3.4],
          [-5, 0.6],
          [-12.4, 2.6, 1],
          [-6, 5.2],
        ],
        [
          [0, 3.4],
          [5, 0.6],
          [12, 3.4, 1],
          [6, 5.4],
        ],
      ];
      const behind = [
        [
          [-2, 1],
          [-11, 0.4],
          [-18.4, -6],
          [-19.4, -14.6, 1],
          [-14, -17.6],
          [-6, -12],
        ],
        [
          [2, 1],
          [11, 0],
          [18, -6.6],
          [19.2, -15.2, 1],
          [13.6, -18],
          [6, -12],
        ],
        [
          [-11.6, -13],
          [-11.4, -22.4],
          [-5, -28.4],
          [3, -28.8, 1],
          [10, -25],
          [12, -14],
          [0, -8],
        ],
      ];
      const cup = [
        [0, 3],
        [-8.4, 0],
        [-12.4, -8],
        [-11.6, -17.4],
        [-6, -22.4],
        [1, -23.4],
        [8, -21],
        [12, -15.6],
        [12, -7.4],
        [8, 0.4],
      ];
      const hollow = [
        [-9, -16.6],
        [-4.6, -21],
        [1.6, -21.6],
        [7.6, -18.8],
        [9, -14.8],
        [4, -11.6],
        [-3.6, -11.8],
      ];
      const heart = [
        [-4.6, -15.8],
        [-2, -18.9],
        [2.4, -18.8],
        [4.8, -16],
        [2.6, -13.4],
        [-2.2, -13.2],
      ];
      const swirl = [
        [4, -15.4],
        [1.4, -13.9],
        [-1.8, -14.9],
        [-1.4, -17],
        [1, -17.2],
        [1.6, -15.9],
        [0.4, -15.4],
      ];
      const wrap = [
        [
          [-12.8, -17, 1],
          [-7, -14.4],
          [0.6, -8.4],
          [4.6, 0.4],
          [0, 3.6],
          [-8.4, 0.8],
          [-13.2, -7.4],
        ],
        [
          [12.8, -16.4, 1],
          [6.8, -13],
          [0.4, -7],
          [-3.4, 1.8, 1],
          [2, 3.6],
          [9.2, 0.6],
          [13.2, -7],
        ],
      ];
      return (
        t.shape(behind[2], "red-back") +
        t.shape(behind[0], "red-back") +
        t.shape(behind[1], "red-back") +
        sepals.map((p) => t.shape(p, "leaf", 0.85)).join("") +
        t.shape(cup, "red") +
        t.shape(hollow, "red-back", 0.85) +
        t.shape(heart, "red", 0.8) +
        t.line(swirl, 0.75) +
        t.shape(wrap[0], "red") +
        t.shape(wrap[1], "red")
      );
    },
  },
  {
    name: "lavender",
    color: "lavender",
    tall: 39,
    leaves: "thin",
    guest: "bee",
    mini: {
      draw: (x, y, r, m) =>
        [-0.2, -0.95, -1.65, -2.25]
          .map((b, i) => m.ball(x + (i % 2 ? 0.12 : -0.1) * r, y + b * r, r * (0.62 - i * 0.09), "lavender"))
          .join(""),
      low: 0.72,
    },
    bud: (t, r) => lavenderSprig(t, 0, 2, 0, r / 13),
    draw(t) {
      const sides = [
        [
          [0, 8],
          [-3.4, 4],
          [-8.4, -2],
        ],
        [
          [0, 6],
          [3.8, 2],
          [9, -4],
        ],
      ];
      return (
        t.lines(sides, 2.6) +
        t.lines(sides, 1.2, "stem") +
        lavenderSprig(t, -8.6, -1, -20, 0.68) +
        lavenderSprig(t, 9, -3, 20, 0.68) +
        lavenderSprig(t, 0, 3, 0, 1)
      );
    },
  },
  {
    name: "daffodil",
    color: "cream",
    leaves: "blade",
    mini: { petals: 6, long: 1.05, wide: 0.36, eye: "orange", eyeSize: 0.46 },
    draw(t) {
      const petal = [
        [0, -0.1],
        [-0.3, -0.42],
        [-0.27, -0.76],
        [0, -1.06, 1],
        [0.27, -0.76],
        [0.3, -0.42],
      ];
      /* the cup in the middle has a wavy edge */
      const cup = Array.from({ length: 18 }, (_, i) => {
        const a = (i * Math.PI) / 9,
          r = i % 2 ? 9.2 : 7.7;
        return [r * Math.cos(a), r * Math.sin(a) - 3];
      });
      return (
        petals(t, 6, 21, petal, "cream", 1, 0, [
          [
            [0, -0.5],
            [0, -0.86],
          ],
        ]) +
        t.shape(cup, "orange") +
        middle(t, 4.6, "orange-back", 0.8) +
        [0, 1, 2, 3, 4]
          .map((i) => t.dot(2.1 * Math.cos(i * 1.257), 2.1 * Math.sin(i * 1.257) - 3, 0.75, "yellow"))
          .join("")
      );
    },
  },
  {
    name: "hydrangea",
    color: "sky",
    mini: {
      draw(x, y, r, m) {
        /* a puffy ball: small arcs all the way around */
        const n = 8,
          R = r * 0.95,
          at = (k) => [x + R * Math.cos((k * 2 * Math.PI) / n), y - r * 0.3 + R * Math.sin((k * 2 * Math.PI) / n)],
          arcs = Array.from({ length: n }, (_, k) => `A${r * 0.4} ${r * 0.4} 0 0 1 ${at(k + 1).join(" ")}`).join("");
        const dots = [
          [-0.5, -0.6],
          [0.25, -0.85],
          [0.55, -0.15],
          [-0.1, -0.2],
          [-0.45, 0.25],
          [0.2, 0.35],
        ];
        return (
          m.blob(`M${at(0).join(" ")}${arcs}Z`, "sky") +
          dots.map(([a, b]) => m.speck(x + a * r, y + b * r, r * 0.15, "page")).join("")
        );
      },
    },
    bud(t, r) {
      const spots = [
        [0, -0.1],
        [-0.62, -0.35],
        [0.62, -0.35],
        [-0.38, -1.15],
        [0.38, -1.15],
        [-0.8, -0.8],
        [0.8, -0.8],
        [0, -0.7],
      ];
      return spots
        .map(([x, y], i) => t.shape(ring(x * r, y * r, r * 0.42, 7), i < 3 ? "leaf" : i % 2 ? "sky" : "lilac", 0.66))
        .join("");
    },
    draw(t) {
      /* a full round head in the darker color, almost covered by big four petal flowers */
      const head = Array.from({ length: 20 }, (_, i) => {
        const a = (i * Math.PI) / 10,
          r = i % 2 ? 1.05 : 0.94;
        return [18.4 * r * Math.cos(a), 15 * r * Math.sin(a) - 9, i % 2 ? 0 : 1];
      });
      const blossom = [0, 90, 180, 270].flatMap((turn) =>
        place(
          [
            [0.2, -0.2, 1],
            [0.5, -0.56],
            [0.4, -0.98],
            [0, -1.05],
            [-0.4, -0.98],
            [-0.5, -0.56],
          ].reverse(),
          0,
          0,
          -turn,
        ),
      );
      const spots = [
        [-6.4, -19.4, 6.2, 20],
        [6.6, -19.8, 6.2, -16],
        [-13.6, -11.6, 6, 48],
        [13.8, -12, 6, 30],
        [-12, -1.6, 6, 14],
        [12.2, -2, 6, 40],
        [0, 2, 6.2, 4],
        [0.2, -12.2, 6.8, 38],
        [-5.8, -5, 6.6, 6],
        [6.4, -5.2, 6.6, 24],
      ];
      return (
        t.shape(head, "sky-back", 1, 0.8) +
        spots
          .map(
            ([x, y, r, turn], i) =>
              t.shape(place(blossom, x, y, turn, r), [1, 4, 7].includes(i) ? "lilac" : "sky", 0.68, 0.6) +
              t.shape(ring(x, y, 1.3, 6), "cream", 0.5, 0.2),
          )
          .join("")
      );
    },
  },
  {
    name: "lily",
    color: "blush",
    leaves: "thin",
    mini: { petals: 6, long: 1.15, wide: 0.27, eye: "pink", eyeSize: 0.26 },
    draw(t) {
      const petal = [
        [0, -0.05],
        [-0.2, -0.36],
        [-0.25, -0.68],
        [-0.1, -0.98],
        [0.07, -1.12, 1],
        [0.13, -0.92],
        [0.24, -0.64],
        [0.19, -0.34],
      ];
      const stripe = [
        [0, -0.12],
        [-0.07, -0.42],
        [0.01, -0.86, 1],
        [0.07, -0.42],
      ];
      let g = "";
      for (const ringTurn of [30, 0])
        for (let k = 0; k < 3; k++) {
          const at = (p) => place(p, 0, -3, k * 120 + ringTurn * 2, ringTurn ? 20 : 21.4);
          g += t.shape(at(petal), "blush") + t.fill(at(stripe), "pink", 0);
          for (const [x, y] of at([
            [-0.13, -0.42],
            [0.13, -0.46],
            [-0.12, -0.6],
            [0.12, -0.3],
          ]))
            g += t.dot(x, y, 0.5, "pink-back");
        }
      for (let i = 0; i < 6; i++) {
        const [a, b, c] = place(
          [
            [0, -0.1],
            [0.1, -0.5],
            [0.02, -0.86],
          ],
          0,
          -3,
          i * 60 + 28,
          11,
        );
        g += t.line([a, b, c], 0.55) + t.shape(ring(c[0], c[1], 1.5, 6, 0.9), "orange-back", 0.5);
      }
      return g + t.shape(ring(0, -3, 1.7, 6), "leaf", 0.6);
    },
  },
];

function bluebell(t, x, y, angle, r, closed) {
  const at = (p) => place(p, x, y, angle, r);
  const bell = closed
    ? [
        [0, 0],
        [0.44, 0.2],
        [0.5, 0.8],
        [0, 1.62, 1],
        [-0.5, 0.8],
        [-0.44, 0.2],
      ]
    : [
        [0, 0],
        [0.42, 0.14],
        [0.56, 0.72],
        [0.92, 1.4, 1],
        [0.44, 1.26],
        [0, 1.52, 1],
        [-0.44, 1.26],
        [-0.92, 1.4, 1],
        [-0.56, 0.72],
        [-0.42, 0.14],
      ];
  const marks = [
    [
      [-0.14, 0.4],
      [-0.2, 1],
    ],
    [
      [0.16, 0.4],
      [0.24, 1],
    ],
  ];
  const [tip] = at([[0.02, 1.68]]);
  return (
    t.line(
      at([
        [0, -0.5],
        [0, 0.12],
      ]),
      0.9,
    ) +
    t.shape(at(bell), "blue", 0.9) +
    t.lines(marks.map(at), 0.55) +
    (closed ? "" : t.dot(tip[0], tip[1], 0.85, "center"))
  );
}
function lavenderSprig(t, x, y, angle, size) {
  const at = (p) => place(p, x, y, angle, size),
    floret = [
      [0, 0.1],
      [-2.5, -1.8],
      [-1.5, -5.2],
      [0, -6.4, 1],
      [1.5, -5.2],
      [2.5, -1.8],
    ];
  let g = t.line(
    at([
      [0, 1],
      [0, -26],
    ]),
    1.6 * Math.max(0.6, size),
    "stem",
  );
  for (let k = 5; k >= 0; k--) {
    const wide = 1 - k * 0.1,
      up = -k * 5.4;
    for (const [side, tone] of [
      [-1, "lavender-back"],
      [1, "lavender-back"],
      [0, "lavender"],
    ])
      g += t.shape(
        at(place(floret, side * 2.6 * wide, up - (side ? 0 : 1), side * 42, wide)),
        tone,
        0.62 * Math.max(0.75, size),
      );
  }
  return g;
}
