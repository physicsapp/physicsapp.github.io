/* Chapter 10: Ferris wheel
   What you see, and where it is in this file:
   TOYS.ferris: its name, the names of its parts, and its messages
   ferrisToy: the toy itself, drawn part by part as plants bloom
   ferrisQuestions: the minigame's questions and answers
   ferrisSceneArt, ferrisWalkScene, ferrisScene: its pictures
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
/* ---------- the minigame's pictures ----------
   The toy's wheel, seen straight on. The rim, spokes and lights turn together; the cars hang from it and stay level. */
const ferrisSceneArt = {
  /* the part that turns. (0, 0) is the axle. */
  wheel: (R, n) => {
    const t = sketch(2101),
      at = (a, r = R) => [r * Math.sin(a), r * Math.cos(a)],
      ring = (r) => sketch.ring(0, 0, r, Math.max(14, Math.round(r / 3.4))),
      big = ring(R),
      small = ring(R * 0.56),
      w = R > 80 ? 1 : 0.8;
    return (
      Array.from({ length: n }, (_, i) => {
        const a = (i * 2 * Math.PI) / n;
        return t.rod([at(a, 6), at(a, R / 2), at(a)], "white", 2.7 * w);
      }).join("") +
      t.line(small, 2.7 * w, "pen", true) +
      t.line(small, 1.1 * w, "coral", true) +
      t.line(big, 4.8 * w, "pen", true) +
      t.line(big, 2.9 * w, "coral", true) +
      Array.from({ length: 2 * n }, (_, i) =>
        t.shape(sketch.ring(...at(((i + 0.5) * Math.PI) / n), 2.7 * w, 7), i % 2 ? "yellow" : "page", 0.75, 0.2),
      ).join("")
    );
  },
  legs: (R, down) => {
    const t = sketch(2111);
    return [-1, 1].map((d) => t.shape(sketch.beam([d * R * 0.6, down], [d, 0], 6), "purple", 1.1, 0.5)).join("");
  },
  hub: (r) => {
    const t = sketch(2113);
    return t.shape(sketch.ring(0, 0, r, 11), "yellow", 1.1, 0.4) + t.number("10", 0, 0, r * 0.84, 1.15);
  },
  /* a car hanging from (0, 0). Yours is coral with you in it. */
  car: (i, mine) => {
    const t = sketch(2129 + i),
      paint = ["sky", "teal", "lilac", "leaf"][i % 4];
    return (
      t.fill(
        [
          [-8.6, 5, 1],
          [8.6, 5, 1],
          [8.6, 15.4, 1],
          [-8.6, 15.4, 1],
        ],
        "page",
        0,
      ) +
      (mine
        ? t.shape(
            [
              [-5, 17, 1],
              [-4.4, 14],
              [4.4, 14],
              [5, 17, 1],
            ],
            "teal",
            0.8,
            0,
          ) +
          t.shape(sketch.ring(-4.2, 7.4, 2, 7), "hair-dark", 0.7, 0) +
          t.shape(sketch.ring(4.2, 7.4, 2, 7), "hair-dark", 0.7, 0) +
          t.shape(sketch.ring(0, 10.6, 4, 9), "skin-brown", 0.85, 0) +
          t.shape(
            [
              [-4.2, 10.4, 1],
              [-3.4, 7],
              [0, 5.8],
              [3.4, 7],
              [4.2, 10.4, 1],
              [0, 8.2],
            ],
            "hair-dark",
            0.7,
            0,
          ) +
          t.dot(-1.3, 11, 0.6) +
          t.dot(1.5, 11, 0.6)
        : "") +
      t.lines(
        [-8.6, 8.6].map((x) => [
          [x, 5],
          [x, 15.6],
        ]),
        1,
      ) +
      t.shape(
        [
          [-10.6, 15, 1],
          [10.6, 15, 1],
          [9.4, 22],
          [5, 25],
          [-5, 25],
          [-9.4, 22],
        ],
        mine ? "coral" : paint,
        1.05,
        0.5,
      ) +
      t.shape(
        [
          [-11.4, 6.4, 1],
          [-6.6, 1.8],
          [0, 0],
          [6.6, 1.8],
          [11.4, 6.4, 1],
        ],
        mine ? "yellow" : "white",
        1,
        0.3,
      ) +
      t.dot(0, -0.4, 1.4)
    );
  },
  /* the loading platform: its deck is at y = 0, wide across, and it stands on the ground at y = high */
  platform: (wide, high) => {
    const t = sketch(2137),
      w = wide / 2,
      box = [
        [-w + 5, 4, 1],
        [w - 5, 4, 1],
        [w - 5, high, 1],
        [-w + 5, high, 1],
      ];
    return (
      t.shape(
        [
          [-w, 1, 1],
          [-w - 7, 1, 1],
          [-w - 7, high * 0.5, 1],
          [-w - 14, high * 0.5, 1],
          [-w - 14, high, 1],
          [-w, high, 1],
        ],
        "metal",
        0.95,
        0.3,
      ) +
      t.shape(box, "orange", 1, 0.4) +
      t.shape(
        sketch.corners(
          [
            [-w, 0],
            [w, 0],
            [w, 4.6],
            [-w, 4.6],
          ],
          1.4,
        ),
        "wood",
        1.05,
        0.4,
      )
    );
  },
  /* the motor and its box. The pulley is its own part, so it can turn. (0, 0) is the middle of the pulley. */
  motor: () => {
    const t = sketch(2141);
    return (
      t.shape(
        sketch.corners(
          [
            [-9, -9],
            [15, -9],
            [15, 13],
            [-9, 13],
          ],
          2.4,
        ),
        "teal",
        1.1,
        0.5,
      ) +
      t.lines(
        [9, 12].map((x) => [
          [x, -4.4],
          [x, 8],
        ]),
        0.8,
      ) +
      scenePart(
        "pulley",
        t.shape(sketch.ring(0, 0, 5.6, 10), "yellow", 0.95, 0) +
          t.lines(
            [0.4, 1.97].map((a) => [
              [-4.4 * Math.cos(a), -4.4 * Math.sin(a)],
              [4.4 * Math.cos(a), 4.4 * Math.sin(a)],
            ]),
            0.75,
          ),
      )
    );
  },
  /* the walkers' capsule: glass all around, with a door in the middle. (0, 0) is the middle of its floor. */
  capsule: (w, h, dw) => {
    const t = sketch(2143),
      r = Math.min(w, h) * 0.36,
      shell = ferrisBox(w, h, r).map(([x, y, k]) => [x, y - h / 2, k]),
      win = (x, ww) =>
        t.shape(
          ferrisBox(ww, h * 0.44, 5).map(([u, v, k]) => [u + x, v - h * 0.56, k]),
          "glass",
          0.9,
          0.3,
        ) +
        t.line(
          [
            [x - ww * 0.2, -h * 0.46],
            [x + ww * 0.12, -h * 0.68],
          ],
          1.6,
          "page",
        ),
      side = (w - dw) / 2 - 15;
    return (
      t.shape(shell, "sky", 1.3, 0.8) +
      win(-(dw / 2 + 5 + side / 2), side) +
      win(dw / 2 + 5 + side / 2, side) +
      t.shape(
        sketch.corners(
          [
            [-dw / 2, -h * 0.8],
            [dw / 2, -h * 0.8],
            [dw / 2, -3],
            [-dw / 2, -3],
          ],
          3,
        ),
        "cream",
        1.1,
        0,
      ) +
      t.lines(
        [
          [
            [-w / 2 + 6, -h * 0.24],
            [-dw / 2, -h * 0.24],
          ],
          [
            [dw / 2, -h * 0.24],
            [w / 2 - 6, -h * 0.24],
          ],
        ],
        0.9,
      )
    );
  },
  building: (t, x, y, w, h, tone) =>
    t.shape(
      sketch.corners(
        [
          [x, y - h],
          [x + w, y - h],
          [x + w, y + 1],
          [x, y + 1],
        ],
        1.4,
      ),
      tone,
      0.9,
      0.4,
    ) +
    Array.from({ length: Math.floor((h - 10) / 13) }, (_, i) =>
      [0.3, 0.7].map((f) => t.dot(x + w * f, y - h + 10 + i * 13, 1.5, "glass")).join(""),
    ).join(""),
};
/* a w by h box around (0, 0) with corners of radius r */
const ferrisBox = (w, h, r) =>
  [
    [1, 1, 0],
    [-1, 1, 90],
    [-1, -1, 180],
    [1, -1, 270],
  ].flatMap(([sx, sy, turn]) =>
    [0, 45, 90].map((a) => {
      const b = ((turn + a) * Math.PI) / 180;
      return [sx * (w / 2 - r) + r * Math.cos(b), sy * (h / 2 - r) + r * Math.sin(b), a === 45 ? 0 : 1];
    }),
  );
/* ---------- walking beside the capsule ---------- */
function ferrisWalkStage(W, H, m) {
  const x0 = -1.6,
    x1 = Math.max(4.4, ...m.choices.map((q) => q.v * FERRIS_WALK)) + 1,
    s = (W - 28) / (x1 - x0),
    plat = H - 50,
    h = Math.min(2.3 * s, 104);
  return {
    x0,
    x1,
    s,
    plat,
    h,
    w: Math.min(2.6 * s, 140),
    door: Math.max(22, Math.min(0.8 * s, 34)),
    rim: plat - h - 26,
    X: (x) => 14 + (x - x0) * s,
    /* how tall you are, against the 44 of the drawing */
    tall: Math.min(1.4, (0.7 * h) / 44),
  };
}
function ferrisWalkScene(W, H, m) {
  const G = ferrisWalkStage(W, H, m),
    { s, plat, rim, X, x0, x1 } = G,
    t = sketch(2153),
    A = ferrisSceneArt,
    /* the bottom of the giant wheel is nearly straight this close */
    curve = (dy) =>
      Array.from({ length: 9 }, (_, i) => {
        const x = -20 + ((W + 40) * i) / 8,
          d = (x - X(1)) / s;
        return [x, rim + dy - ((d * d) / (2 * m.r)) * s];
      });
  let ticks = "";
  for (let g = Math.ceil(x0); g <= x1; g++)
    ticks +=
      sceneLine(`M${X(g).toFixed(1)} ${plat + 11}v5`, "art-pen", 1.2) +
      (X(g) < W - 58 ? sceneText(X(g), plat + 28, String(g).replace("-", "−"), "art-pen", "middle", 0, "") : "");
  const mx = W - 38,
    my = 94,
    mr = 22;
  return (
    props.cloud(t, W * 0.18, rim - 56, 1.05) +
    props.cloud(t, W * 0.5, rim - 66, 0.8) +
    A.building(t, W * 0.52, plat, 26, 62, "white") +
    A.building(t, W * 0.6, plat, 22, 44, "lilac") +
    A.building(t, W * 0.75, plat, 28, 72, "cream") +
    A.building(t, W * 0.84, plat, 24, 50, "white") +
    /* the platform */
    props.band(W, plat, H + 2, "wood") +
    t.line(
      [
        [-6, plat],
        [W * 0.4, plat + 0.4],
        [W + 6, plat],
      ],
      1.4,
    ) +
    t.line(
      [
        [-6, plat + 10],
        [W * 0.6, plat + 10.4],
        [W + 6, plat + 10],
      ],
      0.85,
    ) +
    t.lines(
      Array.from({ length: Math.ceil(W / 34) }, (_, i) => [
        [i * 34 + 12, plat + 1],
        [i * 34 + 12.4, plat + 9.4],
      ]),
      0.7,
    ) +
    ticks +
    sceneText(W - 12, plat + 28, "x (m)", "art-pen", "end", 0, "") +
    /* the rim: two pipes with struts between them, which move along */
    scenePart(
      "struts",
      Array.from({ length: Math.ceil(W / 26) + 6 }, (_, i) => {
        const x = -90 + i * 26,
          d = (x - X(1)) / s,
          y = rim - ((d * d) / (2 * m.r)) * s;
        return (
          t.line(
            [
              [x, y - 1],
              [x + 13, y - 13],
            ],
            1.2,
            "ground",
          ) +
          t.line(
            [
              [x + 13, y - 13],
              [x + 26, y - 1],
            ],
            1.2,
            "ground",
          )
        );
      }).join(""),
    ) +
    t.line(curve(-14), 5) +
    t.line(curve(-14), 2.8, "coral") +
    t.line(curve(0), 5) +
    t.line(curve(0), 2.8, "coral") +
    sceneText(12, rim - 24, `bottom of the wheel, r = ${fmtNum(m.r)} m`, "muted") +
    /* the whole wheel, small, in the corner */
    sceneText(W - 12, my - mr - 10, m.w.name.replace(" in Las Vegas", ""), "muted", "end") +
    `<g transform="translate(${mx} ${my}) scale(.36)">` +
    t.shape(sketch.beam([-34, 88], [-1, 0], 7), "purple", 2, 0.2) +
    t.shape(sketch.beam([34, 88], [1, 0], 7), "purple", 2, 0.2) +
    t.lines(
      Array.from({ length: 4 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return [
          [-64 * Math.cos(a), -64 * Math.sin(a)],
          [64 * Math.cos(a), 64 * Math.sin(a)],
        ];
      }),
      1.6,
      "ground",
    ) +
    t.line(sketch.ring(0, 0, 64, 18), 8, "pen", true) +
    t.line(sketch.ring(0, 0, 64, 18), 4.4, "coral", true) +
    Array.from({ length: 8 }, (_, i) =>
      t.shape(
        sketch.ring(66 * Math.sin((i * Math.PI) / 4), 66 * Math.cos((i * Math.PI) / 4) + 3, i ? 7 : 10, 8),
        i ? "sky" : "yellow",
        1.8,
        0,
      ),
    ).join("") +
    "</g>" +
    scenePart(
      "capsule",
      t.rod(
        [
          [0, rim - plat + 2],
          [0.2, (rim - plat - G.h) / 2],
          [0, -G.h - 2],
        ],
        "metal",
        5,
      ) +
        A.capsule(G.w, G.h, G.door) +
        sceneText(0, -G.h * 0.8 - 5, "door", "art-pen", "middle", 0, "art-sky"),
    ) +
    scenePart("you", props.person(t, { shirt: "teal", pants: "blue", hair: "puffs", legs: "leg" })) +
    scenePart("words")
  );
}
function ferrisWalkAnimation(t, F, m) {
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    S = openScene((W, H) => ferrisWalkScene(W, H, m));
  if (!S) return;
  const { W, H } = S,
    { s, plat, X, tall } = ferrisWalkStage(W, H, m),
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre,
    tt = pre ? 0 : Math.min(t, F.tEnd),
    p = F.at(tt),
    /* on a right answer you step up into the capsule during the last moment */
    up = F.hit && !pre ? Math.max(0, Math.min(1, (tt - 0.86 * F.tEnd) / (0.1 * F.tEnd))) : 0,
    walking = !pre && !ended && up < 1,
    stride = walking ? 22 * Math.sin((p.xy * s) / 4.6) : 0;
  S.move("capsule", X(p.xc), plat - 1);
  S.move("struts", (p.xc * s) % 26, 0);
  S.move("you", X(p.xy) + (X(p.xc) - X(p.xy)) * up, plat - 5 * up, 0, tall * (1 - 0.06 * up));
  S.move("leg1", 0, 0, stride);
  S.move("leg2", 0, 0, -stride);
  const g = F.gap;
  S.fill(
    "words",
    sceneText(12, 18, `t = ${tt.toFixed(1)} s\u00a0\u00a0 capsule v = ${fmtNum(m.v)} m/s`) +
      (c && !pre ? sceneText(12, 34, `you walk: ${c.t}`, "accent") : "") +
      (ended
        ? sceneText(
            12,
            50,
            F.hit
              ? "Stepped right on"
              : g < 0
                ? `The door got ${fmtNum(-g)} m ahead`
                : `You walked ${fmtNum(g)} m past the door`,
            F.hit ? "good" : "bad",
            "start",
            12,
          )
        : ""),
  );
}
/* ---------- the whole wheel ---------- */
function ferrisStage(W, H, m) {
  const ground = H - 15;
  if (m.kind === 1) {
    const R = Math.min(99, (W - 74) / 2),
      cy = 62 + R + Math.max(0, (H - 62 - 2 * R - 25 - 34) / 2);
    return { R, cx: W / 2, cy, ground, k: 1, n: 8, deck: cy + R + 27 };
  }
  const R = Math.min(66, W * 0.185),
    n = m.kind === 3 ? m.n : 8,
    k = n === 8 ? 0.8 : n === 12 ? 0.7 : 0.6,
    cx = 14 + R + 6,
    deck = ground - 12,
    cy = deck - 2 - 25 * k - R;
  return { R, cx, cy, ground, k, n, deck, gx: cx + R + 46, gr: W - 14, gt: m.kind === 3 ? 108 : 96, gb: H - 44 };
}
/* the wheel, its legs, cars and platform */
function ferrisWheelPicture(t, G) {
  const A = ferrisSceneArt,
    { R, cx, cy, ground, k, n, deck } = G;
  return (
    `<g transform="translate(${cx} ${cy})">` +
    scenePart("turn", A.wheel(R, n)) +
    A.legs(R, ground - cy) +
    "</g>" +
    sceneAt(cx, deck, A.platform(R > 80 ? 92 : 46, ground - deck)) +
    Array.from({ length: n }, (_, i) =>
      scenePart(`car${n - 1 - i}`, `<g transform="scale(${k})">${A.car(n - 1 - i, n - 1 - i === 0)}</g>`),
    ).join("") +
    sceneAt(cx, cy, A.hub(R > 80 ? 11 : 8.6))
  );
}
/* ang: how far the wheel has turned, clockwise. start: where your car was, measured from the bottom */
function ferrisTurn(S, G, ang, start) {
  S.move("turn", 0, 0, ferrisDeg(ang + start));
  for (let i = 0; i < G.n; i++) {
    const a = start + ang + (i * 2 * Math.PI) / G.n;
    S.move(`car${i}`, G.cx - G.R * Math.sin(a), G.cy + G.R * Math.cos(a));
  }
}
function ferrisScene(W, H, m, F, c) {
  const G = ferrisStage(W, H, m),
    { R, cx, cy, ground, deck, gx, gr, gt, gb } = G,
    t = sketch(2161),
    A = ferrisSceneArt,
    grass =
      props.band(W, ground, H + 2, "turf") +
      t.line(
        [
          [-6, ground],
          [W * 0.4, ground + 0.4],
          [W + 6, ground],
        ],
        1.25,
      );
  if (m.kind === 1) {
    const side = cx - R - 22;
    return (
      props.cloud(t, Math.max(24, side * 0.5), 112, 0.9) +
      props.cloud(t, W - Math.max(26, side * 0.55), 88, 0.8) +
      grass +
      props.tree(t, Math.max(16, side * 0.42), ground, 58) +
      props.bush(t, W - 14, ground, 0.9) +
      props.tuft(t, cx - R * 0.8, H - 4) +
      props.tuft(t, cx + R * 0.72, H - 5) +
      ferrisWheelPicture(t, G) +
      props.board(t, cx, (deck + 5 + ground) / 2, "platform") +
      /* the operator, with a hand on the lever */
      t.shape(
        sketch.corners(
          [
            [cx + R * 0.66 + 16, ground - 18],
            [cx + R * 0.66 + 28, ground - 18],
            [cx + R * 0.66 + 28, ground + 1],
            [cx + R * 0.66 + 16, ground + 1],
          ],
          1.6,
        ),
        "teal",
        1,
        0.4,
      ) +
      t.line(
        [
          [cx + R * 0.66 + 22, ground - 18],
          [cx + R * 0.66 + 18.6, ground - 27],
        ],
        1.6,
      ) +
      t.shape(sketch.ring(cx + R * 0.66 + 18.2, ground - 28.4, 2.3, 7), "red", 0.85, 0) +
      sceneAt(
        cx + R * 0.66,
        ground,
        props.person(t, {
          shirt: "yellow",
          pants: "purple",
          skin: "skin-tan",
          hair: "cap",
          tone: "red",
          front: [
            [4.6, -25],
            [11, -25],
            [17.6, -28],
          ],
        }),
      ) +
      scenePart("arc") +
      scenePart("words")
    );
  }
  const T = F.tEnd,
    GX = (u) => gx + (u / (m.kind === 2 ? T : F.tEnd)) * (gr - gx);
  if (m.kind === 2) {
    const nMax = Math.max(...m.choices.map((q) => q.N), m.mass * (FERRIS_G + m.ac)) * 1.12,
      GY = (n) => gb - (n / nMax) * (gb - gt),
      bx = 12,
      bw = 2 * R + 18,
      by = 60,
      bh = cy - R - 10 - by;
    return (
      grass +
      ferrisWheelPicture(t, G) +
      `<rect x="${GX(T * 0.4).toFixed(1)}" y="${gt}" width="${(GX(T * 0.6) - GX(T * 0.4)).toFixed(1)}" height="${gb - gt}" fill="var(--accent)" opacity=".14"/>` +
      sceneText(GX(T / 2), gt - 6, "top", "accent", "middle") +
      sceneGraph(gx, gt, gr, gb, GX, GY, [], [0], "") +
      sceneText(gx - 28, gt - 22, "scale (N)", "muted") +
      sceneText(gx - 6, GY(m.mg) + 4, "mg", "muted", "end") +
      sceneLine(`M${gx} ${GY(m.mg).toFixed(1)}H${gr}`, "grid-line", 1.4) +
      sceneText((gx + gr) / 2, gb + 16, "one turn", "muted", "middle") +
      (c
        ? sceneLine(
            `M${GX(T * 0.4).toFixed(1)} ${GY(c.N).toFixed(1)}H${GX(T * 0.6).toFixed(1)}`,
            "accent",
            2.2,
            "6 4",
          ) + sceneText(GX(T * 0.6) + 5, GY(c.N) + 4, "you", "accent")
        : "") +
      scenePart("curve") +
      /* up close: you on the scale, with the two forces on you */
      t.shape(
        ferrisBox(bw, bh, 7).map(([x, y, k]) => [x + bx + bw / 2, y + by + bh / 2, k]),
        "cream",
        1.1,
        0.4,
      ) +
      sceneAt(
        bx + bw * 0.34,
        by + bh - 15,
        props.person(t, { shirt: "teal", pants: "blue", hair: "puffs" }),
        Math.min(1.1, (bh - 22) / 46),
      ) +
      t.shape(
        sketch.corners(
          [
            [bx + bw * 0.34 - 25, by + bh - 14.4],
            [bx + bw * 0.34 + 25, by + bh - 14.4],
            [bx + bw * 0.34 + 25, by + bh - 1.4],
            [bx + bw * 0.34 - 25, by + bh - 1.4],
          ],
          2,
        ),
        "metal",
        1,
        0.3,
      ) +
      scenePart("forces") +
      scenePart("words")
    );
  }
  const wMax = m.wf * 1.3,
    GY = (w) => gb - (w / wMax) * (gb - gt),
    px = cx + R * 0.86,
    py = ground - 13,
    /* the belt from the motor's pulley up to the axle */
    d = Math.hypot(px - cx, py - cy),
    nx = -(py - cy) / d,
    ny = (px - cx) / d;
  return (
    props.cloud(t, 40, 84, 1) +
    props.cloud(t, cx + R * 0.7, 104, 0.7) +
    grass +
    t.lines(
      [-1, 1].map((q) => [
        [cx + q * nx * 5, cy + q * ny * 5],
        [px + q * nx * 5.4, py + q * ny * 5.4],
      ]),
      1.2,
      "ground",
    ) +
    sceneAt(px, py, A.motor()) +
    ferrisWheelPicture(t, G) +
    sceneGraph(gx, gt, gr, gb, GX, GY, [], [0, m.wf], "") +
    sceneText(gx - 28, gt - 22, "ω (rad/s)", "muted") +
    (gr - GX(m.tf) > 34 ? sceneText(gr, gb + 16, "t", "muted", "end") : "") +
    sceneText(GX(m.tf), gb + 16, `${m.tf} s`, "muted", "middle") +
    sceneLine(`M${gx} ${GY(m.wf).toFixed(1)}H${gr}M${GX(m.tf).toFixed(1)} ${gt}V${gb}`, "accent", 1.5, "4 3") +
    `<circle cx="${GX(m.tf).toFixed(1)}" cy="${GY(m.wf).toFixed(1)}" r="4.4" fill="var(--accent)"/>` +
    scenePart("curve") +
    scenePart("words")
  );
}
function ferrisAnimation(t, F, m) {
  if (m.kind === 0) return ferrisWalkAnimation(t, F, m);
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    S = openScene((W, H) => ferrisScene(W, H, m, F, c));
  if (!S) return;
  const { W, H } = S,
    G = ferrisStage(W, H, m),
    { R, cx, cy, gx, gr, gt, gb } = G,
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre,
    tt = pre ? 0 : Math.min(t, F.tEnd),
    ang = pre ? 0 : F.th(tt),
    sp = "\u00a0\u00a0 ",
    say = (y, s, tone, bold) => sceneText(12, y, s, tone, "start", bold),
    result = (s) => (ended ? say(50, s, F.hit ? "good" : "bad", 12) : "");
  if (m.kind === 1) {
    const left = ang - m.dth;
    ferrisTurn(S, G, ang, -m.dth);
    /* the angle your car still has to turn, drawn at the axle */
    const r = R * 0.56,
      on = (a, q) => `${(cx - q * Math.sin(a)).toFixed(1)} ${(cy + q * Math.cos(a)).toFixed(1)}`,
      far = Math.abs(left) > 0.12;
    S.fill(
      "arc",
      Math.abs(left) < 0.01 || Math.abs(left) > 6.2
        ? ""
        : sceneLine(`M${on(0, 12)}L${on(0, R)}M${on(left, 12)}L${on(left, R)}`, "accent", 1.6, "4 3") +
            sceneLine(
              `M${on(left, r)}A${r} ${r} 0 ${Math.abs(left) > Math.PI ? 1 : 0} ${left < 0 ? 1 : 0} ${on(0, r)}`,
              "accent",
              3,
            ) +
            (far
              ? sceneText(
                  cx - r * 0.66 * Math.sin(left / 2),
                  cy + r * 0.66 * Math.cos(left / 2) + 4,
                  `${Math.round(ferrisDeg(Math.abs(left)))}°`,
                  left < 0 ? "accent" : "bad",
                  "middle",
                  12,
                )
              : ""),
    );
    S.fill(
      "words",
      say(18, `t = ${tt.toFixed(1)} s${sp}ω = ${F.w(tt).toFixed(3)} rad/s`) +
        sceneText(
          W - 12,
          34,
          left > 0.01 ? `past: ${Math.round(ferrisDeg(left))}°` : `to go: ${Math.round(ferrisDeg(-left))}°`,
          "muted",
          "end",
        ) +
        (c && !pre ? say(34, `sent: α = ${c.t}`, "accent") : "") +
        result(
          F.hit
            ? "Stopped at the platform"
            : !F.stops
              ? "Swung right past it"
              : F.missDeg < 0
                ? `Stopped ${Math.round(-F.missDeg)}° short`
                : `Stopped ${Math.round(F.missDeg)}° past`,
        ),
    );
    return;
  }
  ferrisTurn(S, G, ang, 0);
  const GX = (u) => gx + (u / F.tEnd) * (gr - gx);
  if (m.kind === 2) {
    const nMax = Math.max(...m.choices.map((q) => q.N), m.mass * (FERRIS_G + m.ac)) * 1.12,
      GY = (n) => gb - (n / nMax) * (gb - gt),
      N = F.N(tt),
      pts = [];
    for (let u = 0; u < tt; u += F.tEnd / 60) pts.push(`${GX(u).toFixed(1)} ${GY(F.N(u)).toFixed(1)}`);
    pts.push(`${GX(tt).toFixed(1)} ${GY(N).toFixed(1)}`);
    S.fill(
      "curve",
      pre
        ? ""
        : sceneLine("M" + pts.join("L"), "ink", 2.3) +
            `<circle cx="${GX(tt).toFixed(1)}" cy="${GY(N).toFixed(1)}" r="3" fill="var(--ink)"/>`,
    );
    const bx = 12,
      bw = 2 * R + 18,
      bh = cy - R - 10 - 60,
      ax = bx + bw * 0.72,
      ay = 60 + bh * 0.56,
      u = bh * 0.3;
    S.fill(
      "forces",
      sceneText(bx + bw * 0.34, 60 + bh - 4.2, `${numberText(N)} N`, "art-pen", "middle", 0, "") +
        sceneArrow(ax, ay, ax, ay - (u * N) / m.mg, "art-plum-back", 2.6) +
        sceneArrow(ax, ay, ax, ay + u, "art-pen", 2.6) +
        `<circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="2.6" fill="var(--art-pen)"/>` +
        sceneText(ax + 7, ay - 6, "N", "art-plum-back", "start", 0, "") +
        sceneText(ax + 7, ay + 13, "mg", "art-pen", "start", 0, ""),
    );
    S.fill(
      "words",
      say(18, `t = ${tt.toFixed(1)} s${sp}rω² = ${fmtNum(m.ac)} m/s²`) +
        (c && !pre ? say(34, `you said: ${c.t}`, "accent") : "") +
        sceneText(W - 12, 34, `scale: ${numberText(N)} N`, "ink", "end") +
        result(F.hit ? "Spot on" : `Off by ${numberText(F.miss)} N`),
    );
    return;
  }
  const GY = (w) => gb - (w / (m.wf * 1.3)) * (gb - gt);
  S.move("pulley", 0, 0, ferrisDeg(ang) * 5);
  S.fill(
    "curve",
    pre
      ? ""
      : sceneLine(
          `M${gx} ${gb}${tt > F.tr ? `L${GX(F.tr).toFixed(1)} ${GY(m.wf).toFixed(1)}` : ""}L${GX(tt).toFixed(1)} ${GY(F.w(tt)).toFixed(1)}`,
          "ink",
          2.3,
        ),
  );
  S.fill(
    "words",
    say(18, `t = ${tt.toFixed(1)} s${sp}ω = ${F.w(tt).toFixed(3)} rad/s`) +
      (c && !pre
        ? say(34, `sent: ${c.t}`, "accent") + sceneText(W - 12, 66, `α = τ/I = ${fmtNum(F.al)} rad/s²`, "muted", "end")
        : "") +
      result(
        F.hit
          ? "Full speed right on time"
          : F.early
            ? `Full speed in ${F.tr.toFixed(1)} s, too jerky`
            : `Only ${Math.round((100 * F.al * m.tf) / m.wf)}% of full speed at ${m.tf} s`,
      ),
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
