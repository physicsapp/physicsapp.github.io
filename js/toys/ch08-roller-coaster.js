/* Chapter 8: Roller coaster
   What you see, and where it is in this file:
   TOYS.coaster: its name, the names of its parts, and its messages
   coasterToy: the toy itself, drawn part by part as plants bloom
   coasterQuestions: the minigame's questions and answers
   coasterSceneArt, coasterScene: its pictures
   coasterAnimation: the minigame's animation
   TOYS.coaster.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.coaster = {
  eyebrow: "The theme park",
  thing: "roller coaster",
  parts: ["track", "lift hill", "car", "loop", "brakes"],
  svg: coasterToy,
  route: "coaster",
  ready: "Your roller coaster is ready",
  readyText: "Use energy to plan the ride, then ride it.",
  go: "Go to the theme park",
  count: (n, t) => `${n} of ${t} roller coaster parts`,
  wait: "Each plant that blooms adds a part. When all five bloom, you can ride it.",
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. have = false gives the dashed
   outline of a part that isn't earned yet. Once all five are there, a flag, clouds and speed lines. */
const coasterArt = {
  ground: () => {
    const t = sketch(389);
    return t.line(
      [
        [1, 121.6],
        [46, 121],
        [94, 122],
        [139, 121.4],
      ],
      1.15,
      "ground",
    );
  },
  hill: (have) => {
    const t = sketch(397),
      rail = [
        [5, 117],
        [13, 92],
        [21, 66],
        [25.4, 48],
        [29.8, 36.8],
        [38, 34.6],
      ];
    if (!have)
      return (
        t.missing(rail, false) +
        t.missing(
          [
            [30, 120],
            [30, 42],
          ],
          false,
        )
      );
    const post = (x, y) =>
      t.rod(
        [
          [x, 120],
          [x + 0.2, (y + 120) / 2],
          [x, y],
        ],
        "wood",
        4.4,
      );
    return (
      t.lines(
        [
          [
            [18, 118],
            [30, 100],
          ],
          [
            [18, 100],
            [30, 118],
          ],
          [
            [21, 90],
            [30, 74],
          ],
          [
            [21, 76],
            [30, 92],
          ],
        ],
        0.95,
        "ground",
      ) +
      post(18, 77) +
      post(31, 40) +
      t.rod(rail, "coral", 5) +
      /* the chain that pulls the car up */
      t.lines(
        [0, 1, 2, 3, 4, 5].map((i) =>
          sketch.place(
            [
              [-3.6, 0],
              [3.6, 0],
            ],
            9 + i * 3.6,
            105 - i * 11.6,
            17,
          ),
        ),
        0.95,
      )
    );
  },
  track: (have) => {
    const t = sketch(401),
      rail = [
        [38, 34.6],
        [46, 36.2],
        [51.4, 45],
        [56.6, 66],
        [62, 88],
        [68, 100],
        [78, 104],
        [100, 104.2],
        [120, 104],
        [136, 104.2],
      ];
    if (!have) return t.missing(rail, false);
    const post = (x, y) =>
      t.rod(
        [
          [x, 120],
          [x + 0.2, (y + 120) / 2],
          [x, y],
        ],
        "wood",
        4.4,
      );
    return (
      t.lines(
        [
          [
            [47, 118],
            [59, 98],
          ],
          [
            [47, 98],
            [59, 118],
          ],
        ],
        0.95,
        "ground",
      ) +
      post(46.6, 42) +
      post(59, 78) +
      post(76, 105) +
      post(97, 106) +
      post(118, 106) +
      post(133, 106) +
      t.rod(rail, "coral", 5)
    );
  },
  loop: (have) => {
    const t = sketch(409),
      rail = [
        [78, 104],
        [92, 102.6],
        [108, 95],
        [115, 80],
        [111, 63],
        [97, 55],
        [83, 63],
        [79, 80],
        [86, 95],
        [102, 102.6],
        [114, 104],
      ];
    if (!have) return t.missing(rail, false);
    return t.rod(rail, "teal", 5);
  },
  brakes: (have) => {
    const t = sketch(419),
      bar = sketch.corners(
        [
          [117, 99.4],
          [137, 99.4],
          [137, 108.8],
          [117, 108.8],
        ],
        1.8,
      );
    if (!have) return t.missing(bar);
    return (
      t.shape(bar, "yellow", 1.1) +
      [120, 125.6, 131.2]
        .map((x) =>
          t.fill(
            [
              [x + 2.4, 100.2, 1],
              [x + 5, 100.2, 1],
              [x + 2, 108, 1],
              [x - 0.6, 108, 1],
            ],
            "pen",
            0,
          ),
        )
        .join("") +
      t.line(bar, 1.1, "pen", true)
    );
  },
  /* where the lift hill and the track meet at the top */
  join: () =>
    sketch(420).line(
      [
        [35, 35.4],
        [38, 34.6],
        [41, 34.9],
      ],
      2.3,
      "coral",
    ),
  car: (have) => {
    const t = sketch(421),
      at = (p) => sketch.place(p, 39.4, 28.4, 7),
      body = at([
        [-19, -11, 1],
        [-10, -9.6],
        [0, -9.4],
        [8, -9.4],
        [14, -7.8],
        [20, -2, 1],
        [18.4, 3, 1],
        [-17.6, 3, 1],
        [-19.8, -4],
      ]);
    if (!have)
      return t.missing(body) + t.missing(at(sketch.ring(-9, -17, 5.6, 9))) + t.missing(at(sketch.ring(6, -17, 5.6, 9)));
    /* a rider: one arm up, a head, hair and a big smile. d: which arm, -1 or 1 */
    const rider = (x, y, d, shirt, skin, hair, long) => {
      const arm = at([
        [x + d * 4, y + 9],
        [x + d * 7.6, y + 4],
        [x + d * 9.6, y - 5],
      ]);
      return (
        /* long hair goes behind everything else */
        (long
          ? t.shape(
              at([
                [x - 5.6, y - 4],
                [x, y - 7.2],
                [x + 5.6, y - 4],
                [x + 7, y + 3],
                [x + 7.6, y + 11, 1],
                [x - 8, y + 10.6, 1],
                [x - 7, y + 3],
              ]),
              hair,
              1.05,
              0.2,
            )
          : "") +
        t.line(arm, 3.8) +
        t.line(arm, 1.9, shirt) +
        t.shape(
          at([
            [x - 5.4, y + 12, 1],
            [x - 4.8, y + 6],
            [x, y + 4.4],
            [x + 4.8, y + 6],
            [x + 5.4, y + 12, 1],
          ]),
          shirt,
          1,
          0.4,
        ) +
        t.shape(at(sketch.ring(x, y, 5.8, 10)), skin, 1.1, 0.3) +
        (long
          ? t.shape(
              at([
                [x - 6.4, y + 2.6, 1],
                [x - 6, y - 4],
                [x, y - 7.4],
                [x + 5.8, y - 4],
                [x + 6.2, y + 2, 1],
                [x + 4.2, y - 2.4],
                [x + 0.6, y - 4.6, 1],
                [x - 3.4, y - 2.6],
              ]),
              hair,
              0.95,
              0.2,
            ) +
            t.line(
              at([
                [x - 4, y - 4.7],
                [x, y - 5.9],
                [x + 3.9, y - 4.7],
              ]),
              1.5,
              "pink",
            )
          : t.shape(
              at([
                [x - 6.2, y + 1, 1],
                [x - 5.8, y - 4.4],
                [x, y - 7.4],
                [x + 5.4, y - 5],
                [x + 6, y - 2, 1],
                [x + 1, y - 3.4],
                [x - 3.4, y - 2.6],
              ]),
              hair,
              0.95,
              0.2,
            )) +
        at([
          [x - 0.6, y - 0.6],
          [x + 3.4, y - 0.6],
        ])
          .map(([u, v]) => t.dot(u, v, 0.8))
          .join("") +
        t.shape(
          at([
            [x - 1, y + 1.8, 1],
            [x + 3.8, y + 1.8, 1],
            [x + 1.4, y + 4.4],
          ]),
          "red",
          0.6,
          0,
        )
      );
    };
    return (
      rider(-9, -17, -1, "yellow", "skin-brown", "hair-dark") +
      rider(7.6, -16.6, 1, "teal", "skin-tan", "hair-brown", true) +
      t.shape(body, "purple", 1.25) +
      t.line(
        at([
          [-19, -0.4],
          [0, -0.4],
          [19, -0.6],
        ]),
        0.7,
      ) +
      t.shape(at(sketch.ring(-9, 3.8, 2.9, 8)), "metal", 1, 0.3) +
      t.shape(at(sketch.ring(9, 3.8, 2.9, 8)), "metal", 1, 0.3) +
      /* number 8, for Chapter 8 */
      t.line(
        at([
          [-1, -5],
          [-2.7, -6.4],
          [-1, -7.9],
          [0.7, -6.4],
          [-1, -5],
          [-2.9, -3.3],
          [-1, -1.7],
          [0.9, -3.3],
        ]),
        1.1,
        "page",
        true,
      )
    );
  },
  extras: () => {
    const t = sketch(431),
      cloud = (x, y, s) =>
        t.shape(
          sketch.place(
            [
              [-10, 4, 1],
              [-12, 0],
              [-8, -3.6],
              [-4, -3],
              [-1, -7],
              [5, -6],
              [7, -2],
              [11.6, -1],
              [11, 4, 1],
              [0, 4.4],
            ],
            x,
            y,
            0,
            s,
          ),
          "sky",
          0.95,
          0.6,
        );
    return (
      cloud(90, 22, 1) +
      cloud(122, 37, 0.72) +
      t.lines(
        [
          [
            [4, 10],
            [12, 11],
          ],
          [
            [1, 17],
            [13, 18.4],
          ],
          [
            [5, 24.4],
            [13, 25.4],
          ],
        ],
        1,
        "ground",
      )
    );
  },
};
function coasterToy(have, label) {
  const [track, hill, car, loop, brakes] = have;
  return toyPicture(
    [
      coasterArt.ground(),
      coasterArt.hill(hill),
      coasterArt.track(track),
      coasterArt.loop(loop),
      coasterArt.brakes(brakes),
      track && hill && coasterArt.join(),
      coasterArt.car(car),
      have.every(Boolean) && coasterArt.extras(),
    ],
    label,
    "-1 -5 142 130",
    true,
  );
}
/* ---------- Chapter 8: roller coaster ----------
   Side view in meters, same scale on both axes, g = 10 m/s² as in the Ch 8 notes. No friction except the brakes.
   The track is a dense polyline (coasterTrack). The car moves along it with its speed taken from energy,
   v² = v0² + 2g(h0 − y) − 2(F/m)(distance braked), so the energy is exact; it reverses at a turning point.
   On the loop the track must push with N/m = v²/R + g cos α (α measured from the bottom). If that turns negative
   the car leaves the track and flies as a projectile until it meets the loop again.
   Mission 0: predict the speed at the bottom of a drop (prediction). Mission 1: pick the start height so the track
   pushes with zero force at the top of the loop, h = 2.5R (command). Mission 2: pick the brake run length so the car
   stops at the platform, d = mgh/F (command). coasterNewMission redraws until every wrong choice misses by 2.5 tolerances. */
const COASTER_MISSIONS = ["Bottom speed", "Make the loop", "Brake run"],
  COASTER_G = 10,
  COASTER_V0 = 0.4;
function coasterTrack() {
  const pts = [];
  let L = 0;
  const add = (x, y, lp) => {
    const q = pts[pts.length - 1];
    if (q) {
      const d = Math.hypot(x - q.x, y - q.y);
      if (d < 1e-9) return;
      L += d;
    }
    pts.push(Object.assign({ x, y, s: L }, lp || {}));
  };
  const T = {
    pts,
    get L() {
      return L;
    },
    line(x0, y0, x1, y1) {
      const n = Math.max(2, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 0.2));
      for (let i = 0; i <= n; i++) add(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n);
      return T;
    },
    /* a smooth S curve from (x0,y0) to (x1,y1), flat at both ends */
    hill(x0, y0, x1, y1) {
      const n = Math.max(8, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 0.15));
      for (let i = 0; i <= n; i++) {
        const u = i / n;
        add(x0 + (x1 - x0) * u, y0 + ((y1 - y0) * (1 - Math.cos(Math.PI * u))) / 2);
      }
      return T;
    },
    /* a full vertical loop with its bottom at (cx,yb), driven counterclockwise */
    loop(cx, yb, R) {
      const n = Math.ceil((2 * Math.PI * R) / 0.15);
      for (let i = 0; i <= n; i++) {
        const a = (2 * Math.PI * i) / n;
        add(cx + R * Math.sin(a), yb + R * (1 - Math.cos(a)), { lp: { cx, cy: yb + R, R, a } });
      }
      return T;
    },
    at(s) {
      s = Math.max(0, Math.min(L, s));
      let lo = 0,
        hi = pts.length - 1;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (pts[mid].s <= s) lo = mid;
        else hi = mid;
      }
      const a = pts[lo],
        b = pts[hi],
        u = b.s > a.s ? (s - a.s) / (b.s - a.s) : 0;
      return {
        x: a.x + (b.x - a.x) * u,
        y: a.y + (b.y - a.y) * u,
        ang: Math.atan2(b.y - a.y, b.x - a.x),
        lp: a.lp && b.lp ? { cx: a.lp.cx, cy: a.lp.cy, R: a.lp.R, a: a.lp.a + (b.lp.a - a.lp.a) * u } : null,
      };
    },
  };
  return T;
}
/* runs the car from s0 and returns frames every 0.02 s of ride time */
function coasterRun(tr, o) {
  const g = COASTER_G,
    F = o.F || 0,
    frames = [];
  let s = o.s0 || 0,
    dir = 1,
    brk = 0,
    t = 0,
    end = "end",
    fly = null,
    N = null,
    turnY = null,
    leftAt = null,
    stopS = null,
    exitV = null;
  const v2 = (s, b) => COASTER_V0 * COASTER_V0 + 2 * g * (o.h0 - tr.at(s).y) - ((2 * F) / o.m) * b;
  const over = (a, b) => {
    if (!F) return 0;
    const lo = Math.min(a, b),
      hi = Math.max(a, b);
    return Math.max(0, Math.min(hi, o.b1) - Math.max(lo, o.b0));
  };
  const push = (p, v, extra) =>
    frames.push(Object.assign({ t, x: p.x, y: p.y, ang: p.ang, v, brk, N: null }, extra || {}));
  const dt = 0.005;
  for (let k = 0; k < 12000; k++) {
    const p = tr.at(s),
      v = Math.sqrt(Math.max(0, v2(s, brk)));
    let Nm = null;
    if (p.lp) {
      Nm = (v * v) / p.lp.R + g * Math.cos(p.lp.a);
      if (Nm < -0.02 * g && v > 0.3) {
        fly = { x: p.x, y: p.y, vx: dir * v * Math.cos(p.ang), vy: dir * v * Math.sin(p.ang), lp: p.lp };
        leftAt = p.y;
        break;
      }
    }
    if (k % 4 === 0) push(p, v, { N: Nm });
    if (p.lp && Math.abs(p.lp.a - Math.PI) < 0.03 && N == null) N = Nm;
    const ds = dir * Math.max(v, 1.2) * dt;
    let s2 = s + ds;
    if (s2 >= tr.L) {
      s = tr.L;
      end = "end";
      break;
    }
    if (s2 <= 0) {
      s = 0;
      end = "back";
      break;
    }
    const add = over(s, s2);
    if (v2(s2, brk + add) < (add > 0 ? COASTER_V0 * COASTER_V0 + 1e-9 : 0)) {
      if (add > 0) {
        /* stops in the brakes (the brake run is level); the exact spot is found below */ stopS = s;
        end = "stop";
        break;
      }
      dir = -dir;
      if (turnY == null) turnY = tr.at(s).y;
      continue;
    }
    s = s2;
    brk += add;
    t += dt;
    if (o.sEnd != null && s >= o.sEnd) {
      end = "end";
      break;
    }
    if (o.sBack != null && dir < 0 && s <= o.sBack) {
      end = "back";
      break;
    }
    if (F && exitV == null && dir > 0 && s > o.b1) exitV = v;
  }
  if (stopS != null) {
    /* exact stop point and final frames */
    /* the brakes ignore the small starting nudge, so the stop matches mgh = Fd */ const vb2 =
      2 * g * (o.h0 - tr.at(o.b0).y);
    stopS = o.b0 + vb2 / ((2 * F) / o.m);
    brk = stopS - o.b0;
    const p = tr.at(stopS);
    t += 0.02;
    push(p, 0, {});
  }
  if (fly) {
    /* projectile until it meets the loop again or the ground */
    let { x, y, vx, vy } = fly,
      ft = 0;
    for (let k = 0; k < 2000; k++) {
      const ang = Math.atan2(vy, vx);
      if (k % 4 === 0) push({ x, y, ang }, Math.hypot(vx, vy), { fly: true });
      x += vx * dt;
      y += vy * dt;
      vy -= g * dt;
      ft += dt;
      t += dt;
      if (ft > 0.08 && Math.hypot(x - fly.lp.cx, y - fly.lp.cy) >= fly.lp.R) break;
      if (y <= 0) {
        y = 0;
        break;
      }
    }
    push({ x, y, ang: Math.atan2(vy, vx) }, Math.hypot(vx, vy), { fly: true });
    end = "fell";
  }
  const last = frames[frames.length - 1];
  return { frames, tEnd: last.t, end, Ntop: N, turnY, leftAt, stopS, exitV, brk };
}
function coasterFrame(F, t) {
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
    u = b.t > a.t ? (t - a.t) / (b.t - a.t) : 0;
  let da = b.ang - a.ang;
  if (da > Math.PI) da -= 2 * Math.PI;
  if (da < -Math.PI) da += 2 * Math.PI;
  return Object.assign({}, a, {
    t,
    x: a.x + (b.x - a.x) * u,
    y: a.y + (b.y - a.y) * u,
    ang: a.ang + da * u,
    v: a.v + (b.v - a.v) * u,
    brk: a.brk + (b.brk - a.brk) * u,
    N: a.N != null && b.N != null ? a.N + (b.N - a.N) * u : null,
  });
}
/* the track for each mission; hc is the start height for mission 1, len the brake run for mission 2 */
function coasterLayout(m, c) {
  const tr = coasterTrack();
  if (m.kind === 0) {
    const L = Math.max(18, 1.2 * m.d),
      trap = L + 8;
    tr.line(-6, m.h1, 0, m.h1)
      .hill(0, m.h1, L, m.h2)
      .line(L, m.h2, L + 16, m.h2)
      .hill(L + 16, m.h2, L + 16 + 0.9 * m.d, m.h2 + 0.45 * m.d);
    return { tr, s0: 6, h0: m.h1, trapX: trap, sEnd: null, endX: L + 14 };
  }
  if (m.kind === 1) {
    const hc = c ? c.h : null,
      L = m.L,
      lx = L + 10 + m.R;
    if (hc != null) tr.line(-5, hc, 0, hc).hill(0, hc, L, 0);
    else tr.line(L - 0.01, 0, L, 0);
    tr.line(L, 0, lx, 0)
      .loop(lx, 0, m.R)
      .line(lx, 0, lx + m.R + 14, 0);
    return { tr, s0: hc != null ? 5 : 0, h0: hc == null ? 0 : hc, lx, L };
  }
  const L = Math.max(16, 1.1 * m.h),
    b0 = L + 6,
    len = c ? c.d : 0;
  tr.line(-5, m.h, 0, m.h)
    .hill(0, m.h, L, 0)
    .line(L, 0, b0 + m.dMax + 8, 0);
  return { tr, s0: 5, h0: m.h, b0, len, bump: b0 + len + 2.5, L };
}
const coasterTolerance = (m) => (m.kind === 0 ? 0.03 * m.v : m.kind === 1 ? 0.03 * m.h : Math.max(0.5, 0.03 * m.d));
function coasterQuestions(k) {
  if (k === 0) {
    const d = pickOne([15, 20, 25, 30, 35, 40, 45, 50, 60]),
      h2 = pickOne([5, 10, 15, 20]),
      h1 = d + h2,
      mass = pickOne([400, 500, 600, 700, 800]),
      v = Math.sqrt(2 * COASTER_G * d);
    const ch = [
      { v, ok: true },
      {
        v: Math.sqrt(2 * COASTER_G * h1),
        fb: `Use the drop, the change in height. The valley isn't at the ground: \\(\\Delta y = ${h1} - ${h2} = ${d}\\ \\text{m}\\).`,
      },
      {
        v: Math.sqrt(COASTER_G * d),
        fb: "From \\(mg\\Delta y = \\tfrac12mv^2\\), \\(v^2 = 2g\\Delta y\\). Don't drop the 2.",
      },
      {
        v: Math.sqrt((COASTER_G * d) / 2),
        fb: "Solving \\(mg\\Delta y = \\tfrac12mv^2\\) for \\(v^2\\) means multiplying by 2, not dividing: \\(v^2 = 2g\\Delta y\\).",
      },
    ];
    ch.forEach((c) => {
      c.t = `${oneDecimal(c.v)} m/s`;
    });
    return {
      kind: 0,
      d,
      h1,
      h2,
      mass,
      v,
      choices: dedupe(ch),
      q: `A \\(${mass}\\ \\text{kg}\\) roller coaster car starts from rest at the top of a hill \\(${h1}\\ \\text{m}\\) above the ground and rolls down into a valley \\(${h2}\\ \\text{m}\\) above the ground. Ignoring friction, how fast is it going at the speed trap in the valley? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}\\tfrac12mv^2&=mg\\,\\Delta y\\\\v&=\\sqrt{2g\\,\\Delta y}\\\\&=\\sqrt{2(10)(${h1}-${h2})}\\\\&=${oneDecimal(v)}\\ \\text{m/s}\\end{aligned}`,
      after: "The mass cancels, so a full car and an empty one reach the valley at the same speed.",
    };
  }
  if (k === 1) {
    const R = pickOne([6, 8, 10, 12, 14]),
      h = 2.5 * R;
    const ch = [
      { h, ok: true },
      {
        h: 0.5 * R,
        fb: "\\(v^2 = gR\\) at the top is right, but the top of the loop is \\(2R\\) above the ground. Add the loop's height: \\(mgh = mg(2R) + \\tfrac12m(gR)\\).",
      },
      {
        h: 2 * R,
        fb: "Just reaching the height of the top isn't enough. The car needs speed there, \\(v^2 = gR\\), or it falls away from the track before it gets to the top.",
      },
      {
        h: 3 * R,
        fb: "Kinetic energy is \\(\\tfrac12mv^2\\). Using \\(mv^2\\) gives \\(h = 3R\\): too fast, so the seat still pushes the riders with their full weight at the top.",
      },
    ];
    ch.forEach((c) => {
      c.t = `${oneDecimal(c.h)} m`;
    });
    return {
      kind: 1,
      R,
      h,
      L: Math.max(14, 3.3 * R),
      choices: dedupe(ch),
      q: `A roller coaster car starts from rest at the top of a hill and rolls down into a vertical loop with a radius of \\(${R}\\ \\text{m}\\). The designers want the track to push on the car with zero force at the very top of the loop, so the riders feel weightless there. How high should the hill be? Ignore friction.`,
      work: `\\begin{aligned}\\text{top: } mg&=\\frac{mv^2}{R}\\\\v^2&=gR\\\\mgh&=mg(2R)+\\tfrac12mv^2\\\\h&=2R+\\tfrac12R=2.5R\\\\&=2.5(${R})=${oneDecimal(h)}\\ \\text{m}\\end{aligned}`,
      after:
        "At the top, gravity alone supplies the centripetal force. Any slower and gravity pulls the car away from the track before it gets there.",
    };
  }
  const h = pickOne([10, 15, 20, 25, 30, 40]),
    mass = pickOne([400, 500, 600, 800]),
    F = pickOne([4000, 5000, 6000, 8000, 10000]),
    d = (mass * COASTER_G * h) / F;
  if (d < 8 || d > 45 || Math.abs(d * 10 - Math.round(d * 10)) > 1e-6) return null;
  const ch = [
    { d, ok: true },
    {
      d: d / 2,
      fb: "The brakes must take away all of the car's mechanical energy, \\(mgh\\), not half of it. At the bottom, \\(v^2 = 2gh\\).",
    },
    {
      d: 2 * d,
      fb: "Kinetic energy is \\(\\tfrac12mv^2 = mgh\\). Using \\(mv^2\\) doubles the distance, so the car stops well before the platform.",
    },
    { d: d / 10, fb: "Don't forget \\(g\\). The brakes do work \\(Fd\\), and it must equal the energy \\(mgh\\)." },
  ];
  ch.forEach((c) => {
    c.t = `${oneDecimal(c.d)} m`;
  });
  return {
    kind: 2,
    h,
    mass,
    F,
    d,
    dMax: 2 * d,
    choices: dedupe(ch),
    q: `A \\(${mass}\\ \\text{kg}\\) roller coaster car starts from rest at the top of a \\(${h}\\ \\text{m}\\) hill and rolls down to a level brake run. The brakes push back on it with a constant \\(${F}\\ \\text{N}\\). How long should the brake run be so the car stops right at the platform at its end? Ignore other friction and use \\(g = 10\\ \\text{m/s}^2\\).`,
    work: `\\begin{aligned}W_\\text{nc}&=\\Delta E\\\\-Fd&=0-mgh\\\\d&=\\frac{mgh}{F}\\\\&=\\frac{(${mass})(10)(${h})}{${F}}\\\\&=${oneDecimal(d)}\\ \\text{m}\\end{aligned}`,
    after: `The brakes turn all \\(${oneDecimal((mass * COASTER_G * h) / 1000)}\\ \\text{kJ}\\) of the car's mechanical energy into thermal energy.`,
  };
}
function coasterPhysics(m, c) {
  const lay = coasterLayout(m, c),
    tr = lay.tr;
  if (m.kind === 0) {
    const R = coasterRun(tr, { m: m.mass, h0: m.h1, s0: lay.s0, sEnd: null });
    /* stop the ride once the car is past the end of the valley */
    const iEnd = R.frames.findIndex((f) => f.x >= lay.endX);
    if (iEnd > 0) {
      R.frames.length = iEnd + 1;
      R.tEnd = R.frames[iEnd].t;
    }
    return Object.assign(R, {
      lay,
      aim: c.v,
      miss: Math.abs(c.v - m.v),
      hit: Math.abs(c.v - m.v) <= coasterTolerance(m),
    });
  }
  if (m.kind === 1) {
    if (!c) return Object.assign(coasterRun(tr, { m: 1, h0: 0, s0: 0 }), { lay, miss: 0, hit: false });
    const sLoop = tr.pts.find((p) => p.lp).s;
    const R = coasterRun(tr, { m: 1, h0: c.h, s0: lay.s0, sBack: sLoop - 0.5 });
    const Ntop = (2 * (c.h - 2 * m.R)) / m.R - 1;
    return Object.assign(R, {
      lay,
      aim: c.h,
      Ntop,
      miss: Math.abs(c.h - m.h),
      hit: Math.abs(c.h - m.h) <= coasterTolerance(m),
    });
  }
  const b0 = lay.b0,
    b1 = b0 + (c ? c.d : 0);
  const sOf = (x) => {
    const p = tr.pts.find((q) => q.x >= x && q.y < 1e-9 && q.x > lay.L - 1e-6);
    return p ? p.s : tr.L;
  };
  const sb0 = sOf(b0),
    sb1 = sb0 + (c ? c.d : 0),
    sBump = sb1 + 2.5;
  const R = coasterRun(tr, { m: m.mass, h0: m.h, s0: lay.s0, F: c ? m.F : 0, b0: sb0, b1: sb1, sEnd: sBump });
  const stopX = R.end === "stop" ? b0 + (R.stopS - sb0) : null,
    platX = b1;
  const miss = stopX != null ? Math.abs(stopX - platX) : Infinity;
  const vb = Math.sqrt(2 * COASTER_G * m.h),
    vExit = Math.sqrt(Math.max(0, vb * vb - 2 * (m.F / m.mass) * (c ? c.d : 0)));
  return Object.assign(R, {
    lay,
    stopX,
    platX,
    bumpX: b1 + 2.5,
    vExit,
    miss: stopX != null ? miss : 1e9,
    hit: stopX != null && miss <= coasterTolerance(m),
    bumped: stopX == null,
    short: stopX != null ? platX - stopX : 0,
  });
}
function coasterNewMission(k) {
  for (let tries = 0; tries < 500; tries++) {
    const m = coasterQuestions(k);
    if (!m || m.choices.length < 4) continue;
    const tol = coasterTolerance(m);
    if (!m.choices.every((c) => c.ok || coasterPhysics(m, c).miss >= 2.5 * tol)) continue;
    return m;
  }
}
function coasterView(m) {
  if (m.kind === 0) {
    const L = Math.max(18, 1.2 * m.d);
    return { x0: -7, x1: L + 16 + 0.9 * m.d, y0: 0, y1: Math.max(m.h1, m.h2 + 0.45 * m.d) };
  }
  if (m.kind === 1) {
    const lx = m.L + 10 + m.R;
    return { x0: -6, x1: lx + m.R + 14, y0: 0, y1: Math.max(3.05 * m.R, 2 * m.R) };
  }
  const L = Math.max(16, 1.1 * m.h);
  return { x0: -6, x1: L + 6 + m.dMax + 8, y0: 0, y1: m.h };
}
/* ---------- the minigame's pictures ----------
   A small copy of the toy. (0, 0) is where the thing stands. */
const coasterSceneArt = {
  /* the car on the rail, facing right. The arms are their own part, so they can go up on the way down. */
  car: () => {
    const t = sketch(1701),
      rider = (x, shirt, skin, hair, long) =>
        (long
          ? t.shape(
              [
                [x - 5, -17],
                [x, -20.6],
                [x + 4, -17],
                [x + 3.6, -10, 1],
                [x - 6.4, -10, 1],
              ],
              hair,
              0.8,
              0.2,
            )
          : "") +
        t.shape(
          [
            [x - 4, -8, 1],
            [x - 3.4, -12.4],
            [x + 3.4, -12.4],
            [x + 4, -8, 1],
          ],
          shirt,
          0.8,
          0.3,
        ) +
        t.shape(sketch.ring(x, -16, 4.1, 9), skin, 0.9, 0.2) +
        t.shape(
          [
            [x - 4.6, -15.4, 1],
            [x - 4, -19.4],
            [x + 0.4, -21.2],
            [x + 4.2, -18.4, 1],
            [x, -18],
            [x - 2.4, -16.6],
          ],
          hair,
          0.8,
          0.2,
        ) +
        (long
          ? t.line(
              [
                [x - 3, -19.2],
                [x + 0.4, -20.2],
                [x + 3.2, -18.9],
              ],
              1.2,
              "pink",
            )
          : "") +
        t.dot(x + 0.8, -16, 0.6) +
        t.dot(x + 3, -16, 0.6) +
        t.line(
          [
            [x + 0.8, -13.9],
            [x + 2, -13.4],
            [x + 3, -14],
          ],
          0.7,
        ),
      arm = (x, d, skin) =>
        t.line(
          [
            [x, -11],
            [x + d * 3, -15],
            [x + d * 4.4, -21],
          ],
          2.5,
        ) +
        t.line(
          [
            [x, -11],
            [x + d * 3, -15],
            [x + d * 4.4, -21],
          ],
          1.2,
          skin,
        );
    return (
      scenePart("arms", arm(-7.4, -1, "skin-brown") + arm(7.4, 1, "skin-tan"), true) +
      rider(-5, "yellow", "skin-brown", "hair-dark") +
      rider(4.6, "teal", "skin-tan", "hair-brown", true) +
      t.shape(
        [
          [-12.6, -10, 1],
          [-6, -9.2],
          [2, -9],
          [8, -9],
          [12.4, -5.6],
          [13.6, -2.2, 1],
          [-12.4, -2.2, 1],
          [-13.2, -6],
        ],
        "purple",
        1.05,
        0.6,
      ) +
      t.shape(sketch.ring(-6.6, -1.9, 2.3, 7), "metal", 0.85, 0.2) +
      t.shape(sketch.ring(6.6, -1.9, 2.3, 7), "metal", 0.85, 0.2)
    );
  },
  /* people waiting at the platform. The middle one waves. */
  people: () => {
    const t = sketch(1709),
      one = (x, h, shirt, legs, skin, hair) =>
        t.shape(
          [
            [x - 3.6, 0, 1],
            [x - 3.8, -h * 0.4, 1],
            [x + 3.8, -h * 0.4, 1],
            [x + 3.6, 0, 1],
            [x + 0.6, 0, 1],
            [x, -h * 0.3, 1],
            [x - 0.6, 0, 1],
          ],
          legs,
          0.8,
          0.2,
        ) +
        t.shape(
          [
            [x - 4.6, -h * 0.36, 1],
            [x - 4.4, -h * 0.68],
            [x, -h * 0.74],
            [x + 4.4, -h * 0.68],
            [x + 4.6, -h * 0.36, 1],
          ],
          shirt,
          0.85,
          0.3,
        ) +
        t.shape(sketch.ring(x, -h * 0.86, 4.2, 9), skin, 0.9, 0.2) +
        t.shape(
          [
            [x - 4.8, -h * 0.86, 1],
            [x - 4, -h * 0.86 - 4],
            [x, -h * 0.86 - 5.6],
            [x + 4, -h * 0.86 - 4],
            [x + 4.8, -h * 0.86, 1],
            [x, -h * 0.86 - 2.4],
          ],
          hair,
          0.8,
          0.2,
        ) +
        t.dot(x - 1.4, -h * 0.85, 0.6) +
        t.dot(x + 1.6, -h * 0.85, 0.6);
    return (
      one(-9, 27, "orange", "blue", "skin-tan", "hair-dark") +
      t.line(
        [
          [4, -14],
          [9, -19],
          [10, -25],
        ],
        2.4,
      ) +
      t.line(
        [
          [4, -14],
          [9, -19],
          [10, -25],
        ],
        1.1,
        "skin-brown",
      ) +
      one(3, 22, "pink", "tire", "skin-brown", "hair-dark")
    );
  },
  bumper: () => {
    const t = sketch(1721);
    return (
      t.line(
        [
          [0, -9],
          [2.4, -12.4],
          [4, -5.6],
          [6.4, -12.4],
          [8, -9],
        ],
        1.2,
        "ground",
      ) +
      t.shape(
        sketch.corners(
          [
            [-3.4, -15],
            [0.4, -15],
            [0.4, -3],
            [-3.4, -3],
          ],
          1.2,
        ),
        "red",
        0.95,
        0.3,
      ) +
      t.shape(
        sketch.corners(
          [
            [8, -17],
            [16, -17],
            [16, 1],
            [8, 1],
          ],
          1.2,
        ),
        "red",
        1,
        0.4,
      ) +
      t.fill(
        [
          [8.6, -11.6, 1],
          [15.6, -14, 1],
          [15.6, -9.6, 1],
          [8.6, -7.2, 1],
        ],
        "page",
        0,
      ) +
      t.line(
        sketch.corners(
          [
            [8, -17],
            [16, -17],
            [16, 1],
            [8, 1],
          ],
          1.2,
        ),
        1,
        "pen",
        true,
      )
    );
  },
  sparks: () => {
    const t = sketch(1723);
    return t.lines(
      [
        [
          [-9, 0],
          [-16, -4],
        ],
        [
          [-9, 1.4],
          [-18, 1],
        ],
        [
          [-10, -2],
          [-14, -8],
        ],
        [
          [4, 0],
          [-1, -3.6],
        ],
        [
          [4, 1.4],
          [-2, 2],
        ],
      ],
      1.4,
      "orange",
    );
  },
};
/* where things go. Meters use the same scale both ways. */
function coasterStage(W, H, m) {
  const V = coasterView(m),
    top = 78,
    bot = H - 34,
    lft = 12,
    rgt = W - [12, 20, 28][m.kind] /* room for the car, or the bumper, at the end */,
    s = Math.min((rgt - lft) / (V.x1 - V.x0), (bot - top) / (V.y1 - V.y0)),
    x0 = lft + (rgt - lft - (V.x1 - V.x0) * s) / 2;
  return { V, bot, s, X: (x) => x0 + (x - V.x0) * s, Y: (y) => bot - (y - V.y0) * s };
}
function coasterScene(W, H, F, m, c) {
  const { V, bot, s, X, Y } = coasterStage(W, H, m),
    t = sketch(1733),
    A = coasterSceneArt,
    lay = F.lay,
    pts = lay.tr.pts,
    at = (x, y, art) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${art}</g>`,
    hidden = m.kind === 1 && !c; /* no hill until one is picked */
  /* the rail: a point every 9 pixels or so is enough for the pen */
  const run = (list, gap = 9) => {
    const out = [];
    list.forEach((p, i) => {
      const q = [X(p.x), Y(p.y)],
        last = out[out.length - 1];
      if (!last || i === list.length - 1 || Math.hypot(q[0] - last[0], q[1] - last[1]) >= gap) out.push(q);
    });
    return out;
  };
  const firstLoop = pts.findIndex((p) => p.lp),
    track = pts.filter((p) => !p.lp),
    loop = pts.filter((p) => p.lp),
    rail = [];
  if (hidden)
    rail.push([
      { x: lay.L, y: 0 },
      { x: (lay.L + lay.lx) / 2, y: 0 },
      { x: lay.lx + m.R + 14, y: 0 },
    ]);
  else rail.push(track);
  /* wooden posts under the rail, with braces between the tall ones */
  let posts = "",
    braces = "",
    last = null;
  if (!hidden) {
    const tall = track.filter((p, i) => (firstLoop < 0 || i < firstLoop) && bot - Y(p.y) > 7),
      from = X(tall[0].x) + 3,
      to = X(tall[tall.length - 1].x) - (m.kind === 0 ? 3 : 0),
      n = Math.max(1, Math.round((to - from) / 30));
    for (let i = 0; i <= n; i++) {
      const x = from + ((to - from) * i) / n,
        y = Y(tall.reduce((a, b) => (Math.abs(X(b.x) - x) < Math.abs(X(a.x) - x) ? b : a)).y);
      if (bot - y < 9) continue;
      posts += t.rod(
        [
          [x, bot + 1],
          [x + 0.2, (y + bot) / 2],
          [x, y],
        ],
        "wood",
        3.7,
      );
      if (last)
        for (let y0 = Math.max(y, last[1]) + 5; y0 + 24 < bot + 6; y0 += 32) {
          const y1 = Math.min(bot - 1, y0 + 26);
          braces += t.lines(
            [
              [
                [last[0], y0],
                [x, y1],
              ],
              [
                [last[0], y1],
                [x, y0],
              ],
            ],
            0.75,
            "ground",
          );
        }
      last = [x, y];
    }
  }
  /* scenery, only where the track leaves room */
  const back =
    props.cloud(t, W * (m.kind ? 0.36 : 0.5), m.kind ? 96 : 84, 1.05) +
    props.cloud(t, W * (m.kind ? 0.8 : 0.72), m.kind ? 132 : 104, 0.8) +
    (m.kind === 0
      ? ""
      : m.kind === 1
        ? props.tree(t, X(lay.lx) - m.R * s - 26, bot, 42) +
          props.tree(t, Math.min(W - 26, X(lay.lx) + m.R * s + 30), bot, 50)
        : c && X(lay.bump) + 40 > W - 40
          ? ""
          : props.tree(t, W - 26, bot, 42)) +
    /* the lower tracks leave a lot of sky */
    (m.kind === 0 ? "" : props.balloon(t, W * 0.6, m.kind === 1 ? 168 : 172, 0.95));
  let words = "";
  if (m.kind === 0) {
    words +=
      props.board(t, X(-6) + 22, Y(m.h1 / 2), `${m.h1} m`) +
      props.board(t, X(lay.trapX), (Y(m.h2) + bot) / 2 + 3, `${m.h2} m`);
  } else if (hidden) {
    const L = X(lay.L),
      x0 = X(-5),
      y1 = Y(V.y1 * 0.6),
      n = 8;
    words +=
      t.missing(
        [
          [x0, bot, 1],
          [x0, y1, 1],
          [X(0), y1],
          ...Array.from({ length: n }, (_, i) => [
            X(0) + ((L - X(0)) * (i + 1)) / n,
            y1 + ((bot - y1) * (1 - Math.cos((Math.PI * (i + 1)) / n))) / 2,
          ]),
        ],
        false,
      ) + sceneText(Math.max(12, x0), y1 - 8, "hill height: your pick", "muted");
  } else {
    const h = m.kind === 1 ? c.h : m.h,
      low = h * s < 26; /* a very low hill has no room for the board, so it stands on top of the grass in front */
    words += props.board(t, X(-5) + 20, low ? bot + 17 : Y(h / 2), `${oneDecimal(h)} m`);
  }
  let run2 = "";
  if (m.kind === 2 && c) {
    /* the brakes: striped bars on the rail. Then the platform, where the car should stop, and a bumper behind it. */
    const x0 = X(lay.b0),
      x1 = X(lay.b0 + c.d),
      bar = sketch.corners(
        [
          [x0, bot - 3.4],
          [x1, bot - 3.4],
          [x1, bot + 4],
          [x0, bot + 4],
        ],
        1.4,
      );
    let stripes = "";
    for (let x = x0 + 4; x < x1 - 5; x += 9)
      stripes += t.fill(
        [
          [x + 2, bot - 3, 1],
          [x + 5, bot - 3, 1],
          [x + 2.6, bot + 3.6, 1],
          [x - 0.4, bot + 3.6, 1],
        ],
        "pen",
        0,
      );
    run2 = t.shape(bar, "yellow", 1, 0) + stripes + t.line(bar, 1, "pen", true);
    words += props.board(t, (x0 + x1) / 2, bot + 19, "brakes");
    posts +=
      t.line(
        [
          [x1 - 35, bot - 9],
          [x1 - 35, bot - 46],
        ],
        1.5,
        "ground",
      ) +
      props.board(t, x1 - 28, bot - 53, "platform") +
      at(x1 - 16, bot - 9, A.people()) +
      t.shape(
        sketch.corners(
          [
            [x1 - 40, bot - 9.4],
            [x1 + 14, bot - 9.4],
            [x1 + 14, bot],
            [x1 - 40, bot],
          ],
          1.4,
        ),
        "wood",
        1,
        0.4,
      ) +
      t.lines(
        [
          [
            [x1 - 24, bot - 9],
            [x1 - 24, bot],
          ],
          [
            [x1 - 6, bot - 9],
            [x1 - 6, bot],
          ],
          [
            [x1 + 5, bot - 9],
            [x1 + 5, bot],
          ],
        ],
        0.65,
      );
    run2 += at(X(lay.bump) + 17.4, bot - 1, A.bumper());
  }
  return (
    back +
    props.band(W, bot, H + 2, "turf") +
    t.line(
      [
        [-6, bot],
        [W * 0.4, bot + 0.4],
        [W * 0.75, bot - 0.3],
        [W + 6, bot],
      ],
      1.25,
    ) +
    (m.kind === 0 ? [0.06, 0.24, 0.45, 0.7, 0.9] : m.kind === 1 ? [0.3, 0.45, 0.7, 0.9] : [0.06, 0.24, 0.9])
      .map((f, i) => props.tuft(t, W * f, bot + 25 - ((i * 7) % 11)))
      .join("") +
    braces +
    posts +
    (m.kind === 0 ? props.trap(t, X(lay.trapX), Y(m.h2), 40) : "") +
    rail.map((l) => t.rod(run(l), "coral", 4.4)).join("") +
    (m.kind === 1
      ? t.rod(
          loop.length && !hidden
            ? run(loop, 8)
            : sketch.ring(X(lay.lx), Y(m.R), m.R * s, 26).concat([[X(lay.lx) + m.R * s, Y(m.R)]]),
          "teal",
          4.4,
        ) + sceneText(X(lay.lx), Y(m.R) + 4, `R = ${m.R} m`, "ink", "middle")
      : "") +
    run2 +
    words +
    (hidden ? "" : scenePart("sparks", A.sparks(), true) + scenePart("car", A.car()) + scenePart("bars")) +
    scenePart("words")
  );
}
function coasterAnimation(t, F, m) {
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    S = openScene((W, H) => coasterScene(W, H, F, m, c));
  if (!S || (m.kind === 1 && !c)) return;
  const { W, H } = S,
    { X, Y } = coasterStage(W, H, m),
    lay = F.lay,
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre,
    fr = coasterFrame(F, pre ? 0 : t),
    /* the wheels run on top of the rail, 3 pixels out from its middle */
    cx = X(fr.x) - Math.sin(fr.ang) * 3,
    cy = Y(fr.y) - Math.cos(fr.ang) * 3,
    turn = (-fr.ang * 180) / Math.PI;
  S.move("car", cx, cy, turn);
  S.show("arms", !pre && !ended && fr.v > 6);
  S.show("sparks", !pre && !ended && fr.brk > 0 && fr.v > 0.5 && fr.x < lay.b0 + (c ? c.d : 0));
  S.move("sparks", cx, cy, turn);
  /* energy bars, top right. The dashed box is the total. */
  const mass = m.kind === 1 ? 1 : m.mass,
    E0 = mass * COASTER_G * lay.h0 + 0.5 * mass * COASTER_V0 * COASTER_V0,
    bars = [
      ["U", mass * COASTER_G * fr.y, "teal"],
      ["K", 0.5 * mass * fr.v * fr.v, "coral"],
    ];
  if (m.kind === 2) bars.push(["heat", c ? m.F * fr.brk : 0, "orange"]);
  const bw = 17,
    gap = m.kind === 2 ? 14 : 12,
    bh = 40,
    by = 12;
  let bx = W - (m.kind === 2 ? 18 : 14) - bars.length * bw - (bars.length - 1) * gap,
    art = "";
  for (const [name, val, tone] of bars) {
    const h = Math.max(0, Math.min(1.05, val / E0)) * bh;
    art +=
      `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="2" fill="none" stroke="var(--art-missing)" stroke-width="1.2" stroke-dasharray="3 3"/>` +
      (h > 0.8
        ? `<rect x="${bx}" y="${(by + bh - h).toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" rx="2" fill="var(--art-${tone})" stroke="var(--art-pen)" stroke-width="1.2"/>`
        : "") +
      sceneText(bx + bw / 2, by + bh + 13, name, "muted", "middle");
    bx += bw + gap;
  }
  S.fill("bars", art);
  if (m.kind === 0) {
    const past = !pre && fr.x >= lay.trapX;
    S.fill(
      "trap",
      props.trapWords(X(lay.trapX), Y(m.h2), 40, past ? `${oneDecimal(m.v)} m/s` : "speed trap", past ? 11 : 0),
    );
  }
  let how = "";
  if (ended) {
    if (m.kind === 0) how = F.hit ? "Spot on" : `Off by ${oneDecimal(F.miss)} m/s`;
    else if (m.kind === 1)
      how = F.hit
        ? "Weightless at the top"
        : F.end === "fell"
          ? "Left the track"
          : F.end === "back"
            ? "Rolled back"
            : `N = ${oneDecimal(F.Ntop)} mg at the top`;
    else
      how = F.hit
        ? "Stopped at the platform"
        : F.bumped
          ? `Hit bumper at ${oneDecimal(F.vExit)} m/s`
          : `Stopped ${oneDecimal(F.short)} m short`;
  }
  S.fill(
    "words",
    sceneText(12, 18, `v = ${oneDecimal(fr.v)} m/s\u00a0\u00a0 y = ${oneDecimal(fr.y)} m`) +
      (c && !pre ? sceneText(12, 34, `sent: ${c.t}`, "accent") : "") +
      (how
        ? sceneText(12, 50, how, F.hit ? "good" : "bad", "start", 12)
        : m.kind === 1 && fr.N != null && !fr.fly
          ? sceneText(12, 50, `N = ${oneDecimal(fr.N / COASTER_G)} mg`)
          : ""),
  );
}
TOYS.coaster.game = {
  title: "Ride the coaster",
  intro: "The car follows energy conservation exactly. Pick right and the ride goes just as planned.",
  names: COASTER_MISSIONS,
  make: coasterNewMission,
  ms: (m) => (m.kind === 1 ? 5200 : 4600),
  sim: (m) => coasterPhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  svg: true,
  draw: coasterAnimation,
  outcome: (F, m) => {
    if (m.kind === 0)
      return F.hit
        ? `The speed trap read ${oneDecimal(m.v)} m/s, just as you said.`
        : `The speed trap read ${oneDecimal(m.v)} m/s, not ${oneDecimal(F.aim)} m/s.`;
    if (m.kind === 1) {
      if (F.hit) return "At the top of the loop the track pushed with zero force, so the riders felt weightless.";
      if (F.end === "fell")
        return `The car fell away from the track ${oneDecimal(F.leftAt)} m up the loop, before it reached the top.`;
      if (F.end === "back")
        return `The car climbed only ${oneDecimal(F.turnY)} m up the loop. That was its turning point, where all its kinetic energy had become potential energy, and it rolled back.`;
      return `It made the loop, but at the top the seat still pushed on the riders with ${oneDecimal(F.Ntop)} times their weight.`;
    }
    if (F.hit) return "The car stopped right at the platform.";
    if (F.bumped)
      return `The brake run was too short. The car left it at ${oneDecimal(F.vExit)} m/s and hit the bumper.`;
    return `The car stopped ${oneDecimal(F.short)} m before the platform. The brake run was too long.`;
  },
  right: "Spot on!",
  go: "Ride",
  pickFirst: "Pick an answer to ride",
  again: "Ride again with new numbers",
  cvLabel: "Roller coaster ride",
  notReadyTitle: "The roller coaster isn't built yet",
  notReady: "Each plant in your garden that blooms adds a part to the roller coaster. Bloom all five to ride it.",
};
