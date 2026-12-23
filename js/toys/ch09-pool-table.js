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
  bed: (have) => {
    const t = sketch(439),
      cloth = sketch.corners(
        [
          [27, 50.6],
          [93, 50.6],
          [106, 73],
          [14, 73],
        ],
        2,
      ),
      apron = sketch.corners(
        [
          [7, 80],
          [113, 80],
          [110.4, 94],
          [9.6, 94],
        ],
        2,
      ),
      rug = sketch.corners(
        [
          [17, 105],
          [103, 105],
          [120, 139.6],
          [0, 139.6],
        ],
        3,
      ),
      /* a turned leg from y0 down to the floor at y1. s: its size, smaller for the two at the back */
      leg = (x, y0, y1, s) => {
        const h = y1 - y0;
        return [
          [x - 6 * s, y0, 1],
          [x + 6 * s, y0, 1],
          [x + 5.4 * s, y0 + h * 0.3],
          [x + 3.4 * s, y0 + h * 0.46],
          [x + 3.8 * s, y0 + h * 0.7],
          [x + 5 * s, y1, 1],
          [x - 5 * s, y1, 1],
          [x - 3.8 * s, y0 + h * 0.7],
          [x - 3.4 * s, y0 + h * 0.46],
          [x - 5.4 * s, y0 + h * 0.3],
        ];
      },
      back = [29, 91].map((x) => leg(x, 88, 115, 0.74)),
      front = [19, 101].map((x) => leg(x, 90, 132.6, 1));
    if (!have) return t.missing(cloth) + t.missing(apron) + [...back, ...front].map((p) => t.missing(p)).join("");
    return (
      t.shape(rug, "lilac", 1.1) +
      t.line(
        sketch.corners(
          [
            [21, 108.4],
            [99, 108.4],
            [112.6, 135.8],
            [7.4, 135.8],
          ],
          2,
        ),
        1,
        "page",
        true,
      ) +
      back.map((p) => t.shape(p, "clay", 1.05)).join("") +
      front.map((p) => t.shape(p, "clay", 1.15)).join("") +
      t.lines(
        [19, 101].map((x) => [
          [x - 3.8, 109],
          [x + 3.8, 109],
        ]),
        0.8,
      ) +
      t.shape(apron, "clay", 1.2) +
      t.lines(
        [
          [
            [15, 90],
            [34, 90.3],
          ],
          [
            [86, 90.3],
            [105, 90],
          ],
        ],
        0.7,
      ) +
      /* number 9, for Chapter 9 */
      t.shape(sketch.ring(60, 87.4, 6.6, 10, 6), "yellow", 1, 0.4) +
      t.line(
        [
          [62.4, 85.2],
          [60.3, 87.3],
          [57.8, 85.9],
          [58.7, 83.5],
          [61.4, 83.3],
          [62.5, 85.4],
          [62, 88.2],
          [60.6, 91.2],
        ],
        1.2,
      ) +
      t.shape(cloth, "leaf", 1.1)
    );
  },
  rails: (have) => {
    const t = sketch(443),
      outer = [
        [19.6, 44],
        [100.4, 44],
        [117, 81],
        [3, 81],
      ],
      inner = [
        [27, 50.6],
        [93, 50.6],
        [106, 73],
        [14, 73],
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
        [43, 47.2],
        [77, 47.2],
        [35, 77],
        [81, 77],
        [15.8, 62],
        [104.2, 62],
      ]
        .map(([x, y]) => t.dot(x, y, 1, "page"))
        .join("")
    );
  },
  pockets: (have) => {
    const t = sketch(449);
    return [
      [24.4, 48, 0.72],
      [60, 47.4, 0.72],
      [95.6, 48, 0.72],
      [9.6, 76.2, 0.96],
      [60, 76.8, 0.96],
      [110.4, 76.2, 0.96],
    ]
      .map(([x, y, s]) =>
        have
          ? t.shape(sketch.ring(x, y, 7 * s, 9, 4.6 * s), "metal", 1, 0.3) +
            t.fill(sketch.ring(x, y + 0.3, 4.6 * s, 8, 2.7 * s), "pen", 0)
          : t.missing(sketch.ring(x, y, 7 * s, 9, 4.6 * s)),
      )
      .join("");
  },
  eight: (have) => {
    const t = sketch(457),
      ball = sketch.ring(82, 58.6, 6.4, 11);
    if (!have) return t.missing(ball);
    return (
      t.shape(ball, "pen", 1.1, 0) +
      t.fill(sketch.ring(82.3, 58.3, 3.9, 9), "page", 0) +
      t.line(
        [
          [82.3, 58.2],
          [81.1, 57],
          [82.3, 55.9],
          [83.5, 57],
          [82.3, 58.2],
          [80.9, 59.5],
          [82.3, 60.8],
          [83.7, 59.5],
        ],
        0.9,
        "pen",
        true,
      )
    );
  },
  cue: (have) => {
    const t = sketch(461),
      ball = sketch.ring(46, 63.4, 7.4, 11);
    if (!have) return t.missing(ball);
    return (
      t.shape(ball, "white", 1.2, 0.5) +
      t.line(
        [
          [41.6, 61.8],
          [43, 59.2],
          [45.2, 58],
        ],
        1.1,
        "page",
      ) +
      t.line(
        [
          [51.2, 65],
          [49.6, 67.6],
          [47, 68.7],
        ],
        0.6,
      )
    );
  },
  chalk: (have) => {
    const t = sketch(463),
      top = [
        [88, 70.6, 1],
        [91, 68, 1],
        [98.6, 68, 1],
        [96.4, 70.6, 1],
      ],
      front = sketch.corners(
        [
          [88, 70.6],
          [96.4, 70.6],
          [96.4, 78.4],
          [88, 78.4],
        ],
        1,
      ),
      side = sketch.corners(
        [
          [96.4, 70.6],
          [98.6, 68],
          [98.6, 75.6],
          [96.4, 78.4],
        ],
        0.8,
      );
    if (!have)
      return t.missing(
        sketch.corners(
          [
            [88, 70.6],
            [91, 68],
            [98.6, 68],
            [98.6, 75.6],
            [96.4, 78.4],
            [88, 78.4],
          ],
          1,
        ),
      );
    return (
      t.shape(side, "blue", 1, 0) +
      t.shape(front, "blue", 1.05, 0) +
      t.shape(top, "white", 0.95, 0) +
      t.fill(sketch.ring(93.4, 69.3, 2.2, 7, 0.7), "sky-back", 0)
    );
  },
  stick: (have) => {
    const t = sketch(467),
      /* s: 0 at the tip, 1 at the thick end */
      on = (s) => [37.4 - 49 * s, 65 + 6 * s],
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
            [36.6, 59.4],
            [33, 57.4],
          ],
          [
            [39.8, 55.6],
            [37.4, 52.8],
          ],
        ],
        1.05,
      ) +
      t.lines(
        [
          [
            [56, 59.6],
            [61.6, 58.6],
          ],
          [
            [56.8, 64],
            [64, 62.8],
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
    "-14 40 142 103",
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
