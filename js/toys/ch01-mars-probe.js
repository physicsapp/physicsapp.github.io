/* Chapter 1: Mars probe
   What you see, and where it is in this file:
   TOYS.probe: its name, the names of its parts, and its messages
   probeToy: the toy itself, drawn part by part as plants bloom
   probeQuestions: the minigame's questions and answers
   probeAnimation: the minigame's animation
   TOYS.probe.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.probe = {
  eyebrow: "Mission control",
  thing: "probe",
  parts: ["body", "solar panels", "antenna", "heat shield", "parachute", "thrusters", "landing legs"],
  svg: probeToy,
  route: "land",
  ready: "Your Mars probe is ready",
  readyText: "Send it the right numbers and land it on Mars.",
  go: "Go to mission control",
  count: (n, t) => `${n} of ${t} probe parts`,
  wait: "Each plant that blooms adds a part. When all seven bloom, you can land it on Mars.",
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. have = false gives the dashed
   outline of a part that isn't earned yet. Once all seven are there, the engines fire and it lands. */
const probeArt = {
  ground: () => {
    const t = sketch(131);
    return (
      t.shape(
        [
          [1.6, 160, 1],
          [3.4, 153.4, 1],
          [8, 150.6, 1],
          [12.6, 152.6],
          [15, 155.6, 1],
          [18, 160, 1],
        ],
        "clay",
        0.9,
      ) +
      t.shape(
        [
          [102, 160, 1],
          [106.4, 154.8, 1],
          [111.4, 153.4, 1],
          [115.4, 156, 1],
          [117.4, 160, 1],
        ],
        "clay",
        0.9,
      ) +
      t.line(
        [
          [2, 160.2],
          [34, 159.6],
          [70, 160.5],
          [118, 160],
        ],
        1.15,
        "ground",
      ) +
      t.lines(
        [
          [
            [30, 164],
            [40, 164.4],
          ],
          [
            [52, 167.6],
            [68, 167.2],
          ],
          [
            [80, 163.8],
            [88, 164],
          ],
        ],
        0.75,
        "ground",
      )
    );
  },
  parachute: (have) => {
    const t = sketch(137),
      canopy = [
        [16, 38, 1],
        [21, 22],
        [37, 9],
        [60, 4.6],
        [83, 9],
        [99, 22],
        [104, 38, 1],
        [93, 33],
        [82, 36.6, 1],
        [71, 32],
        [60, 36, 1],
        [49, 32],
        [38, 36.6, 1],
        [27, 33],
      ],
      cords = [
        [16, 38],
        [38, 36.6],
        [60, 36],
        [82, 36.6],
        [104, 38],
      ].map((p) => [p, [60 + (p[0] - 60) * 0.42, 50], [60, 61]]);
    if (!have)
      return (
        cords
          .filter((_, i) => i % 2 === 0)
          .map((c) => t.missing([c[0], c[2]], false))
          .join("") + t.missing(canopy)
      );
    return (
      t.lines(
        cords.map((c) => [c[0], c[2]]),
        0.75,
        "ground",
      ) +
      t.lines(
        [
          [
            [60, 61],
            [46, 73],
          ],
          [
            [60, 61],
            [74, 73],
          ],
        ],
        1,
        "ground",
      ) +
      t.shape(canopy, "pink", 1.15) +
      t.fill(
        [
          [58, 5, 1],
          [44, 14],
          [38, 36, 1],
          [49, 31.6],
          [60, 35.4, 1],
          [61, 20],
        ],
        "page",
        0,
      ) +
      t.fill(
        [
          [66, 5.4, 1],
          [90, 13.4],
          [103, 36.6, 1],
          [93, 32.6],
          [82, 36, 1],
          [77, 17],
        ],
        "page",
        0,
      ) +
      t.lines(
        [
          [
            [59, 5],
            [44, 14],
            [38, 36.4],
          ],
          [
            [60, 5],
            [61.4, 20],
            [60, 35.6],
          ],
          [
            [62, 5],
            [77, 15],
            [82, 36.4],
          ],
        ],
        0.8,
      ) +
      t.line(canopy, 1.15, "pen", true) +
      t.shape(sketch.ring(60, 61.4, 2.4, 7), "metal", 0.8, 0.3)
    );
  },
  legs: (have) => {
    const t = sketch(139),
      side = (s) => {
        const m = (p) => p.map(([x, y, k]) => [60 + s * x, y, k]),
          foot = m([
            [29.6, 155.4, 1],
            [35, 153.6],
            [41, 153.6],
            [46.4, 155.4, 1],
            [45.4, 159.2, 1],
            [30.6, 159.2, 1],
          ]);
        return have
          ? t.rod(
              m([
                [17, 122],
                [33, 139],
              ]),
              "metal",
              2.5,
            ) +
              t.rod(
                m([
                  [21, 108],
                  [38, 153],
                ]),
                "metal",
                3.7,
              ) +
              t.shape(foot, "metal", 0.95, 0.5)
          : t.missing(
              m([
                [21, 112],
                [38, 153],
              ]),
              false,
            ) + t.missing(foot);
      };
    return side(-1) + side(1);
  },
  thrusters: (have) => {
    const t = sketch(149);
    return [48, 72]
      .map((x) => {
        const bell = [
          [x - 3.4, 115, 1],
          [x + 3.4, 115, 1],
          [x + 5, 122],
          [x + 8, 130, 1],
          [x, 131],
          [x - 8, 130, 1],
          [x - 5, 122],
        ];
        return have
          ? t.shape(bell, "metal", 1) +
              t.lines(
                [
                  [
                    [x - 6, 126.4],
                    [x, 127.2],
                    [x + 6, 126.4],
                  ],
                ],
                0.65,
              )
          : t.missing(bell);
      })
      .join("");
  },
  antenna: (have) => {
    const t = sketch(151),
      at = (p) => sketch.place(p, 91, 61, 38),
      dish = at([
        [-11, 0, 1],
        [0, -2.4],
        [11, 0, 1],
        [7.4, 6],
        [0, 8.4],
        [-7.4, 6],
      ]);
    if (!have)
      return (
        t.missing(
          [
            [77, 74],
            [86.4, 66.4],
          ],
          false,
        ) + t.missing(dish)
      );
    return (
      t.rod(
        [
          [76, 75],
          [87, 66],
        ],
        "metal",
        3,
      ) +
      t.lines(
        [
          at([
            [-6, 0],
            [0, -9],
          ]),
          at([
            [6, 0],
            [0, -9],
          ]),
        ],
        0.7,
      ) +
      t.shape(dish, "white") +
      t.line(
        at([
          [-6, 3.4],
          [0, 5.2],
          [6, 3.4],
        ]),
        0.6,
      ) +
      t.shape(sketch.ring(...at([[0, -10]])[0].slice(0, 2), 1.9, 7), "red", 0.75, 0.3)
    );
  },
  panels: (have) => {
    const t = sketch(157),
      side = (s) => {
        const m = (p) => p.map(([x, y, k]) => [60 + s * x, y, k]),
          panel = m([
            [28.6, 79.6, 1],
            [57.4, 77.4, 1],
            [58, 97.6, 1],
            [28.8, 98.6, 1],
          ]);
        if (!have) return t.missing(panel);
        return (
          t.rod(
            m([
              [20, 89],
              [31, 88.6],
            ]),
            "metal",
            3,
          ) +
          t.shape(panel, "blue", 1.1) +
          t.lines(
            [
              m([
                [38.2, 79.4],
                [38.6, 98],
              ]),
              m([
                [47.8, 78.6],
                [48.2, 97.6],
              ]),
              m([
                [29, 89],
                [57.6, 87.6],
              ]),
            ],
            0.7,
          ) +
          t.lines(
            [
              m([
                [31.4, 86],
                [35.6, 81.8],
              ]),
              m([
                [50.8, 94.6],
                [55, 90.4],
              ]),
            ],
            0.85,
            "page",
          )
        );
      };
    return side(-1) + side(1);
  },
  shield: (have) => {
    const t = sketch(163),
      bowl = [
        [31, 105, 1],
        [60, 106],
        [89, 105, 1],
        [83, 112.6],
        [73, 118],
        [60, 119.6],
        [47, 118],
        [37, 112.6],
      ];
    if (!have) return t.missing(bowl);
    return (
      t.shape(bowl, "orange", 1.15) +
      t.lines(
        [
          [
            [37, 110],
            [48, 112.6],
            [60, 113.4],
            [72, 112.6],
            [83, 110],
          ],
        ],
        0.75,
      )
    );
  },
  body: (have) => {
    const t = sketch(167),
      box = [
        [38.6, 73.4, 1],
        [60, 72.4],
        [81.4, 73.4, 1],
        [83.6, 90],
        [83.2, 106, 1],
        [60, 107],
        [36.8, 106, 1],
        [36.4, 90],
      ];
    if (!have) return t.missing(box);
    return (
      t.shape(box, "yellow", 1.2) +
      /* folds in the gold foil */
      t.lines(
        [
          [
            [41, 77],
            [45, 80],
          ],
          [
            [40, 101.4],
            [44.6, 98.6],
            [47.4, 103],
          ],
          [
            [66, 76.4],
            [70, 78.4],
            [76, 76],
          ],
          [
            [77.6, 99.6],
            [80, 95],
          ],
        ],
        0.6,
      ) +
      t.shape(sketch.ring(53, 88.6, 9, 11), "white", 1, 0.35) +
      t.shape(sketch.ring(53, 88.6, 5.8, 9), "glass", 0.85, 0.3) +
      t.line(
        [
          [50.6, 89],
          [53, 85.6],
        ],
        0.85,
        "page",
      ) +
      /* number 1, for Chapter 1 */
      t.line(
        [
          [68.4, 87.2],
          [72, 83.4],
          [71.8, 96],
        ],
        1.4,
      ) +
      t.line(
        [
          [68.6, 96.2],
          [75.2, 96],
        ],
        1.3,
      )
    );
  },
  landing: () => {
    const t = sketch(173);
    return (
      [48, 72]
        .map(
          (x) =>
            t.shape(
              [
                [x - 6, 132, 1],
                [x + 6, 132, 1],
                [x + 5.4, 139],
                [x + 1, 149, 1],
                [x - 5, 139],
              ],
              "orange",
              0.85,
            ) +
            t.fill(
              [
                [x - 2.6, 132.6, 1],
                [x + 2.8, 132.6, 1],
                [x + 0.6, 141, 1],
              ],
              "yellow",
              0,
            ),
        )
        .join("") +
      t.puff(48, 156, 3.4) +
      t.puff(73, 156.4, 3.9) +
      t.puff(60, 157, 2.7)
    );
  },
};
function probeToy(have, label) {
  const [body, panels, antenna, shield, parachute, thrusters, legs] = have;
  return toyPicture(
    [
      probeArt.ground(),
      probeArt.parachute(parachute),
      have.every(Boolean) && probeArt.landing(),
      probeArt.legs(legs),
      probeArt.thrusters(thrusters),
      probeArt.antenna(antenna),
      probeArt.panels(panels),
      probeArt.shield(shield),
      probeArt.body(body),
    ],
    label,
  );
}
/* ---------- Chapter 1: Mars landing ----------
   The landing computer brakes at a steady rate a = r × v²/(2h), where r is (number sent) ÷ (right number).
   r = 1 stops the probe right at the ground. r < 1 brakes too gently and it hits the ground.
   r > 1 stops it too high; the computer thinks it has landed, cuts the engine, and the probe falls. Mars g = 3.71 m/s². */
const MARS_G = 3.71,
  PROBE_MISSIONS = ["Speed check", "Formula check", "Pounds or newtons"];
function probePhysics(v0, h0, r) {
  const a = (r * v0 * v0) / (2 * h0),
    t0 = (0.25 * h0) / v0,
    top = h0 * 1.25;
  let ts, hs, tImp, kind, speed;
  if (Math.abs(r - 1) < 1e-9) {
    ts = (2 * h0) / v0;
    hs = 0;
    tImp = ts;
    kind = "land";
    speed = 0;
  } else if (r < 1) {
    const d = v0 * v0 - 2 * a * h0;
    tImp = (v0 - Math.sqrt(d)) / a;
    ts = tImp;
    hs = 0;
    kind = "crash";
    speed = Math.sqrt(d);
  } else {
    ts = v0 / a;
    hs = h0 - (v0 * v0) / (2 * a);
    tImp = ts + Math.sqrt((2 * hs) / MARS_G);
    kind = "stall";
    speed = MARS_G * (tImp - ts);
  }
  const at = (t) => {
    if (t < t0) return { y: top - v0 * t, v: -v0, burn: false };
    const u = Math.min(t - t0, tImp);
    if (u < ts || kind === "crash")
      /* a crash keeps its speed to the ground */
      return { y: Math.max(0, h0 - v0 * u + 0.5 * a * u * u), v: -v0 + a * u, burn: true };
    const w = u - ts;
    return { y: Math.max(0, hs - 0.5 * MARS_G * w * w), v: -MARS_G * w, burn: false };
  };
  return { at, tEnd: t0 + tImp, tStop: t0 + ts, h0, top, hs, kind, speed, v0 };
}
function probeQuestions(k) {
  const H0 = 300;
  if (k === 0) {
    const kmh = pickOne([72, 108, 144, 180, 216]),
      v = kmh / 3.6;
    const ch = [
      { t: fmtNum(v) + " m/s", ok: true, r: 1 },
      {
        t: fmtNum(kmh * 3.6) + " m/s",
        r: 3.6 * 3.6 * 3.6 * 3.6,
        fb: "Multiplying by 3.6 goes the wrong way. A meter per second is bigger than a kilometer per hour, so the speed in m/s is the smaller number.",
      },
      {
        t: fmtNum(kmh) + " m/s",
        r: 3.6 * 3.6,
        fb: "That's the speed in km/h with the label changed. The computer read it as m/s, a speed 3.6 times too big, so it braked far too hard.",
      },
      {
        t: fmtNum(kmh / 3600) + " m/s",
        r: Math.pow(1 / 1000, 2),
        fb: "Dividing by 3600 changes hours to seconds, but the kilometers never became meters. Multiply by 1000 too.",
      },
    ];
    return {
      h0: H0,
      v0: v,
      choices: dedupe(ch),
      q: `The probe is falling at \\(${kmh}\\ \\text{km/h}\\) when its braking engine starts, ${H0} m above the ground. The landing computer only reads meters per second. What speed should mission control send?`,
      work: `\\begin{aligned}v&=${kmh}\\ \\tfrac{\\text{km}}{\\text{h}}\\times\\tfrac{1000\\ \\text{m}}{1\\ \\text{km}}\\times\\tfrac{1\\ \\text{h}}{3600\\ \\text{s}}\\\\&=${fmtNum(v, true)}\\ \\text{m/s}\\end{aligned}`,
    };
  }
  if (k === 1) {
    const v = pickOne([20, 30, 40]),
      h = pickOne([150, 250, 300]),
      a = (v * v) / (2 * h);
    const ch = [
      { t: "\\(a = \\dfrac{v^2}{2h}\\)", plain: "a = v²/(2h)", ok: true, r: 1 },
      {
        t: "\\(a = \\dfrac{v}{2h}\\)",
        plain: "a = v/(2h)",
        r: 1 / v,
        fb: "Check the units: \\(\\frac{\\text{m/s}}{\\text{m}}=\\text{s}^{-1}\\). That isn't an acceleration, so the number the computer got was far too small.",
      },
      {
        t: "\\(a = \\dfrac{2h}{v^2}\\)",
        plain: "a = 2h/v²",
        r: (4 * h * h) / Math.pow(v, 4),
        fb: "Check the units: \\(\\frac{\\text{m}}{\\text{m}^2/\\text{s}^2}=\\text{s}^2/\\text{m}\\). The formula is upside down.",
      },
      {
        t: "\\(a = \\dfrac{v^2 h}{2}\\)",
        plain: "a = v²h/2",
        r: h * h,
        fb: "Check the units: \\(\\frac{\\text{m}^2}{\\text{s}^2}\\cdot\\text{m}=\\text{m}^3/\\text{s}^2\\). That isn't an acceleration, so the computer braked far too hard.",
      },
    ];
    return {
      h0: h,
      v0: v,
      choices: shuffle(ch),
      q: `The probe is falling at \\(${v}\\ \\text{m/s}\\) when its engine starts, \\(${h}\\ \\text{m}\\) above the ground. The computer needs a steady braking acceleration that stops the probe right at the ground. Which formula should it use? Check the units of each one.`,
      work: `\\begin{aligned}\\left[\\tfrac{v^2}{2h}\\right]&=\\tfrac{(\\text{m/s})^2}{\\text{m}}=\\tfrac{\\text{m}}{\\text{s}^2}\\\\a&=\\tfrac{(${v})^2}{2(${h})}=${fmtNum(a, true)}\\ \\text{m/s}^2\\end{aligned}`,
    };
  }
  const J = pickOne([1500, 2000, 2500, 3000]),
    N = J * 4.448;
  const ch = [
    { t: big(N) + " N·s", ok: true, r: 1 },
    {
      t: big(J) + " N·s",
      r: 1 / 4.448,
      fb: "That's the impulse in pound force seconds, sent as if it were newton seconds. It's 4.448 times too small. This is the real mistake that lost NASA's Mars Climate Orbiter in 1999.",
    },
    {
      t: big(J / 4.448) + " N·s",
      r: 1 / (4.448 * 4.448),
      fb: "Dividing goes the wrong way. A pound force is bigger than a newton, so the impulse in newton seconds is the bigger number.",
    },
    {
      t: big(J * 0.4536) + " N·s",
      r: 0.4536 / 4.448,
      fb: "0.4536 changes pounds of mass into kilograms. A pound force is a force, and 1 lbf = 4.448 N.",
    },
  ];
  return {
    h0: H0,
    v0: 50,
    choices: dedupe(ch),
    q: `Final approach. The engine team's software gives the braking impulse as \\(${bigT(J)}\\ \\text{lbf}\\cdot\\text{s}\\) (pound force seconds). The landing computer works only in newton seconds, and \\(1\\ \\text{lbf} = 4.448\\ \\text{N}\\). What should mission control send?`,
    work: `\\begin{aligned}&${bigT(J)}\\ \\text{lbf}\\cdot\\text{s}\\times\\tfrac{4.448\\ \\text{N}}{1\\ \\text{lbf}}\\\\&=${bigT(N)}\\ \\text{N}\\cdot\\text{s}\\end{aligned}`,
    after: `True story: in 1999 one team's software gave thruster impulses in pound force seconds while the navigation team expected newton seconds. NASA's Mars Climate Orbiter flew too close to Mars and was lost. <a href="https://science.nasa.gov/mission/mars-climate-orbiter/" target="_blank" rel="noopener">Read about the mission</a>.`,
  };
}
function probeAnimation(t, F, m) {
  const canvas = startCanvas();
  if (!canvas) return;
  const { ctx, W, H, col } = canvas;
  const top = 82,
    bot = H - 34;
  let maxY = F.top * 1.05;
  const steps = [25, 50, 100];
  const st = steps.find((s) => maxY / s <= 6) || 100;
  maxY = Math.ceil(maxY / st) * st;
  const Y = (y) => bot - (y / maxY) * (bot - top);
  ctx.font = "11px 'IBM Plex Mono', monospace";
  ctx.textBaseline = "middle";
  for (let y = 0; y <= maxY + 1e-9; y += st) {
    ctx.strokeStyle = col("--grid-line");
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(44, Y(y));
    ctx.lineTo(W - 10, Y(y));
    ctx.stroke();
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText(`${y} m`, 40, Y(y) - (y === 0 ? 9 : 0));
  }
  /* Mars ground with a few rocks */
  ctx.fillStyle = col("--petal-6");
  ctx.globalAlpha = 0.35;
  ctx.fillRect(0, bot, W, H - bot);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, bot);
  ctx.lineTo(W, bot);
  ctx.stroke();
  ctx.fillStyle = col("--petal-6");
  [
    [0.28, 3],
    [0.66, 4],
    [0.86, 6],
  ].forEach(([fx, r]) => {
    ctx.beginPath();
    ctx.arc(W * fx, bot + r * 0.6, r, Math.PI, 0);
    ctx.fill();
  });
  const px = W * 0.5,
    p = F.at(t),
    py = Y(p.y),
    flying = GAME.state === "flying",
    ended = t >= F.tEnd - 1e-9 && GAME.state !== "pick";
  /* where the burn starts */
  ctx.setLineDash([4, 5]);
  ctx.strokeStyle = col("--accent");
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(44, Y(F.h0));
  ctx.lineTo(W - 10, Y(F.h0));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = col("--accent");
  ctx.textAlign = "right";
  ctx.fillText("engine starts", W - 12, Y(F.h0) - 9);
  if (F.kind === "stall" && GAME.state !== "pick" && t >= F.tStop) {
    ctx.fillStyle = col("--bad");
    ctx.textAlign = "left";
    ctx.fillText(`stopped ${fmtNum(F.hs)} m up`, 50, Y(F.hs) - 10);
  }
  /* probe */
  if (p.burn && flying) {
    ctx.fillStyle = col("--petal-6");
    ctx.beginPath();
    ctx.moveTo(px - 7, py + 2);
    ctx.lineTo(px, py + 16 + Math.random() * 8);
    ctx.lineTo(px + 7, py + 2);
    ctx.fill();
  }
  const crashed = ended && F.kind !== "land";
  ctx.save();
  ctx.translate(px, py);
  if (crashed) ctx.rotate(0.5);
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-8, -6);
  ctx.lineTo(-14, 0);
  ctx.moveTo(8, -6);
  ctx.lineTo(14, 0);
  ctx.stroke();
  ctx.lineWidth = 1.2;
  ctx.fillStyle = col("--petal-5");
  ctx.fillRect(-26, -19, 12, 7);
  ctx.strokeRect(-26, -19, 12, 7);
  ctx.fillRect(14, -19, 12, 7);
  ctx.strokeRect(14, -19, 12, 7);
  ctx.fillStyle = col("--card");
  ctx.fillRect(-10, -22, 20, 14);
  ctx.strokeRect(-10, -22, 20, 14);
  ctx.fillStyle = col("--petal-6");
  ctx.beginPath();
  ctx.moveTo(-12, -8);
  ctx.lineTo(12, -8);
  ctx.lineTo(9, -4);
  ctx.lineTo(-9, -4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  if (crashed) {
    ctx.fillStyle = col("--muted");
    ctx.globalAlpha = 0.45;
    [
      [-16, 6],
      [0, 9],
      [15, 7],
      [-6, 5],
      [9, 4],
    ].forEach(([dx, r]) => {
      ctx.beginPath();
      ctx.arc(px + dx, bot - r * 0.5, r, 0, 7);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }
  if (ended) {
    ctx.font = "bold 13px 'IBM Plex Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillStyle = col(F.kind === "land" ? "--good" : "--bad");
    ctx.fillText(F.kind === "land" ? "Touchdown" : "Crash", px, bot - 40);
    ctx.font = "11px 'IBM Plex Mono', monospace";
  }
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "left";
  ctx.fillText(`t = ${t.toFixed(1)} s`, 12, 16);
  ctx.fillText(`height = ${p.y.toFixed(0)} m   speed = ${Math.abs(p.v).toFixed(1)} m/s`, 12, 32);
  if (GAME.pick != null && GAME.state !== "pick") {
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "left";
    ctx.fillText(`sent: ${m.choices[GAME.pick].plain || m.choices[GAME.pick].t}`, 12, 48);
  }
}
TOYS.probe.game = {
  title: "Land it on Mars",
  intro:
    "The landing computer does exactly what it's told. Send it the right number and the probe touches down gently.",
  names: PROBE_MISSIONS,
  make: probeQuestions,
  ms: 3800,
  sim: (m) => probePhysics(m.v0, m.h0, m.choices[GAME.pick == null ? 0 : GAME.pick].r),
  draw: probeAnimation,
  outcome: (F) =>
    F.kind === "land"
      ? "The probe touched down at 0 m/s, safe on Mars."
      : F.kind === "crash"
        ? `The engine braked too gently, and the probe hit the ground at ${fmtNum(F.speed)} m/s.`
        : `The engine braked so hard that the probe stopped ${fmtNum(F.hs)} m up. The computer thought it had landed and shut the engine off, so the probe fell and hit at ${fmtNum(F.speed)} m/s.`,
  right: "Nice landing.",
  go: "Send the command",
  pickFirst: "Pick a number to send",
  again: "Land again with new numbers",
  cvLabel: "Probe landing",
  notReadyTitle: "Not ready to land yet",
  notReady: "Each plant in your garden that blooms adds a part to the probe. Bloom all seven to land it on Mars.",
};
