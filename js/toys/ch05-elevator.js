/* Chapter 5: Elevator
   What you see, and where it is in this file:
   TOYS.elevator: its name, the names of its parts, and its messages
   elevatorToy: the toy itself, drawn part by part as plants bloom
   elevatorQuestions: the minigame's questions and answers
   elevatorSceneArt, elevatorScene: its pictures
   elevatorAnimation: the minigame's animation
   TOYS.elevator.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.elevator = {
  eyebrow: "The tower",
  thing: "elevator",
  parts: ["shaft", "pulley and motor", "cable", "car", "doors", "floor buttons", "bathroom scale"],
  svg: elevatorToy,
  route: "ride",
  ready: "Your elevator is ready",
  readyText: "Predict what the scale reads, then ride.",
  go: "Go to the tower",
  count: (n, t) => `${n} of ${t} elevator parts`,
  wait: "Each plant that blooms adds a part. When all seven bloom, you can ride it.",
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. have = false gives the dashed
   outline of a part that isn't earned yet. Once all seven are there, a cat steps on the scale and the car goes up. */
const elevatorArt = {
  shaft: (have) => {
    const t = sketch(307),
      wall = (x) =>
        sketch.corners(
          [
            [x, 33],
            [x + 9, 33],
            [x + 9, 165],
            [x, 165],
          ],
          2,
        ),
      slab = (a, b) =>
        sketch.corners(
          [
            [a, 25.6],
            [b, 25.6],
            [b, 33.4],
            [a, 33.4],
          ],
          1.6,
        );
    const ground = t.line(
      [
        [1, 165.6],
        [40, 165],
        [80, 166],
        [119, 165.4],
      ],
      1.15,
      "ground",
    );
    if (!have)
      return t.missing(wall(17)) + t.missing(wall(86)) + t.missing(slab(12, 52)) + t.missing(slab(60, 100)) + ground;
    /* the bricks in each wall */
    const bricks = (x) =>
      t.lines(
        [44, 55, 66, 77, 88, 99, 110, 121, 132, 143, 154].map((y) => [
          [x + 0.8, y],
          [x + 8.2, y + 0.2],
        ]),
        0.6,
      ) +
      t.lines(
        [38.4, 60.4, 82.4, 104.4, 126.4, 148.4].map((y) => [
          [x + 4.6, y - 4.4],
          [x + 4.4, y + 5],
        ]),
        0.6,
      );
    return (
      /* the back wall, with a line at every floor */
      t.fill(
        sketch.corners(
          [
            [25, 29],
            [87, 29],
            [87, 165],
            [25, 165],
          ],
          1,
        ),
        "white",
        0,
      ) +
      t.lines(
        [62, 106].map((y) => [
          [26, y],
          [56, y + 0.3],
          [86, y],
        ]),
        0.75,
      ) +
      t.lines(
        [
          [
            [32, 44],
            [37, 44],
          ],
          [
            [75, 50],
            [80, 50],
          ],
          [
            [33, 71],
            [37.6, 71],
          ],
          [
            [74, 74],
            [80, 74],
          ],
          [
            [29.4, 156],
            [34, 156],
          ],
          [
            [79, 158],
            [83, 158],
          ],
        ],
        0.75,
        "white-back",
      ) +
      t.shape(wall(17), "clay", 1.15) +
      t.shape(wall(86), "clay", 1.15) +
      bricks(17) +
      bricks(86) +
      t.shape(slab(12, 52), "metal", 1.15) +
      t.shape(slab(60, 100), "metal", 1.15) +
      ground
    );
  },
  motor: (have) => {
    const t = sketch(311),
      box = sketch.corners(
        [
          [73, 9],
          [94, 9],
          [94, 25.6],
          [73, 25.6],
        ],
        2.6,
      );
    if (!have) return t.missing(sketch.ring(65, 15, 10, 11)) + t.missing(box);
    return (
      t.shape(box, "yellow", 1.15) +
      t.lines(
        [79, 83, 87].map((x) => [
          [x, 13],
          [x + 0.2, 21.6],
        ]),
        0.9,
      ) +
      t.shape(sketch.ring(65, 15.4, 10, 12, 9.8), "metal", 1.2) +
      t.shape(sketch.ring(65, 15.4, 6.2, 9), "white", 0.8, 0.4) +
      t.lines(
        [0.4, 1.45, 2.5].map((a) => [
          [65 - 5.4 * Math.cos(a), 15.4 - 5.4 * Math.sin(a)],
          [65 + 5.4 * Math.cos(a), 15.4 + 5.4 * Math.sin(a)],
        ]),
        0.8,
      ) +
      t.shape(sketch.ring(65, 15.4, 2, 7), "coral", 0.8, 0.3)
    );
  },
  cable: (have) => {
    const t = sketch(313),
      rope = [
        [57, 17],
        [56.2, 34],
        [55.8, 54],
        [56, 75],
      ];
    if (!have) return t.missing(rope, false);
    return t.rod(rope, "white", 3);
  },
  car: (have) => {
    const t = sketch(317),
      box = sketch.corners(
        [
          [31, 82],
          [81, 82],
          [81, 147],
          [31, 147],
        ],
        3,
      ),
      inside = sketch.corners(
        [
          [36.6, 98],
          [75.4, 98],
          [75.4, 142.4],
          [36.6, 142.4],
        ],
        1.4,
      );
    if (!have)
      return (
        t.missing(box) +
        t.missing(
          [
            [43, 82],
            [56, 74],
            [69, 82],
          ],
          false,
        )
      );
    return (
      t.rod(
        [
          [42.6, 82, 1],
          [56, 73.6, 1],
          [69.4, 82, 1],
        ],
        "metal",
        2.9,
      ) +
      t.shape(sketch.ring(56, 74, 2.6, 7), "metal", 0.95, 0.4) +
      t.shape(box, "coral", 1.25) +
      t.shape(inside, "cream", 1) +
      /* the handrail inside */
      t.line(
        [
          [37.4, 122],
          [56, 121.6],
          [74.8, 122],
        ],
        0.8,
      ) +
      /* the sign over the doors: going up to floor 5, for Chapter 5 */
      t.shape(
        sketch.corners(
          [
            [44, 84.8],
            [68, 84.8],
            [68, 95.2],
            [44, 95.2],
          ],
          1.8,
        ),
        "page",
        0.9,
        0,
      ) +
      t.line(
        [
          [62.6, 87, 1],
          [58.8, 87, 1],
          [58.5, 89.6],
          [61.6, 89.6],
          [62.6, 91.4],
          [61, 93.2],
          [58.2, 92.7],
        ],
        1.15,
      ) +
      t.shape(
        [
          [51.4, 87, 1],
          [54.6, 92.8, 1],
          [48.2, 92.8, 1],
        ],
        "leaf",
        0.7,
        0,
      )
    );
  },
  scale: (have) => {
    const t = sketch(331),
      box = sketch.corners(
        [
          [46.4, 136.6],
          [65.6, 136.6],
          [66.8, 142.4],
          [45.2, 142.4],
        ],
        1.4,
      );
    if (!have) return t.missing(box);
    return (
      t.shape(box, "blue", 1.05) +
      t.shape(sketch.ring(56, 139.6, 3, 8, 1.9), "page", 0.6, 0) +
      t.line(
        [
          [56, 140.8],
          [57, 138.6],
        ],
        0.6,
      )
    );
  },
  cat: () => {
    const t = sketch(337),
      body = [
        [51, 136.4, 1],
        [50, 129],
        [51.6, 121.6],
        [56, 119],
        [60.4, 121.6],
        [62, 129],
        [61, 136.4, 1],
        [56, 137],
      ],
      head = [
        [49.4, 107.4, 1],
        [53, 110.4],
        [59, 110.4],
        [62.6, 107.4, 1],
        [63.6, 115],
        [61.6, 120],
        [56, 121.8],
        [50.4, 120],
        [48.4, 115],
      ];
    return (
      t.line(
        [
          [60.6, 134.6],
          [65, 133],
          [65, 127],
          [63.6, 125],
        ],
        2.7,
      ) +
      t.line(
        [
          [60.6, 134.6],
          [65, 133],
          [65, 127],
          [63.6, 125],
        ],
        1.2,
        "orange",
      ) +
      t.shape(body, "orange", 1) +
      t.line(
        [
          [56, 131],
          [56, 136],
        ],
        0.7,
      ) +
      t.shape(head, "orange", 1.05) +
      t.dot(53.2, 115, 0.95) +
      t.dot(58.8, 115, 0.95) +
      t.line(
        [
          [54.4, 117.6],
          [55.3, 118.5],
          [56, 117.6],
          [56.7, 118.5],
          [57.6, 117.6],
        ],
        0.65,
      ) +
      t.lines(
        [
          [
            [55, 110.8],
            [55, 112.4],
          ],
          [
            [57, 110.8],
            [57, 112.4],
          ],
        ],
        0.65,
      )
    );
  },
  doors: (have) => {
    const t = sketch(347),
      door = (a, b) =>
        sketch.corners(
          [
            [a, 98],
            [b, 98],
            [b, 142.4],
            [a, 142.4],
          ],
          1.2,
        );
    if (!have) return t.missing(door(36.6, 45)) + t.missing(door(67, 75.4));
    return (
      t.shape(door(36.6, 45), "teal", 1.1) +
      t.shape(door(67, 75.4), "teal", 1.1) +
      t.lines(
        [
          [
            [42.8, 103],
            [42.6, 137],
          ],
          [
            [69.4, 103],
            [69.6, 137],
          ],
        ],
        0.7,
      ) +
      t.lines(
        [
          [
            [39, 104],
            [39, 112],
          ],
          [
            [72.4, 104],
            [72.4, 112],
          ],
        ],
        1.1,
        "page",
      )
    );
  },
  buttons: (have) => {
    const t = sketch(349),
      plate = sketch.corners(
        [
          [97, 101],
          [113, 101],
          [113, 131],
          [97, 131],
        ],
        2.4,
      );
    if (!have) return t.missing(plate);
    return (
      t.shape(plate, "lilac", 1.15) +
      t.shape(sketch.ring(105, 109.2, 5, 9), "yellow", 0.95, 0.4) +
      t.shape(sketch.ring(105, 122.8, 5, 9), "page", 0.95, 0) +
      t.line(
        [
          [102.6, 110.4, 1],
          [105, 107.2, 1],
          [107.4, 110.4, 1],
        ],
        1.2,
      ) +
      t.line(
        [
          [102.6, 121.6, 1],
          [105, 124.8, 1],
          [107.4, 121.6, 1],
        ],
        1.2,
      )
    );
  },
  moving: () => {
    const t = sketch(353);
    return t.lines(
      [
        [
          [38, 151.6],
          [38, 158],
        ],
        [
          [50, 151.4],
          [50, 161.4],
        ],
        [
          [62, 151.4],
          [62, 161],
        ],
        [
          [74, 151.6],
          [74, 157.6],
        ],
      ],
      1,
    );
  },
};
function elevatorToy(have, label) {
  const [shaft, motor, cable, car, doors, buttons, scale] = have,
    all = have.every(Boolean);
  return toyPicture(
    [
      elevatorArt.shaft(shaft),
      elevatorArt.cable(cable),
      elevatorArt.motor(motor),
      elevatorArt.car(car),
      elevatorArt.scale(scale),
      all && elevatorArt.cat(),
      elevatorArt.doors(doors),
      elevatorArt.buttons(buttons),
      all && elevatorArt.moving(),
    ],
    label,
    "-1 0 122 172",
  );
}
/* ---------- Chapter 5: elevator ----------
   g = 10 m/s² as in the Ch 5 notes, up is positive. Every ride: 0.5 s at rest, 2 s speeding up at a, 1.5 s at steady speed,
   2 s slowing down at a, 0.5 s at rest, so the car travels 7a meters. The scale reads N = m(g + a_up).
   Mission 0: predict the scale while speeding up on the way up. Mission 1: one of the other three cases.
   Mission 2: pick the cable tension so the car (car plus riders) speeds up at a; it must reach the floor sensor after 3 s.
   elevatorNewMission redraws until every wrong choice misses by at least 2.5 times the tolerance. */
const ELEVATOR_MISSIONS = ["Going up", "Heavier or lighter?", "Set the motor"],
  ELEVATOR_G = 10;
const elevatorN2 = (x) => String(Math.round(x * 100) / 100);
const ELEVATOR_CASE = [
  { dir: 1, ph: 0, w: "speeding up on the way up", short: "speeding up" },
  { dir: 1, ph: 1, w: "slowing down as it nears the top floor", short: "slowing down" },
  { dir: -1, ph: 0, w: "speeding up on the way down", short: "speeding up" },
  { dir: -1, ph: 1, w: "slowing down as it nears the ground floor", short: "slowing down" },
];
function elevatorRide(dir, a) {
  const t1 = 0.5,
    t2 = 2.5,
    t3 = 4,
    t4 = 6,
    tEnd = 6.5,
    v = 2 * a,
    D = 7 * a;
  const at = (t) => {
    t = Math.max(0, Math.min(t, tEnd));
    let s, sp, acc;
    if (t < t1) {
      s = 0;
      sp = 0;
      acc = 0;
    } else if (t < t2) {
      const u = t - t1;
      s = 0.5 * a * u * u;
      sp = a * u;
      acc = a;
    } else if (t < t3) {
      s = 2 * a + v * (t - t2);
      sp = v;
      acc = 0;
    } else if (t < t4) {
      const u = t - t3;
      s = 5 * a + v * u - 0.5 * a * u * u;
      sp = v - a * u;
      acc = -a;
    } else {
      s = D;
      sp = 0;
      acc = 0;
    }
    return { pos: dir > 0 ? s : D - s, vUp: dir * sp, aUp: dir * acc };
  };
  return {
    tEnd,
    dir,
    a,
    D,
    band: [
      [t1, t2],
      [t3, t4],
    ],
    at,
  };
}
const elevatorTolerance = (m) => (m.kind === 2 ? Math.max(0.3, 0.05 * m.h) : 0.03 * m.Ntrue);
function elevatorQuestions(k) {
  if (k < 2) {
    const cs = k === 0 ? ELEVATOR_CASE[0] : pickOne(ELEVATOR_CASE.slice(1));
    const mass = pickOne([50, 60, 70, 80, 90]),
      a = pickOne([1, 1.5, 2, 2.5]),
      aUp = cs.dir * (cs.ph === 0 ? a : -a),
      up = aUp > 0;
    const N = mass * (ELEVATOR_G + aUp),
      Nw = mass * (ELEVATOR_G - aUp),
      mg = mass * ELEVATOR_G;
    const ch = [
      { N, ok: true },
      {
        N: mg,
        fb: "That is the reading at a steady speed. While the speed changes, the scale also has to supply the net force \\(ma\\).",
      },
      {
        N: Nw,
        fb: up
          ? cs.dir > 0
            ? "The acceleration points up here, so the scale pushes on you harder than gravity pulls: \\(N - mg = ma\\) with \\(a\\) positive."
            : "Slowing down on the way down means the acceleration points up, so the scale reads more than your weight: \\(N = m(g + a)\\)."
          : cs.dir > 0
            ? "Moving up does not make you heavier. Slowing down on the way up means the acceleration points down, so the scale reads less than your weight."
            : "Speeding up on the way down means the acceleration points down, so the scale reads less than your weight: \\(N = m(g - a)\\).",
      },
      {
        N: mass * Math.abs(aUp),
        fb: "That is only the net force. The scale also holds you up against gravity, so \\(N = mg + ma\\) with up as positive.",
      },
    ];
    ch.forEach((c) => {
      c.t = `${oneDecimal(c.N)} N`;
    });
    const aTx = `${up ? "" : "-"}${a}`;
    return {
      kind: k,
      mass,
      a,
      aUp,
      cs,
      Ntrue: N,
      mg,
      choices: dedupe(ch),
      q: `You stand on a bathroom scale in an elevator. Your mass is \\(${mass}\\ \\text{kg}\\). The elevator is ${cs.w}, and the size of its acceleration is \\(${a}\\ \\text{m/s}^2\\). What does the scale read? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}a&=${aTx}\\ \\text{m/s}^2\\ \\text{(${up ? "up" : "down"})}\\\\N-mg&=ma\\\\N&=m(g+a)\\\\&=${mass}(10${up ? "+" : "-"}${a})\\\\&=${oneDecimal(N).replace("−", "-")}\\ \\text{N}\\end{aligned}`,
      after: `At a steady speed, or at rest, the scale reads your weight, \\(mg = ${mg}\\ \\text{N}\\).`,
    };
  }
  const Mc = pickOne([500, 600, 700, 800]),
    Mr = pickOne([200, 250, 300, 350, 400]),
    M = Mc + Mr,
    a = pickOne([1, 1.5, 2, 2.5]);
  const T = M * (ELEVATOR_G + a),
    h = 0.5 * a * 9;
  const ch = [
    { T, ok: true },
    {
      T: M * a,
      fb: "That is only the net force. The cable must also hold up the weight \\(Mg\\), so \\(T - Mg = Ma\\).",
    },
    {
      T: M * ELEVATOR_G,
      fb: "That only balances the weight. With zero net force the car stays at rest. To speed up going up, \\(T\\) must be bigger than \\(Mg\\).",
    },
    {
      T: Mc * (ELEVATOR_G + a),
      fb: "The cable lifts the car and everyone in it. Use the total mass, car plus riders.",
    },
  ];
  ch.forEach((c) => {
    c.t = `${oneDecimal(c.T)} N`;
  });
  return {
    kind: 2,
    Mc,
    Mr,
    M,
    a,
    T,
    h,
    choices: dedupe(ch),
    q: `An elevator car has a mass of \\(${Mc}\\ \\text{kg}\\) and carries riders with a total mass of \\(${Mr}\\ \\text{kg}\\). It starts from rest and should speed up going up at \\(${a}\\ \\text{m/s}^2\\). What tension should the motor put in the cable? Use \\(g = 10\\ \\text{m/s}^2\\).`,
    work: `\\begin{aligned}M&=${Mc}+${Mr}=${M}\\ \\text{kg}\\\\T-Mg&=Ma\\\\T&=M(g+a)\\\\&=${M}(10+${a})\\\\&=${oneDecimal(T)}\\ \\text{N}\\end{aligned}`,
    after: `A floor sensor sits \\(${elevatorN2(h)}\\ \\text{m}\\) up, where the car should be after \\(3\\ \\text{s}\\): \\(y = \\tfrac12at^2\\).`,
  };
}
function elevatorPhysics(m, c) {
  if (m.kind < 2) {
    const R = elevatorRide(m.cs.dir, m.a);
    return Object.assign(R, {
      N: (t) => m.mass * (ELEVATOR_G + R.at(t).aUp),
      aim: c.N,
      miss: Math.abs(c.N - m.Ntrue),
      hit: Math.abs(c.N - m.Ntrue) <= elevatorTolerance(m),
    });
  }
  const a2 = c.T / m.M - ELEVATOR_G,
    t0 = 0.5,
    tEnd = 3.5;
  const at = (t) => {
    const u = Math.max(0, Math.min(t, tEnd) - t0);
    let y = 0.5 * a2 * u * u,
      v = a2 * u,
      acc = u > 0 ? a2 : 0,
      caught = false;
    if (a2 < 0 && y < -0.5) {
      caught = true;
      y = -0.5;
      v = 0;
      acc = 0;
    }
    return { pos: y, vUp: v, aUp: acc, caught };
  };
  const yEnd = at(tEnd).pos;
  return {
    kind: 2,
    tEnd,
    a2,
    at,
    yEnd,
    aim: m.h,
    miss: Math.abs(yEnd - m.h),
    hit: Math.abs(yEnd - m.h) <= elevatorTolerance(m),
    sank: a2 < -1e-9,
    still: Math.abs(a2) < 1e-9,
  };
}
function elevatorNewMission(k) {
  for (let tries = 0; tries < 500; tries++) {
    const m = elevatorQuestions(k);
    if (!m || m.choices.length < 4) continue;
    const tol = elevatorTolerance(m);
    if (!m.choices.every((c) => c.ok || elevatorPhysics(m, c).miss >= 2.5 * tol)) continue;
    return m;
  }
}
/* ---------- the minigame's pictures ----------
   The shaft and the car are cut open, like the toy, so you can see who is riding. */
const LIFT_W = 68 /* how wide the car is, in pixels */,
  LIFT_H = 68; /* how tall */
const elevatorSceneArt = {
  /* (0, 0) is the middle of the car's floor */
  car: (sign) => {
    const t = sketch(2003),
      w = LIFT_W / 2,
      h = LIFT_H;
    return (
      t.rod(
        [
          [-14, -h, 1],
          [0, -h - 8, 1],
          [14, -h, 1],
        ],
        "metal",
        2.7,
      ) +
      t.shape(
        sketch.corners(
          [
            [-w, -h],
            [w, -h],
            [w, 0],
            [-w, 0],
          ],
          3,
        ),
        "coral",
        1.2,
        0.6,
      ) +
      t.shape(
        sketch.corners(
          [
            [-w + 4, -h + 17.4],
            [w - 4, -h + 17.4],
            [w - 4, -4.4],
            [-w + 4, -4.4],
          ],
          1.4,
        ),
        "cream",
        0.95,
        0,
      ) +
      t.line(
        [
          [-w + 4.6, -23],
          [0, -23.4],
          [w - 4.6, -23],
        ],
        0.75,
      ) +
      t.shape(
        sketch.corners(
          [
            [-w + 3.4, -h + 2.4],
            [w - 3.4, -h + 2.4],
            [w - 3.4, -h + 15],
            [-w + 3.4, -h + 15],
          ],
          1.8,
        ),
        "page",
        0.85,
        0,
      ) +
      sign
    );
  },
  /* the open doors, in front of the riders */
  doors: () => {
    const t = sketch(2011),
      w = LIFT_W / 2,
      door = (s) =>
        t.shape(
          sketch.corners(
            [
              [s * (w - 4), -LIFT_H + 17.4],
              [s * (w - 9), -LIFT_H + 17.4],
              [s * (w - 9), -4.4],
              [s * (w - 4), -4.4],
            ],
            1,
          ),
          "teal",
          0.9,
          0.2,
        );
    return door(-1) + door(1);
  },
  pulley: () => {
    const t = sketch(2017);
    return (
      t.shape(sketch.ring(0, 0, 9.6, 12), "metal", 1.1, 0.4) +
      t.shape(sketch.ring(0, 0, 6, 9), "white", 0.75, 0.2) +
      t.lines(
        [0.4, 1.45, 2.5].map((a) => [
          [-5.4 * Math.cos(a), -5.4 * Math.sin(a)],
          [5.4 * Math.cos(a), 5.4 * Math.sin(a)],
        ]),
        0.75,
      ) +
      t.shape(sketch.ring(0, 0, 1.9, 7), "coral", 0.75, 0)
    );
  },
  scale: () => {
    const t = sketch(2027);
    return (
      t.shape(
        sketch.corners(
          [
            [-11, -5.6],
            [11, -5.6],
            [12, 0],
            [-12, 0],
          ],
          1.4,
        ),
        "blue",
        0.95,
        0.3,
      ) + t.shape(sketch.ring(0, -2.9, 3.2, 8, 1.7), "page", 0.55, 0)
    );
  },
  /* a rider. (0, 0) is between the feet. hair: "short", "long" or "bun" */
  rider: (seed, skin, hairTone, hair, shirt, pants) => {
    const t = sketch(seed),
      both = (f) => f(-1) + f(1);
    return (
      (hair === "long"
        ? t.shape(
            [
              [-5.6, -32],
              [-6.6, -25],
              [-5.6, -20.4, 1],
              [5.6, -20.4, 1],
              [6.6, -25],
              [5.6, -32],
              [0, -36],
            ],
            hairTone,
            0.85,
            0,
          )
        : hair === "bun"
          ? t.shape(sketch.ring(0, -38, 3, 7), hairTone, 0.85, 0)
          : "") +
      both(
        (s) =>
          t.shape(sketch.beam([s * 2.4, -13], [s * 2.8, -1.4], 4.2), pants, 0.85, 0.2) +
          t.shape(sketch.ring(s * 3.2, -0.9, 2.9, 7, 1.6), "white", 0.75, 0),
      ) +
      both((s) =>
        t.rod(
          [
            [s * 5, -22],
            [s * 7.4, -17],
            [s * 6.8, -12],
          ],
          skin,
          3.1,
        ),
      ) +
      t.shape(
        [
          [-5, -12.4, 1],
          [-5.4, -21],
          [-3, -23.8],
          [3, -23.8],
          [5.4, -21],
          [5, -12.4, 1],
        ],
        shirt,
        0.95,
        0.3,
      ) +
      t.shape(sketch.ring(0, -29.4, 5.2, 10), skin, 0.95, 0) +
      t.shape(
        [
          [-5.6, -29.6, 1],
          [-5.4, -33.4],
          [0, -36],
          [5.4, -33.4],
          [5.6, -29.6, 1],
          [2.6, -32],
          [-2.4, -32.4],
        ],
        hairTone,
        0.85,
        0,
      ) +
      t.dot(-1.9, -29, 0.8) +
      t.dot(1.9, -29, 0.8) +
      t.line(
        [
          [-1.7, -26.8],
          [0, -26],
          [1.7, -26.8],
        ],
        0.65,
      )
    );
  },
  cat: () => {
    const t = sketch(2039);
    return (
      t.line(
        [
          [3, -1.6],
          [6.2, -3],
          [5.8, -8],
        ],
        2.3,
      ) +
      t.line(
        [
          [3, -1.6],
          [6.2, -3],
          [5.8, -8],
        ],
        1,
        "orange",
      ) +
      t.shape(
        [
          [-3.8, 0, 1],
          [-3.6, -6],
          [0, -9],
          [3.6, -6],
          [3.8, 0, 1],
        ],
        "orange",
        0.85,
        0.2,
      ) +
      t.shape(
        [
          [-4.6, -15.4, 1],
          [-1.8, -13.6],
          [1.8, -13.6],
          [4.6, -15.4, 1],
          [4.8, -10],
          [0, -6.8],
          [-4.8, -10],
        ],
        "orange",
        0.85,
        0.2,
      ) +
      t.dot(-1.8, -10.8, 0.7) +
      t.dot(1.8, -10.8, 0.7)
    );
  },
  /* the clamps that hold the car when the cable can't */
  brakes: () => {
    const t = sketch(2053),
      w = LIFT_W / 2;
    return [-1, 1]
      .flatMap((s) =>
        [-20, -LIFT_H + 6].map((y) =>
          t.shape(
            sketch.corners(
              [
                [s * (w - 1), y],
                [s * (w + 6.4), y],
                [s * (w + 6.4), y + 14],
                [s * (w - 1), y + 14],
              ],
              1.2,
            ),
            "yellow",
            1,
            0,
          ),
        ),
      )
      .join("");
  },
};
/* where things go: the shaft on the left, the graph or the forces on the right */
function elevatorStage(W, H, F, m) {
  const x0 = 7,
    x1 = 106,
    top = 68,
    bot = H - 14,
    lo = m.kind < 2 ? 0 : -0.8,
    hi = m.kind < 2 ? F.D : Math.max(m.h * 1.18, 1);
  return {
    x0,
    x1,
    cx: (x0 + x1) / 2,
    top,
    bot,
    wheel: top + 18,
    Y: (y) => bot - 5 - ((y - lo) / (hi - lo)) * (bot - top - LIFT_H - 46),
    gx: 158,
    gr: W - 12,
    gt: 98,
    gb: H - 38,
  };
}
function elevatorScene(W, H, F, m) {
  const { x0, x1, cx, top, bot, wheel, Y, gx, gr, gt, gb } = elevatorStage(W, H, F, m),
    t = sketch(2063),
    A = elevatorSceneArt,
    c = GAME.pick == null ? null : m.choices[GAME.pick],
    wall = (x) =>
      sketch.corners(
        [
          [x, top + 4],
          [x + 9, top + 4],
          [x + 9, bot],
          [x, bot],
        ],
        1.6,
      ),
    bricks = (x) => {
      const rows = [],
        ends = [];
      for (let y = top + 14, i = 0; y < bot - 3; y += 10, i++) {
        rows.push([
          [x + 0.8, y],
          [x + 8.2, y + 0.2],
        ]);
        if (i % 2)
          ends.push([
            [x + 4.5, y - 9.4],
            [x + 4.5, y - 0.6],
          ]);
      }
      return t.lines(rows, 0.55) + t.lines(ends, 0.55);
    },
    /* a floor the car stops at: a ledge on each side and a line along the back wall */
    floor = (y) =>
      t.line(
        [
          [x0 + 9, Y(y)],
          [cx, Y(y) + 0.3],
          [x1 - 9, Y(y)],
        ],
        0.75,
      ) +
      [x0 + 9, x1 - 14]
        .map((x) =>
          t.shape(
            sketch.corners(
              [
                [x, Y(y)],
                [x + 5, Y(y)],
                [x + 5, Y(y) + 4.6],
                [x, Y(y) + 4.6],
              ],
              0.6,
            ),
            "metal",
            0.75,
            0,
          ),
        )
        .join("");
  const riders =
    m.kind < 2
      ? sceneAt(-3, -4.4, A.scale()) +
        sceneAt(-3, -10, A.rider(2081, "skin-brown", "hair-dark", "short", "yellow", "blue")) +
        sceneAt(18, -4.8, A.cat())
      : sceneAt(-17, -5, A.rider(2083, "skin-tan", "hair-brown", "long", "teal", "purple")) +
        sceneAt(16.6, -5, A.rider(2087, "skin-brown", "hair-dark", "short", "orange", "blue")) +
        sceneAt(0, -4.6, A.rider(2089, "skin-brown", "hair-dark", "bun", "pink", "tire"));
  let side = "";
  if (m.kind < 2) {
    /* the graph of the scale's reading */
    const nMax = Math.max(m.mass * (ELEVATOR_G + m.a), ...m.choices.map((q) => q.N)) * 1.12,
      GX = (u) => gx + (u / F.tEnd) * (gr - gx),
      GY = (n) => gb - (n / nMax) * (gb - gt),
      [b0, b1] = F.band[m.cs.ph],
      mid = (GX(b0) + GX(b1)) / 2;
    side =
      `<path d="M${GX(b0).toFixed(1)} ${gt}H${GX(b1).toFixed(1)}V${gb}H${GX(b0).toFixed(1)}Z" fill="var(--accent)" opacity=".15"/>` +
      sceneText(Math.min(mid, W - 8 - m.cs.short.length * 3.3), gt - 6, m.cs.short, "accent", "middle") +
      sceneText(gx - 40, gt - 22, "scale (N)", "muted") +
      sceneLine(`M${gx} ${GY(m.mg).toFixed(1)}H${gr}`, "grid-line") +
      sceneText(gx - 4, GY(m.mg) + 4, `mg ${m.mg}`, "muted", "end") +
      sceneText(gx - 4, gb + 4, "0", "muted", "end") +
      [0, 2, 4, 6].map((s) => sceneText(GX(s), gb + 17, `${s} s`, "muted", "middle")).join("") +
      sceneLine(`M${gx} ${gt - 2}V${gb}H${gr}`, "ink", 1.6) +
      scenePart("curve");
    if (c) {
      const y = GY(c.N),
        near = Math.abs(y - GY(m.mg)) < 14,
        first = b0 < 1;
      side +=
        sceneLine(`M${GX(b0).toFixed(1)} ${y.toFixed(1)}H${GX(b1).toFixed(1)}`, "accent", 2, "6 4") +
        sceneText(
          near ? (first ? GX(b1) + 4 : GX(b0) - 4) : mid,
          y - 6,
          "you",
          "accent",
          near ? (first ? "start" : "end") : "middle",
        );
    }
  } else {
    /* the forces on the car */
    const wgt = m.M * ELEVATOR_G,
      most = Math.max(wgt, ...m.choices.map((q) => q.T)),
      L = (v) => 12 + (v / most) * ((gb - gt) / 2 - 20),
      bx = Math.min((gx + gr) / 2, W - 86),
      by = (gt + gb) / 2 + 8;
    side =
      sceneText(Math.min((gx + gr) / 2, W - 12 - 56), gt - 16, "forces on the car", "muted", "middle") +
      sceneArrow(bx, by + 15, bx, by + 15 + L(wgt), "ink", 2.6) +
      sceneText(bx + 10, by + 15 + L(wgt) - 1, `Mg ${oneDecimal(wgt)} N`) +
      (c
        ? sceneArrow(bx, by - 15, bx, by - 15 - L(c.T), "accent", 2.6) +
          sceneText(bx + 10, by - 15 - L(c.T) + 9, `T ${oneDecimal(c.T)} N`, "accent")
        : "") +
      t.shape(
        sketch.corners(
          [
            [bx - 18, by - 15],
            [bx + 18, by - 15],
            [bx + 18, by + 15],
            [bx - 18, by + 15],
          ],
          2.4,
        ),
        "coral",
        1.1,
        0.5,
      ) +
      t.shape(
        sketch.corners(
          [
            [bx - 13, by - 8],
            [bx + 13, by - 8],
            [bx + 13, by + 12],
            [bx - 13, by + 12],
          ],
          1.4,
        ),
        "cream",
        0.85,
        0,
      );
  }
  return (
    t.fill(
      sketch.corners(
        [
          [x0 + 6, top + 4],
          [x1 - 6, top + 4],
          [x1 - 6, bot],
          [x0 + 6, bot],
        ],
        1,
      ),
      "white",
      0,
    ) +
    (m.kind < 2 ? floor(0) + floor(F.D) : floor(0)) +
    scenePart("cable") +
    sceneAt(cx, wheel, scenePart("pulley", A.pulley())) +
    scenePart(
      "car",
      scenePart("brakes", A.brakes(), true) +
        A.car(
          scenePart("sign", sceneText(0, -LIFT_H + 12.6, m.kind < 2 ? "" : `${m.M} kg`, "art-pen", "middle", 0, "")),
        ) +
        riders +
        A.doors(),
    ) +
    t.shape(wall(x0), "clay", 1.1, 0.4) +
    t.shape(wall(x1 - 9), "clay", 1.1, 0.4) +
    bricks(x0) +
    bricks(x1 - 9) +
    t.shape(
      sketch.corners(
        [
          [x0 - 3, top - 2],
          [x1 + 3, top - 2],
          [x1 + 3, top + 6],
          [x0 - 3, top + 6],
        ],
        1.6,
      ),
      "metal",
      1.15,
      0.5,
    ) +
    t.line(
      [
        [1, bot + 0.6],
        [cx, bot],
        [x1 + 12, bot + 0.8],
      ],
      1.2,
      "ground",
    ) +
    (m.kind === 2
      ? sceneText(x1 + 5, Y(0) + 1, "start", "muted") +
        sceneLine(`M${x0 + 9} ${Y(m.h).toFixed(1)}H${x1 - 9}`, "art-red-back", 1.8, "5 3") +
        t.shape(
          sketch.corners(
            [
              [x1 - 12, Y(m.h) - 6],
              [x1 + 2, Y(m.h) - 6],
              [x1 + 2, Y(m.h) + 6],
              [x1 - 12, Y(m.h) + 6],
            ],
            1.6,
          ),
          "teal",
          1,
          0.3,
        ) +
        scenePart("light", t.shape(sketch.ring(x1 - 5, Y(m.h), 3.2, 8), "yellow", 0.8, 0)) +
        sceneText(x1 + 7, Y(m.h) - 2, "sensor", "accent") +
        sceneText(x1 + 7, Y(m.h) + 12, `${elevatorN2(m.h)} m`, "accent")
      : "") +
    side +
    scenePart("words")
  );
}
function elevatorAnimation(t, F, m) {
  const S = openScene((W, H) => elevatorScene(W, H, F, m));
  if (!S) return;
  const { W, H } = S,
    { x1, cx, top, wheel, Y, gx, gr, gt, gb } = elevatorStage(W, H, F, m),
    c = GAME.pick == null ? null : m.choices[GAME.pick],
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre,
    tt = pre ? 0 : t,
    p = F.at(tt),
    y = Y(p.pos),
    rope = `M${cx} ${wheel}V${(y - LIFT_H - 8).toFixed(1)}`;
  S.move("car", cx, y);
  S.fill("cable", sceneLine(rope, "art-pen", 3) + sceneLine(rope, "art-white", 1.3));
  S.move("pulley", 0, 0, ((y - top) / 9.6) * (180 / Math.PI));
  S.show("brakes", !!p.caught);
  if (m.kind < 2) {
    S.fill("sign", sceneText(0, -LIFT_H + 12.8, `${oneDecimal(F.N(tt))} N`, "art-pen", "middle", 11.5, ""));
    const nMax = Math.max(m.mass * (ELEVATOR_G + m.a), ...m.choices.map((q) => q.N)) * 1.12,
      q = (u) => `${(gx + (u / F.tEnd) * (gr - gx)).toFixed(1)} ${(gb - (F.N(u) / nMax) * (gb - gt)).toFixed(1)}`;
    let d = `M${q(0)}`;
    for (let u = 0.02; u < tt; u += 0.02) d += `L${q(u)}`;
    S.fill("curve", pre ? "" : sceneLine(`${d}L${q(tt)}`, "ink", 2.3));
  } else if (ended && F.hit) S.fill("light", sketch(2099).shape(sketch.ring(x1 - 5, Y(m.h), 3.2, 8), "leaf", 0.8, 0));
  const way = (v) => (Math.abs(v) < 1e-9 ? "" : v > 0 ? " up" : " down"),
    gap = "\u00a0\u00a0 ";
  S.fill(
    "words",
    (m.kind < 2
      ? sceneText(12, 18, `t = ${tt.toFixed(2)} s${gap}v = ${oneDecimal(Math.abs(p.vUp))} m/s${way(p.vUp)}`) +
        sceneText(W - 12, 33, `a = ${oneDecimal(Math.abs(p.aUp))} m/s²${way(p.aUp)}`, "muted", "end")
      : sceneText(12, 18, `t = ${tt.toFixed(2)} s${gap}y = ${oneDecimal(p.pos)} m${gap}v = ${oneDecimal(p.vUp)} m/s`)) +
      (c && !pre
        ? sceneText(12, 33, `sent: ${c.t}`, "accent") +
          (m.kind === 2 ? sceneText(W - 12, 33, `a = T/M − g = ${oneDecimal(F.a2)} m/s²`, "muted", "end") : "")
        : "") +
      (ended
        ? sceneText(
            12,
            51,
            F.hit
              ? m.kind < 2
                ? "Spot on"
                : "Right at the sensor"
              : m.kind < 2
                ? `Off by ${oneDecimal(F.miss)} N`
                : F.sank
                  ? "Safety brakes caught it"
                  : F.still
                    ? "It never moved"
                    : `Missed the sensor by ${oneDecimal(F.miss)} m`,
            F.hit ? "good" : "bad",
            "start",
            12,
          )
        : ""),
  );
}
TOYS.elevator.game = {
  title: "Ride the elevator",
  intro: "The elevator follows Newton's laws exactly. Predict right and the ride matches your answer.",
  names: ELEVATOR_MISSIONS,
  make: elevatorNewMission,
  ms: (m) => (m.kind < 2 ? 5200 : 3600),
  sim: (m) => elevatorPhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  svg: true,
  draw: elevatorAnimation,
  outcome: (F, m) => {
    if (m.kind < 2) {
      const n = oneDecimal(m.Ntrue);
      return F.hit
        ? `While it was ${m.cs.short}, the scale read ${n} N, just as you said.`
        : `While it was ${m.cs.short}, the scale read ${n} N, not ${oneDecimal(F.aim)} N.`;
    }
    if (F.hit) return `The car reached the sensor ${elevatorN2(m.h)} m up right on time.`;
    if (F.sank) return "The cable couldn't even hold the car up. It sank until the safety brakes caught it.";
    if (F.still) return "The car just hung there. The tension only balanced its weight.";
    return `The car rose only ${oneDecimal(F.yEnd)} m in 3 s instead of ${elevatorN2(m.h)} m.`;
  },
  right: "Spot on!",
  go: "Ride",
  pickFirst: "Pick an answer to ride",
  again: "Ride again with new numbers",
  cvLabel: "Elevator ride",
  notReadyTitle: "The elevator isn't built yet",
  notReady: "Each plant in your garden that blooms adds a part to the elevator. Bloom all seven to ride it.",
};
