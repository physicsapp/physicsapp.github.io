/* Chapter 15: Bouncy car
   What you see, and where it is in this file:
   TOYS.car: its name, the names of its parts, and its messages
   carToy: the toy itself, drawn part by part as plants bloom
   carQuestions: the minigame's questions and answers
   carSceneArt, carScene: its pictures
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
     Energy (½kA², max speed Aω) in the after text and as bars in the picture.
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
/* ---------- the minigame's pictures ----------
   The toy's own car, seen from the side. The dice hang in front of the windshield, seen from the seats. */
const carSceneArt = {
  /* the car without its wheels and springs. (0, 0) is the middle of its bottom, and it's 145 long */
  body: (friend) => {
    const t = sketch(2401);
    return (
      '<g transform="translate(-71.5 -86)">' +
      carArt.body(true) +
      (friend
        ? t.shape(
            [
              [48.6, 60.6, 1],
              [50, 57.4],
              [55, 56],
              [60, 57.4],
              [61.6, 60.6, 1],
            ],
            "pink",
            0.95,
            0,
          ) +
          t.shape(sketch.ring(51, 47.8, 2.8, 7), "hair-dark", 0.9, 0) +
          t.shape(sketch.ring(55.6, 52.2, 5, 10), "skin-brown", 1.05, 0.2) +
          t.shape(
            [
              [50.4, 52.4, 1],
              [51, 48],
              [55, 46.4],
              [59.4, 47.8],
              [60.6, 51, 1],
              [56, 49.6],
            ],
            "hair-dark",
            0.9,
            0,
          ) +
          t.dot(56.8, 52, 0.75) +
          t.dot(59.2, 52, 0.75) +
          t.line(
            [
              [56, 54.6],
              [57.8, 55],
              [59, 54.4],
            ],
            0.7,
          )
        : "") +
      carArt.driver() +
      carArt.dice(true) +
      "</g>"
    );
  },
  /* just the outline, dashed, for the car that bounces at your answer */
  ghost: () =>
    '<g transform="translate(-71.5 -86)">' +
    sketch(2411)
      .missing([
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
      ])
      .replace("--art-missing", "--accent")
      .replace('dasharray="3 3"', 'dasharray="5 3.4"')
      .replace('stroke-width="1.5"', 'stroke-width="1.7"') +
    "</g>",
  /* a wheel. (0, 0) is its middle */
  wheel: () => {
    const t = sketch(2417),
      at = (a, d) => [d * Math.cos(a), d * Math.sin(a)];
    return (
      t.shape(sketch.ring(0, 0, 14.4, 14), "tire", 1.25, 0.4) +
      t.lines(
        Array.from({ length: 12 }, (_, k) => [at((k * Math.PI) / 6 + 0.1, 11), at((k * Math.PI) / 6 + 0.26, 13.8)]),
        0.75,
      ) +
      t.shape(sketch.ring(0, 0, 8.8, 11), "white", 1, 0.2) +
      t.lines(
        [0, 1.05, 2.1].map((a) => [at(a, -7), at(a, 7)]),
        0.7,
      ) +
      t.shape(sketch.ring(0, 0, 3, 8), "yellow", 0.85, 0)
    );
  },
  /* a spring from (x, y1) down to (x, y2) */
  coil: (x, y1, y2, w) => {
    const t = sketch(2423),
      n = 7,
      s = (y2 - y1 - 5) / n,
      pts = [
        [x, y1, 1],
        [x, y1 + 2, 1],
        ...Array.from({ length: n }, (_, i) => [x + (i % 2 ? -w : w), y1 + 2.5 + s * (i + 0.5), 1]),
        [x, y2 - 2, 1],
        [x, y2, 1],
      ];
    return t.line(pts, 3.6) + t.line(pts, 1.7, "coral");
  },
  /* fluffy dice on a string: (0, 0) is where the string is tied, L how far down the first one's middle is */
  dice: (L) => {
    const t = sketch(2437),
      die = (x, y, a, tone, dots) => {
        const s = 12.5,
          side = (i) => {
            const [x0, y0, x1, y1] = [
              [-s, -s, s, -s],
              [s, -s, s, s],
              [s, s, -s, s],
              [-s, s, -s, -s],
            ][i];
            return Array.from({ length: 7 }, (_, j) => {
              const f = j / 7,
                out = j % 2 ? 1.12 : 0.98;
              return [(x0 + (x1 - x0) * f) * out, (y0 + (y1 - y0) * f) * out, j % 2 ? 0 : 1];
            });
          },
          at = (p) => sketch.place(p, x, y, a);
        return (
          t.shape(at([0, 1, 2, 3].flatMap(side)), tone, 1.05, 0.4) +
          at(dots)
            .map(([u, v]) => t.dot(u, v, 2))
            .join("")
        );
      };
    return (
      t.line(
        [
          [0, 0],
          [9, (L - 22) * 0.6],
          [14, L - 26],
        ],
        1.1,
      ) +
      die(17, L - 14, -12, "yellow", [
        [-5, -5],
        [5, 5],
      ]) +
      t.line(
        [
          [0, 0],
          [0.3, (L - 12) / 2],
          [0, L - 12],
        ],
        1.4,
      ) +
      die(0, L, 5, "pink", [
        [-6, -6],
        [6, -6],
        [0, 0],
        [-6, 6],
        [6, 6],
      ])
    );
  },
  mirror: (words) => {
    const t = sketch(2441),
      w = 44;
    return (
      t.shape(
        [
          [-4, -22, 1],
          [4, -22, 1],
          [3, -14, 1],
          [-3, -14, 1],
        ],
        "metal",
        1,
        0,
      ) +
      t.shape(
        sketch.corners(
          [
            [-w, -16],
            [w, -16],
            [w - 3, 1],
            [-w + 3, 1],
          ],
          4,
        ),
        "white",
        1.2,
        0.4,
      ) +
      sceneText(0, -3.6, words, "art-pen", "middle", 0, "")
    );
  },
};
/* a small graph of something that goes up and down between −1 and 1 for three periods: yours dashed, the real one solid */
function carWave(x0, x1, y0, y1, F, m, tt, real, guess, tone, mine) {
  const X = (t) => x0 + (t / F.tEnd) * (x1 - x0),
    Y = (v) => (y0 + y1) / 2 - v * (y1 - y0) * 0.42,
    draw = (f, color, w, dash) => {
      const pts = [];
      for (let i = 0; i <= 120; i++) {
        const t = (F.tEnd * i) / 120;
        if (t > tt) break;
        pts.push(`${X(t).toFixed(1)} ${Y(f(t)).toFixed(1)}`);
      }
      pts.push(`${X(tt).toFixed(1)} ${Y(f(tt)).toFixed(1)}`);
      return sceneLine("M" + pts.join("L"), color, w, dash);
    };
  return (
    draw(guess, mine, 1.8, "5 3.4") +
    draw(real, tone, 2.2) +
    `<circle cx="${X(tt).toFixed(1)}" cy="${Y(real(tt)).toFixed(1)}" r="2.8" fill="var(--${tone})"/>`
  );
}
function carStage(W, H, m) {
  if (m.kind === 0) {
    const wide = Math.min(W * 0.56, 196),
      size = wide / 145,
      ground = H - 32,
      px = wide / 4.5;
    /* the bounce is drawn 8 times bigger */
    return {
      wide,
      size,
      ground,
      x: 12 + wide / 2,
      big: px * 8,
      rest: ground - 14.4 * size - 32 * size,
      gx: 48,
      gy0: 64,
      gy1: 120,
    };
  }
  if (m.kind === 1) {
    const sc = Math.min(560, (H - 200) / 0.25);
    return { sc, L: m.L * sc, tie: 84, xa: W * 0.27, xb: W * 0.73, dash: 84 + 0.25 * sc + 28 };
  }
  const px = W / (1.6 * m.d),
    wide = 4.5 * px,
    size = wide / 145;
  return {
    px,
    wide,
    size,
    ground: H - 38,
    /* how much taller heights are drawn */
    tall: Math.max(4, Math.round(30 / (0.1 * px))),
    x0: 38,
    x1: W - 14,
    y0: 76,
    y1: Math.round(H * 0.44),
    vmax: 2.5 * m.v0,
    amax: CAR_ROAD * carTr(1, CAR_ZW) * 1.15,
  };
}
function carScene(W, H, m, F, c, pre) {
  const t = sketch(2459),
    A = carSceneArt,
    G = carStage(W, H, m);
  if (m.kind === 0) {
    const { wide, size, ground, x, big, rest, gx, gy0, gy1 } = G,
      R = m.Am * big,
      tx = W - Math.max(28, R + 14),
      cy = rest - 48 * size,
      bx = 12 + wide + Math.max(6, (tx - R - 8 - 12 - wide - 46) / 2);
    return (
      /* the graph */
      sceneText(gx - 6, gy0 + 10, "up", "muted", "end") +
      sceneText(gx - 6, gy1 - 3, "down", "muted", "end") +
      sceneLine(`M${gx} ${(gy0 + gy1) / 2}H${W - 14}`, "grid-line", 1.4) +
      sceneLine(`M${gx} ${gy0}V${gy1}H${W - 14}`, "ink", 1.5) +
      sceneText(W - 14, gy1 + 15, "t", "muted", "end") +
      scenePart("wave") +
      props.cloud(t, W * 0.36, gy1 + 34, 1) +
      props.cloud(t, W * 0.7, gy1 + 24, 0.8) +
      /* the driveway */
      props.band(W, ground, H + 2, "tire") +
      t.line(
        [
          [-6, ground],
          [W * 0.5, ground + 0.4],
          [W + 6, ground],
        ],
        1.35,
      ) +
      /* the turntable: its peg is always as high as the car */
      t.shape(
        [
          [tx - 3, cy + R, 1],
          [tx + 3, cy + R, 1],
          [tx + 4, ground - 4, 1],
          [tx + 14, ground + 1, 1],
          [tx - 14, ground + 1, 1],
          [tx - 4, ground - 4, 1],
        ],
        "metal",
        1.05,
        0.3,
      ) +
      t.shape(sketch.ring(tx, cy, R + 7, 14), "lilac", 1.2, 0.6) +
      t.line(sketch.ring(tx, cy, R, 13), 0.7, "pen", true) +
      scenePart(
        "arm",
        t.line(
          [
            [0, 0],
            [0, -R],
          ],
          1.6,
        ),
      ) +
      t.shape(sketch.ring(tx, cy, 2.4, 8), "page", 0.9, 0) +
      /* the energy bars, on a board */
      t.shape(
        sketch.corners(
          [
            [bx, ground - 74],
            [bx + 45, ground - 74],
            [bx + 45, ground - 6],
            [bx, ground - 6],
          ],
          3,
        ),
        "white",
        1.1,
        0.5,
      ) +
      t.lines(
        [9, 36].map((d) => [
          [bx + d, ground - 6],
          [bx + d, ground],
        ]),
        1.6,
      ) +
      sceneText(bx + 13, ground - 11, "PE", "art-pen", "middle", 0, "") +
      sceneText(bx + 32, ground - 11, "KE", "art-pen", "middle", 0, "") +
      scenePart("bars") +
      scenePart("springs") +
      [-35.5, 36.5].map((d) => sceneAt(x + d * size, ground - 14.4 * size, A.wheel(), size)).join("") +
      scenePart("car", A.body(true)) +
      scenePart("ghost", A.ghost(), true) +
      scenePart("level") +
      scenePart("peg", t.shape(sketch.ring(0, 0, 4.2, 9), "orange", 1.1, 0)) +
      sceneText(12, H - 9, "bounce drawn 8 times bigger", "art-pen", "start", 0, "") +
      sceneText(W - 10, H - 9, "turntable", "art-pen", "end", 0, "") +
      scenePart("words")
    );
  }
  if (m.kind === 1) {
    const { L, tie, xa, xb, dash } = G;
    return (
      /* the windshield, with the world outside */
      `<rect x="-2" y="58" width="${W + 4}" height="${dash - 56}" fill="var(--art-blue)"/>` +
      props.cloud(t, W * 0.5, tie + 48, 1.2).replace(/art-sky/g, "art-page") +
      props.cloud(t, W * 0.92, tie + 58, 1).replace(/art-sky/g, "art-page") +
      props.cloud(t, W * 0.06, tie + 70, 0.9).replace(/art-sky/g, "art-page") +
      t.shape(
        [
          [-8, dash + 8, 1],
          [-8, dash - 34, 1],
          [W * 0.16, dash - 46],
          [W * 0.4, dash - 24],
          [W * 0.6, dash - 38],
          [W * 0.84, dash - 52],
          [W + 8, dash - 28, 1],
          [W + 8, dash + 8, 1],
        ],
        "leaf",
        1.05,
        0.3,
      ) +
      props.tree(t, W * 0.52, dash - 16, 34) +
      props.tree(t, W * 0.95, dash - 20, 40) +
      props.tree(t, W * 0.06, dash - 20, 36) +
      /* the roof above, the dashboard below */
      t.shape(
        [
          [-8, 56, 1],
          [W + 8, 56, 1],
          [W + 8, 66, 1],
          [W * 0.5, 63],
          [-8, 66, 1],
        ],
        "tire",
        1.1,
        0,
      ) +
      t.shape(
        [
          [-8, H + 8, 1],
          [-8, dash - 2, 1],
          [W * 0.5, dash - 8],
          [W + 8, dash - 2, 1],
          [W + 8, H + 8, 1],
        ],
        "tire",
        1.25,
        0,
      ) +
      /* the graph is on the dashboard's screen */
      t.shape(
        sketch.corners(
          [
            [12, dash + 7],
            [W - 12, dash + 7],
            [W - 12, H - 9],
            [12, H - 9],
          ],
          5,
        ),
        "white",
        1.1,
        0.4,
      ) +
      sceneText(20, dash + 21, "swing", "art-pen", "start", 0, "") +
      sceneText(W - 20, H - 15, "t", "art-pen", "end", 0, "") +
      sceneLine(`M62 ${(dash + 7 + H - 9) / 2}H${W - 26}`, "art-white-back", 1.4) +
      sceneLine(`M62 ${dash + 13}V${H - 15}`, "art-pen", 1.2) +
      scenePart("wave") +
      sceneText(W * 0.5, tie + 20, `string ${m.Lc} cm`, "art-pen", "middle", 0, "art-blue") +
      `<path d="M${(xa - (L + 0) * Math.sin(0.3)).toFixed(1)} ${(tie + L * Math.cos(0.3)).toFixed(1)}A${L.toFixed(1)} ${L.toFixed(1)} 0 0 0 ${(xa + L * Math.sin(0.3)).toFixed(1)} ${(tie + L * Math.cos(0.3)).toFixed(1)}" fill="none" stroke="var(--art-page)" stroke-width="1.4" stroke-dasharray="2 4"/>` +
      scenePart("dice", A.dice(L)) +
      sceneAt(xa, tie, A.mirror("your car")) +
      (c
        ? scenePart(
            "ghost",
            sceneLine(
              `M0 0V${(L - 12.5).toFixed(1)}M-12.5 ${(L - 12.5).toFixed(1)}h25v25h-25z`,
              "art-page",
              2,
              "5 3.4",
            ),
          ) + sceneAt(xb, tie, A.mirror(`you: ${c.t}`))
        : "") +
      scenePart("words")
    );
  }
  /* mission 2: the bounce graph on top, the car on the road below */
  const { x0, x1, y0, y1, vmax, amax, ground, size, tall, px } = G,
    X = (v) => x0 + ((x1 - x0) * v) / vmax,
    Y = (a) => y1 - ((y1 - y0) * a) / amax,
    curve = (z, tone, dash) => {
      const pts = [];
      for (let i = 0; i <= 100; i++) {
        const v = (vmax * i) / 100;
        pts.push(`${X(v).toFixed(1)} ${Y(CAR_ROAD * carTr(v / m.v0, z)).toFixed(1)}`);
      }
      return sceneLine("M" + pts.join("L"), tone, 2.1, dash);
    },
    off = c && c.v > vmax,
    side = c && X(c.v) > W * 0.6;
  return (
    sceneText(x0 - 5, y0 + 4, `${Math.round(amax * 100)}`, "muted", "end") +
    sceneText(x0 - 5, y1 + 4, "0", "muted", "end") +
    sceneText(x0 + 6, y0 - 5, "bounce (cm)", "muted") +
    sceneText(x1, y1 + 15, "speed", "muted", "end") +
    scenePart("worn", curve(CAR_ZW, "bad") + sceneText(x1, y0 - 5, "worn shocks", "bad", "end"), true) +
    scenePart("good", curve(1, "good", "5 4") + sceneText(x1, y0 + 10, "good shocks (dashed)", "good", "end"), true) +
    sceneLine(`M${x0} ${y0 - 4}V${y1}H${x1}`, "ink", 1.6) +
    (c
      ? off
        ? sceneText(x1, y0 + 26, `${c.t} →`, "accent", "end")
        : sceneLine(`M${X(c.v).toFixed(1)} ${y0 + 12}V${y1}`, "accent", 1.7, "4 3") +
          sceneText(X(c.v) + (side ? -5 : 5), y1 - 30, c.t, "accent", side ? "end" : "start")
      : "") +
    /* far hills, then bushes that go by */
    t.shape(
      [
        [-8, H - 6, 1],
        [-8, ground - 26, 1],
        [W * 0.2, ground - 44],
        [W * 0.42, ground - 28],
        [W * 0.7, ground - 50],
        [W + 8, ground - 30, 1],
        [W + 8, H - 6, 1],
      ],
      "cream",
      0.95,
      0.3,
    ) +
    scenePart(
      "by",
      [0, 1]
        .map(
          (i) =>
            `<g transform="translate(${i * (W + 90)} 0)">${props.bush(t, 40, ground + 2, 0.9)}${props.tree(t, W * 0.42, ground + 2, 58)}${props.bush(t, W * 0.72, ground + 2, 1.1)}${props.tree(t, W * 0.98, ground + 2, 46)}</g>`,
        )
        .join(""),
    ) +
    scenePart("road") +
    scenePart("springs") +
    scenePart("wheel1", A.wheel()) +
    scenePart("wheel2", A.wheel()) +
    scenePart("car", A.body(false)) +
    scenePart("dust", t.puff(-8, 0, 3) + t.puff(-19, -5, 4.2) + t.puff(-31, 1, 3), true) +
    sceneText(12, H - 8, `heights ${tall} times taller`, "art-pen", "start", 0, "") +
    sceneText(W - 12, H - 8, `bumps ${m.d} m apart`, "art-pen", "end", 0, "") +
    scenePart("words")
  );
}
function carAnimation(t, F, m) {
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    pre = GAME.state === "pick",
    S = openScene((W, H) => carScene(W, H, m, F, c, pre));
  if (!S) return;
  const { W, H } = S,
    G = carStage(W, H, m),
    ended = t >= F.tEnd - 1e-9 && !pre,
    tt = pre ? 0 : Math.min(t, F.tEnd),
    sp = "\u00a0\u00a0 ",
    say = (y, s, tone, bold) => sceneText(12, y, s, tone, "start", bold),
    right = (y, s, tone = "ink") => sceneText(W - 12, y, s, tone, "end"),
    result = (s) => (ended ? say(50, s, F.hit ? "good" : "bad", 12) : "");
  if (m.kind === 0) {
    const { size, ground, x, big, rest, wide, gx, gy0, gy1 } = G,
      y = pre ? -m.Am : F.y(tt),
      yg = pre ? -m.Am : F.yg(tt),
      at = rest - y * big,
      R = m.Am * big,
      tx = W - Math.max(28, R + 14),
      cy = rest - 48 * size,
      ang = pre ? Math.PI : m.w * tt + Math.PI,
      px = tx + R * Math.sin(ang),
      py = cy - R * Math.cos(ang),
      bx = 12 + wide + Math.max(6, (tx - R - 8 - 12 - wide - 46) / 2);
    S.move("car", x, at, 0, size);
    S.show("ghost", !!c && !pre);
    S.move("ghost", x, rest - yg * big, 0, size);
    S.fill(
      "springs",
      [-35.5, 36.5].map((d) => carSceneArt.coil(x + d * size, at - 4, ground - 14.4 * size, 5.4 * size)).join(""),
    );
    S.move("arm", tx, cy, (ang * 180) / Math.PI);
    S.move("peg", px, py);
    S.fill(
      "level",
      sceneLine(`M${(x + 10 * size).toFixed(1)} ${py.toFixed(1)}H${(px - 5).toFixed(1)}`, "ink", 1.2, "3 3"),
    );
    /* spring energy and kinetic energy always add up to the same total */
    const pe = Math.max(0, Math.min(1, (y * y) / (m.Am * m.Am))),
      bar = (bx, f, tone) =>
        `<rect x="${bx}" y="${ground - 68}" width="13" height="45" fill="var(--art-page)"/>` +
        `<rect x="${bx}" y="${(ground - 23 - 45 * f).toFixed(1)}" width="13" height="${(45 * f).toFixed(1)}" fill="var(--art-${tone})"/>` +
        sceneLine(`M${bx} ${ground - 68}h13v45h-13z`, "art-pen", 1);
    S.fill("bars", bar(bx + 6.5, pe, "yellow") + bar(bx + 25.5, 1 - pe, "leaf"));
    S.fill(
      "wave",
      pre
        ? ""
        : carWave(
            gx,
            W - 14,
            gy0,
            gy1,
            F,
            m,
            tt,
            (u) => F.y(u) / m.Am,
            (u) => F.yg(u) / m.Am,
            "ink",
            "accent",
          ),
    );
    const v = pre ? 0 : m.vmax * Math.sin(m.w * tt);
    S.fill(
      "words",
      say(18, `t = ${tt.toFixed(2)} s${sp}bounces: ${Math.floor(tt / m.T + 1e-6)}`) +
        right(18, `v = ${Math.abs(v).toFixed(2)} m/s`) +
        (c && !pre ? say(34, `dashed: your ${c.t}`, "accent") : "") +
        result(F.hit ? "In step" : F.slow ? "Too slow" : "Too fast"),
    );
    return;
  }
  if (m.kind === 1) {
    const { tie, xa, xb, dash } = G,
      deg = (a) => (-a * 180) / Math.PI;
    S.move("dice", xa, tie, deg(pre ? 0.26 : F.th(tt)));
    if (c) {
      S.show("ghost", true);
      S.move("ghost", xb, tie, deg(pre ? 0.26 : F.thg(tt)));
    }
    S.fill(
      "wave",
      pre
        ? ""
        : carWave(
            62,
            W - 26,
            dash + 10,
            H - 12,
            F,
            m,
            tt,
            (u) => F.th(u) / 0.26,
            (u) => F.thg(u) / 0.26,
            "art-pen",
            "art-plum-back",
          ),
    );
    S.fill(
      "words",
      say(18, `t = ${tt.toFixed(2)} s${sp}swings: ${Math.floor(tt / m.T + 1e-6)}`) +
        (c && !pre ? say(34, `you said: ${c.t}`, "accent") : "") +
        (ended
          ? sceneText(
              W - 12,
              34,
              F.hit ? "In step" : F.slow ? "Too slow" : "Too fast",
              F.hit ? "good" : "bad",
              "end",
              12,
            )
          : ""),
    );
    return;
  }
  const { px, size, wide, ground, tall } = G,
    cx = W / 2,
    s0 = pre ? 0 : F.v * tt,
    RY = (x) => ground - F.road(s0 + (x - cx) / px) * px * tall,
    pts = [];
  for (let i = -6; i <= W + 6; i += 6) pts.push(`${i} ${RY(i).toFixed(1)}`);
  S.fill(
    "road",
    `<path d="M-6 ${H + 2}L${pts.join("L")}L${W + 6} ${H + 2}Z" fill="var(--art-seed)"/>` +
      sceneLine("M" + pts.join("L"), "art-pen", 1.5),
  );
  S.move("by", -((s0 * px * 0.45) % (W + 90)), 0);
  const wr = 14.4 * size,
    xa = cx - 35.5 * size,
    xb = cx + 36.5 * size,
    ya = RY(xa) - wr,
    yb = RY(xb) - wr,
    at = ground - wr - 32 * size - (pre ? 0 : F.z(tt)) * px * tall,
    roll = ((s0 * px) / wr) * (180 / Math.PI);
  S.move("wheel1", xa, ya, roll % 360, size);
  S.move("wheel2", xb, yb, roll % 360, size);
  S.fill("springs", carSceneArt.coil(xa, at - 4, ya, 5.4 * size) + carSceneArt.coil(xb, at - 4, yb, 5.4 * size));
  S.move("car", cx, at, 0, size);
  S.show("dust", !pre && !ended);
  S.move("dust", cx - wide / 2 + 6, RY(cx - wide / 2) - 5 + 1.5 * Math.sin(tt * 9));
  S.show("worn", !pre);
  S.show("good", ended);
  S.fill(
    "words",
    say(18, c && !pre ? `${c.t} = ${Math.round(c.v * 3.6)} km/h` : `t = ${tt.toFixed(1)} s`) +
      (pre ? "" : right(18, `bounce ${(Math.abs(F.X) * 100 * (1 - Math.exp(-tt * CAR_ZW * m.w0))).toFixed(1)} cm`)) +
      (ended
        ? say(
            36,
            F.hit ? "Worst bounce found" : F.fast ? "Too fast to feel it" : "Too slow to feel it",
            F.hit ? "good" : "bad",
            12,
          )
        : ""),
  );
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
