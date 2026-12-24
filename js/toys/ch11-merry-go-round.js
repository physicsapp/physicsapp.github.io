/* Chapter 11: Merry go round
   What you see, and where it is in this file:
   TOYS.mgr: its name, the names of its parts, and its messages
   merryToy: the toy itself, drawn part by part as plants bloom
   merryQuestions: the minigame's questions and answers
   merrySceneArt, merrySlideScene, merryTopScene: its pictures
   merryAnimation: the minigame's animation
   TOYS.mgr.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.mgr = {
  eyebrow: "The playground",
  thing: "merry go round",
  parts: ["base", "platform", "handrails", "kid"],
  svg: merryToy,
  route: "spin",
  ready: "Your merry go round is ready",
  readyText: "Predict how things roll and spin, then play.",
  go: "Go to the playground",
  count: (n, t) => `${n} of ${t} merry go round parts`,
  wait: "Each plant that blooms adds a part. When all four bloom, you can play.",
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. have = false gives the dashed
   outline of a part that isn't earned yet. Once all four are there, it spins. */
const merryArt = {
  x: 70,
  y: 96 /* the middle of the platform */,
  /* a point on the platform: angle in degrees (0 is right, 90 is the front), r from 0 (middle) to 1 (edge) */
  at: (angle, r = 1) => [
    70 + 58 * r * Math.cos((angle * Math.PI) / 180),
    96 + 16 * r * Math.sin((angle * Math.PI) / 180),
  ],
  edge: (from, to, r = 1, down = 0, n = 12) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const [x, y] = merryArt.at(from + ((to - from) * i) / n, r);
      return [x, y + down, i % n ? 0 : 1];
    }),
  ground: () =>
    sketch(577).line(
      [
        [4, 130.4],
        [48, 129.8],
        [96, 130.8],
        [136, 130.2],
      ],
      1.15,
      "ground",
    ),
  base: (have) => {
    const t = sketch(587),
      foot = [
        [45, 130.6, 1],
        [49, 125],
        [58, 122.6],
        [60, 110, 1],
        [80, 110, 1],
        [82, 122.6],
        [91, 125],
        [95, 130.6, 1],
      ];
    if (!have) return t.missing(foot);
    return (
      t.shape(foot, "metal", 1.2) +
      t.line(
        [
          [59, 123.4],
          [70, 124.6],
          [81, 123.4],
        ],
        0.8,
      ) +
      t.dot(53, 127.6, 0.9) +
      t.dot(87, 127.6, 0.9)
    );
  },
  platform: (have) => {
    const t = sketch(593),
      top = sketch.ring(70, 96, 58, 22, 16),
      side = [...merryArt.edge(0, 180), ...merryArt.edge(180, 0, 1, 11)];
    if (!have) return t.missing(top) + t.missing(merryArt.edge(0, 180, 1, 11), false);
    const paint = ["yellow", "coral", "yellow", "teal", "yellow", "coral", "yellow", "teal"];
    return (
      t.shape(side, "purple", 1.2) +
      t.fill(top, "page", 0) +
      paint.map((c, i) => t.fill([[70, 96, 1], ...merryArt.edge(i * 45 + 12, i * 45 + 57, 1, 0, 5)], c, 0)).join("") +
      t.lines(
        paint.map((_, i) => [[70, 96], merryArt.at(i * 45 + 12)]),
        0.75,
      ) +
      t.line(top, 1.25, "pen", true) +
      /* number 11, for Chapter 11 */
      t.number("11", 70, 117.6, 7, 1.25, "page")
    );
  },
  /* one handrail: up from the platform's edge, then in to the post in the middle */
  rail: (t, angle, have) => {
    const [x, y] = merryArt.at(angle, 0.88),
      [px, py] = [70, 60],
      pts = [
        [x, y],
        [x, y - 14],
        [x + (px - x) * 0.05, y - 24],
        [x + (px - x) * 0.24, y - 31 + (py - y + 31) * 0.1],
        [px, py],
      ];
    return have ? t.rod(pts, "blue", 4.6) : t.missing(pts, false);
  },
  handrails: (have) => {
    const t = sketch(599),
      post = [
        [70, 96],
        [70, 78],
        [70, 58],
      ];
    if (!have) return [212, 328, 138, 62].map((a) => merryArt.rail(t, a, have)).join("") + t.missing(post, false);
    return (
      [212, 270, 328].map((a) => merryArt.rail(t, a, have)).join("") +
      t.rod(post, "blue", 6.4) +
      [138, 62].map((a) => merryArt.rail(t, a, have)).join("") +
      t.shape(sketch.ring(70, 57, 5.4, 10), "red", 1.1, 0.5)
    );
  },
  kid: (have) => {
    const t = sketch(601),
      lean = 11 /* she holds the rail and leans out, away from the middle */,
      at = (p) => sketch.place(p, 111, 102, lean),
      hand = [95.4, 82],
      arm = [at([[-5, -36]])[0], [103.6, 75.4], hand];
    if (!have)
      return (
        t.missing(at(sketch.ring(0, -50, 8.6, 10))) +
        t.missing(
          at([
            [0, -41],
            [0, -16],
            [-6, 0],
          ]),
          false,
        ) +
        t.missing(
          at([
            [0, -16],
            [6, 0],
          ]),
          false,
        ) +
        t.missing(arm, false)
      );
    const leg = (pts) => t.rod(at(pts), "skin-brown", 5),
      shoe = (u, v) =>
        t.shape(
          at([
            [u - 3.4, v - 3, 1],
            [u + 1.6, v - 3],
            [u + 5.4, v - 0.4],
            [u + 5, v + 1.8, 1],
            [u - 3.6, v + 1.8, 1],
          ]),
          "red",
          1,
          0.3,
        );
    return (
      leg([
        [-3, -20],
        [-4, -10],
        [-5, -1],
      ]) +
      leg([
        [3, -20],
        [5, -10],
        [5, -1],
      ]) +
      shoe(-5.4, 0) +
      shoe(5, 0) +
      /* the arm that waves */
      t.rod(
        at([
          [5, -36],
          [12, -42],
          [15.6, -51],
        ]),
        "skin-brown",
        4.8,
      ) +
      /* hair puffs, shirt and shorts */
      t.shape(at(sketch.ring(-8.6, -56, 5.4, 8)), "hair-dark", 1.1, 0.2) +
      t.shape(at(sketch.ring(8.6, -56, 5.4, 8)), "hair-dark", 1.1, 0.2) +
      t.shape(
        at([
          [-7.4, -23, 1],
          [7.4, -23, 1],
          [8, -14, 1],
          [1, -13.6, 1],
          [0, -17, 1],
          [-1, -13.6, 1],
          [-8, -14, 1],
        ]),
        "sky",
        1.1,
        0.4,
      ) +
      t.shape(
        at([
          [-5, -40],
          [0, -41.4],
          [5, -40],
          [8, -36, 1],
          [7.4, -21.6, 1],
          [-7.4, -21.6, 1],
          [-8, -36, 1],
        ]),
        "yellow",
        1.15,
        0.5,
      ) +
      /* the arm that holds on */
      t.rod(arm, "skin-brown", 4.8) +
      t.shape(sketch.ring(...hand, 3, 7), "skin-brown", 1, 0) +
      t.shape(at(sketch.ring(0, -50, 8.8, 12)), "skin-brown", 1.2, 0.2) +
      t.shape(
        at([
          [-9, -50, 1],
          [-8, -56.4],
          [0, -60],
          [8, -56.4],
          [9, -50, 1],
          [5, -54.4],
          [0, -56, 1],
          [-5, -54.4],
        ]),
        "hair-dark",
        1,
        0.2,
      ) +
      at([
        [-3.2, -50],
        [3.4, -50],
      ])
        .map(([u, v]) => t.dot(u, v, 1))
        .join("") +
      t.shape(
        at([
          [-3, -46.8, 1],
          [3.2, -46.8, 1],
          [0, -43.2],
        ]),
        "red",
        0.7,
        0,
      )
    );
  },
  spinning: () => {
    const t = sketch(607);
    return t.lines(
      [
        merryArt.edge(118, 160, 1.12, 13, 5).map(([x, y]) => [x, y]),
        merryArt.edge(128, 156, 1.2, 15, 4).map(([x, y]) => [x, y]),
        merryArt.edge(20, 62, 1.12, 13, 5).map(([x, y]) => [x, y]),
        merryArt.edge(24, 52, 1.2, 15, 4).map(([x, y]) => [x, y]),
      ],
      1.05,
      "ground",
    );
  },
};
function merryToy(have, label) {
  const [base, platform, handrails, kid] = have;
  return toyPicture(
    [
      merryArt.ground(),
      merryArt.base(base),
      merryArt.platform(platform),
      merryArt.handrails(handrails),
      merryArt.kid(kid),
      have.every(Boolean) && merryArt.spinning(),
    ],
    label,
    "0 24 140 112",
    true,
  );
}
/* ---------- Chapter 11: playground merry go round ----------
   g = 10 m/s². Three missions (11.4 precession has no mission):
   Mission 0 (11.1, prediction): a ball starts at rest at the top of a straight 30° slide of height h and rolls without
     slipping. Solid ball (I = 2/5 mr²) or hollow ball (I = 2/3 mr²). Predict the speed at the bottom, v = √(2gh/(1 + c)).
     A dashed ghost ball rolls at the student's speed; a speed trap reads the real ball. Mass and radius are distractors.
   Mission 1 (11.2, 11.3, prediction): the platform (solid disk, I = ½MR²) is at rest; a kid runs at v tangent to the rim
     and jumps on at the edge. Predict ω = mvR/(I + mR²). Top view on the left, ω versus t on the right.
   Mission 2 (11.3, prediction): the platform spins at ω1 with the kid at the edge; the kid walks to the center pole or
     halfway in. Predict ω2 = (I + mR²)ω1/(I + mr²). The angle is integrated from ω(r(t)).
   Tolerance 3% of the right answer. merryNewMission redraws until every wrong choice misses by at least 2.5 tolerances and
   every pair of choices differs by at least 6%. */
const MERRY_MISSIONS = ["Race down the slide", "Run and jump on", "Walk to the middle"],
  MERRY_G = 10;
const MERRY_BALLS = [
  { name: "solid rubber ball", kind: "solid", c: 0.4, frac: "\\tfrac25", one: "\\tfrac75", mass: 0.5, rcm: 8 },
  { name: "hollow playground ball", kind: "hollow", c: 2 / 3, frac: "\\tfrac23", one: "\\tfrac53", mass: 0.3, rcm: 11 },
];
const MERRY_RUN = 1.5,
  MERRY_SPIN = 4,
  MERRY_WALK = [1, 3.5, 5.5];
function merryTolerance(m) {
  return 0.03 * m.ans;
}
function merryQuestions(k) {
  if (k === 0) {
    const b = pickOne(MERRY_BALLS),
      o = MERRY_BALLS.find((q) => q !== b),
      h = pickOne([1.5, 1.8, 2, 2.2, 2.4, 2.5]),
      v = Math.sqrt((2 * MERRY_G * h) / (1 + b.c));
    const ch = [
      { v, ok: true },
      {
        v: Math.sqrt(2 * MERRY_G * h),
        fb: "That's the speed of something sliding with no friction at all. A rolling ball also spins, so part of \\(mgh\\) goes into rotational energy \\(\\tfrac12I\\omega^2\\) and the ball ends up slower.",
      },
      {
        v: Math.sqrt((2 * MERRY_G * h) / (1 + o.c)),
        fb: `That's the answer for a ${o.kind} ball. This one is ${b.kind}, so \\(I = ${b.frac}mr^2\\).`,
      },
      {
        v: Math.sqrt(2 * MERRY_G * h * (1 + b.c)),
        fb: `Spinning takes energy away, so the ball is slower than \\(\\sqrt{2gh}\\), not faster. Divide \\(2gh\\) by \\(1 + ${b.frac}\\) instead of multiplying.`,
      },
    ];
    ch.forEach((c) => {
      c.v = round3(c.v);
      c.t = `${fmtNum(c.v)} m/s`;
    });
    const vs = fmtNum(round3(Math.sqrt((2 * MERRY_G * h) / (1 + o.c))));
    return {
      kind: 0,
      b,
      o,
      h,
      v,
      ans: v,
      choices: dedupe(ch),
      q: `A ${b.name} (mass \\(${b.mass}\\ \\text{kg}\\), radius \\(${b.rcm}\\ \\text{cm}\\)) starts at rest at the top of a straight slide \\(${h}\\ \\text{m}\\) high and rolls down without slipping. For a ${b.kind} ball, \\(I = ${b.frac}mr^2\\). How fast is it going at the bottom? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}mgh&=\\tfrac12mv^2+\\tfrac12I\\omega^2,\\quad\\omega=\\tfrac{v}{r}\\\\mgh&=\\tfrac12\\left(1+${b.frac}\\right)mv^2\\\\v&=\\sqrt{\\tfrac{2gh}{${b.one}}}=\\sqrt{\\tfrac{2(10)(${h})}{${b.one}}}\\\\&=${fmtNum(v, true)}\\ \\text{m/s}\\end{aligned}`,
      after: `The mass and radius cancel out. From this height every ${b.kind} ball reaches \\(${fmtNum(v, true)}\\ \\text{m/s}\\) and every ${o.kind} ball reaches \\(${vs}\\ \\text{m/s}.\\) A hollow ball keeps its mass far from the center, so more of the energy goes into spinning. That's why a hollow ball always loses a race down a ramp to a solid one.`,
    };
  }
  const M = pickOne([80, 100, 120, 150]),
    R = pickOne([1.5, 1.8, 2]),
    mk = pickOne([25, 30, 35, 40, 45]),
    Ip = 0.5 * M * R * R,
    Ik = mk * R * R;
  if (k === 1) {
    const v = pickOne([3, 3.5, 4, 4.5, 5]),
      Lk = mk * v * R,
      w = Lk / (Ip + Ik);
    const ch = [
      { w, ok: true },
      {
        w: v / R,
        fb: "\\(v/R\\) is how fast it would spin if the platform kept up with you. The heavy platform shares your angular momentum, so it spins slower.",
      },
      {
        w: Lk / Ip,
        fb: "After the jump you spin too, so your \\(mR^2\\) belongs in the moment of inertia: \\(mvR = (I + mR^2)\\omega\\).",
      },
      {
        w: Math.sqrt((mk * v * v) / (Ip + Ik)),
        fb: "Kinetic energy isn't conserved when you land and stick, just like a sticky collision in Chapter 9. Angular momentum is: \\(mvR = (I + mR^2)\\omega\\).",
      },
    ];
    ch.forEach((c) => {
      c.w = round3(c.w);
      c.t = `${fmtNum(c.w)} rad/s`;
    });
    const K1 = 0.5 * mk * v * v,
      K2 = 0.5 * (Ip + Ik) * w * w;
    return {
      kind: 1,
      M,
      R,
      mk,
      v,
      Ip,
      Ik,
      Lk,
      w,
      ans: w,
      choices: dedupe(ch),
      q: `A merry go round is a solid disk of mass \\(${M}\\ \\text{kg}\\) and radius \\(${R}\\ \\text{m}\\), sitting still. A \\(${mk}\\ \\text{kg}\\) kid runs at \\(${v}\\ \\text{m/s}\\) along the edge, straight past it, and jumps on at the rim. How fast does it spin right after? Treat the kid as a point mass and ignore friction in the axle.`,
      work: `\\begin{aligned}I&=\\tfrac12MR^2=\\tfrac12(${M})(${R})^2\\\\&=${fmtNum(Ip, true)}\\ \\text{kg·m}^2\\\\L&=mvR=${mk}(${v})(${R})\\\\&=${fmtNum(Lk, true)}\\ \\text{kg·m}^2\\text{/s}\\\\L&=(I+mR^2)\\omega\\\\\\omega&=\\tfrac{${fmtNum(Lk, true)}}{${fmtNum(Ip, true)}+${mk}(${R})^2}\\\\&=${fmtNum(w, true)}\\ \\text{rad/s}\\end{aligned}`,
      after: `About ${Math.round(100 * (1 - K2 / K1))}% of the kinetic energy turned into heat and sound as your feet landed. It dropped from \\(${fmtNum(K1, true)}\\ \\text{J}\\) to \\(${fmtNum(K2, true)}\\ \\text{J}.\\) Angular momentum didn't change, because nothing outside twisted the merry go round.`,
    };
  }
  const w1 = pickOne([0.8, 1, 1.2, 1.5]),
    half = Math.random() < 0.5,
    rf = half ? R / 2 : 0,
    Ia = Ip + Ik,
    Ib = Ip + mk * rf * rf,
    L = Ia * w1,
    w2 = L / Ib;
  const ch = [
    { w: w2, ok: true },
    {
      w: w1,
      fb: "Nobody pushed it, but the kid moved mass closer to the axle. With no outside torque \\(L = I\\omega\\) stays the same, so a smaller \\(I\\) means a bigger \\(\\omega\\).",
    },
    {
      w: (w1 * Ib) / Ia,
      fb: "Moving toward the axle makes \\(I\\) smaller, so \\(\\omega\\) gets bigger, not smaller: \\(\\omega_2 = (I + mR^2)\\omega_1/(I + mr^2)\\).",
    },
    {
      w: w1 * Math.sqrt(Ia / Ib),
      fb: "Kinetic energy isn't conserved here, because the kid's legs do work pulling toward the center. Angular momentum is: \\((I + mR^2)\\omega_1 = (I + mr^2)\\omega_2\\).",
    },
  ];
  ch.forEach((c) => {
    c.w = round3(c.w);
    c.t = `${fmtNum(c.w)} rad/s`;
  });
  const K1 = 0.5 * Ia * w1 * w1,
    K2 = 0.5 * Ib * w2 * w2;
  const where = half
    ? `halfway to the center, \\(${fmtNum(rf, true)}\\ \\text{m}\\) from the axle`
    : "all the way to the center pole";
  return {
    kind: 2,
    M,
    R,
    mk,
    w1,
    half,
    rf,
    Ip,
    Ia,
    Ib,
    L,
    w2,
    ans: w2,
    choices: dedupe(ch),
    q: `A merry go round is a solid disk of mass \\(${M}\\ \\text{kg}\\) and radius \\(${R}\\ \\text{m}\\). It spins at \\(${w1}\\ \\text{rad/s}\\) with a \\(${mk}\\ \\text{kg}\\) kid standing at the edge. Nobody pushes. The kid walks ${where}. How fast does it spin now? Treat the kid as a point mass.`,
    work: `\\begin{aligned}I&=\\tfrac12MR^2=\\tfrac12(${M})(${R})^2\\\\&=${fmtNum(Ip, true)}\\ \\text{kg·m}^2\\\\L&=(I+mR^2)\\omega_1\\\\&=(${fmtNum(Ip, true)}+${mk}(${R})^2)(${w1})\\\\&=${fmtNum(L, true)}\\ \\text{kg·m}^2\\text{/s}\\\\\\omega_2&=\\tfrac{L}{I+mr^2}=\\tfrac{${fmtNum(L, true)}}{${fmtNum(Ib, true)}}\\\\&=${fmtNum(w2, true)}\\ \\text{rad/s}\\end{aligned}`,
    after: `It sped up with no push from anyone. Kinetic energy went up too, from \\(${fmtNum(K1, true)}\\ \\text{J}\\) to \\(${fmtNum(K2, true)}\\ \\text{J}\\) because the kid's legs pulled against the spin. Figure skaters do the same thing when they pull their arms in. Try it on a spinning office chair: start with your arms and legs out, then pull them in.`,
  };
}
function merryPhysics(m, c) {
  if (m.kind === 0) {
    const L = 2 * m.h,
      a = (MERRY_G * 0.5) / (1 + m.b.c),
      ag = (c.v * c.v) / (2 * L),
      tb = m.v / a,
      tg = c.v / ag;
    const pos = (t, acc, v, tbot) => (t <= tbot ? 0.5 * acc * t * t : L + v * (t - tbot));
    const tEnd = Math.max(tb, tg) + 0.5;
    return {
      tEnd,
      L,
      tb,
      tg,
      s: (t) => pos(t, a, m.v, tb),
      sg: (t) => pos(t, ag, c.v, tg),
      v: (t) => (t < tb ? a * t : m.v),
      aim: c.v,
      miss: Math.abs(c.v - m.v),
      hit: Math.abs(c.v - m.v) <= merryTolerance(m),
    };
  }
  if (m.kind === 1) {
    const tEnd = MERRY_RUN + MERRY_SPIN;
    return {
      tEnd,
      w: (t) => (t < MERRY_RUN ? 0 : m.w),
      th: (t) => (t < MERRY_RUN ? 0 : m.w * (t - MERRY_RUN)),
      thg: (t) => (t < MERRY_RUN ? 0 : c.w * (t - MERRY_RUN)),
      aim: c.w,
      miss: Math.abs(c.w - m.w),
      hit: Math.abs(c.w - m.w) <= merryTolerance(m),
    };
  }
  const [t1, t2, tEnd] = MERRY_WALK,
    r = (t) => (t <= t1 ? m.R : t >= t2 ? m.rf : m.R + ((m.rf - m.R) * (t - t1)) / (t2 - t1)),
    w = (t) => m.L / (m.Ip + m.mk * r(t) * r(t));
  const N = 400,
    tab = [0];
  for (let i = 1; i <= N; i++) {
    const a = ((i - 1) * tEnd) / N,
      b = (i * tEnd) / N;
    tab.push(tab[i - 1] + ((w(a) + 4 * w((a + b) / 2) + w(b)) / 6) * (b - a));
  }
  const th = (t) => {
    const x = (Math.max(0, Math.min(t, tEnd)) / tEnd) * N,
      i = Math.min(N - 1, Math.floor(x));
    return tab[i] + (tab[i + 1] - tab[i]) * (x - i);
  };
  return { tEnd, r, w, th, aim: c.w, miss: Math.abs(c.w - m.w2), hit: Math.abs(c.w - m.w2) <= merryTolerance(m) };
}
function merryNewMission(k) {
  for (let tries = 0; tries < 500; tries++) {
    const m = merryQuestions(k);
    if (!m || m.choices.length < 4) continue;
    const tol = merryTolerance(m),
      val = (c) => (m.kind === 0 ? c.v : c.w);
    if (!m.choices.every((c) => (c.ok ? merryPhysics(m, c).hit : merryPhysics(m, c).miss >= 2.5 * tol))) continue;
    const vs = m.choices.map(val).sort((a, b) => a - b);
    if (vs.some((x, i) => i && x / vs[i - 1] < 1.06)) continue;
    return m;
  }
}
/* ---------- the minigame's pictures ----------
   The same merry go round and the same girl as the toy: from the side at the slide, from straight above on the platform. */
const merrySceneArt = {
  /* the platform's painted top, a circle R in radius that turns. The scene flattens it, because it's seen from the side. */
  top: (R) => {
    const t = sketch(1801),
      at = (deg, r = R) => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)],
      paint = ["yellow", "coral", "yellow", "teal", "yellow", "coral", "yellow", "teal"];
    return (
      paint
        .map((c, i) =>
          t.fill([[0, 0, 1], ...Array.from({ length: 6 }, (_, k) => [...at(i * 45 + k * 9), k % 5 ? 0 : 1])], c, 0),
        )
        .join("") +
      t.lines(
        paint.map((_, i) => [[0, 0], at(i * 45)]),
        1.1,
      )
    );
  },
  /* the girl, 44 tall, facing right. (0, 0) is between her feet. Her legs are the parts id + 1 and id + 2, so she can run.
     arms: "reach" lets go of the ball, "ride" holds her arms out */
  kid: (id, arms) => {
    const t = sketch(1823),
      leg = (n) =>
        `<g transform="translate(${n === 1 ? -2.6 : 2.6} -15)">${scenePart(
          id + n,
          t.rod(
            [
              [0, 0],
              [0.1, 7],
              [0, 13.6],
            ],
            "skin-brown",
            3.6,
          ) +
            t.shape(
              [
                [-2.4, 12.6, 1],
                [1, 12.6],
                [4, 14.6],
                [3.6, 16.4, 1],
                [-2.6, 16.4, 1],
              ],
              "red",
              0.85,
              0.2,
            ),
        )}</g>`,
      ride = arms === "ride";
    return (
      leg(1) +
      leg(2) +
      t.rod(
        ride
          ? [
              [-5, -25],
              [-11, -25.6],
              [-14.6, -30],
            ]
          : [
              [-5, -25],
              [-9.4, -20],
              [-8, -15],
            ],
        "skin-brown",
        3.4,
      ) +
      t.shape(sketch.ring(-7, -39.6, 4, 8), "hair-dark", 0.95, 0.2) +
      t.shape(sketch.ring(7, -39.6, 4, 8), "hair-dark", 0.95, 0.2) +
      t.shape(
        [
          [-5.4, -17, 1],
          [5.4, -17, 1],
          [5.8, -10.4, 1],
          [0.8, -10.2, 1],
          [0, -12.6, 1],
          [-0.8, -10.2, 1],
          [-5.8, -10.4, 1],
        ],
        "sky",
        0.95,
        0.3,
      ) +
      t.shape(
        [
          [-4, -28.4],
          [0, -29.4],
          [4, -28.4],
          [6, -25.4, 1],
          [5.4, -15.8, 1],
          [-5.4, -15.8, 1],
          [-6, -25.4, 1],
        ],
        "yellow",
        1,
        0.4,
      ) +
      t.rod(
        ride
          ? [
              [4.8, -25],
              [10.6, -24.4],
              [15, -28],
            ]
          : [
              [4.6, -25],
              [9.6, -22],
              [14, -17.6],
            ],
        "skin-brown",
        3.4,
      ) +
      t.shape(sketch.ring(0, -35, 6.6, 11), "skin-brown", 1.05, 0.2) +
      t.shape(
        [
          [-6.8, -35, 1],
          [-6, -40],
          [0, -42.6],
          [6, -40],
          [6.8, -35, 1],
          [3.6, -38.4],
          [0, -39.6, 1],
          [-3.6, -38.4],
        ],
        "hair-dark",
        0.9,
        0.2,
      ) +
      t.dot(0.2, -35, 0.85) +
      t.dot(4.2, -35, 0.85) +
      t.line(
        [
          [0.4, -32.4],
          [2.4, -31.4],
          [4.2, -32.6],
        ],
        0.9,
      )
    );
  },
  ball: (solid) => {
    const t = sketch(1831),
      r = 8;
    return (
      t.shape(sketch.ring(0, 0, r, 11), solid ? "coral" : "sky", 1.1, 0) +
      (solid
        ? t.fill(
            [
              [-7.4, -2, 1],
              [0, -2.6],
              [7.4, -2, 1],
              [7.4, 2, 1],
              [0, 2.6],
              [-7.4, 2, 1],
            ],
            "yellow",
            0,
          ) +
          t.lines(
            [
              [
                [-7.6, -2.2],
                [0, -2.8],
                [7.6, -2.2],
              ],
              [
                [-7.6, 2.2],
                [0, 2.8],
                [7.6, 2.2],
              ],
            ],
            0.7,
          )
        : t.lines(
            [
              [
                [-6.6, -4],
                [-1.6, 0],
                [-6.6, 4],
              ],
              [
                [6.6, -4],
                [1.6, 0],
                [6.6, 4],
              ],
              [
                [0, -7.8],
                [0, 7.8],
              ],
            ],
            0.8,
          )) +
      t.line(sketch.ring(0, 0, r, 11), 1.05, "pen", true)
    );
  },
};
/* the slide mission, from the side. In meters, same scale both ways; the bottom of the slide is at (0, 0). */
function merrySlideStage(W, H, m) {
  const run = m.h * Math.sqrt(3),
    xTop = -run,
    x0 = xTop - 1,
    x1 = Math.max(...m.choices.map((q) => q.v)) * 0.45 + 0.9,
    s = Math.min((W - 24) / (x1 - x0), (H - 170) / (m.h + 0.4)),
    gy = H - 50,
    left = 12 + (W - 24 - (x1 - x0) * s) / 2;
  return { run, xTop, x0, x1, s, gy, br: 8, X: (x) => left + (x - x0) * s, Y: (y) => gy - y * s };
}
function merrySlideScene(W, H, m) {
  const { xTop, x0, x1, s, gy, X, Y } = merrySlideStage(W, H, m),
    t = sketch(1847),
    A = merrySceneArt,
    px = X(xTop),
    py = Y(m.h),
    lx = X(x0) + 4,
    deck = sketch.corners(
      [
        [lx - 3, py],
        [px + 2, py],
        [px + 2, py + 6],
        [lx - 3, py + 6],
      ],
      1.4,
    ),
    /* the slide's top edge is where the ball rolls */
    a = Math.PI / 6,
    under = (d) => [Math.sin(a) * -d, Math.cos(a) * d],
    chute = [
      [px, py],
      [X(0) + 9, gy + 5.2],
      [X(0) + 9 + under(8)[0], gy + 5.2 + under(8)[1]],
      [px + under(8)[0], py + under(8)[1]],
    ],
    mid = 0.42,
    st = s < 26 ? 2 : 1;
  let rungs = [],
    scale = "";
  for (let y = gy - 11; y > py + 10; y -= 11)
    rungs.push([
      [lx, y],
      [lx + 11, y + 0.3],
    ]);
  for (let g = Math.ceil(x0 / st) * st; g <= x1; g += st)
    scale +=
      sceneLine(`M${X(g).toFixed(1)} ${gy + 1}v5`, "art-pen", 1.2) +
      sceneText(X(g), gy + 18, `${g}`.replace("-", "−"), "art-pen", "middle", 0, "");
  return (
    props.sun(t, W - 34, 92, 9) +
    props.cloud(t, W * 0.36, 78, 1.1) +
    props.cloud(t, W * 0.66, 104, 0.85) +
    props.tree(t, X(x1) - 24, gy, 78) +
    props.bush(t, X(0.5) + 66, gy, 0.85) +
    /* the ladder, the deck and its rail, and a post under the slide */
    t.rod(
      [
        [X(xTop * mid), py + (gy - py) * (1 - mid) + 7],
        [X(xTop * mid) + 0.2, gy - 20],
        [X(xTop * mid), gy + 1],
      ],
      "metal",
      3.4,
    ) +
    t.rod(
      [
        [px - 2, py + 4],
        [px - 1.8, gy - 20],
        [px - 2, gy + 1],
      ],
      "metal",
      3.4,
    ) +
    t.lines(rungs, 1.5, "ground") +
    t.rod(
      [
        [lx, gy + 1],
        [lx + 0.2, gy - 30],
        [lx, py - 20],
      ],
      "metal",
      3.4,
    ) +
    t.rod(
      [
        [lx + 11, gy + 1],
        [lx + 11.2, gy - 30],
        [lx + 11, py + 2],
      ],
      "metal",
      3.4,
    ) +
    sceneLine(`M${px + 9} ${py + 14}V${gy}`, "muted", 1.2, "3 4") +
    `<g transform="translate(${((lx + px) / 2 + 3).toFixed(1)} ${py - 1})">${A.kid("leg", "reach")}</g>` +
    t.shape(sketch.corners(chute, 1.6), "yellow", 1.1, 0.4) +
    t.shape(deck, "wood", 1.05, 0.4) +
    props.band(W, gy, H + 2, "leaf") +
    t.line(
      [
        [-6, gy],
        [W * 0.4, gy + 0.4],
        [W * 0.75, gy - 0.3],
        [W + 6, gy],
      ],
      1.25,
    ) +
    [0.2, 0.52, 0.72].map((f) => props.tuft(t, W * f, gy + 38)).join("") +
    scale +
    sceneText(W - 12, gy + 36, "x (m)", "art-pen", "end", 0, "") +
    props.board(t, px + 9, (py + gy) / 2 + 12, `h = ${m.h} m`) +
    props.trap(t, X(0.5), gy, 40) +
    scenePart(
      "ghost",
      `<circle r="8" fill="none" stroke="var(--accent)" stroke-width="1.7" stroke-dasharray="3 3"/>`,
      true,
    ) +
    scenePart("ball", A.ball(m.b.kind === "solid")) +
    scenePart("words")
  );
}
/* missions 1 and 2: the merry go round below, seen from the side and a little above like the toy, and the graph of ω on top.
   at(angle, r, up): where a spot on the platform is on screen. The angle is in radians, counterclockwise seen from above, with 0 at
   the right and −π/2 at the front; r goes from 0 in the middle to 1 at the edge; up is in pixels. */
const MERRY_FLAT = 0.34,
  MERRY_KID = 1.18,
  MERRY_EDGE = 0.86; /* where she stands when she's at the edge */
function merryTopStage(W, H, F, m) {
  const R = Math.min(104, W * 0.27),
    cx = m.kind === 1 ? Math.max(W * 0.62, W - R - 90) : W / 2,
    cy = H - 30 - R * MERRY_FLAT,
    gx = 40,
    gr = W - 14,
    gt = 80,
    gb = 154,
    max = Math.max(...m.choices.map((q) => q.w), m.kind === 2 ? m.w1 : 0) * 1.15;
  return {
    R,
    cx,
    cy,
    gx,
    gr,
    gt,
    gb,
    at: (a, r, up = 0) => [cx + R * r * Math.cos(a), cy - R * r * MERRY_FLAT * Math.sin(a) - up],
    GX: (u) => gx + (u / F.tEnd) * (gr - gx),
    GY: (w) => gb - (w / max) * (gb - gt),
  };
}
function merryTopScene(W, H, F, m, c) {
  const { R, cx, cy, gx, gr, gt, gb, GX, GY } = merryTopStage(W, H, F, m),
    t = sketch(1861),
    A = merrySceneArt,
    tA = m.kind === 1 ? MERRY_RUN : MERRY_WALK[1],
    ry = R * MERRY_FLAT,
    far = 218 /* where the grass ends */,
    rim = (from, to, down, n = 14) =>
      Array.from({ length: n + 1 }, (_, i) => {
        const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
        return [cx + R * Math.cos(a), cy + ry * Math.sin(a) + down, i % n ? 0 : 1];
      }),
    ghost = "M0 -28a7 7 0 1 1 .1 0M-7 -26h14v13h-2.6v12h-8.8v-12H-7Z";
  return (
    props.tree(t, W * 0.09, far, 42) +
    props.tree(t, W * 0.93, far, 42) +
    props.bush(t, W * 0.24, far, 0.75) +
    props.bush(t, W * 0.79, far, 0.6) +
    props.band(W, far, H + 2, "leaf") +
    t.line(
      [
        [-6, far],
        [W * 0.4, far + 0.4],
        [W * 0.75, far - 0.3],
        [W + 6, far],
      ],
      1.25,
    ) +
    (m.kind === 1
      ? [
          [0.16, 58],
          [0.94, 40],
        ]
      : [
          [0.05, 34],
          [0.11, 78],
          [0.94, 40],
        ]
    )
      .map(([u, v]) => props.tuft(t, W * u, far + v))
      .join("") +
    /* sand around the foot */
    t.shape(sketch.ring(cx, cy + 11, R + 12, 24, ry + 12), "seed", 0.95, 0) +
    t.shape([...rim(0, 180, 0), ...rim(180, 0, 11)], "purple", 1.2, 0) +
    `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(1 ${MERRY_FLAT})">${scenePart("top", A.top(R))}</g>` +
    t.line(sketch.ring(cx, cy, R, 26, ry), 1.25, "pen", true) +
    /* back to front, which changes as it turns: the handrails, the post, the girl, and the dashed girl who spins at your answer */
    `<g>${[0, 1, 2, 3].map((i) => scenePart("rail" + i)).join("")}${scenePart(
      "post",
      t.rod(
        [
          [cx, cy],
          [cx + 0.2, cy - 22],
          [cx, cy - 46],
        ],
        "blue",
        6,
      ) + t.shape(sketch.ring(cx, cy - 47, 5.2, 10), "red", 1.05, 0.4),
    )}${scenePart("ghost", `<g transform="scale(${MERRY_KID})">${sceneLine(ghost, "art-page", 4.4)}${sceneLine(ghost, "accent", 1.6, "3 3")}</g>`, true)}${scenePart("kid", A.kid("leg", "ride"))}</g>` +
    props.board(t, W - 42, H - 14, `R = ${m.R} m`) +
    (m.kind === 1 ? props.board(t, 40, far + 22, `${m.v} m/s →`) : "") +
    /* the graph */
    (m.kind === 2
      ? `<rect x="${GX(MERRY_WALK[0]).toFixed(1)}" y="${gt}" width="${(GX(MERRY_WALK[1]) - GX(MERRY_WALK[0])).toFixed(1)}" height="${gb - gt}" fill="var(--accent)" opacity=".14"/>` +
        sceneText(GX((MERRY_WALK[0] + MERRY_WALK[1]) / 2), gt - 5, "walk in", "accent", "middle") +
        sceneText(gx - 5, GY(m.w1) + 4, `${m.w1}`, "muted", "end")
      : sceneLine(`M${GX(MERRY_RUN).toFixed(1)} ${gt}V${gb}`, "grid-line") +
        sceneText(GX(MERRY_RUN), gt - 5, "jump", "accent", "middle")) +
    t.line(
      [
        [gx, gt - 4],
        [gx + 0.3, (gt + gb) / 2],
        [gx, gb],
      ],
      1.3,
      "ground",
    ) +
    t.line(
      [
        [gx, gb],
        [(gx + gr) / 2, gb + 0.4],
        [gr, gb],
      ],
      1.3,
      "ground",
    ) +
    sceneText(gx - 5, gb + 4, "0", "muted", "end") +
    sceneText(8, gt - 11, "ω (rad/s)", "muted") +
    sceneText(gr, gb + 14, "t", "muted", "end") +
    scenePart("curve") +
    (c
      ? sceneLine(`M${GX(tA).toFixed(1)} ${GY(c.w).toFixed(1)}H${gr}`, "accent", 2, "6 4") +
        sceneText(gr, GY(c.w) - 6, "you", "accent", "end")
      : "") +
    scenePart("words")
  );
}
function merryAnimation(t, F, m) {
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    S = openScene((W, H) => (m.kind === 0 ? merrySlideScene(W, H, m) : merryTopScene(W, H, F, m, c)));
  if (!S) return;
  const { W, H } = S,
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre,
    tt = pre ? 0 : Math.min(t, F.tEnd),
    result = (miss) => (ended ? sceneText(12, 50, F.hit ? "Spot on" : miss, F.hit ? "good" : "bad", "start", 12) : "");
  if (m.kind === 0) {
    const { run, xTop, s, gy, br, X, Y } = merrySlideStage(W, H, m);
    /* a ball that has rolled the distance d */
    const roll = (id, d) => {
      const u = d / F.L,
        slope = d <= F.L,
        x = slope ? X(xTop + u * run) + 0.5 * br : X(d - F.L),
        y = slope ? Y(m.h * (1 - u)) - (Math.sqrt(3) / 2) * br : gy - br;
      S.move(id, x, y - 1, ((d * s) / br) * (180 / Math.PI));
    };
    roll("ball", F.s(tt));
    S.show("ghost", !!c && !pre);
    if (c && !pre) roll("ghost", F.sg(tt));
    const read = !pre && F.s(tt) >= F.L + 0.5;
    S.fill("trap", props.trapWords(X(0.5), gy, 40, read ? `${fmtNum(round3(m.v))} m/s` : "speed trap", read ? 11 : 0));
    S.fill(
      "words",
      sceneText(12, 18, `t = ${tt.toFixed(2)} s\u00a0\u00a0 v = ${F.v(tt).toFixed(2)} m/s`) +
        (c && !pre ? sceneText(12, 34, `dashed ball: ${c.t}`, "accent") : "") +
        result(`The ball went ${fmtNum(round3(m.v))} m/s`),
    );
    return;
  }
  const G = merryTopStage(W, H, F, m),
    { cx, cy, R, GX, GY } = G,
    ang = pre ? 0 : F.th(tt),
    front = -Math.PI / 2 /* she jumps on at the front */,
    a = front + ang;
  S.move("top", 0, 0, (-ang * 180) / Math.PI);
  /* the handrails: up from near the edge, then in to the post */
  const depth = { post: 0 };
  for (let i = 0; i < 4; i++) {
    const b = ang + (i * Math.PI) / 2 + Math.PI / 4,
      p = (r, up) =>
        G.at(b, r, up)
          .map((v) => v.toFixed(1))
          .join(" "),
      d = `M${p(0.84, 0)}L${p(0.84, 24)}Q${p(0.82, 37)} ${p(0.62, 39)}L${p(0, 42)}`;
    S.fill("rail" + i, sceneLine(d, "art-pen", 5) + sceneLine(d, "art-blue", 2.5));
    depth["rail" + i] = 0.5 * Math.sin(b);
  }
  /* her legs swing while she runs or walks */
  const step = (x) => {
      S.move("leg1", 0, 0, 34 * Math.sin(x));
      S.move("leg2", 0, 0, -34 * Math.sin(x));
    },
    stand = (id, angle, r, way) => {
      const [x, y] = G.at(angle, r);
      S.move(id, x, y, 0, MERRY_KID * way, MERRY_KID);
      depth[id] = r * Math.sin(angle);
    };
  let ghost = false;
  if (m.kind === 1 && (pre || tt < MERRY_RUN)) {
    /* she runs along the front, then hops up onto the edge */
    const left = pre ? 1 : (MERRY_RUN - tt) / MERRY_RUN,
      hop = Math.max(0, 1 - left / 0.14),
      [ex, ey] = G.at(front, MERRY_EDGE),
      gy = cy + R * MERRY_FLAT + 21;
    S.move(
      "kid",
      ex + (28 - ex) * left,
      gy + (ey - gy) * hop - 16 * Math.sin(Math.PI * hop) - (pre ? 0 : 1.6 * Math.abs(Math.sin(tt * 14))),
      0,
      MERRY_KID,
    );
    depth.kid = -2;
    step(pre ? 0.5 : tt * 14);
  } else if (m.kind === 1) {
    stand("kid", a, MERRY_EDGE, Math.sin(a) < 0 ? 1 : -1);
    step(0);
    if (c && !F.hit) {
      ghost = true;
      stand("ghost", front + F.thg(tt), MERRY_EDGE, 1);
    }
  } else {
    stand("kid", a, Math.max((F.r(tt) / m.R) * MERRY_EDGE, 0.2), Math.cos(a) > 0 ? -1 : 1);
    step(tt > MERRY_WALK[0] && tt < MERRY_WALK[1] ? tt * 9 : 0);
  }
  S.show("ghost", ghost);
  S.stack(Object.keys(depth).sort((p, q) => depth[q] - depth[p]));
  if (!pre) {
    let d = "";
    const n = Math.max(1, Math.round((tt / F.tEnd) * 200));
    for (let i = 0; i <= n; i++) {
      const u = (tt * i) / n;
      if (m.kind === 1 && u >= MERRY_RUN && d && !d.includes("V"))
        d += `H${GX(MERRY_RUN).toFixed(1)}V${GY(m.w).toFixed(1)}`;
      d += `${d ? "L" : "M"}${GX(u).toFixed(1)} ${GY(F.w(u)).toFixed(1)}`;
    }
    S.fill("curve", sceneLine(d, "ink", 2.4));
  }
  S.fill(
    "words",
    sceneText(12, 18, `t = ${tt.toFixed(1)} s\u00a0\u00a0 ω = ${F.w(tt).toFixed(3)} rad/s`) +
      (m.kind === 2 && !pre ? sceneText(W - 12, 34, `kid at r = ${F.r(tt).toFixed(2)} m`, "muted", "end") : "") +
      (c && !pre ? sceneText(12, 34, `you said: ${c.t}`, "accent") : "") +
      result(`It spun at ${fmtNum(round3(m.kind === 1 ? m.w : m.w2))} rad/s`),
  );
}
TOYS.mgr.game = {
  title: "Ride the merry go round",
  intro: "The playground follows the physics of rolling and spinning exactly. Predict what happens, then watch.",
  names: MERRY_MISSIONS,
  make: merryNewMission,
  ms: (m) => (m.kind === 0 ? 4500 : 5500),
  sim: (m) => merryPhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  svg: true,
  draw: merryAnimation,
  outcome: (F, m) => {
    if (m.kind === 0) {
      const v = fmtNum(round3(m.v));
      return F.hit
        ? `The speed trap read ${v} m/s, just as you said.`
        : `The speed trap read ${v} m/s, not ${fmtNum(F.aim)} m/s.`;
    }
    const w = fmtNum(round3(m.kind === 1 ? m.w : m.w2));
    if (m.kind === 1)
      return F.hit
        ? `It spun at ${w} rad/s, just as you said.`
        : `After the jump it spun at ${w} rad/s, not ${fmtNum(F.aim)} rad/s.`;
    return F.hit
      ? `It sped up to ${w} rad/s, just as you said.`
      : `With the kid ${m.half ? "halfway in" : "at the center"} it spun at ${w} rad/s, not ${fmtNum(F.aim)} rad/s.`;
  },
  right: "Nice prediction!",
  go: "Play",
  pickFirst: "Pick an answer to play",
  again: "Play again with new numbers",
  cvLabel: "Playground",
  notReadyTitle: "The merry go round isn't built yet",
  notReady: "Each plant in your garden that blooms adds a part to the merry go round. Bloom all four to play.",
};
