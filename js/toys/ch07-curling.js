/* Chapter 7: Curling
   What you see, and where it is in this file:
   TOYS.curling: its name, the names of its parts, and its messages
   curlingToy: the toy itself, drawn part by part as plants bloom
   curlingQuestions: the minigame's questions and answers
   curlingSceneArt, curlingScene: its pictures
   curlingAnimation: the minigame's animation
   TOYS.curling.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.curling = {
  eyebrow: "The curling rink",
  thing: "curling set",
  parts: ["ice sheet", "house", "stone", "broom"],
  svg: curlingToy,
  route: "curl",
  ready: "Your curling set is ready",
  readyText: "Use work and energy to plan each throw, then throw it.",
  go: "Go to the rink",
  count: (n, t) => `${n} of ${t} curling set parts`,
  wait: "Each plant that blooms adds a part. When all four bloom, you can throw a stone.",
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. have = false gives the dashed
   outline of a part that isn't earned yet. The view is from behind the stone, down the ice. Once all four are there, the
   stone slides and the broom sweeps. */
const curlingArt = {
  ice: (have) => {
    const t = sketch(359),
      top = sketch.corners(
        [
          [31, 46],
          [89, 46],
          [119, 147],
          [1, 147],
        ],
        3,
      ),
      side = sketch.corners(
        [
          [1, 147],
          [119, 147],
          [118, 155],
          [2, 155],
        ],
        1.6,
      );
    if (!have)
      return t.missing(
        sketch.corners(
          [
            [31, 46],
            [89, 46],
            [119, 147],
            [118, 155],
            [2, 155],
            [1, 147],
          ],
          3,
        ),
      );
    return (
      t.shape(side, "blue", 1.15) +
      t.shape(top, "white", 1.2) +
      /* shiny streaks */
      t.lines(
        [
          [
            [19, 104],
            [25, 84],
          ],
          [
            [14.6, 118],
            [17, 110],
          ],
          [
            [107, 136],
            [104, 125],
          ],
        ],
        1.5,
        "page",
      )
    );
  },
  house: (have) => {
    const t = sketch(367),
      ring = (r, n) => sketch.ring(60, 69, r, n, r * 0.52);
    if (!have) return t.missing(ring(28, 14)) + t.missing(ring(18, 12)) + t.missing(ring(9.4, 9));
    return (
      t.shape(ring(28, 16), "sky", 1.1) +
      t.shape(ring(19.4, 13), "page", 0.9, 0) +
      t.shape(ring(11, 11), "red", 0.95, 0.4) +
      t.shape(ring(4, 8), "page", 0.8, 0)
    );
  },
  stone: (have) => {
    const t = sketch(373),
      body = [
        [17.6, 122],
        [19.6, 114.6],
        [27, 110.6],
        [46, 109.4],
        [65, 110.6],
        [72.4, 114.6],
        [74.4, 122],
        [72.6, 130.4],
        [65, 135.4],
        [46, 137],
        [27, 135.4],
        [19.4, 130.4],
      ],
      grip = [
        [36.4, 111],
        [35.6, 104],
        [38.4, 99.6],
        [45, 98.4],
        [54, 98.6],
        [61, 100.6],
      ];
    if (!have) return t.missing(body) + t.missing(grip, false);
    return (
      t.shape(body, "metal", 1.3) +
      /* the lighter band around the middle */
      t.fill(
        [
          [18.4, 119.6, 1],
          [46, 122.4],
          [73.6, 119.6, 1],
          [73.8, 127, 1],
          [46, 130.4],
          [18.2, 127, 1],
        ],
        "white",
        0,
      ) +
      t.lines(
        [
          [
            [18.2, 119.4],
            [31, 121.6],
            [46, 122.4],
            [61, 121.6],
            [73.8, 119.4],
          ],
          [
            [18.4, 127.2],
            [31, 129.6],
            [46, 130.4],
            [61, 129.6],
            [73.6, 127.2],
          ],
        ],
        0.85,
      ) +
      t.line(body, 1.25, "pen", true) +
      [
        [25.4, 116],
        [32, 118],
        [66, 115.6],
        [58.6, 118],
        [28, 132],
        [64.4, 131.8],
        [38, 133.6],
        [54, 133.8],
      ]
        .map(([x, y]) => t.dot(x, y, 0.6))
        .join("") +
      /* the plate under the handle, then the handle */
      t.shape(sketch.ring(46, 111, 15, 11, 3.4), "yellow", 1, 0.5) +
      t.line(grip, 6.6) +
      t.line(grip, 4.3, "coral") +
      t.line(
        [
          [43, 97.4],
          [54, 97.4],
        ],
        1,
        "page",
      ) +
      /* number 7, for Chapter 7 */
      t.shape(sketch.ring(46, 126, 7.4, 10, 7), "page", 0.95, 0) +
      t.line(
        [
          [43, 122.6, 1],
          [49.2, 122.4, 1],
          [45.4, 130],
        ],
        1.4,
      )
    );
  },
  broom: (have) => {
    const t = sketch(379),
      stick = [
        [92, 104],
        [101, 67],
        [110, 30],
      ],
      head = sketch.place(
        sketch.corners(
          [
            [-13, -4],
            [13, -4],
            [14, 3.4],
            [-14, 3.4],
          ],
          2,
        ),
        91,
        107,
        7,
      );
    if (!have)
      return (
        t.missing(
          [
            [93, 100],
            [110, 30],
          ],
          false,
        ) + t.missing(head)
      );
    return (
      t.shape(
        sketch.place(
          sketch.corners(
            [
              [-13, 2],
              [13, 2],
              [12, 8],
              [-12, 8],
            ],
            1.4,
          ),
          91,
          107,
          7,
        ),
        "yellow",
        1,
      ) +
      t.lines(
        [-8, -3, 2, 7].map((x) =>
          sketch.place(
            [
              [x, 4],
              [x - 0.2, 7],
            ],
            91,
            107,
            7,
          ),
        ),
        0.7,
      ) +
      t.shape(sketch.beam(stick[0], stick[2], 4.6), "wood", 1.1) +
      t.shape(sketch.beam([106, 46.4], [110, 30], 5.8), "purple", 1.05) +
      t.shape(head, "purple", 1.15) +
      t.shape(sketch.ring(92, 102.8, 3.4, 8), "metal", 0.9, 0.4)
    );
  },
  moving: () => {
    const t = sketch(383);
    return (
      t.lines(
        [
          [
            [27, 139],
            [26, 143.4],
          ],
          [
            [40, 140.2],
            [39.6, 144.4],
          ],
          [
            [53, 140.2],
            [53.4, 144.4],
          ],
          [
            [66, 139],
            [67, 143.2],
          ],
        ],
        0.95,
      ) +
      t.lines(
        [
          [
            [80, 94],
            [76, 90],
          ],
          [
            [87, 92.6],
            [85.6, 87],
          ],
          [
            [74.6, 100.4],
            [70, 99],
          ],
        ],
        0.95,
      )
    );
  },
};
function curlingToy(have, label) {
  const [ice, house, stone, broom] = have;
  return toyPicture(
    [
      curlingArt.ice(ice),
      curlingArt.house(house),
      curlingArt.broom(broom),
      curlingArt.stone(stone),
      have.every(Boolean) && curlingArt.moving(),
    ],
    label,
    "-3 25 126 134",
    true,
  );
}
/* ---------- Chapter 7: curling ----------
   Side view of the sheet, x along the ice in meters from the release point, g = 10 m/s². A 20 kg stone glides with a
   constant friction force f, so it slows at a = f/m and stops after d = mv²/(2f) (the work energy theorem: −fd = 0 − ½mv²).
   x is to scale, the people and the stone are bigger than that. Under the ice, a K versus x graph shares the x axis.
   Mission 0 (7.1, 7.2): sweepers hold friction at f; predict how far it slides (the house goes where the student says).
   Mission 1 (7.3): pick the release speed so it stops on the button D away, friction μk.
   Mission 2 (7.4): the thrower pushes for t seconds; pick the average power so it leaves at v and reaches the button.
   The stone hits the back boards if it slides past the end of the sheet (3.66 m past the button).
   curlingNewMission redraws until every wrong choice misses by at least 2.5 tolerances. */
const CURLING_MISSIONS = ["Slide it home", "Draw to the button", "Power the throw"],
  CURLING_G = 10,
  CURLING_M = 20,
  CURLING_END = 3.66;
const curlingTolerance = (m) => Math.max(0.5, 0.03 * m.D);
function curlingQuestions(k) {
  if (k === 0) {
    const v = pickOne([2, 2.2, 2.4, 2.5, 2.6, 2.8, 3]),
      f = pickOne([2, 2.4, 2.5, 3, 3.2, 4]),
      d = (CURLING_M * v * v) / (2 * f);
    if (d < 14 || d > 34) return null;
    const ch = [
      { x: d, ok: true },
      { x: 2 * d, fb: "Kinetic energy is \\(\\tfrac12 mv^2\\). Leaving out the \\(\\tfrac12\\) doubles the distance." },
      {
        x: (CURLING_M * v) / (2 * f),
        fb: "That uses \\(mv\\), the momentum. Friction's work \\(fd\\) has to use up the kinetic energy \\(\\tfrac12 mv^2\\).",
      },
      {
        x: (v * v) / (2 * f),
        fb: "That leaves out the mass. The kinetic energy to use up is \\(\\tfrac12 mv^2\\), with \\(m = 20\\ \\text{kg}\\).",
      },
    ];
    ch.forEach((c) => {
      c.x = round3(c.x);
      c.t = `${fmtNum(c.x)} m`;
    });
    return {
      kind: 0,
      v,
      f,
      D: d,
      choices: dedupe(ch),
      q: `A \\(20\\ \\text{kg}\\) curling stone leaves the thrower's hand at \\(${v}\\ \\text{m/s}\\). The sweepers keep the friction force on it at \\(${f}\\ \\text{N}\\) the whole way. How far will it slide? Put the house there.`,
      work: `\\begin{aligned}-fd&=0-\\tfrac12mv^2\\\\d&=\\tfrac{mv^2}{2f}=\\tfrac{20(${v})^2}{2(${f})}=${fmtNum(d, true)}\\ \\text{m}\\end{aligned}`,
    };
  }
  if (k === 1) {
    const mu = pickOne([0.01, 0.012, 0.015, 0.018, 0.02]),
      D = pickOne([21, 24, 27, 30]),
      v = Math.sqrt(2 * mu * CURLING_G * D);
    const ch = [
      { v, ok: true },
      {
        v: Math.sqrt(mu * CURLING_G * D),
        fb: "Kinetic energy is \\(\\tfrac12 mv^2\\). Without the \\(\\tfrac12\\) the stone has only half the energy it needs and stops halfway.",
      },
      {
        v: Math.sqrt(2 * mu * CURLING_G),
        fb: "Friction works over the whole distance: its work is \\(\\mu_k mgD\\), so \\(D\\) belongs in the answer.",
      },
      {
        v: Math.sqrt(2 * CURLING_G * D),
        fb: "That leaves out \\(\\mu_k\\). The friction force is \\(\\mu_k mg\\), much smaller than the weight \\(mg\\) on ice.",
      },
    ];
    ch.forEach((c) => {
      c.v = round3(c.v);
      c.t = `${fmtNum(c.v)} m/s`;
    });
    return {
      kind: 1,
      mu,
      D,
      f: mu * CURLING_M * CURLING_G,
      choices: dedupe(ch),
      q: `The button (the center of the house) is \\(${D}\\ \\text{m}\\) from where the stone is let go. The coefficient of kinetic friction on this ice is \\(\\mu_k = ${mu}\\). How fast should the stone leave the hand so it stops right on the button? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}-\\mu_kmgD&=0-\\tfrac12mv^2\\\\v&=\\sqrt{2\\mu_kgD}\\\\&=\\sqrt{2(${mu})(10)(${D})}\\\\&=${fmtNum(v, true)}\\ \\text{m/s}\\end{aligned}`,
    };
  }
  const mu = pickOne([0.01, 0.012, 0.015, 0.02]),
    v = pickOne([2, 2.2, 2.4, 2.5, 2.6, 2.8]),
    t = pickOne([1.5, 2, 2.5, 3]),
    D = (v * v) / (2 * mu * CURLING_G),
    P = (CURLING_M * v * v) / (2 * t);
  if (D < 15 || D > 33) return null;
  const ch = [
    { P, ok: true },
    {
      P: 2 * P,
      fb: "Kinetic energy is \\(\\tfrac12 mv^2\\). Leaving out the \\(\\tfrac12\\) doubles the power, and the stone leaves too fast.",
    },
    {
      P: (CURLING_M * v) / t,
      fb: "\\(mv/t\\) is the average force, in newtons, not the power. Power is energy per time: \\(P = \\Delta K/t\\).",
    },
    { P: (CURLING_M * v * v * t) / 2, fb: "Power is energy divided by time, \\(P = W/t\\), not multiplied by it." },
  ];
  ch.forEach((c) => {
    c.P = round3(c.P);
    c.t = `${fmtNum(c.P)} W`;
    c.v = Math.sqrt((2 * c.P * t) / CURLING_M);
  });
  return {
    kind: 2,
    mu,
    v,
    t,
    D,
    f: mu * CURLING_M * CURLING_G,
    choices: dedupe(ch),
    q: `To stop on the button \\(${fmtNum(D)}\\ \\text{m}\\) away, the \\(20\\ \\text{kg}\\) stone must leave the hand at \\(${v}\\ \\text{m/s}\\). The thrower pushes it from rest for \\(${t}\\ \\text{s}\\). What average power should the push deliver? Ignore friction during the push.`,
    work: `\\begin{aligned}W&=\\Delta K=\\tfrac12mv^2\\\\&=\\tfrac12(20)(${v})^2=${fmtNum(P * t, true)}\\ \\text{J}\\\\P&=\\tfrac{W}{t}=\\tfrac{${fmtNum(P * t, true)}}{${t}}=${fmtNum(P, true)}\\ \\text{W}\\end{aligned}`,
  };
}
function curlingPhysics(m, c) {
  const v = m.kind === 0 ? m.v : c.v,
    a = m.f / CURLING_M,
    dStop = (v * v) / (2 * a),
    target = m.kind === 0 ? c.x : m.D,
    wall = target + CURLING_END;
  const boards = dStop > wall,
    xEnd = boards ? wall : dStop,
    tEnd = boards ? (v - Math.sqrt(v * v - 2 * a * wall)) / a : v / a;
  const at = (u) => {
    const s = Math.min(u, tEnd);
    return { x: v * s - 0.5 * a * s * s, v: Math.max(0, v - a * s) };
  };
  const miss = Math.abs(dStop - target),
    hit = !boards && miss <= curlingTolerance(m);
  return { v, a, dStop, target, wall, boards, xEnd, tEnd, at, miss, hit, house: !boards && miss <= 1.83 };
}
function curlingNewMission(k) {
  for (let tries = 0; tries < 500; tries++) {
    const m = curlingQuestions(k);
    if (!m || m.choices.length < 4) continue;
    const tol = curlingTolerance(m);
    if (!m.choices.every((c) => (c.ok ? curlingPhysics(m, c).hit : curlingPhysics(m, c).miss >= 2.5 * tol))) continue;
    return m;
  }
}
/* ---------- the minigame's pictures ----------
   Seen exactly from the side: the ice is cut open, so the rings painted under it show as stripes of color. x is to scale, and the
   graph below shares it. (0, 0) is a spot on the ice. */
const CURLING_PUSH = 380 /* thousandths of a second the thrower pushes before the stone is let go */,
  CURLING_REACH = 14; /* how far the push goes, in pixels */
/* a stone that's still going when it hits the pads is quicker than one that glides to a stop */
const curlingMs = (F) => CURLING_PUSH + Math.min(4400, 1300 + 170 * F.tEnd);
const curlingSceneArt = {
  stone: () => {
    const t = sketch(1901),
      body = [
        [-12.4, -7],
        [-11, -11.4],
        [-6, -13.2],
        [6, -13.2],
        [11, -11.4],
        [12.4, -7],
        [11, -2.4],
        [6, -0.4],
        [-6, -0.4],
        [-11, -2.4],
      ],
      grip = [
        [-5, -13.6],
        [-5.4, -17.4],
        [-3, -19],
        [5.6, -18.6],
      ];
    return (
      t.shape(body, "metal", 1.15, 0.3) +
      t.fill(
        [
          [-12, -8.6, 1],
          [12, -8.6, 1],
          [12, -4.8, 1],
          [-12, -4.8, 1],
        ],
        "white",
        0,
      ) +
      t.lines(
        [
          [
            [-12, -8.6],
            [0, -8.2],
            [12, -8.6],
          ],
          [
            [-12, -4.8],
            [0, -4.4],
            [12, -4.8],
          ],
        ],
        0.65,
      ) +
      t.line(body, 1.1, "pen", true) +
      t.line(grip, 3.8) +
      t.line(grip, 2.2, "coral")
    );
  },
  /* the thrower, down in a lunge behind the stone. The throwing arm is drawn while it moves. */
  thrower: () => {
    const t = sketch(1907),
      shoe = (x, y) =>
        t.shape(
          [
            [x - 3, y - 4, 1],
            [x + 1, y - 4.4],
            [x + 6, y - 1.6],
            [x + 5.6, y, 1],
            [x - 3.4, y, 1],
          ],
          "red",
          0.9,
          0.2,
        );
    return (
      /* the leg behind */
      t.rod(
        [
          [-37, -12],
          [-46, -7],
          [-55, -4],
        ],
        "tire",
        6,
      ) +
      sketchFlip(t, -56, -0.6) +
      /* the leg under the body */
      t.rod(
        [
          [-37, -12],
          [-25, -15, 1],
          [-28, -3],
        ],
        "tire",
        6,
      ) +
      shoe(-28, 0) +
      t.shape(
        [
          [-42.6, -13],
          [-38, -19.6],
          [-26, -31],
          [-19, -30.6],
          [-16.6, -25],
          [-22, -18.6],
          [-33, -9.4],
          [-39.6, -8.6],
        ],
        "purple",
        1.1,
        0.6,
      ) +
      t.shape(sketch.ring(-13.6, -36.6, 6.6, 11), "skin-brown", 1.05, 0.2) +
      t.shape(
        [
          [-20.4, -36, 1],
          [-20, -41.4],
          [-14, -44.4],
          [-8, -42],
          [-6.8, -38.6, 1],
          [-13, -39.8],
          [-17, -37.4],
        ],
        "hair-dark",
        0.9,
        0.2,
      ) +
      t.shape(sketch.ring(-21, -43, 3.4, 8), "hair-dark", 0.9, 0.2) +
      t.dot(-12.4, -36, 0.85) +
      t.dot(-8.8, -36, 0.85) +
      t.line(
        [
          [-12, -33.4],
          [-10.2, -32.8],
          [-8.6, -33.8],
        ],
        0.85,
      )
    );
  },
  /* from the shoulder to the hand, bent at the elbow */
  arm: (hx, hy) => {
    const t = sketch(1913),
      [sx, sy] = [-20.6, -25.6],
      d = Math.min(24, Math.hypot(hx - sx, hy - sy)),
      b = Math.sqrt(Math.max(0, 12 * 12 - (d * d) / 4)),
      e = [(sx + hx) / 2 - ((hy - sy) / d) * b, (sy + hy) / 2 + ((hx - sx) / d) * b];
    return (
      t.rod([[sx, sy], e, [hx, hy]], "purple", 5.6) + t.shape(sketch.ring(hx, hy, 2.6, 7), "skin-brown", 0.85, 0.2)
    );
  },
  /* the sweeper walks next to the stone. (0, 0) is where the stone is. down: sweeping, or just walking along with the broom up */
  sweeper: (down) => {
    const t = sketch(1931),
      leg = (n) =>
        `<g transform="translate(${n === 1 ? -9 : -5.6} -19)">${scenePart(
          "leg" + n,
          t.rod(
            [
              [0, 0],
              [0.8, 8],
              [0, 16],
            ],
            "blue",
            5,
          ) +
            t.shape(
              [
                [-2.6, 14.6, 1],
                [1, 14.6],
                [5, 17],
                [4.8, 19, 1],
                [-2.8, 19, 1],
              ],
              "yellow",
              0.85,
              0.2,
            ),
        )}</g>`,
      broom = (a, b) => {
        const turn = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
        return (
          t.shape(sketch.beam(a, b, 2.8), "wood", 0.95, 0.2) +
          t.shape(
            sketch.place(
              sketch.corners(
                [
                  [-7, -2.4],
                  [7, -2.4],
                  [7.4, 2.6],
                  [-7.4, 2.6],
                ],
                1.2,
              ),
              b[0],
              b[1],
              down ? 0 : turn - 90,
            ),
            "purple",
            0.95,
            0.2,
          )
        );
      },
      hand = (x, y, from) =>
        t.rod([from, [(from[0] + x) / 2 - 1, (from[1] + y) / 2 + 3], [x, y]], "leaf", 4.6) +
        t.shape(sketch.ring(x, y, 2.2, 7), "skin-tan", 0.8, 0.2);
    return (
      leg(1) +
      leg(2) +
      (down ? "" : scenePart("broom", broom([6, -20], [-15, -53]))) +
      t.shape(
        down
          ? [
              [-13, -20, 1],
              [-10, -29],
              [-3, -38],
              [4, -37],
              [5, -32],
              [-1, -24],
              [-2.4, -17.6, 1],
              [-12, -17, 1],
            ]
          : [
              [-12.6, -20, 1],
              [-12, -32],
              [-8, -37],
              [-3, -36.6],
              [-0.4, -32],
              [-1.6, -17.6, 1],
              [-12.4, -17.2, 1],
            ],
        "leaf",
        1.1,
        0.5,
      ) +
      (down
        ? scenePart("broom", hand(9, -29, [0, -34]) + broom([3, -38], [25, -2.6]) + hand(13.6, -21, [1, -33]))
        : hand(3.4, -24, [-4, -33])) +
      ((x, y) =>
        t.shape(sketch.ring(x, y, 6.4, 11), "skin-tan", 1.05, 0.2) +
        t.shape(
          [
            [x - 7, y - 0.6, 1],
            [x - 6.2, y - 5.4],
            [x - 1, y - 8],
            [x + 5, y - 5.6],
            [x + 6.8, y - 1.6, 1],
            [x, y - 2.6],
          ],
          "yellow",
          0.95,
          0.3,
        ) +
        t.shape(sketch.ring(x - 1, y - 8.6, 2.1, 7), "page", 0.8, 0) +
        t.dot(x + 1, y + 0.6, 0.85) +
        t.dot(x + 4.4, y + 0.6, 0.85) +
        t.line(
          [
            [x + 1, y + 3],
            [x + 2.8, y + 3.6],
            [x + 4.4, y + 2.8],
          ],
          0.85,
        ))(...(down ? [6.4, -43] : [-4.6, -43]))
    );
  },
};
/* a shoe on its toe, for the leg stretched out behind */
const sketchFlip = (t, x, y) =>
  t.shape(
    [
      [x + 3.4, y - 6, 1],
      [x + 4, y - 1.4],
      [x + 1, y, 1],
      [x - 4, y - 0.4],
      [x - 4.6, y - 2.6, 1],
      [x - 0.6, y - 5.4],
    ],
    "red",
    0.9,
    0.2,
  );
function curlingStage(W, H, m) {
  const far = m.kind === 0 ? Math.max(...m.choices.map((q) => q.x)) : m.D,
    x1 = far + CURLING_END + 0.5,
    lft = 60,
    s = (W - lft - 14) / x1;
  return { s, x1, lft, ice: 154, gTop: 206, gBot: H - 26, X: (x) => lft + x * s };
}
function curlingScene(W, H, m, F, c) {
  const { s, x1, lft, ice, gTop, gBot, X } = curlingStage(W, H, m),
    t = sketch(1949),
    A = curlingSceneArt,
    hx = m.kind === 0 ? (c ? c.x : null) : m.D,
    wall = hx == null ? null : X(hx + CURLING_END),
    end = wall == null ? W + 4 : wall + 9,
    K0 = 0.5 * CURLING_M * F.v * F.v,
    KY = (k) => gBot - (k / K0) * (gBot - gTop),
    step = [2, 5, 10, 20].find((v) => v * s >= 40) || 20,
    ticks = [];
  for (let g = 0; g <= x1 && X(g) < W - 62; g += step) ticks.push(g);
  /* people watching from behind the boards, but not where the house's sign stands */
  const fans = [
      { shirt: "yellow", skin: "skin-tan", hair: "bun", tone: "hair-brown" },
      { shirt: "teal", skin: "skin-brown", hair: "curly" },
      { shirt: "pink", skin: "skin-brown", hair: "puffs" },
      { shirt: "orange", skin: "skin-tan", hair: "cap", tone: "blue" },
      { shirt: "coral", skin: "skin-brown", hair: "short" },
    ],
    spot = hx == null ? W * 0.55 : X(hx),
    seats = [0.36, 0.5, 0.63, 0.77, 0.92].map((f) => f * W);
  const rink = [
      [-1.83, "sky"],
      [-1.22, "page"],
      [-0.61, "red"],
      [0.61, "page"],
      [1.22, "sky"],
    ],
    label = hx == null ? "house: your pick" : `${m.kind === 0 ? "house" : "button"} ${fmtNum(hx)} m`;
  return (
    /* the sign over the house, on a pole behind the boards */
    t.rod(
      [
        [spot, ice - 22],
        [spot + 0.2, 110],
        [spot, 92],
      ],
      "metal",
      3,
    ) +
    props.bullseye(t, spot, 88, 13) +
    sceneText(
      Math.min(Math.max(spot, 12 + label.length * 3.4), W - 12 - label.length * 3.4),
      70,
      label,
      "ink",
      "middle",
    ) +
    seats
      .map((x, i) =>
        Math.abs(x - spot) < 22
          ? ""
          : sceneAt(x, ice - 7 + (i % 2 ? 2.5 : 0), props.person(t, { ...fans[i], legs: false }), 0.84),
      )
      .join("") +
    /* the boards around the rink */
    t.shape(
      [
        [-6, ice - 23, 1],
        [W * 0.5, ice - 23.4],
        [W + 6, ice - 23, 1],
        [W + 6, ice + 2, 1],
        [-6, ice + 2, 1],
      ],
      "blue",
      1.1,
      0,
    ) +
    t.fill(
      [
        [-6, ice - 7, 1],
        [W + 6, ice - 7, 1],
        [W + 6, ice, 1],
        [-6, ice, 1],
      ],
      "yellow",
      0,
    ) +
    t.line(
      [
        [-6, ice - 7],
        [W * 0.4, ice - 6.7],
        [W + 6, ice - 7],
      ],
      0.7,
    ) +
    [0.44, 0.71, 0.86].map((f) => t.number("7", f * W, ice - 14.6, 9, 1.3, "page")).join("") +
    /* the floor past the end of the rink, then the ice, cut open */
    (wall == null ? "" : `<path d="M${end - 4} ${ice}H${W + 2}V${ice + 17}H${end - 4}Z" fill="var(--art-wood)"/>`) +
    `<path d="M-2 ${ice}H${end}V${ice + 17}H-2Z" fill="var(--art-white)"/>` +
    (hx == null
      ? ""
      : rink
          .map(
            ([r, tone], i) =>
              `<rect x="${X(hx + r).toFixed(1)}" y="${ice + 3.4}" width="${(((i < 4 ? rink[i + 1][0] : 1.83) - r) * s).toFixed(1)}" height="8" fill="var(--art-${tone})"/>`,
          )
          .join("") +
        sceneLine(
          `M${X(hx - 1.83).toFixed(1)} ${ice + 3.4}H${X(hx + 1.83).toFixed(1)}v8H${X(hx - 1.83).toFixed(1)}Z`,
          "art-pen",
          0.8,
        )) +
    t.line(
      [
        [-6, ice],
        [W * 0.3, ice + 0.4],
        [W * 0.7, ice - 0.3],
        [W + 6, ice],
      ],
      1.3,
    ) +
    t.line(
      [
        [-6, ice + 17],
        [W * 0.4, ice + 17.4],
        [W + 6, ice + 17],
      ],
      0.95,
    ) +
    t.lines(
      [0.2, 0.47, 0.6, 0.88].map((f, i) => [
        [f * end, ice + 14],
        [f * end + 7, ice + 13.4 - (i % 2)],
      ]),
      1.2,
      "sky",
    ) +
    /* where the stone is let go */
    sceneLine(`M${lft} ${ice + 1}v18`, "art-pen", 1.4) +
    sceneText(lft - 5, ice + 29.4, "let go", "muted", "end") +
    (wall == null
      ? ""
      : t.shape(
          sketch.corners(
            [
              [wall, ice - 21],
              [wall + 9, ice - 21],
              [wall + 9, ice + 1],
              [wall, ice + 1],
            ],
            2.6,
          ),
          "coral",
          1.1,
          0.4,
        ) +
        t.lines(
          [-14, -7].map((y) => [
            [wall + 0.6, ice + y],
            [wall + 8.4, ice + y],
          ]),
          0.7,
        )) +
    /* K against x, right under the ice */
    sceneGraph(lft, gTop, W - 14, gBot, X, KY, ticks, [0, K0], "K (J)", "x (m)") +
    (hx == null ? "" : sceneLine(`M${X(hx).toFixed(1)} ${ice + 19}V${gBot}`, "accent", 1.4, "4 3")) +
    scenePart("curve") +
    scenePart("walker", A.sweeper(m.kind === 0)) +
    sceneAt(lft, ice, A.thrower()) +
    scenePart("stone", A.stone()) +
    `<g transform="translate(${lft} ${ice})">${scenePart("arm")}</g>` +
    scenePart("bump", props.burst(t, -5, -20, 9, 200, 330, 5), true) +
    scenePart("words")
  );
}
function curlingAnimation(t, F, m) {
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    S = openScene((W, H) => curlingScene(W, H, m, F, c));
  if (!S) return;
  const { W, H } = S,
    { s, lft, ice, gTop, gBot, X } = curlingStage(W, H, m),
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre,
    /* first the push, then the stone's clock starts */
    all = curlingMs(F),
    played = pre ? 0 : (t / F.tEnd) * all,
    gone = played >= CURLING_PUSH || ended,
    now = ended ? F.tEnd : gone ? ((played - CURLING_PUSH) / (all - CURLING_PUSH)) * F.tEnd : 0,
    push = gone ? 1 : (played / CURLING_PUSH) ** 2,
    p = pre ? { x: 0, v: F.v } : F.at(now),
    /* the front of the stone touches the pads when its middle is at the wall */
    sx = X(p.x) - (F.boards ? Math.min(12, Math.max(0, X(p.x) - X(F.wall) + 12)) : 0) - CURLING_REACH * (1 - push);
  S.move("stone", sx, ice);
  S.fill("arm", curlingSceneArt.arm(gone ? 3 : sx - lft + 2, gone ? -21 : -19.4));
  /* the sweeper waits a little down the ice and walks along once the stone gets there, but never past the pads */
  const wall = GAME.pick == null && m.kind === 0 ? W * 2 : X(F.wall),
    wait = lft + 34,
    walk = wall < wait + 30 ? wall + 24 : Math.min(Math.max(wait, sx), wall - 32),
    walking = walk > wait && walk < wall - 32.5 && !ended && !pre,
    stride = walking ? 24 * Math.sin(walk / 6.5) : 0;
  S.move("walker", walk, ice);
  S.move("leg1", 0, 0, stride);
  S.move("leg2", 0, 0, -stride);
  if (m.kind === 0) S.move("broom", walking ? 2.6 * Math.sin(played / 38) : 0, 0);
  S.show("bump", F.boards && ended);
  if (F.boards && ended) S.move("bump", X(F.wall), ice);
  /* the graph so far */
  const K0 = 0.5 * CURLING_M * F.v * F.v,
    KY = (k) => gBot - (k / K0) * (gBot - gTop),
    K = 0.5 * CURLING_M * p.v * p.v,
    tip = `${X(p.x).toFixed(1)} ${KY(K).toFixed(1)}`;
  S.fill(
    "curve",
    pre
      ? ""
      : sceneLine(`M${lft} ${gTop}L${tip}`, "ink", 2.3) +
          (F.boards && ended ? sceneLine(`M${tip}V${gBot}`, "muted", 1.6, "3 3") : "") +
          `<circle cx="${X(p.x).toFixed(1)}" cy="${KY(K).toFixed(1)}" r="3" fill="var(--ink)"/>`,
  );
  S.fill(
    "words",
    sceneText(12, 18, `x = ${fmtNum(p.x)} m\u00a0\u00a0 v = ${p.v.toFixed(2)} m/s`) +
      sceneText(W - 12, 34, `friction ${fmtNum(m.f)} N`, "muted", "end") +
      (c && !pre ? sceneText(12, 34, `sent: ${c.t}`, "accent") : "") +
      (ended
        ? sceneText(
            12,
            50,
            F.hit
              ? "On the button"
              : F.boards
                ? "Through the house"
                : F.house
                  ? `In the house, ${fmtNum(F.miss)} m off`
                  : `${F.dStop < F.target ? "Short" : "Long"} by ${fmtNum(F.miss)} m`,
            F.hit ? "good" : "bad",
            "start",
            12,
          )
        : ""),
  );
}
TOYS.curling.game = {
  title: "Curl to the button",
  intro: "The stone obeys the work energy theorem exactly. Get the energy right and it stops on the button.",
  names: CURLING_MISSIONS,
  make: curlingNewMission,
  ms: (m) => curlingMs(curlingPhysics(m, m.choices[GAME.pick])),
  sim: (m) => curlingPhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  draw: curlingAnimation,
  outcome: (F, m) => {
    const how = F.boards
      ? `It was still moving at ${F.at(F.tEnd).v.toFixed(2)} m/s when it hit the back boards.`
      : `It stopped ${fmtNum(F.dStop)} m from where it was let go, ${F.hit ? "right on the button" : `${fmtNum(F.miss)} m ${F.dStop < F.target ? "short of" : "past"} the button`}.`;
    if (m.kind === 2) return `With that power the stone left at ${F.v.toFixed(2)} m/s. ${how}`;
    if (m.kind === 1) return `The stone left at ${fmtNum(F.v)} m/s. ${how}`;
    return how;
  },
  right: "On the button!",
  go: "Throw",
  pickFirst: "Pick an answer to throw",
  again: "Throw again with new numbers",
  cvLabel: "Curling sheet",
  notReadyTitle: "The curling set isn't ready yet",
  notReady: "Each plant in your garden that blooms adds a part to the curling set. Bloom all four to throw a stone.",
};
