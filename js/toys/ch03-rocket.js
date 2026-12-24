/* Chapter 3: Rocket
   What you see, and where it is in this file:
   TOYS.rocket: its name, the names of its parts, and its messages
   rocketToy: the toy itself, drawn part by part as plants bloom
   rocketQuestions: the minigame's questions and answers
   rocketSceneArt, rocketScene: its pictures
   rocketAnimation: the minigame's animation
   TOYS.rocket.game: the minigame's title and button words */
"use strict";

const ROCKET_PARTS = ["launch pad", "body", "fins", "engine", "window", "nose cone"];
/* ---------- name, parts and messages ---------- */
TOYS.rocket = {
  eyebrow: "Launch pad",
  thing: "rocket",
  parts: ROCKET_PARTS,
  svg: rocketToy,
  route: "launch",
  ready: "Your rocket is ready",
  readyText: "Predict how high it will fly, then launch it.",
  go: "Go to the launch pad",
  count: (n, t) => `${n} of ${t} rocket parts`,
  wait: "Each plant that blooms adds a part. When all six bloom, you can fly it.",
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. have = false gives the dashed
   outline of a part that isn't earned yet. Once all six are there, steam and stars. */
const rocketArt = {
  pad: (have) => {
    const t = sketch(223),
      deck = [
        [14, 161, 1],
        [60, 161.8],
        [106, 161, 1],
        [105.4, 169, 1],
        [60, 169.8],
        [14.8, 169, 1],
      ],
      legs = [
        [
          [26, 169],
          [20, 174.6],
        ],
        [
          [94, 169],
          [100, 174.6],
        ],
      ];
    if (!have) return t.missing(deck) + legs.map((l) => t.missing(l, false)).join("");
    return (
      legs.map((l) => t.rod(l, "metal", 3.4)).join("") +
      t.shape(deck, "yellow", 1.15) +
      Array.from({ length: 8 }, (_, i) =>
        t.fill(
          [
            [20 + i * 11, 161.8, 1],
            [25 + i * 11, 161.8, 1],
            [21 + i * 11, 169, 1],
            [16 + i * 11, 169, 1],
          ],
          "pen",
          0,
        ),
      ).join("") +
      t.line(deck, 1.15, "pen", true)
    );
  },
  engine: (have) => {
    const t = sketch(227),
      bell = [
        [52, 146, 1],
        [68, 146, 1],
        [70, 152],
        [74.6, 160, 1],
        [60, 161.4],
        [45.4, 160, 1],
        [50, 152],
      ];
    if (!have) return t.missing(bell);
    return (
      t.shape(bell, "metal", 1.1) +
      t.lines(
        [
          [
            [49.4, 154.6],
            [60, 156],
            [70.6, 154.6],
          ],
          [
            [56, 148.6],
            [54, 153],
          ],
          [
            [64, 148.6],
            [66, 153],
          ],
        ],
        0.7,
      )
    );
  },
  fins: (have) => {
    const t = sketch(229),
      side = (s) =>
        [
          [17, 108, 1],
          [29, 120],
          [36, 136],
          [37, 156, 1],
          [28, 148.6],
          [15, 144.6, 1],
        ].map(([x, y, k]) => [60 + s * x, y, k]);
    if (!have) return t.missing(side(-1)) + t.missing(side(1));
    return [-1, 1]
      .map(
        (s) =>
          t.shape(side(s), "teal", 1.15) +
          t.line(
            [
              [60 + s * 22, 121],
              [60 + s * 30, 133],
              [60 + s * 32, 146],
            ],
            0.7,
          ),
      )
      .join("");
  },
  body: (have) => {
    const t = sketch(233),
      tube = [
        [44.6, 60, 1],
        [42.6, 78],
        [42, 104],
        [44, 130],
        [48.4, 147.4, 1],
        [60, 148.6],
        [71.6, 147.4, 1],
        [76, 130],
        [78, 104],
        [77.4, 78],
        [75.4, 60, 1],
        [60, 61.6],
      ];
    if (!have) return t.missing(tube);
    return (
      t.shape(tube, "white", 1.25) +
      t.fill(
        [
          [42.6, 103, 1],
          [60, 105],
          [77.4, 103, 1],
          [76.6, 124, 1],
          [60, 126],
          [43.4, 124, 1],
        ],
        "coral",
        0,
      ) +
      t.lines(
        [
          [
            [42.4, 103],
            [60, 105],
            [77.6, 103],
          ],
          [
            [43.4, 124],
            [60, 126],
            [76.6, 124],
          ],
        ],
        0.8,
      ) +
      t.line(tube, 1.25, "pen", true) +
      t.lines(
        [
          [
            [46.4, 134.6],
            [60, 136.4],
            [73.6, 134.6],
          ],
        ],
        0.65,
      ) +
      [
        [48, 98],
        [72, 98.2],
        [51, 141],
        [69, 141],
      ]
        .map(([x, y]) => t.dot(x, y, 0.75))
        .join("") +
      /* number 3, for Chapter 3 */
      t.line(
        [
          [56, 109.6],
          [60.4, 107.6],
          [63.6, 110.4],
          [59.4, 114.4, 1],
          [64.2, 117],
          [61.4, 121.6],
          [55.6, 120],
        ],
        1.5,
      )
    );
  },
  window: (have) => {
    const t = sketch(239);
    if (!have) return t.missing(sketch.ring(60, 82, 10, 11));
    return (
      t.shape(sketch.ring(60, 82, 10.6, 12), "metal", 1.1, 0.5) +
      t.shape(sketch.ring(60, 82, 7, 10), "sky", 0.95, 0.4) +
      t.lines(
        [
          [
            [56.6, 83.6],
            [60, 78.6],
          ],
          [
            [59.6, 85.4],
            [62.8, 80.8],
          ],
        ],
        0.9,
        "page",
      )
    );
  },
  nose: (have) => {
    const t = sketch(241),
      cone = [
        [44.4, 60, 1],
        [46.4, 47],
        [52, 32],
        [60, 19, 1],
        [68, 32],
        [73.6, 47],
        [75.6, 60, 1],
        [60, 61.8],
      ];
    if (!have) return t.missing(cone);
    return (
      t.rod(
        [
          [60, 20],
          [60, 11],
        ],
        "metal",
        2.4,
      ) +
      t.shape(sketch.ring(60, 9.4, 2.3, 7), "yellow", 0.8, 0.35) +
      t.shape(cone, "coral", 1.25) +
      t.lines(
        [
          [
            [47, 52.4],
            [60, 54.4],
            [73, 52.4],
          ],
          [
            [53, 41.6],
            [56.4, 33.8],
          ],
        ],
        0.75,
      )
    );
  },
  ready: () => {
    const t = sketch(251),
      star = (x, y, r) =>
        t.shape(
          Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4 - Math.PI / 2,
              d = i % 2 ? r * 0.4 : r;
            return [x + d * Math.cos(a), y + d * Math.sin(a), 1];
          }),
          "yellow",
          0.75,
          0.4,
        );
    return (
      star(20, 34, 5.4) +
      star(101, 24, 4.4) +
      star(97, 74, 5) +
      star(23, 88, 3.6) +
      t.puff(35, 158, 4.6) +
      t.puff(25.4, 154.6, 3.2) +
      t.puff(86, 157.6, 5) +
      t.puff(96.6, 153.6, 3.2)
    );
  },
};
function rocketToy(have, label) {
  const [pad, body, fins, engine, porthole, nose] = have;
  return toyPicture(
    [
      rocketArt.pad(pad),
      rocketArt.engine(engine),
      rocketArt.fins(fins),
      rocketArt.body(body),
      rocketArt.window(porthole),
      rocketArt.nose(nose),
      have.every(Boolean) && rocketArt.ready(),
    ],
    label,
  );
}
const ROCKET_MISSIONS = ["Straight up", "Engine burn", "Round trip"];
function rocketQuestions(k) {
  if (k === 0) {
    const v0 = pickOne([20, 30, 40, 50]),
      h = (v0 * v0) / 20;
    return {
      kind: "height",
      value: h,
      sim: { v0, a: 0, tb: 0 },
      q: `The engine fires in one quick kick, so the rocket leaves the pad at \\(${v0}\\ \\text{m/s}\\) straight up. How high will it go? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      choices: dedupe([
        { t: fmtNum(h) + " m", ok: true },
        { t: fmtNum((v0 * v0) / 10) + " m", fb: "The 2 in \\(v_0^2 = 2g\\,y_{max}\\) is missing." },
        { t: fmtNum(v0 / 10) + " m", fb: "\\(v_0/g\\) is the time to reach the top, in seconds, not a height." },
        { t: fmtNum((v0 * v0) / 40) + " m", fb: "Divide \\(v_0^2\\) by \\(2g = 20\\), not by 40." },
      ]),
      work: `y_{max} = \\frac{v_0^2}{2g} = \\frac{(${v0})^2}{2(10)} = ${fmtNum(h, true)}\\ \\text{m}`,
    };
  }
  if (k === 1) {
    const a = pickOne([10, 20]),
      tb = pickOne([1, 2, 3]),
      hb = 0.5 * a * tb * tb,
      vb = a * tb,
      hc = (vb * vb) / 20,
      H = hb + hc;
    return {
      kind: "height",
      value: H,
      sim: { v0: 0, a, tb },
      q: `The engine burns for \\(${tb}\\ \\text{s}\\), giving the rocket a net upward acceleration of \\(${a}\\ \\text{m/s}^2\\). Then it shuts off and the rocket coasts. How high will it go? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      choices: dedupe([
        { t: fmtNum(H) + " m", ok: true },
        {
          t: fmtNum(hb) + " m",
          fb: "That's only the height when the engine shuts off. The rocket is still moving up, so it keeps coasting higher.",
        },
        { t: fmtNum(hc) + " m", fb: "That's only the coasting part. Add the height gained during the burn." },
        {
          t: fmtNum(a * tb * tb + hc) + " m",
          fb: "The burn height is \\(\\tfrac12at^2\\). The \\(\\tfrac12\\) is missing.",
        },
      ]),
      work: `\\begin{aligned}y_{burn}&=\\tfrac12at^2=\\tfrac12(${a})(${tb})^2=${fmtNum(hb, true)}\\ \\text{m},\\quad v=at=${vb}\\ \\text{m/s}\\\\ y_{coast}&=\\frac{v^2}{2g}=\\frac{(${vb})^2}{20}=${fmtNum(hc, true)}\\ \\text{m}\\\\ y_{max}&=${fmtNum(hb, true)}+${fmtNum(hc, true)}=${fmtNum(H, true)}\\ \\text{m}\\end{aligned}`,
    };
  }
  const v0 = pickOne([20, 30, 40, 50]),
    Tt = v0 / 5;
  return {
    kind: "time",
    value: Tt,
    sim: { v0, a: 0, tb: 0 },
    q: `The rocket leaves the pad at \\(${v0}\\ \\text{m/s}\\) straight up and falls back onto the pad. How long is it in the air? Use \\(g = 10\\ \\text{m/s}^2\\).`,
    choices: dedupe([
      { t: fmtNum(Tt) + " s", ok: true },
      { t: fmtNum(v0 / 10) + " s", fb: "That's only the trip up. Coming back down takes just as long." },
      {
        t: fmtNum(2 * Tt) + " s",
        fb: "That's twice too long. The time up is \\(v_0/g\\), and the whole flight is twice that.",
      },
      { t: fmtNum((v0 * v0) / 20) + " s", fb: "\\(v_0^2/2g\\) is the maximum height in meters, not a time." },
    ]),
    work: `t_{up}=\\frac{v_0}{g}=\\frac{${v0}}{10}=${fmtNum(v0 / 10, true)}\\ \\text{s},\\qquad t_{total}=2t_{up}=${fmtNum(Tt, true)}\\ \\text{s}`,
  };
}
function rocketPhysics(sim) {
  const yb = 0.5 * sim.a * sim.tb * sim.tb,
    vb = sim.tb > 0 ? sim.a * sim.tb : sim.v0;
  const tApex = sim.tb + vb / 10,
    apex = yb + (vb * vb) / 20,
    tLand = sim.tb + (vb + Math.sqrt(vb * vb + 20 * yb)) / 10;
  const at = (t) => {
    if (t < sim.tb) return { y: 0.5 * sim.a * t * t, v: sim.a * t, burn: true };
    const u = Math.min(t, tLand) - sim.tb;
    return { y: Math.max(0, yb + vb * u - 5 * u * u), v: vb - 10 * u, burn: t < sim.tb + 0.15 && sim.tb === 0 };
  };
  return { at, tApex, apex, tLand };
}
/* ---------- the minigame's pictures ----------
   The rocket is a small copy of the toy. (0, 0) is the bottom of its engine, the point whose height is measured. */
const rocketSceneArt = {
  rocket: () => {
    const t = sketch(1901),
      fin = (s) =>
        t.shape(
          [
            [6, -17, 1],
            [11.4, -11],
            [14, 1, 1],
            [9.6, -2.6],
            [5.4, -3.4, 1],
          ].map(([x, y, k]) => [s * x, y, k]),
          "teal",
          0.95,
          0.4,
        ),
      tube = [
        [-6.6, -34, 1],
        [-7.8, -25],
        [-7.6, -13],
        [-5.6, -4.8, 1],
        [0, -4.2],
        [5.6, -4.8, 1],
        [7.6, -13],
        [7.8, -25],
        [6.6, -34, 1],
        [0, -33.4],
      ];
    return (
      t.shape(
        [
          [-3.4, -5.4, 1],
          [3.4, -5.4, 1],
          [5.4, 0, 1],
          [0, 0.6],
          [-5.4, 0, 1],
        ],
        "metal",
        0.9,
        0.3,
      ) +
      fin(-1) +
      fin(1) +
      t.shape(tube, "white", 1.1, 0.4) +
      t.fill(
        [
          [-7.7, -19, 1],
          [0, -18.4],
          [7.7, -19, 1],
          [7, -9.4, 1],
          [0, -8.8],
          [-7, -9.4, 1],
        ],
        "coral",
        0,
      ) +
      t.lines(
        [
          [
            [-7.7, -19],
            [0, -18.4],
            [7.7, -19],
          ],
          [
            [-7, -9.4],
            [0, -8.8],
            [7, -9.4],
          ],
        ],
        0.65,
      ) +
      t.line(tube, 1.1, "pen", true) +
      t.shape(sketch.ring(0, -26.4, 3.9, 9), "sky", 0.95, 0.2) +
      t.shape(
        [
          [-6.8, -34, 1],
          [-5.4, -42],
          [0, -51, 1],
          [5.4, -42],
          [6.8, -34, 1],
          [0, -33.2],
        ],
        "coral",
        1.05,
        0.5,
      ) +
      t.shape(sketch.ring(0, -52.6, 1.7, 6), "yellow", 0.75, 0) +
      t.number("3", 0, -14, 6.8, 1.1)
    );
  },
  flame: () => {
    const t = sketch(1907);
    return (
      t.shape(
        [
          [-4.6, 0, 1],
          [4.6, 0, 1],
          [6, 8],
          [3, 13, 1],
          [0.4, 23, 1],
          [-2.6, 13, 1],
          [-6, 8],
        ],
        "orange",
        0.9,
        0.4,
      ) +
      t.fill(
        [
          [-2.4, 0.8, 1],
          [2.4, 0.8, 1],
          [2.6, 6],
          [0.2, 14, 1],
          [-2.6, 6],
        ],
        "yellow",
        0,
      )
    );
  },
  /* (0, 0) is the middle of the top of the pad */
  pad: () => {
    const t = sketch(1913),
      deck = [
        [-34, 0, 1],
        [0, 0.5],
        [52, 0, 1],
        [51.4, 6.4, 1],
        [0, 7],
        [-33.4, 6.4, 1],
      ];
    return (
      [-27, 10, 45].map((x) => t.shape(sketch.beam([x, 6], [x, 11.4], 7), "metal", 0.85, 0.3)).join("") +
      t.shape(deck, "yellow", 1.05, 0.5) +
      Array.from({ length: 9 }, (_, i) =>
        t.fill(
          [
            [-26 + i * 9, 0.4, 1],
            [-22 + i * 9, 0.4, 1],
            [-25 + i * 9, 6.6, 1],
            [-29 + i * 9, 6.6, 1],
          ],
          "pen",
          0,
        ),
      ).join("") +
      t.line(deck, 1.05, "pen", true)
    );
  },
  /* the tower next to the rocket. (0, 0) is the middle of its foot. */
  tower: () => {
    const t = sketch(1931),
      rungs = [-12, -24, -36, -48];
    return (
      t.lines(
        [0, ...rungs.slice(0, 3)].flatMap((y) => [
          [
            [-6, y],
            [6, y - 12],
          ],
          [
            [6, y],
            [-6, y - 12],
          ],
        ]),
        0.7,
        "ground",
      ) +
      t.rod(
        [
          [-6, 0],
          [-6, -50],
        ],
        "red",
        3,
      ) +
      t.rod(
        [
          [6, 0],
          [6, -50],
        ],
        "red",
        3,
      ) +
      t.shape(
        sketch.corners(
          [
            [-9, -54],
            [9, -54],
            [9, -49],
            [-9, -49],
          ],
          1.2,
        ),
        "white",
        0.95,
        0.3,
      ) +
      t.rod(
        [
          [0, -54],
          [0, -64],
        ],
        "metal",
        2,
      ) +
      t.shape(sketch.ring(0, -65.4, 2.1, 7), "yellow", 0.8, 0)
    );
  },
  /* the arm that holds the rocket and swings up at launch. (0, 0) is its hinge. */
  arm: () => {
    const t = sketch(1933);
    return (
      t.shape(sketch.beam([1, 0], [-11.6, 0], 3.6), "metal", 0.9, 0.3) +
      t.shape(sketch.ring(0, 0, 2.3, 7), "white", 0.8, 0)
    );
  },
  /* the control building. Its dish, the part "dish", follows the rocket. (0, 0) is the middle of its foot. */
  control: () => {
    const t = sketch(1949);
    return (
      t.shape(
        sketch.corners(
          [
            [-17, 1],
            [-17, -15],
            [17, -15],
            [17, 1],
          ],
          1.6,
        ),
        "lilac",
        1,
        0.5,
      ) +
      t.shape(
        sketch.corners(
          [
            [-19, -15],
            [19, -15],
            [19, -19],
            [-19, -19],
          ],
          1.2,
        ),
        "purple",
        0.95,
        0.3,
      ) +
      t.shape(
        sketch.corners(
          [
            [-13, -11.4],
            [3, -11.4],
            [3, -5],
            [-13, -5],
          ],
          1,
        ),
        "glass",
        0.8,
        0,
      ) +
      t.lines(
        [
          [
            [-5, -11.4],
            [-5, -5],
          ],
        ],
        0.7,
      ) +
      t.shape(
        sketch.corners(
          [
            [7, 1],
            [7, -10],
            [13, -10],
            [13, 1],
          ],
          0.8,
        ),
        "wood",
        0.8,
        0.2,
      ) +
      t.rod(
        [
          [-6, -19],
          [-6, -25],
        ],
        "metal",
        2.2,
      ) +
      `<g transform="translate(-6 -26)">${scenePart(
        "dish",
        t.lines(
          [
            [
              [0, 0],
              [8.6, 0],
            ],
          ],
          0.9,
          "ground",
        ) +
          t.shape(
            [
              [6, -7.6, 1],
              [1.4, -5],
              [-0.6, 0],
              [1.4, 5],
              [6, 7.6, 1],
              [4.4, 0],
            ],
            "white",
            0.95,
            0.3,
          ) +
          t.dot(9, 0, 1.3, "ground"),
      )}</g>`
    );
  },
  smoke: () => {
    const t = sketch(1951);
    return (
      t.puff(-17, -2, 4.6) +
      t.puff(-27, -4.4, 3.4) +
      t.puff(16, -2, 4.2) +
      t.puff(25, -5, 3) +
      t.puff(-8, 0, 3.4) +
      t.puff(8, 0.4, 3.4)
    );
  },
};
/* where things go: 0 m is the top of the launch pad, and every meter is the same number of pixels */
function rocketStage(W, H, F, m) {
  const guess = m.kind === "height" && GAME.pick != null ? parseFloat(m.choices[GAME.pick].t.replace("−", "-")) : 0,
    top = 104,
    bot = H - 44,
    top0 = Math.max(F.apex, guess || 0) * 1.03,
    step = [5, 10, 20, 25, 50, 100, 200].find((s) => top0 / s <= 5) || 200,
    max = top0;
  return { guess, bot, step, max, rx: W * 0.47, sx: W * 0.83, Y: (y) => bot - (y / max) * (bot - top) };
}
function rocketScene(W, H, F, m) {
  const { guess, bot, step, max, rx, Y } = rocketStage(W, H, F, m),
    t = sketch(1973),
    A = rocketSceneArt,
    floor = bot + 11;
  let scale = "";
  for (let y = 0; y <= max + 1e-9; y += step)
    scale +=
      (y ? sceneLine(`M46 ${Y(y).toFixed(1)}H${W - 10}`, "grid-line") : "") +
      sceneText(40, Y(y) + 4, `${y} m`, "muted", "end");
  return (
    props.sun(t, W - 26, 76, 8) +
    props.cloud(t, W * 0.27, 78, 1) +
    props.cloud(t, W * 0.68, 142, 1.2) +
    props.cloud(t, W * 0.3, 176, 0.85) +
    props.tree(t, W * 0.69, floor + 1, 30) +
    props.bush(t, W * 0.77, floor + 1, 0.8) +
    props.tree(t, W * 0.94, floor + 1, 36) +
    scale +
    props.band(W, floor, H + 2, "turf") +
    t.line(
      [
        [-6, floor],
        [W * 0.35, floor + 0.4],
        [W * 0.7, floor - 0.4],
        [W + 6, floor],
      ],
      1.25,
    ) +
    [0.06, 0.29, 0.63, 0.8, 0.95].map((f, i) => props.tuft(t, W * f, floor + 14 + ((i * 11) % 15))).join("") +
    sceneAt(Math.max(66, W * 0.2), floor + 3, A.control()) +
    scenePart("dots") +
    sceneAt(rx, bot, A.pad()) +
    sceneAt(rx + 30, bot, A.tower()) +
    scenePart("arm", A.arm()) +
    (guess
      ? scenePart(
          "guess",
          sceneLine(`M46 ${Y(guess).toFixed(1)}H${W - 10}`, "accent", 1.5, "6 5") +
            sceneText(
              50,
              Y(guess) > bot - 34 ? Math.min(Y(guess) - 6, bot - 27) : Y(guess) + 14,
              `guess ${fmtNum(guess)} m`,
              "accent",
            ),
          true,
        )
      : "") +
    scenePart(
      "peak",
      sceneLine(`M46 ${Y(F.apex).toFixed(1)}H${W - 10}`, "good", 1.6) +
        sceneText(50, Y(F.apex) - 6, `peak ${fmtNum(F.apex)} m`, "good"),
      true,
    ) +
    scenePart("fire", scenePart("flame", A.flame()), true) +
    scenePart("rocket", A.rocket()) +
    scenePart("smoke", A.smoke(), true) +
    scenePart("words")
  );
}
function rocketAnimation(t, F, m) {
  const S = openScene((W, H) => rocketScene(W, H, F, m));
  if (!S) return;
  const { W, H } = S,
    { guess, bot, rx, sx, Y } = rocketStage(W, H, F, m),
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre,
    p = F.at(t),
    y = Y(p.y),
    k = t / F.tEnd;
  S.move("rocket", rx, y);
  /* one quick kick is over in a blink, so its flame stays a moment longer */
  const quick = m.sim.tb === 0,
    lit = quick ? 0.05 : m.sim.tb / F.tEnd;
  S.show("fire", !pre && !ended && k < lit);
  S.move("fire", rx, y);
  S.move("flame", 0, 0, 0, 1, (quick ? 1.15 - k * 12 : 1) + 0.16 * Math.sin(k * 260));
  S.move("arm", rx + 24, bot - 40, pre ? 0 : Math.min(1, k / 0.04) * 78);
  /* smoke at the pad when it leaves and when it comes back down */
  const go = k / 0.16;
  S.show("smoke", !pre && (go < 1 || ended));
  S.move("smoke", rx, bot + 3, 0, ended ? 1.15 : 0.7 + 0.9 * go);
  S.fade("smoke", ended ? 1 : Math.min(1, 2.6 - 2.6 * go));
  const cx = Math.max(66, W * 0.2) - 6,
    cy = bot + 11 + 3 - 26;
  S.move("dish", 0, 0, (Math.atan2(y - 26 - cy, rx - cx) * 180) / Math.PI);
  if (guess) S.show("guess", !pre);
  S.show("peak", !pre && t >= F.tApex);
  let dots = "";
  if (!pre)
    for (let s = 0; s <= t + 1e-9; s += 0.5)
      dots += `<circle cx="${(sx + (s > F.tApex ? 10 : 0)).toFixed(1)}" cy="${Y(F.at(s).y).toFixed(1)}" r="3" fill="var(--muted)" stroke="var(--card)" stroke-width="1"/>`;
  S.fill("dots", dots);
  S.fill(
    "words",
    sceneText(12, 18, `t = ${t.toFixed(1)} s`) +
      sceneText(
        12,
        33,
        `y = ${p.y.toFixed(0)} m\u00a0\u00a0 v = ${(Math.abs(p.v) < 0.05 ? 0 : p.v).toFixed(0).replace(/^-0$/, "0").replace("-", "−")} m/s`,
      ) +
      sceneText(W - 12, 18, "dots: every 0.5 s", "muted", "end") +
      (m.kind === "time" && GAME.pick != null && !pre
        ? sceneText(12, 48, `your guess: ${m.choices[GAME.pick].t}`, "accent")
        : ""),
  );
}
TOYS.rocket.game = {
  title: "Predict, then launch",
  names: ROCKET_MISSIONS,
  make: rocketQuestions,
  sim: (m) => {
    const F = rocketPhysics(m.sim);
    F.tEnd = F.tLand;
    return F;
  },
  svg: true,
  draw: rocketAnimation,
  outcome: (F, m) =>
    m.kind === "height" ? `It peaked at ${fmtNum(F.apex)} m.` : `It landed after ${fmtNum(F.tLand)} s.`,
  right: "Right on.",
  go: "Launch",
  pickFirst: "Pick a prediction to launch",
  again: "Fly again with new numbers",
  cvLabel: "Rocket flight",
  notReadyTitle: "Not ready to fly yet",
  notReady: "Each plant in your garden that blooms adds a part to the rocket. Bloom all six to launch.",
};
