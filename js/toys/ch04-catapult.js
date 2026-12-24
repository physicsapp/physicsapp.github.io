/* Chapter 4: Catapult
   What you see, and where it is in this file:
   TOYS.catapult: its name, the names of its parts, and its messages
   catapultToy: the toy itself, drawn part by part as plants bloom
   catapultQuestions: the minigame's questions and answers
   catapultAnimation: the minigame's animation
   TOYS.catapult.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.catapult = {
  eyebrow: "The castle field",
  thing: "catapult",
  parts: ["base and wheels", "frame", "throwing arm", "bucket", "counterweight"],
  svg: catapultToy,
  route: "fire",
  ready: "Your catapult is ready",
  readyText: "Predict where the stone goes, then fire it.",
  go: "Go to the castle field",
  count: (n, t) => `${n} of ${t} catapult parts`,
  wait: "Each plant that blooms adds a part. When all five bloom, you can fire it.",
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. have = false gives the dashed
   outline of a part that isn't earned yet. Once all five are there, the arm swings. */
const catapultArt = {
  ground: () => {
    const t = sketch(257),
      tuft = (x) =>
        t.lines(
          [
            [
              [x, 165],
              [x - 2.6, 160.4],
            ],
            [
              [x + 1, 165],
              [x + 1.2, 158.6],
            ],
            [
              [x + 2, 165],
              [x + 5, 160.8],
            ],
          ],
          0.95,
          "leaf",
        );
    return (
      t.line(
        [
          [2, 165.4],
          [40, 164.8],
          [80, 165.7],
          [119, 165.2],
        ],
        1.15,
        "ground",
      ) +
      tuft(5) +
      tuft(58) +
      tuft(111)
    );
  },
  frame: (have) => {
    const t = sketch(263),
      left = sketch.beam([36, 138], [59, 83], 6),
      right = sketch.beam([84, 138], [61, 83], 6),
      bar = sketch.beam([43.6, 117.6], [76.4, 117.6], 5);
    if (!have)
      return (
        t.missing(
          [
            [36, 134],
            [59, 82],
          ],
          false,
        ) +
        t.missing(
          [
            [84, 134],
            [61, 82],
          ],
          false,
        ) +
        t.missing(
          [
            [43, 118],
            [77, 118],
          ],
          false,
        )
      );
    return (
      t.shape(bar, "clay", 0.95) +
      t.shape(left, "clay", 1.1) +
      t.shape(right, "clay", 1.1) +
      t.lines(
        [
          [
            [40.4, 131],
            [45.6, 118.6],
          ],
          [
            [50, 108],
            [54, 98],
          ],
          [
            [79.4, 131],
            [74.4, 119],
          ],
          [
            [70, 107.4],
            [66, 98],
          ],
        ],
        0.6,
      ) +
      t.dot(47, 117.4, 0.9) +
      t.dot(73, 117.4, 0.9)
    );
  },
  arm: (have) => {
    const t = sketch(269),
      beam = sketch.beam([103, 121.5], [22, 49], 6.4),
      on = (s, d) => [103 - 81 * s - 0.667 * d, 121.5 - 72.5 * s + 0.745 * d];
    if (!have)
      return t.missing(
        [
          [98, 117],
          [24, 51],
        ],
        false,
      );
    return (
      t.shape(beam, "wood", 1.15) +
      t.lines(
        [
          [on(0.2, -0.6), on(0.42, -0.8)],
          [on(0.62, 0.8), on(0.8, 0.6)],
        ],
        0.6,
      ) +
      /* rope around the arm, then the bolt it turns on */
      t.lines(
        [0.86, 0.885, 0.91].map((s) => [on(s, -3), on(s + 0.01, 3)]),
        1.1,
      ) +
      t.shape(sketch.ring(...on(0.53, 0), 4.6, 9), "metal", 1, 0.45) +
      t.dot(...on(0.53, 0), 1.2)
    );
  },
  bucket: (have) => {
    const t = sketch(271),
      at = (p) => sketch.place(p, 19, 47, 24),
      bowl = at([
        [12.6, -6, 1],
        [0, -4.6],
        [-12.6, -6, 1],
        [-10.6, 2.4],
        [-5, 7.4],
        [5, 7.4],
        [10.6, 2.4],
      ]);
    if (!have) return t.missing(bowl);
    return (
      t.shape(
        at([
          [8.4, -5],
          [8, -11],
          [3, -15.4],
          [-3.6, -15],
          [-8.4, -10.6],
          [-8.4, -5],
        ]),
        "metal",
        1.05,
      ) +
      t.lines(
        [
          at([
            [3.6, -11.4],
            [0.6, -9.4],
            [1.4, -6.8],
          ]),
          at([
            [-3.4, -12],
            [-5, -10.4],
          ]),
        ],
        0.65,
      ) +
      t.shape(bowl, "blue", 1.15) +
      t.line(
        at([
          [11.4, -1],
          [0, 0.6],
          [-11.4, -1],
        ]),
        0.75,
      )
    );
  },
  weight: (have) => {
    const t = sketch(277),
      box = [
        [112.4, 113.4, 1],
        [101, 112.6],
        [89.4, 113.4, 1],
        [88.6, 123],
        [89.2, 133, 1],
        [101, 133.8],
        [112.2, 133, 1],
        [113, 123],
      ];
    if (!have) return t.missing(box);
    return (
      t.shape(box, "tire", 1.2) +
      t.lines(
        [
          [
            [112, 117.4],
            [89.4, 117.2],
          ],
          [
            [112, 129.2],
            [89.6, 129.2],
          ],
        ],
        0.75,
      ) +
      [
        [109.4, 115.4],
        [92, 115.3],
        [109.4, 131.2],
        [92, 131.2],
      ]
        .map(([x, y]) => t.dot(x, y, 0.6))
        .join("") +
      /* number 4, for Chapter 4 */
      t.line(
        [
          [101.4, 119, 1],
          [97.4, 124.6, 1],
          [105, 124.4],
        ],
        1.3,
        "page",
      ) +
      t.line(
        [
          [102.8, 121.6],
          [102.6, 127.6],
        ],
        1.3,
        "page",
      )
    );
  },
  base: (have) => {
    const t = sketch(281),
      deck = [
        [8, 136, 1],
        [60, 135.4],
        [112, 136, 1],
        [112.6, 146, 1],
        [60, 146.8],
        [7.6, 146, 1],
      ],
      wheel = (x) => {
        const at = (a, d) => [x + d * Math.cos(a), 152.6 + d * Math.sin(a)];
        if (!have) return t.missing(sketch.ring(x, 152.6, 12, 11));
        return (
          t.shape(sketch.ring(x, 152.6, 12.2, 12), "clay", 1.25) +
          t.shape(sketch.ring(x, 152.6, 8, 10), "wood", 0.95, 0.5) +
          t.lines(
            Array.from({ length: 6 }, (_, k) => [at((k * Math.PI) / 3 + 0.3, 2), at((k * Math.PI) / 3 + 0.34, 7.6)]),
            0.95,
          ) +
          t.shape(sketch.ring(x, 152.6, 2.4, 7), "metal", 0.8, 0.3)
        );
      };
    if (!have) return t.missing(deck) + wheel(30) + wheel(90);
    return (
      t.shape(deck, "orange", 1.2) +
      t.lines(
        [
          [
            [14, 140.6],
            [34, 140.2],
          ],
          [
            [46, 143],
            [70, 142.6],
          ],
          [
            [80, 139.6],
            [104, 140],
          ],
        ],
        0.65,
      ) +
      t.dot(36, 138.4, 0.8) +
      t.dot(84, 138.4, 0.8) +
      wheel(30) +
      wheel(90)
    );
  },
  /* trails behind the bucket, which swings up and over to the right, the way the minigame throws */
  swing: () => {
    const t = sketch(283),
      arc = (r, from, to) =>
        Array.from({ length: 4 }, (_, i) => {
          const a = ((from + ((to - from) * i) / 3) * Math.PI) / 180;
          return [60 - r * Math.cos(a), 85 - r * Math.sin(a)];
        });
    return t.lines([arc(61, 6, 22), arc(54, -2, 19), arc(47, 5, 20)], 1, "ground");
  },
};
function catapultToy(have, label) {
  const [base, frame, arm, bucket, weight] = have;
  return toyPicture(
    [
      catapultArt.ground(),
      catapultArt.frame(frame),
      catapultArt.arm(arm),
      catapultArt.weight(weight),
      catapultArt.bucket(bucket),
      catapultArt.base(base),
      have.every(Boolean) && catapultArt.swing(),
    ],
    label,
    "-2 24 124 144",
    true,
  );
}
/* ---------- Chapter 4: catapult ----------
   Side view in meters, g = 10 m/s² as in the Ch 4 notes. The stone always leaves at about 53° (cos 0.6, sin 0.8),
   so components come out as whole numbers. Mission 0: put the target where it lands. Mission 1: put the window
   where it reaches the wall. Mission 2: pick the arm's turn time; the stone leaves at 2πr/T and must reach the flag.
   Mission 3 (4.5): the catapult rides a cart rolling toward the castle at u; the stone leaves at v relative to the cart,
   so relative to the ground v_x = 0.6v + u and v_y = 0.8v. Put the target where it lands.
   catapultNewMission redraws until every wrong choice misses by at least 2.5 times the hit tolerance. */
const CATAPULT_MISSIONS = ["Where will it land?", "Hit the window", "Spin the arm", "Fire from the cart"],
  CATAPULT_G = 10;
const catapultTolerance = (m) => (m.kind === 1 ? 0.8 : 0.04 * m.R);
function catapultFlight(v, stopX, u = 0) {
  const vx = 0.6 * v + u,
    vy = 0.8 * v,
    tLand = (2 * vy) / CATAPULT_G,
    R = vx * tLand,
    tEnd = stopX != null && stopX < R ? stopX / vx : tLand;
  return {
    vx,
    vy,
    R,
    tLand,
    tEnd,
    at: (t) => {
      const u = Math.min(t, tEnd);
      return { x: vx * u, y: Math.max(0, vy * u - 0.5 * CATAPULT_G * u * u) };
    },
  };
}
const catapultComp = (v) =>
  `v_x&=0.6(${v})=${fmtNum(0.6 * v, true)}\\ \\text{m/s}\\\\v_y&=0.8(${v})=${fmtNum(0.8 * v, true)}\\ \\text{m/s}\\\\`;
const CATAPULT_ANG = "about \\(53^\\circ\\) above level ground \\((\\cos 53^\\circ = 0.6,\\ \\sin 53^\\circ = 0.8)\\)";
function catapultQuestions(k) {
  if (k === 0) {
    const v = pickOne([15, 20, 25, 30]),
      f = catapultFlight(v),
      t = f.tLand,
      R = f.R;
    const ch = [
      { x: R, ok: true },
      {
        x: (f.vx * f.vy) / CATAPULT_G,
        fb: "That is how far it goes while rising. Coming back down takes just as long, so the whole flight lasts \\(t = 2v_y/g\\).",
      },
      {
        x: v * t,
        fb: "Only the x component of the velocity carries the stone sideways. Use \\(v_x = v\\cos\\theta\\), not the full speed.",
      },
      {
        x: f.vy * t,
        fb: "That uses the y component for the sideways motion. Sideways it moves at \\(v_x = v\\cos\\theta\\).",
      },
    ];
    ch.forEach((c) => (c.t = `${fmtNum(c.x)} m`));
    return {
      kind: 0,
      v,
      R,
      choices: dedupe(ch),
      q: `The catapult throws a stone at \\(${v}\\ \\text{m/s}\\), ${CATAPULT_ANG}. Where should you put the target? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}${catapultComp(v)}t&=\\tfrac{2v_y}{g}=\\tfrac{2(${fmtNum(f.vy, true)})}{10}=${fmtNum(t, true)}\\ \\text{s}\\\\x&=v_xt=${fmtNum(R, true)}\\ \\text{m}\\end{aligned}`,
    };
  }
  if (k === 1) {
    const v = pickOne([20, 25, 30]),
      f0 = catapultFlight(v),
      t = pickOne([1, 1.5, 2, 2.5, 3]);
    if (t >= f0.tLand - 0.3) return null;
    const d = f0.vx * t,
      y = f0.vy * t - 5 * t * t,
      t2 = d / v;
    const ch = [
      { y, ok: true },
      {
        y: f0.vy * t,
        fb: "That leaves out gravity. In t seconds the stone falls \\(\\tfrac12 gt^2\\) below a straight line path.",
      },
      { y: f0.vy * t - 10 * t * t, fb: "Gravity's drop is \\(\\tfrac12 gt^2\\), not \\(gt^2\\)." },
      {
        y: f0.vy * t2 - 5 * t2 * t2,
        fb: "The time to reach the wall comes from the x motion alone: \\(t = d/v_x\\), not \\(d/v\\).",
      },
    ];
    if (y < 3 || ch.some((c) => c.y < 0.5)) return null;
    ch.forEach((c) => (c.t = `${fmtNum(c.y)} m`));
    return {
      kind: 1,
      v,
      d,
      yTrue: y,
      R: f0.R,
      choices: dedupe(ch),
      q: `A castle wall stands \\(${fmtNum(d)}\\ \\text{m}\\) away. The stone leaves at \\(${v}\\ \\text{m/s}\\), ${CATAPULT_ANG}. How high up the wall should the open window be so the stone flies right through it? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}${catapultComp(v)}t&=\\tfrac{d}{v_x}=\\tfrac{${fmtNum(d, true)}}{${fmtNum(f0.vx, true)}}=${fmtNum(t, true)}\\ \\text{s}\\\\y&=v_yt-\\tfrac12gt^2=${fmtNum(y, true)}\\ \\text{m}\\end{aligned}`,
    };
  }
  if (k === 3) {
    const v = pickOne([15, 20, 25]),
      u = pickOne([4, 5, 6, 8]),
      f = catapultFlight(v, null, u),
      t = f.tLand,
      R = f.R,
      vF = v + u;
    const ch = [
      { x: R, ok: true },
      {
        x: 0.6 * v * t,
        fb: "The stone keeps the cart's forward speed when it leaves. Relative to the ground, add it: \\(v_x = v\\cos\\theta + u\\).",
      },
      {
        x: (0.6 * v - u) * t,
        fb: "The cart rolls toward the castle, the same way the stone is thrown, so its speed adds to \\(v_x\\) instead of taking away.",
      },
      {
        x: 0.6 * vF * ((1.6 * vF) / CATAPULT_G),
        fb: "The cart moves only sideways, so it adds only to the x component. \\(v_y = v\\sin\\theta\\) stays the same, and so does the flight time.",
      },
    ];
    ch.forEach((c) => (c.t = `${fmtNum(c.x)} m`));
    return {
      kind: 3,
      v,
      u,
      R,
      choices: dedupe(ch),
      q: `The catapult sits on a cart rolling toward the castle at \\(${u}\\ \\text{m/s}\\). It throws a stone at \\(${v}\\ \\text{m/s}\\) relative to the cart, ${CATAPULT_ANG}. Where on the ground should you put the target, measured from where the stone leaves? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}v_x&=0.6(${v})+${u}=${fmtNum(f.vx, true)}\\ \\text{m/s}\\\\v_y&=0.8(${v})=${fmtNum(f.vy, true)}\\ \\text{m/s}\\\\t&=\\tfrac{2v_y}{g}=${fmtNum(t, true)}\\ \\text{s}\\\\x&=v_xt=${fmtNum(R, true)}\\ \\text{m}\\end{aligned}`,
    };
  }
  const r = pickOne([2, 2.5, 3, 4]),
    v = pickOne([15, 20, 25]),
    R = catapultFlight(v).R,
    T = (2 * Math.PI * r) / v;
  const ch = [
    { T, ok: true },
    { T: r / v, fb: "In one turn the tip goes all the way around the circle, a distance \\(2\\pi r\\), not \\(r\\)." },
    { T: (Math.PI * r) / v, fb: "\\(\\pi r\\) is only half a circle. In one full turn the tip travels \\(2\\pi r\\)." },
    {
      T: v / (2 * Math.PI * r),
      fb: "That is upside down. \\(v/(2\\pi r)\\) is the number of turns per second, the frequency, not the time for one turn.",
    },
  ];
  ch.forEach((c) => {
    c.t = `${fmtNum(c.T)} s`;
    c.speed = (2 * Math.PI * r) / c.T;
  });
  return {
    kind: 2,
    v,
    r,
    R,
    choices: dedupe(ch),
    q: `The flag is \\(${fmtNum(R)}\\ \\text{m}\\) away. To land there, the stone must leave the arm at \\(${v}\\ \\text{m/s}\\). The tip of the arm moves at a steady speed in a circle of radius \\(${r}\\ \\text{m}\\). How long should one full turn take?`,
    work: `\\begin{aligned}v&=\\tfrac{2\\pi r}{T}\\\\T&=\\tfrac{2\\pi r}{v}=\\tfrac{2\\pi(${r})}{${v}}=${fmtNum(T, true)}\\ \\text{s}\\end{aligned}`,
  };
}
function catapultPhysics(m, c) {
  if (m.kind === 1) {
    const f = catapultFlight(m.v, m.d),
      yw = f.at(f.tEnd).y;
    return Object.assign(f, {
      aim: c.y,
      yHit: yw,
      miss: Math.abs(c.y - yw),
      hit: Math.abs(c.y - yw) <= catapultTolerance(m),
    });
  }
  const f = catapultFlight(m.kind === 2 ? c.speed : m.v, null, m.kind === 3 ? m.u : 0),
    aim = m.kind === 0 || m.kind === 3 ? c.x : m.R;
  /* a very fast throw flies off the map; the animation stops once it has left */
  const xMax = catapultView(m).xMax;
  if (f.R > xMax * 1.05) f.tEnd = Math.min(f.tLand, (xMax * 1.05) / f.vx);
  return Object.assign(f, {
    aim,
    miss: Math.abs(f.R - aim),
    hit: Math.abs(f.R - aim) <= catapultTolerance(m),
    off: f.R > xMax * 1.05,
  });
}
function catapultView(m) {
  if (m.kind === 0 || m.kind === 3) return { xMax: Math.max(...m.choices.map((c) => c.x)) * 1.1 };
  if (m.kind === 1) return { xMax: m.d * 1.25 };
  return { xMax: m.R * 1.6 };
}
function catapultNewMission(k) {
  for (let tries = 0; tries < 500; tries++) {
    const m = catapultQuestions(k);
    if (!m || m.choices.length < 4) continue;
    const tol = catapultTolerance(m);
    if (!m.choices.every((c) => c.ok || catapultPhysics(m, c).miss >= 2.5 * tol)) continue;
    return m;
  }
}
function catapultAnimation(t, F, m) {
  const canvas = startCanvas();
  if (!canvas) return;
  const { ctx, W, H, col } = canvas;
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre;
  /* same scale both ways so the arc has its true shape */
  const xMax = catapultView(m).xMax,
    yTop =
      Math.max(
        catapultFlight(m.v).vy ** 2 / (2 * CATAPULT_G),
        m.kind === 1 ? Math.max(...m.choices.map((q) => q.y)) : 0,
      ) * 1.25;
  const top = 70,
    bot = H - 30,
    lft = 22,
    s = Math.min((W - lft - 14) / xMax, (bot - top) / yTop);
  const X = (x) => lft + x * s,
    Y = (y) => bot - y * s;
  ctx.font = "11px 'IBM Plex Mono', monospace";
  ctx.textBaseline = "middle";
  const st = [2, 5, 10, 20, 25, 50, 100].find((v) => v * s >= 46) || 100;
  ctx.textAlign = "center";
  for (let g = 0; g <= xMax; g += st) {
    ctx.strokeStyle = col("--grid-line");
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(X(g), top - 6);
    ctx.lineTo(X(g), bot);
    ctx.stroke();
    ctx.fillStyle = col("--muted");
    ctx.fillText(`${g} m`, X(g), bot + 14);
  }
  ctx.fillStyle = col("--leaf");
  ctx.globalAlpha = 0.25;
  ctx.fillRect(0, bot, W, H - bot);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, bot);
  ctx.lineTo(W, bot);
  ctx.stroke();
  /* the catapult (mission 3: on a cart that keeps rolling at u) */
  const cx0 = m.kind === 3 && !pre ? X(Math.min(m.u * Math.min(t, F.tEnd), xMax)) : X(0);
  ctx.fillStyle = col("--petal-6");
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.2;
  ctx.fillRect(cx0 - 12, bot - 6, 24, 5);
  ctx.strokeRect(cx0 - 12, bot - 6, 24, 5);
  /* the arm waits with its bucket up on the left, then swings over to the right as the stone leaves */
  const armAngle = ((145 - 90 * (pre ? 0 : Math.min(1, t / 0.3))) * Math.PI) / 180,
    armX = 11.5 * Math.cos(armAngle),
    armY = 11.5 * Math.sin(armAngle);
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx0 - 6, bot - 6);
  ctx.lineTo(cx0, bot - 22.5);
  ctx.lineTo(cx0 + 6, bot - 6);
  ctx.stroke();
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx0 - armX, bot - 22.5 + armY);
  ctx.lineTo(cx0 + armX, bot - 22.5 - armY);
  ctx.stroke();
  if (m.kind === 3) {
    ctx.fillStyle = col("--muted");
    ctx.fillRect(cx0 - 15, bot - 9, 30, 4);
    ctx.fillStyle = col("--ink");
    for (const w of [-9, 9]) {
      ctx.beginPath();
      ctx.arc(cx0 + w, bot - 3, 3, 0, 7);
      ctx.fill();
    }
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText(`cart rolls at ${m.u} m/s →`, W - 12, 46);
  }
  /* targets */
  const flag = (x, lab, color) => {
    const fx = X(x);
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(fx, bot);
    ctx.lineTo(fx, bot - 30);
    ctx.stroke();
    ctx.fillStyle = col(color);
    ctx.beginPath();
    ctx.moveTo(fx, bot - 30);
    ctx.lineTo(fx + 14, bot - 25);
    ctx.lineTo(fx, bot - 20);
    ctx.closePath();
    ctx.fill();
    const w = Math.max(6, catapultTolerance(m) * s);
    ctx.globalAlpha = 0.35;
    ctx.fillRect(fx - w, bot - 3, 2 * w, 6);
    ctx.globalAlpha = 1;
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "center";
    ctx.fillText(lab, Math.min(Math.max(fx, 30), W - 30), bot - 40);
  };
  if ((m.kind === 0 || m.kind === 3) && c) flag(c.x, "target", "--accent");
  if (m.kind === 2) flag(m.R, "flag", "--petal-1");
  if (m.kind === 1) {
    const wx = X(m.d),
      wh = Math.max(...m.choices.map((q) => q.y)) + 4;
    ctx.fillStyle = col("--muted");
    ctx.globalAlpha = 0.5;
    ctx.fillRect(wx, Y(wh), 12, wh * s);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.2;
    ctx.strokeRect(wx, Y(wh), 12, wh * s);
    for (let b = 0; b < 3; b++) ctx.strokeRect(wx + b * 4, Y(wh) - 5, 4, 5);
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "center";
    ctx.fillText("wall", wx + 6, Y(wh) - 14);
    if (c) {
      const hh = Math.max(8, 1.6 * s),
        wy = Y(c.y);
      ctx.fillStyle = col("--accent");
      ctx.fillRect(wx - 1, wy - hh / 2, 14, hh);
      /* to the right of the wall, clear of the stone's path */
      ctx.textAlign = "left";
      ctx.fillText("window", wx + 18, wy - 7);
      ctx.fillText(`${fmtNum(c.y)} m`, wx + 18, wy + 7);
    }
  }
  /* path: about 20 dots over the whole flight */
  const p = F.at(t),
    dt = [0.1, 0.2, 0.25, 0.5, 1].find((d) => F.tEnd / d <= 20) || 1;
  if (!pre) {
    ctx.fillStyle = col("--muted");
    for (let u = 0; u <= t + 1e-9; u += dt) {
      const q = F.at(u);
      ctx.beginPath();
      ctx.arc(X(q.x), Y(q.y), 2, 0, 7);
      ctx.fill();
    }
    ctx.fillStyle = col("--ink");
    ctx.beginPath();
    ctx.arc(X(p.x), Y(p.y), 5, 0, 7);
    ctx.fill();
  } else {
    ctx.fillStyle = col("--ink");
    ctx.beginPath();
    ctx.arc(X(0) - 8, bot - 34, 5, 0, 7);
    ctx.fill();
  }
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "left";
  ctx.fillText(`t = ${t.toFixed(2)} s   x = ${fmtNum(p.x)} m   y = ${fmtNum(p.y)} m`, 12, 14);
  if (c && !pre) {
    ctx.fillStyle = col("--accent");
    ctx.fillText(`sent: ${c.t}`, 12, 30);
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText(`dots every ${dt} s`, W - 12, 30);
    ctx.textAlign = "left";
  }
  if (ended) {
    ctx.font = "bold 12px 'IBM Plex Mono', monospace";
    ctx.fillStyle = col(F.hit ? "--good" : "--bad");
    ctx.fillText(
      F.hit
        ? m.kind === 1
          ? "Through the window"
          : "Bull's eye"
        : F.off
          ? "Flew right off the field"
          : `Missed by ${fmtNum(F.miss)} m`,
      12,
      46,
    );
    ctx.font = "11px 'IBM Plex Mono', monospace";
  }
}
TOYS.catapult.game = {
  title: "Fire the catapult",
  intro: "The stone follows the physics exactly. Predict right and it lands on target.",
  names: CATAPULT_MISSIONS,
  make: catapultNewMission,
  ms: 3400,
  sim: (m) => catapultPhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  draw: catapultAnimation,
  outcome: (F, m) =>
    m.kind === 1
      ? F.hit
        ? `It reached the wall ${fmtNum(F.yHit)} m up, right through the window.`
        : `It reached the wall ${fmtNum(F.yHit)} m up, but the window was at ${fmtNum(F.aim)} m.`
      : m.kind === 3
        ? F.hit
          ? `It landed ${fmtNum(F.R)} m away, right on the target. The cart had rolled ${fmtNum(m.u * F.tLand)} m by then.`
          : `It landed ${fmtNum(F.R)} m away, but the target was at ${fmtNum(F.aim)} m.`
        : m.kind === 0
          ? F.hit
            ? `It landed ${fmtNum(F.R)} m away, right on the target.`
            : `It landed ${fmtNum(F.R)} m away, but the target was at ${fmtNum(F.aim)} m.`
          : F.hit
            ? `The stone left at ${fmtNum(m.v)} m/s and landed on the flag.`
            : `With that turn time the tip moved at ${fmtNum(F.vx / 0.6)} m/s, so the stone landed ${fmtNum(F.R)} m away instead of ${fmtNum(m.R)} m.`,
  right: "Bull's eye!",
  go: "Fire",
  pickFirst: "Pick an answer to fire",
  again: "Fire again with new numbers",
  cvLabel: "Catapult shot",
  notReadyTitle: "Not ready to fire yet",
  notReady: "Each plant in your garden that blooms adds a part to the catapult. Bloom all five to fire it.",
};
