/* Chapter 2: Sailboat
   What you see, and where it is in this file:
   TOYS.sail: its name, the names of its parts, and its messages
   sailToy: the toy itself, drawn part by part as plants bloom
   sailQuestions: the minigame's questions and answers
   sailSceneArt, sailScene: its pictures
   sailAnimation: the minigame's animation
   TOYS.sail.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.sail = {
  eyebrow: "The harbor",
  thing: "sailboat",
  parts: ["hull", "mast", "sails", "flag"],
  svg: sailToy,
  route: "sail",
  ready: "Your sailboat is ready",
  readyText: "Set a course with vectors and sail it to the island.",
  go: "Go to the harbor",
  count: (n, t) => `${n} of ${t} sailboat parts`,
  wait: "Each plant that blooms adds a part. When all four bloom, you can sail it to the island.",
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. have = false gives the dashed
   outline of a part that isn't earned yet. Once all four are there, the wind picks up. It blows from behind: the bow, the
   small sail in front and the flag all point right. */
const sailArt = {
  mast: (have) => {
    const t = sketch(181);
    if (!have)
      return t.missing(
        [
          [60, 13],
          [60, 127],
        ],
        false,
      );
    return (
      t.shape(
        [
          [58.2, 14, 1],
          [61.8, 14, 1],
          [62.6, 70],
          [63, 132, 1],
          [57, 132, 1],
          [57.4, 70],
        ],
        "wood",
        1,
      ) +
      t.shape(sketch.ring(60, 12, 2.6, 8), "yellow", 0.85, 0.35) +
      t.rod(
        [
          [60, 120.4],
          [16, 118.6],
        ],
        "wood",
        3.3,
      )
    );
  },
  sails: (have) => {
    const t = sketch(191),
      main = [
        [55, 27, 1],
        [41, 50],
        [28, 80],
        [18, 114.6, 1],
        [36, 117],
        [54.6, 115.6, 1],
        [53.4, 70],
      ],
      front = [
        [65.4, 38, 1],
        [72.4, 62],
        [86, 92],
        [105, 117.4, 1],
        [85, 120],
        [65.2, 118, 1],
        [68.4, 80],
      ];
    if (!have) return t.missing(main) + t.missing(front);
    return (
      t.shape(front, "yellow", 1.1) +
      t.lines(
        [
          [
            [77.6, 77],
            [68.4, 79.6],
          ],
          [
            [90.6, 99.4],
            [68, 101.6],
          ],
        ],
        0.65,
      ) +
      t.shape(main, "white", 1.15) +
      t.fill(
        [
          [53.4, 92, 1],
          [40, 93],
          [24.2, 92, 1],
          [21.2, 102.4, 1],
          [38, 104.4],
          [54, 103.4, 1],
        ],
        "teal",
        0,
      ) +
      t.lines(
        [
          [
            [53.6, 92],
            [40, 93],
            [24.4, 92],
          ],
          [
            [54, 103.4],
            [38, 104.4],
            [21.2, 102.6],
          ],
          [
            [53.6, 50],
            [41, 50.4],
          ],
        ],
        0.7,
      ) +
      t.line(main, 1.15, "pen", true) +
      /* number 2, for Chapter 2 */
      t.line(
        [
          [41, 70.4],
          [44, 66],
          [48.2, 68],
          [47.4, 73.4],
          [41, 82, 1],
          [50.4, 81.6],
        ],
        1.45,
      )
    );
  },
  flag: (have) => {
    const t = sketch(193),
      cloth = [
        [62, 15, 1],
        [70, 13],
        [77, 16.6],
        [87, 14.6, 1],
        [82.4, 20, 1],
        [87.6, 25.4, 1],
        [77, 26.6],
        [70, 23.4],
        [62.2, 25.4, 1],
      ];
    if (!have) return t.missing(cloth);
    return (
      t.shape(cloth, "pink", 1.05) +
      t.lines(
        [
          [
            [66, 18.6],
            [71.6, 17.4],
          ],
          [
            [72.6, 21.8],
            [78, 22.6],
          ],
        ],
        0.65,
      )
    );
  },
  hull: (have) => {
    const t = sketch(197),
      hull = [
        [7, 125, 1],
        [30, 130.4],
        [60, 131.8],
        [90, 129],
        [114, 121.4, 1],
        [107, 138],
        [95, 152.4, 1],
        [60, 154],
        [27, 152.4, 1],
        [14, 141],
      ];
    if (!have) return t.missing(hull);
    return (
      t.shape(hull, "coral", 1.25) +
      t.fill(
        [
          [8, 126, 1],
          [30, 131.2],
          [60, 132.6],
          [90, 129.8],
          [112.4, 122.8, 1],
          [110, 129, 1],
          [90, 135.6],
          [60, 138.2],
          [30, 137],
          [11, 132.4, 1],
        ],
        "page",
        0,
      ) +
      t.line(
        [
          [10.6, 132.6],
          [30, 137.2],
          [60, 138.4],
          [90, 135.8],
          [110.4, 129],
        ],
        0.8,
      ) +
      t.line(hull, 1.25, "pen", true) +
      [34, 52, 70].map((x) => t.shape(sketch.ring(x, 144.4, 3.3, 8), "sky", 0.85, 0.35)).join("") +
      t.lines(
        [
          [
            [84, 142.6],
            [98, 139],
          ],
          [
            [84, 147],
            [93, 145],
          ],
        ],
        0.65,
      )
    );
  },
  sea: () => {
    const t = sketch(199),
      crest = Array.from({ length: 13 }, (_, i) => [2 + i * 9.7, i % 2 ? 153.6 : 148.6]);
    return (
      t.fill(
        [...crest, [118, 158], [112, 164.6], [92, 163.4], [74, 166.4], [50, 164.6], [30, 166.6], [8, 164], [2, 158]],
        "blue",
        0.6,
      ) +
      t.line(crest, 1.2, "ground") +
      t.lines(
        [
          [
            [16, 159],
            [22, 157.4],
            [28, 159.2],
          ],
          [
            [52, 160.4],
            [58, 158.8],
            [64, 160.6],
          ],
          [
            [88, 158.6],
            [94, 157],
            [100, 158.8],
          ],
        ],
        0.85,
        "page",
      )
    );
  },
  wind: () => {
    const t = sketch(211),
      gull = (x, y, s) =>
        t.line(
          [
            [x - 6 * s, y - 1.4 * s],
            [x - 3 * s, y - 3.4 * s],
            [x, y, 1],
            [x + 3 * s, y - 3.4 * s],
            [x + 6 * s, y - 1.4 * s],
          ],
          0.95,
          "ground",
        );
    return (
      t.lines(
        [
          [
            [4, 58],
            [22, 57.4],
            [28, 54],
            [25, 50.6],
            [21.8, 53],
          ],
          [
            [2, 68],
            [22, 68.6],
          ],
          [
            [8, 78],
            [19, 78.4],
          ],
        ],
        1,
        "ground",
      ) +
      gull(24, 26, 1) +
      gull(39, 16, 0.75) +
      gull(105, 46, 0.8)
    );
  },
};
function sailToy(have, label) {
  const [hull, mast, sails, flag] = have;
  return toyPicture(
    [
      sailArt.mast(mast),
      sailArt.sails(sails),
      sailArt.flag(flag),
      sailArt.hull(hull),
      sailArt.sea(),
      have.every(Boolean) && sailArt.wind(),
    ],
    label,
  );
}
/* ---------- Chapter 2: sail to the island ----------
   Map units are km, x east and y north. Each choice carries `end`, where the boat stops, and `aim`, where its bow points.
   The boat reaches the island when it stops within ISLE_R × (distance to the island) of the island's center.
   sailNewMission redraws until every wrong choice stops at least 2.5 island radii away, so a miss is always easy to see. */
const SAIL_MISSIONS = ["Plot the course", "Beat the wind", "Turn toward the island"],
  ISLE_R = 0.08;
const vectorTex = (x, y) => {
  const t = [];
  if (x) t.push(`${x}\\hat{\\imath}`);
  if (y) t.push(`${y < 0 ? "-" : t.length ? "+" : ""}${Math.abs(y)}\\hat{\\jmath}`);
  return t.length ? t.join("") : "0";
};
const vectorText = (x, y) =>
  vectorTex(x, y)
    .replace(/\\hat\{\\imath\}/g, "î")
    .replace(/\\hat\{\\jmath\}/g, "ĵ")
    .replace(/-/g, "−")
    .replace(/\+/g, " + ")
    .replace(/([\dîĵ])−/g, "$1 − ");
const SAIL_VECTORS = [];
for (let a = -13; a <= 13; a++)
  for (let b = -13; b <= 13; b++) if ([25, 100, 169].includes(a * a + b * b)) SAIL_VECTORS.push([a, b]);
const rotateVector = (v, deg) => {
  const r = (deg * Math.PI) / 180,
    c = Math.cos(r),
    s = Math.sin(r);
  return [v[0] * c - v[1] * s, v[0] * s + v[1] * c];
};
function sailQuestions(k) {
  if (k === 0) {
    const [a, b] = pickOne([
        [3, 4],
        [4, 3],
        [6, 8],
        [8, 6],
        [5, 12],
        [12, 5],
        [9, 12],
        [12, 9],
      ]),
      sx = pickOne([1, -1]),
      sy = pickOne([1, -1]);
    const X = sx * a,
      Y = sy * b,
      d = Math.hypot(a, b),
      th = (Math.atan2(b, a) * 180) / Math.PI,
      ew = sx > 0 ? "east" : "west",
      ew2 = sx > 0 ? "west" : "east",
      ns = sy > 0 ? "north" : "south";
    const at = (dist, ang, s) => [
      s * dist * Math.cos((ang * Math.PI) / 180),
      sy * dist * Math.sin((ang * Math.PI) / 180),
    ];
    const ch = [
      { t: `${d} km, ${fmtNum(th)}° ${ns} of ${ew}`, ok: true, end: [X, Y] },
      {
        t: `${d} km, ${fmtNum(90 - th)}° ${ns} of ${ew}`,
        end: at(d, 90 - th, sx),
        fb: `That angle is measured from the wrong line. Measured from the east west line, the side opposite the angle is the ${ns} distance, so tan θ = ${b}/${a}.`,
      },
      {
        t: `${a + b} km, ${fmtNum(th)}° ${ns} of ${ew}`,
        end: at(a + b, th, sx),
        fb: "Distances only add like plain numbers when they point the same way. These two legs are at a right angle, so use the Pythagorean theorem.",
      },
      {
        t: `${d} km, ${fmtNum(th)}° ${ns} of ${ew2}`,
        end: [-X, Y],
        fb: `The island is to the ${ew}. Heading ${ew2} flips the sign of the x component.`,
      },
    ];
    ch.forEach((c) => (c.aim = c.end));
    return {
      kind: 0,
      isle: [X, Y],
      choices: shuffle(ch),
      q: `The island is \\(${a}\\ \\text{km}\\) ${ew} and \\(${b}\\ \\text{km}\\) ${ns} of the harbor. The boat sails in a straight line. What course should you set?`,
      work: `\\begin{aligned}d&=\\sqrt{${a}^2+${b}^2}=${d}\\ \\text{km}\\\\\\theta&=\\tan^{-1}\\tfrac{${b}}{${a}}=${fmtNum(th, true)}^\\circ\\\\&\\phantom{=}\\ \\text{${ns} of ${ew}}\\end{aligned}`,
    };
  }
  if (k === 1) {
    const X = pickOne([4, 5, 6, 7, 8, 9]) * pickOne([1, -1]),
      Y = pickOne([3, 4, 5, 6, 7, 8]) * pickOne([1, -1]);
    const wx = pickOne([-3, -2, -1, 0, 1, 2, 3]),
      wy = pickOne([-3, -2, -1, 0, 1, 2, 3]),
      Dx = X - wx,
      Dy = Y - wy;
    const v = (x, y) => `\\((${vectorTex(x, y)})\\ \\text{km}\\)`;
    const ch = [
      { t: v(Dx, Dy), plain: vectorText(Dx, Dy) + " km", ok: true, aim: [Dx, Dy], end: [X, Y] },
      {
        t: v(X, Y),
        plain: vectorText(X, Y) + " km",
        aim: [X, Y],
        end: [X + wx, Y + wy],
        fb: "That points straight at the island, but the wind pushes the boat \\(\\vec W\\) on top of whatever it sails. Sail \\(\\vec R-\\vec W\\) so the two add up to \\(\\vec R\\).",
      },
      {
        t: v(X + wx, Y + wy),
        plain: vectorText(X + wx, Y + wy) + " km",
        aim: [X + wx, Y + wy],
        end: [X + 2 * wx, Y + 2 * wy],
        fb: "Adding \\(\\vec W\\) counts the wind twice, since it already pushes the boat \\(\\vec W\\). Subtract it instead.",
      },
      {
        t: v(wx - X, wy - Y),
        plain: vectorText(wx - X, wy - Y) + " km",
        aim: [wx - X, wy - Y],
        end: [2 * wx - X, 2 * wy - Y],
        fb: "That is \\(\\vec W-\\vec R\\), the right vector pointing backward. Order matters when you subtract.",
      },
    ];
    return {
      kind: 1,
      isle: [X, Y],
      wind: [wx, wy],
      choices: dedupe(ch),
      q: `The island is at \\(\\vec R=(${vectorTex(X, Y)})\\ \\text{km}\\) from the harbor. During the trip, wind and current also push the boat \\(\\vec W=(${vectorTex(wx, wy)})\\ \\text{km}\\). What displacement \\(\\vec D\\) should the boat sail through the water?`,
      work: `\\begin{aligned}\\vec D+\\vec W&=\\vec R\\\\\\vec D=\\vec R-\\vec W&=(${vectorTex(Dx, Dy)})\\ \\text{km}\\end{aligned}`,
    };
  }
  const B = pickOne(SAIL_VECTORS),
    A = pickOne(SAIL_VECTORS.filter((p) => p[0] * p[0] + p[1] * p[1] >= 100));
  const nA = Math.hypot(...A),
    nB = Math.hypot(...B),
    dot = A[0] * B[0] + A[1] * B[1],
    cross = B[0] * A[1] - B[1] * A[0];
  const th = (Math.acos(Math.max(-1, Math.min(1, dot / (nA * nB)))) * 180) / Math.PI;
  if (cross <= 0 || th < 25 || th > 80) return null;
  const hB = B.map((x) => x / nB),
    turn = (deg) => {
      const e = rotateVector(hB, deg).map((x) => x * nA);
      return { t: `${fmtNum(deg)}° left`, end: e, aim: e, deg };
    };
  const ch = [
    Object.assign(turn(th), { ok: true }),
    Object.assign(turn(90 - th), {
      fb: "That angle has sin θ equal to the cosine you found, so it came from sin⁻¹. The dot product gives cos θ; use cos⁻¹.",
    }),
    Object.assign(turn(180 - th), {
      fb: "That angle has the right size cosine with the wrong sign. Check the signs as you multiply the components.",
    }),
  ];
  const q2 = dot / (nA * nA);
  if (nA !== nB && Math.abs(q2) <= 1)
    ch.push(
      Object.assign(turn((Math.acos(q2) * 180) / Math.PI), {
        fb: "Divide the dot product by both magnitudes, A times v, not by A twice.",
      }),
    );
  if (ch.length < 4) {
    const e = rotateVector(hB, -th).map((x) => x * nA);
    ch.push({
      t: `${fmtNum(th)}° right`,
      end: e,
      aim: e,
      fb: "The size is right, but the island is to the left of the heading. The dot product gives the size of the angle; the picture tells you which side.",
    });
  }
  return {
    kind: 2,
    isle: A,
    heading: B,
    choices: dedupe(ch),
    q: `The boat is sailing with velocity \\(\\vec v=(${vectorTex(...B)})\\ \\text{km/h}\\). The island is at \\(\\vec A=(${vectorTex(...A)})\\ \\text{km}\\) from the boat, to the left of its heading. Use the dot product: how far should the boat turn left?`,
    work: `\\begin{aligned}\\vec A\\cdot\\vec v&=(${A[0]})(${B[0]})+(${A[1]})(${B[1]})\\\\&=${dot}\\\\\\cos\\theta&=\\tfrac{\\vec A\\cdot\\vec v}{Av}=\\tfrac{${dot}}{(${fmtNum(nA, true)})(${fmtNum(nB, true)})}\\\\\\theta&=${fmtNum(th, true)}^\\circ\\end{aligned}`,
  };
}
function sailNewMission(k) {
  for (let tries = 0; tries < 500; tries++) {
    const m = sailQuestions(k);
    if (!m || m.choices.length < 3) continue;
    const R = ISLE_R * Math.hypot(...m.isle),
      far = (c) => Math.hypot(c.end[0] - m.isle[0], c.end[1] - m.isle[1]);
    if (!m.choices.every((c) => c.ok || far(c) >= 2.5 * R)) continue;
    const pts = [[0, 0], m.isle];
    m.choices.forEach((c) => {
      pts.push(c.end);
      if (m.kind === 1) pts.push(c.aim);
    });
    m.box = [
      Math.min(...pts.map((p) => p[0])),
      Math.max(...pts.map((p) => p[0])),
      Math.min(...pts.map((p) => p[1])),
      Math.max(...pts.map((p) => p[1])),
    ];
    return m;
  }
}
function sailPhysics(m, c) {
  const e = c.end,
    ix = m.isle,
    R = ISLE_R * Math.hypot(...ix),
    miss = Math.hypot(e[0] - ix[0], e[1] - ix[1]);
  const h1 = Math.atan2(c.aim[1], c.aim[0]),
    h0 = m.heading ? Math.atan2(m.heading[1], m.heading[0]) : h1;
  let dh = h1 - h0;
  while (dh > Math.PI) dh -= 2 * Math.PI;
  while (dh <= -Math.PI) dh += 2 * Math.PI;
  const tTurn = m.heading ? 0.3 : 0;
  const at = (t) => {
    if (t < tTurn) return { x: 0, y: 0, h: h0 + (dh * t) / tTurn };
    const s = Math.min(1, (t - tTurn) / (1 - tTurn));
    return { x: e[0] * s, y: e[1] * s, h: h1 };
  };
  return { at, tEnd: 1, R, miss, hit: miss <= R };
}
/* ---------- the minigame's pictures ----------
   The trip on a sea map, seen from above, with the things on land drawn standing up, like on an old map. */
const sailSceneArt = {
  /* (0, 0) is the middle of the boat, and its bow points right */
  boat: () => {
    const t = sketch(1801);
    return (
      t.shape(
        [
          [19, 0, 1],
          [12, -5.4],
          [1, -8],
          [-13, -6.4, 1],
          [-15, 0],
          [-13, 6.4, 1],
          [1, 8],
          [12, 5.4],
        ],
        "coral",
        1.1,
        0.5,
      ) +
      t.shape(
        [
          [12, 0, 1],
          [6, -3.8],
          [-2, -4.8],
          [-10.4, -3.8, 1],
          [-10.4, 3.8, 1],
          [-2, 4.8],
          [6, 3.8],
        ],
        "wood",
        0.75,
        0.2,
      ) +
      t.shape(
        [
          [17, -0.4, 1],
          [12.6, 6.6],
          [5.4, 9.6, 1],
          [8.6, 3.6],
        ],
        "yellow",
        0.85,
        0.3,
      ) +
      t.shape(
        [
          [5, 0, 1],
          [1.4, 8.4],
          [-6, 14],
          [-14.6, 15.4, 1],
          [-8, 8],
          [-1.4, 2.4],
        ],
        "white",
        1,
        0.4,
      ) +
      t.line(
        [
          [-0.4, 6.6],
          [-4.4, 7],
          [-9.6, 11.4],
        ],
        0.6,
      ) +
      t.dot(5, 0, 1.7)
    );
  },
  /* sand as wide as the part of the map that counts as the island. The palm is a drawing of its own, so the boat can stop behind it. */
  sand: (r) => {
    const t = sketch(1811);
    return (
      t.line(sketch.ring(0, 0, r + 4.6, 11), 0.9, "page", true) +
      t.shape(sketch.ring(0, 0, r, 11), "yellow", 1.05, 0.3) +
      t.fill(sketch.ring(0, -r * 0.08, r * 0.6, 9), "leaf", 0) +
      t.line(sketch.ring(0, -r * 0.08, r * 0.6, 9), 0.6, "pen", true)
    );
  },
  palm: () => {
    const t = sketch(1823),
      frond = (side, turn) => {
        const p = sketch
          .place(
            [
              [0, 0, 1],
              [4.6, -3.6],
              [10.4, -2.6],
              [14, 2.6, 1],
              [9.4, 1],
              [4.6, 1.2],
            ],
            0,
            0,
            turn,
          )
          .map(([x, y, k]) => [2 + side * x, y - 19, k]);
        return t.shape(p, "leaf", 0.85, 0.2);
      };
    return (
      t.shape(
        [
          [-1.8, 0, 1],
          [-1, -9],
          [0.6, -19, 1],
          [3.2, -19, 1],
          [2, -9],
          [1.8, 0, 1],
        ],
        "clay",
        0.85,
        0.2,
      ) +
      frond(1, 34) +
      frond(-1, 34) +
      frond(1, -2) +
      frond(-1, -2) +
      frond(1, -46) +
      t.shape(sketch.ring(0.6, -17, 1.7, 6), "wood", 0.7, 0) +
      t.shape(sketch.ring(3.6, -16.6, 1.7, 6), "wood", 0.7, 0)
    );
  },
  /* a bit of land with a lighthouse. (0, 0) is the middle of the land. */
  harbor: () => {
    const t = sketch(1831);
    return (
      t.shape(
        [
          [-18, 3],
          [-15, -5],
          [-6, -8],
          [5, -8],
          [15, -4.6],
          [18, 3],
          [10, 8.6],
          [-3, 9.6],
          [-13, 8],
        ],
        "leaf",
        1.05,
        0.4,
      ) +
      t.shape(
        [
          [-5.4, 1, 1],
          [-3.6, -24, 1],
          [3.6, -24, 1],
          [5.4, 1, 1],
          [0, 2],
        ],
        "white",
        1,
        0.4,
      ) +
      t.fill(
        [
          [-4.4, -15.4, 1],
          [4.4, -15.4, 1],
          [4.9, -8, 1],
          [-4.9, -8, 1],
        ],
        "red",
        0,
      ) +
      t.lines(
        [
          [
            [-4.4, -15.4],
            [4.4, -15.4],
          ],
          [
            [-4.9, -8],
            [4.9, -8],
          ],
        ],
        0.7,
      ) +
      t.shape(
        [
          [-2.8, -30, 1],
          [2.8, -30, 1],
          [2.8, -24, 1],
          [-2.8, -24, 1],
        ],
        "yellow",
        0.85,
        0,
      ) +
      t.shape(
        [
          [-4.6, -29.6, 1],
          [0, -35, 1],
          [4.6, -29.6, 1],
        ],
        "red",
        0.9,
        0,
      ) +
      t.line(
        [
          [-5, -24],
          [5, -24],
        ],
        1.3,
      ) +
      props.tuft(t, 10, 4)
    );
  },
  buoy: () => {
    const t = sketch(1847);
    return (
      t.line(sketch.ring(0, 2, 8.6, 9, 3.6), 0.8, "page", true) +
      t.shape(
        [
          [-5, 2, 1],
          [-2.4, -9, 1],
          [2.4, -9, 1],
          [5, 2, 1],
          [0, 3.6],
        ],
        "red",
        0.95,
        0.3,
      ) +
      t.fill(
        [
          [-3.8, -3.4, 1],
          [3.8, -3.4, 1],
          [4.4, -0.4, 1],
          [-4.4, -0.4, 1],
        ],
        "page",
        0,
      ) +
      t.shape(sketch.ring(0, -11, 2.3, 7), "yellow", 0.8, 0)
    );
  },
  whale: () => {
    const t = sketch(1861);
    return (
      t.lines(
        [
          [
            [-9, -9],
            [-9.4, -14],
            [-13, -16],
          ],
          [
            [-9, -9],
            [-8, -14.6],
            [-4.4, -16.4],
          ],
        ],
        0.95,
        "page",
      ) +
      t.shape(
        [
          [-20, 3, 1],
          [-19, -4],
          [-12, -8.4],
          [-3, -7],
          [6, -1.6],
          [12, -1.4],
          [15, -6, 1],
          [11.6, -12, 1],
          [16.4, -10.6],
          [18.4, -12.4],
          [23.4, -12.6, 1],
          [19, -5],
          [16, 3, 1],
        ],
        "lavender",
        1,
        0.4,
      ) +
      t.dot(-14, -1.8, 0.95) +
      t.lines(
        [
          [
            [-19, 0.4],
            [-15.6, 1.6],
            [-12.6, 0.8],
          ],
        ],
        0.65,
      ) +
      t.lines(
        [
          [
            [-25, 4],
            [-20, 2.6],
            [-14, 4],
            [-7, 2.8],
            [0, 4.2],
            [7, 2.8],
            [14, 4],
            [21, 2.8],
          ],
        ],
        1.1,
        "page",
      )
    );
  },
  compass: () => {
    const t = sketch(1867);
    return (
      t.shape(sketch.ring(0, 0, 13, 12), "white", 1, 0.3) +
      t.shape(
        [
          [0, -10, 1],
          [3, 0, 1],
          [-3, 0, 1],
        ],
        "coral",
        0.75,
        0,
      ) +
      t.shape(
        [
          [0, 10, 1],
          [3, 0, 1],
          [-3, 0, 1],
        ],
        "page",
        0.75,
        0,
      ) +
      sceneText(0, -17, "N", "art-pen", "middle", 0, "art-blue")
    );
  },
};
const SAIL_SEA = 60; /* where the map starts, below the words */
/* where the names of the island and the harbor are, so the letters D and W can stay off them */
let sailNames = [];
/* where things go. The scale is the same both ways, and the sea fills the whole width. */
function sailStage(W, H, m, F) {
  const span = Math.max(m.box[1] - m.box[0], m.box[3] - m.box[2]),
    pad = span * 0.12 + F.R,
    [lft, rgt, top, bot] = [16, W - 16, SAIL_SEA + 16, H - 18],
    s = Math.min((rgt - lft) / (m.box[1] - m.box[0] + 2 * pad), (bot - top) / (m.box[3] - m.box[2] + 2 * pad)),
    mx = (m.box[0] + m.box[1]) / 2,
    my = (m.box[2] + m.box[3]) / 2,
    X = (x) => W / 2 + (x - mx) * s,
    Y = (y) => (top + bot) / 2 - (y - my) * s,
    r = Math.max(7, F.R * s);
  return { s, X, Y, r };
}
function sailScene(W, H, m, F) {
  const { s, X, Y, r } = sailStage(W, H, m, F),
    t = sketch(1871),
    A = sailSceneArt,
    [ix, iy] = [X(m.isle[0]), Y(m.isle[1])],
    [hx, hy] = [X(0), Y(0)],
    palm = Math.min(1.25, Math.max(0.85, r / 13)),
    step = [1, 2, 5, 10].find((v) => W / (v * s) <= 9) || 10;
  /* places to keep clear: every way the boat could go, the harbor and the island */
  const busy = [
    [hx, hy],
    [ix, iy],
    [ix, iy - 16],
    [ix, iy + r + 12],
  ];
  m.choices.forEach((c) =>
    [c.end, m.kind === 1 ? c.aim : c.end].forEach((e) => {
      for (let f = 0.1; f <= 1.001; f += 0.1) busy.push([X(e[0] * f), Y(e[1] * f)]);
    }),
  );
  const gap = (x, y, list) => Math.sqrt(list.reduce((a, b) => Math.min(a, (b[0] - x) ** 2 + (b[1] - y) ** 2), 1e9)),
    /* the emptiest of these places, which is then busy too. How empty each one is gets kept in its third number, so it's only
       checked against what's new. */
    take = (list) => {
      list.forEach((p) => {
        p[2] = Math.min(p[2] == null ? 1e9 : p[2], gap(p[0], p[1], busy.slice(p[3] || 0)));
        p[3] = busy.length;
      });
      const [x, y, free] = list.reduce((a, b) => (b[2] > a[2] + 0.01 ? b : a));
      busy.push([x, y], [x - 14, y], [x + 14, y]);
      return { x, y, free };
    };
  /* the harbor's land goes on the side of the dock that no trip crosses */
  let land = null;
  if (m.kind !== 2) {
    const away = Array.from({ length: 24 }, (_, i) => (i * Math.PI) / 12)
      .map((a) => [hx + 36 * Math.cos(a), hy + 29 * Math.sin(a)])
      .filter(([x, y]) => x > 26 && x < W - 26 && y > SAIL_SEA + 42 && y < H - 30);
    land = take(away.length ? away : [[hx, Math.min(H - 30, hy + 26)]]);
    busy.push([land.x, land.y + 20], [land.x, land.y - 20]);
  }
  /* the island's name goes under it, or somewhere else around it when a trip or an arrow would cross the name */
  const chosen = GAME.state === "done" ? [m.choices[GAME.pick]] : m.choices,
    lines = [];
  chosen.forEach((c) => {
    for (let f = 0; f <= 1; f += 0.1) {
      lines.push([X(c.end[0] * f), Y(c.end[1] * f)]);
      if (m.kind === 1) lines.push([X(c.aim[0] * f), Y(c.aim[1] * f)]);
    }
  });
  if (m.kind === 1)
    chosen.forEach((c) => {
      for (let f = 0; f <= 1; f += 0.25)
        lines.push([X(c.aim[0] + (c.end[0] - c.aim[0]) * f), Y(c.aim[1] + (c.end[1] - c.aim[1]) * f)]);
    });
  const clear = ([x, y]) =>
      Math.min(...[-20, -10, 0, 10, 20].flatMap((d) => lines.map((b) => Math.hypot(b[0] - x - d, b[1] - y + 4)))),
    under = [ix, iy + r + 14],
    places = [
      [ix, iy - 31 * palm],
      [ix - r - 28, iy + 4],
      [ix + r + 28, iy + 4],
    ].filter(([x, y]) => x > 26 && x < W - 26 && y > SAIL_SEA + 14),
    name =
      under[1] < H - 5 && (clear(under) > 13 || !places.length)
        ? under
        : places.reduce((a, b) => (clear(b) > clear(a) + 3 ? b : a), under[1] < H - 5 ? under : places[0]);
  busy.push(name);
  sailNames = [name, land ? [land.x, land.y + 21] : name];
  const scale = take([
    [16 + (step * s) / 2, H - 14],
    [W - 50 - (step * s) / 2, H - 14],
  ]);
  const rose = take([
    [W - 24, SAIL_SEA + 34],
    [24, SAIL_SEA + 34],
    [W - 24, H - 24],
    [24, H - 50],
  ]);
  const spots = [];
  for (let x = 34; x <= W - 34; x += 16) for (let y = SAIL_SEA + 30; y <= H - 26; y += 14) spots.push([x, y]);
  const whale = take(spots),
    waves = Array.from({ length: 9 }, () => take(spots)).filter((p) => p.free > 17);
  let grid = "";
  for (let g = Math.ceil((0 - hx) / (step * s)); hx + g * step * s <= W; g++)
    grid += sceneLine(`M${(hx + g * step * s).toFixed(1)} ${SAIL_SEA}V${H}`, "art-page", 1);
  for (let g = Math.ceil((SAIL_SEA + 4 - hy) / (step * s)); hy + g * step * s <= H; g++)
    grid += sceneLine(`M0 ${(hy + g * step * s).toFixed(1)}H${W}`, "art-page", 1);
  const d = land && Math.hypot(hx - land.x, hy - land.y),
    dock = land && sketch.beam([land.x, land.y], [hx - ((hx - land.x) / d) * 9, hy - ((hy - land.y) / d) * 9], 7),
    bar = [scale.x - (step * s) / 2, scale.x + (step * s) / 2],
    wind = m.kind === 1 && Math.hypot(...m.wind) > 0 ? Math.atan2(-m.wind[1], m.wind[0]) : null;
  return (
    props.band(W, SAIL_SEA, H + 2, "blue") +
    `<g opacity=".38">${grid}</g>` +
    t.line(
      [
        [-6, SAIL_SEA],
        [W * 0.3, SAIL_SEA + 0.5],
        [W * 0.7, SAIL_SEA - 0.4],
        [W + 6, SAIL_SEA],
      ],
      1.25,
    ) +
    /* little waves, or gusts blowing the way the wind pushes */
    waves
      .map(({ x, y }) =>
        wind == null
          ? t.line(
              [
                [x - 9, y],
                [x - 4.5, y - 2.6],
                [x, y],
                [x + 4.5, y - 2.6],
                [x + 9, y],
              ],
              1,
              "page",
            )
          : sceneArrow(
              x - 11 * Math.cos(wind),
              y - 11 * Math.sin(wind),
              x + 11 * Math.cos(wind),
              y + 11 * Math.sin(wind),
              "art-page",
              1.4,
            ),
      )
      .join("") +
    (whale.free > 38 ? sceneAt(whale.x, whale.y, A.whale(), Math.min(1.1, whale.free / 44)) : "") +
    sceneAt(rose.x, rose.y, A.compass()) +
    sceneLine(`M${bar[0].toFixed(1)} ${scale.y - 3}v6m0 -3H${bar[1].toFixed(1)}m0 -3v6`, "art-pen", 1.8) +
    sceneText(bar[1] + 6, scale.y + 3.8, `${step} km`, "art-pen", "start", 0, "art-blue") +
    (land
      ? t.shape(dock, "wood", 0.95, 0.2) +
        t.lines(
          [0.62, 0.74, 0.86].map((f) => {
            const p = (k) => [dock[0][0] + (dock[1][0] - dock[0][0]) * k, dock[0][1] + (dock[1][1] - dock[0][1]) * k],
              q = (k) => [dock[3][0] + (dock[2][0] - dock[3][0]) * k, dock[3][1] + (dock[2][1] - dock[3][1]) * k];
            return [p(f), q(f)];
          }),
          0.65,
        ) +
        sceneAt(land.x, land.y, A.harbor())
      : sceneAt(hx, hy, A.buoy())) +
    sceneAt(ix, iy, A.sand(r)) +
    scenePart("path") +
    scenePart("ahead") +
    sceneText(Math.min(Math.max(name[0], 24), W - 24), name[1], "island", "art-pen", "middle", 0, "art-blue") +
    (land
      ? sceneText(Math.min(Math.max(land.x, 24), W - 24), land.y + 21, "harbor", "art-pen", "middle", 0, "art-blue")
      : "") +
    scenePart("boat", A.boat()) +
    scenePart("vectors") +
    scenePart("letters") +
    sceneAt(ix, iy - 1, A.palm(), palm) +
    (m.kind === 1
      ? t.shape(sketch.ring(W - 26, 27, 15, 12), "sky", 1, 0.5) +
        (wind == null
          ? ""
          : sceneArrow(
              W - 26 - 10 * Math.cos(wind),
              27 - 10 * Math.sin(wind),
              W - 26 + 11 * Math.cos(wind),
              27 + 11 * Math.sin(wind),
              "art-pen",
              2,
            )) +
        sceneText(W - 46, 20, "wind", "muted", "end")
      : "") +
    scenePart("words")
  );
}
function sailAnimation(t, F, m) {
  const S = openScene((W, H) => sailScene(W, H, m, F));
  if (!S) return;
  const { X, Y, r } = sailStage(S.W, S.H, m, F),
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre,
    c = GAME.pick == null ? null : m.choices[GAME.pick],
    p = F.at(t);
  /* on a hit, the boat stops at the beach instead of on top of the island */
  let bx = X(p.x),
    by = Y(p.y);
  if (F.hit && !pre) {
    const full = Math.hypot(X(c.end[0]) - X(0), Y(c.end[1]) - Y(0)),
      gone = Math.hypot(bx - X(0), by - Y(0)),
      f = gone ? Math.min(1, (full - r - 13) / gone) : 1;
    bx = X(0) + (bx - X(0)) * f;
    by = Y(0) + (by - Y(0)) * f;
  }
  S.move("boat", bx, by, (-p.h * 180) / Math.PI);
  /* the wake */
  const wake = `M${X(0).toFixed(1)} ${Y(0).toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}`;
  S.fill("path", pre ? "" : sceneLine(wake, "art-pen", 4.6) + sceneLine(wake, "art-page", 2.8));
  if (m.kind === 2) {
    const hn = Math.hypot(...m.heading),
      L = Math.hypot(...m.isle) * 0.45,
      [ex, ey] = [X((m.heading[0] / hn) * L), Y((m.heading[1] / hn) * L)];
    S.fill("ahead", ended ? "" : sceneArrow(X(0), Y(0), ex, ey, "art-pen", 1.8, "5 4"));
  }
  if (m.kind === 1) {
    const [ax, ay, ex, ey] = c ? [X(c.aim[0]), Y(c.aim[1]), X(c.end[0]), Y(c.end[1])] : [],
      /* a letter beside an arrow, on the side away from the other two if there's room for it there */
      taken = sailNames.map(([x, y]) => [x, y, 30]).concat([[bx, by, 9]]),
      letter = (x0, y0, x1, y1, ox, oy, s) => {
        const n = Math.hypot(x1 - x0, y1 - y0) || 1,
          [u, v] = [(y1 - y0) / n, (x0 - x1) / n],
          side = (ox - x0) * u + (oy - y0) * v > 0 ? -12 : 12,
          spots = [0.5, 0.35, 0.65].flatMap((f) =>
            [side, -side].map((d) => [x0 + (x1 - x0) * f + u * d, y0 + (y1 - y0) * f + v * d + 4.5]),
          ),
          free = spots.find((p) => taken.every((b) => Math.abs(b[0] - p[0]) > b[2] || Math.abs(b[1] - p[1]) > 15)),
          [x, y] = free || spots[0];
        taken.push([x, y, 11]);
        return sceneText(x, y, s, "art-pen", "middle", 13, "art-blue");
      };
    const drawn = ended && c,
      blown = drawn && Math.hypot(ex - ax, ey - ay) > 1;
    S.fill(
      "vectors",
      (drawn ? sceneArrow(X(0), Y(0), ax, ay, "art-pen", 1.8, "5 4") : "") +
        (blown ? sceneArrow(ax, ay, ex, ey, "art-red-back", 2.4, "", "art-page") : ""),
    );
    S.fill(
      "letters",
      (drawn ? letter(X(0), Y(0), ax, ay, ex, ey, "D") : "") + (blown ? letter(ax, ay, ex, ey, X(0), Y(0), "W") : ""),
    );
  }
  S.fill(
    "words",
    sceneText(12, 18, `x = ${fmtNum(p.x)} km\u00a0\u00a0 y = ${fmtNum(p.y)} km`) +
      (c && !pre ? sceneText(12, 33, `sent: ${c.plain || c.t}`, "accent") : "") +
      (ended
        ? sceneText(
            12,
            50,
            F.hit ? "Land ho, right on the island" : `Missed by ${fmtNum(F.miss)} km`,
            F.hit ? "good" : "bad",
            "start",
            12,
          )
        : ""),
  );
}
TOYS.sail.game = {
  title: "Sail to the island",
  intro: "The boat goes exactly where you send it. Set the right course and it lands on the island.",
  names: SAIL_MISSIONS,
  make: sailNewMission,
  ms: 3400,
  sim: (m) => sailPhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  svg: true,
  draw: sailAnimation,
  outcome: (F) =>
    F.hit ? "The boat landed right on the island." : `The boat stopped ${fmtNum(F.miss)} km from the island.`,
  right: "Land ho!",
  go: "Set sail",
  pickFirst: "Pick a course to sail",
  again: "Sail again with new numbers",
  cvLabel: "Map of the boat's trip",
  notReadyTitle: "Not ready to sail yet",
  notReady: "Each plant in your garden that blooms adds a part to the sailboat. Bloom all four to sail to the island.",
};
