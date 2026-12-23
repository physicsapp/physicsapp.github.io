/* Chapter 7: Curling
   What you see, and where it is in this file:
   TOYS.curling: its name, the names of its parts, and its messages
   curlingToy: the toy itself, drawn part by part as plants bloom
   curlingQuestions: the minigame's questions and answers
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
   Top view of the sheet, x along the ice in meters from the release point, g = 10 m/s². A 20 kg stone glides with a
   constant friction force f, so it slows at a = f/m and stops after d = mv²/(2f) (the work energy theorem: −fd = 0 − ½mv²).
   The sheet is drawn wider than true scale so the house shows; x is to scale. Under the sheet, a K versus x graph shares the x axis.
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
function curlingAnimation(t, F, m) {
  const canvas = startCanvas();
  if (!canvas) return;
  const { ctx, W, H, col } = canvas;
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre;
  /* x range: from just behind the release point to the end of the sheet past the farthest house */
  const far = m.kind === 0 ? Math.max(...m.choices.map((q) => q.x)) : m.D;
  const x0 = -2,
    x1 = far + CURLING_END + 0.5,
    lft = 14,
    rgt = W - 14,
    s = (rgt - lft) / (x1 - x0),
    X = (x) => lft + (x - x0) * s;
  const sy = Math.min(14, (H * 0.24) / 4.75),
    yc = 72 + 2.375 * sy,
    Y = (y) => yc - y * sy,
    showHouse = m.kind !== 0 || !!c;
  ctx.font = "11px 'IBM Plex Mono', monospace";
  ctx.textBaseline = "middle";
  /* ice */
  ctx.fillStyle = col("--accent-soft");
  ctx.fillRect(X(x0), Y(2.375), X(x1) - X(x0), 4.75 * sy);
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.2;
  ctx.strokeRect(X(x0), Y(2.375), X(x1) - X(x0), 4.75 * sy);
  ctx.strokeStyle = col("--muted");
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(X(0), Y(2.375));
  ctx.lineTo(X(0), Y(-2.375));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = col("--muted");
  ctx.textAlign = "left";
  ctx.fillText("let go", X(0) + 3, Y(-2.375) + 10);
  /* the house, drawn where the target is (mission 0: where the student put it) */
  const hx = m.kind === 0 ? (c ? c.x : null) : m.D;
  if (hx != null && showHouse) {
    const ring = (r, color) => {
      ctx.fillStyle = col(color);
      ctx.beginPath();
      ctx.ellipse(X(hx), yc, r * s, Math.min(r * sy, 2.3 * sy), 0, 0, 7);
      ctx.fill();
    };
    ring(1.83, "--petal-5");
    ring(1.22, "--paper");
    ring(0.61, "--petal-1");
    ring(0.15, "--paper");
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.ellipse(X(hx), yc, 1.83 * s, Math.min(1.83 * sy, 2.3 * sy), 0, 0, 7);
    ctx.stroke();
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "center";
    ctx.fillText(
      m.kind === 0 ? `house ${fmtNum(hx)} m` : `button ${fmtNum(hx)} m`,
      Math.min(Math.max(X(hx), 48), W - 48),
      Y(2.375) - 8,
    );
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(X(hx + CURLING_END), Y(2.375));
    ctx.lineTo(X(hx + CURLING_END), Y(-2.375));
    ctx.stroke();
  } else if (m.kind === 0) {
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "center";
    ctx.fillText("house: your pick", (X(x0) + X(x1)) / 2, yc);
  }
  /* the stone */
  const p = pre ? { x: 0, v: F.v } : F.at(t),
    sx = X(p.x);
  ctx.fillStyle = col("--muted");
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(sx, yc, 6, 0, 7);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = col("--accent");
  ctx.fillRect(sx - 1.5, yc - 4, 3, 8);
  /* K versus x, same x axis as the sheet */
  const gTop = Y(-2.375) + 40,
    gBot = H - 30,
    K0 = 0.5 * CURLING_M * F.v * F.v,
    KY = (k) => gBot - (k / K0) * (gBot - gTop);
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(X(x0), gTop - 6);
  ctx.lineTo(X(x0), gBot);
  ctx.lineTo(X(x1), gBot);
  ctx.stroke();
  ctx.fillStyle = col("--muted");
  ctx.textAlign = "left";
  ctx.fillText("K (J)", X(x0) + 4, gTop - 12);
  ctx.textAlign = "right";
  ctx.fillText("x (m)", X(x1), gBot + 20);
  const st = [2, 5, 10, 20].find((v) => v * s >= 40) || 20;
  ctx.textAlign = "center";
  for (let g = 0; g <= x1; g += st) {
    ctx.strokeStyle = col("--grid-line");
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(X(g), gTop);
    ctx.lineTo(X(g), gBot);
    ctx.stroke();
    if (X(g) < X(x1) - 40) {
      ctx.fillStyle = col("--muted");
      ctx.fillText(`${g}`, X(g), gBot + 11);
    }
  }
  if (hx != null && showHouse) {
    ctx.strokeStyle = col("--accent");
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(X(hx), gTop);
    ctx.lineTo(X(hx), gBot);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.textAlign = "right";
  ctx.fillStyle = col("--muted");
  ctx.fillText(`K at let go: ${fmtNum(K0)} J`, X(x1), gTop - 12);
  if (!pre) {
    ctx.strokeStyle = col("--accent");
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(X(0), KY(K0));
    const q = F.at(t);
    ctx.lineTo(X(q.x), KY(0.5 * CURLING_M * q.v * q.v));
    ctx.stroke();
    if (F.boards && ended) {
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = col("--muted");
      ctx.lineTo(X(q.x), KY(0));
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  /* readout */
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "left";
  ctx.fillText(`x = ${fmtNum(p.x)} m   v = ${p.v.toFixed(2)} m/s`, 12, 14);
  ctx.fillStyle = col("--muted");
  ctx.textAlign = "right";
  ctx.fillText(`friction ${fmtNum(m.f)} N`, W - 12, 30);
  if (c && !pre) {
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "left";
    ctx.fillText(`sent: ${c.t}`, 12, 30);
  }
  if (ended) {
    ctx.font = "bold 12px 'IBM Plex Mono', monospace";
    ctx.textAlign = "left";
    ctx.fillStyle = col(F.hit ? "--good" : "--bad");
    ctx.fillText(
      F.hit
        ? "On the button"
        : F.boards
          ? "Through the house"
          : F.house
            ? `In the house, ${fmtNum(F.miss)} m off`
            : `${F.dStop < F.target ? "Short" : "Long"} by ${fmtNum(F.miss)} m`,
      12,
      46,
    );
    ctx.font = "11px 'IBM Plex Mono', monospace";
  }
}
TOYS.curling.game = {
  title: "Curl to the button",
  intro: "The stone obeys the work energy theorem exactly. Get the energy right and it stops on the button.",
  names: CURLING_MISSIONS,
  make: curlingNewMission,
  ms: (m) => 4600,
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
