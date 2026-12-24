/* Chapter 6: Race car
   What you see, and where it is in this file:
   TOYS.race: its name, the names of its parts, and its messages
   raceToy: the toy itself, drawn part by part as plants bloom
   raceQuestions: the minigame's questions and answers
   raceSceneArt, raceCurveScene, raceStraightScene: its pictures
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
      t.puff(-3.4, 74.4, 2.5) +
      t.puff(-9.6, 68.6, 3.9) +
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
  return toyPicture(layers, label, "-15 17 136 84", true);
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
/* ---------- the minigame's pictures ----------
   The two curves are seen from above, and the straight from the side, with the car from the toy. */
const raceSceneArt = {
  /* a race car from above, nose to the right. (0, 0) is its middle; it is 30 long and 15 wide. */
  car: (seed, body, wing, helmet) => {
    const t = sketch(seed),
      box = (x, y, l, w, tone, pen = 0.85) =>
        t.shape(
          sketch.corners(
            [
              [x - l / 2, y - w / 2],
              [x + l / 2, y - w / 2],
              [x + l / 2, y + w / 2],
              [x - l / 2, y + w / 2],
            ],
            1.2,
          ),
          tone,
          pen,
          0,
        );
    return (
      t.lines(
        [
          [
            [-8, -6],
            [-8, 6],
          ],
          [
            [8, -5.6],
            [8, 5.6],
          ],
        ],
        1.1,
      ) +
      box(-8, -6.2, 8, 4, "tire") +
      box(-8, 6.2, 8, 4, "tire") +
      box(8, -5.8, 6.4, 3.2, "tire") +
      box(8, 5.8, 6.4, 3.2, "tire") +
      box(14.4, 0, 3, 11, wing, 0.8) +
      t.shape(
        [
          [-13, -3.2, 1],
          [-7, -4.4],
          [0, -4.2],
          [6, -2.6],
          [14.6, -1.5, 1],
          [14.6, 1.5, 1],
          [6, 2.6],
          [0, 4.2],
          [-7, 4.4],
          [-13, 3.2, 1],
        ],
        body,
        0.95,
        0,
      ) +
      t.fill(
        [
          [5.4, -2.6, 1],
          [8.2, -2.2, 1],
          [8.2, 2.2, 1],
          [5.4, 2.6, 1],
        ],
        "page",
        0,
      ) +
      t.shape(sketch.ring(-1.4, 0, 2.9, 8), helmet, 0.85, 0) +
      t.line(
        [
          [0.2, -1.6],
          [0.8, 0],
          [0.2, 1.6],
        ],
        1.1,
      ) +
      box(-14.6, 0, 3.4, 14.4, wing, 0.9)
    );
  },
  /* the same car from behind, for the little picture of the bank. (0, 0) is on the road under it. */
  behind: () => {
    const t = sketch(2111),
      tire = (x) =>
        t.shape(
          sketch.corners(
            [
              [x - 3, -8.6],
              [x + 3, -8.6],
              [x + 3, 0],
              [x - 3, 0],
            ],
            1.4,
          ),
          "tire",
          0.9,
          0,
        );
    return (
      t.shape(sketch.ring(0, -13.4, 3.4, 8), "yellow", 0.85, 0) +
      t.shape(
        [
          [-7, -2, 1],
          [-6.4, -9],
          [0, -11.4],
          [6.4, -9],
          [7, -2, 1],
        ],
        "coral",
        0.95,
        0.2,
      ) +
      tire(-9.4) +
      tire(9.4) +
      t.shape(
        sketch.corners(
          [
            [-11, -14.6],
            [11, -14.6],
            [11, -10.8],
            [-11, -10.8],
          ],
          0.8,
        ),
        "teal",
        0.85,
        0,
      )
    );
  },
  /* a wheel of the big car, so it can turn */
  wheel: (seed, r) => {
    const t = sketch(seed),
      at = (a, d) => [d * Math.cos(a), d * Math.sin(a)];
    return (
      t.shape(sketch.ring(0, 0, r, 14), "tire", 1.35, 0.6) +
      t.lines(
        Array.from({ length: 14 }, (_, k) => [at(k * 0.449 + 0.1, r * 0.72), at(k * 0.449 + 0.25, r * 0.95)]),
        0.75,
      ) +
      t.shape(sketch.ring(0, 0, r * 0.62, 11), "white", 1, 0.2) +
      t.lines(
        Array.from({ length: 5 }, (_, k) => [at(k * 1.2566 + 0.24, 2), at(k * 1.2566 + 0.36, r * 0.57)]),
        0.9,
      ) +
      t.shape(sketch.ring(0, 0, r * 0.17, 8), "yellow", 0.8, 0)
    );
  },
  /* a tree from above, or with snow on it */
  crown: (t, x, y, r, snow) => {
    const blob = Array.from({ length: 6 }, (_, i) => {
      const a = (i * Math.PI) / 3;
      return [
        [x + r * 0.8 * Math.cos(a - 0.5), y + r * 0.8 * Math.sin(a - 0.5), 1],
        [x + r * Math.cos(a - 0.16), y + r * Math.sin(a - 0.16)],
        [x + r * Math.cos(a + 0.2), y + r * Math.sin(a + 0.2)],
      ];
    }).flat();
    return (
      t.shape(blob, "leaf", 1, 0.5) +
      (snow
        ? t.shape(
            blob.map(([a, b, k]) => [x + (a - x) * 0.7 - r * 0.06, y + (b - y) * 0.7 - r * 0.08, k]),
            "page",
            0.7,
            0,
          )
        : t.lines(
            [0.5, 1.75, 3, 4.25, 5.5].map((a) =>
              [-0.45, 0, 0.45].map((d, i) => [
                x + r * (i === 1 ? 0.56 : 0.42) * Math.cos(a + d),
                y + r * (i === 1 ? 0.56 : 0.42) * Math.sin(a + d),
              ]),
            ),
            0.7,
          ))
    );
  },
};
/* where things go on the curves. Meters use the same scale both ways. */
function raceStage(W, H, P) {
  const { r, hw, L } = P,
    side = Math.max(10, 0.2 * r),
    top = 60,
    bot = H - 4,
    s = Math.min((W - 8) / (2 * (r + hw + side)), (bot - top) / (L + Math.max(10, 0.12 * r) + r + hw + side * 0.8)),
    X = (x) => W / 2 + x * s,
    y0 = top + (r + hw + side * 0.8) * s,
    Y = (y) => y0 - y * s;
  return { r, hw, L, s, X, Y, top, track: 2 * hw * s, size: Math.min(1.15, Math.max(0.72, (2 * hw * s) / 24.5)), side };
}
function raceCurveScene(W, H, F, m) {
  const { r, hw, L, s, X, Y, top, track, size, side } = raceStage(W, H, F.P),
    t = sketch(2129),
    A = raceSceneArt,
    icy = m.kind === 1,
    run = Math.min(side * 0.7, 0.14 * r),
    end = H + 3,
    /* the track is a straight up, a half circle and a straight down. This is the line x meters from the middle of the circle. */
    ring = (x) =>
      `M${X(x).toFixed(1)} ${end}V${Y(0).toFixed(1)}A${(x * s).toFixed(1)} ${(x * s).toFixed(1)} 0 0 0 ${X(-x).toFixed(1)} ${Y(0).toFixed(1)}V${end}`,
    arc = (x) =>
      `M${X(x).toFixed(1)} ${Y(0).toFixed(1)}A${(x * s).toFixed(1)} ${(x * s).toFixed(1)} 0 0 0 ${X(-x).toFixed(1)} ${Y(0).toFixed(1)}`,
    stripe = (d, tone, w, dash = "") =>
      `<path d="${d}" fill="none" stroke="var(--art-${tone})" stroke-width="${w.toFixed(1)}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`,
    land = icy ? "white-back" : "turf",
    cx = X(0),
    cy = Y(0),
    inner = (r - hw) * s;
  /* gravel all around a flat curve, a wall around a banked one */
  const pebbles = icy
    ? ""
    : Array.from({ length: 34 }, () => {
        const a = t.random() * Math.PI,
          d = (r + hw + run * (0.25 + 0.55 * t.random())) * s;
        return t.dot(cx + d * Math.cos(a), cy - d * Math.sin(a), 0.9, "seedhead");
      }).join("");
  const bank = icy
    ? [0, 1, 2, 3]
        .map(
          (i) =>
            `<g opacity="${(0.09 * i).toFixed(2)}">${stripe(ring(r - hw + (hw * (i + 0.5)) / 2), "blue", (hw * s) / 2 + 0.6)}</g>`,
        )
        .join("") +
      /* lines down the slope */
      t.lines(
        Array.from({ length: 15 }, (_, i) => {
          const a = ((i + 0.5) * Math.PI) / 15;
          return [
            [cx + (r + hw * 0.86) * s * Math.cos(a), cy - (r + hw * 0.86) * s * Math.sin(a)],
            [cx + (r + hw * 0.5) * s * Math.cos(a), cy - (r + hw * 0.5) * s * Math.sin(a)],
          ];
        }),
        0.6,
        "sky-back",
      )
    : "";
  /* the start line in front of the car, and the checkered finish where the curve is over */
  const line = Y(-L) - 17 * size,
    cell = track / 6,
    check = Array.from({ length: 12 }, (_, i) => {
      const [a, b] = [i % 6, Math.floor(i / 6)];
      return (a + b) % 2
        ? `<path d="M${(X(-r - hw) + a * cell).toFixed(1)} ${(Y(-L) + b * cell).toFixed(1)}h${cell.toFixed(1)}v${cell.toFixed(1)}h${(-cell).toFixed(1)}z" fill="var(--art-pen)"/>`
        : "";
    }).join("");
  const corner = Math.max(9, Math.min(16, W * 0.036)),
    trees = [
      [corner + 6, top + 16, corner],
      [W - corner - 6, top + 14, corner * 1.05],
      [corner * 2.7 + 8, top + 8, corner * 0.62],
      [W - corner * 2.9 - 6, top + 7, corner * 0.6],
    ],
    /* the road's slope, drawn at its real angle */
    wide = Math.min(74, inner * 0.58),
    wx = cx - inner * 0.12,
    tall = wide * Math.tan(((m.th || 0) * Math.PI) / 180),
    foot = cy - 21;
  const middle = icy
    ? t.shape(
        sketch.corners(
          [
            [wx - wide / 2, foot],
            [wx + wide / 2, foot],
            [wx + wide / 2, foot - tall],
          ],
          1.2,
        ),
        "white",
        1.05,
        0,
      ) +
      sceneLine(
        `M${(wx - wide / 2 + 17).toFixed(1)} ${foot.toFixed(1)}A17 17 0 0 0 ${(wx - wide / 2 + 17 * Math.cos((m.th * Math.PI) / 180)).toFixed(1)} ${(foot - 17 * Math.sin((m.th * Math.PI) / 180)).toFixed(1)}`,
        "art-pen",
        1.1,
      ) +
      sceneText(wx - wide / 2 + 21, foot - 3.6, `${m.th}°`, "art-pen", "start", 0, "") +
      `<g transform="translate(${(wx + wide * 0.1).toFixed(1)} ${(foot - tall * 0.6).toFixed(1)}) rotate(${-m.th}) scale(${(0.35 + wide / 115).toFixed(2)})">${A.behind()}</g>`
    : A.crown(t, cx - inner * 0.47, cy - inner * 0.52, corner * 0.95) +
      A.crown(t, cx - inner * 0.08, cy - inner * 0.72, corner * 0.8) +
      A.crown(t, cx + inner * 0.42, cy - inner * 0.55, corner * 1.05) +
      props.board(t, cx, cy - 26, "flat curve");
  const start = track * 0.27;
  return (
    props.band(W, top, H + 2, land) +
    t.line(
      [
        [-6, top],
        [W * 0.35, top + 0.4],
        [W * 0.7, top - 0.4],
        [W + 6, top],
      ],
      1.2,
    ) +
    trees.map(([x, y, k]) => A.crown(t, x, y + k * 0.4, k, icy)).join("") +
    (icy
      ? ""
      : stripe(ring(r), "pen", 2 * (hw + run) * s + 2) + stripe(ring(r), "seed", 2 * (hw + run) * s) + pebbles) +
    stripe(ring(r), "pen", track + (icy ? 9 : 2.4)) +
    (icy
      ? stripe(ring(r), "red", track + 6.6) +
        stripe(ring(r), "page", track + 6.6, "9 9") +
        stripe(ring(r), "pen", track + 2.2)
      : "") +
    stripe(ring(r), icy ? "page" : "tire", track) +
    bank +
    `<path d="${ring(r - hw)}Z" fill="var(--art-${land})" stroke="var(--art-pen)" stroke-width="1.2"/>` +
    (icy
      ? ""
      : stripe(arc(r - hw), "pen", 5) + stripe(arc(r - hw), "page", 3.2) + stripe(arc(r - hw), "red", 3.2, "7 7")) +
    stripe(ring(r), icy ? "sky-back" : "page", 1.3, "7 7") +
    sceneLine(
      `M${X(r - hw).toFixed(1)} ${line.toFixed(1)}H${X(r + hw).toFixed(1)}`,
      icy ? "art-pen" : "art-page",
      2.4,
    ) +
    `<path d="M${X(-r - hw).toFixed(1)} ${Y(-L).toFixed(1)}h${track.toFixed(1)}v${(2 * cell).toFixed(1)}h${(-track).toFixed(1)}z" fill="var(--art-page)"/>` +
    check +
    middle +
    (icy ? "" : [-0.62, 0.7].map((f, i) => props.tuft(t, cx + inner * f, cy - 12 - i * 5)).join("")) +
    /* the radius, from the middle of the circle to the middle of the track */
    sceneLine(`M${cx.toFixed(1)} ${cy.toFixed(1)}H${X(r).toFixed(1)}`, "art-pen", 1.3, "4 4") +
    t.dot(cx, cy, 2.6) +
    props.board(t, cx + inner * 0.52, cy, `r = ${r} m`) +
    scenePart("panel", "", true) +
    scenePart("marks") +
    scenePart("dust", "", true) +
    (icy
      ? ""
      : scenePart(
          "rival",
          `<g transform="translate(0 ${(-start).toFixed(1)})">${A.car(2137, "purple", "yellow", "white")}</g>`,
        )) +
    scenePart(
      "car",
      `<g transform="translate(0 ${icy ? 0 : start.toFixed(1)})">${A.car(2141, "coral", "teal", "yellow")}</g>`,
    ) +
    scenePart("words")
  );
}
function raceStraightScene(W, H, F, m) {
  const t = sketch(2153),
    A = raceSceneArt,
    { gx, gr, gt, gb, GX, GY, vMax, road, k, cx } = raceStraight(W, H, F, m),
    c = GAME.pick == null ? null : m.choices[GAME.pick],
    tile = 300,
    again = (art) =>
      [0, 1, 2, 3]
        .filter((i) => i * tile < W + tile)
        .map((i) => sceneAt(i * tile, 0, art))
        .join(""),
    grass = road - 14,
    far =
      props.tree(t, 34, grass + 1, 32) +
      props.bush(t, 74, grass + 1, 0.9) +
      props.flag(t, 118, grass, 30, "yellow") +
      props.flag(t, 140, grass, 30, "teal") +
      props.flag(t, 162, grass, 30, "pink") +
      props.tree(t, 206, grass + 1, 40) +
      props.tree(t, 236, grass + 1, 27) +
      props.bush(t, 272, grass + 1, 0.8),
    step = [25, 50, 100].find((s) => vMax / s <= 4) || 100,
    ts = F.tEnd <= 60 ? 10 : 20;
  let axes = "";
  for (let s = 0; s <= vMax; s += step)
    axes +=
      sceneText(gx - 6, GY(s) + 4, String(s), "muted", "end") +
      (s ? sceneLine(`M${gx} ${GY(s).toFixed(1)}H${gr}`, "grid-line") : "");
  for (let s = 0; s <= F.tEnd; s += ts)
    axes += sceneText(Math.min(GX(s), W - 4 - `${s} s`.length * 3.3), gb + 16, `${s} s`, "muted", "middle");
  return (
    scenePart("far", again(far)) +
    props.band(W, grass, road + 26, "turf") +
    props.band(W, road - 7, road + 15, "tire") +
    t.line(
      [
        [-6, grass],
        [W * 0.4, grass + 0.4],
        [W + 6, grass],
      ],
      1.1,
    ) +
    sceneLine(`M-2 ${road - 7}H${W + 2}`, "art-pen", 1.1) +
    sceneLine(`M-2 ${road + 15}H${W + 2}`, "art-pen", 1.1) +
    sceneLine(`M-2 ${road + 26}H${W + 2}`, "art-pen", 1.2) +
    scenePart("near", sceneLine(`M-40 ${road + 9}H${W + 80}`, "art-page", 2.4, "18 22")) +
    /* the car from the toy, with wheels that turn */
    `<g transform="translate(${(cx - 60 * k).toFixed(1)} ${(road - 91.8 * k).toFixed(1)}) scale(${k})">` +
    raceArt.wing(true) +
    raceArt.driver(true) +
    raceArt.body(true) +
    `<g transform="translate(28 75.6)">${scenePart("wheel1", A.wheel(2161, 16.2))}</g><g transform="translate(96 78)">${scenePart("wheel2", A.wheel(2179, 13.7))}</g></g>` +
    scenePart(
      "wind",
      t.lines(
        [
          [
            [cx - 48, road - 50],
            [cx - 66, road - 50.4],
          ],
          [
            [cx - 34, road - 57],
            [cx - 62, road - 57.4],
          ],
          [
            [cx + 32, road - 55],
            [cx + 12, road - 55.4],
          ],
        ],
        1.1,
        "ground",
      ),
    ) +
    scenePart("forces") +
    axes +
    sceneText(gx - 34, gt - 14, "speed (m/s)", "muted") +
    sceneLine(`M${gx} ${gt - 4}V${gb}H${gr}`, "ink", 1.6) +
    (c
      ? sceneLine(`M${gx} ${GY(c.v).toFixed(1)}H${gr}`, "accent", 2, "6 4") +
        sceneText(gr, GY(c.v) + (c.v > F.vt ? -6 : 14), "you", "accent", "end")
      : "") +
    scenePart("curve") +
    scenePart("words")
  );
}
function raceStraight(W, H, F, m) {
  const gx = 46,
    gr = W - 14,
    gt = 202,
    gb = H - 26,
    vMax = Math.max(F.vt, ...m.choices.map((q) => q.v)) * 1.08;
  return {
    gx,
    gr,
    gt,
    gb,
    vMax,
    GX: (u) => gx + (u / F.tEnd) * (gr - gx),
    GY: (s) => gb - (s / vMax) * (gb - gt),
    road: 143 /* where the tires touch */,
    k: 0.7 /* the car's size next to the toy */,
    cx: W / 2,
  };
}
function raceAnimation(t, F, m) {
  const S = openScene((W, H) => (m.kind === 2 ? raceStraightScene(W, H, F, m) : raceCurveScene(W, H, F, m)));
  if (!S) return;
  const { W, H } = S,
    c = GAME.pick == null ? null : m.choices[GAME.pick],
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre,
    tt = pre ? 0 : Math.min(t, F.tEnd),
    gap = "\u00a0\u00a0 ",
    sent = c && !pre ? sceneText(12, 33, `sent: ${c.t}`, "accent") : "",
    result = (s) => (ended ? sceneText(12, 50, s, F.hit ? "good" : "bad", "start", 12) : "");
  if (m.kind === 2) {
    const { GX, GY, gr, road, cx } = raceStraight(W, H, F, m),
      v = F.vAt(tt),
      drag = 0.5 * m.C * RACE_RHO * m.A * v * v,
      /* the road slides by in step with the car's speed, slowed down enough to follow with your eyes */
      gone = (F.xAt(tt) / F.xAt(F.tEnd)) * 1500;
    S.move("near", -(gone % 40), 0);
    S.move("far", -((gone * 0.3) % 300), 0);
    S.move("wheel1", 0, 0, gone * 1.7);
    S.move("wheel2", 0, 0, gone * 2);
    S.show("wind", !pre && !ended);
    S.fade("wind", v / F.vt);
    const L = (f) => (f / m.F) * Math.min(44, W / 2 - 62),
      nose = cx + 42,
      tail = cx - 46,
      y = road - 24;
    S.fill(
      "forces",
      sceneArrow(nose + 4, y, nose + 4 + L(m.F), y, "accent", 3, "", "card") +
        sceneText(W - 8, road - 62, `push ${m.F} N`, "accent", "end") +
        (L(drag) > 9 ? sceneArrow(tail - 2, y, tail - 2 - L(drag), y, "bad", 3, "", "card") : "") +
        sceneText(8, road - 62, `drag ${fmtNum(drag)} N`, "bad"),
    );
    let d = `M${GX(0)} ${GY(0)}`;
    for (let u = F.tEnd / 150; u < tt; u += F.tEnd / 150) d += `L${GX(u).toFixed(1)} ${GY(F.vAt(u)).toFixed(1)}`;
    S.fill("curve", pre ? "" : sceneLine(`${d}L${GX(tt).toFixed(1)} ${GY(v).toFixed(1)}`, "ink", 2.3));
    S.fill(
      "words",
      sceneText(12, 18, `t = ${tt.toFixed(1)} s${gap}v = ${fmtNum(v)} m/s`) +
        sent +
        result(F.hit ? "Right on the top speed" : `Top speed ${fmtNum(F.vt)} m/s, off by ${fmtNum(F.miss)} m/s`),
    );
    return;
  }
  const { r, X, Y, s, track, size } = raceStage(W, H, F.P),
    P = F.P,
    icy = m.kind === 1,
    now = pre || !c ? 0 : Math.min(c.v * tt, P.sEnd),
    q = P.at(now),
    deg = (h) => (-h * 180) / Math.PI;
  S.move("car", X(q.x), Y(q.y), deg(q.h), size);
  if (!icy) {
    const g = F.G.at(Math.min(m.vok * tt, F.G.S));
    S.move("rival", X(g.x), Y(g.y), deg(g.h), size);
  }
  /* two tire marks behind the car */
  let marks = "";
  if (!pre && c)
    for (const side of [-1, 1]) {
      const off = (icy ? 0 : track * 0.27) + side * 4.6,
        at = (u) => {
          const p = P.at(u),
            k = off;
          return `${(X(p.x) + k * Math.sin(p.h)).toFixed(1)} ${(Y(p.y) + k * Math.cos(p.h)).toFixed(1)}`;
        };
      let d = `M${at(0)}`;
      for (let u = r / 24; u < now; u += r / 24) d += `L${at(u)}`;
      marks += sceneLine(`${d}L${at(now)}`, "art-pen", 1.3);
    }
  S.fill("marks", marks ? `<g opacity=".5">${marks}</g>` : "");
  /* gravel or snow flying up once it is off the track, or sparks at the wall */
  const lost = !pre && F.off && now >= P.sOff - 1e-9;
  S.show("dust", lost);
  if (lost) {
    const b = sketch(2203);
    S.fill(
      "dust",
      icy && F.out
        ? props.burst(b, 17 * size, 2, 7, -80, 80, 5, "red")
        : b.puff(-20, -5, 3.6) + b.puff(-27, 4, 4.6) + b.puff(-17, 8, 2.8),
    );
    S.move("dust", X(q.x), Y(q.y), deg(q.h));
  }
  /* what the turn needs and what the track can give */
  S.show("panel", !!c && !pre);
  if (c && !pre) {
    const x = X(0),
      y = Y(0) + 17,
      w = Math.min(84, (r - P.hw) * s - 4),
      two = (n) => String(n < 0.05 ? +n.toPrecision(1) : Math.round(n * 100) / 100),
      col = (cx, a, b2, v) =>
        sceneText(cx, y + 14, a, "art-pen", "middle", 0, "") +
        sceneText(cx, y + 28, b2, "art-pen", "middle", 0, "") +
        sceneText(cx, y + 43, `${v} m/s²`, "art-pen", "middle", 11.5, "");
    S.fill(
      "panel",
      sketch(2207).shape(
        sketch.corners(
          [
            [x - w, y],
            [x + w, y],
            [x + w, y + 50],
            [x - w, y + 50],
          ],
          3,
        ),
        "white",
        1,
        0.4,
      ) +
        sceneLine(`M${x.toFixed(1)} ${(y + 5).toFixed(1)}v40`, "art-pen", 0.9) +
        col(x - w / 2, "turn needs", "v²/r =", two((c.v * c.v) / r)) +
        col(x + w / 2, icy ? "bank gives" : "grip limit", icy ? "g tanθ =" : "μg =", two(m.amax)),
    );
  }
  S.fill(
    "words",
    sceneText(12, 18, `t = ${tt.toFixed(1)} s${gap}v = ${c && !pre ? fmtNum(c.v) : "0"} m/s`) +
      sent +
      result(
        F.hit
          ? icy
            ? "Right on the line"
            : "Flat out, and it held"
          : F.off
            ? F.out
              ? icy
                ? "Slid up into the wall"
                : "Slid off into the gravel"
              : "Slid down into the infield"
            : "The rival got there first",
      ),
  );
}
TOYS.race.game = {
  title: "Race the curves",
  intro: "The tires and the track follow the physics exactly. Pick the right speed and you take every curve flat out.",
  names: RACE_MISSIONS,
  make: raceNewMission,
  ms: 4600,
  sim: (m) => racePhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  svg: true,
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
