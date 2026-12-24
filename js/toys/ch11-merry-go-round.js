/* Chapter 11: Merry go round
   What you see, and where it is in this file:
   TOYS.mgr: its name, the names of its parts, and its messages
   merryToy: the toy itself, drawn part by part as plants bloom
   merryQuestions: the minigame's questions and answers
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
/* top view of the platform: solid disk with four handrails, turned counterclockwise on screen by ang */
function merryTop(ctx, col, cx, cy, R, ang) {
  const pal = ["--petal-1", "--petal-2", "--petal-5", "--petal-6"];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = col(pal[i]);
    ctx.globalAlpha = 0.28;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, -ang - (i * Math.PI) / 2 - Math.PI / 2, -ang - (i * Math.PI) / 2, false);
    ctx.closePath();
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, 7);
  ctx.stroke();
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = ang + (i * Math.PI) / 2 + Math.PI / 4;
    ctx.moveTo(cx + R * 0.18 * Math.cos(a), cy - R * 0.18 * Math.sin(a));
    ctx.lineTo(cx + R * 0.84 * Math.cos(a), cy - R * 0.84 * Math.sin(a));
  }
  ctx.stroke();
  ctx.lineCap = "butt";
  ctx.fillStyle = col("--muted");
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.12, 0, 7);
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.stroke();
}
function merryKid(ctx, col, x, y, ghost) {
  ctx.lineWidth = ghost ? 1.6 : 2;
  ctx.strokeStyle = col(ghost ? "--accent" : "--ink");
  ctx.fillStyle = col("--petal-1");
  if (ghost) ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.arc(x, y, 7, 0, 7);
  if (!ghost) ctx.fill();
  ctx.stroke();
  ctx.setLineDash([]);
}
function merryAnimation(t, F, m) {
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
    /* side view in meters, same scale both ways; the bottom of the slide is at x = 0, y = 0 */
    const run = m.h * Math.sqrt(3),
      xTop = -run,
      x0 = xTop - 0.9,
      x1 = Math.max(...m.choices.map((q) => q.v)) * 0.45 + 0.9;
    const s = Math.min((W - 28) / (x1 - x0), (H - 140) / (m.h + 1.2)),
      X = (x) => 14 + (x - x0) * s,
      gy = H - 44,
      Y = (y) => gy - y * s,
      br = 8;
    /* ground with a scale */
    ctx.fillStyle = col("--muted");
    ctx.globalAlpha = 0.18;
    ctx.fillRect(0, gy, W, H - gy);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "center";
    const st = s < 26 ? 2 : 1;
    for (let g = Math.ceil(x0 / st) * st; g <= x1; g += st) {
      ctx.beginPath();
      ctx.moveTo(X(g), gy);
      ctx.lineTo(X(g), gy + 5);
      ctx.stroke();
      ctx.fillText(`${g}`, X(g), gy + 14);
    }
    ctx.textAlign = "right";
    ctx.fillText("x (m)", W - 12, gy + 28);
    /* ladder, platform and chute */
    const lx = X(x0 + 0.15),
      px = X(xTop),
      py = Y(m.h);
    ctx.strokeStyle = col("--muted");
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx, gy);
    ctx.lineTo(lx, py - 18);
    ctx.moveTo(lx + 10, gy);
    ctx.lineTo(lx + 10, py);
    ctx.stroke();
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let y = gy - 10; y > py; y -= 12) {
      ctx.moveTo(lx, y);
      ctx.lineTo(lx + 10, y);
    }
    ctx.stroke();
    ctx.fillStyle = col("--petal-2");
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.2;
    ctx.fillRect(lx, py - 3, px - lx, 6);
    ctx.strokeRect(lx, py - 3, px - lx, 6);
    ctx.strokeStyle = col("--petal-2");
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(X(0), gy);
    ctx.stroke();
    ctx.lineCap = "butt";
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(px, py - 3);
    ctx.lineTo(X(0), gy - 3);
    ctx.stroke();
    ctx.strokeStyle = col("--muted");
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(px - 2, py);
    ctx.lineTo(px - 2, gy);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "left";
    ctx.fillText(`h = ${m.h} m`, px + 4, gy - 11);
    /* speed trap posts */
    const tx = 0.5;
    ctx.strokeStyle = col("--accent");
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(X(tx), gy);
    ctx.lineTo(X(tx), gy - 34);
    ctx.stroke();
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "left";
    ctx.fillText("speed trap", X(tx) + 5, gy - 30);
    /* a ball at distance d along the path, rolling with a stripe */
    const ball = (d, ghost) => {
      let x, y, nx, ny;
      if (d <= F.L) {
        const u = d / F.L;
        x = xTop + u * run;
        y = m.h * (1 - u);
        nx = -0.5;
        ny = Math.sqrt(3) / 2;
      } else {
        x = d - F.L;
        y = 0;
        nx = 0;
        ny = 1;
      }
      const bx = X(x) - nx * br,
        by = Y(y) - ny * br - 1,
        a = (d * s) / br;
      if (bx > W + br) return;
      ctx.lineWidth = ghost ? 1.6 : 1.4;
      ctx.strokeStyle = col(ghost ? "--accent" : "--ink");
      if (ghost) ctx.setLineDash([3, 3]);
      ctx.fillStyle = col(m.b.kind === "solid" ? "--petal-1" : "--petal-5");
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, 7);
      if (!ghost) ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
      if (!ghost) {
        ctx.beginPath();
        ctx.moveTo(bx - br * Math.cos(a), by - br * Math.sin(a));
        ctx.lineTo(bx + br * Math.cos(a), by + br * Math.sin(a));
        ctx.stroke();
      }
    };
    if (c && !pre) ball(F.sg(tt), true);
    ball(pre ? 0 : F.s(tt), false);
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "left";
    ctx.fillText(`t = ${tt.toFixed(2)} s   v = ${F.v(tt).toFixed(2)} m/s`, 12, 14);
    if (c && !pre) {
      ctx.fillStyle = col("--accent");
      ctx.fillText(`dashed ball: ${c.t}`, 12, 30);
    }
    if (!pre && F.s(tt) >= F.L + tx) {
      ctx.fillStyle = col("--ink");
      ctx.textAlign = "right";
      ctx.font = "bold 11px 'IBM Plex Mono', monospace";
      ctx.fillText(`trap: ${fmtNum(round3(m.v))} m/s`, W - 12, 14);
      ctx.font = "11px 'IBM Plex Mono', monospace";
    }
    if (ended) result(F.hit, F.hit ? "Spot on" : `The ball went ${fmtNum(round3(m.v))} m/s`);
    return;
  }
  /* missions 1 and 2: top view on the left, ω versus t on the right */
  const R = Math.min(66, W * 0.18),
    cx = 16 + R + 6,
    cy = Math.min(H - 120, 74 + R + 20),
    gx = cx + R + 40,
    gr = W - 12,
    gt = 92,
    gb = H - 46;
  const ang = pre ? 0 : F.th(tt);
  merryTop(ctx, col, cx, cy, R, ang);
  const P = (r, a) => [cx + r * Math.cos(a), cy - r * Math.sin(a)];
  if (m.kind === 1) {
    if (pre || tt < MERRY_RUN) {
      const y = cy + (pre ? 1 : (MERRY_RUN - tt) / MERRY_RUN) * (H - 22 - cy);
      ctx.strokeStyle = col("--muted");
      ctx.setLineDash([3, 4]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx + R + 9, H - 10);
      ctx.lineTo(cx + R + 9, cy - 30);
      ctx.stroke();
      ctx.setLineDash([]);
      merryKid(ctx, col, cx + R + 9, y, false);
      ctx.fillStyle = col("--muted");
      ctx.textAlign = "left";
      ctx.fillText(`${m.v} m/s ↑`, cx + R + 20, Math.min(H - 16, y + 2));
    } else {
      if (c) merryKid(ctx, col, ...P(R - 9, F.thg(tt)), true);
      merryKid(ctx, col, ...P(R - 9, ang), false);
    }
  } else {
    merryKid(ctx, col, ...P(Math.max((F.r(pre ? 0 : tt) / m.R) * (R - 9), 0.2 * R), ang + Math.PI / 4), false);
  }
  ctx.fillStyle = col("--muted");
  ctx.textAlign = "center";
  ctx.fillText(`R = ${m.R} m`, cx, cy + R + 14);
  /* graph */
  const T = F.tEnd,
    wMax = Math.max(...m.choices.map((q) => q.w), m.kind === 2 ? m.w1 : 0) * 1.15,
    GX = (u) => gx + (u / T) * (gr - gx),
    GY = (w) => gb - (w / wMax) * (gb - gt);
  const tA = m.kind === 1 ? MERRY_RUN : MERRY_WALK[1];
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(gx, gt - 2);
  ctx.lineTo(gx, gb);
  ctx.lineTo(gr, gb);
  ctx.stroke();
  ctx.fillStyle = col("--muted");
  ctx.textAlign = "right";
  ctx.fillText("0", gx - 4, gb);
  ctx.textAlign = "left";
  ctx.fillText("ω (rad/s)", gx - 20, gt - 26);
  ctx.textAlign = "right";
  ctx.fillText("t", gr, gb + 12);
  if (m.kind === 2) {
    ctx.fillStyle = col("--accent");
    ctx.globalAlpha = 0.13;
    ctx.fillRect(GX(MERRY_WALK[0]), gt, GX(MERRY_WALK[1]) - GX(MERRY_WALK[0]), gb - gt);
    ctx.globalAlpha = 1;
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "center";
    ctx.fillText("walk in", GX((MERRY_WALK[0] + MERRY_WALK[1]) / 2), gt - 8);
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText(`${m.w1}`, gx - 4, GY(m.w1));
  } else {
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "center";
    ctx.fillText("jump", GX(MERRY_RUN), gt - 8);
    ctx.strokeStyle = col("--grid-line");
    ctx.beginPath();
    ctx.moveTo(GX(MERRY_RUN), gt);
    ctx.lineTo(GX(MERRY_RUN), gb);
    ctx.stroke();
  }
  if (c) {
    ctx.strokeStyle = col("--accent");
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(GX(tA), GY(c.w));
    ctx.lineTo(gr, GY(c.w));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "right";
    ctx.fillText("you", gr, GY(c.w) - 9);
  }
  if (!pre) {
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let u = 0; u <= tt + 1e-9; u += T / 300) {
      const uu = Math.min(u, tt);
      let w = F.w(uu);
      if (u === 0) ctx.moveTo(GX(uu), GY(w));
      else {
        if (m.kind === 1 && uu >= MERRY_RUN && uu - T / 300 < MERRY_RUN) ctx.lineTo(GX(MERRY_RUN), GY(0));
        ctx.lineTo(GX(uu), GY(w));
      }
    }
    ctx.stroke();
  }
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "left";
  ctx.fillText(`t = ${tt.toFixed(1)} s   ω = ${F.w(tt).toFixed(3)} rad/s`, 12, 14);
  if (m.kind === 2 && !pre) {
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText(`kid at r = ${F.r(tt).toFixed(2)} m`, W - 12, 30);
  }
  if (c && !pre) {
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "left";
    ctx.fillText(`you said: ${c.t}`, 12, 30);
  }
  if (ended) {
    const wt = m.kind === 1 ? m.w : m.w2;
    result(F.hit, F.hit ? "Spot on" : `It spun at ${fmtNum(round3(wt))} rad/s`);
  }
}
TOYS.mgr.game = {
  title: "Ride the merry go round",
  intro: "The playground follows the physics of rolling and spinning exactly. Predict what happens, then watch.",
  names: MERRY_MISSIONS,
  make: merryNewMission,
  ms: (m) => (m.kind === 0 ? 4500 : 5500),
  sim: (m) => merryPhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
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
