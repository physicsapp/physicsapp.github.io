/* Chapter 4: Catapult
   What you see, and where it is in this file:
   TOYS.catapult: its name, the names of its parts, and its messages
   catapultToy: the toy itself, drawn part by part as plants bloom
   catapultQuestions: the minigame's questions and answers
   catapultSceneArt, catapultScene: its pictures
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
      tHit = f.tEnd,
      yw = f.at(tHit).y,
      hit = Math.abs(c.y - yw) <= catapultTolerance(m);
    return Object.assign(f, {
      aim: c.y,
      yHit: yw,
      miss: Math.abs(c.y - yw),
      hit,
      tHit,
      /* right through the window: the clock runs on for a moment while the stone tumbles into the room */
      tEnd: tHit + (hit ? (CATAPULT_TUMBLE * tHit) / catapultFlightMs(tHit) : 0),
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
    tHit: f.tEnd,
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
/* ---------- how long it takes on screen ----------
   All in thousandths of a second. A longer flight takes longer, but everything plays faster than real life (about half the real
   time for a long throw), so the stone looks thrown and not floating. */
const CATAPULT_WINDUP = 420 /* the arm swings up before the stone leaves */,
  CATAPULT_TUMBLE = 1000; /* the stone bounces around in the room behind the window */
const catapultFlightMs = (t) => 700 + 330 * t;
const catapultMs = (F, m) => CATAPULT_WINDUP + catapultFlightMs(F.tHit) + (F.tEnd > F.tHit ? CATAPULT_TUMBLE : 0);
/* ---------- the minigame's pictures ----------
   Everything stands in one flat plane, seen exactly from the side, with the ground cut open: low ground on the left where the
   catapult stands, then a step up to the field. The field is as high as the spot where the stone leaves the arm, so the stone lands
   at the height it left from, as in the questions. In the cart mission the cart rolls on into a tunnel under the field.
   The catapult is a small copy of the toy, in parts, so the arm can swing and the wheels can roll. */
const CATAPULT_ARM = 38; /* from the bolt to the stone, in pixels, before the whole catapult is made smaller */
const catapultSceneArt = {
  /* (0, 0) is the bolt the arm turns on */
  frame: () => {
    const t = sketch(1601),
      leg = (s) => t.shape(sketch.beam([s * 17, 30], [s * 0.6, -1], 5), "clay", 1);
    return t.shape(sketch.beam([-10.6, 17.6], [10.6, 17.6], 3.6), "clay", 0.8) + leg(-1) + leg(1);
  },
  deck: () => {
    const t = sketch(1607);
    return (
      t.shape(
        [
          [-37, 27.6, 1],
          [0, 27.2],
          [37, 27.6, 1],
          [37.4, 35.4, 1],
          [0, 35.8],
          [-37.4, 35.4, 1],
        ],
        "orange",
        1.05,
      ) +
      t.lines(
        [
          [
            [-31, 31],
            [-18, 30.8],
          ],
          [
            [-6, 32.4],
            [10, 32.2],
          ],
          [
            [20, 30.6],
            [31, 30.8],
          ],
        ],
        0.6,
      )
    );
  },
  /* the arm lies flat here: the bucket end on the left, the short end on the right */
  arm: () => {
    const t = sketch(1609);
    return (
      t.shape(sketch.beam([17, 0], [-CATAPULT_ARM - 3, 0], 4.6), "wood", 1) +
      t.lines(
        [
          [
            [-31, -2.4],
            [-31.4, 2.6],
          ],
          [
            [-28.6, -2.4],
            [-29, 2.6],
          ],
        ],
        0.9,
      ) +
      t.shape(
        sketch.place(
          [
            [-9.6, -4.4, 1],
            [0, -3.4],
            [9.6, -4.4, 1],
            [8, 1.6],
            [3.6, 5],
            [-3.6, 5],
            [-8, 1.6],
          ],
          -CATAPULT_ARM,
          -2.4,
        ),
        "blue",
        1,
        0.6,
      ) +
      t.shape(sketch.ring(0, 0, 3.4, 8), "metal", 0.9, 0.3) +
      t.dot(0, 0, 0.9)
    );
  },
  weight: () => {
    const t = sketch(1613);
    return (
      t.shape(
        [
          [-8, -4, 1],
          [0, -4.4],
          [8, -4, 1],
          [8.4, 4],
          [8, 11.6, 1],
          [0, 12],
          [-8, 11.6, 1],
          [-8.4, 4],
        ],
        "tire",
        1.05,
        0.6,
      ) + t.number("4", 0, 3.8, 8, 1.2, "page")
    );
  },
  wheel: () => {
    const t = sketch(1619);
    return (
      t.shape(sketch.ring(0, 0, 9, 11), "clay", 1.05, 0.5) +
      t.shape(sketch.ring(0, 0, 5.8, 9), "wood", 0.8, 0.2) +
      t.lines(
        [0.3, 1.35, 2.4].map((a) => [
          [-5.6 * Math.cos(a), -5.6 * Math.sin(a)],
          [5.6 * Math.cos(a), 5.6 * Math.sin(a)],
        ]),
        0.85,
      ) +
      t.dot(0, 0, 1.5)
    );
  },
  stone: () => {
    const t = sketch(1621);
    return (
      t.shape(
        [
          [-5, -3.4],
          [-1, -6, 1],
          [4.4, -4.4],
          [6, 0.6, 1],
          [3, 5.4],
          [-2.6, 5.6, 1],
          [-6, 1.6],
        ],
        "metal",
        1.05,
        0.4,
      ) +
      t.lines(
        [
          [
            [1.6, -3],
            [0, -0.6],
            [1.4, 1.4],
          ],
        ],
        0.65,
      )
    );
  },
  /* the castle at the far end of the field. (0, 0) is the middle of its foot; it is 84 wide and 84 tall */
  castle: () => {
    const t = sketch(1627),
      tower = (x, w, h, roof) =>
        t.shape(
          [
            [x - w / 2, 2, 1],
            [x - w / 2, -h, 1],
            [x + w / 2, -h, 1],
            [x + w / 2, 2, 1],
          ],
          "white",
          0.95,
          0.6,
        ) +
        t.shape(
          [
            [x - w / 2 - 3.4, -h + 1, 1],
            [x, -h - w * 1.05, 1],
            [x + w / 2 + 3.4, -h + 1, 1],
          ],
          roof,
          0.95,
          0.5,
        ) +
        t.shape(
          [
            [x - 2.4, -h + 14, 1],
            [x - 2.4, -h + 8],
            [x, -h + 5.6],
            [x + 2.4, -h + 8],
            [x + 2.4, -h + 14, 1],
          ],
          "glass",
          0.7,
          0,
        );
    const wall = [
      [-28, 2, 1],
      [-28, -34, 1],
      ...[-28, -14, 0, 14].flatMap((x) => [
        [x + 1, -34, 1],
        [x + 1, -39, 1],
        [x + 8, -39, 1],
        [x + 8, -34, 1],
      ]),
      [28, -34, 1],
      [28, 2, 1],
    ];
    return (
      props.flag(t, 0, -74, 19, "yellow") +
      tower(0, 22, 58, "purple") +
      t.shape(wall, "white", 0.95, 0.6) +
      tower(-32, 17, 46, "purple") +
      tower(32, 17, 46, "purple") +
      t.shape(
        [
          [-8, 2, 1],
          [-8, -13],
          [-5, -19],
          [0, -21.4],
          [5, -19],
          [8, -13],
          [8, 2, 1],
        ],
        "clay",
        0.95,
        0.3,
      ) +
      t.lines(
        [
          [
            [0, -21],
            [0, 1],
          ],
          [
            [-7.6, -9],
            [7.6, -9],
          ],
        ],
        0.65,
      ) +
      t.lines(
        [
          [
            [-21, -26],
            [-15, -26],
          ],
          [
            [-20, -12],
            [-14, -12],
          ],
          [
            [13, -25],
            [19, -25],
          ],
          [
            [15, -10],
            [21, -10],
          ],
        ],
        0.6,
      )
    );
  },
  /* the castle wall in the window mission. (0, 0) is the foot of its left side, h its height, w how much of it shows */
  tower: (h, w) => {
    const t = sketch(1637),
      n = Math.max(3, Math.round(w / 15)),
      u = w / n,
      top = [];
    for (let i = 0; i < n; i++)
      top.push([i * u, -h - 9], [i * u + u * 0.56, -h - 9], [i * u + u * 0.56, -h], [i * u + u, -h]);
    const face = sketch.corners([[0, 5], ...top, [w, -h], [w, 5]], 1.6);
    let bricks = [];
    for (let y = 16, r = 0; y < h - 4; y += 19, r++)
      for (let x = 10 + (r % 2) * 17; x < w - 4; x += 36)
        bricks.push([
          [x, -y],
          [x + 9, -y + 0.4],
        ]);
    return (
      t.shape(face, "white", 1.15, 0.7) +
      t.line(
        [
          [0, -h],
          [w * 0.5, -h + 0.5],
          [w, -h],
        ],
        0.7,
      ) +
      t.lines(bricks, 0.65) +
      /* a banner, when there's room for it */
      (w > 165 && h > 90
        ? t.shape(
            sketch.corners(
              [
                [w - 33, -h * 0.72],
                [w - 7, -h * 0.72],
                [w - 7, -h * 0.72 + 42],
                [w - 20, -h * 0.72 + 33],
                [w - 33, -h * 0.72 + 42],
              ],
              1.4,
            ),
            "purple",
            1,
          ) +
          t.line(
            [
              [w - 37, -h * 0.72],
              [w - 3, -h * 0.72],
            ],
            1.8,
          ) +
          t.number("4", w - 20, -h * 0.72 + 17, 15, 1.7, "page")
        : "")
    );
  },
  /* the room behind the window, cut open. (0, 0) is where the middle of the window meets the outside of the wall. hh: half the
     window's height, w: how far the room goes in, up and down: from the window's middle to the ceiling and the floor */
  room: (hh, w, up, down) => {
    const t = sketch(1657),
      wall = CATAPULT_WALL,
      edge = [
        [-1, -hh, 1],
        [0, -hh, 1],
        [wall, -hh, 1],
        [wall, -up, 1],
        [w, -up, 1],
        [w, down, 1],
        [wall, down, 1],
        [wall, hh, 1],
        [0, hh, 1],
        [-1, hh, 1],
      ],
      sill = (y) =>
        t.shape(
          sketch.corners(
            [
              [-3.6, y],
              [wall + 2, y],
              [wall + 2, y + 3.4],
              [-3.6, y + 3.4],
            ],
            1,
          ),
          "wood",
          0.85,
          0.2,
        );
    return (
      `<path d="M-1.7 ${-hh}H${wall}V${-up}H${w}V${down}H${wall}V${hh}H-1.7Z" fill="var(--art-cream)"/>` +
      t.fill(
        [
          [wall + 0.6, down - 5, 1],
          [w - 0.6, down - 5, 1],
          [w - 0.6, down, 1],
          [wall + 0.6, down, 1],
        ],
        "clay",
        0,
      ) +
      t.line(
        [
          [wall, down - 5],
          [w, down - 5],
        ],
        0.8,
      ) +
      t.line(sketch.corners(edge.slice(1, -1), 1.4).slice(1, -1), 1.1) +
      /* a lamp on the ceiling, and a barrel at the back */
      (w > 40
        ? t.line(
            [
              [wall + (w - wall) * 0.42, -up],
              [wall + (w - wall) * 0.42 + 0.2, -up + 4],
            ],
            0.8,
          ) + t.shape(sketch.ring(wall + (w - wall) * 0.42, -up + 7, 3, 8), "yellow", 0.85, 0.2)
        : "") +
      t.shape(
        [
          [w - 14, down - 5, 1],
          [w - 15.6, down - 12],
          [w - 14, down - 19, 1],
          [w - 4, down - 19, 1],
          [w - 2.4, down - 12],
          [w - 4, down - 5, 1],
        ],
        "orange",
        0.95,
        0.4,
      ) +
      t.lines(
        [
          [
            [w - 15, down - 15.4],
            [w - 3, down - 15.4],
          ],
          [
            [w - 15, down - 8.6],
            [w - 3, down - 8.6],
          ],
        ],
        0.7,
      ) +
      sill(-hh - 3.4) +
      sill(hh)
    );
  },
  /* where a stone that missed the window got stuck in the wall */
  cracks: () => {
    const t = sketch(1659);
    return t.lines(
      [
        [
          [5, -3],
          [10, -7, 1],
          [11, -12],
        ],
        [
          [6, 1],
          [13, 1.6, 1],
          [17, -1.4],
        ],
        [
          [4, 5],
          [8, 9, 1],
          [8, 14],
        ],
        [
          [2, -6],
          [3.4, -12],
        ],
      ],
      0.95,
    );
  },
  guard: () => {
    const t = sketch(1663);
    return (
      t.line(
        [
          [8, 2],
          [8.4, -14],
          [8, -27],
        ],
        1.3,
        "ground",
      ) +
      t.shape(
        [
          [8, -33.4, 1],
          [10.4, -28],
          [8, -26, 1],
          [5.6, -28],
        ],
        "metal",
        0.8,
        0.2,
      ) +
      t.shape(
        [
          [-5.6, 2, 1],
          [-5, -8],
          [0, -10.6],
          [5, -8],
          [5.6, 2, 1],
        ],
        "coral",
        0.95,
        0.4,
      ) +
      t.shape(sketch.ring(0, -15, 5.2, 9), "skin-brown", 0.95, 0.2) +
      t.shape(
        [
          [-6, -15.4, 1],
          [-5, -20.4],
          [0, -23],
          [5, -20.4],
          [6, -15.4, 1],
          [0, -17],
        ],
        "metal",
        0.9,
        0.3,
      ) +
      t.dot(-2.8, -14, 0.75) +
      t.dot(0.8, -14, 0.75)
    );
  },
};
/* where things go. Meters use the same scale both ways, so the arc has its true shape. The stone leaves the arm at (0, 0). */
const CATAPULT_WALL = 8; /* how thick the wall around the window is, in pixels */
function catapultStage(W, H, m) {
  const xMax = catapultView(m).xMax,
    yTop =
      Math.max(
        catapultFlight(m.v).vy ** 2 / (2 * CATAPULT_G),
        m.kind === 1 ? Math.max(...m.choices.map((q) => q.y)) : 0,
      ) * 1.25,
    size = W < 330 ? 0.7 : 0.8,
    /* the arm lets go when it is at a right angle to 53°, the way the stone leaves */
    away = Math.atan2(6.5, CATAPULT_ARM),
    free = Math.atan2(3, 4) - away,
    r = Math.hypot(CATAPULT_ARM, 6.5) * size,
    bot = Math.round(H - 26 - 68.6 * size),
    road = bot + 68.6 * size,
    /* the middle of the stone comes down to y = 0, so the grass is a little lower */
    field = bot + (m.kind === 1 ? 0 : 4),
    lft = m.kind === 3 ? 42 : 24,
    s = Math.min((W - lft - (m.kind === 1 ? 14 : 30)) / xMax, (bot - 70) / yTop),
    flight = m.kind === 1 ? m.d / (0.6 * m.v) : catapultFlight(m.v).tLand,
    /* real seconds for one thousandth of a second on screen */
    pace = flight / catapultFlightMs(flight),
    fold = 380 * pace,
    bolt = [r * 0.8, r * 0.6];
  return {
    s,
    bot,
    field,
    lft,
    road,
    size,
    X: (x) => lft + x * s,
    Y: (y) => bot - y * s,
    free: (free * 180) / Math.PI,
    away: (away * 180) / Math.PI,
    r,
    /* the bolt, measured from where the stone leaves */
    bolt,
    /* the cart mission: how far the cart rolls before the stone leaves, and how long the arm takes to fold down for the tunnel */
    lead: m.kind === 3 ? m.u * CATAPULT_WINDUP * pace : 0,
    fold,
    /* where the step up to the field is, or the mouth of the tunnel */
    step: m.kind === 3 ? lft + bolt[0] + 53 * size + m.u * fold * s + 4 : lft + bolt[0] + 44 * size + 3,
    /* the room behind the window */
    room: (y) => {
      const hh = Math.max(8, 0.8 * s),
        w = Math.min(72, W - (lft + m.d * s) - 8),
        top = Math.max(...m.choices.map((q) => q.y)) + 4;
      return {
        hh,
        w,
        up: Math.min(hh + 13, Math.max(hh + 4, (top - y) * s - 3)),
        down: Math.min(hh + 13, Math.max(hh + 5, y * s - 1)),
      };
    },
  };
}
/* the ground, cut open: grass on top, then earth with stones in it */
function catapultGround(t, W, H, G, tunnel) {
  const { field, road, step } = G,
    grass = (x0, x1, y) => {
      const n = Math.max(3, Math.round((x1 - x0) / 15)),
        low = Array.from({ length: n + 1 }, (_, i) => [
          x1 + ((x0 - x1) * i) / n,
          y + 6 + (i % 2 ? 2.6 : 0) + t.random() * 1.6,
        ]);
      return (
        t.fill([[x0, y, 1], [x1, y, 1], ...low], "turf", 0) +
        t.line(low, 0.7) +
        t.line(
          [
            [x0, y],
            [(x0 + x1) / 2, y + 0.4],
            [x1, y],
          ],
          1.3,
        )
      );
    },
    stone = (x, y, k) =>
      t.shape(
        sketch.place(
          [
            [-6, 0],
            [-3.4, -3.6],
            [2, -4],
            [6, -1],
            [4, 3],
            [-3, 3.4],
          ],
          x,
          y,
          0,
          k,
        ),
        "white",
        0.75,
        0.3,
      ),
    earth = (d) => `<path d="${d}" fill="var(--art-seed)" opacity=".9"/>`,
    deep = road - field,
    wide = W - step;
  if (!tunnel)
    return (
      earth(`M-2 ${road}H${step}V${field}H${W + 2}V${H + 2}H-2Z`) +
      /* the step is held up by a low wall */
      t.shape(
        sketch.corners(
          [
            [step, field - 0.5],
            [step + 9, field - 0.5],
            [step + 9, road + 6],
            [step, road + 6],
          ],
          1.4,
        ),
        "white",
        1.05,
        0.4,
      ) +
      t.lines(
        [0.26, 0.5, 0.74].map((f) => [
          [step + 0.6, field + deep * f],
          [step + 8.6, field + deep * f + 0.4],
        ]),
        0.7,
      ) +
      grass(-6, step, road) +
      grass(step + 9, W + 6, field) +
      stone(step + wide * 0.3, field + deep * 0.52, 0.9) +
      stone(step + wide * 0.47, field + deep * 0.82, 0.7) +
      stone(step + wide * 0.66, field + deep * 0.46, 0.75) +
      stone(step + wide * 0.86, field + deep * 0.72, 1) +
      /* a bone somebody buried */
      t.shape(
        sketch.place(
          [
            [-9, -1.6, 1],
            [-11.4, -4],
            [-13.6, -1.4],
            [-12.6, 0],
            [-13.6, 1.6],
            [-11.4, 4],
            [-9, 1.6, 1],
            [9, 1.6, 1],
            [11.4, 4],
            [13.6, 1.6],
            [12.6, 0],
            [13.6, -1.4],
            [11.4, -4],
            [9, -1.6, 1],
          ],
          step + wide * 0.18,
          field + deep * 0.84,
          -14,
          0.72,
        ),
        "page",
        0.75,
        0,
      )
    );
  const top = road - 54 * G.size; /* the tunnel's ceiling */
  return (
    earth(`M-2 ${road}H${step}V${field}H${W + 2}V${H + 2}H-2Z`) +
    `<path d="M${step} ${top}H${W + 2}V${road}H${step}Z" fill="var(--art-soil)" opacity=".62"/>` +
    grass(-6, W + 6, road).replace(/art-turf/g, "art-seedhead") +
    /* wooden posts and beams hold up the roof */
    Array.from({ length: Math.ceil((W - step) / 62) + 1 }, (_, i) =>
      t.shape(sketch.beam([step + 3.4 + i * 62, top], [step + 3.4 + i * 62, road], 5), "wood", 0.95, 0.3),
    ).join("") +
    t.shape(sketch.beam([step - 1, top], [W + 8, top], 4.4), "wood", 0.95, 0.3) +
    t.line(
      [
        [step, top - 2],
        [step + 0.4, (top + field) / 2],
        [step, field],
      ],
      1.15,
    ) +
    grass(step, W + 6, field)
  );
}
function catapultScene(W, H, m, c) {
  const G = catapultStage(W, H, m),
    { s, field, road, step, size, X, Y } = G,
    t = sketch(1671),
    A = catapultSceneArt,
    xMax = catapultView(m).xMax,
    marks = [2, 5, 10, 20, 25, 50, 100].find((v) => v * s >= 46) || 100;
  let lines = "",
    signs = "";
  for (let g = 0; g <= xMax && X(g) < W - 20; g += marks) {
    lines += sceneLine(`M${X(g).toFixed(1)} 64V${X(g) > step ? field : road}`, "grid-line");
    signs +=
      sceneLine(`M${X(g).toFixed(1)} ${road + 8.5}v4`, "art-pen", 1.2) +
      sceneText(X(g), H - 4, `${g} m`, "art-pen", "middle", 0, "");
  }
  /* where the stone should come down: a cushion as wide as the tolerance, with a flag. Over the low ground it's on a stand. */
  const goal = (x, word) => {
    const w = Math.max(9, catapultTolerance(m) * s),
      at = X(x),
      low = at < step;
    return (
      (low
        ? t.rod(
            [
              [at, road],
              [at + 0.3, (road + field) / 2],
              [at, field + 5],
            ],
            "wood",
            4,
          )
        : "") +
      props.flag(t, at, field, 36, "yellow", at > W - 60 ? -1 : 1) +
      t.shape(
        sketch.corners(
          [
            [at - w, field - 0.4],
            [at + w, field - 0.4],
            [at + w * 0.94, field + 5.6],
            [at - w * 0.94, field + 5.6],
          ],
          1.6,
        ),
        "red",
        1,
        0.2,
      ) +
      t.fill(
        [
          [at - w * 0.36, field + 0.5, 1],
          [at + w * 0.36, field + 0.5, 1],
          [at + w * 0.34, field + 5, 1],
          [at - w * 0.34, field + 5, 1],
        ],
        "page",
        0,
      ) +
      sceneText(Math.min(Math.max(at, 26), W - 64), field - 42, word, "ink", "middle")
    );
  };
  /* the castle wall in the window mission, with a lower wall behind it when there's room */
  const wide = W - X(m.d) > 200 ? 170 : W - X(m.d),
    wallTop = m.kind === 1 ? Math.max(...m.choices.map((q) => q.y)) + 4 : 0,
    room = m.kind === 1 && c ? G.room(c.y) : null,
    sign = room && `${fmtNum(c.y)} m`;
  return (
    props.sun(t, W * (m.kind === 1 ? 0.14 : 0.86), 88, 9) +
    props.cloud(t, W * 0.3, 96, 1.15) +
    (m.kind === 1
      ? ""
      : props.cloud(t, W * 0.62, 78, 0.85) +
        t.lines(
          [
            [
              [W * 0.46, 106],
              [W * 0.46 + 4, 103],
              [W * 0.46 + 7, 106],
              [W * 0.46 + 10, 102.6],
              [W * 0.46 + 14, 105],
            ],
          ],
          0.9,
          "ground",
        )) +
    lines +
    (m.kind === 1
      ? (wide < W - X(m.d)
          ? sceneAt(X(m.d) + wide - 6, field, A.tower(wallTop * s * 0.52, W - X(m.d) - wide + 6))
          : "") +
        sceneAt(X(m.d), field, A.tower(wallTop * s, wide)) +
        sceneAt(X(m.d) + 19, Y(wallTop), A.guard()) +
        (W - X(m.d) > 86 ? sceneAt(X(m.d) + 58, Y(wallTop) - 4, props.flag(t, 0, 0, 26, "yellow")) : "")
      : /* the castle's first tower, at the end of the field */
        sceneAt(W + 4, field, A.castle())) +
    catapultGround(t, W, H, G, m.kind === 3) +
    signs +
    scenePart("dots") +
    (m.kind === 2 ? goal(m.R, "flag") : m.kind !== 1 && c ? goal(c.x, "target") : "") +
    (room
      ? sceneAt(X(m.d), Y(c.y), A.room(room.hh, room.w, room.up, room.down)) +
        (room.w + sign.length * 6.6 + 20 < wide
          ? props.board(t, X(m.d) + room.w + sign.length * 3.3 + 12, Y(c.y), sign)
          : props.board(
              t,
              X(m.d) + room.w / 2 + 2,
              Y(c.y) + (Y(c.y) + room.down + 24 < field ? room.down + 13 : -room.up - 12),
              sign,
            ))
      : "") +
    /* the catapult: its parts hang on "cat", which rolls along in the last mission */
    scenePart(
      "cat",
      (m.kind === 3
        ? scenePart(
            "wind",
            t.lines(
              [
                [
                  [-46, 20],
                  [-56, 20.4],
                ],
                [
                  [-45, 27],
                  [-62, 27.4],
                ],
                [
                  [-46, 34],
                  [-55, 34.2],
                ],
              ],
              1.1,
              "ground",
            ),
            true,
          )
        : "") +
        (m.kind === 2
          ? sceneLine(`M${-G.r / size} 0A${G.r / size} ${G.r / size} 0 0 1 ${G.r / size} 0`, "accent", 1.4, "3 4")
          : "") +
        scenePart("weight", A.weight()) +
        scenePart("arm", A.arm() + scenePart("load", sceneAt(-CATAPULT_ARM, -6.5, A.stone()))) +
        A.frame() +
        t.shape(sketch.ring(0, 0, 2.6, 7), "metal", 0.8, 0.2) +
        A.deck() +
        `<g transform="translate(-23 36)">${scenePart("wheel1", A.wheel())}</g><g transform="translate(23 36)">${scenePart("wheel2", A.wheel())}</g>` +
        (m.kind === 3
          ? ""
          : [-1, 1]
              .map((d) =>
                t.shape(
                  [
                    [d * 32, 45.6, 1],
                    [d * 43, 45.6, 1],
                    [d * 33, 38.6, 1],
                  ],
                  "wood",
                  0.85,
                  0.3,
                ),
              )
              .join("")),
    ) +
    (m.kind === 2 ? props.board(t, step + 48, field + 21, `r = ${m.r} m`) : "") +
    scenePart("hit", "", true) +
    scenePart("stone", A.stone()) +
    scenePart("words")
  );
}
/* the stone in the room behind the window: it keeps the speed it came in with, falls and bounces until it lies still.
   t: seconds since it passed the window. Gives back its place in pixels, measured from the window's middle, and how far it has rolled. */
function catapultTumble(F, G, y, t, all) {
  const { hh, w, up, down } = G.room(y),
    r = 5,
    floor = down - 5 - r,
    back = w - 15 - r,
    go = (time) => {
      let x = 0,
        h = -(F.yHit - y) * G.s,
        vx = F.vx * G.s,
        vy = -(F.vy - CATAPULT_G * F.tHit) * G.s,
        turn = 0;
      for (let u = 0; u < time; u += 0.01) {
        vy += CATAPULT_G * G.s * 0.01;
        x += vx * 0.01;
        h += vy * 0.01;
        turn += vx * 0.01;
        /* in the opening it can touch the sills, after that the ceiling and the floor */
        const inWall = x < CATAPULT_WALL,
          roof = (inWall ? -hh : -up) + r,
          low = inWall ? hh - r : floor;
        if (h < roof) [h, vy] = [roof, Math.abs(vy) * 0.3];
        if (h > low) [h, vy, vx] = [low, Math.abs(vy) > 9 ? -Math.abs(vy) * 0.34 : 0, vx * 0.9];
        if (x > back) [x, vx] = [back, -Math.abs(vx) * 0.3];
      }
      return [x, h, turn];
    },
    end = go(all),
    now = go(t),
    k = Math.max(0, (t / all - 0.7) / 0.3); /* comes to rest on the floor at the end */
  return now.map((v, i) => v + ((i === 1 ? floor : end[i]) - v) * k * k * (3 - 2 * k));
}
function catapultAnimation(t, F, m) {
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    S = openScene((W, H) => catapultScene(W, H, m, c));
  if (!S) return;
  const { W, H } = S,
    G = catapultStage(W, H, m),
    { X, Y, bolt, free, away, lead, s, size, road } = G,
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre,
    /* how long it has been playing. First the arm swings up; the stone leaves after the windup and its clock starts. */
    played = pre ? 0 : (t / F.tEnd) * catapultMs(F, m),
    air = catapultFlightMs(F.tHit),
    flew = played >= CATAPULT_WINDUP,
    clock = ended ? F.tEnd : flew ? ((played - CATAPULT_WINDUP) / air) * F.tHit : 0,
    now = Math.min(F.tHit, clock),
    p = F.at(now);
  /* the arm speeds up to the moment the stone leaves, then swings on and comes to rest. On the cart it folds down for the tunnel. */
  const low = -32,
    up = played / CATAPULT_WINDUP,
    on = Math.min(1, (played - CATAPULT_WINDUP) / 380),
    turn = flew ? free + (m.kind === 3 ? 180 - free : 72) * (1 - (1 - on) ** 2) : low + (free - low) * up ** 3,
    a = (turn * Math.PI) / 180;
  const roll = m.kind === 3 ? (flew ? m.u * now : -lead * (1 - up)) : 0;
  S.move("cat", X(roll) + bolt[0], G.bot + bolt[1], 0, size);
  S.move("arm", 0, 0, turn);
  S.move("weight", 15 * Math.cos(a), 15 * Math.sin(a));
  for (const w of ["wheel1", "wheel2"]) S.move(w, 0, 0, ((roll * s) / (9 * size)) * (180 / Math.PI));
  if (m.kind === 3) S.show("wind", !pre && !ended);
  S.show("load", !flew);
  S.show("stone", flew);
  const inside = m.kind === 1 && F.hit && clock > F.tHit;
  if (inside) {
    const [x, y, r] = catapultTumble(F, G, F.aim, clock - F.tHit, F.tEnd - F.tHit);
    S.move("stone", X(m.d) + x, Y(F.aim) + y, away + free + 330 * F.tHit + (r / 5) * 57, size);
  } else S.move("stone", X(p.x), Y(p.y), away + free + 330 * now, size);
  /* path: about 20 dots over the whole flight */
  const dt = [0.1, 0.2, 0.25, 0.5, 1].find((d) => F.tHit / d <= 20) || 1;
  let dots = "";
  if (flew)
    for (let u = 0; u <= now + 1e-9; u += dt) {
      const q = F.at(u);
      dots += `<circle cx="${X(q.x).toFixed(1)}" cy="${Y(q.y).toFixed(1)}" r="2.2" fill="var(--muted)" stroke="var(--card)" stroke-width="1"/>`;
    }
  S.fill("dots", dots);
  const hit = ended && !F.off && !(m.kind === 1 && F.hit);
  S.show("hit", hit);
  if (hit) {
    const b = sketch(1693);
    S.fill(
      "hit",
      m.kind === 1
        ? props.burst(b, 0, 0, 9, 110, 250, 5) + catapultSceneArt.cracks()
        : b.puff(-11, 2, 3.4) + b.puff(11, 2, 3.8) + props.burst(b, 0, -4, 11, 215, 325, 4),
    );
    S.move("hit", X(p.x), Y(p.y));
  }
  S.fill(
    "words",
    sceneText(
      12,
      18,
      `t = ${now.toFixed(2)} s   x = ${fmtNum(p.x)} m   y = ${fmtNum(p.y)} m`.replace(/   /g, "\u00a0\u00a0 "),
    ) +
      (c && !pre
        ? sceneText(12, 34, `sent: ${c.t}`, "accent") + sceneText(W - 12, 34, `dots every ${dt} s`, "muted", "end")
        : "") +
      (m.kind === 3 ? sceneText(W - 12, 50, `cart rolls at ${m.u} m/s →`, "muted", "end") : "") +
      (ended
        ? sceneText(
            12,
            50,
            F.hit
              ? m.kind === 1
                ? "Through the window"
                : "Bull's eye"
              : F.off
                ? "Flew right off the field"
                : `Missed by ${fmtNum(F.miss)} m`,
            F.hit ? "good" : "bad",
            "start",
            12,
          )
        : ""),
  );
}
TOYS.catapult.game = {
  title: "Fire the catapult",
  intro: "The stone follows the physics exactly. Predict right and it lands on target.",
  names: CATAPULT_MISSIONS,
  make: catapultNewMission,
  ms: (m) => catapultMs(catapultPhysics(m, m.choices[GAME.pick]), m),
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
