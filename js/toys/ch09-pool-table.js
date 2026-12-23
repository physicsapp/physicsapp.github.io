/* Chapter 9: Pool table
   What you see, and where it is in this file:
   TOYS.billiards: its name, the names of its parts, and its messages
   poolToy: the toy itself, drawn part by part as plants bloom
   poolQuestions: the minigame's questions and answers
   poolAnimation: the minigame's animation
   TOYS.billiards.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.billiards = {
  eyebrow: "The pool hall",
  thing: "pool table",
  parts: ["slate bed", "rails", "pockets", "cue ball", "8 ball", "chalk", "cue stick"],
  svg: poolToy,
  route: "pool",
  ready: "Your pool table is ready",
  readyText: "Use momentum to plan each shot, then take it.",
  go: "Go to the pool hall",
  count: (n, t) => `${n} of ${t} pool table parts`,
  wait: "Each plant that blooms adds a part. When all seven bloom, you can shoot pool.",
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. have = false gives the dashed
   outline of a part that isn't earned yet. Once all seven are there, the cue stick takes its shot. */
const poolArt = {
  ground: () =>
    sketch(433).line(
      [
        [-9, 147.4],
        [36, 146.8],
        [84, 147.8],
        [125, 147.2],
      ],
      1.15,
      "ground",
    ),
  bed: (have) => {
    const t = sketch(439),
      cloth = sketch.corners(
        [
          [33, 50],
          [87, 50],
          [105, 95],
          [15, 95],
        ],
        2,
      ),
      leg = (x) => [
        [x - 6, 116, 1],
        [x + 6, 116, 1],
        [x + 5, 124],
        [x + 3.4, 130],
        [x + 4.4, 136],
        [x + 5.4, 146.4, 1],
        [x - 5.4, 146.4, 1],
        [x - 4.4, 136],
        [x - 3.4, 130],
        [x - 5, 124],
      ],
      apron = sketch.corners(
        [
          [6, 104],
          [114, 104],
          [111, 120],
          [9, 120],
        ],
        2,
      );
    if (!have) return t.missing(cloth) + t.missing(leg(20)) + t.missing(leg(100)) + t.missing(apron);
    return (
      t.shape(leg(20), "clay", 1.15) +
      t.shape(leg(100), "clay", 1.15) +
      t.lines(
        [
          [
            [16, 130.4],
            [24, 130.4],
          ],
          [
            [96, 130.4],
            [104, 130.4],
          ],
        ],
        0.8,
      ) +
      t.shape(apron, "clay", 1.2) +
      t.lines(
        [
          [
            [14, 115.6],
            [34, 116],
          ],
          [
            [86, 116],
            [106, 115.6],
          ],
        ],
        0.7,
      ) +
      /* number 9, for Chapter 9 */
      t.shape(sketch.ring(60, 112, 7.4, 10, 6.8), "yellow", 1, 0.4) +
      t.line(
        [
          [62.7, 109.6],
          [60.4, 112],
          [57.6, 110.4],
          [58.6, 107.7],
          [61.6, 107.5],
          [62.8, 109.8],
          [62.3, 112.8],
          [60.6, 116.3],
        ],
        1.25,
      ) +
      t.shape(cloth, "leaf", 1.1)
    );
  },
  rails: (have) => {
    const t = sketch(443),
      outer = [
        [24, 41],
        [96, 41],
        [118, 105],
        [2, 105],
      ],
      inner = [
        [33, 50],
        [87, 50],
        [105, 95],
        [15, 95],
      ];
    if (!have) return t.missing(sketch.corners(outer, 4)) + t.missing(sketch.corners(inner, 2));
    /* four boards, then one line around the outside and one around the inside */
    const boards = outer.map((p, i) =>
      [p, outer[(i + 1) % 4], inner[(i + 1) % 4], inner[i]].map(([x, y]) => [x, y, 1]),
    );
    return (
      boards.map((p) => t.fill(sketch.corners(p, 0.6), "page", 0)).join("") +
      boards.map((p) => t.fill(sketch.corners(p, 0.6), "orange", 0.3)).join("") +
      t.lines(
        outer.map((p, i) => [p, inner[i]]),
        0.7,
      ) +
      t.line(sketch.corners(outer, 3), 1.2, "pen", true) +
      t.line(sketch.corners(inner, 1.4), 1.05, "pen", true) +
      /* the little diamonds players aim with */
      [
        [45, 45.4],
        [75, 45.4],
        [35, 100.2],
        [83, 100.2],
        [18.6, 73],
        [101.4, 73],
      ]
        .map(([x, y]) => t.dot(x, y, 1, "page"))
        .join("")
    );
  },
  pockets: (have) => {
    const t = sketch(449);
    return [
      [30, 47, 0.8],
      [60, 46, 0.8],
      [90, 47, 0.8],
      [10.6, 98.4, 1.1],
      [60, 99.4, 1.1],
      [109.4, 98.4, 1.1],
    ]
      .map(([x, y, s]) =>
        have
          ? t.shape(sketch.ring(x, y, 7 * s, 9, 5.2 * s), "metal", 1, 0.3) +
            t.fill(sketch.ring(x, y + 0.3, 4.6 * s, 8, 3.2 * s), "pen", 0)
          : t.missing(sketch.ring(x, y, 7 * s, 9, 5.2 * s)),
      )
      .join("");
  },
  eight: (have) => {
    const t = sketch(457),
      ball = sketch.ring(80, 65, 7.4, 11);
    if (!have) return t.missing(ball);
    return (
      t.shape(ball, "pen", 1.1, 0) +
      t.fill(sketch.ring(80.4, 64.6, 4.4, 9), "page", 0) +
      t.line(
        [
          [80.4, 64.5],
          [79, 63.2],
          [80.4, 61.9],
          [81.8, 63.2],
          [80.4, 64.5],
          [78.8, 66],
          [80.4, 67.5],
          [82, 66],
        ],
        0.9,
        "pen",
        true,
      )
    );
  },
  cue: (have) => {
    const t = sketch(461),
      ball = sketch.ring(46, 77, 8.6, 11);
    if (!have) return t.missing(ball);
    return (
      t.shape(ball, "white", 1.2, 0.5) +
      t.line(
        [
          [41, 75],
          [42.6, 72],
          [45, 70.8],
        ],
        1.1,
        "page",
      ) +
      t.line(
        [
          [52, 79],
          [50, 82],
          [47, 83.2],
        ],
        0.6,
      )
    );
  },
  chalk: (have) => {
    const t = sketch(463),
      top = [
        [88, 93.4, 1],
        [92, 90, 1],
        [101, 90, 1],
        [98, 93.4, 1],
      ],
      front = sketch.corners(
        [
          [88, 93.4],
          [98, 93.4],
          [98, 102.4],
          [88, 102.4],
        ],
        1,
      ),
      side = sketch.corners(
        [
          [98, 93.4],
          [101, 90],
          [101, 98.8],
          [98, 102.4],
        ],
        0.8,
      );
    if (!have)
      return t.missing(
        sketch.corners(
          [
            [88, 93.4],
            [92, 90],
            [101, 90],
            [101, 98.8],
            [98, 102.4],
            [88, 102.4],
          ],
          1,
        ),
      );
    return (
      t.shape(side, "blue", 1, 0) +
      t.shape(front, "blue", 1.05, 0) +
      t.shape(top, "white", 0.95, 0) +
      t.fill(sketch.ring(94.6, 91.8, 2.6, 7, 0.9), "sky-back", 0)
    );
  },
  stick: (have) => {
    const t = sketch(467),
      /* s: 0 at the tip, 1 at the thick end */
      on = (s) => [36 - 47.6 * s, 80 + 13.4 * s],
      part = (a, b, w, v) => {
        const p = sketch.beam(on(a), on(b), w),
          q = sketch.beam(on(a), on(b), v);
        return [p[0], q[1], q[2], p[3]];
      };
    if (!have) return t.missing([on(0), on(1)], false);
    return (
      t.shape(part(0, 1, 3, 6), "wood", 1.1) +
      t.shape(part(0.62, 1, 4.9, 6.2), "purple", 1.05, 0.4) +
      t.lines(
        [
          [0.7, 0.72],
          [0.78, 0.8],
        ].map(([a]) => {
          const b = sketch.beam(on(a), on(a + 0.01), 5);
          return [b[0], b[3]];
        }),
        0.9,
        "page",
      ) +
      t.shape(part(0, 0.07, 3, 3.2), "blue", 0.9, 0)
    );
  },
  shot: () => {
    const t = sketch(479);
    return (
      t.lines(
        [
          [
            [35, 73],
            [31, 70.6],
          ],
          [
            [38.6, 67.8],
            [36.2, 64],
          ],
          [
            [39.6, 87],
            [37.6, 90.4],
          ],
        ],
        1.05,
      ) +
      t.lines(
        [
          [
            [57.4, 70.6],
            [63, 69],
          ],
          [
            [58.4, 75.6],
            [65.4, 73.6],
          ],
        ],
        1.05,
      )
    );
  },
};
function poolToy(have, label) {
  const [bed, rails, pockets, cue, eight, chalk, stick] = have;
  return toyPicture(
    [
      poolArt.ground(),
      poolArt.bed(bed),
      poolArt.rails(rails),
      poolArt.pockets(pockets),
      poolArt.eight(eight),
      poolArt.chalk(chalk),
      poolArt.cue(cue),
      poolArt.stick(stick),
      have.every(Boolean) && poolArt.shot(),
    ],
    label,
    "-14 36 142 114",
    true,
  );
}
/* ---------- Chapter 9: billiards ----------
   Top view of a 9 foot table in meters (2.54 by 1.27 playing surface), x to the right, y up.
   poolRun steps every ball with rolling friction (constant deceleration a), cushion bounces (normal speed times POOL.e),
   pockets, and elastic ball to ball collisions found at the exact moment of contact (so cut angles are exact).
   Every shot starts with a 0.5 s cue stroke (POOL.ts) before the cue ball moves.
   Mission 0: lag shot, pick the tip contact time so the cue ball stops against the far cushion, dt = mv/F (command).
   Mission 1: a heavier bar cue ball hits the 8 ball head on, predict v2 = 2m1 v/(m1 + m2) (prediction, a ghost ball shows the guess).
   Mission 2: cut shot with equal masses, predict the cue ball's angle, 90° − θ (prediction, a dashed line shows the guess).
   poolNewMission redraws until every wrong choice misses by 2.5 tolerances. */
const POOL = { Lx: 2.54, Ly: 1.27, r: 0.0286, pr: 0.062, e: 0.75, a: 0.15, ts: 0.5, m: 0.17 },
  POOL_MISSIONS = ["Lag shot", "Heavy cue ball", "Cut shot"];
const POOL_POCKETS = [
  [0, 0],
  [POOL.Lx / 2, 0],
  [POOL.Lx, 0],
  [0, POOL.Ly],
  [POOL.Lx / 2, POOL.Ly],
  [POOL.Lx, POOL.Ly],
];
const poolD = (x) => (x * 180) / Math.PI,
  poolR = (x) => (x * Math.PI) / 180;
/* steps the balls; o: {balls:[{x,y,vx,vy,m,id}], start: time each ball's motion begins, ghost:(after first hit) speed, tMax} */
function poolRun(o) {
  const dt = 0.001,
    a = POOL.a,
    r = POOL.r,
    { Lx, Ly } = POOL,
    frames = [],
    B = o.balls.map((b) => Object.assign({ on: true, sunk: null, cush: 0, trail: [] }, b));
  let t = 0,
    imp = null,
    ghost = null,
    sunkAt = {};
  const snap = () =>
    frames.push({
      t,
      b: B.map((b) => ({ x: b.x, y: b.y, on: b.on, v: Math.hypot(b.vx, b.vy) })),
      g: ghost ? { x: ghost.x, y: ghost.y, on: ghost.on } : null,
    });
  const move = (p) => {
    const s = Math.hypot(p.vx, p.vy);
    if (s <= a * dt) {
      p.vx = p.vy = 0;
      return;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    const k = (s - a * dt) / s;
    p.vx *= k;
    p.vy *= k;
    for (const [px, py] of POOL_POCKETS)
      if (Math.hypot(p.x - px, p.y - py) < POOL.pr) {
        p.on = false;
        p.vx = p.vy = 0;
        p.sunk = [px, py];
        return;
      }
    if (p.x < r) {
      p.x = 2 * r - p.x;
      p.vx = -POOL.e * p.vx;
      p.cush++;
    }
    if (p.x > Lx - r) {
      p.x = 2 * (Lx - r) - p.x;
      p.vx = -POOL.e * p.vx;
      p.cush++;
    }
    if (p.y < r) {
      p.y = 2 * r - p.y;
      p.vy = -POOL.e * p.vy;
      p.cush++;
    }
    if (p.y > Ly - r) {
      p.y = 2 * (Ly - r) - p.y;
      p.vy = -POOL.e * p.vy;
      p.cush++;
    }
  };
  snap();
  for (let i = 1; t < o.tMax; i++) {
    t = i * dt;
    const live = B.filter((b) => b.on && t > (b.start || 0));
    const old = live.map((b) => ({ x: b.x, y: b.y }));
    live.forEach(move);
    if (ghost && ghost.on) move(ghost);
    /* exact contact: back up to where the centers are 2r apart, swap momentum along the line of centers, finish the step */
    for (let p = 0; p < live.length; p++)
      for (let q = p + 1; q < live.length; q++) {
        const A = live[p],
          C = live[q];
        if (!A.on || !C.on) continue;
        const dx = C.x - A.x,
          dy = C.y - A.y;
        if (dx * dx + dy * dy >= 4 * r * r) continue;
        const ox = old[q].x - old[p].x,
          oy = old[q].y - old[p].y,
          ux = dx - ox,
          uy = dy - oy;
        const qa = ux * ux + uy * uy,
          qb = 2 * (ox * ux + oy * uy),
          qc = ox * ox + oy * oy - 4 * r * r;
        let f = qa > 0 ? (-qb - Math.sqrt(Math.max(0, qb * qb - 4 * qa * qc))) / (2 * qa) : 0;
        f = Math.max(0, Math.min(1, f));
        A.x = old[p].x + (A.x - old[p].x) * f;
        A.y = old[p].y + (A.y - old[p].y) * f;
        C.x = old[q].x + (C.x - old[q].x) * f;
        C.y = old[q].y + (C.y - old[q].y) * f;
        const d = Math.hypot(C.x - A.x, C.y - A.y),
          nx = (C.x - A.x) / d,
          ny = (C.y - A.y) / d,
          vn = (A.vx - C.vx) * nx + (A.vy - C.vy) * ny;
        if (vn > 0) {
          const J = (2 * vn) / (1 / A.m + 1 / C.m);
          A.vx -= (J / A.m) * nx;
          A.vy -= (J / A.m) * ny;
          C.vx += (J / C.m) * nx;
          C.vy += (J / C.m) * ny;
          if (!imp) {
            imp = { t, x: C.x, y: C.y, cx: A.x, cy: A.y, v1: { x: A.vx, y: A.vy }, v2: { x: C.vx, y: C.vy } };
            if (o.ghost != null) {
              const s = Math.hypot(C.vx, C.vy);
              ghost = { x: C.x, y: C.y, vx: (C.vx / s) * o.ghost, vy: (C.vy / s) * o.ghost, on: true, cush: 0 };
            }
          }
        }
        const rest = (1 - f) * dt;
        A.x += A.vx * rest;
        A.y += A.vy * rest;
        C.x += C.vx * rest;
        C.y += C.vy * rest;
      }
    for (const b of B) if (!b.on && b.sunk && !(b.id in sunkAt)) sunkAt[b.id] = t;
    if (i % 20 === 0) snap();
    const moving =
      B.some((b) => b.on && (t <= (b.start || 0) || b.vx || b.vy)) || (ghost && ghost.on && (ghost.vx || ghost.vy));
    if (!moving) break;
  }
  snap();
  return { frames, tEnd: t, balls: B, imp, ghost, sunkAt };
}
function poolFrame(F, t) {
  const fr = F.frames;
  if (t >= F.tEnd) return fr[fr.length - 1];
  let lo = 0,
    hi = fr.length - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (fr[m].t <= t) lo = m;
    else hi = m;
  }
  const a = fr[lo],
    b = fr[hi],
    u = b.t > a.t ? (t - a.t) / (b.t - a.t) : 0,
    mix = (p, q) => ({
      x: p.x + (q.x - p.x) * u,
      y: p.y + (q.y - p.y) * u,
      on: q.on,
      v: p.v != null ? p.v + (q.v - p.v) * u : null,
    });
  return { t, b: a.b.map((p, i) => mix(p, b.b[i])), g: a.g && b.g ? mix(a.g, b.g) : b.g || a.g };
}
const poolTolerance = (m) => (m.kind === 0 ? 0.04 : m.kind === 1 ? 0.03 * m.v2 : 2);
function poolQuestions(k) {
  const { Lx, Ly, r } = POOL;
  if (k === 0) {
    const F = pickOne([100, 150, 200, 250, 300]),
      v = pickOne([1.2, 1.4, 1.5, 1.6, 1.8]),
      m = POOL.m,
      dt = (m * v) / F,
      x0 = 0.64,
      d = Lx - r - x0;
    const ms = (x) => `${fmtNum(x * 1000)} ms`;
    const ch = [
      { dt, ok: true },
      {
        dt: (2 * m * v) / F,
        fb: "The ball starts at rest and doesn't bounce off the cue, so \\(\\Delta p = mv\\), not \\(2mv\\).",
      },
      {
        dt: (m * v) / (2 * F),
        fb: "With an average force the impulse is just \\(F\\Delta t\\), a rectangle on a force graph. There's no \\(\\tfrac12\\).",
      },
      { dt: v / F, fb: "The impulse equals the change in momentum, \\(mv\\). Don't leave out the cue ball's mass." },
    ];
    ch.forEach((c) => {
      c.t = ms(c.dt);
      c.plain = c.t;
    });
    return {
      kind: 0,
      F,
      v,
      m,
      dt,
      x0,
      d,
      a: (v * v) / (2 * d),
      choices: dedupe(ch),
      q: `Lag shot: the \\(${m}\\ \\text{kg}\\) cue ball sits behind the head string. To roll up and stop right against the far cushion, it must leave the cue at \\(${v}\\ \\text{m/s}\\). The cue tip pushes on it with an average force of \\(${F}\\ \\text{N}\\). How long must the tip stay in contact with the ball?`,
      work: `\\begin{aligned}F\\Delta t&=\\Delta p=mv\\\\\\Delta t&=\\frac{mv}{F}=\\frac{(${m})(${v})}{${F}}\\\\&=${fmtNum(dt * 1000)}\\times10^{-3}\\ \\text{s}\\end{aligned}`,
      after:
        "A real cue tip touches the ball for only about a millisecond. That short time is why the average force is so large.",
    };
  }
  if (k === 1) {
    const m1 = pickOne([0.2, 0.21, 0.22]),
      m2 = pickOne([0.16, 0.17]),
      v = pickOne([1.5, 2, 2.5, 3]);
    const v2 = (2 * m1 * v) / (m1 + m2),
      v1f = ((m1 - m2) * v) / (m1 + m2);
    if ((v1f * v1f) / (2 * POOL.a) > 0.42)
      return null; /* keep the follow from rolling into the pocket after the 8 ball */
    const ch = [
      { v: v2, ok: true },
      { v: v, fb: "The balls trade speeds only when their masses are equal. Here the cue ball is heavier." },
      {
        v: (m1 * v) / (m1 + m2),
        fb: "That's the speed if the balls stuck together. Pool balls bounce apart elastically.",
      },
      {
        v: (m1 * v) / m2,
        fb: "That assumes the cue ball stops dead, which only happens for equal masses. It keeps a little speed here.",
      },
    ];
    ch.forEach((c) => {
      c.t = `${fmtNum(c.v)} m/s`;
      c.plain = c.t;
    });
    const ang = poolR(pickOne([22, 26, 30, 34])),
      D = 0.72,
      ux = Math.cos(ang),
      uy = Math.sin(ang);
    const O = { x: Lx - D * ux, y: Ly - D * uy },
      C0 = { x: O.x - 0.62 * ux, y: O.y - 0.62 * uy };
    return {
      kind: 1,
      m1,
      m2,
      v,
      v2,
      v1f,
      ux,
      uy,
      O,
      C0,
      choices: dedupe(ch),
      q: `Some bar tables use a heavier cue ball. A \\(${m1}\\ \\text{kg}\\) cue ball hits a \\(${m2}\\ \\text{kg}\\) 8 ball at rest head on, moving at \\(${v}\\ \\text{m/s}\\). Treat the collision as elastic. How fast does the 8 ball leave?`,
      work: `\\begin{aligned}v_{2f}&=\\frac{2m_1}{m_1+m_2}\\,v_{1i}\\\\&=\\frac{2(${m1})}{${m1}+${m2}}(${v})\\\\&=${fmtNum(v2)}\\ \\text{m/s}\\end{aligned}`,
      after: `The heavier cue ball keeps a little speed, \\(${fmtNum(v1f)}\\ \\text{m/s}\\), and follows the 8 ball forward. With equal masses it would stop dead.`,
    };
  }
  const th = pickOne([20, 25, 30, 35, 55, 60, 65, 70]),
    v = pickOne([2, 2.5, 3]),
    D = 0.75;
  const ux = Math.cos(poolR(th)),
    uy = Math.sin(poolR(th));
  const O = { x: Lx - D * ux, y: Ly - D * uy },
    Ci = { x: O.x - 2 * r * ux, y: O.y - 2 * r * uy },
    C0 = { x: Ci.x - 0.7, y: Ci.y };
  const ch = [
    { a: 90 - th, ok: true },
    { a: th, fb: "The two angles are equal only when both are 45°. In general they add up to 90°." },
    { a: 45, fb: "The angles add up to 90°, but they split evenly only when the 8 ball leaves at 45°." },
    { a: 90, fb: "The cue ball goes off at 90° to the 8 ball's path, not to its own original path." },
  ];
  ch.forEach((c) => {
    c.t = `\\(${c.a}^\\circ\\)`;
    c.plain = `${c.a}°`;
  });
  return {
    kind: 2,
    th,
    v,
    O,
    Ci,
    C0,
    ux,
    uy,
    choices: dedupe(ch),
    q: `You cut the 8 ball into the corner pocket. To go in, the 8 ball must leave at \\(${th}^\\circ\\) from the cue ball's path. Treat the hit as an elastic collision of equal masses, with the 8 ball at rest. At what angle from its original path, on the other side, does the cue ball go off?`,
    work: `\\begin{aligned}\\theta_1+\\theta_2&=90^\\circ\\\\\\theta_\\text{cue}&=90^\\circ-${th}^\\circ=${90 - th}^\\circ\\end{aligned}`,
    after: `The 8 ball leaves at \\(v\\cos${th}^\\circ = ${fmtNum(v * ux)}\\ \\text{m/s}\\) and the cue ball at \\(v\\sin${th}^\\circ = ${fmtNum(v * uy)}\\ \\text{m/s}\\). Their momenta add up to the cue ball's original momentum, like the sides of a right triangle.`,
  };
}
function poolPhysics(m, c) {
  const { r, ts } = POOL;
  if (m.kind === 0) {
    const vs = c ? (m.F * c.dt) / m.m : 0; /* speed the ball leaves with, from F dt = m v */
    const save = POOL.a;
    POOL.a = m.a;
    const R = poolRun({ balls: [{ id: "cue", x: m.x0, y: POOL.Ly / 2, vx: vs, vy: 0, m: m.m, start: ts }], tMax: 40 });
    POOL.a = save;
    const cb = R.balls[0],
      gap = POOL.Lx - r - cb.x;
    return Object.assign(R, {
      vs,
      stopX: cb.x,
      gap,
      bounced: cb.cush > 0,
      miss: Math.abs(gap),
      hit: Math.abs(gap) <= poolTolerance(m),
    });
  }
  if (m.kind === 1) {
    const dA = 0.62 - 2 * r,
      v0 = Math.sqrt(m.v * m.v + 2 * POOL.a * dA);
    const R = poolRun({
      balls: [
        { id: "cue", x: m.C0.x, y: m.C0.y, vx: v0 * m.ux, vy: v0 * m.uy, m: m.m1, start: ts },
        { id: "eight", x: m.O.x, y: m.O.y, vx: 0, vy: 0, m: m.m2 },
      ],
      ghost: c ? c.v : m.v2,
      tMax: 40,
    });
    const g = c ? c.v : m.v2;
    return Object.assign(R, {
      guess: g,
      miss: Math.abs(g - m.v2),
      hit: Math.abs(g - m.v2) <= poolTolerance(m),
      scratch: !R.balls[0].on,
    });
  }
  const dA = 0.7,
    v0 = Math.sqrt(m.v * m.v + 2 * POOL.a * dA);
  const R = poolRun({
    balls: [
      { id: "cue", x: m.C0.x, y: m.C0.y, vx: v0, vy: 0, m: POOL.m, start: ts },
      { id: "eight", x: m.O.x, y: m.O.y, vx: 0, vy: 0, m: POOL.m },
    ],
    tMax: 40,
  });
  const h = R.imp,
    cueAng = h ? -poolD(Math.atan2(h.v1.y, h.v1.x)) : NaN,
    eightAng = h ? poolD(Math.atan2(h.v2.y, h.v2.x)) : NaN,
    g = c ? c.a : 90 - m.th;
  return Object.assign(R, {
    cueAng,
    eightAng,
    guess: g,
    miss: Math.abs(g - cueAng),
    hit: Math.abs(g - cueAng) <= poolTolerance(m),
    scratch: !R.balls[0].on,
    sunk8: !R.balls[1].on,
  });
}
function poolNewMission(k) {
  for (let tries = 0; tries < 500; tries++) {
    const m = poolQuestions(k);
    if (!m || m.choices.length < 4) continue;
    const tol = poolTolerance(m);
    if (m.kind === 2 && poolPhysics(m, null).scratch) continue; /* keep the true cue ball path out of the pockets */
    if (
      !m.choices.every(
        (c) =>
          c.ok ||
          (m.kind === 0 ? poolPhysics(m, c).miss : m.kind === 1 ? Math.abs(c.v - m.v2) : Math.abs(c.a - (90 - m.th))) >=
            2.5 * tol,
      )
    )
      continue;
    return m;
  }
}
function poolAnimation(t, F, m) {
  const canvas = startCanvas();
  if (!canvas) return;
  const { ctx, W, H, col } = canvas;
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre;
  const { Lx, Ly, r } = POOL,
    rail = 0.09,
    top = 70,
    bot = H - 16;
  const sc = Math.min((W - 24) / (Lx + 2 * rail), (bot - top) / (Ly + 2 * rail)),
    tw = (Lx + 2 * rail) * sc,
    th = (Ly + 2 * rail) * sc;
  const ox = (W - tw) / 2 + rail * sc,
    oy = top + (bot - top - th) / 2 + rail * sc + Ly * sc;
  const X = (x) => ox + x * sc,
    Y = (y) => oy - y * sc,
    rb = Math.max(4.5, r * sc);
  /* table: rails, felt, head string, pockets */
  ctx.fillStyle = "#8a5a3c";
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(X(-rail), Y(Ly + rail), tw, th, 8) : ctx.rect(X(-rail), Y(Ly + rail), tw, th);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = col("--turf") || "#4a7d4a";
  ctx.fillRect(X(0), Y(Ly), Lx * sc, Ly * sc);
  ctx.fillStyle = "rgba(255,255,255,.5)";
  for (const [x, y] of [
    [Lx / 4, 0],
    [Lx / 4, Ly],
    [Lx / 2, 0],
    [Lx / 2, Ly],
    [(3 * Lx) / 4, 0],
    [(3 * Lx) / 4, Ly],
  ]) {
    ctx.beginPath();
    ctx.arc(X(x), Y(y) + (y ? (-rail * sc) / 2 : (rail * sc) / 2), 1.6, 0, 7);
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(255,255,255,.28)";
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 4]);
  ctx.beginPath();
  ctx.moveTo(X(Lx / 4), Y(0));
  ctx.lineTo(X(Lx / 4), Y(Ly));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#141414";
  for (const [x, y] of POOL_POCKETS) {
    ctx.beginPath();
    ctx.arc(X(x), Y(y), Math.max(7, POOL.pr * sc), 0, 7);
    ctx.fill();
  }
  ctx.font = "11px 'IBM Plex Mono', monospace";
  ctx.textBaseline = "middle";
  const fr = pre ? poolFrame(F, 0) : poolFrame(F, t);
  /* mission marks */
  if (m.kind === 0) {
    const x1 = X(Lx - r - poolTolerance(m) - r),
      x2 = X(Lx);
    ctx.fillStyle = col("--accent");
    ctx.globalAlpha = 0.35;
    ctx.fillRect(x1, Y(Ly / 2) - 14, x2 - x1, 28);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#f4f1e8";
    ctx.textAlign = "right";
    ctx.fillText("stop here", x1 - 4, Y(Ly / 2) - 20);
  }
  if (m.kind === 2 && c) {
    const a = poolR(-c.a),
      L = 0.9;
    ctx.strokeStyle = "#f4f1e8";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(X(m.Ci.x), Y(m.Ci.y));
    ctx.lineTo(X(m.Ci.x + L * Math.cos(a)), Y(m.Ci.y + L * Math.sin(a)));
    ctx.stroke();
    ctx.setLineDash([]);
    const lx = X(m.Ci.x + 0.45 * Math.cos(a)),
      ly = Y(m.Ci.y + 0.45 * Math.sin(a));
    ctx.fillStyle = "#f4f1e8";
    ctx.textAlign = "right";
    /* below the line when the angle is shallow, so the line does not run through it */
    ctx.fillText(`your ${c.plain}`, lx - 6, ly + (c.a < 45 ? 16 : 0));
  }
  if (m.kind === 2) {
    /* the 8 ball's line to the pocket */
    ctx.strokeStyle = "rgba(255,255,255,.35)";
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    ctx.moveTo(X(m.O.x), Y(m.O.y));
    ctx.lineTo(X(Lx), Y(Ly));
    ctx.stroke();
    ctx.setLineDash([]);
  }
  /* trails so far */
  if (!pre) {
    ctx.lineWidth = 1.4;
    for (let i = 0; i < fr.b.length; i++) {
      ctx.strokeStyle = i ? "rgba(20,20,20,.45)" : "rgba(255,255,255,.55)";
      ctx.beginPath();
      let first = true;
      for (const f of F.frames) {
        if (f.t > t) break;
        const p = f.b[i];
        if (!p.on) break;
        first ? ctx.moveTo(X(p.x), Y(p.y)) : ctx.lineTo(X(p.x), Y(p.y));
        first = false;
      }
      if (fr.b[i].on) ctx.lineTo(X(fr.b[i].x), Y(fr.b[i].y));
      ctx.stroke();
    }
  }
  /* the ghost of the student's guess (mission 1) */
  if (fr.g && fr.g.on) {
    ctx.strokeStyle = "#f4f1e8";
    ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 2]);
    ctx.beginPath();
    ctx.arc(X(fr.g.x), Y(fr.g.y), rb, 0, 7);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  /* balls */
  fr.b.forEach((p, i) => {
    if (!p.on) return;
    ctx.beginPath();
    ctx.arc(X(p.x), Y(p.y), rb, 0, 7);
    ctx.fillStyle = i ? "#1c1c1c" : "#f4f1e8";
    ctx.fill();
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 1;
    ctx.stroke();
    if (i) {
      ctx.fillStyle = "#f4f1e8";
      ctx.beginPath();
      ctx.arc(X(p.x), Y(p.y), rb * 0.45, 0, 7);
      ctx.fill();
    }
  });
  /* the cue stroke during the first POOL.ts seconds */
  const tt = pre ? 0 : t;
  if (tt < POOL.ts + 0.15) {
    const s = F.frames[0].b[0],
      dir = m.kind === 0 ? 0 : m.kind === 1 ? Math.atan2(m.uy, m.ux) : 0;
    const u = tt / POOL.ts,
      gap = pre ? 0.08 : u < 0.5 ? 0.04 + 0.24 * u : u < 1 ? 0.16 * (2 - 2 * u) : 0.004;
    const ux = Math.cos(dir),
      uy = Math.sin(dir),
      tx = s.x - ux * (r + gap),
      ty = s.y - uy * (r + gap),
      L = 0.9;
    ctx.lineCap = "round";
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(X(tx), Y(ty));
    ctx.lineTo(X(tx - ux * L), Y(ty - uy * L));
    ctx.stroke();
    ctx.strokeStyle = "#c9a46a";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.strokeStyle = col("--accent");
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(X(tx), Y(ty));
    ctx.lineTo(X(tx - ux * 0.025), Y(ty - uy * 0.025));
    ctx.stroke();
    ctx.lineCap = "butt";
  }
  /* readouts */
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "left";
  const cb = fr.b[0];
  if (m.kind === 0) {
    ctx.fillText(`v = ${fmtNum(cb.v || 0)} m/s   gap to cushion = ${Math.max(0, Lx - r - cb.x).toFixed(2)} m`, 12, 14);
    if (c && !pre) {
      ctx.fillStyle = col("--accent");
      ctx.fillText(`sent: ${c.plain}, so v = ${fmtNum(F.vs)} m/s`, 12, 30);
    }
  }
  if (m.kind === 1) {
    const after = F.imp && tt >= F.imp.t;
    ctx.fillText(
      after
        ? `cue ${fmtNum(cb.v || 0)} m/s   8 ball ${fr.b[1].on ? fmtNum(fr.b[1].v || 0) + " m/s" : "in the pocket"}`
        : `cue ${fmtNum(tt < POOL.ts ? 0 : cb.v || 0)} m/s   8 ball at rest`,
      12,
      14,
    );
    if (c) {
      ctx.fillStyle = col("--accent");
      ctx.fillText(`your 8 ball speed: ${c.plain} (dashed ghost)`, 12, 30);
    }
    if (after) {
      ctx.fillStyle = col("--muted");
      ctx.fillText(`8 ball left at ${fmtNum(m.v2)} m/s`, 12, 46);
    }
  }
  if (m.kind === 2) {
    const after = F.imp && tt >= F.imp.t;
    ctx.fillText(
      after
        ? `8 ball off at ${fmtNum(F.eightAng)}°   cue off at ${fmtNum(F.cueAng)}°`
        : `cue ${fmtNum(tt < POOL.ts ? 0 : cb.v || 0)} m/s toward the 8 ball`,
      12,
      14,
    );
    if (c) {
      ctx.fillStyle = col("--accent");
      ctx.fillText(`your cue ball angle: ${c.plain}`, 12, 30);
    }
  }
  if (ended) {
    ctx.font = "bold 12px 'IBM Plex Mono', monospace";
    ctx.fillStyle = col(F.hit ? "--good" : "--bad");
    let s;
    if (m.kind === 0)
      s = F.hit
        ? "A perfect lag"
        : F.bounced
          ? `Bounced back, stopped ${fmtNum(F.gap)} m away`
          : `Stopped ${fmtNum(F.gap)} m short`;
    else if (m.kind === 1) s = F.hit ? "Spot on" : `Off by ${fmtNum(F.miss)} m/s`;
    else s = F.hit ? "Spot on" : `Off by ${fmtNum(F.miss)}°`;
    if (m.kind > 0 && F.scratch) s += ", scratch!";
    ctx.fillText(s, 12, m.kind === 1 ? 62 : 46);
    ctx.font = "11px 'IBM Plex Mono', monospace";
  }
}
TOYS.billiards.game = {
  title: "Shoot pool",
  intro: "The balls follow momentum and energy exactly. Get the physics right and the shot goes just as planned.",
  names: POOL_MISSIONS,
  make: poolNewMission,
  ms: (m) => (m.kind === 0 ? 4800 : 4200),
  sim: (m) => poolPhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  draw: poolAnimation,
  outcome: (F, m) => {
    const sc = F.scratch ? " The cue ball also dropped into a pocket: a scratch!" : "";
    if (m.kind === 0) {
      if (F.hit) return "The cue ball rolled up and stopped right against the far cushion.";
      if (F.bounced)
        return `The cue ball left at ${fmtNum(F.vs)} m/s, hit the far cushion, and bounced back, stopping ${fmtNum(F.gap)} m from it.`;
      return `The cue ball left at only ${fmtNum(F.vs)} m/s and stopped ${fmtNum(F.gap)} m short of the far cushion.`;
    }
    if (m.kind === 1)
      return (
        (F.hit
          ? `The 8 ball left at ${fmtNum(m.v2)} m/s, just as you said, and dropped in.`
          : `The 8 ball left at ${fmtNum(m.v2)} m/s, not ${fmtNum(F.guess)} m/s. The dashed ghost ball shows your answer.`) +
        sc
      );
    return (
      (F.hit
        ? `The cue ball went off at ${fmtNum(F.cueAng)}°, just as you said, while the 8 ball dropped in.`
        : `The cue ball went off at ${fmtNum(F.cueAng)}°, not ${fmtNum(F.guess)}°. The dashed line shows your answer.`) +
      sc
    );
  },
  right: "Spot on!",
  go: "Shoot",
  pickFirst: "Pick an answer to shoot",
  again: "Shoot again with new numbers",
  cvLabel: "Pool table",
  notReadyTitle: "The pool table isn't set up yet",
  notReady: "Each plant in your garden that blooms adds a part to the pool table. Bloom all seven to shoot pool.",
};
