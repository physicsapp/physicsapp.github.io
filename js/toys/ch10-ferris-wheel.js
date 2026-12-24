/* Chapter 10: Ferris wheel
   What you see, and where it is in this file:
   TOYS.ferris: its name, the names of its parts, and its messages
   ferrisToy: the toy itself, drawn part by part as plants bloom
   ferrisQuestions: the minigame's questions and answers
   ferrisAnimation: the minigame's animation
   TOYS.ferris.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.ferris = {
  eyebrow: "The fair",
  thing: "Ferris wheel",
  parts: ["base legs", "axle", "spokes", "rim", "cars", "motor", "loading platform", "lights"],
  svg: ferrisToy,
  route: "wheel",
  ready: "Your Ferris wheel is ready",
  readyText: "Use rotation to plan each ride, then ride it.",
  go: "Go to the fair",
  count: (n, t) => `${n} of ${t} Ferris wheel parts`,
  wait: "Each plant that blooms adds a part. When all eight bloom, you can ride it.",
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. have = false gives the dashed
   outline of a part that isn't earned yet. Seen straight on. Once all eight are there, the wheel turns. */
const ferrisArt = {
  x: 70,
  y: 62,
  r: 46 /* the middle of the wheel and how big it is */,
  /* a point on the wheel: turn 0 is the bottom, 0.25 the right side */
  at: (turn, r = ferrisArt.r) => [
    ferrisArt.x + r * Math.sin(turn * 2 * Math.PI),
    ferrisArt.y + r * Math.cos(turn * 2 * Math.PI),
  ],
  ground: () =>
    sketch(503).line(
      [
        [2, 146.4],
        [46, 145.8],
        [96, 146.8],
        [138, 146.2],
      ],
      1.15,
      "ground",
    ),
  legs: (have) => {
    const t = sketch(509);
    if (!have)
      return t.missing(
        [
          [37, 145],
          [70, 62, 1],
          [103, 145],
        ],
        false,
      );
    return (
      t.shape(sketch.beam([37, 146], [69, 62], 6.4), "purple", 1.15) +
      t.shape(sketch.beam([103, 146], [71, 62], 6.4), "purple", 1.15)
    );
  },
  motor: (have) => {
    const t = sketch(521),
      box = sketch.corners(
        [
          [113, 126],
          [135, 126],
          [135, 146],
          [113, 146],
        ],
        2.4,
      );
    if (!have)
      return (
        t.missing(box) +
        t.missing(
          [
            [117, 130],
            [72, 62],
          ],
          false,
        )
      );
    return (
      /* the belt that turns the wheel, then the motor and its pulley */
      t.lines(
        [
          [
            [118.6, 138],
            [66.4, 66],
          ],
          [
            [126, 131],
            [74, 58.4],
          ],
        ],
        1.1,
        "ground",
      ) +
      t.shape(box, "teal", 1.2) +
      t.lines(
        [
          [
            [129.4, 131],
            [129.4, 141],
          ],
          [
            [132, 131],
            [132, 141],
          ],
        ],
        0.8,
      ) +
      t.shape(sketch.ring(121.6, 135.4, 5.4, 10), "yellow", 1, 0.4) +
      t.dot(121.6, 135.4, 1.1)
    );
  },
  spokes: (have) => {
    const t = sketch(523),
      ends = Array.from({ length: 8 }, (_, i) => ferrisArt.at(i / 8));
    if (!have) return ends.map((p) => t.missing([[70, 62], p], false)).join("");
    return ends.map((p) => t.rod([[70, 62], [(70 + p[0]) / 2, (62 + p[1]) / 2], p], "white", 3.1)).join("");
  },
  rim: (have) => {
    const t = sketch(541),
      big = sketch.ring(70, 62, 46, 22),
      small = sketch.ring(70, 62, 27, 16);
    if (!have) return t.missing(big);
    return (
      t.line(small, 3, "pen", true) +
      t.line(small, 1.3, "coral", true) +
      t.line(big, 5.4, "pen", true) +
      t.line(big, 3.2, "coral", true)
    );
  },
  lights: (have) => {
    const t = sketch(547);
    return Array.from({ length: 16 }, (_, i) => {
      const [x, y] = ferrisArt.at((i + 0.5) / 16);
      return have
        ? t.shape(sketch.ring(x, y, 2.9, 7), i % 2 ? "yellow" : "page", 0.85, 0.2)
        : t.missing(sketch.ring(x, y, 2.4, 6));
    }).join("");
  },
  cars: (have) => {
    const t = sketch(557),
      paint = ["yellow", "teal", "pink", "blue", "orange", "purple", "leaf", "sky"];
    return Array.from({ length: 8 }, (_, i) => {
      const [x, y] = ferrisArt.at(i / 8),
        at = (p) => sketch.place(p, x, y),
        tub = at([
          [-8, 9.4, 1],
          [8, 9.4, 1],
          [7, 15.4],
          [4, 18],
          [-4, 18],
          [-7, 15.4],
        ]),
        roof = at([
          [-8.6, 5, 1],
          [-5, 1.4],
          [0, 0],
          [5, 1.4],
          [8.6, 5, 1],
        ]);
      if (!have) return t.missing(tub) + t.missing(roof);
      return (
        t.fill(
          at([
            [-6, 5, 1],
            [6, 5, 1],
            [6, 9.4, 1],
            [-6, 9.4, 1],
          ]),
          "page",
          0,
        ) +
        t.lines(
          [
            at([
              [-6.4, 5],
              [-6.4, 9.4],
            ]),
            at([
              [6.4, 5],
              [6.4, 9.4],
            ]),
          ],
          1,
        ) +
        t.shape(tub, paint[i], 1.05, 0.6) +
        t.shape(roof, paint[(i + 3) % 8], 1, 0.4) +
        t.dot(x, y - 0.4, 1.5)
      );
    }).join("");
  },
  axle: (have) => {
    const t = sketch(563);
    if (!have) return t.missing(sketch.ring(70, 62, 9.4, 10));
    /* number 10, for Chapter 10 */
    return t.shape(sketch.ring(70, 62, 9.8, 12), "yellow", 1.2, 0.6) + t.number("10", 70, 62, 8, 1.35);
  },
  platform: (have) => {
    const t = sketch(569),
      deck = sketch.corners(
        [
          [43, 129.4],
          [97, 129.4],
          [97, 134.4],
          [43, 134.4],
        ],
        1.6,
      ),
      box = [
        [47, 134, 1],
        [93, 134, 1],
        [93, 146, 1],
        [47, 146, 1],
      ],
      steps = [
        [43.4, 132, 1],
        [37.4, 132, 1],
        [37.4, 136.8, 1],
        [31.4, 136.8, 1],
        [31.4, 141.6, 1],
        [25.4, 141.6, 1],
        [25.4, 146.2, 1],
        [43.4, 146.2, 1],
      ];
    if (!have) return t.missing(deck) + t.missing(box) + t.missing(steps);
    return (
      t.shape(steps, "metal", 1.05, 0.5) +
      t.shape(box, "orange", 1.1, 0.7) +
      [53.4, 66.6, 79.8]
        .map((x) =>
          t.fill(
            [
              [x, 134.4, 1],
              [x + 6.6, 134.4, 1],
              [x + 6.6, 145.6, 1],
              [x, 145.6, 1],
            ],
            "page",
            0,
          ),
        )
        .join("") +
      t.line(box, 1.1, "pen", true) +
      t.shape(deck, "wood", 1.15)
    );
  },
  turning: () => {
    const t = sketch(571),
      arc = (a, b, r) => Array.from({ length: 5 }, (_, i) => ferrisArt.at(a + ((b - a) * i) / 4, r));
    return t.lines(
      [arc(0.58, 0.67, 60), arc(0.6, 0.655, 65), arc(0.33, 0.42, 60), arc(0.345, 0.4, 65)],
      1.05,
      "ground",
    );
  },
};
function ferrisToy(have, label) {
  const [legs, axle, spokes, rim, cars, motor, platform, lights] = have;
  return toyPicture(
    [
      ferrisArt.ground(),
      ferrisArt.motor(motor),
      ferrisArt.spokes(spokes),
      ferrisArt.legs(legs),
      ferrisArt.rim(rim),
      ferrisArt.lights(lights),
      ferrisArt.platform(platform),
      ferrisArt.cars(cars),
      ferrisArt.axle(axle),
      have.every(Boolean) && ferrisArt.turning(),
    ],
    label,
    "-2 -4 144 154",
    true,
  );
}
/* ---------- Chapter 10: Ferris wheel ----------
   g = 10 m/s², angles in radians inside the physics. Four missions:
   Mission 0 (10.1, 10.3, prediction): a real giant wheel never stops for boarding. Predict how fast to walk beside your
     capsule, v = 2πr/T. Wheels and numbers: London Eye 120 m across, 30 min per turn; High Roller 158.5 m, 30 min;
     Singapore Flyer 150 m, about 32 min (sources in FERRIS_WHEELS). Close up side view at the platform; you walk 6 s, then step on.
   Mission 1 (10.2, command): a fair wheel turns at ω0, your car is Δθ (in degrees) before the platform; pick the slowing
     α so it stops right there, α = ω0²/(2Δθ). The wheel turns clockwise on screen.
   Mission 2 (10.3, prediction): fair wheel at ω; predict the scale reading at the top, N = m(g − rω²).
     The scale reads m(g + rω² cos ψ) with ψ measured from the bottom (same physics as the Ch 5 elevator).
   Mission 3 (10.5, 10.7, command): hoop rim plus point mass cars and riders, all at R, so I = (total mass)R². Pick the
     motor torque so the wheel reaches ω_f in t, τ = Iα. The motor holds speed once it reaches ω_f.
   ferrisNewMission redraws until every wrong choice misses by at least 2.5 tolerances. */
const FERRIS_MISSIONS = ["Walk on board", "Stop at the platform", "Feel lighter at the top", "Start the motor"],
  FERRIS_G = 10,
  FERRIS_WALK = 6;
const FERRIS_WHEELS = [
  {
    name: "London Eye",
    d: 120,
    T: 1800,
    Tw: "30 min",
    url: "https://www.thingstodoinlondon.com/attractions/london-eye/facts/",
  },
  {
    name: "High Roller in Las Vegas",
    d: 158.5,
    T: 1800,
    Tw: "30 min",
    url: "https://en.wikipedia.org/wiki/High_Roller_(Ferris_wheel)",
  },
  { name: "Singapore Flyer", d: 150, T: 1920, Tw: "32 min", url: "https://en.wikipedia.org/wiki/Singapore_Flyer" },
];
const ferrisSci = (x) => {
  const e = Math.floor(Math.log10(Math.abs(x)));
  if (e < 5) return numberTex(x);
  const a = Number((x / Math.pow(10, e)).toPrecision(3));
  return `${a}\\times10^{${e}}`;
};
const ferrisDeg = (x) => (x * 180) / Math.PI;
function ferrisTolerance(m) {
  return m.kind === 0
    ? 0.04 * m.v
    : m.kind === 1
      ? Math.max(2, 0.03 * m.dDeg)
      : m.kind === 2
        ? 0.03 * m.Ntrue
        : 0.03 * m.tf;
}
function ferrisQuestions(k) {
  if (k === 0) {
    const w = pickOne(FERRIS_WHEELS),
      r = w.d / 2,
      v = (2 * Math.PI * r) / w.T;
    const ch = [
      { v, ok: true },
      {
        v: (2 * Math.PI) / w.T,
        fb: "\\(2\\pi/T\\) is the angular speed \\(\\omega\\), in rad/s. To get the capsule's speed, multiply by the radius: \\(v = r\\omega\\).",
      },
      {
        v: r / w.T,
        fb: "In one turn the capsule goes all the way around, a distance \\(2\\pi r\\), not \\(r\\). So \\(v = 2\\pi r/T\\).",
      },
      {
        v: 2 * v,
        fb: `The radius is half the distance across, \\(${fmtNum(r)}\\ \\text{m}\\). Using the full \\(${w.d}\\ \\text{m}\\) doubles the speed.`,
      },
    ];
    ch.forEach((c) => {
      c.v = round3(c.v);
      c.t = `${fmtNum(c.v)} m/s`;
    });
    return {
      kind: 0,
      w,
      r,
      v,
      choices: dedupe(ch),
      q: `The ${w.name} is \\(${w.d}\\ \\text{m}\\) across and turns once every ${w.Tw}. It doesn't stop for boarding: you walk beside your capsule and step on. How fast should you walk to keep up with the capsule's door?`,
      work: `\\begin{aligned}r&=\\tfrac{${w.d}}{2}=${fmtNum(r, true)}\\ \\text{m},\\quad T=${w.T}\\ \\text{s}\\\\v&=\\tfrac{2\\pi r}{T}=\\tfrac{2\\pi(${fmtNum(r, true)})}{${w.T}}\\\\&=${fmtNum(v, true)}\\ \\text{m/s}\\end{aligned}`,
      after: `That's slower than a slow shuffle, so the wheel never needs to stop. Its angular speed is tiny, \\(\\omega = 2\\pi/T = ${ferrisSci((2 * Math.PI) / w.T).replace(/e/, "")}\\ \\text{rad/s}\\), but the huge radius still makes \\(v = r\\omega\\) big enough to walk beside. <a href="${w.url}" target="_blank" rel="noopener">Facts about the ${w.name}</a>.`,
    };
  }
  if (k === 1) {
    const r = pickOne([8, 10, 12]),
      w0 = pickOne([0.25, 0.3, 0.35, 0.4]),
      dDeg = pickOne([90, 120, 135, 150, 180]),
      dth = (dDeg * Math.PI) / 180,
      a = (w0 * w0) / (2 * dth);
    const ch = [
      { a, ok: true },
      {
        a: (w0 * w0) / dth,
        fb: "With \\(\\omega^2 = \\omega_0^2 - 2\\alpha\\Delta\\theta\\) and a final \\(\\omega = 0\\), \\(\\alpha = \\omega_0^2/(2\\Delta\\theta)\\). Without the 2 it slows twice as hard and stops halfway.",
      },
      {
        a: (w0 * w0) / (2 * dDeg),
        fb: "Rotation formulas need the angle in radians. Using degrees makes \\(\\alpha\\) about 57 times too small, so the wheel barely slows.",
      },
      {
        a: w0 / dth,
        fb: "\\(\\omega_0/\\Delta\\theta\\) doesn't have the units of \\(\\alpha\\) (rad/s²). Use \\(\\omega^2 = \\omega_0^2 - 2\\alpha\\Delta\\theta\\) with a final \\(\\omega = 0\\).",
      },
    ];
    ch.forEach((c) => {
      c.a = round3(c.a);
      c.t = `${fmtNum(c.a)} rad/s²`;
    });
    const frac = {
      90: "\\tfrac{\\pi}{2}",
      120: "\\tfrac{2\\pi}{3}",
      135: "\\tfrac{3\\pi}{4}",
      150: "\\tfrac{5\\pi}{6}",
      180: "\\pi",
    }[dDeg];
    return {
      kind: 1,
      r,
      w0,
      dDeg,
      dth,
      a,
      choices: dedupe(ch),
      q: `A fair wheel is turning at \\(${w0}\\ \\text{rad/s}\\). Your car is \\(${dDeg}^\\circ\\) of turning away from the loading platform. The operator slows the wheel at a constant rate. What angular deceleration \\(\\alpha\\) stops your car right at the platform?`,
      work: `\\begin{aligned}\\Delta\\theta&=${dDeg}^\\circ=${frac}=${fmtNum(dth, true)}\\ \\text{rad}\\\\0&=\\omega_0^2-2\\alpha\\Delta\\theta\\\\\\alpha&=\\tfrac{\\omega_0^2}{2\\Delta\\theta}=\\tfrac{(${w0})^2}{2(${fmtNum(dth, true)})}\\\\&=${fmtNum(a, true)}\\ \\text{rad/s}^2\\end{aligned}`,
      after: `It takes \\(t = \\omega_0/\\alpha = ${fmtNum(w0 / a, true)}\\ \\text{s}\\) to stop. Operators of small wheels do this many times a ride, one car at a time.`,
    };
  }
  if (k === 2) {
    const r = pickOne([8, 10, 12, 15]),
      w = pickOne([0.4, 0.45, 0.5, 0.55, 0.6]),
      ac = r * w * w;
    if (ac < 1.5 || ac > 4.5) return null;
    const mass = pickOne([50, 60, 70, 80, 90]),
      mg = mass * FERRIS_G,
      N = mass * (FERRIS_G - ac);
    const ch = [
      { N, ok: true },
      {
        N: mg,
        fb: "That's your weight. At the top your acceleration \\(r\\omega^2\\) points down, toward the center, so the seat pushes up less than \\(mg\\).",
      },
      {
        N: mass * (FERRIS_G + ac),
        fb: "That's the reading at the bottom, where the acceleration points up. At the top it points down: \\(N = m(g - r\\omega^2)\\).",
      },
      {
        N: mass * ac,
        fb: "That's only the net force. The scale also holds you up against gravity: \\(mg - N = mr\\omega^2\\) at the top.",
      },
    ];
    ch.forEach((c) => {
      c.N = round3(c.N);
      c.t = `${numberText(c.N)} N`;
    });
    const LE = 60 * Math.pow((2 * Math.PI) / 1800, 2) * mass;
    return {
      kind: 2,
      r,
      w,
      ac,
      mass,
      mg,
      Ntrue: N,
      choices: dedupe(ch),
      q: `You sit on a bathroom scale in a car of a fair wheel. The car is \\(${r}\\ \\text{m}\\) from the axle, the wheel turns at \\(${w}\\ \\text{rad/s}\\), and your mass is \\(${mass}\\ \\text{kg}\\). What does the scale read at the very top? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}a_c&=r\\omega^2=${r}(${w})^2\\\\&=${fmtNum(ac, true)}\\ \\text{m/s}^2\\ \\text{(down)}\\\\mg-N&=ma_c\\\\N&=m(g-r\\omega^2)\\\\&=${mass}(10-${fmtNum(ac, true)})\\\\&=${numberTex(N)}\\ \\text{N}\\end{aligned}`,
      after: `Same physics as the elevator in Chapter 5: the scale reads less when your acceleration points down. On the London Eye, \\(r\\omega^2\\) is only about \\(0.0007\\ \\text{m/s}^2\\), so your scale would change by about \\(${LE < 0.1 ? LE.toFixed(2) : fmtNum(LE)}\\ \\text{N}\\). Big slow wheels feel smooth; small fast ones give you the drop.`,
    };
  }
  const R = pickOne([8, 10, 12, 15]),
    Mrim = pickOne([4000, 5000, 6000, 7000, 8000]),
    n = pickOne([8, 12, 16]),
    mc = pickOne([200, 250, 300]),
    Mr = pickOne([600, 800, 1000, 1200]);
  const Mt = Mrim + n * mc + Mr;
  if ((n * mc + Mr) / Mt < 0.2) return null;
  const wf = pickOne([0.3, 0.4, 0.5]),
    tf = pickOne([10, 15, 20]),
    al = wf / tf,
    I = Mt * R * R,
    tau = I * al;
  const ch = [
    { tau, ok: true },
    {
      tau: Mrim * R * R * al,
      fb: "The cars and riders spin too. Every bit of mass at the rim adds \\(mR^2\\) to the moment of inertia.",
    },
    {
      tau: 0.5 * I * al,
      fb: "\\(\\tfrac12MR^2\\) is for a solid disk, with mass spread from the center out. Here all the mass sits at the rim, so \\(I = MR^2\\).",
    },
    {
      tau: I * wf,
      fb: "\\(\\tau = I\\alpha\\) uses the angular acceleration \\(\\alpha = \\omega/t\\), not the final angular speed \\(\\omega\\).",
    },
  ];
  ch.forEach((c) => {
    c.tau = round3(c.tau);
    c.t = `${numberText(c.tau)} N·m`;
  });
  return {
    kind: 3,
    R,
    Mrim,
    n,
    mc,
    Mr,
    Mt,
    wf,
    tf,
    al,
    I,
    tau,
    choices: dedupe(ch),
    q: `A fair wheel has a radius of \\(${R}\\ \\text{m}\\). Its rim has a mass of \\(${numberTex(Mrim)}\\ \\text{kg}\\), and \\(${n}\\) cars of \\(${mc}\\ \\text{kg}\\) each hang at the rim with \\(${numberTex(Mr)}\\ \\text{kg}\\) of riders in all. Treat the rim as a thin hoop and the cars and riders as point masses at the rim. The wheel starts from rest and should reach \\(${wf}\\ \\text{rad/s}\\) in \\(${tf}\\ \\text{s}\\). What torque should the motor supply? Ignore friction.`,
    work: `\\begin{aligned}M&=${numberTex(Mrim)}+${n}(${mc})+${numberTex(Mr)}\\\\&=${numberTex(Mt)}\\ \\text{kg}\\\\I&=MR^2=${numberTex(Mt)}(${R})^2\\\\&=${ferrisSci(I)}\\ \\text{kg·m}^2\\\\\\alpha&=\\tfrac{\\omega}{t}=\\tfrac{${wf}}{${tf}}=${fmtNum(al, true)}\\ \\text{rad/s}^2\\\\\\tau&=I\\alpha=${numberTex(tau)}\\ \\text{N·m}\\end{aligned}`,
    after: `Right before it reaches full speed, the motor puts out \\(P = \\tau\\omega = ${numberTex(tau * wf)}\\ \\text{W}\\). Once it's up to speed, it only has to make up for friction.`,
  };
}
function ferrisPhysics(m, c) {
  if (m.kind === 0) {
    const tEnd = FERRIS_WALK,
      gap = (c.v - m.v) * tEnd;
    return {
      tEnd,
      vc: m.v,
      vy: c.v,
      gap,
      miss: Math.abs(c.v - m.v),
      hit: Math.abs(c.v - m.v) <= ferrisTolerance(m),
      at: (t) => ({ xc: m.v * Math.min(t, tEnd), xy: c.v * Math.min(t, tEnd) }),
    };
  }
  if (m.kind === 1) {
    const a = c.a,
      ts = m.w0 / a,
      ths = (m.w0 * m.w0) / (2 * a),
      tRight = (2 * m.dth) / m.w0,
      cap = 1.6 * tRight,
      stops = ts <= cap,
      tEnd = stops ? ts : cap;
    const th = (t) => {
      t = Math.min(t, tEnd);
      return m.w0 * t - 0.5 * a * t * t;
    };
    const missDeg = ferrisDeg(ths - m.dth);
    return {
      tEnd,
      th,
      w: (t) => Math.max(0, m.w0 - a * Math.min(t, tEnd)),
      stops,
      ths,
      missDeg,
      miss: Math.abs(missDeg),
      hit: stops && Math.abs(missDeg) <= ferrisTolerance(m),
    };
  }
  if (m.kind === 2) {
    const T = (2 * Math.PI) / m.w;
    return {
      tEnd: T,
      th: (t) => m.w * t,
      N: (t) => m.mass * (FERRIS_G + m.ac * Math.cos(m.w * t)),
      aim: c.N,
      miss: Math.abs(c.N - m.Ntrue),
      hit: Math.abs(c.N - m.Ntrue) <= ferrisTolerance(m),
    };
  }
  const al = c.tau / m.I,
    tr = m.wf / al,
    tEnd = 1.25 * m.tf;
  const w = (t) => Math.min(al * t, m.wf),
    th = (t) => (t <= tr ? 0.5 * al * t * t : 0.5 * al * tr * tr + m.wf * (t - tr));
  return {
    tEnd,
    al,
    tr,
    w,
    th,
    miss: Math.abs(tr - m.tf),
    hit: Math.abs(tr - m.tf) <= ferrisTolerance(m),
    early: tr < m.tf,
  };
}
function ferrisNewMission(k) {
  for (let tries = 0; tries < 500; tries++) {
    const m = ferrisQuestions(k);
    if (!m || m.choices.length < 4) continue;
    const tol = ferrisTolerance(m);
    if (!m.choices.every((c) => (c.ok ? ferrisPhysics(m, c).hit : ferrisPhysics(m, c).miss >= 2.5 * tol))) continue;
    return m;
  }
}
/* a wheel with cars that hang level; ang turns it clockwise on screen; car 0 is yours and sits at angle psi0+ang from the bottom */
function ferrisWheel(ctx, col, cx, cy, R, ang, o) {
  const n = o.n || 8,
    cw = o.cw || 16,
    chh = o.ch || 14,
    ground = o.ground;
  const P = (psi) => [cx - R * Math.sin(psi), cy + R * Math.cos(psi)];
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - R * 0.62, ground);
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + R * 0.62, ground);
  ctx.stroke();
  if (o.platform) {
    const py = cy + R + chh + 3;
    ctx.fillStyle = col("--muted");
    ctx.fillRect(cx - cw * 1.6, py, cw * 3.2, 5);
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1;
    ctx.strokeRect(cx - cw * 1.6, py, cw * 3.2, 5);
  }
  ctx.strokeStyle = col("--muted");
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const [x, y] = P(o.psi0 + ang + (i * 2 * Math.PI) / n);
    ctx.moveTo(cx, cy);
    ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, 7);
  ctx.stroke();
  for (let i = n - 1; i >= 0; i--) {
    const [x, y] = P(o.psi0 + ang + (i * 2 * Math.PI) / n);
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + 3);
    ctx.stroke();
    ctx.fillStyle = col(i === 0 ? "--accent" : "--accent-soft");
    ctx.fillRect(x - cw / 2, y + 3, cw, chh);
    ctx.strokeRect(x - cw / 2, y + 3, cw, chh);
    if (i === 0 && o.mark) o.mark(x, y + 3);
  }
  ctx.fillStyle = col("--muted");
  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, 7);
  ctx.fill();
  ctx.stroke();
}
function ferrisAnimation(t, F, m) {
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
    /* close up at the platform: x in meters along the platform, the capsule's door starts at x = 0 */
    const x0 = -1.6,
      x1 = Math.max(4.4, ...m.choices.map((q) => q.v * FERRIS_WALK)) + 1,
      s = (W - 28) / (x1 - x0),
      X = (x) => 14 + (x - x0) * s;
    const plat = H - 56,
      carH = Math.min(2.3 * s, 110),
      carW = Math.min(2.6 * s, 150),
      p = F.at(tt);
    /* the bottom of the giant rim, nearly straight this close */
    const rimY = plat - carH - 34;
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = x0; x <= x1; x += 0.1) {
      const y = rimY - (((x - p.xc) * (x - p.xc)) / (2 * m.r)) * s;
      if (x === x0) ctx.moveTo(X(x), y);
      else ctx.lineTo(X(x), y);
    }
    ctx.stroke();
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText(`bottom of the rim, r = ${fmtNum(m.r)} m`, W - 12, rimY - 20);
    /* platform with a scale bar */
    ctx.fillStyle = col("--muted");
    ctx.globalAlpha = 0.25;
    ctx.fillRect(0, plat, W, H - plat);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, plat);
    ctx.lineTo(W, plat);
    ctx.stroke();
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "center";
    for (let g = Math.ceil(x0); g <= x1; g++) {
      ctx.beginPath();
      ctx.moveTo(X(g), plat);
      ctx.lineTo(X(g), plat + 5);
      ctx.stroke();
      ctx.fillText(`${g}`, X(g), plat + 14);
    }
    ctx.textAlign = "right";
    ctx.fillText("x (m)", W - 12, plat + 28);
    /* the capsule, door in the middle */
    const cxp = X(p.xc);
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cxp, rimY);
    ctx.lineTo(cxp, plat - carH - 4);
    ctx.stroke();
    ctx.fillStyle = col("--accent-soft");
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cxp - carW / 2, plat - carH - 4, carW, carH, carW * 0.25);
    ctx.fill();
    ctx.stroke();
    const dw = Math.max(16, 0.8 * s);
    ctx.fillStyle = col("--paper");
    ctx.fillRect(cxp - dw / 2, plat - carH * 0.78, dw, carH * 0.74);
    ctx.strokeRect(cxp - dw / 2, plat - carH * 0.78, dw, carH * 0.74);
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "center";
    ctx.fillText("door", cxp, plat - carH * 0.78 - 8);
    /* you, walking (or stepping in at the end) */
    const inside = ended && F.hit,
      yx = inside ? cxp : X(p.xy),
      hgt = Math.min(1.7 * s, 80),
      base = inside ? plat - 6 : plat,
      ph = pre || ended ? 0 : Math.sin(tt * 6) * 0.35;
    ctx.strokeStyle = col("--petal-1");
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    const hy = base - hgt;
    ctx.beginPath();
    ctx.arc(yx, hy + hgt * 0.08, hgt * 0.08, 0, 7);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(yx, hy + hgt * 0.16);
    ctx.lineTo(yx, hy + hgt * 0.55);
    ctx.moveTo(yx, hy + hgt * 0.55);
    ctx.lineTo(yx + Math.sin(ph) * hgt * 0.45, base);
    ctx.moveTo(yx, hy + hgt * 0.55);
    ctx.lineTo(yx - Math.sin(ph) * hgt * 0.45, base);
    ctx.moveTo(yx, hy + hgt * 0.25);
    ctx.lineTo(yx - Math.sin(ph) * hgt * 0.3, hy + hgt * 0.5);
    ctx.moveTo(yx, hy + hgt * 0.25);
    ctx.lineTo(yx + Math.sin(ph) * hgt * 0.3, hy + hgt * 0.5);
    ctx.stroke();
    ctx.lineCap = "butt";
    /* small map of the whole wheel */
    const mx = W - 34,
      my = 82,
      mr = 22;
    ctx.strokeStyle = col("--muted");
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, 7);
    ctx.stroke();
    ctx.fillStyle = col("--accent");
    ctx.beginPath();
    ctx.arc(mx, my + mr, 3, 0, 7);
    ctx.fill();
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText(m.w.name.replace(" in Las Vegas", ""), W - 12, my - mr - 10);
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "left";
    ctx.fillText(`t = ${tt.toFixed(1)} s   capsule v = ${fmtNum(m.v)} m/s`, 12, 14);
    if (c && !pre) {
      ctx.fillStyle = col("--accent");
      ctx.fillText(`you walk: ${c.t}`, 12, 30);
    }
    if (ended) {
      const g = F.gap;
      result(
        F.hit,
        F.hit
          ? "Stepped right on"
          : g < 0
            ? `The door got ${fmtNum(-g)} m ahead`
            : `You walked ${fmtNum(g)} m past the door`,
      );
    }
    return;
  }
  if (m.kind === 1) {
    const R = Math.min(110, (W - 60) / 2),
      cx = W / 2,
      cy = Math.min(H - 30 - R - 24, 62 + R + 8),
      ground = cy + R + 40;
    const ang = pre ? 0 : F.th(tt),
      psi0 = -m.dth;
    ferrisWheel(ctx, col, cx, cy, R, ang, { psi0, ground: H - 8, platform: true, cw: 18, ch: 15 });
    /* dashed arc: how far your car still has to go */
    const left = psi0 + ang;
    if (left < -0.01) {
      ctx.strokeStyle = col("--accent");
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, R + 12, Math.PI / 2 - left, Math.PI / 2, true);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "center";
    ctx.fillText("platform", cx, cy + R + 33);
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "left";
    ctx.fillText(`t = ${tt.toFixed(1)} s   ω = ${F.w(tt).toFixed(3)} rad/s`, 12, 14);
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText(
      left > 0.01 ? `past: ${Math.round(ferrisDeg(left))}°` : `to go: ${Math.round(ferrisDeg(-left))}°`,
      W - 12,
      14,
    );
    if (c && !pre) {
      ctx.fillStyle = col("--accent");
      ctx.textAlign = "left";
      ctx.fillText(`sent: α = ${c.t}`, 12, 30);
    }
    if (ended)
      result(
        F.hit,
        F.hit
          ? "Stopped at the platform"
          : !F.stops
            ? "Swung right past it"
            : F.missDeg < 0
              ? `Stopped ${Math.round(-F.missDeg)}° short`
              : `Stopped ${Math.round(F.missDeg)}° past`,
      );
    return;
  }
  /* missions 2 and 3: wheel on the left, a graph on the right */
  const R = Math.min(68, W * 0.19),
    cx = 14 + R + 4,
    cy = H - 60 - R,
    gx = cx + R + 38,
    gr = W - 12,
    gt = 92,
    gb = H - 46;
  const ang = pre ? 0 : F.th(tt);
  if (m.kind === 2) {
    ferrisWheel(ctx, col, cx, cy, R, ang, {
      psi0: 0,
      ground: H - 14,
      cw: 26,
      ch: 22,
      mark: (x, y) => {
        ctx.fillStyle = col("--petal-5");
        ctx.fillRect(x - 8, y + 17, 16, 3);
        ctx.strokeStyle = col("--ink");
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(x, y + 6, 2.6, 0, 7);
        ctx.moveTo(x, y + 9);
        ctx.lineTo(x, y + 17);
        ctx.stroke();
      },
    });
    const T = F.tEnd,
      nMax = Math.max(...m.choices.map((q) => q.N), m.mass * (FERRIS_G + m.ac)) * 1.12,
      GX = (u) => gx + (u / T) * (gr - gx),
      GY = (n) => gb - (n / nMax) * (gb - gt);
    ctx.fillStyle = col("--accent");
    ctx.globalAlpha = 0.13;
    ctx.fillRect(GX(T * 0.4), gt, GX(T * 0.6) - GX(T * 0.4), gb - gt);
    ctx.globalAlpha = 1;
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "center";
    ctx.fillText("top", GX(T / 2), gt - 8);
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(gx, gt - 2);
    ctx.lineTo(gx, gb);
    ctx.lineTo(gr, gb);
    ctx.stroke();
    ctx.strokeStyle = col("--grid-line");
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gx, GY(m.mg));
    ctx.lineTo(gr, GY(m.mg));
    ctx.stroke();
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText("0", gx - 4, gb);
    ctx.fillText(`mg`, gx - 4, GY(m.mg));
    ctx.textAlign = "left";
    ctx.fillText("scale (N)", gx - 20, gt - 26);
    ctx.textAlign = "center";
    ctx.fillText("one turn", (gx + gr) / 2, gb + 12);
    if (c) {
      ctx.strokeStyle = col("--accent");
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(GX(T * 0.4), GY(c.N));
      ctx.lineTo(GX(T * 0.6), GY(c.N));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = col("--accent");
      ctx.textAlign = "left";
      ctx.fillText("you", GX(T * 0.6) + 4, GY(c.N));
    }
    if (!pre) {
      ctx.strokeStyle = col("--ink");
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let u = 0; u <= tt + 1e-9; u += T / 200) {
        const uu = Math.min(u, tt);
        if (u === 0) ctx.moveTo(GX(uu), GY(F.N(uu)));
        else ctx.lineTo(GX(uu), GY(F.N(uu)));
      }
      ctx.stroke();
    }
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "left";
    ctx.fillText(`t = ${tt.toFixed(1)} s   rω² = ${fmtNum(m.ac)} m/s²`, 12, 14);
    ctx.textAlign = "right";
    ctx.font = "bold 11px 'IBM Plex Mono', monospace";
    ctx.fillText(`scale: ${numberText(F.N(tt))} N`, W - 12, 30);
    ctx.font = "11px 'IBM Plex Mono', monospace";
    if (c && !pre) {
      ctx.fillStyle = col("--accent");
      ctx.textAlign = "left";
      ctx.fillText(`you said: ${c.t}`, 12, 30);
    }
    if (ended) result(F.hit, F.hit ? "Spot on" : `Off by ${numberText(F.miss)} N`);
    return;
  }
  ferrisWheel(ctx, col, cx, cy, R, ang, { psi0: 0, ground: H - 14, cw: 12, ch: 10, n: 8 });
  const tMax = F.tEnd,
    wMax = m.wf * 1.3,
    GX = (u) => gx + (u / tMax) * (gr - gx),
    GY = (w) => gb - (w / wMax) * (gb - gt);
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(gx, gt - 2);
  ctx.lineTo(gx, gb);
  ctx.lineTo(gr, gb);
  ctx.stroke();
  ctx.strokeStyle = col("--accent");
  ctx.lineWidth = 1.4;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(gx, GY(m.wf));
  ctx.lineTo(gr, GY(m.wf));
  ctx.moveTo(GX(m.tf), gt);
  ctx.lineTo(GX(m.tf), gb);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = col("--accent");
  ctx.beginPath();
  ctx.arc(GX(m.tf), GY(m.wf), 4, 0, 7);
  ctx.fill();
  ctx.fillStyle = col("--muted");
  ctx.textAlign = "right";
  ctx.fillText("0", gx - 4, gb);
  ctx.fillText(`${m.wf}`, gx - 4, GY(m.wf));
  ctx.textAlign = "left";
  ctx.fillText("ω (rad/s)", gx - 20, gt - 26);
  ctx.textAlign = "center";
  ctx.fillText(`${m.tf} s`, GX(m.tf), gb + 12);
  ctx.textAlign = "right";
  ctx.fillText("t", gr, gb + 12);
  if (!pre) {
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(GX(0), GY(0));
    if (tt > F.tr) ctx.lineTo(GX(F.tr), GY(m.wf));
    ctx.lineTo(GX(tt), GY(F.w(tt)));
    ctx.stroke();
  }
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "left";
  ctx.fillText(`t = ${tt.toFixed(1)} s   ω = ${F.w(tt).toFixed(3)} rad/s`, 12, 14);
  if (c && !pre) {
    ctx.fillStyle = col("--accent");
    ctx.fillText(`sent: ${c.t}`, 12, 30);
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText(`α = τ/I = ${fmtNum(F.al)} rad/s²`, W - 12, 30);
  }
  if (ended)
    result(
      F.hit,
      F.hit
        ? "Full speed right on time"
        : F.early
          ? `Full speed in ${F.tr.toFixed(1)} s, too jerky`
          : `Only ${Math.round((100 * F.al * m.tf) / m.wf)}% of full speed at ${m.tf} s`,
    );
}
TOYS.ferris.game = {
  title: "Ride the Ferris wheel",
  intro: "The wheel follows the physics of rotation exactly. Get it right and the ride goes just as planned.",
  names: FERRIS_MISSIONS,
  make: ferrisNewMission,
  ms: (m) => (m.kind === 0 ? 6000 : m.kind === 2 ? 6500 : 5200),
  sim: (m) => ferrisPhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  draw: ferrisAnimation,
  outcome: (F, m) => {
    if (m.kind === 0) {
      if (F.hit) return `You kept pace with the door at ${fmtNum(m.v)} m/s and stepped right on.`;
      return F.gap < 0
        ? `The capsule moves at ${fmtNum(m.v)} m/s, so after ${FERRIS_WALK} s its door was ${fmtNum(-F.gap)} m ahead of you.`
        : `The capsule only moves at ${fmtNum(m.v)} m/s, so after ${FERRIS_WALK} s you were ${fmtNum(F.gap)} m past its door.`;
    }
    if (m.kind === 1) {
      if (F.hit) return "Your car eased to a stop right at the platform.";
      if (!F.stops) return "The wheel barely slowed, and your car swung right past the platform.";
      return `Your car stopped ${Math.round(Math.abs(F.missDeg))}° ${F.missDeg < 0 ? "before" : "past"} the platform.`;
    }
    if (m.kind === 2) {
      const n = numberText(m.Ntrue);
      return F.hit
        ? `At the top the scale read ${n} N, just as you said.`
        : `At the top the scale read ${n} N, not ${numberText(F.aim)} N.`;
    }
    if (F.hit) return `The wheel reached ${m.wf} rad/s right at ${m.tf} s.`;
    return F.early
      ? `The wheel hit full speed in ${F.tr.toFixed(1)} s instead of ${m.tf} s. That start would jolt the riders.`
      : `After ${m.tf} s the wheel was only at ${(F.al * m.tf).toFixed(3)} rad/s, not ${m.wf} rad/s.`;
  },
  right: "Smooth ride!",
  go: "Ride",
  pickFirst: "Pick an answer to ride",
  again: "Ride again with new numbers",
  cvLabel: "Ferris wheel ride",
  notReadyTitle: "The Ferris wheel isn't built yet",
  notReady: "Each plant in your garden that blooms adds a part to the Ferris wheel. Bloom all eight to ride it.",
};
