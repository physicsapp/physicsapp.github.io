/* Chapter 9: Pool table
   What you see, and where it is in this file:
   TOYS.billiards: its name, the names of its parts, and its messages
   poolToy: the toy itself, drawn part by part as plants bloom
   poolQuestions: the minigame's questions and answers
   poolSceneArt, poolBoard, poolScene: its pictures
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
   outline of a part that isn't earned yet. The table is seen from straight above, like in the minigame.
   Points are measured from the middle of the table; at() puts them on the page. */
const poolArt = {
  at: (pts) => sketch.place(pts, 60, 60),
  /* a box w by h around the middle, with round corners */
  box: (w, h, r) =>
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
    ),
  bed: (have) => {
    const t = sketch(439),
      cloth = poolArt.at(poolArt.box(108, 56, 2));
    if (!have) return t.missing(cloth);
    return (
      t.shape(cloth, "leaf", 1.1) +
      /* the line the cue ball starts behind */
      t.line(
        poolArt.at([
          [-27, -27],
          [-27.2, 0],
          [-27, 27],
        ]),
        0.8,
        "page",
      )
    );
  },
  rails: (have) => {
    const t = sketch(443),
      outer = poolArt.box(130, 78, 9),
      inner = poolArt.box(108, 56, 2),
      plate = poolArt.at(
        sketch.corners(
          [
            [-34, 29.8],
            [-20, 29.8],
            [-20, 37],
            [-34, 37],
          ],
          1.6,
        ),
      );
    if (!have) return t.missing(poolArt.at(outer)) + t.missing(poolArt.at(inner));
    /* the wood is one frame: around the outside, then back around the inside */
    const frame = (dx, dy) =>
      poolArt.at([...outer, outer[0], inner[0], ...[...inner].reverse()]).map(([x, y]) => [x + dx, y + dy, 1]);
    return (
      t.fill(frame(0, 0), "page", 0) +
      t.fill(frame(0.9, 0.7), "orange", 0) +
      t.line(poolArt.at(outer), 1.3, "pen", true) +
      t.line(poolArt.at(inner), 1.05, "pen", true) +
      /* the little diamonds players aim with */
      poolArt
        .at([
          [-40, -33.5],
          [-27, -33.5],
          [-14, -33.5],
          [14, -33.5],
          [27, -33.5],
          [40, -33.5],
          [14, 33.5],
          [27, 33.5],
          [40, 33.5],
          [-59.5, -13],
          [-59.5, 0],
          [59.5, -13],
          [59.5, 13],
        ])
        .map(([x, y]) => t.dot(x, y, 1.05, "page"))
        .join("") +
      /* number 9, for Chapter 9 */
      t.shape(plate, "yellow", 0.95, 0.4) +
      t.line(
        poolArt.at([
          [-25.5, 32.2],
          [-27, 33.5],
          [-28.6, 32.6],
          [-28, 31.2],
          [-26.2, 31],
          [-25.4, 32.3],
          [-25.7, 34.2],
          [-26.6, 35.8],
        ]),
        1.1,
      )
    );
  },
  pockets: (have) => {
    const t = sketch(449);
    return poolArt
      .at([
        [-54, -28],
        [0, -30],
        [54, -28],
        [-54, 28],
        [0, 30],
        [54, 28],
      ])
      .map(([x, y]) =>
        have
          ? t.shape(sketch.ring(x, y, 7, 10), "metal", 1.05, 0.3) + t.fill(sketch.ring(x, y, 4.7, 9), "pen", 0)
          : t.missing(sketch.ring(x, y, 7, 10)),
      )
      .join("");
  },
  eight: (have) => {
    const t = sketch(457),
      [x, y] = poolArt.at([[23, -8]])[0],
      ball = sketch.ring(x, y, 8, 11);
    if (!have) return t.missing(ball);
    return (
      t.shape(ball, "pen", 1.1, 0) +
      t.fill(sketch.ring(x + 0.4, y - 0.3, 4.9, 9), "page", 0) +
      t.line(
        [
          [0, 0],
          [-1.5, -1.4],
          [0, -2.9],
          [1.5, -1.4],
          [0, 0],
          [-1.8, 1.6],
          [0, 3.2],
          [1.8, 1.6],
        ].map(([u, v]) => [x + 0.4 + u, y - 0.4 + v]),
        1,
        "pen",
        true,
      )
    );
  },
  cue: (have) => {
    const t = sketch(461),
      [x, y] = poolArt.at([[-15, 3]])[0],
      ball = sketch.ring(x, y, 8, 11);
    if (!have) return t.missing(ball);
    return (
      t.shape(ball, "white", 1.2, 0.5) +
      t.line(
        [
          [x - 4.7, y - 1.6],
          [x - 3.2, y - 4.4],
          [x - 0.8, y - 5.6],
        ],
        1.1,
        "page",
      ) +
      t.line(
        [
          [x + 5.5, y + 1.8],
          [x + 3.7, y + 4.6],
          [x + 0.9, y + 5.7],
        ],
        0.6,
      )
    );
  },
  chalk: (have) => {
    const t = sketch(463),
      box = sketch.place(
        sketch.corners(
          [
            [-3.9, -3.9],
            [3.9, -3.9],
            [3.9, 3.9],
            [-3.9, 3.9],
          ],
          1.2,
        ),
        ...poolArt.at([[59.6, 0.4]])[0].slice(0, 2),
        12,
      );
    if (!have) return t.missing(box);
    const [x, y] = poolArt.at([[59.6, 0.4]])[0];
    return t.shape(box, "blue", 1.05, 0.4) + t.shape(sketch.ring(x, y, 2, 8), "sky-back", 0.75, 0);
  },
  stick: (have) => {
    const t = sketch(467),
      /* s: 0 at the tip, 1 at the thick end. It points through the cue ball at the 8 ball. */
      on = (s) => poolArt.at([[-25.4 - 52 * s, 6 + 15 * s]])[0],
      part = (a, b, w, v) => {
        const p = sketch.beam(on(a), on(b), w),
          q = sketch.beam(on(a), on(b), v);
        return [p[0], q[1], q[2], p[3]];
      };
    if (!have) return t.missing([on(0), on(1)], false);
    return (
      t.shape(part(0, 1, 3.2, 6.6), "wood", 1.15) +
      t.shape(part(0.58, 1, 5.2, 6.8), "purple", 1.1, 0.4) +
      t.lines(
        [0.68, 0.76].map((a) => {
          const b = sketch.beam(on(a), on(a + 0.01), 5);
          return [b[0], b[3]];
        }),
        0.95,
        "page",
      ) +
      t.shape(part(0, 0.07, 3.2, 3.4), "blue", 0.9, 0)
    );
  },
  shot: () => {
    const t = sketch(479);
    return t.lines(
      [
        [
          [-4.4, -2.4],
          [2.4, -4.4],
        ],
        [
          [-3.6, 2.6],
          [5, 0],
        ],
        [
          [-19.6, -7.6],
          [-21.8, -11.6],
        ],
        [
          [-24.6, -3.4],
          [-29, -5.6],
        ],
        [
          [-19, 13.4],
          [-20.6, 17.4],
        ],
      ].map(poolArt.at),
      1.05,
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
    "-20 16 149 87",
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
/* ---------- the minigame's pictures ----------
   The same table as the toy, seen from straight above, with a board on the wall over it that shows the physics of the shot. */
const poolSceneArt = {
  /* a box from its left top corner, with round corners */
  box: (x, y, w, h, r) => poolArt.box(w, h, r).map(([u, v, k]) => [x + w / 2 + u, y + h / 2 + v, k]),
  table: (t, x, y, w, h, rail, sc) => {
    const A = poolSceneArt,
      outer = A.box(x - rail, y - rail, w + 2 * rail, h + 2 * rail, 9),
      inner = A.box(x, y, w, h, 2),
      dots = [1, 2, 3].flatMap((i) => [
        [x + (w * i) / 4, y - rail / 2],
        [x + (w * i) / 4, y + h + rail / 2],
      ]);
    return (
      t.fill(outer, "page", 0) +
      t.fill(outer, "orange", 0.5) +
      t.line(outer, 1.3, "pen", true) +
      t.fill(inner, "leaf", 0) +
      t.line(inner, 1.05, "pen", true) +
      dots
        .filter(([u]) => Math.abs(u - x - w / 2) > 2)
        .concat([
          [x - rail / 2, y + h / 3],
          [x - rail / 2, y + (2 * h) / 3],
          [x + w + rail / 2, y + h / 3],
          [x + w + rail / 2, y + (2 * h) / 3],
        ])
        .map(([u, v]) => t.dot(u, v, 1.3, "page"))
        .join("") +
      /* the head string: the line the cue ball starts behind */
      t.line(
        [
          [x + w / 4, y + 2],
          [x + w / 4 + 0.3, y + h / 2],
          [x + w / 4, y + h - 2],
        ],
        0.9,
        "page",
      ) +
      POOL_POCKETS.map(([u, v]) => {
        const px = x + u * sc,
          py = y + h - v * sc,
          r = Math.max(7, POOL.pr * sc);
        return (
          t.shape(sketch.ring(px, py, r + 1.6, 11), "metal", 1, 0.2) +
          t.fill(sketch.ring(px, py, r - 0.8, 10), "pen", 0)
        );
      }).join("")
    );
  },
  cueBall: (r) => {
    const t = sketch(2003);
    return (
      t.shape(sketch.ring(0, 0, r, 10), "page", 1, 0) +
      t.line(
        [
          [r * 0.64, r * 0.2],
          [r * 0.42, r * 0.56],
          [r * 0.1, r * 0.68],
        ],
        0.6,
      )
    );
  },
  eightBall: (r) => {
    const t = sketch(2011);
    return (
      t.shape(sketch.ring(0, 0, r, 10), "pen", 0.8, 0) +
      t.fill(sketch.ring(0, 0, r * 0.58, 8), "page", 0) +
      (r > 7
        ? t.number("8", 0, 0, r * 0.8, 1)
        : `<path d="M-.9 -1.2h1.8v2.4h-1.8zM-.9 0h1.8" fill="none" stroke="var(--art-pen)" stroke-width=".7"/>`)
    );
  },
  /* the cue, pointing right. (0, 0) is its tip, L its length */
  stick: (L) => {
    const t = sketch(2017),
      part = (a, b, w, v, tone) =>
        t.shape(
          [
            [-a * L, -w / 2, 1],
            [-b * L, -v / 2, 1],
            [-b * L, v / 2, 1],
            [-a * L, w / 2, 1],
          ],
          tone,
          0.95,
          0.2,
        );
    return (
      part(0, 1, 2.6, 6, "wood") +
      part(0.62, 1, 4.6, 6.2, "purple") +
      t.lines(
        [0.7, 0.76].map((a) => [
          [-a * L, -2.4],
          [-a * L, 2.4],
        ]),
        0.9,
        "page",
      ) +
      part(0, 0.045, 2.6, 2.8, "blue")
    );
  },
};
function poolStage(W, H, m) {
  const { Lx, Ly } = POOL,
    rail = 0.09,
    bot = H - 12,
    sc = Math.min((W - 24) / (Lx + 2 * rail), (bot - 152) / (Ly + 2 * rail)),
    tw = Lx * sc,
    th = Ly * sc,
    x0 = (W - tw) / 2,
    y0 = bot - rail * sc - th,
    /* the board on the wall */
    wide = Math.min(W - 24, 380),
    high = Math.min(92, y0 - rail * sc - 10 - 73);
  return {
    sc,
    tw,
    th,
    x0,
    y0,
    rail: rail * sc,
    rb: Math.max(4.8, POOL.r * sc),
    X: (x) => x0 + x * sc,
    Y: (y) => y0 + th - y * sc,
    board: { x: (W - wide) / 2, y: y0 - rail * sc - 8 - high, w: wide, h: high },
  };
}
/* what's written on the board. after: the balls have hit, or the cue has touched the ball */
function poolBoard(m, F, c, B, after) {
  const say = (x, y, s, anchor = "start", tone = "art-pen", bold = 0) => sceneText(x, y, s, tone, anchor, bold, ""),
    x = B.x + 12,
    r = B.x + B.w - 12,
    mid = B.y + B.h / 2;
  if (m.kind === 0) {
    /* force against time: the area is the impulse */
    const gx = x + 48,
      gy = B.y + B.h - 17,
      top = B.y + 15,
      max = Math.max(...m.choices.map((q) => q.dt)) * 1.08,
      GX = (u) => gx + (u / max) * (r - gx);
    return (
      (c
        ? `<rect x="${gx}" y="${top}" width="${(GX(c.dt) - gx).toFixed(1)}" height="${gy - top}" fill="var(--art-yellow)"/>` +
          sceneLine(`M${gx} ${top}H${GX(c.dt).toFixed(1)}V${gy}`, "art-pen", 1.5)
        : sceneLine(`M${gx} ${top}H${r}`, "art-pen", 1.2, "4 4")) +
      sceneLine(`M${gx} ${B.y + 9}V${gy}H${r}`, "art-pen", 1.3) +
      say(gx - 5, top + 4, `${m.F} N`, "end") +
      say(gx, gy + 12, "0") +
      say(r, gy + 12, "contact time", "end") +
      (c && after
        ? GX(c.dt) - gx > 116
          ? say((gx + GX(c.dt)) / 2, (top + gy) / 2 + 4, `area ${fmtNum(m.F * c.dt)} N·s`, "middle")
          : say(GX(c.dt) + 8, (top + gy) / 2 + 4, `area ${fmtNum(m.F * c.dt)} N·s`)
        : "")
    );
  }
  if (m.kind === 1) {
    /* the momentum bar: the same length before and after, only shared out differently */
    const y = mid + 4,
      h = 14,
      total = m.m1 * m.v,
      cut = after ? (m.m1 * m.v1f) / total : 1,
      wide = r - x,
      at = x + wide * cut,
      ball = (cx, art, s) => sceneAt(cx, B.y + 15, art) + say(cx + 13, B.y + 19, s);
    return (
      ball(x + 9, poolSceneArt.cueBall(8.4), `${m.m1} kg`) +
      ball(x + wide * 0.4, poolSceneArt.eightBall(8.4), `${m.m2} kg`) +
      `<rect x="${x}" y="${y}" width="${(at - x).toFixed(1)}" height="${h}" fill="var(--art-sky)"/>` +
      `<rect x="${at.toFixed(1)}" y="${y}" width="${(r - at).toFixed(1)}" height="${h}" fill="var(--art-tire)"/>` +
      sceneLine(`M${x} ${y}H${r}V${y + h}H${x}Z${after ? `M${at.toFixed(1)} ${y}v${h}` : ""}`, "art-pen", 1.3) +
      say((after ? at + r : x + r) / 2, y + h - 3.6, after ? `8 ball's momentum` : `cue ball's momentum`, "middle")
    );
  }
  /* the cut shot: the two velocities after the hit add up to the one before */
  const L = Math.min(B.h - 26, 74) / 0.5,
    a = poolR(m.th),
    k = Math.min(L, (r - x) * 0.5),
    ox = x + 6,
    /* the corner of the triangle where the two arrows meet */
    cx = ox + k * Math.cos(a) ** 2,
    up = k * Math.cos(a) * Math.sin(a),
    oy = mid + up / 2 + 1;
  return (
    sceneArrow(ox, oy, ox + k, oy, "art-pen", 1.6, after ? "4 3" : "") +
    (after
      ? sceneArrow(ox, oy, cx, oy - up, "art-pen", 2.4) +
        sceneArrow(cx, oy - up, ox + k, oy, "art-plum-back", 2.4) +
        ((n) =>
          sceneLine(
            `M${(cx - n * Math.cos(a)).toFixed(1)} ${(oy - up + n * Math.sin(a)).toFixed(1)}l${(n * Math.sin(a)).toFixed(1)} ${(n * Math.cos(a)).toFixed(1)}l${(n * Math.cos(a)).toFixed(1)} ${(-n * Math.sin(a)).toFixed(1)}`,
            "art-pen",
            1,
          ))(7) +
        say(ox + k + 16, B.y + 20, "8 ball", "start") +
        say(ox + k + 16, B.y + 36, "+ cue ball", "start", "art-plum-back") +
        say(ox + k + 16, B.y + 52, "= cue before", "start")
      : say(ox + k + 14, oy + 4, "cue ball before"))
  );
}
function poolScene(W, H, m, F, c) {
  const G = poolStage(W, H, m),
    { X, Y, x0, y0, tw, th, sc, rail, rb, board: B } = G,
    { Lx, Ly, r } = POOL,
    t = sketch(2027),
    A = poolSceneArt;
  let marks = "",
    yours = "";
  if (m.kind === 0) {
    const x1 = X(Lx - r - poolTolerance(m) - r);
    marks =
      t.fill(
        [
          [x1, Y(Ly / 2) - 17, 1],
          [X(Lx) - 1, Y(Ly / 2) - 17, 1],
          [X(Lx) - 1, Y(Ly / 2) + 17, 1],
          [x1, Y(Ly / 2) + 17, 1],
        ],
        "yellow",
        0,
      ) +
      sceneLine(`M${X(Lx) - 1} ${Y(Ly / 2) - 17}H${x1.toFixed(1)}v34H${X(Lx) - 1}`, "art-pen", 1, "3 3") +
      sceneText(x1 - 5, Y(Ly / 2) - 14, "stop here", "art-pen", "end", 0, "art-leaf");
  }
  if (m.kind === 2) {
    /* the 8 ball's way to the pocket, and the angle you said */
    marks = sceneLine(`M${X(m.O.x).toFixed(1)} ${Y(m.O.y).toFixed(1)}L${X(Lx)} ${Y(Ly)}`, "art-pen", 1.1, "2 5");
    if (c) {
      const a = poolR(-c.a),
        L = 0.9,
        lx = X(m.Ci.x + 0.45 * Math.cos(a)),
        ly = Y(m.Ci.y + 0.45 * Math.sin(a));
      marks += sceneLine(
        `M${X(m.Ci.x).toFixed(1)} ${Y(m.Ci.y).toFixed(1)}L${X(m.Ci.x + L * Math.cos(a)).toFixed(1)} ${Y(m.Ci.y + L * Math.sin(a)).toFixed(1)}`,
        "art-page",
        2,
        "6 5",
      );
      yours = sceneText(lx - 8, ly + (c.a < 45 ? 18 : 2), `your ${c.plain}`, "art-pen", "end", 0, "art-leaf");
    }
  }
  return (
    /* the board */
    t.lines(
      [0.24, 0.76].map((f) => [
        [B.x + B.w * f, B.y - 5],
        [B.x + B.w * f + 0.3, B.y + 1],
      ]),
      1.4,
      "ground",
    ) +
    t.shape(A.box(B.x, B.y, B.w, B.h, 4), "white", 1.2, 0.5) +
    scenePart("board") +
    A.table(t, x0, y0, tw, th, rail, sc) +
    /* chalk, and the number of the chapter */
    t.shape(
      sketch.place(
        sketch.corners(
          [
            [-4, -4],
            [4, -4],
            [4, 4],
            [-4, 4],
          ],
          1.2,
        ),
        x0 + tw * 0.62,
        y0 + th + rail / 2,
        9,
      ),
      "blue",
      0.9,
      0.2,
    ) +
    t.shape(A.box(x0 + tw * 0.33, y0 + th + 1.6, 15, rail - 3.2, 1.4), "yellow", 0.8, 0.2) +
    t.number("9", x0 + tw * 0.33 + 7.4, y0 + th + rail / 2, rail * 0.52, 0.95) +
    marks +
    scenePart("trails") +
    yours +
    scenePart(
      "ghost",
      `<circle r="${rb}" fill="none" stroke="var(--art-page)" stroke-width="1.8" stroke-dasharray="3 2.2"/>`,
      true,
    ) +
    scenePart("b0", A.cueBall(rb)) +
    scenePart("b1", A.eightBall(rb), m.kind === 0) +
    scenePart("stick", A.stick(0.95 * sc)) +
    scenePart("words")
  );
}
function poolAnimation(t, F, m) {
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    S = openScene((W, H) => poolScene(W, H, m, F, c));
  if (!S) return;
  const { W, H } = S,
    G = poolStage(W, H, m),
    { X, Y } = G,
    { Lx, r } = POOL,
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre,
    tt = pre ? 0 : t,
    fr = poolFrame(F, tt),
    cb = fr.b[0];
  /* the balls. One that drops into a pocket gets smaller for a moment and is gone. */
  fr.b.forEach((p, i) => {
    const b = F.balls[i],
      gone = b.sunk && F.sunkAt[b.id] <= tt,
      drop = gone ? (tt - F.sunkAt[b.id]) / 0.35 : 0;
    S.show(`b${i}`, drop < 1);
    if (gone && drop < 1) S.move(`b${i}`, X(b.sunk[0]), Y(b.sunk[1]), 0, 1 - drop * 0.8);
    else if (!gone) S.move(`b${i}`, X(p.x), Y(p.y));
  });
  /* the ghost of the student's guess (mission 1) */
  S.show("ghost", !!(fr.g && fr.g.on));
  if (fr.g && fr.g.on) S.move("ghost", X(fr.g.x), Y(fr.g.y));
  /* trails so far */
  S.fill(
    "trails",
    pre
      ? ""
      : fr.b
          .map((now, i) => {
            const pts = [];
            for (const f of F.frames) {
              if (f.t > t || !f.b[i].on) break;
              pts.push(f.b[i]);
            }
            if (now.on) pts.push(now);
            /* a straight stretch needs only its ends */
            const keep = pts.filter((p, j) => {
              const a = pts[j - 1],
                b = pts[j + 1];
              return !a || !b || Math.abs((p.x - a.x) * (b.y - p.y) - (p.y - a.y) * (b.x - p.x)) > 1e-7;
            });
            return keep.length < 2
              ? ""
              : sceneLine(
                  "M" + keep.map((p) => `${X(p.x).toFixed(1)} ${Y(p.y).toFixed(1)}`).join("L"),
                  i ? "art-pen" : "art-page",
                  1.5,
                );
          })
          .join(""),
  );
  /* the cue: back, then forward into the ball, then it's lifted away */
  const s0 = F.frames[0].b[0],
    dir = m.kind === 1 ? Math.atan2(m.uy, m.ux) : 0,
    u = tt / POOL.ts,
    gap = pre ? 0.08 : u < 0.5 ? 0.08 + 0.16 * u : u < 1 ? 0.16 * (2 - 2 * u) ** 0.7 : 0.004,
    away = Math.max(0, (tt - POOL.ts - 0.05) / 0.5),
    back = r + gap + 0.1 * away;
  S.show("stick", away < 1);
  if (away < 1) {
    S.move("stick", X(s0.x - back * Math.cos(dir)), Y(s0.y - back * Math.sin(dir)), -poolD(dir));
    S.fade("stick", 1 - away);
  }
  const hit = m.kind === 0 ? tt >= POOL.ts : !!F.imp && tt >= F.imp.t,
    say = (y, s, tone, bold) => sceneText(12, y, s, tone, "start", bold);
  S.fill("board", poolBoard(m, F, c, G.board, hit && !pre));
  let words = "",
    result = "";
  const sp = "\u00a0\u00a0 ";
  if (m.kind === 0) {
    words =
      say(18, `v = ${fmtNum(cb.v || 0)} m/s${sp}gap to cushion = ${Math.max(0, Lx - r - cb.x).toFixed(2)} m`) +
      (c && !pre ? say(34, `sent: ${c.plain}, so v = ${fmtNum(F.vs)} m/s`, "accent") : "");
    result = F.hit
      ? "A perfect lag"
      : F.bounced
        ? `Bounced back, stopped ${fmtNum(F.gap)} m away`
        : `Stopped ${fmtNum(F.gap)} m short`;
  } else if (m.kind === 1) {
    words =
      say(
        18,
        hit
          ? `cue ${fmtNum(cb.v || 0)} m/s${sp}8 ball ${fr.b[1].on ? fmtNum(fr.b[1].v || 0) + " m/s" : "in the pocket"}`
          : `cue ${fmtNum(tt < POOL.ts ? 0 : cb.v || 0)} m/s${sp}8 ball at rest`,
      ) +
      (c ? say(34, `your 8 ball speed: ${c.plain} (dashed)`, "accent") : "") +
      (hit ? say(50, `8 ball left at ${fmtNum(m.v2)} m/s`, "muted") : "");
    result = F.hit ? "Spot on" : `Off by ${fmtNum(F.miss)} m/s`;
  } else {
    words =
      say(
        18,
        hit
          ? `8 ball off at ${fmtNum(F.eightAng)}°${sp}cue off at ${fmtNum(F.cueAng)}°`
          : `cue ${fmtNum(tt < POOL.ts ? 0 : cb.v || 0)} m/s toward the 8 ball`,
      ) + (c ? say(34, `your cue ball angle: ${c.plain}`, "accent") : "");
    result = F.hit ? "Spot on" : `Off by ${fmtNum(F.miss)}°`;
  }
  if (m.kind > 0 && F.scratch) result += ", scratch!";
  S.fill("words", words + (ended ? say(m.kind === 1 ? 65 : 50, result, F.hit ? "good" : "bad", 12) : ""));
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
