/* Chapter 14: Backyard water day
   What you see, and where it is in this file:
   TOYS.yard: its name, the names of its parts, and its messages
   backyardToy: the toy itself, drawn part by part as plants bloom
   backyardQuestions: the minigame's questions and answers
   backyardAnimation: the minigame's animation
   TOYS.yard.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.yard = {
  eyebrow: "The backyard",
  thing: "backyard",
  parts: ["pool", "depth gauge", "floor jack", "raft", "garden hose", "nozzle", "water slide"],
  svg: backyardToy,
  route: "yard",
  ready: "Your backyard is ready",
  readyText: "Use fluid physics to plan each splash, then try it.",
  go: "Go to the backyard",
  count: (n, t) => `${n} of ${t} backyard parts`,
  wait: "Each plant that blooms adds a part. When all seven bloom, you can play.",
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. have = false gives the dashed
   outline of a part that isn't earned yet. Seen straight on, with the ground and the pool cut open. Once all seven are there, the water runs. */
const backyardArt = {
  /* the grass on each side of the pool */
  ground: () => {
    const t = sketch(661),
      tuft = (x) =>
        t.lines(
          [
            [
              [x, 105],
              [x - 2.6, 100.4],
            ],
            [
              [x + 1, 105],
              [x + 1.2, 98.6],
            ],
            [
              [x + 2, 105],
              [x + 5, 100.8],
            ],
          ],
          0.95,
          "leaf",
        );
    return (
      t.lines(
        [
          [
            [-1, 105.4],
            [22, 104.8],
            [45, 105.3],
          ],
          [
            [127, 105.3],
            [140, 104.8],
            [152, 105.3],
          ],
        ],
        1.2,
        "ground",
      ) +
      t.lines(
        [
          [
            [8, 113],
            [13, 113.2],
          ],
          [
            [24, 119],
            [30, 118.8],
          ],
          [
            [12, 128],
            [17, 128.2],
          ],
          [
            [34, 131],
            [38, 130.8],
          ],
          [
            [134, 114],
            [139, 113.8],
          ],
          [
            [142, 124],
            [147, 124.2],
          ],
          [
            [133, 133],
            [137, 132.8],
          ],
        ],
        1,
        "ground",
      ) +
      tuft(1) +
      tuft(130) +
      tuft(149)
    );
  },
  pool: (have) => {
    const t = sketch(673),
      wall = sketch.corners(
        [
          [45, 101],
          [52, 101],
          [52, 137],
          [120, 137],
          [120, 101],
          [127, 101],
          [127, 144],
          [45, 144],
        ],
        2.2,
      ),
      water = [
        [52, 109, 1],
        [58, 107.4],
        [64, 109],
        [70, 110.4],
        [76, 109],
        [82, 107.4],
        [88, 109],
        [94, 110.4],
        [100, 109],
        [106, 107.4],
        [112, 109],
        [120, 109.6, 1],
        [120, 137, 1],
        [52, 137, 1],
      ];
    if (!have) return t.missing(wall);
    return (
      t.fill(
        [
          [52, 109, 1],
          [120, 109, 1],
          [120, 138, 1],
          [52, 138, 1],
        ],
        "blue",
        0,
      ) +
      t.fill(water, "blue", 0) +
      t.line(water.slice(0, 12), 1.1) +
      t.lines(
        [
          [
            [84, 119],
            [88, 117.6],
            [92, 119.2],
          ],
          [
            [104, 122],
            [108, 120.6],
            [112, 122.2],
          ],
          [
            [93, 130],
            [97, 128.6],
            [101, 130.2],
          ],
        ],
        1.1,
        "page",
      ) +
      t.shape(wall, "coral", 1.25, 0.6) +
      t.shape(
        sketch.corners(
          [
            [41, 98.4],
            [55, 98.4],
            [55, 104],
            [41, 104],
          ],
          1.6,
        ),
        "white",
        1.1,
        0.4,
      ) +
      t.shape(
        sketch.corners(
          [
            [117, 98.4],
            [131, 98.4],
            [131, 104],
            [117, 104],
          ],
          1.6,
        ),
        "white",
        1.1,
        0.4,
      )
    );
  },
  gauge: (have) => {
    const t = sketch(677),
      ruler = sketch.corners(
        [
          [57, 102],
          [67, 102],
          [67, 136.6],
          [57, 136.6],
        ],
        1.6,
      );
    if (!have) return t.missing(ruler);
    return (
      t.shape(ruler, "yellow", 1.15, 0.6) +
      t.lines(
        [0, 1, 2, 3, 4, 5].map((i) => [
          [57.4, 106.6 + i * 5],
          [i % 2 ? 60.4 : 62.8, 106.6 + i * 5],
        ]),
        0.95,
      ) +
      t.shape(
        [
          [67.4, 126.4, 1],
          [73, 123.2, 1],
          [72.8, 129.6, 1],
        ],
        "red",
        0.95,
        0.2,
      )
    );
  },
  raft: (have) => {
    const t = sketch(683),
      foam = sketch.corners(
        [
          [72, 102],
          [108, 102],
          [108, 112.4],
          [72, 112.4],
        ],
        3.4,
      );
    if (!have) return t.missing(foam);
    return (
      t.shape(foam, "pink", 1.2, 0.8) +
      [75.6, 101]
        .map((x) =>
          t.fill(
            [
              [x, 102.4, 1],
              [x + 3.4, 102.4, 1],
              [x + 3.4, 112, 1],
              [x, 112, 1],
            ],
            "page",
            0,
          ),
        )
        .join("") +
      t.line(foam, 1.2, "pen", true) +
      /* number 14, for Chapter 14 */
      t.number("14", 90, 107.2, 7, 1.3)
    );
  },
  jack: (have) => {
    const t = sketch(691),
      body = [
        [8, 94.6, 1],
        [14, 90.6, 1],
        [36, 92, 1],
        [39, 100.6, 1],
        [8, 100.6, 1],
      ],
      handle = [
        [12, 91.6],
        [5, 82],
        [0, 72],
      ];
    if (!have)
      return (
        t.missing(body) +
        t.missing(handle, false) +
        t.missing(
          [
            [14, 90.6],
            [33, 83],
          ],
          false,
        )
      );
    return (
      t.rod(handle, "metal", 3.8) +
      t.rod(
        [
          [2.6, 77.4],
          [1.2, 74.4],
          [-0.2, 71.4],
        ],
        "tire",
        5,
      ) +
      /* the lifting arm and the round plate on top */
      t.rod(
        [
          [13, 94.6],
          [22, 88.4],
          [31, 83.4],
        ],
        "metal",
        5,
      ) +
      t.shape(body, "red", 1.25, 0.7) +
      t.shape(
        sketch.corners(
          [
            [26, 78.6],
            [37, 78.6],
            [37, 82.6],
            [26, 82.6],
          ],
          1.4,
        ),
        "metal",
        1.05,
        0.3,
      ) +
      t.line(
        [
          [17, 96.2],
          [30, 96.4],
        ],
        1.2,
        "page",
      ) +
      [13, 34.4].map((x) => t.shape(sketch.ring(x, 101, 3.9, 9), "tire", 1.1, 0.3) + t.dot(x, 101, 0.9)).join("")
    );
  },
  hose: (have) => {
    const t = sketch(701),
      loops = [sketch.ring(20, 47, 14.6, 14), sketch.ring(20, 47, 9.6, 12)],
      end = [
        [33, 41],
        [39, 49.4],
        [43.4, 50.6],
        [46, 43],
        [50, 36.6],
      ];
    if (!have)
      return (
        t.missing(loops[0]) +
        t.missing(loops[1]) +
        t.missing(end, false) +
        t.missing(
          [
            [20, 62],
            [20, 104],
          ],
          false,
        )
      );
    return (
      t.rod(
        [
          [20, 104.6],
          [20.2, 76],
          [20, 47],
        ],
        "wood",
        6,
      ) +
      t.line(end, 4.6) +
      t.line(end, 2.4, "leaf") +
      loops.map((l) => t.line(l, 4.6, "pen", true) + t.line(l, 2.4, "leaf", true)).join("") +
      t.shape(sketch.ring(20, 47, 4.4, 9), "orange", 1.05, 0.3) +
      t.dot(20, 47, 1)
    );
  },
  nozzle: (have) => {
    const t = sketch(709),
      at = (p) => sketch.place(p, 51, 35, -34),
      tip = at([
        [-3, -3, 1],
        [4, -3.4, 1],
        [13, -5, 1],
        [13, 5, 1],
        [4, 3.4, 1],
        [-3, 3, 1],
      ]);
    if (!have) return t.missing(tip);
    return (
      t.shape(tip, "yellow", 1.15, 0.4) +
      t.shape(
        at([
          [-5, -4, 1],
          [0.6, -4, 1],
          [0.6, 4, 1],
          [-5, 4, 1],
        ]),
        "orange",
        1,
        0.2,
      ) +
      t.line(
        at([
          [9.4, -4],
          [9.4, 4],
        ]),
        0.8,
      )
    );
  },
  slide: (have) => {
    const t = sketch(719),
      chute = [
        [137, 31],
        [130, 33],
        [126, 41],
        [126, 54],
        [124, 67],
        [118, 78],
        [109, 86],
      ];
    if (!have)
      return (
        t.missing(chute, false) +
        t.missing(
          [
            [137, 104],
            [137, 32],
          ],
          false,
        ) +
        t.missing(
          [
            [146, 104],
            [146, 32],
          ],
          false,
        )
      );
    return (
      [40, 51, 62, 73, 84, 95]
        .map((y) =>
          t.rod(
            [
              [136, y],
              [141, y + 0.2],
              [146, y],
            ],
            "metal",
            3,
          ),
        )
        .join("") +
      t.rod(
        [
          [136, 104.6],
          [136.2, 62],
          [136, 20],
        ],
        "purple",
        4.4,
      ) +
      t.rod(
        [
          [146, 104.6],
          [146.2, 62],
          [146, 20],
        ],
        "purple",
        4.4,
      ) +
      t.line(chute, 9.4) +
      t.line(chute, 7, "orange") +
      t.line(
        [
          [133.4, 32.8],
          [128.4, 39],
          [128, 52],
        ],
        1,
        "page",
      )
    );
  },
  splash: () => {
    const t = sketch(727),
      arc = (dx, dy) => [
        [62, 26],
        [69, 23.6],
        [77, 30],
        [82 + dx, 45],
        [84.4 + dx, 80 + dy],
      ],
      drop = (x, y, s) =>
        t.shape(
          sketch.place(
            [
              [0, -4, 1],
              [2.4, 0.4],
              [0, 3],
              [-2.4, 0.4],
            ],
            x,
            y,
            0,
            s,
          ),
          "blue",
          0.8,
          0.2,
        );
    return (
      /* the water, and a duck having a shower on the raft */
      t.line(arc(0, 6), 3.4, "blue") +
      t.line(arc(-4, 2), 1.5, "blue") +
      t.line(arc(4, -4), 1.5, "blue") +
      t.shape(
        [
          [78, 101.4, 1],
          [77.4, 95, 1],
          [81.6, 96.8],
          [84, 96],
          [83.4, 91.8],
          [86.4, 88.4],
          [90.8, 89.4],
          [92, 93.4],
          [91, 96.4],
          [93.4, 99],
          [91.6, 102.4],
          [84, 103],
        ],
        "yellow",
        1.1,
        0.4,
      ) +
      t.shape(
        [
          [91.6, 92, 1],
          [96.4, 93.8, 1],
          [91.6, 95.4, 1],
        ],
        "orange",
        0.85,
        0.2,
      ) +
      t.dot(88.8, 92.2, 0.9) +
      t.line(
        [
          [82.4, 99],
          [85, 100.4],
          [87.6, 98.6],
        ],
        0.8,
      ) +
      drop(74, 90, 0.9) +
      drop(97, 86, 0.9) +
      drop(94.4, 79, 0.7) +
      drop(76.4, 81.6, 0.7)
    );
  },
};
function backyardToy(have, label) {
  const [pool, gauge, jack, raft, hose, nozzle, slide] = have;
  return toyPicture(
    [
      backyardArt.ground(),
      backyardArt.slide(slide),
      backyardArt.pool(pool),
      backyardArt.gauge(gauge),
      backyardArt.raft(raft),
      backyardArt.hose(hose),
      backyardArt.nozzle(nozzle),
      backyardArt.jack(jack),
      have.every(Boolean) && backyardArt.splash(),
    ],
    label,
    "-3 16 156 132",
    true,
  );
}
/* ---------- Chapter 14: backyard water day ----------
   g = 10 m/s², water 1000 kg/m³, air 101 kPa, as in the Ch 14 notes.
   Mission 0 (14.1, 14.2, 14.4, prediction): friends climb onto a foam raft. It goes under when its bottom is t deep;
     the gauge pressure there, ρgt, times the area holds up the raft plus the friends (Archimedes seen from inside).
   Mission 1 (14.1, 14.3, command): hold a car still on a floor jack. F1 = Mg(d1/d2)². Too little and the car settles
     back onto its tire, too much and it rises to the top of the jack (a = g(r − 1), r = sent ÷ right).
   Mission 2 (14.5, 14.6, 14.7, command): thumb on the hose. Same flow Q through a smaller hole: A2/A1 = v1/v2,
     with v2 = D/√(2h/g) to land in a bucket D away. Bernoulli and viscosity in the after text.
   backyardNewMission redraws until the right choice succeeds and every wrong one misses by at least 2.5 tolerances. */
const BACKYARD_MISSIONS = ["Pile onto the raft", "Hold up the car", "Thumb on the hose"],
  BACKYARD_G = 10,
  BACKYARD_RHO = 1000,
  BACKYARD_ATM = 101000,
  BACKYARD_HOSE = 0.016;
const BACKYARD_UP = 0.15,
  BACKYARD_DOWN = 0.12;
function backyardTolerance(m) {
  return m.kind === 0 ? 0.4 : m.kind === 1 ? 0.03 * m.F1 : 0.04 * m.D;
}
function backyardQuestions(k) {
  if (k === 0) {
    const L = pickOne([1.6, 1.8, 2]),
      Wd = pickOne([0.8, 0.9, 1]),
      t = pickOne([0.12, 0.15, 0.18, 0.2]),
      rf = pickOne([30, 40, 50]),
      mf = pickOne([45, 50, 55, 60]);
    const A = L * Wd,
      mr = rf * t * A,
      p = BACKYARD_RHO * BACKYARD_G * t,
      lift = p * A,
      wr = mr * BACKYARD_G,
      x = (lift - wr) / (mf * BACKYARD_G),
      N = Math.floor(x),
      fr = x - N;
    if (N < 2 || N > 7 || fr < 0.15 || fr > 0.85) return null;
    const tc = Math.round(t * 100);
    const ch = [
      { n: N, ok: true },
      {
        n: N + 1,
        fb: `The lift is enough for ${fmtNum(x)} friends, but nobody can be part of a friend. Rounding up puts one friend too many on the raft, and it goes under.`,
      },
      {
        n: Math.floor((lift - wr) / mf),
        fb: "The lift is a force in newtons, but each friend's mass is in kilograms. Divide by each friend's weight, \\(mg\\).",
      },
      {
        n: Math.floor(((BACKYARD_ATM + p) * A - wr) / (mf * BACKYARD_G)),
        fb: "That uses absolute pressure. The air pushes down on top of the raft just as hard as it pushes up through the water, so it cancels. Only the gauge pressure \\(\\rho g t\\) holds anyone up.",
      },
    ];
    ch.forEach((c) => (c.t = `${c.n.toLocaleString("en-US")} friends`));
    return {
      kind: 0,
      L,
      Wd,
      t,
      rf,
      mf,
      A,
      mr,
      lift,
      wr,
      x,
      N,
      choices: dedupe(ch),
      q: `Your foam raft is ${L} m long, ${Wd} m wide and ${tc} cm thick, and the foam has a density of \\(${rf}\\ \\text{kg/m}^3\\). Friends of ${mf} kg each climb on one at a time. How many can sit on it before its top goes under the water? Use \\(g = 10\\ \\text{m/s}^2\\) and water at \\(1000\\ \\text{kg/m}^3\\).`,
      work: `\\begin{aligned}p&=\\rho g t=(1000)(10)(${t})\\\\&=${numberTex(p)}\\ \\text{Pa}\\\\F&=pA=(${numberTex(p)})(${L})(${Wd})\\\\&=${numberTex(lift)}\\ \\text{N}\\\\w&=\\rho_f tAg=(${rf})(${fmtNum(t * A, true)})(10)\\\\&=${fmtNum(wr, true)}\\ \\text{N}\\\\N&=\\tfrac{F-w}{mg}=\\tfrac{${numberTex(lift - wr)}}{${mf * 10}}=${fmtNum(x, true)}\\ \\Rightarrow\\ ${N}\\end{aligned}`,
      after: `At the edge of sinking, the bottom of the raft sits ${tc} cm deep, and the water pushes up on it with \\(F = \\rho g t A\\). That is exactly the weight of the water the raft pushes aside, \\(\\rho V g\\): Archimedes' principle (14.4) seen from the inside. A gauge under the raft reads only the extra pressure from the water (14.2), because the air above cancels out.`,
    };
  }
  if (k === 1) {
    const M = pickOne([600, 650, 700, 750, 800, 850, 900]),
      d1 = pickOne([1.5, 2, 2.5]),
      d2 = pickOne([5, 6, 7.5, 8]);
    if (d2 / d1 < 2.4) return null;
    const F2 = M * BACKYARD_G,
      q = (d1 / d2) ** 2,
      F1 = F2 * q,
      A1 = Math.PI * (d1 / 200) ** 2,
      p = F1 / A1;
    const ch = [
      { F: F1, ok: true },
      {
        F: (F2 * d1) / d2,
        fb: "A piston's area goes as its diameter squared, \\(A = \\pi d^2/4\\), so the force ratio is \\((d_1/d_2)^2\\), not \\(d_1/d_2\\).",
      },
      {
        F: F2 / q,
        fb: "That's the ratio upside down. The small piston needs the small force: \\(F_1 = F_2 A_1/A_2\\).",
      },
      { F: M * q, fb: "The jack has to hold up the car's weight, \\(Mg\\) in newtons, not its mass in kilograms." },
    ];
    ch.forEach((c) => {
      c.F = round3(c.F);
      c.t = `${numberText(c.F)} N`;
    });
    return {
      kind: 1,
      M,
      d1,
      d2,
      F2,
      F1,
      A1,
      p,
      ratio: 1 / q,
      choices: dedupe(ch),
      q: `Your floor jack holds up the front of a car, carrying ${M} kg of it. The small pump piston is ${d1} cm across and the big lift piston is ${d2} cm across. While a friend slides the jack stands under, how hard must you push on the small piston to hold the car still? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}F_2&=Mg=(${M})(10)=${numberTex(F2)}\\ \\text{N}\\\\\\tfrac{F_1}{A_1}&=\\tfrac{F_2}{A_2}\\ \\Rightarrow\\ F_1=F_2\\left(\\tfrac{d_1}{d_2}\\right)^2\\\\F_1&=(${numberTex(F2)})\\left(\\tfrac{${d1}}{${d2}}\\right)^2=${numberTex(F1)}\\ \\text{N}\\end{aligned}`,
      after: `The oil pressure is \\(p = F_1/A_1 = ${fmtNum(p / 1e6, true)}\\ \\text{MPa}\\), about ${Math.round(p / BACKYARD_ATM)} times the air pressure around you, and Pascal's principle (14.3) carries it to the big piston. A real jack's handle is also a lever, so your hand pushes even less. The catch: to raise the car 1 cm, the small piston has to travel ${fmtNum(1 / q)} cm, so you still do all the work.`,
    };
  }
  const Q = pickOne([12, 15, 18, 20, 24]),
    h = pickOne([0.8, 1, 1.2]),
    D = pickOne([3, 3.5, 4, 4.5, 5, 5.5, 6]);
  const A1 = Math.PI * (BACKYARD_HOSE / 2) ** 2,
    Qs = Q / 60000,
    v1 = Qs / A1,
    tf = Math.sqrt((2 * h) / BACKYARD_G),
    v2 = D / tf,
    f = v1 / v2;
  if (f < 0.08 || f > 0.3) return null;
  const ch = [
    { f, ok: true },
    {
      f: f / Math.SQRT2,
      fb: "The fall time is \\(t = \\sqrt{2h/g}\\), from \\(h = \\tfrac12 gt^2\\). Without the 2 the time is too short, so you asked for too much speed and the water flew past.",
    },
    {
      f: f * f,
      fb: "Water flows through the area of the opening, so \\(A_1v_1 = A_2v_2\\). Treating the diameters that way makes the hole far too small.",
    },
    {
      f: 1 - f,
      fb: "That's how much to cover, not how much to leave open. With most of the hole open, the water barely speeds up.",
    },
  ];
  ch.forEach((c) => {
    c.f = Number((100 * c.f).toPrecision(3)) / 100;
    c.t = `${fmtNum(100 * c.f)}% open`;
  });
  return {
    kind: 2,
    Q,
    h,
    D,
    A1,
    Qs,
    v1,
    tf,
    v2,
    f,
    R0: v1 * tf,
    choices: dedupe(ch),
    q: `Your garden hose is 1.6 cm across inside and lets out ${Q} liters of water per minute. You hold the end level, ${h} m above the lawn, and want the water to land in a bucket ${D} m away. What percent of the opening should you leave uncovered with your thumb? Use \\(g = 10\\ \\text{m/s}^2\\) and \\(1\\ \\text{L} = 10^{-3}\\ \\text{m}^3\\).`,
    work: `\\begin{aligned}Q&=\\tfrac{${Q}\\times10^{-3}}{60}=${fmtNum(Qs * 1e4, true)}\\times10^{-4}\\ \\text{m}^3/\\text{s}\\\\A_1&=\\pi(0.008)^2=${fmtNum(A1 * 1e4, true)}\\times10^{-4}\\ \\text{m}^2\\\\v_1&=\\tfrac{Q}{A_1}=${fmtNum(v1, true)}\\ \\text{m/s}\\\\t&=\\sqrt{\\tfrac{2h}{g}}=${fmtNum(tf, true)}\\ \\text{s}\\\\v_2&=\\tfrac{D}{t}=${fmtNum(v2, true)}\\ \\text{m/s}\\\\\\tfrac{A_2}{A_1}&=\\tfrac{v_1}{v_2}=${fmtNum(f, true)}=${fmtNum(100 * f, true)}\\%\\end{aligned}`,
    after: `With no thumb, the water lands only ${fmtNum(v1 * tf)} m away. Your thumb adds no water; the same flow squeezes through a smaller hole, so it must leave faster (14.5). Inside the hose the water moves slowly at high pressure and trades that pressure for speed in the jet (Bernoulli, 14.6). A long, thin hose lets out less water because viscosity drags on it (14.7), and in a real hose the flow drops a little as you cover more, so this answer is a good first guess rather than exact.`,
  };
}
function backyardRaft(m, n) {
  const show = Math.min(n, m.N + 1),
    sunk = n > m.N,
    T0 = 0.5,
    dT = 0.9;
  const dep = (k) => (m.mr + k * m.mf) / (BACKYARD_RHO * m.A);
  const tEnd = T0 + dT * Math.max(0, show - 1) + 0.3 + (sunk ? 1.3 : 1.1);
  const arrive = (k) => T0 + dT * (k - 1);
  const depth = (t) => {
    let d = dep(0);
    for (let k = 1; k <= show; k++) {
      const tk = arrive(k) + 0.3;
      if (t < tk) break;
      const u = t - tk;
      if (k > m.N) {
        const s = Math.min(1, u / 0.9);
        return d + (m.t + 0.1 - d) * (s * s * (3 - 2 * s));
      }
      d = d + (dep(k) - d) * (1 - Math.exp(-u / 0.18) * Math.cos(11 * u));
    }
    return d;
  };
  const count = (t) => {
    let c = 0;
    for (let k = 1; k <= show; k++) if (t >= arrive(k)) c = k;
    return c;
  };
  return { tEnd, show, sunk, depth, count, arrive, n, hit: n === m.N, miss: Math.abs(n - m.N) };
}
function backyardJack(m, F) {
  const tol = backyardTolerance(m),
    r = F / m.F1,
    hold = Math.abs(F - m.F1) <= tol,
    a = hold ? 0 : BACKYARD_G * (r - 1),
    tEnd = 3;
  const y = (t) => {
    if (hold || t < 0.4) return 0;
    const u = t - 0.4,
      v = 0.5 * a * u * u;
    return Math.max(-BACKYARD_DOWN, Math.min(BACKYARD_UP, v));
  };
  return { tEnd, r, hold, a, y, hit: hold, miss: Math.abs(F - m.F1), up: r > 1 };
}
function backyardHose(m, f) {
  const v = m.v1 / f,
    R = v * m.tf,
    T0 = 0.3,
    tEnd = T0 + m.tf + 1.2;
  return { tEnd, T0, v, R, hit: Math.abs(R - m.D) <= backyardTolerance(m), miss: Math.abs(R - m.D) };
}
function backyardPhysics(m, c) {
  if (m.kind === 0) return backyardRaft(m, c.n);
  if (m.kind === 1) return backyardJack(m, c.F);
  return backyardHose(m, c.f);
}
function backyardNewMission(k) {
  for (let tries = 0; tries < 500; tries++) {
    const m = backyardQuestions(k);
    if (!m || m.choices.length < 4) continue;
    const tol = backyardTolerance(m);
    if (!m.choices.every((c) => (c.ok ? backyardPhysics(m, c).hit : backyardPhysics(m, c).miss >= 2.5 * tol))) continue;
    return m;
  }
}
/* a kid in a swimsuit: sitting on the raft, or standing on the deck */
function backyardKid(ctx, col, x, y, c, sit) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = col(c);
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  if (sit) {
    ctx.moveTo(0, -2);
    ctx.lineTo(0, -14);
    ctx.moveTo(0, -2);
    ctx.lineTo(6, -2);
    ctx.lineTo(8, 4);
    ctx.moveTo(0, -11);
    ctx.lineTo(5, -6);
  } else {
    ctx.moveTo(0, -12);
    ctx.lineTo(0, -24);
    ctx.moveTo(0, -12);
    ctx.lineTo(-3, 0);
    ctx.moveTo(0, -12);
    ctx.lineTo(3, 0);
    ctx.moveTo(0, -21);
    ctx.lineTo(-5, -15);
    ctx.moveTo(0, -21);
    ctx.lineTo(5, -15);
  }
  ctx.stroke();
  ctx.fillStyle = col(c);
  ctx.beginPath();
  ctx.arc(0, sit ? -18.5 : -28.5, 4.2, 0, 7);
  ctx.fill();
  ctx.restore();
}
/* open part of the hose end (a circular segment at the bottom) for a given open fraction */
function backyardSeg(f) {
  let lo = 0,
    hi = 2;
  for (let i = 0; i < 40; i++) {
    const hm = (lo + hi) / 2,
      a = Math.acos(1 - hm) - (1 - hm) * Math.sqrt(Math.max(0, 2 * hm - hm * hm));
    if (a / Math.PI < f) lo = hm;
    else hi = hm;
  }
  return (lo + hi) / 2;
}
function backyardAnimation(t, F, m) {
  const canvas = startCanvas();
  if (!canvas) return;
  const { ctx, W, H, col } = canvas;
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre,
    tt = pre ? 0 : Math.min(t, F.tEnd);
  ctx.font = "11px 'IBM Plex Mono', monospace";
  ctx.textBaseline = "middle";
  const result = (ok, txt) => {
    ctx.font = "bold 12px 'IBM Plex Mono', monospace";
    ctx.textAlign = "left";
    ctx.fillStyle = col(ok ? "--good" : "--bad");
    ctx.fillText(txt, 12, 46);
    ctx.font = "11px 'IBM Plex Mono', monospace";
  };
  if (m.kind === 0) {
    const Ys = Math.round(H * 0.6),
      sc = (W * 0.56) / m.L,
      VX = 2,
      rw = m.L * sc,
      rx0 = (W - rw) / 2 + 8,
      th = m.t * sc * VX,
      dk = Math.max(16, rx0 - 46);
    const d = F.depth(pre ? 0 : tt),
      top = Ys - (m.t - d) * sc * VX,
      bot = top + th;
    /* deck on both sides, pool water between */
    ctx.fillStyle = col("--muted");
    ctx.globalAlpha = 0.35;
    ctx.fillRect(0, Ys - 14, dk, H);
    ctx.fillRect(W - 14, Ys - 14, 14, H);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, Ys - 14);
    ctx.lineTo(dk, Ys - 14);
    ctx.lineTo(dk, H);
    ctx.moveTo(W, Ys - 14);
    ctx.lineTo(W - 14, Ys - 14);
    ctx.lineTo(W - 14, H);
    ctx.stroke();
    ctx.fillStyle = col("--accent-soft");
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.3;
    ctx.fillRect(rx0, top, rw, th);
    ctx.strokeRect(rx0, top, rw, th);
    const nOn = pre ? 0 : F.count(tt),
      show = pre ? 0 : F.show;
    const cols = ["--petal-1", "--petal-3", "--petal-4", "--petal-6", "--leaf", "--petal-2", "--petal-5", "--accent"];
    for (let k = 1; k <= nOn; k++) {
      const xk = rx0 + (rw * (k - 0.5)) / show - 4,
        u = Math.min(1, (tt - F.arrive(k)) / 0.3),
        yk = top - (1 - u) * (1 - u) * 34;
      backyardKid(ctx, col, xk, yk, cols[(k - 1) % 8], true);
    }
    /* water drawn over the raft so the part below the surface looks wet */
    ctx.fillStyle = col("--petal-5");
    ctx.globalAlpha = 0.28;
    ctx.fillRect(dk, Ys, W - 14 - dk, H - Ys);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col("--petal-5");
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(dk, Ys);
    ctx.lineTo(W - 14, Ys);
    ctx.stroke();
    /* friends still waiting on the deck */
    if (c) {
      const wait = pre ? c.n : c.n - nOn,
        showW = Math.min(2, Math.max(0, wait));
      for (let i = 0; i < showW; i++) backyardKid(ctx, col, 10 + i * 14, Ys - 14, cols[(nOn + i) % 8], false);
      if (wait > 0 && !pre) {
        ctx.fillStyle = col("--muted");
        ctx.textAlign = "left";
        ctx.fillText(wait > 2 ? `+${(wait - 2).toLocaleString("en-US")} more` : "waiting", 4, Ys - 58);
      }
    }
    /* depth of the raft's bottom, and the gauge pressure there */
    const ax = rx0 + rw + 12;
    ctx.strokeStyle = col("--accent");
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(ax, Ys);
    ctx.lineTo(ax, bot);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(ax - 4, bot);
    ctx.lineTo(ax + 4, bot);
    ctx.stroke();
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "left";
    ctx.fillText("d", ax + 4, (Ys + bot) / 2);
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText("heights drawn 2 times taller", W - 20, H - 12);
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "left";
    ctx.fillText(`friends on: ${nOn}   d = ${(Math.min(d, m.t + 0.1) * 100).toFixed(1)} cm`, 12, 14);
    ctx.textAlign = "right";
    ctx.fillText(`gauge p = ${((BACKYARD_RHO * BACKYARD_G * Math.min(d, m.t)) / 1000).toFixed(2)} kPa`, W - 12, 14);
    if (c && !pre) {
      ctx.fillStyle = col("--accent");
      ctx.textAlign = "left";
      ctx.fillText(`you said: ${c.t}`, 12, 30);
      const fb = (m.t - d) * 100;
      ctx.textAlign = "right";
      ctx.fillStyle = col(fb > 0 ? "--muted" : "--bad");
      ctx.fillText(fb > 0 ? `top ${fb.toFixed(1)} cm above water` : "top under water", W - 12, 30);
    }
    if (ended) result(F.hit, F.hit ? "Spot on" : F.sunk ? "It went under" : "Room to spare");
    return;
  }
  if (m.kind === 1) {
    const gy = H - 26,
      px = Math.min(14, (W * 0.36) / m.d2),
      xs = W * 0.2,
      xb = W * 0.62,
      ws = m.d1 * px,
      wb = m.d2 * px,
      cylTop = gy - 150,
      base = gy - 14;
    const y = pre ? 0 : F.y(tt),
      ly = y * 240,
      /* oil only moves from one cylinder to the other: when the big piston rises, the small one goes down */
      sy = Math.max(-30, Math.min(70, ly * m.ratio));
    const pb = gy - 118 - ly,
      ps = gy - 118 + sy;
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
    /* oil: both cylinders and the channel under them */
    ctx.fillStyle = col("--petal-2");
    ctx.globalAlpha = 0.45;
    ctx.fillRect(xs - ws / 2, ps + 10, ws, base - ps - 10);
    ctx.fillRect(xb - wb / 2, pb + 10, wb, base - pb - 10);
    ctx.fillRect(xs + ws / 2, base - 14, xb - wb / 2 - xs - ws / 2, 14);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(xs - ws / 2, cylTop);
    ctx.lineTo(xs - ws / 2, base);
    ctx.lineTo(xb + wb / 2, base);
    ctx.lineTo(xb + wb / 2, cylTop);
    ctx.moveTo(xs + ws / 2, cylTop);
    ctx.lineTo(xs + ws / 2, base - 14);
    ctx.lineTo(xb - wb / 2, base - 14);
    ctx.lineTo(xb - wb / 2, cylTop);
    ctx.stroke();
    ctx.fillStyle = col("--muted");
    ctx.fillRect(xs - ws / 2 + 1, ps, ws - 2, 10);
    ctx.fillRect(xb - wb / 2 + 1, pb, wb - 2, 10);
    ctx.strokeRect(xs - ws / 2 + 1, ps, ws - 2, 10);
    ctx.strokeRect(xb - wb / 2 + 1, pb, wb - 2, 10);
    /* lift rod and the front of the car */
    const cb = pb - 36;
    ctx.fillStyle = col("--muted");
    ctx.fillRect(xb - 6, cb, 12, pb - cb);
    ctx.strokeRect(xb - 6, cb, 12, pb - cb);
    const wx = Math.min(W - 24, xb + wb / 2 + 26),
      wr = 18;
    ctx.fillStyle = col("--card");
    ctx.beginPath();
    ctx.roundRect(xb - 80, cb - 30, W - xb + 100, 30, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = col("--accent-soft");
    ctx.beginPath();
    ctx.roundRect(xb - 40, cb - 52, W - xb + 60, 24, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = col("--ink");
    ctx.beginPath();
    ctx.arc(wx, cb - 4, wr, 0, 7);
    ctx.fill();
    ctx.fillStyle = col("--muted");
    ctx.beginPath();
    ctx.arc(wx, cb - 4, 7, 0, 7);
    ctx.fill();
    /* your push */
    const ah = pre ? 0 : 1;
    ctx.strokeStyle = col("--accent");
    ctx.fillStyle = col("--accent");
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(xs, ps - 44);
    ctx.lineTo(xs, ps - 6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(xs - 6, ps - 12);
    ctx.lineTo(xs, ps - 2);
    ctx.lineTo(xs + 6, ps - 12);
    ctx.fill();
    ctx.textAlign = "left";
    ctx.fillText("F₁", xs - 5, ps - 60);
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "center";
    ctx.fillText(`${m.d1} cm`, xs, base + 8);
    ctx.fillText(`${m.d2} cm`, xb, base + 8);
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "left";
    ctx.fillText(`t = ${tt.toFixed(1)} s   car moved ${(y * 100).toFixed(1)} cm`, 12, 14);
    if (c && !pre) {
      ctx.fillStyle = col("--accent");
      ctx.fillText(`push: ${c.t}`, 12, 30);
      const p = c.F / m.A1;
      ctx.fillStyle = col("--muted");
      ctx.textAlign = "right";
      ctx.fillText(`oil p = ${fmtNum(p / 1e6)} MPa`, W - 12, 30);
      ctx.fillText(`lift ${numberText(c.F * m.ratio)} N`, W - 12, 46);
      ctx.fillText(`weight ${numberText(m.F2)} N`, W - 12, 62);
    } else {
      ctx.fillStyle = col("--muted");
      ctx.textAlign = "right";
      ctx.fillText(`weight on jack ${numberText(m.F2)} N`, W - 12, 30);
    }
    if (ended) result(F.hit, F.hit ? "Held steady" : F.up ? "Shot up" : "Car dropped");
    return;
  }
  /* mission 2: side view of the lawn, to scale */
  const Xmax = 1.55 * m.D,
    x0 = 26,
    sc = (W - x0 - 14) / Xmax,
    gy = H - 28,
    X = (x) => x0 + x * sc,
    Y = (y) => gy - y * sc;
  ctx.fillStyle = col("--leaf");
  ctx.globalAlpha = 0.25;
  ctx.fillRect(0, gy, W, H - gy);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, gy);
  ctx.lineTo(W, gy);
  ctx.stroke();
  const stp = sc < 34 ? 2 : 1;
  ctx.fillStyle = col("--muted");
  ctx.textAlign = "center";
  for (let x = 0; x <= Xmax + 1e-9; x += stp) {
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(X(x), gy);
    ctx.lineTo(X(x), gy + 4);
    ctx.stroke();
    ctx.fillText(`${x} m`, Math.min(X(x), W - 18), gy + 14);
  }
  /* you, holding the hose level at h */
  const hy = Y(m.h),
    hx = X(0);
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  const sh = Y(1.7);
  ctx.beginPath();
  ctx.moveTo(hx - 10, gy);
  ctx.lineTo(hx - 6, Y(0.9));
  ctx.lineTo(hx - 2, gy);
  ctx.moveTo(hx - 6, Y(0.9));
  ctx.lineTo(hx - 6, Y(1.45));
  ctx.moveTo(hx - 6, Y(1.35));
  ctx.lineTo(hx, hy);
  ctx.stroke();
  ctx.fillStyle = col("--ink");
  ctx.beginPath();
  ctx.arc(hx - 6, sh + 0.12 * sc, Math.max(4, 0.12 * sc), 0, 7);
  ctx.fill();
  ctx.strokeStyle = col("--leaf");
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.quadraticCurveTo(hx - 20, gy - 4, 0, gy - 2);
  ctx.stroke();
  ctx.lineCap = "butt";
  /* the bucket */
  const bw = 0.34 * sc,
    bh = 0.32 * sc,
    bx = X(m.D);
  ctx.fillStyle = col("--petal-1");
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(bx - bw / 2, gy - bh);
  ctx.lineTo(bx + bw / 2, gy - bh);
  ctx.lineTo(bx + bw * 0.38, gy);
  ctx.lineTo(bx - bw * 0.38, gy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  /* fence at the far edge */
  ctx.strokeStyle = col("--muted");
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 3; i++) {
    ctx.moveTo(W - 6 - i * 6, gy);
    ctx.lineTo(W - 6 - i * 6, gy - 26);
  }
  ctx.moveTo(W - 20, gy - 8);
  ctx.lineTo(W - 2, gy - 8);
  ctx.moveTo(W - 20, gy - 20);
  ctx.lineTo(W - 2, gy - 20);
  ctx.stroke();
  const arc = (v, s1, color, lw, dash) => {
    ctx.strokeStyle = col(color);
    ctx.lineWidth = lw;
    ctx.setLineDash(dash || []);
    ctx.beginPath();
    let first = true;
    for (let s = 0; s <= s1 + 1e-9; s += s1 / 60) {
      const x = v * s,
        y = m.h - 5 * s * s;
      if (X(x) > W - 8) break;
      if (first) {
        ctx.moveTo(X(x), Y(y));
        first = false;
      } else ctx.lineTo(X(x), Y(y));
    }
    ctx.stroke();
    ctx.setLineDash([]);
  };
  if (!pre) {
    arc(m.v1, m.tf, "--muted", 1.2, [3, 3]);
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "center";
    ctx.textAlign = "left";
    ctx.fillText("no thumb", Math.max(X(m.R0) + 4, x0 + 16), gy - 10);
    const s = Math.min(m.tf, tt - F.T0);
    if (s > 0) {
      arc(F.v, s, "--petal-5", 3);
      if (s >= m.tf && X(F.R) < W - 8) {
        ctx.strokeStyle = col("--petal-5");
        ctx.lineWidth = 1.4;
        const sx = X(F.R);
        for (let i = -1; i <= 1; i++) {
          ctx.beginPath();
          ctx.moveTo(sx, gy - 2);
          ctx.lineTo(sx + i * 7, gy - 10 - (i ? 0 : 4));
          ctx.stroke();
        }
      }
    }
  }
  /* end view of the hose with your thumb over the top */
  const ix = W - 36,
    iy = 96,
    ir = 20;
  ctx.save();
  ctx.beginPath();
  ctx.arc(ix, iy, ir, 0, 7);
  ctx.clip();
  ctx.fillStyle = col("--petal-5");
  ctx.globalAlpha = 0.6;
  ctx.fillRect(ix - ir, iy - ir, 2 * ir, 2 * ir);
  ctx.globalAlpha = 1;
  if (c) {
    const hs = backyardSeg(c.f);
    ctx.fillStyle = col("--pot");
    ctx.fillRect(ix - ir, iy - ir, 2 * ir, (2 - hs) * ir);
  }
  ctx.restore();
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(ix, iy, ir, 0, 7);
  ctx.stroke();
  ctx.fillStyle = col("--muted");
  ctx.textAlign = "center";
  ctx.fillText(c ? `${fmtNum(100 * c.f)}% open` : "hose end", ix, iy + ir + 12);
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "left";
  ctx.fillText(`t = ${tt.toFixed(2)} s${!pre ? `   jet ${fmtNum(F.v)} m/s` : ""}`, 12, 14);
  ctx.fillStyle = col("--muted");
  ctx.textAlign = "right";
  ctx.fillText(`flow ${m.Q} L/min`, W - 12, 14);
  if (c && !pre) {
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "left";
    ctx.fillText(`you left ${c.t}`, 12, 30);
  }
  if (ended) result(F.hit, F.hit ? "In the bucket" : F.R < m.D ? "Fell short" : "Overshot");
}
TOYS.yard.game = {
  title: "Backyard water day",
  intro: "Water and oil here follow this chapter's fluid rules exactly. Plan it, then try it.",
  names: BACKYARD_MISSIONS,
  make: backyardNewMission,
  ms: (m) => (m.kind === 0 ? Math.min(9000, 1800 + 900 * Math.min(9, m.N + 1)) : m.kind === 1 ? 3600 : 4200),
  sim: (m) => backyardPhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  draw: backyardAnimation,
  outcome: (F, m) => {
    const c = m.choices[GAME.pick == null ? 0 : GAME.pick];
    if (m.kind === 0)
      return F.hit
        ? `${m.N} friends fit with the top just above the water. One more would sink it.`
        : F.sunk
          ? `The raft held ${m.N} friends. Friend number ${m.N + 1} pushed it under.`
          : `Everyone fit, with room to spare.`;
    if (m.kind === 1)
      return F.hit
        ? "The car held still while the jack stands went under."
        : F.up
          ? "Too hard: the car shot up to the top of the jack."
          : `Too gentle: the car sank to the bottom of the jack. It needed ${numberText(m.F1)} N.`;
    return F.hit
      ? `The water landed in the bucket, ${fmtNum(m.D)} m away.`
      : F.R < m.D
        ? `The water only reached ${fmtNum(F.R)} m.`
        : `The water flew past the bucket and landed ${fmtNum(F.R)} m away.`;
  },
  right: "Nice!",
  go: "Try it",
  pickFirst: "Pick an answer to try it",
  again: "Try again with new numbers",
  cvLabel: "Backyard",
  notReadyTitle: "The backyard isn't ready yet",
  notReady: "Each plant in your garden that blooms adds a part to the backyard. Bloom all seven to play.",
};
