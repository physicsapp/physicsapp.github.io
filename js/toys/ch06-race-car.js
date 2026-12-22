/* Chapter 6: Race car
   What you see, and where it is in this file:
   TOYS.race: its name, the names of its parts, and its messages
   raceToy: the toy itself, drawn part by part as plants bloom
   raceQuestions: the minigame's questions and answers
   raceAnimation: the minigame's animation
   TOYS.race.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.race = {
  eyebrow: "The race track",
  thing: "race car",
  parts: ["body", "tires", "steering and driver", "rear wing"],
  svg: raceToy,
  route: "race",
  ready: "Your race car is ready",
  readyText: "Find the fastest safe speed, then race.",
  go: "Go to the track",
  count: (n, t) => `${n} of ${t} race car parts`,
  wait: "Each plant that blooms adds a part. When all four bloom, you can race it.",
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. Drawn from back to front:
   the ground, the rear wing, the driver, the body, the tires. Once all four are there, wind and exhaust. */
const raceArt = {
  ground: () => {
    const t = sketch(97);
    return (
      t.line(
        [
          [3, 92.2],
          [34, 91.7],
          [70, 92.5],
          [118, 92.1],
        ],
        1.15,
        "ground",
      ) +
      t.lines(
        Array.from({ length: 13 }, (_, i) => {
          const x = 10 + i * 8.4 + t.random() * 2;
          return [
            [x, 93.6],
            [x - 3.6, 97.6 + t.random()],
          ];
        }),
        0.62,
        "ground",
      )
    );
  },
  /* have = false gives the dashed outline of a part that isn't earned yet */
  wing: (have) => {
    const t = sketch(101),
      plate = [
        [0.6, 24.8, 1],
        [14, 25.4],
        [28.4, 27.4, 1],
        [29.2, 33.4],
        [28.2, 39.8, 1],
        [16, 40.4],
        [4.6, 40, 1],
        [2, 32],
      ],
      top = [
        [0.9, 25.2, 1],
        [14, 25.8],
        [28.2, 27.8, 1],
        [28.9, 31.6, 1],
        [15, 30.4],
        [1.7, 30.2, 1],
      ],
      posts = [
        [
          [8.6, 40, 1],
          [12, 40, 1],
          [18.6, 57, 1],
          [15, 57, 1],
        ],
        [
          [19, 40, 1],
          [22.4, 40, 1],
          [28.6, 57, 1],
          [25, 57, 1],
        ],
      ];
    if (!have) return posts.map((p) => t.missing([p[0], [p[3][0] - 1.6, 53]], false)).join("") + t.missing(plate);
    return (
      posts.map((p) => t.shape(p, "metal", 0.95)).join("") +
      t.shape(plate, "teal", 1.1) +
      t.fill(top, "yellow", 0) +
      t.line(
        [
          [1.7, 30.4],
          [15, 30.6],
          [28.8, 31.8],
        ],
        0.8,
      ) +
      t.line(plate, 1.1, "pen", true) +
      t.line(
        [
          [7.4, 35.6],
          [23.6, 36],
        ],
        1.5,
        "page",
      )
    );
  },
  driver: (have) => {
    const t = sketch(103),
      helmet = [
        [55.6, 40.4, 1],
        [54.4, 33],
        [57, 25.8],
        [63, 21.6],
        [70, 21.4],
        [76, 25.4],
        [78.2, 31.4],
        [78, 39.8, 1],
        [66, 41.8],
      ],
      visor = [
        [66, 28.4, 1],
        [72, 27.8],
        [77.6, 28.6, 1],
        [79.4, 32],
        [78.8, 36.2, 1],
        [72, 36.9],
        [67, 36.2],
        [65.2, 32],
      ],
      stripe = [
        [62, 21.8, 1],
        [66.4, 21.2, 1],
        [64.6, 28, 1],
        [61.4, 41.2, 1],
        [57, 40.8, 1],
        [59.4, 29, 1],
      ],
      chest = [
        [51, 57],
        [51.6, 48],
        [56, 42.4],
        [64, 41],
        [72, 43],
        [77, 49],
        [78, 57],
        [64, 59],
      ],
      sleeve = [
        [60, 46.6],
        [70, 44.8],
        [80, 41.6],
        [81.6, 45.8],
        [71, 50.2],
        [61, 51.6],
      ],
      steering = [
        [89.4, 31.4],
        [86, 40.6],
        [82, 50.4],
      ],
      column = [
        [86, 41.6],
        [89, 45.6],
        [92.4, 51.4],
      ],
      scarf = [
        [58, 41.4],
        [51, 40.6],
        [45.4, 36.4],
        [40.4, 36.6],
        [34, 32.6, 1],
        [36.2, 37.8, 1],
        [32.8, 41, 1],
        [39.6, 41.4],
        [45, 42.2],
        [51, 46],
        [58, 46.4],
      ];
    if (!have) return t.missing(helmet) + t.missing(steering, false);
    return (
      t.shape(scarf, "yellow", 0.95) +
      t.line(
        [
          [38, 38.8],
          [44.6, 39.2],
          [50, 43],
        ],
        0.6,
      ) +
      t.shape(chest, "blue") +
      t.line(column, 3) +
      t.line(column, 1.2, "metal") +
      t.line(steering, 3.1) +
      t.line(steering, 1.2, "tire") +
      t.shape(sleeve, "blue", 0.95) +
      t.shape(
        [
          [80.6, 41.4],
          [83.4, 38.8],
          [87, 39.2],
          [88.6, 41.6],
          [87, 44.8],
          [83.4, 46.4],
          [80.8, 45],
        ],
        "white",
        0.9,
        0.4,
      ) +
      t.lines(
        [
          [
            [84.8, 41.2],
            [88, 41.4],
          ],
          [
            [84.6, 43.2],
            [87.4, 43.6],
          ],
        ],
        0.55,
      ) +
      t.shape(helmet, "yellow", 1.15) +
      t.fill(stripe, "coral", 0.4) +
      t.line(helmet, 1.15, "pen", true) +
      t.shape(visor, "glass", 0.95) +
      t.lines(
        [
          [
            [68.6, 34.4],
            [72, 30.2],
          ],
          [
            [71.8, 34.8],
            [74.6, 31.2],
          ],
        ],
        0.8,
        "page",
      )
    );
  },
  body: (have) => {
    const t = sketch(107),
      shell = [
        [7, 66],
        [10.6, 57.4],
        [22, 53.4],
        [37, 51],
        [43, 43],
        [50, 38.4],
        [54, 42, 1],
        [57, 51.6, 1],
        [66, 53],
        [76, 52, 1],
        [83, 48.2],
        [98, 51.2],
        [110, 59],
        [116.8, 68],
        [115.4, 76, 1],
        [108, 78.2],
        [85, 78.6],
        [60, 78.8],
        [36, 78.6],
        [16, 78.2, 1],
        [9, 74],
      ],
      pipe = [
        [4.4, 70.6, 1],
        [2, 73, 1],
        [2.4, 77, 1],
        [5, 78, 1],
        [20, 76.4, 1],
        [20, 72.4, 1],
      ],
      band = [
        [80.4, 50.6, 1],
        [86.6, 48.8, 1],
        [90.6, 58],
        [92, 77.6, 1],
        [84.6, 77.8, 1],
        [84, 61],
      ],
      six = [
        [68.4, 57.6],
        [64.6, 58.9],
        [62.9, 62.4],
        [64.4, 65.6],
        [67.6, 65],
        [68, 62],
        [65.6, 60.9],
        [63.3, 62.4],
      ];
    if (!have) return t.missing(shell);
    return (
      t.shape(pipe, "metal", 0.9) +
      t.shape(shell, "coral", 1.25) +
      /* the white band, the nose and its vents */
      t.fill(band, "page", 0) +
      t.line(
        [
          [80.4, 50.2],
          [84.2, 61],
          [84.8, 78],
        ],
        0.62,
      ) +
      t.line(
        [
          [86.4, 49],
          [90.8, 59],
          [92, 78],
        ],
        0.62,
      ) +
      t.line(
        [
          [104, 54.8],
          [106.4, 63],
          [105.6, 77.8],
        ],
        0.8,
      ) +
      t.lines(
        [
          [
            [109.6, 62],
            [108.6, 74.6],
          ],
          [
            [112.6, 64.8],
            [111.8, 74.2],
          ],
        ],
        0.7,
      ) +
      t.lines(
        [
          [
            [95, 56],
            [97.6, 60.6],
          ],
          [
            [98.4, 56.6],
            [101, 61.2],
          ],
        ],
        0.75,
      ) +
      /* the seam along the side, the grille and the headrest */
      t.line(
        [
          [9, 68.8],
          [40, 70.4],
          [80, 70.2],
          [105.4, 69],
        ],
        0.75,
      ) +
      t.lines(
        Array.from({ length: 9 }, (_, i) => [
          [48 + i * 3.7, 77],
          [50.2 + i * 3.7, 72],
        ]),
        0.62,
      ) +
      t.line(
        [
          [44.6, 47.4],
          [47.4, 43.8],
          [51, 42.4],
        ],
        0.75,
      ) +
      /* number 6, for Chapter 6 */
      t.shape(sketch.ring(65.6, 61.6, 7.4, 10), "white", 0.95, 0.35) +
      t.line(six, 1.3)
    );
  },
  tires: (have) => {
    const t = sketch(109),
      tire = (x, y, r) => {
        if (!have) return t.missing(sketch.ring(x, y, r, 12));
        const at = (a, d) => [x + d * Math.cos(a), y + d * Math.sin(a)];
        return (
          t.shape(sketch.ring(x, y, r, 14), "tire", 1.35) +
          t.lines(
            Array.from({ length: 20 }, (_, k) => [
              at((k * Math.PI) / 10 + 0.1, r * 0.72),
              at((k * Math.PI) / 10 + 0.25, r * 0.95),
            ]),
            0.75,
          ) +
          t.shape(sketch.ring(x, y, r * 0.62, 11), "white", 1, 0.4) +
          t.lines(
            Array.from({ length: 8 }, (_, k) => [
              at((k * Math.PI) / 4 + 0.24, 2),
              at((k * Math.PI) / 4 + 0.36, r * 0.57),
            ]),
            0.68,
          ) +
          t.shape(sketch.ring(x, y, r * 0.17, 8), "yellow", 0.8, 0.3)
        );
      };
    return tire(28, 75.6, 16.2) + tire(96, 78, 13.7);
  },
  moving: () => {
    const t = sketch(113);
    const puff = (x, y, r) =>
      t.shape(
        Array.from({ length: 5 }, (_, i) => {
          const a = (i * 2 * Math.PI) / 5 + 0.35;
          return [-1.15, -0.4, 0.4, 1.15].map((b, m) => [
            x + r * 1.15 * (0.52 * Math.cos(a) + 0.62 * Math.cos(a + b)),
            y + r * 0.9 * (0.52 * Math.sin(a) + 0.62 * Math.sin(a + b)),
            m % 3 ? 0 : 1,
          ]);
        }).flat(),
        "white",
        0.8,
        0.6,
      );
    return (
      t.lines(
        [
          [
            [2, 50],
            [-9, 50.4],
          ],
          [
            [3, 57],
            [-5, 57.3],
          ],
          [
            [6, 45],
            [-13, 45.4],
          ],
        ],
        1.05,
        "ground",
      ) +
      puff(-3.4, 74.4, 2.5) +
      puff(-9.6, 68.6, 3.9) +
      t.lines(
        [
          [
            [8, 88],
            [1, 85],
          ],
          [
            [7, 90],
            [-3, 89.4],
          ],
          [
            [84, 90.4],
            [78, 88.2],
          ],
        ],
        0.9,
        "ground",
      )
    );
  },
};
function raceToy(have, label) {
  const [body, tires, driver, wing] = have,
    layers = [
      raceArt.ground(),
      raceArt.wing(wing),
      raceArt.driver(driver),
      raceArt.body(body),
      raceArt.tires(tires),
      ...(have.every(Boolean) ? [raceArt.moving()] : []),
    ];
  return `<svg class="wide" viewBox="-15 17 136 84" role="img" aria-label="${esc(label)}">${layers.map((g) => `<g>${g}</g>`).join("")}</svg>`;
}
/* ---------- Chapter 6: race car ----------
   g = 10 m/s² as in the Ch 6 notes. Top view in meters, same scale both ways. The track: a straight going up (x = r),
   a half circle of radius r around the origin, and a straight coming back down (x = −r).
   On a curve the car can turn with at most a_max sideways: μs·g on a flat curve, exactly g·tanθ on an icy banked one.
   It follows a circle of radius v²/a_max (never tighter than the track on a flat curve, where friction can be smaller),
   so too fast drifts outward and, on the icy bank, too slow drifts inward. Leaving the track edge ends the run.
   Mission 0: fastest speed on a flat curve (a rival car drives the right speed). Mission 1: the speed for an icy banked curve.
   Mission 2: top speed on the straight, where the engine's push balances drag: v = √(2F/(CρA)).
   raceNewMission redraws until every wrong choice misses by at least 2.5 times the tolerance (2.5% of the right speed). */
const RACE_MISSIONS = ["Flat curve", "Banked turn", "Top speed"],
  RACE_G = 10,
  RACE_RHO = 1.2;
const raceTolerance = (m) => 0.025 * m.vok;
function raceQuestions(k) {
  if (k === 0) {
    const r = pickOne([40, 50, 60, 80, 100]),
      [mus, muk] = pickOne([
        [0.9, 0.7],
        [0.8, 0.6],
        [0.7, 0.5],
        [0.6, 0.4],
      ]);
    const vok = Math.sqrt(mus * r * RACE_G);
    const ch = [
      { v: vok, ok: true },
      {
        v: Math.sqrt(muk * r * RACE_G),
        fb: "Tires that roll without slipping grip with static friction, so use \\(\\mu_s\\), not \\(\\mu_k\\). That speed was safe but slow, and the rival passed you.",
      },
      {
        v: Math.sqrt(r * RACE_G),
        fb: "The most friction can give is \\(\\mu_sN\\), not \\(N\\). Without \\(\\mu_s\\) the speed is too high and the car slides off.",
      },
      {
        v: Math.sqrt((mus * RACE_G) / r),
        fb: "From \\(\\mu_sg = v^2/r\\), multiply both sides by \\(r\\): \\(v^2 = \\mu_srg\\).",
      },
    ];
    ch.forEach((c) => {
      c.t = `${fmtNum(c.v)} m/s`;
    });
    return {
      kind: 0,
      r,
      mus,
      muk,
      vok,
      amax: mus * RACE_G,
      choices: dedupe(ch),
      q: `A race car takes a flat curve of radius \\(${r}\\ \\text{m}\\). Between its tires and the track \\(\\mu_s = ${mus}\\) and \\(\\mu_k = ${muk}\\). What is the fastest speed it can take the curve without sliding? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}\\mu_smg&=\\tfrac{mv^2}{r}\\\\v&=\\sqrt{\\mu_srg}\\\\&=\\sqrt{${mus}(${r})(10)}\\\\&=${fmtNum(vok, true)}\\ \\text{m/s}\\end{aligned}`,
      after: `The mass cancels, so a heavy car and a light car have the same top speed on this curve.`,
    };
  }
  if (k === 1) {
    const r = pickOne([50, 80, 100, 120, 150]),
      th = pickOne([30, 35, 40]),
      tn = +Math.tan((th * Math.PI) / 180).toFixed(3);
    const vok = Math.sqrt(r * RACE_G * tn);
    const ch = [
      { v: vok, ok: true },
      {
        v: Math.sqrt(r * RACE_G),
        fb: "Only the sideways part of the normal force, \\(N\\sin\\theta\\), turns the car. Dividing it by the vertical part, \\(N\\cos\\theta = mg\\), brings in \\(\\tan\\theta\\).",
      },
      {
        v: Math.sqrt((r * RACE_G) / tn),
        fb: "Dividing \\(N\\sin\\theta = mv^2/r\\) by \\(N\\cos\\theta = mg\\) gives \\(\\tan\\theta = v^2/(rg)\\), so \\(\\tan\\theta\\) multiplies \\(rg\\).",
      },
      {
        v: Math.sqrt(r * RACE_G * Math.sin((th * Math.PI) / 180)),
        fb: "On a bank the normal force is not \\(mg\\). Its vertical part balances gravity, \\(N\\cos\\theta = mg\\), and that turns \\(\\sin\\theta\\) into \\(\\tan\\theta\\).",
      },
    ];
    ch.forEach((c) => {
      c.t = `${fmtNum(c.v)} m/s`;
    });
    return {
      kind: 1,
      r,
      th,
      tn,
      vok,
      amax: RACE_G * tn,
      choices: dedupe(ch),
      q: `A curve of radius \\(${r}\\ \\text{m}\\) is banked at \\(${th}^\\circ\\ (\\tan ${th}^\\circ = ${tn})\\). The track is icy, so there is no friction. At what speed can a car take the curve without sliding up or down the bank? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}N\\cos\\theta&=mg\\\\N\\sin\\theta&=\\tfrac{mv^2}{r}\\\\\\tan\\theta&=\\tfrac{v^2}{rg}\\\\v&=\\sqrt{rg\\tan\\theta}\\\\&=\\sqrt{${r}(10)(${tn})}\\\\&=${fmtNum(vok, true)}\\ \\text{m/s}\\end{aligned}`,
      after: `Faster than that the car slides up the bank, slower and it slides down. Real tracks have friction, which allows a range of speeds around this one.`,
    };
  }
  const F = pickOne([3000, 4000, 5000, 6000]),
    C = pickOne([0.3, 0.35, 0.4]),
    A = pickOne([1.8, 2, 2.2]),
    mass = pickOne([700, 750, 800]);
  const vok = Math.sqrt((2 * F) / (C * RACE_RHO * A));
  const ch = [
    { v: vok, ok: true },
    {
      v: Math.sqrt(F / (C * RACE_RHO * A)),
      fb: "Drag is \\(\\tfrac12C\\rho Av^2\\). Solving for \\(v\\) puts a 2 on top: \\(v = \\sqrt{2F/(C\\rho A)}\\).",
    },
    {
      v: Math.sqrt((2 * F) / (RACE_RHO * A)),
      fb: "The drag coefficient \\(C\\) belongs in the drag force. Leaving it out makes the drag look bigger, so the top speed comes out too low.",
    },
    {
      v: Math.sqrt((2 * F) / (C * A)),
      fb: "Drag depends on the density of the air, \\(\\rho\\). Without it the units don't even come out as a speed.",
    },
  ];
  ch.forEach((c) => {
    c.t = `${fmtNum(c.v)} m/s`;
  });
  return {
    kind: 2,
    F,
    C,
    A,
    mass,
    vok,
    choices: dedupe(ch),
    q: `On the long straight, the engine of a \\(${mass}\\ \\text{kg}\\) race car pushes it forward with \\(${F}\\ \\text{N}\\). Air drag is \\(\\tfrac12C\\rho Av^2\\) with \\(C = ${C}\\), \\(A = ${A}\\ \\text{m}^2\\), and \\(\\rho = 1.2\\ \\text{kg/m}^3\\). What is the car's top speed?`,
    work: `\\begin{aligned}F&=\\tfrac12C\\rho Av^2\\\\v&=\\sqrt{\\tfrac{2F}{C\\rho A}}\\\\&=\\sqrt{\\tfrac{2(${F})}{(${C})(1.2)(${A})}}\\\\&=${fmtNum(vok, true)}\\ \\text{m/s}\\end{aligned}`,
    after: `At top speed the push and the drag balance, so the net force is zero and the car stops speeding up. That's about ${Math.round(vok * 3.6)} km/h. The mass only sets how long it takes to get there.`,
  };
}
/* the path of a car on the track at speed v: position and heading after driving a distance s */
function racePath(m, v) {
  const r = m.r,
    L = 0.7 * r,
    hw = Math.max(5, 0.08 * r),
    need = (v * v) / r;
  let rp = r;
  if (m.kind === 0) {
    if (need > m.amax) rp = (v * v) / m.amax;
  } else rp = (v * v) / m.amax;
  const S = 2 * L + Math.PI * r;
  const at0 = (s) => {
    if (s <= L) return { x: r, y: -L + s, h: Math.PI / 2 };
    if (Math.abs(rp - r) < 1e-9 * r) {
      const u = s - L;
      if (u <= Math.PI * r) {
        const f = u / r;
        return { x: r * Math.cos(f), y: r * Math.sin(f), h: f + Math.PI / 2 };
      }
      return { x: -r, y: -(u - Math.PI * r), h: -Math.PI / 2 };
    }
    const f = (s - L) / rp;
    return { x: r - rp + rp * Math.cos(f), y: rp * Math.sin(f), h: f + Math.PI / 2 };
  };
  /* where it leaves the track, if it does */
  let sOff = null;
  if (Math.abs(rp - r) > 1e-9 * r) {
    for (let s = L; s <= L + Math.PI * rp * 1.2; s += r / 400) {
      const p = at0(s),
        d = Math.hypot(p.x, p.y);
      if (d > r + hw || d < r - hw) {
        sOff = s;
        break;
      }
    }
  }
  /* after leaving the track: skids on into the gravel (flat), stops at the wall (bank, too fast), or slides down into the infield (bank, too slow) */
  let sEnd = S,
    at = at0;
  if (sOff != null) {
    const b = at0(sOff),
      d = Math.hypot(b.x, b.y),
      outw = d > r,
      ux = b.x / d,
      uy = b.y / d,
      tx = Math.cos(b.h),
      ty = Math.sin(b.h);
    const fwd = 0.14 * r,
      side = (outw ? 1 : -1) * (m.kind === 1 ? 0.16 : 0.1) * r,
      D = m.kind === 1 && outw ? 0 : Math.hypot(fwd, side);
    sEnd = sOff + D;
    at = (s) => {
      if (s <= sOff) return at0(s);
      const u = D ? Math.min(1, (s - sOff) / D) : 0,
        e = u * (2 - u);
      return { x: b.x + e * (fwd * tx + side * ux), y: b.y + e * (fwd * ty + side * uy), h: b.h };
    };
  }
  return { r, L, hw, rp, S, sOff, sEnd, at, need };
}
function racePhysics(m, c) {
  if (m.kind === 2) {
    const vt = m.vok,
      k = m.F / (m.mass * vt),
      tEnd = Math.ceil(2.65 / k / 10) * 10;
    const v = (t) => vt * Math.tanh(k * t),
      x = (t) => (Math.log(Math.cosh(k * t)) * vt) / k;
    return {
      kind: 2,
      tEnd,
      vAt: v,
      xAt: x,
      vt,
      aim: c.v,
      miss: Math.abs(c.v - vt),
      hit: Math.abs(c.v - vt) <= raceTolerance(m),
    };
  }
  const P = racePath(m, c.v),
    G = racePath(m, m.vok);
  const tG = G.S / m.vok,
    tCar = P.sEnd / c.v;
  const off = P.sOff != null,
    tEnd = off ? tCar : Math.min(tCar, 1.4 * tG);
  const hit = Math.abs(c.v - m.vok) <= raceTolerance(m);
  return {
    kind: m.kind,
    P,
    G,
    tG,
    tEnd,
    off,
    slow: !off && !hit,
    done: !off && tCar <= tEnd + 1e-9,
    out: off && Math.hypot(P.at(P.sOff).x, P.at(P.sOff).y) > P.r,
    aim: c.v,
    miss: Math.abs(c.v - m.vok),
    hit,
  };
}
function raceNewMission(k) {
  for (let tries = 0; tries < 500; tries++) {
    const m = raceQuestions(k);
    if (!m || m.choices.length < 4) continue;
    const tol = raceTolerance(m);
    if (!m.choices.every((c) => c.ok || Math.abs(c.v - m.vok) >= 2.5 * tol)) continue;
    /* every wrong choice must fail where you can see it: slide off, or lose to the rival on the flat curve */
    if (
      !m.choices.every((c) => {
        if (c.ok) return true;
        const F = racePhysics(m, c);
        return m.kind === 2 || F.off || (m.kind === 0 && F.slow);
      })
    )
      continue;
    return m;
  }
}
function drawRaceCar(ctx, x, y, h, s, fill, ink, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha || 1;
  ctx.translate(x, y);
  ctx.rotate(-h);
  const l = Math.max(16, 4.6 * s),
    w = Math.max(9, 2 * s);
  ctx.fillStyle = ink;
  ctx.fillRect(-l * 0.32 - 3, -w / 2 - 2, 6, 3);
  ctx.fillRect(-l * 0.32 - 3, w / 2 - 1, 6, 3);
  ctx.fillRect(l * 0.3 - 3, -w / 2 - 2, 6, 3);
  ctx.fillRect(l * 0.3 - 3, w / 2 - 1, 6, 3);
  ctx.fillStyle = fill;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-l / 2, -w / 2);
  ctx.lineTo(l * 0.3, -w / 2);
  ctx.lineTo(l / 2, 0);
  ctx.lineTo(l * 0.3, w / 2);
  ctx.lineTo(-l / 2, w / 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.fillRect(-l / 2 - 1, -w / 2 - 1, 3, w + 2);
  ctx.restore();
}
function raceAnimation(t, F, m) {
  const canvas = startCanvas();
  if (!canvas) return;
  const { ctx, W, H, col } = canvas;
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre;
  const tt = pre ? 0 : Math.min(t, F.tEnd);
  ctx.font = "11px 'IBM Plex Mono', monospace";
  ctx.textBaseline = "middle";
  if (m.kind === 2) {
    /* the straight: lane marks slide by at the car's speed */
    const v = F.vAt(tt),
      x = F.xAt(tt),
      ry = 70,
      rh = 56,
      ppm = 5;
    ctx.fillStyle = col("--muted");
    ctx.globalAlpha = 0.25;
    ctx.fillRect(0, ry, W, rh);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, ry);
    ctx.lineTo(W, ry);
    ctx.moveTo(0, ry + rh);
    ctx.lineTo(W, ry + rh);
    ctx.stroke();
    ctx.strokeStyle = col("--ink");
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 2;
    const off = (x * ppm) % 40;
    for (let gx = -off; gx < W; gx += 40) {
      ctx.beginPath();
      ctx.moveTo(gx, ry + rh / 2);
      ctx.lineTo(gx + 20, ry + rh / 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    drawRaceCar(ctx, W * 0.32, ry + rh / 2 + 12, 0, 4, col("--petal-1"), col("--ink"));
    const gx = 46,
      gr = W - 14,
      gt = 160,
      gb = H - 34,
      vMax = Math.max(F.vt, ...m.choices.map((q) => q.v)) * 1.12;
    const GX = (u) => gx + (u / F.tEnd) * (gr - gx),
      GY = (s) => gb - (s / vMax) * (gb - gt);
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(gx, gt - 4);
    ctx.lineTo(gx, gb);
    ctx.lineTo(gr, gb);
    ctx.stroke();
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "left";
    ctx.fillText("speed (m/s)", gx - 34, gt - 18);
    const step = [25, 50, 100].find((s) => vMax / s <= 4) || 100;
    ctx.textAlign = "right";
    for (let s = 0; s <= vMax; s += step) {
      ctx.fillText(String(s), gx - 5, GY(s));
      if (s) {
        ctx.strokeStyle = col("--grid-line");
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(gx, GY(s));
        ctx.lineTo(gr, GY(s));
        ctx.stroke();
      }
    }
    const ts = F.tEnd <= 60 ? 10 : 20;
    ctx.textAlign = "center";
    for (let s = 0; s <= F.tEnd; s += ts) ctx.fillText(`${s} s`, GX(s), gb + 12);
    if (c) {
      ctx.strokeStyle = col("--accent");
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(gx, GY(c.v));
      ctx.lineTo(gr, GY(c.v));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = col("--accent");
      ctx.textAlign = "right";
      ctx.fillText("you", gr, GY(c.v) + (c.v > F.vt ? -9 : 9));
    }
    if (!pre) {
      ctx.strokeStyle = col("--ink");
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let u = 0; u <= tt; u += F.tEnd / 300) {
        const y = GY(F.vAt(u));
        if (u === 0) ctx.moveTo(GX(u), y);
        else ctx.lineTo(GX(u), y);
      }
      ctx.lineTo(GX(tt), GY(v));
      ctx.stroke();
    }
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "left";
    ctx.fillText(
      `t = ${tt.toFixed(1)} s   v = ${fmtNum(v)} m/s   drag = ${fmtNum(0.5 * m.C * RACE_RHO * m.A * v * v)} N`,
      12,
      14,
    );
    if (c && !pre) {
      ctx.fillStyle = col("--accent");
      ctx.fillText(`sent: ${c.t}`, 12, 30);
      ctx.fillStyle = col("--muted");
      ctx.textAlign = "right";
      ctx.fillText(`push ${m.F} N`, W - 12, 30);
      ctx.textAlign = "left";
    }
    if (ended) {
      ctx.font = "bold 12px 'IBM Plex Mono', monospace";
      ctx.fillStyle = col(F.hit ? "--good" : "--bad");
      ctx.fillText(
        F.hit ? "Right on the top speed" : `Top speed ${fmtNum(F.vt)} m/s, off by ${fmtNum(F.miss)} m/s`,
        12,
        46,
      );
      ctx.font = "11px 'IBM Plex Mono', monospace";
    }
    return;
  }
  /* top view of the curve */
  const P = F.P,
    G = F.G,
    r = P.r,
    hw = P.hw,
    mg = Math.max(10, 0.22 * r);
  const x0 = -r - hw - mg,
    x1 = r + hw + mg,
    y0 = -P.L - Math.max(8, 0.1 * r),
    y1 = r + hw + mg,
    top = 60,
    bot = H - 8;
  const s = Math.min((W - 16) / (x1 - x0), (bot - top) / (y1 - y0)),
    ox = (W - (x1 - x0) * s) / 2;
  const X = (x) => ox + (x - x0) * s,
    Y = (y) => bot - (y - y0) * s;
  const ring = (rad) => {
    ctx.beginPath();
    ctx.moveTo(X(rad), Y(y0));
    ctx.lineTo(X(rad), Y(0));
    ctx.arc(X(0), Y(0), rad * s, 0, Math.PI, true);
    ctx.lineTo(X(-rad), Y(y0));
  };
  /* outside: gravel (flat) or a wall (banked); inside: grass */
  ctx.fillStyle = col("--leaf");
  ctx.globalAlpha = 0.22;
  ctx.fillRect(0, top - 4, W, bot - top + 8);
  ctx.globalAlpha = 1;
  ctx.fillStyle = col(m.kind === 0 ? "--soil-seed" : "--muted");
  ctx.globalAlpha = 0.35;
  ring(r + hw + Math.min(mg, 0.12 * r));
  ctx.lineTo(X(r + hw + Math.min(mg, 0.12 * r)), Y(y0));
  ctx.closePath();
  ctx.save();
  ctx.clip();
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
  ctx.globalAlpha = 1;
  ctx.fillStyle = col("--leaf");
  ctx.globalAlpha = 0.22;
  ring(r - hw);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  /* the track itself */
  ctx.strokeStyle = col("--muted");
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2 * hw * s;
  ctx.lineCap = "butt";
  ring(r);
  ctx.stroke();
  ctx.globalAlpha = 1;
  if (m.kind === 1) {
    /* shading shows the bank: darker toward the outside */
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = col("--ink");
      ctx.globalAlpha = 0.05 * (i + 1);
      ctx.lineWidth = (hw * s) / 2;
      ring(r - hw + (hw * (i + 0.5)) / 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 3;
    ring(r + hw);
    ctx.stroke();
  }
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.2;
  ring(r + hw);
  ctx.stroke();
  ring(r - hw);
  ctx.stroke();
  ctx.strokeStyle = col("--rule");
  ctx.lineWidth = 1;
  ctx.setLineDash([6, 6]);
  ring(r);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "center";
  ctx.fillText(m.kind === 0 ? `flat, r = ${r} m` : `banked ${m.th}°, r = ${r} m`, X(0), Y(r * 0.25));
  ctx.fillStyle = col("--muted");
  ctx.fillText(m.kind === 0 ? "grass" : "infield", X(0), Y(r * 0.25) + 16);
  /* tire marks of the run so far, the rival, then the car */
  if (!pre && c) {
    const sNow = Math.min(c.v * tt, P.sEnd);
    ctx.strokeStyle = col("--accent");
    ctx.globalAlpha = 0.6;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let u = 0; u <= sNow; u += r / 60) {
      const q = P.at(Math.min(u, sNow));
      if (u === 0) ctx.moveTo(X(q.x), Y(q.y));
      else ctx.lineTo(X(q.x), Y(q.y));
    }
    const q = P.at(sNow);
    ctx.lineTo(X(q.x), Y(q.y));
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  if (m.kind === 0) {
    const sg = Math.min(m.vok * tt, G.S),
      q = G.at(sg);
    drawRaceCar(ctx, X(q.x) + (pre ? -14 : 0), Y(q.y), q.h, s, col("--muted"), col("--ink"), 0.55);
  }
  const sc = pre ? 0 : Math.min((c ? c.v : 0) * tt, P.sEnd),
    q = P.at(sc);
  drawRaceCar(ctx, X(q.x) + (m.kind === 0 && pre ? 14 : 0), Y(q.y), q.h, s, col("--petal-1"), col("--ink"));
  /* readouts */
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "left";
  ctx.fillText(
    `t = ${tt.toFixed(1)} s   v = ${c && !pre ? fmtNum(c.v) : "0"} m/s${c && !pre ? `   needs v²/r = ${String(Math.round(((c.v * c.v) / r) * 100) / 100)} m/s²` : ""}`,
    12,
    14,
  );
  if (c && !pre) {
    ctx.fillStyle = col("--accent");
    ctx.fillText(`sent: ${c.t}`, 12, 30);
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText(
      `${m.kind === 0 ? "grip gives at most μg" : "bank gives g tanθ"} = ${String(Math.round(m.amax * 100) / 100)} m/s²`,
      W - 12,
      30,
    );
    ctx.textAlign = "left";
  }
  if (ended) {
    ctx.font = "bold 12px 'IBM Plex Mono', monospace";
    ctx.fillStyle = col(F.hit ? "--good" : "--bad");
    ctx.fillText(
      F.hit
        ? m.kind === 0
          ? "Flat out, and it held"
          : "Right on the line"
        : F.off
          ? F.out
            ? m.kind === 0
              ? "Slid off into the gravel"
              : "Slid up into the wall"
            : "Slid down into the infield"
          : "The rival got there first",
      12,
      46,
    );
    ctx.font = "11px 'IBM Plex Mono', monospace";
  }
}
TOYS.race.game = {
  title: "Race the curves",
  intro: "The tires and the track follow the physics exactly. Pick the right speed and you take every curve flat out.",
  names: RACE_MISSIONS,
  make: raceNewMission,
  ms: 4600,
  sim: (m) => racePhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  draw: raceAnimation,
  outcome: (F, m) => {
    const v = fmtNum(m.vok);
    if (m.kind === 2)
      return F.hit
        ? `It topped out at ${v} m/s, just as you said.`
        : `It topped out at ${v} m/s, not ${fmtNum(F.aim)} m/s.`;
    if (F.hit)
      return m.kind === 0
        ? `At ${v} m/s friction gave every bit of grip it had, and the car held the curve.`
        : `At ${v} m/s the bank alone turned the car, with no friction needed.`;
    if (F.off)
      return F.out
        ? `At ${fmtNum(F.aim)} m/s the car needed more sideways force than ${m.kind === 0 ? "friction" : "the bank"} could give, so it slid outward.`
        : `At ${fmtNum(F.aim)} m/s the bank pushed the car inward more than the turn needed, so it slid down the bank.`;
    return `The curve was safe at ${fmtNum(F.aim)} m/s, but the rival took it at ${v} m/s and won.`;
  },
  right: "Fastest line!",
  go: "Race",
  pickFirst: "Pick a speed to race",
  again: "Race again with new numbers",
  cvLabel: "Race car on the curve",
  notReadyTitle: "The race car isn't built yet",
  notReady: "Each plant in your garden that blooms adds a part to the race car. Bloom all four to race it.",
};
