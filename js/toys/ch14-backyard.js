/* Chapter 14: Backyard water day
   What you see, and where it is in this file:
   TOYS.yard: its name, the names of its parts, and its messages
   backyardToy: the toy itself, drawn part by part as plants bloom
   backyardQuestions: the minigame's questions and answers
   backyardSceneArt, backyardScene: its pictures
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
/* ---------- the minigame's pictures ----------
   All three are flat side views with the ground cut open: the pool, the jack's cylinders under the garage floor, and the lawn. */
/* the friends on the raft, in the order they climb on */
const BACKYARD_KIDS = [
  { shirt: "yellow", pants: "yellow", skin: "skin-brown", hair: "puffs" },
  { shirt: "teal", pants: "teal", skin: "skin-tan", hair: "short", tone: "hair-brown" },
  { shirt: "coral", pants: "coral", skin: "skin-brown", hair: "bun" },
  { shirt: "purple", pants: "purple", skin: "skin-brown", hair: "curly" },
  { shirt: "orange", pants: "orange", skin: "skin-tan", hair: "long" },
  { shirt: "blue", pants: "blue", skin: "skin-brown", hair: "short" },
  { shirt: "pink", pants: "pink", skin: "skin-tan", hair: "bun", tone: "hair-brown" },
  { shirt: "leaf", pants: "leaf", skin: "skin-brown", hair: "cap", tone: "red" },
];
const backyardSceneArt = {
  /* a friend sitting with the legs forward. (0, 0) is the seat */
  sitter: (i) => {
    const t = sketch(2301 + i),
      o = BACKYARD_KIDS[i % 8],
      leg = (dy) =>
        t.rod(
          [
            [-1, -3.4 + dy],
            [8, -4 + dy, 1],
            [10, 3 + dy],
          ],
          o.skin,
          3.8,
        );
    return (
      leg(-0.8) +
      sceneAt(
        0,
        14.6,
        props.person(t, {
          ...o,
          legs: false,
          front: [
            [4.6, -25],
            [9, -21.4],
            [11, -18],
          ],
        }),
      ) +
      leg(0.6) +
      t.shape(
        [
          [-5.6, -3.6, 1],
          [1, -4.4, 1],
          [3.6, -5.6],
          [4, -0.6, 1],
          [-5, 0, 1],
        ],
        o.pants,
        0.85,
        0.2,
      )
    );
  },
  waiter: (i) => props.person(sketch(2311 + i), { ...BACKYARD_KIDS[i % 8], shoes: BACKYARD_KIDS[i % 8].skin }),
  /* the foam raft: (0, 0) is its top left corner */
  raft: (w, h) => {
    const t = sketch(2321),
      box = sketch.corners(
        [
          [0, 0],
          [w, 0],
          [w, h],
          [0, h],
        ],
        Math.min(6, h * 0.3),
      );
    return (
      t.fill(box, "page", 0) +
      t.fill(box, "pink", 0) +
      [0.12, 0.42, 0.72]
        .map((f) =>
          t.fill(
            [
              [w * f, 1, 1],
              [w * (f + 0.14), 1, 1],
              [w * (f + 0.14), h - 1, 1],
              [w * f, h - 1, 1],
            ],
            "blush",
            0,
          ),
        )
        .join("") +
      t.line(box, 1.25, "pen", true)
    );
  },
  /* the front of a car, facing left. (0, 0) is the middle of its front wheel */
  car: (w) => {
    const t = sketch(2333);
    return (
      t.shape(
        [
          [-58, 3, 1],
          [-61, -9],
          [-57, -19],
          [-20, -27, 1],
          [4, -29, 1],
          [w, -29, 1],
          [w, 5, 1],
          [24, 5, 1],
          [16, -13],
          [0, -20],
          [-16, -13],
          [-24, 5, 1],
        ],
        "teal",
        1.25,
        0.8,
      ) +
      t.shape(
        [
          [-14, -28, 1],
          [12, -51, 1],
          [30, -54],
          [w, -54, 1],
          [w, -28, 1],
        ],
        "teal",
        1.2,
        0.4,
      ) +
      t.shape(
        [
          [-3, -29.6, 1],
          [15.6, -47, 1],
          [28, -48.4, 1],
          [28, -29.6, 1],
        ],
        "glass",
        0.95,
        0.2,
      ) +
      t.shape(
        [
          [33, -48.6, 1],
          [w, -48.6, 1],
          [w, -29.6, 1],
          [33, -29.6, 1],
        ],
        "glass",
        0.95,
        0.2,
      ) +
      t.line(
        [
          [4, -32],
          [13, -42],
        ],
        1.4,
        "page",
      ) +
      t.lines(
        [
          [
            [30.4, -28],
            [30.4, 4],
          ],
          [
            [36, -21],
            [43, -21],
          ],
        ],
        0.95,
      ) +
      t.shape(sketch.ring(-55, -13, 4.4, 8, 5), "yellow", 1, 0) +
      t.shape(
        sketch.corners(
          [
            [-64, -4],
            [-26, -4],
            [-26, 4],
            [-64, 4],
          ],
          2.4,
        ),
        "metal",
        1,
        0.3,
      ) +
      t.shape(sketch.ring(0, 0, 18, 14), "tire", 1.2, 0.4) +
      t.shape(sketch.ring(0, 0, 9.4, 11), "white", 1, 0.2) +
      t.lines(
        [0, 1, 2, 3, 4].map((i) => {
          const a = (i * 2 * Math.PI) / 5 - 1.57;
          return [
            [2 * Math.cos(a), 2 * Math.sin(a)],
            [8 * Math.cos(a), 8 * Math.sin(a)],
          ];
        }),
        0.8,
      ) +
      t.dot(0, 0, 1.8)
    );
  },
  /* a jack stand, h tall. (0, 0) is the middle of its foot */
  stand: (h) => {
    const t = sketch(2341);
    return (
      t.shape(
        [
          [-12, 0, 1],
          [-4, -h + 8, 1],
          [4, -h + 8, 1],
          [12, 0, 1],
          [7, 0, 1],
          [0, -h + 16, 1],
          [-7, 0, 1],
        ],
        "red",
        1,
        0.3,
      ) +
      t.shape(
        sketch.corners(
          [
            [-6, -h],
            [6, -h],
            [6, -h + 8],
            [-6, -h + 8],
          ],
          1,
        ),
        "metal",
        0.95,
        0.2,
      )
    );
  },
  /* the end of the hose up close, with your thumb over the top. (0, 0) is its middle, r how wide it is inside */
  hose: (r, open) => {
    const t = sketch(2351),
      cut = open == null ? null : r - backyardSeg(open) * r,
      w = r + 6;
    return (
      t.shape(sketch.ring(0, 0, r + 6, 14), "leaf", 1.15, 0.3) +
      `<circle r="${r}" fill="var(--art-blue)" stroke="var(--art-pen)" stroke-width="1.2"/>` +
      t.lines(
        [
          [
            [-r * 0.5, r * 0.5],
            [-r * 0.1, r * 0.62],
          ],
          [
            [r * 0.24, r * 0.3],
            [r * 0.56, r * 0.42],
          ],
        ],
        1.2,
        "page",
      ) +
      (cut == null
        ? ""
        : t.shape(
            [
              [-w + 3, -r - 23, 1],
              [-w, -r],
              [-w + 0.6, cut - 6, 1],
              [-w + 5, cut, 1],
              [w - 5, cut, 1],
              [w - 0.6, cut - 6, 1],
              [w, -r],
              [w - 3, -r - 23, 1],
            ],
            "skin-brown",
            1.15,
            0,
          ) +
          t.shape(
            sketch.place(
              [
                [-9, -9, 1],
                [9, -9, 1],
                [10, 1],
                [6, 7],
                [-6, 7],
                [-10, 1],
              ],
              0,
              cut - 10,
            ),
            "blush",
            0.9,
            0,
          ) +
          t.lines(
            [-r - 12, -r - 7].map((y) => [
              [-8, y],
              [0, y + 1.4],
              [8, y],
            ]),
            0.9,
          ))
    );
  },
  bucket: (w, h) => {
    const t = sketch(2357);
    return (
      t.shape(
        [
          [-w / 2, -h, 1],
          [w / 2, -h, 1],
          [w * 0.38, 0, 1],
          [-w * 0.38, 0, 1],
        ],
        "red",
        1.1,
        0.3,
      ) +
      t.line(
        [
          [-w * 0.46, -h + 4],
          [w * 0.46, -h + 4],
        ],
        0.8,
      )
    );
  },
};
/* from a shoulder to a hand, bent down at the elbow */
const backyardArm = (t, [sx, sy], [hx, hy], reach, tone, w) => {
  const d = Math.min(reach - 0.5, Math.hypot(hx - sx, hy - sy)),
    b = Math.sqrt(Math.max(0, (reach * reach) / 4 - (d * d) / 4));
  return t.rod(
    [
      [sx, sy],
      [(sx + hx) / 2 - ((hy - sy) / d) * b, (sy + hy) / 2 + ((hx - sx) / d) * b],
      [hx, hy],
    ],
    tone,
    w,
  );
};
function backyardStage(W, H, m) {
  if (m.kind === 0) {
    const water = Math.round(H * 0.6),
      sc = (W * 0.56) / m.L,
      rw = m.L * sc,
      x0 = (W - rw) / 2 + 8;
    /* heights are drawn twice as tall, so the raft's few centimeters show */
    return { water, up: sc * 2, rw, x0, high: m.t * sc * 2, deck: Math.max(18, x0 - 44), wall: W - 14 };
  }
  if (m.kind === 1) {
    const floor = H - 126,
      bot = H - 30,
      px = Math.min(13, (W * 0.34) / m.d2);
    return {
      floor,
      bot,
      small: { x: W * 0.235, w: m.d1 * px },
      big: { x: W * 0.64, w: m.d2 * px },
      piston: floor + 38,
      wheel: floor - 18 - BACKYARD_DOWN * 240,
      wx: W * 0.64 + 42,
    };
  }
  const x0 = 34,
    sc = Math.min(46, (W - x0 - 14) / (1.55 * m.D)),
    ground = H - 30;
  return { x0, sc, ground, X: (x) => x0 + x * sc, Y: (y) => ground - y * sc, far: (W - x0 - 14) / sc };
}
function backyardScene(W, H, m, F, c) {
  const t = sketch(2371),
    A = backyardSceneArt,
    G = backyardStage(W, H, m),
    say = (x, y, s, anchor = "start", tone = "art-pen") => sceneText(x, y, s, tone, anchor, 0, "");
  if (m.kind === 0) {
    const { water, rw, x0, high, deck, wall } = G,
      n = F.show || m.N + 1,
      hedge = Array.from({ length: Math.round(W / 26) + 2 }, (_, i) => [
        -14 + i * 26,
        water - 40 - (i % 2 ? 9 : 0) - 5 * Math.sin(i * 1.7),
        i % 2 ? 0 : 1,
      ]);
    return (
      props.sun(t, W - 34, 96, 10) +
      props.cloud(t, W * 0.24, 92, 1.1) +
      props.cloud(t, W * 0.58, 78, 0.85) +
      /* a hedge behind the pool */
      t.shape([...hedge, [W + 14, water + 8, 1], [-14, water + 8, 1]], "leaf", 1.05, 0.4) +
      t.lines(
        [0.18, 0.4, 0.61, 0.83].map((f, i) => [
          [W * f, water - 24 - (i % 2) * 5],
          [W * f + 5, water - 21 - (i % 2) * 5],
          [W * f + 10, water - 24.6 - (i % 2) * 5],
        ]),
        0.8,
      ) +
      /* the pool, cut open */
      `<rect x="-2" y="${water}" width="${W + 4}" height="${H - water + 2}" fill="var(--art-blue)"/>` +
      `<g transform="translate(${x0.toFixed(1)} 0)">${scenePart("raft", A.raft(rw, high))}</g>` +
      Array.from({ length: Math.min(n, 9) }, (_, i) => scenePart(`kid${i + 1}`, A.sitter(i), true)).join("") +
      /* water in front, so what's under the surface looks wet */
      `<rect x="-2" y="${water}" width="${W + 4}" height="${H - water + 2}" fill="var(--art-blue)" opacity=".5"/>` +
      t.lines(
        [
          [0.3, 0.52],
          [0.62, 0.4],
          [0.44, 0.74],
          [0.78, 0.66],
          [0.24, 0.86],
        ].map(([f, g]) => {
          const x = W * f,
            y = water + (H - water) * g;
          return [
            [x, y],
            [x + 6, y - 2],
            [x + 12, y],
            [x + 18, y - 2],
          ];
        }),
        1,
        "page",
      ) +
      scenePart(
        "bubbles",
        t.lines(
          [0.2, 0.36, 0.52, 0.7, 0.84].map((f, i) =>
            sketch
              .ring(x0 + rw * f, water + 46 + ((i * 17) % 30), 2.6 + (i % 2), 6)
              .concat([[x0 + rw * f + 2.6 + (i % 2), water + 46 + ((i * 17) % 30)]]),
          ),
          0.9,
          "page",
        ),
        true,
      ) +
      t.line(
        Array.from({ length: Math.round(W / 22) + 2 }, (_, i) => [i * 22 - 8, water + (i % 2 ? 1.1 : -0.9)]),
        1.35,
      ) +
      /* the two sides */
      [
        [-6, deck],
        [wall, W + 6],
      ]
        .map(
          ([a, b], i) =>
            t.shape(
              sketch.corners(
                [
                  [a, water - 9],
                  [b, water - 9],
                  [b, H + 8],
                  [a, H + 8],
                ],
                2,
              ),
              "white",
              1.15,
              0,
            ) +
            t.shape(
              sketch.corners(
                [
                  [a, water - 15],
                  [i ? b : b + 5, water - 15],
                  [i ? b : b + 5, water - 8],
                  [i ? a - 5 : a, water - 8],
                ],
                1.4,
              ),
              "wood",
              1.05,
              0.3,
            ),
        )
        .join("") +
      Array.from({ length: 8 }, (_, i) =>
        scenePart(`wait${i}`, `<g transform="scale(.72)">${A.waiter(i)}</g>`, true),
      ).join("") +
      scenePart("depth") +
      sceneText(W - 22, H - 8, "heights drawn 2 times taller", "art-pen", "end", 0, "") +
      scenePart("words")
    );
  }
  if (m.kind === 1) {
    const { floor, bot, small: a, big: b } = G,
      wellA = [a.x - a.w / 2, a.x + a.w / 2],
      wellB = [b.x - b.w / 2, b.x + b.w / 2],
      pipe = bot - 13,
      cut = `M${wellA[0]} ${floor}V${bot}H${wellB[1]}V${floor}M${wellA[1]} ${floor}V${pipe}H${wellB[0]}V${floor}`;
    return (
      /* the garage: a wall with tools on it */
      `<rect x="-2" y="74" width="${W + 4}" height="${floor - 74}" fill="var(--art-cream)"/>` +
      t.line(
        [
          [-6, 74],
          [W * 0.5, 74.4],
          [W + 6, 74],
        ],
        1,
        "ground",
      ) +
      t.shape(
        sketch.corners(
          [
            [14, 88],
            [W * 0.3, 88],
            [W * 0.3, 122],
            [14, 122],
          ],
          2,
        ),
        "wood",
        1,
        0.4,
      ) +
      t.rod(
        [
          [26, 96],
          [26.4, 105],
          [26, 114],
        ],
        "metal",
        3.4,
      ) +
      t.shape(sketch.ring(26, 95, 4, 8), "metal", 0.95, 0) +
      t.rod(
        [
          [44, 100],
          [44.2, 108],
          [44, 116],
        ],
        "red",
        4,
      ) +
      t.shape(
        sketch.corners(
          [
            [37, 93],
            [51, 93],
            [51, 100],
            [37, 100],
          ],
          1.6,
        ),
        "metal",
        0.95,
        0,
      ) +
      t.shape(sketch.ring(68, 104, 8, 10), "tire", 0.95, 0) +
      t.shape(sketch.ring(68, 104, 4, 8), "cream", 0.8, 0) +
      scenePart("stand", A.stand(floor - G.wheel - 5)) +
      /* under the floor: the two cylinders and the pipe between them */
      `<rect x="-2" y="${floor}" width="${W + 4}" height="${H - floor + 2}" fill="var(--art-white)"/>` +
      t.lines(
        [0.06, 0.42, 0.93, 0.5].map((f, i) => [
          [W * f, floor + 22 + ((i * 23) % 50)],
          [W * f + 6, floor + 21.4 + ((i * 23) % 50)],
        ]),
        0.8,
      ) +
      `<path d="M${wellA[0]} ${floor}V${bot}H${wellB[1]}V${floor}H${wellB[0]}V${pipe}H${wellA[1]}V${floor}Z" fill="var(--art-page)"/>` +
      scenePart("oil") +
      sceneLine(cut, "art-pen", 1.6) +
      t.lines(
        [
          [-6, wellA[0]],
          [wellA[1], wellB[0]],
          [wellB[1], W + 6],
        ].map(([p, q]) => [
          [p, floor],
          [(p + q) / 2, floor + 0.4],
          [q, floor],
        ]),
        1.4,
      ) +
      say(a.x, bot + 15, `${m.d1} cm`, "middle") +
      say(b.x, bot + 15, `${m.d2} cm`, "middle") +
      scenePart(
        "small",
        t.rod(
          [
            [0, 0],
            [0.2, -36],
            [0, -70],
          ],
          "metal",
          4,
        ) +
          t.rod(
            [
              [-9, -71],
              [0, -71.4],
              [9, -71],
            ],
            "red",
            4.6,
          ) +
          t.shape(
            sketch.corners(
              [
                [-a.w / 2 + 1, 0],
                [a.w / 2 - 1, 0],
                [a.w / 2 - 1, 9],
                [-a.w / 2 + 1, 9],
              ],
              1.4,
            ),
            "metal",
            1,
            0,
          ),
      ) +
      scenePart(
        "big",
        t.shape(
          sketch.corners(
            [
              [-7, 0],
              [-7, G.wheel - G.piston - 3],
              [7, G.wheel - G.piston - 3],
              [7, 0],
            ],
            1.4,
          ),
          "metal",
          1.1,
          0.2,
        ) +
          t.shape(
            sketch.corners(
              [
                [-15, G.wheel - G.piston - 1],
                [15, G.wheel - G.piston - 1],
                [15, G.wheel - G.piston + 5],
                [-15, G.wheel - G.piston + 5],
              ],
              1.6,
            ),
            "red",
            1.05,
            0.2,
          ) +
          t.shape(
            sketch.corners(
              [
                [-b.w / 2 + 1, 0],
                [b.w / 2 - 1, 0],
                [b.w / 2 - 1, 10],
                [-b.w / 2 + 1, 10],
              ],
              1.4,
            ),
            "metal",
            1.05,
            0,
          ),
      ) +
      scenePart("car", A.car(W - G.wx + 12)) +
      sceneAt(
        a.x - 25,
        floor,
        props.person(t, {
          shirt: "orange",
          pants: "blue",
          skin: "skin-brown",
          hair: "curly",
          back: [
            [0, -25],
            [0.2, -24.6],
            [0.4, -24],
          ],
          front: [
            [0, -25],
            [0.2, -24.6],
            [0.4, -24],
          ],
        }),
        1.2,
      ) +
      scenePart("push") +
      scenePart("words")
    );
  }
  /* mission 2: the lawn, to scale */
  const { x0, sc, ground, X, Y, far } = G,
    size = (1.6 * sc) / 44,
    /* your hand, in the drawing's own size */
    hand = [13, (-m.h * sc) / size],
    step = sc < 40 && far > 7 ? 2 : 1,
    bx = W - 12 - 78,
    by = 60,
    r = 21;
  let ticks = "";
  for (let x = 0; x <= far + 1e-9; x += step)
    ticks +=
      sceneLine(`M${X(x).toFixed(1)} ${ground + 9}v4`, "art-pen", 1.2) +
      say(Math.min(X(x), W - 18), H - 5, `${x} m`, "middle");
  return (
    props.sun(t, 32, 84, 10) +
    props.cloud(t, W * 0.36, 82, 1.1) +
    props.cloud(t, W * 0.56, 112, 0.8) +
    props.tree(t, W * 0.42, ground, 74) +
    props.bush(t, W * 0.56, ground, 1.05) +
    /* the fence at the far end */
    t.lines(
      [-24, -11].map((y) => [
        [W - 74, ground + y],
        [W + 6, ground + y + 0.4],
      ]),
      2.4,
    ) +
    [0, 1, 2, 3, 4]
      .map((i) =>
        t.shape(
          [
            [W - 72 + i * 16, ground + 1, 1],
            [W - 72 + i * 16, ground - 29, 1],
            [W - 67 + i * 16, ground - 35, 1],
            [W - 62 + i * 16, ground - 29, 1],
            [W - 62 + i * 16, ground + 1, 1],
          ],
          "wood",
          0.95,
          0.3,
        ),
      )
      .join("") +
    props.band(W, ground, H + 2, "turf") +
    t.line(
      [
        [-6, ground],
        [W * 0.5, ground + 0.4],
        [W + 6, ground],
      ],
      1.3,
    ) +
    ticks +
    scenePart("still", "", true) +
    /* the hose lies on the grass and comes up to your hand */
    t.rod(
      [
        [-8, ground - 2],
        [X(0) - 22, ground - 2.4],
        [X(0) - 13, ground - 9],
        [X(0) - 11, Y(m.h) + 10],
        [X(0) - 4, Y(m.h) + 0.6],
        [X(0), Y(m.h)],
      ],
      "leaf",
      5,
    ) +
    scenePart("jet") +
    sceneAt(
      X(0) - hand[0] * size,
      ground + 1,
      props.person(t, {
        shirt: "coral",
        pants: "blue",
        skin: "skin-brown",
        hair: "bun",
        back: [
          [-4.4, -25],
          [2, -22],
          [hand[0] - 3, hand[1] + 1.4],
        ],
        front: [[4.6, -25], [8, (-25 + hand[1]) / 2 + 3.4], hand],
      }),
      size,
    ) +
    sceneAt(X(m.D), ground + 1, A.bucket(Math.max(18, 0.4 * sc), Math.max(14, 0.34 * sc))) +
    scenePart("splash", "", true) +
    /* the end of the hose, up close */
    t.shape(
      sketch.corners(
        [
          [bx, by],
          [bx + 78, by],
          [bx + 78, by + 98],
          [bx, by + 98],
        ],
        5,
      ),
      "cream",
      1.1,
      0.3,
    ) +
    `<svg x="${bx + 1}" y="${by + 1}" width="76" height="80" viewBox="-38 -45 76 80">${A.hose(r, c ? c.f : null)}</svg>` +
    sceneLine(`M${bx + 1} ${by + 81}h76`, "art-pen", 0.9) +
    say(bx + 39, by + 93, c ? `${fmtNum(100 * c.f)}% open` : "hose end", "middle") +
    scenePart("words")
  );
}
function backyardAnimation(t, F, m) {
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    pre = GAME.state === "pick",
    S = openScene((W, H) => backyardScene(W, H, m, F, c));
  if (!S) return;
  const { W, H } = S,
    G = backyardStage(W, H, m),
    ended = t >= F.tEnd - 1e-9 && !pre,
    tt = pre ? 0 : Math.min(t, F.tEnd),
    sp = "\u00a0\u00a0 ",
    say = (y, s, tone, bold) => sceneText(12, y, s, tone, "start", bold),
    right = (y, s, tone = "muted") => sceneText(W - 12, y, s, tone, "end"),
    result = (s) => (ended ? say(50, s, F.hit ? "good" : "bad", 12) : "");
  if (m.kind === 0) {
    const { water, up, rw, x0, high, deck } = G,
      d = F.depth(tt),
      top = water - (m.t - d) * up,
      on = pre ? 0 : F.count(tt),
      show = F.show,
      k = Math.max(0.52, Math.min(0.86, rw / show / 27)),
      seat = (i) => x0 + (rw * (i - 0.5)) / show - 3 * k;
    S.move("raft", 0, top);
    for (let i = 1; i <= show; i++) {
      /* a hop from the deck onto the raft */
      const u = pre ? 0 : Math.min(1, (tt - F.arrive(i) + 0.26) / 0.56);
      S.show(`kid${i}`, u > 0);
      if (u > 0) {
        const x1 = seat(i),
          x = deck - 6 + (x1 - deck + 6) * u,
          y = water - 24 + (top - water + 24) * u - 30 * 4 * u * (1 - u) * (0.5 + (x1 - deck) / W);
        S.move(`kid${i}`, x, y, 0, k);
      }
    }
    /* friends still waiting on the deck */
    const gone = pre ? 0 : Array.from({ length: show }, (_, i) => tt > F.arrive(i + 1) - 0.26).filter(Boolean).length,
      wait = c ? (pre ? c.n : c.n - gone) : 0,
      spots = Math.min(wait, deck > 34 ? 2 : 1);
    for (let i = 0; i < 8; i++) {
      const place = (i - (gone % 8) + 8) % 8;
      S.show(`wait${i}`, place < spots);
      if (place < spots) S.move(`wait${i}`, deck - 8 - place * 17, water - 15);
    }
    S.show("bubbles", !pre && F.sunk && d > m.t);
    if (!pre && F.sunk && d > m.t) S.move("bubbles", 0, -18 * ((d - m.t) / 0.1));
    const ax = x0 + rw + 12,
      bot = top + high;
    S.fill(
      "depth",
      (bot - water > 1
        ? sceneLine(`M${ax} ${water}V${bot.toFixed(1)}`, "art-pen", 1.3, "3 3") +
          sceneLine(`M${ax - 5} ${bot.toFixed(1)}h10`, "art-pen", 1.3)
        : "") +
        (bot - water > 13 ? sceneText(ax + 4, (water + bot) / 2 + 4, "d", "art-pen", "start", 0, "") : "") +
        (wait > spots && !pre
          ? sceneText(4, water - 58, `+${(wait - spots).toLocaleString("en-US")} more`, "ink")
          : ""),
    );
    const free = (m.t - d) * 100;
    S.fill(
      "words",
      say(18, `friends on: ${on}${sp}d = ${(Math.min(d, m.t + 0.1) * 100).toFixed(1)} cm`) +
        right(34, `gauge p = ${((BACKYARD_RHO * BACKYARD_G * Math.min(d, m.t)) / 1000).toFixed(2)} kPa`, "ink") +
        (c && !pre
          ? say(34, `you said: ${c.t}`, "accent") +
            right(
              50,
              free > 0 ? `top ${free.toFixed(1)} cm above water` : "top under water",
              free > 0 ? "muted" : "bad",
            )
          : "") +
        result(F.hit ? "Spot on" : F.sunk ? "It went under" : "Room to spare"),
    );
    return;
  }
  if (m.kind === 1) {
    const { floor, bot, small: a, big: b, piston, wheel, wx } = G,
      y = pre ? 0 : F.y(tt),
      ly = y * 240,
      /* oil only moves from one cylinder to the other: when the big piston rises, the small one goes down. It's drawn less than it is. */
      sy = Math.max(-24, Math.min(24, ly * 1.2)),
      ps = piston + sy;
    S.move("small", a.x, ps);
    S.move("big", b.x, piston - ly);
    S.move("car", wx, wheel - ly);
    S.fill(
      "oil",
      `<path d="M${a.x - a.w / 2} ${(ps + 5).toFixed(1)}V${bot}H${b.x + b.w / 2}V${(piston - ly + 5).toFixed(1)}H${b.x - b.w / 2}V${bot - 13}H${a.x + a.w / 2}V${(ps + 5).toFixed(1)}Z" fill="var(--art-orange)"/>`,
    );
    /* the jack stand slides under once the car holds still */
    const under = F.hit && !pre ? Math.max(0, Math.min(1, (tt - 0.8) / 1.2)) : 0,
      ease = under * under * (3 - 2 * under);
    S.move("stand", W + 6 - ease * (W + 6 - (wx + 34 < W - 10 ? wx + 34 : W - 12)), floor);
    /* your arms, and the push */
    const s = sketch(2381),
      hx = a.x - 5,
      hy = ps - 73,
      px = a.x - 25;
    S.fill(
      "push",
      backyardArm(s, [px - 2, floor - 30], [hx - 1, hy], 34, "skin-brown", 4) +
        backyardArm(s, [px + 4, floor - 30], [hx + 7, hy], 34, "skin-brown", 4) +
        sceneArrow(a.x + 17, hy - 24, a.x + 17, hy + 5, "art-plum-back", 2.8) +
        sceneText(a.x + 25, hy - 10, "F₁", "art-plum-back", "start", 0, ""),
    );
    S.fill(
      "words",
      say(18, `t = ${tt.toFixed(1)} s${sp}car moved ${(y * 100).toFixed(1).replace("-", "−")} cm`) +
        (c && !pre
          ? say(34, `push: ${c.t}`, "accent") +
            right(34, `oil p = ${fmtNum(c.F / m.A1 / 1e6)} MPa`) +
            right(50, `lift ${numberText(c.F * m.ratio)} N`) +
            right(66, `weight ${numberText(m.F2)} N`)
          : right(34, `weight on jack ${numberText(m.F2)} N`)) +
        result(F.hit ? "Held steady" : F.up ? "Shot up" : "Car dropped"),
    );
    return;
  }
  const { X, Y, ground } = G,
    arc = (v, s1) => {
      const pts = [];
      for (let i = 0; i <= 40; i++) {
        const s = (s1 * i) / 40;
        if (X(v * s) > W + 20) break;
        pts.push(`${X(v * s).toFixed(1)} ${Y(m.h - 5 * s * s).toFixed(1)}`);
      }
      return "M" + pts.join("L");
    },
    s = pre ? 0 : Math.min(m.tf, tt - F.T0),
    land = X(F.R);
  S.show("still", !pre);
  if (!pre)
    S.fill(
      "still",
      sceneLine(arc(m.v1, m.tf), "ink", 1.3, "3 3") +
        sceneText(Math.max(X(m.R0) + 6, Math.abs(land - X(m.R0)) < 70 ? land + 14 : 0), ground - 8, "no thumb", "ink"),
    );
  const water = s > 0 ? arc(F.v, s) : "";
  S.fill("jet", water ? sceneLine(water, "art-pen", 5.4) + sceneLine(water, "art-blue", 3) : "");
  const wet = s >= m.tf && land < W + 10;
  S.show("splash", wet);
  if (wet) {
    const q = sketch(2391),
      up = F.hit ? Math.max(14, 0.34 * G.sc) : 0;
    S.fill(
      "splash",
      props.burst(q, 0, -up, 7, 205, 335, 5, "sky-back") +
        q.shape(sketch.ring(-9, -up - 11, 1.8, 6), "blue", 0.7, 0) +
        q.shape(sketch.ring(10, -up - 14, 1.6, 6), "blue", 0.7, 0),
    );
    S.move("splash", land, ground);
  }
  S.fill(
    "words",
    say(18, `t = ${tt.toFixed(2)} s${!pre ? `${sp}jet ${fmtNum(F.v)} m/s` : ""}`) +
      right(18, `flow ${m.Q} L/min`) +
      (c && !pre ? say(34, `you left ${c.t}`, "accent") : "") +
      result(F.hit ? "In the bucket" : F.R < m.D ? "Fell short" : "Overshot"),
  );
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
