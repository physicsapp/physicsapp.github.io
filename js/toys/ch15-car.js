/* Chapter 15: Bouncy car
   What you see, and where it is in this file:
   TOYS.car: its name, the names of its parts, and its messages
   carToy: the toy itself, drawn part by part as plants bloom
   carQuestions: the minigame's questions and answers
   carAnimation: the minigame's animation
   TOYS.car.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.car = {
  eyebrow: "The car",
  thing: "car",
  parts: ["wheels and springs", "car body", "turntable", "fuzzy dice", "shock absorbers", "bumpy road"],
  svg: carToy,
  route: "car",
  ready: "Your car is ready",
  readyText: "Use oscillation physics to predict each bounce and swing, then try it.",
  go: "Go to the car",
  count: (n, t) => `${n} of ${t} car parts`,
  wait: "Each plant that blooms adds a part. When all six bloom, you can play.",
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. have = false gives the dashed
   outline of a part that isn't earned yet. Seen from the side. Once all six are there, someone takes it for a drive. */
const carArt = {
  wheels: [36, 108] /* the middle of each wheel */,
  /* the road goes up and down, and both wheels sit in a dip */
  bump: (x) => 128.6 + 3.4 * Math.cos(((x - 36) * 2 * Math.PI) / 24),
  road: (have) => {
    const t = sketch(733),
      top = Array.from({ length: 27 }, (_, i) => [-6 + i * 6, carArt.bump(-6 + i * 6)]);
    if (!have) return t.missing(top, false);
    return (
      t.shape(
        [
          [-6, carArt.bump(-6), 1],
          ...top.slice(1, -1),
          [150, carArt.bump(150), 1],
          [150, 142, 1],
          [72, 142.6],
          [-6, 142, 1],
        ],
        "tire",
        1.25,
        0.6,
      ) +
      t.lines(
        [4, 34, 64, 94, 124].map((x) => [
          [x, 137.6],
          [x + 14, 137.4],
        ]),
        1.7,
        "yellow",
      )
    );
  },
  springs: (have) => {
    const t = sketch(739);
    return carArt.wheels
      .map((x) => {
        const coil = [
          [x - 5, 86, 1],
          [x - 5, 89, 1],
          ...Array.from({ length: 6 }, (_, i) => [x - 5 + (i % 2 ? -4.6 : 4.6), 91.4 + i * 3, 1]),
          [x - 5, 109.6, 1],
          [x - 5, 113, 1],
        ];
        if (!have) return t.missing(sketch.ring(x, 117, 13.6, 12)) + t.missing(coil, false);
        const at = (a, d) => [x + d * Math.cos(a), 117 + d * Math.sin(a)];
        return (
          t.shape(sketch.ring(x, 117, 14.4, 14), "tire", 1.35) +
          t.lines(
            Array.from({ length: 18 }, (_, k) => [at((k * Math.PI) / 9 + 0.1, 11), at((k * Math.PI) / 9 + 0.24, 13.8)]),
            0.75,
          ) +
          t.shape(sketch.ring(x, 117, 8.8, 11), "white", 1.05, 0.4) +
          t.shape(sketch.ring(x, 117, 3, 8), "yellow", 0.9, 0.3) +
          t.line(coil, 4) +
          t.line(coil, 1.9, "coral")
        );
      })
      .join("");
  },
  shocks: (have) => {
    const t = sketch(743);
    return carArt.wheels
      .map((x) => {
        const tube = sketch.corners(
          [
            [x + 1.6, 98],
            [x + 9.4, 98],
            [x + 9.4, 114],
            [x + 1.6, 114],
          ],
          1.8,
        );
        if (!have)
          return (
            t.missing(tube) +
            t.missing(
              [
                [x + 5.5, 98],
                [x + 5.5, 87],
              ],
              false,
            )
          );
        return (
          t.rod(
            [
              [x + 5.5, 85],
              [x + 5.5, 92],
              [x + 5.5, 99],
            ],
            "metal",
            3.6,
          ) +
          t.shape(tube, "purple", 1.1, 0.4) +
          t.line(
            [
              [x + 3.8, 101],
              [x + 3.8, 110],
            ],
            0.9,
            "page",
          )
        );
      })
      .join("");
  },
  body: (have) => {
    const t = sketch(751),
      shell = [
        [3, 86, 1],
        [2.4, 74],
        [4.4, 65, 1],
        [20, 62.4],
        [34, 61.6, 1],
        [45, 46],
        [54, 39.4],
        [70, 38],
        [88, 39],
        [97, 45],
        [110, 61, 1],
        [128, 63.4],
        [138, 68],
        [140.6, 76],
        [140.4, 86, 1],
        [72, 87],
      ],
      back = [
        [43.6, 60.6, 1],
        [50, 50],
        [57, 45.4],
        [65, 44.6, 1],
        [65, 61, 1],
      ],
      front = [
        [70.6, 44.4, 1],
        [84, 44.5],
        [94.4, 48.2],
        [106.4, 61, 1],
        [70.6, 61, 1],
      ];
    if (!have) return t.missing(shell) + t.missing(back) + t.missing(front);
    return (
      t.shape(shell, "teal", 1.3) +
      t.shape(back, "white", 1.05, 0.3) +
      t.shape(front, "white", 1.05, 0.3) +
      /* the door, its handle, the stripe, the lights and the bumpers */
      t.line(
        [
          [68, 44],
          [68.4, 62],
          [67.6, 85],
        ],
        0.85,
      ) +
      t.line(
        [
          [103, 62],
          [104, 72],
          [101, 85],
        ],
        0.85,
      ) +
      t.line(
        [
          [72.6, 67],
          [79, 67],
        ],
        1.5,
      ) +
      t.shape(
        [
          [134.4, 67.4, 1],
          [138.6, 69.4],
          [140, 74.4, 1],
          [134.6, 74, 1],
        ],
        "yellow",
        0.95,
        0.2,
      ) +
      t.shape(
        [
          [3.4, 67, 1],
          [8.4, 67, 1],
          [8.4, 74, 1],
          [2.8, 74, 1],
        ],
        "red",
        0.95,
        0.2,
      ) +
      t.shape(
        sketch.corners(
          [
            [-1, 79.6],
            [13, 79.6],
            [13, 86.4],
            [-1, 86.4],
          ],
          2.4,
        ),
        "metal",
        1.1,
        0.4,
      ) +
      t.shape(
        sketch.corners(
          [
            [130, 79.6],
            [144, 79.6],
            [144, 86.4],
            [130, 86.4],
          ],
          2.4,
        ),
        "metal",
        1.1,
        0.4,
      ) +
      /* number 15, for Chapter 15 */
      t.shape(sketch.ring(86.6, 74.6, 8.4, 11), "page", 1, 0) +
      t.number("15", 86.6, 74.8, 8, 1.35)
    );
  },
  turntable: (have) => {
    const t = sketch(757),
      disk = sketch.ring(19, 37, 15.4, 14),
      foot = [
        [13, 62.8, 1],
        [17, 54, 1],
        [21, 54, 1],
        [25, 62.4, 1],
      ];
    if (!have) return t.missing(disk) + t.missing(foot);
    return (
      t.shape(foot, "metal", 1.1, 0.4) +
      t.shape(disk, "lilac", 1.25, 0.8) +
      t.line(sketch.ring(19, 37, 10.4, 12), 0.75, "pen", true) +
      t.line(
        [
          [19, 37],
          [29, 29.4],
        ],
        1.1,
      ) +
      t.shape(sketch.ring(19, 37, 2.4, 8), "page", 0.95, 0) +
      /* the peg that goes around */
      t.shape(sketch.ring(29.6, 29, 4.2, 9), "orange", 1.1, 0.3)
    );
  },
  driver: () => {
    const t = sketch(761);
    return (
      t.shape(
        [
          [72, 60.6, 1],
          [72.6, 57],
          [77, 55.4],
          [81.6, 57],
          [83, 60.6, 1],
        ],
        "yellow",
        1,
        0,
      ) +
      t.shape(sketch.ring(77.4, 52, 5.2, 10), "skin-tan", 1.05, 0.2) +
      t.shape(
        [
          [71.8, 54.4, 1],
          [71.6, 49],
          [75, 46],
          [80, 46.2],
          [83, 49.6, 1],
          [78, 49.4],
          [74.6, 51],
          [74, 55, 1],
        ],
        "hair-dark",
        0.95,
        0.2,
      ) +
      t.dot(79.4, 51.6, 0.8) +
      t.line(
        [
          [78.6, 54.4],
          [80.4, 54.6],
          [81.4, 53.8],
        ],
        0.7,
      )
    );
  },
  dice: (have) => {
    const t = sketch(769),
      die = (x, y, a, dots) => {
        const at = (p) => sketch.place(p, x, y, a),
          face = at(
            sketch.corners(
              [
                [-3.9, 0],
                [3.9, 0],
                [3.9, 7.8],
                [-3.9, 7.8],
              ],
              1.4,
            ),
          );
        if (!have) return t.missing(face);
        return (
          t.shape(face, "pink", 1.05, 0.3) +
          at(dots)
            .map(([u, v]) => t.dot(u, v, 0.85))
            .join("")
        );
      };
    if (!have) return die(89.6, 51.4, 9, []) + die(97.6, 52.4, -10, []);
    return (
      t.lines(
        [
          [
            [93, 47.6],
            [90, 51.6],
          ],
          [
            [93, 47.6],
            [97.4, 52.6],
          ],
        ],
        0.9,
      ) +
      die(97.6, 52.4, -10, [
        [-1.6, 2.3],
        [1.6, 5.5],
      ]) +
      die(89.6, 51.4, 9, [
        [-1.9, 2],
        [0, 3.9],
        [1.9, 5.8],
      ])
    );
  },
  driving: () => {
    const t = sketch(773);
    return (
      t.lines(
        [
          [
            [-3, 58],
            [-12, 58.4],
          ],
          [
            [-6, 66],
            [-16, 66.4],
          ],
          [
            [-5, 74],
            [-11, 74.3],
          ],
        ],
        1.05,
        "ground",
      ) +
      t.puff(-7, 88, 3) +
      t.puff(-14.4, 83, 4) +
      t.lines(
        [
          [
            [118, 52],
            [120, 46],
          ],
          [
            [126, 54.6],
            [129.6, 49],
          ],
          [
            [133.6, 58.6],
            [138.6, 54.6],
          ],
        ],
        1.05,
        "ground",
      )
    );
  },
};
function carToy(have, label) {
  const [springs, body, turntable, dice, shocks, road] = have;
  return toyPicture(
    [
      carArt.road(road),
      carArt.springs(springs),
      carArt.shocks(shocks),
      carArt.turntable(turntable),
      carArt.body(body),
      have.every(Boolean) && carArt.driver(),
      carArt.dice(dice),
      have.every(Boolean) && carArt.driving(),
    ],
    label,
    "-20 18 172 128",
    true,
  );
}
/* ---------- Chapter 15: the car ----------
   g = 10 m/s², as in the other chapters.
   Mission 0 (15.1, 15.2, 15.3, prediction): a friend climbs in and the car sinks x, so k = mg/x. Push the hood and let go:
     predict the bounce period T = 2π√(M/k), M = car plus friend. A turntable peg beside the car is the reference circle.
     Energy (½kA², max speed Aω) in the after text and as bars on the canvas.
   Mission 1 (15.4, prediction): fuzzy dice on a string L swing with T = 2π√(L/g).
   Mission 2 (15.5, 15.6, command): rippled road with bumps d apart. Worst bounce at v = f₀d, f₀ = (1/2π)√(4k/M).
     The bounce is a base driven oscillator with worn shocks (ζ = 0.1); the graph also shows critical shocks (ζ = 1).
   carNewMission redraws until the right choice succeeds and every wrong one misses by at least 2.5 tolerances. */
const CAR_MISSIONS = ["Bounce", "Fuzzy dice", "Washboard road"],
  CAR_G = 10,
  CAR_ZW = 0.1,
  CAR_ROAD = 0.02;
function carTolerance(m) {
  return m.kind === 2 ? 0.05 * m.v0 : 0.04 * m.T;
}
/* steady bounce of the body over road ripples of amplitude Y: ratio X/Y and phase lag, r = driving ÷ natural frequency */
function carTr(r, z) {
  const a = 1 - r * r,
    b = 2 * z * r;
  return Math.sqrt((1 + b * b) / (a * a + b * b));
}
function carPh(r, z) {
  const b = 2 * z * r;
  return Math.atan2(b * r * r, 1 - r * r + b * b);
}
function carQuestions(k) {
  if (k === 0) {
    const Mc = pickOne([1000, 1100, 1200, 1300, 1400]),
      md = pickOne([60, 65, 70, 75, 80, 85, 90]),
      xc = pickOne([1, 1.2, 1.4, 1.5, 1.6, 1.8, 2]),
      A = pickOne([3, 4, 5]);
    const x = xc / 100,
      kk = (md * CAR_G) / x,
      M = Mc + md,
      w = Math.sqrt(kk / M),
      T = (2 * Math.PI) / w;
    const ch = [
      { T, ok: true },
      {
        T: 2 * Math.PI * Math.sqrt(md / kk),
        fb: "Your friend isn't bouncing alone. The springs move the whole car with your friend in it, so use \\(M\\) = car plus friend.",
      },
      {
        T: Math.sqrt(M / kk),
        fb: "That's \\(1/\\omega\\). One full bounce takes \\(T = 2\\pi/\\omega = 2\\pi\\sqrt{M/k}\\), so you left out the \\(2\\pi\\).",
      },
      {
        T: 2 * Math.PI * Math.sqrt(M / ((md * CAR_G) / xc)),
        fb: `The sink has to be in meters, ${xc} cm = ${fmtNum(x)} m. In centimeters the spring constant comes out 100 times too small.`,
      },
    ];
    ch.forEach((c) => {
      c.T = round3(c.T);
      c.t = `${fmtNum(c.T)} s`;
    });
    const Am = A / 100,
      E = 0.5 * kk * Am * Am,
      vmax = Am * w;
    return {
      kind: 0,
      Mc,
      md,
      xc,
      x,
      kk,
      M,
      w,
      T,
      A,
      Am,
      E,
      vmax,
      choices: dedupe(ch),
      q: `Your car is ${Mc.toLocaleString("en-US")} kg. When a ${md} kg friend climbs in, it sinks ${xc} cm. Then you push down on the hood and let go. How long does one full bounce take, with your friend still inside? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}k&=\\tfrac{mg}{x}=\\tfrac{(${md})(10)}{${fmtNum(x, true)}}\\\\&=${numberTex(kk)}\\ \\text{N/m}\\\\M&=${Mc}+${md}=${M}\\ \\text{kg}\\\\T&=2\\pi\\sqrt{\\tfrac{M}{k}}=2\\pi\\sqrt{\\tfrac{${M}}{${numberTex(kk)}}}\\\\&=${fmtNum(T, true)}\\ \\text{s}\\end{aligned}`,
      after: `The mass and the springs set the period; how hard you push doesn't (15.1). If you push the hood down ${A} cm, the spring stores \\(\\tfrac12 kA^2 = ${fmtNum(E, true)}\\ \\text{J}\\), and all of it turns into kinetic energy as the car passes the middle at \\(v = A\\omega = ${fmtNum(vmax, true)}\\ \\text{m/s}\\) (15.2). The turntable peg beside the car goes around once per bounce, and its height matches the car's at every moment (15.3). Load the trunk and \\(M\\) goes up, so the bounce gets slower.`,
    };
  }
  if (k === 1) {
    const Lc = pickOne([12, 14, 15, 16, 18, 20, 22, 24, 25]),
      L = Lc / 100,
      T = 2 * Math.PI * Math.sqrt(L / CAR_G);
    const ch = [
      { T, ok: true },
      {
        T: 2 * Math.PI * Math.sqrt(Lc / CAR_G),
        fb: `Use meters: ${Lc} cm = ${fmtNum(L)} m. With the length in centimeters, the swing comes out 10 times too slow.`,
      },
      {
        T: (2 * Math.PI * L) / CAR_G,
        fb: "The period goes as the square root of the length, \\(T = 2\\pi\\sqrt{L/g}\\).",
      },
      {
        T: 2 * Math.PI * Math.sqrt(CAR_G / L),
        fb: "That's \\(L\\) and \\(g\\) swapped. A longer string swings slower, so \\(L\\) goes on top: \\(T = 2\\pi\\sqrt{L/g}\\).",
      },
    ];
    ch.forEach((c) => {
      c.T = round3(c.T);
      c.t = `${fmtNum(c.T)} s`;
    });
    return {
      kind: 1,
      Lc,
      L,
      T,
      w: (2 * Math.PI) / T,
      choices: dedupe(ch),
      q: `Fuzzy dice hang from your mirror on a string ${Lc} cm long, measured to their middle. You brake, and they start to swing. How long does one full swing, there and back, take? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}T&=2\\pi\\sqrt{\\tfrac{L}{g}}\\\\&=2\\pi\\sqrt{\\tfrac{${fmtNum(L, true)}}{10}}\\\\&=${fmtNum(T, true)}\\ \\text{s}\\end{aligned}`,
      after: `The dice's mass doesn't matter, only the string length and \\(g\\) (15.4). A string twice as long swings \\(\\sqrt2\\) times slower, ${fmtNum(T * Math.SQRT2)} s. On the Moon, where \\(g = 1.6\\ \\text{m/s}^2\\), the same dice would take ${fmtNum(2 * Math.PI * Math.sqrt(L / 1.6))} s. The formula holds for small swings, up to about 15°.`,
    };
  }
  const M = pickOne([1100, 1200, 1300, 1400, 1500]),
    ks = pickOne([10000, 12500, 15000, 17500, 20000]),
    d = pickOne([6, 7, 8, 9, 10]);
  const kt = 4 * ks,
    w0 = Math.sqrt(kt / M),
    f0 = w0 / (2 * Math.PI),
    v0 = f0 * d,
    kmh = v0 * 3.6;
  if (kmh < 18 || kmh > 50 || Math.abs(f0 * f0 - 1) < 0.14) return null;
  const ch = [
    { v: v0, ok: true },
    {
      v: d / f0,
      fb: "The speed is distance per time: one bump spacing per bounce period, \\(v = d/T = f_0 d\\). Dividing by the frequency gives the wrong units.",
    },
    {
      v: w0 * d,
      fb: "That uses \\(\\omega\\) in rad/s. Bumps per second is the frequency \\(f_0 = \\omega/2\\pi\\), so your speed was \\(2\\pi\\) times too fast.",
    },
    {
      v: v0 / 2,
      fb: "Four springs hold the car up, so together they act like one spring of \\(4k\\). Using just one spring halves the frequency.",
    },
  ];
  ch.forEach((c) => {
    c.v = round3(c.v);
    c.t = `${fmtNum(c.v)} m/s`;
  });
  const bc = 2 * Math.sqrt(M * kt),
    Xp = CAR_ROAD * carTr(1, CAR_ZW),
    Xc = CAR_ROAD * carTr(1, 1);
  return {
    kind: 2,
    M,
    ks,
    kt,
    d,
    w0,
    f0,
    v0,
    kmh,
    bc,
    Xp,
    Xc,
    choices: dedupe(ch),
    q: `You're test driving a ${M.toLocaleString("en-US")} kg car (you included) on a rippled dirt road where the bumps are ${d} m apart. Each of its four springs has \\(k = ${numberTex(ks)}\\ \\text{N/m}\\), and the shocks are worn out. Drive at the speed where the car bounces the worst, so you can feel it.`,
    work: `\\begin{aligned}k_\\text{all}&=4k=${numberTex(kt)}\\ \\text{N/m}\\\\f_0&=\\tfrac{1}{2\\pi}\\sqrt{\\tfrac{k_\\text{all}}{M}}\\\\&=\\tfrac{1}{2\\pi}\\sqrt{\\tfrac{${numberTex(kt)}}{${M}}}\\\\&=${fmtNum(f0, true)}\\ \\text{Hz}\\\\v&=f_0 d=(${fmtNum(f0, true)})(${d})\\\\&=${fmtNum(v0, true)}\\ \\text{m/s}\\end{aligned}`,
    after: `That's about ${Math.round(kmh)} km/h. At that speed a bump arrives once per bounce, so each one adds to the motion: resonance (15.6). With worn shocks the bounce builds to about ${Math.round(Xp * 100)} cm on ${Math.round(CAR_ROAD * 100)} cm ripples. Good shocks near critical damping, \\(b = 2\\sqrt{Mk_\\text{all}} = ${numberTex(bc)}\\ \\text{kg/s}\\), keep it near ${fmtNum(Xc * 100)} cm and settle without bouncing (15.5): the dashed curve on the graph. Stiffer than that is overdamped, with a harsh ride.`,
  };
}
function carBounce(m, Tg) {
  const tEnd = 3 * m.T,
    wg = (2 * Math.PI) / Tg;
  return {
    tEnd,
    Tg,
    y: (t) => -m.Am * Math.cos(m.w * t),
    yg: (t) => -m.Am * Math.cos(wg * t),
    hit: Math.abs(Tg - m.T) <= carTolerance(m),
    miss: Math.abs(Tg - m.T),
    slow: Tg > m.T,
  };
}
function carDice(m, Tg) {
  const tEnd = 3 * m.T,
    wg = (2 * Math.PI) / Tg,
    th0 = 0.26;
  return {
    tEnd,
    Tg,
    th: (t) => th0 * Math.cos(m.w * t),
    thg: (t) => th0 * Math.cos(wg * t),
    hit: Math.abs(Tg - m.T) <= carTolerance(m),
    miss: Math.abs(Tg - m.T),
    slow: Tg > m.T,
  };
}
function carRoad(m, v) {
  const r = v / m.v0,
    X = CAR_ROAD * carTr(r, CAR_ZW),
    ph = carPh(r, CAR_ZW),
    wf = (2 * Math.PI * v) / m.d,
    tau = 1 / (CAR_ZW * m.w0),
    tEnd = Math.max(4.5, 3.2 * tau);
  const road = (x) => CAR_ROAD * Math.sin((2 * Math.PI * x) / m.d);
  /* the car's middle is at x = v t; the body follows the steady response, growing in over the first few bounces */
  const z = (t) =>
    X * (1 - Math.exp(-t / tau)) * Math.sin(wf * t - ph) + CAR_ROAD * Math.exp(-t / tau) * Math.sin(wf * t);
  return {
    tEnd,
    v,
    r,
    X,
    road,
    z,
    hit: Math.abs(v - m.v0) <= carTolerance(m),
    miss: Math.abs(v - m.v0),
    fast: v > m.v0,
  };
}
function carPhysics(m, c) {
  if (m.kind === 0) return carBounce(m, c.T);
  if (m.kind === 1) return carDice(m, c.T);
  return carRoad(m, c.v);
}
function carNewMission(k) {
  for (let tries = 0; tries < 500; tries++) {
    const m = carQuestions(k);
    if (!m || m.choices.length < 4) continue;
    const tol = carTolerance(m);
    if (!m.choices.every((c) => (c.ok ? carPhysics(m, c).hit : carPhysics(m, c).miss >= 2.5 * tol))) continue;
    return m;
  }
}
/* side view of a car: body bottom at yb, wheels on the ground at gy; dash draws an outline only */
function carBody(ctx, col, x0, cw, yb, dash) {
  const bh = cw * 0.15,
    rh = cw * 0.13;
  ctx.save();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = col(dash ? "--accent" : "--ink");
  ctx.setLineDash(dash ? [5, 4] : []);
  ctx.beginPath();
  ctx.moveTo(x0, yb);
  ctx.lineTo(x0, yb - bh + 6);
  ctx.quadraticCurveTo(x0, yb - bh, x0 + 8, yb - bh);
  ctx.lineTo(x0 + cw * 0.24, yb - bh);
  ctx.lineTo(x0 + cw * 0.36, yb - bh - rh);
  ctx.lineTo(x0 + cw * 0.7, yb - bh - rh);
  ctx.lineTo(x0 + cw * 0.82, yb - bh);
  ctx.lineTo(x0 + cw - 6, yb - bh + 2);
  ctx.quadraticCurveTo(x0 + cw, yb - bh + 4, x0 + cw, yb - bh + 10);
  ctx.lineTo(x0 + cw, yb);
  ctx.closePath();
  if (!dash) {
    ctx.fillStyle = col("--accent-soft");
    ctx.fill();
  }
  ctx.stroke();
  if (!dash) {
    ctx.fillStyle = col("--card");
    ctx.beginPath();
    ctx.moveTo(x0 + cw * 0.29, yb - bh);
    ctx.lineTo(x0 + cw * 0.38, yb - bh - rh + 4);
    ctx.lineTo(x0 + cw * 0.52, yb - bh - rh + 4);
    ctx.lineTo(x0 + cw * 0.52, yb - bh);
    ctx.closePath();
    ctx.moveTo(x0 + cw * 0.56, yb - bh);
    ctx.lineTo(x0 + cw * 0.56, yb - bh - rh + 4);
    ctx.lineTo(x0 + cw * 0.68, yb - bh - rh + 4);
    ctx.lineTo(x0 + cw * 0.77, yb - bh);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();
  return yb - bh - rh;
}
function carWheel(ctx, col, x, y, r) {
  ctx.fillStyle = col("--ink");
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.fill();
  ctx.fillStyle = col("--muted");
  ctx.beginPath();
  ctx.arc(x, y, r * 0.42, 0, 7);
  ctx.fill();
}
function carSpring(ctx, col, x, y1, y2) {
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(x, y1);
  const n = 6,
    dy = (y2 - y1) / (n + 1);
  ctx.lineTo(x, y1 + dy / 2);
  for (let i = 0; i < n; i++) ctx.lineTo(x + (i % 2 ? -5 : 5), y1 + dy / 2 + dy * (i + 0.5));
  ctx.lineTo(x, y2 - dy / 2);
  ctx.lineTo(x, y2);
  ctx.stroke();
}
function carDie(ctx, col, x, y, s, a, dash) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.lineWidth = 1.3;
  if (dash) {
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = col("--accent");
    ctx.strokeRect(-s / 2, 0, s, s);
  } else {
    ctx.fillStyle = col("--petal-1");
    ctx.strokeStyle = col("--ink");
    ctx.fillRect(-s / 2, 0, s, s);
    ctx.strokeRect(-s / 2, 0, s, s);
    ctx.fillStyle = col("--ink");
    [
      [-0.25, 0.25],
      [0.25, 0.75],
      [0, 0.5],
    ].forEach(([u, v]) => {
      ctx.beginPath();
      ctx.arc(u * s, v * s, s * 0.08, 0, 7);
      ctx.fill();
    });
  }
  ctx.restore();
}
function carAnimation(t, F, m) {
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
    const gy = H - 30,
      cw = Math.min(W * 0.6, 240),
      x0 = 14,
      pxm = cw / 4.5,
      VX = 8,
      wr = Math.max(12, cw * 0.075),
      rest = gy - wr - 34;
    const y = pre ? -m.Am : F.y(tt),
      yg = pre ? -m.Am : F.yg(tt),
      dy = -y * pxm * VX,
      dyg = -yg * pxm * VX;
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
    const xa = x0 + cw * 0.2,
      xb = x0 + cw * 0.8;
    carSpring(ctx, col, xa, gy - wr, rest + dy);
    carSpring(ctx, col, xb, gy - wr, rest + dy);
    const top = carBody(ctx, col, x0, cw, rest + dy, false);
    carWheel(ctx, col, xa, gy - wr, wr);
    carWheel(ctx, col, xb, gy - wr, wr);
    if (c && !pre) carBody(ctx, col, x0, cw, rest + dyg, true);
    /* the turntable peg: its height matches the car body's at every moment */
    const R = m.Am * pxm * VX,
      tx = W - Math.max(30, R + 18),
      cyc = top - dy;
    const ang = pre ? Math.PI : m.w * tt + Math.PI,
      px = tx + R * Math.sin(ang),
      py = cyc - R * Math.cos(ang);
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.2;
    ctx.fillStyle = col("--card");
    ctx.beginPath();
    ctx.arc(tx, cyc, R + 5, 0, 7);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(tx, cyc + R + 5);
    ctx.lineTo(tx, gy);
    ctx.moveTo(tx - 12, gy);
    ctx.lineTo(tx + 12, gy);
    ctx.stroke();
    ctx.strokeStyle = col("--muted");
    ctx.beginPath();
    ctx.moveTo(tx, cyc);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.fillStyle = col("--petal-6");
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, 7);
    ctx.fill();
    ctx.strokeStyle = col("--muted");
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(px - 5, py);
    ctx.lineTo(x0 + cw * 0.53, top);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "center";
    ctx.fillText("turntable", tx, gy + 12);
    ctx.textAlign = "left";
    ctx.fillText("bounce drawn 8 times bigger", x0, gy + 12);
    /* energy bars: spring PE and kinetic energy always add to ½kA² */
    const pe = (y * y) / (m.Am * m.Am),
      bx = W - 110,
      bw = 60;
    [
      ["PE", pe, "--petal-2"],
      ["KE", 1 - pe, "--leaf"],
    ].forEach(([n, f, cl], i) => {
      const yy = 70 + i * 14;
      ctx.fillStyle = col("--muted");
      ctx.textAlign = "right";
      ctx.fillText(n, bx - 4, yy);
      ctx.strokeStyle = col("--rule");
      ctx.lineWidth = 1;
      ctx.strokeRect(bx, yy - 5, bw, 10);
      ctx.fillStyle = col(cl);
      ctx.fillRect(bx, yy - 5, bw * Math.max(0, Math.min(1, f)), 10);
    });
    const vnow = pre ? 0 : m.vmax * Math.sin(m.w * tt);
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "left";
    ctx.fillText(`t = ${tt.toFixed(2)} s   bounces: ${Math.floor(tt / m.T + 1e-6)}`, 12, 14);
    ctx.textAlign = "right";
    ctx.fillText(`v = ${Math.abs(vnow).toFixed(2)} m/s`, W - 12, 14);
    if (c && !pre) {
      ctx.fillStyle = col("--accent");
      ctx.textAlign = "left";
      ctx.fillText(`dashed: your ${c.t}`, 12, 30);
    }
    if (ended) result(F.hit, F.hit ? "In step" : F.slow ? "Too slow" : "Too fast");
    return;
  }
  if (m.kind === 1) {
    const sc = Math.min(640, (H - 110) / 0.27),
      Lp = m.L * sc,
      s = 22,
      py = 78,
      xa = W * 0.3,
      xb = W * 0.72;
    /* windshield frame and mirror */
    ctx.strokeStyle = col("--muted");
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, py - 14);
    ctx.lineTo(W, py - 14);
    ctx.stroke();
    const mir = (x, lab) => {
      ctx.fillStyle = col("--card");
      ctx.strokeStyle = col("--ink");
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(x - 28, py - 12, 56, 12, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = col("--muted");
      ctx.textAlign = "center";
      ctx.fillText(lab, x, H - 14);
    };
    mir(xa, "your car");
    if (c && !pre) mir(xb, `dashed: ${c.t}`);
    const swing = (x, th, dash) => {
      const ex = x + Lp * Math.sin(th),
        ey = py + Lp * Math.cos(th);
      ctx.strokeStyle = col(dash ? "--accent" : "--ink");
      ctx.lineWidth = 1.2;
      ctx.setLineDash(dash ? [4, 3] : []);
      ctx.beginPath();
      ctx.moveTo(x, py);
      ctx.lineTo(ex - s * 0.5 * Math.sin(th), ey - s * 0.5 * Math.cos(th));
      ctx.stroke();
      ctx.setLineDash([]);
      carDie(ctx, col, ex - s * 0.5 * Math.sin(th), ey - s * 0.5 * Math.cos(th), s, -th, dash);
    };
    /* faint arc showing the swing range */
    ctx.strokeStyle = col("--rule");
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(xa, py, Lp, Math.PI / 2 - 0.3, Math.PI / 2 + 0.3);
    ctx.stroke();
    swing(xa, pre ? 0.26 : F.th(tt), false);
    if (c && !pre) swing(xb, F.thg(tt), true);
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "left";
    ctx.fillText(`string ${m.Lc} cm`, 12, py + Lp + 30 > H - 30 ? H - 30 : py + Lp + 30);
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "left";
    ctx.fillText(`t = ${tt.toFixed(2)} s   swings: ${Math.floor(tt / m.T + 1e-6)}`, 12, 14);
    if (c && !pre) {
      ctx.fillStyle = col("--accent");
      ctx.fillText(`you said: ${c.t}`, 12, 30);
    }
    if (ended) result(F.hit, F.hit ? "In step" : F.slow ? "Too slow" : "Too fast");
    return;
  }
  /* mission 2: bounce graph on top, the car on the road below */
  const vmax = 2.5 * m.v0,
    gx0 = 34,
    gx1 = W - 12,
    gt = 72,
    gb = Math.round(H * 0.42),
    Amax = CAR_ROAD * carTr(1, CAR_ZW) * 1.15;
  const GX = (v) => gx0 + ((gx1 - gx0) * v) / vmax,
    GY = (a) => gb - ((gb - gt) * a) / Amax;
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(gx0, gt);
  ctx.lineTo(gx0, gb);
  ctx.lineTo(gx1, gb);
  ctx.stroke();
  ctx.fillStyle = col("--muted");
  ctx.textAlign = "right";
  ctx.fillText(`${Math.round(Amax * 100)}`, gx0 - 3, gt + 4);
  ctx.fillText("0", gx0 - 3, gb);
  ctx.textAlign = "right";
  ctx.fillText("speed", gx1, gb + 11);
  ctx.textAlign = "left";
  ctx.fillText("bounce (cm)", gx0 + 6, gt + 4);
  const curve = (z, cl, dash) => {
    ctx.strokeStyle = col(cl);
    ctx.lineWidth = 1.8;
    ctx.setLineDash(dash ? [5, 4] : []);
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const v = (vmax * i) / 160,
        a = CAR_ROAD * carTr(v / m.v0, z);
      i ? ctx.lineTo(GX(v), GY(a)) : ctx.moveTo(GX(v), GY(a));
    }
    ctx.stroke();
    ctx.setLineDash([]);
  };
  if (!pre) {
    curve(CAR_ZW, "--bad", false);
    if (ended) curve(1, "--good", true);
    ctx.fillStyle = col("--bad");
    ctx.textAlign = "right";
    ctx.fillText("worn shocks", gx1, gt + 4);
    if (ended) {
      ctx.fillStyle = col("--good");
      ctx.fillText("good shocks (dashed)", gx1, gt + 18);
    }
  }
  if (c) {
    const off = c.v > vmax,
      xg = off ? gx1 : GX(c.v);
    ctx.fillStyle = col("--accent");
    if (off) {
      ctx.textAlign = "right";
      ctx.fillText(`${c.t} →`, gx1, gt + 34);
    } else {
      ctx.strokeStyle = col("--accent");
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(xg, gt + 12);
      ctx.lineTo(xg, gb);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.textAlign = xg > W * 0.6 ? "right" : "left";
      clearLabel(ctx, col, c.t, xg + (xg > W * 0.6 ? -4 : 4), gb - 34);
    }
  }
  const gy = H - 36,
    pxm = W / (1.6 * m.d),
    vx = Math.max(4, Math.round(30 / (0.1 * pxm))),
    cw = 4.5 * pxm,
    cx = W / 2;
  const s0 = pre ? 0 : F.v * tt,
    RY = (x) => gy - F.road(x) * pxm * vx;
  ctx.fillStyle = col("--soil");
  ctx.globalAlpha = 0.4;
  ctx.beginPath();
  ctx.moveTo(0, H);
  for (let i = 0; i <= W; i += 3) ctx.lineTo(i, RY(s0 + (i - cx) / pxm));
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i <= W; i += 3) {
    const yy = RY(s0 + (i - cx) / pxm);
    i ? ctx.lineTo(i, yy) : ctx.moveTo(i, yy);
  }
  ctx.stroke();
  const wr = Math.max(9, 0.33 * pxm),
    xa = cx - cw * 0.3,
    xb = cx + cw * 0.3,
    ya = RY(s0 - (cw * 0.3) / pxm) - wr,
    yb = RY(s0 + (cw * 0.3) / pxm) - wr;
  const zb = pre ? 0 : F.z(tt),
    rest = gy - wr - Math.max(18, 0.7 * pxm),
    yb0 = rest - zb * pxm * vx;
  carSpring(ctx, col, xa, ya, yb0);
  carSpring(ctx, col, xb, yb, yb0);
  carBody(ctx, col, cx - cw / 2, cw, yb0, false);
  carWheel(ctx, col, xa, ya, wr);
  carWheel(ctx, col, xb, yb, wr);
  ctx.fillStyle = col("--muted");
  ctx.textAlign = "left";
  ctx.fillText(`heights drawn ${vx} times taller`, 12, H - 12);
  ctx.textAlign = "right";
  ctx.fillText(`bumps ${m.d} m apart`, W - 12, H - 12);
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "left";
  ctx.fillText(c && !pre ? `${c.t} = ${Math.round(c.v * 3.6)} km/h` : `t = ${tt.toFixed(1)} s`, 12, 14);
  if (!pre) {
    ctx.textAlign = "right";
    ctx.fillText(`bounce ${(Math.abs(F.X) * 100 * (1 - Math.exp(-tt * CAR_ZW * m.w0))).toFixed(1)} cm`, W - 12, 14);
  }
  if (ended) result(F.hit, F.hit ? "Worst bounce found" : F.fast ? "Too fast to feel it" : "Too slow to feel it");
}
TOYS.car.game = {
  title: "Bouncy car",
  intro:
    "The car's springs and the fuzzy dice follow this chapter's oscillation rules exactly. Predict it, then try it.",
  names: CAR_MISSIONS,
  make: carNewMission,
  ms: (m) => (m.kind === 2 ? 4800 : 4500),
  sim: (m) => carPhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  draw: carAnimation,
  outcome: (F, m) => {
    if (m.kind === 0)
      return F.hit
        ? `The dashed car bounced right in step: one bounce every ${fmtNum(m.T)} s.`
        : `The real car took ${fmtNum(m.T)} s per bounce, so the dashed one drifted ${F.slow ? "behind" : "ahead"}.`;
    if (m.kind === 1)
      return F.hit
        ? `The dashed dice swung right in step: one swing every ${fmtNum(m.T)} s.`
        : `The real dice took ${fmtNum(m.T)} s per swing, so the dashed ones drifted ${F.slow ? "behind" : "ahead"}.`;
    return F.hit
      ? `At ${fmtNum(m.v0)} m/s each bump landed once per bounce, and the car bounced about ${Math.round(F.X * 100)} cm.`
      : `The car only bounced about ${(F.X * 100).toFixed(1)} cm. The worst bounce is at ${fmtNum(m.v0)} m/s.`;
  },
  right: "Nice!",
  go: "Try it",
  pickFirst: "Pick an answer to try it",
  again: "Try again with new numbers",
  cvLabel: "Car",
  notReadyTitle: "The car isn't ready yet",
  notReady: "Each plant in your garden that blooms adds a part to the car. Bloom all six to play.",
};
