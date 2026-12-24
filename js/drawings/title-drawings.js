/* What you see: the drawing at the top of each chapter page.
   titleArt has one drawing per chapter; look for "Chapter 1" and so on. Chapters that aren't redrawn yet are in heroFor.
   They're drawn with sketch.js (the pen and the color) and scene.js (arrows and people). Everything that shows physics is to scale. */
"use strict";

for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])
  if (CHAPTER_EXTRAS[n]) CHAPTER_EXTRAS[n].hero = () => (titleArt[n] ? titleArt[n]() : heroFor(n));

/* the frame every redrawn title drawing sits in: 300 wide, 190 high. label: what a screen reader says. */
const titlePicture = (label, body) =>
  `<svg class="wide" viewBox="0 0 300 190" role="img" aria-label="${label}">${body}</svg>`;
/* words on a title drawing. halo: a soft edge in that color, for words that cross a line ("" for none). */
const titleWords = (x, y, s, size = 13, tone = "muted", anchor = "start", halo = "card") =>
  `<text x="${x}" y="${y}" fill="var(--${tone})" text-anchor="${anchor}" font-family="var(--font-mono)" font-size="${size}"${halo ? ` paint-order="stroke" stroke="var(--${halo})" stroke-width="4" stroke-linejoin="round"` : ""}>${s}</text>`;
/* a letter with a small arrow over it, for a vector. (x, y) is the middle of its foot. */
const titleVector = (x, y, s, size = 14, tone = "art-pen", halo = "") => {
  const w = size * 0.36,
    top = y - size * 0.86;
  return (
    titleWords(x, y, s, size, tone, "middle", halo) +
    sceneLine(
      `M${x - w} ${top}H${x + w}M${x + w - 2.4} ${top - 2}L${x + w} ${top}L${x + w - 2.4} ${top + 2}`,
      tone,
      1.1,
    )
  );
};
/* a box from its left, top, right and bottom, with slightly round corners */
const titleBox = (x0, y0, x1, y1, r = 2) =>
  sketch.corners(
    [
      [x0, y0],
      [x1, y0],
      [x1, y1],
      [x0, y1],
    ],
    r,
  );

/* a vector's letter on a small colored card, for a vector on top of a map. t is a sketch(seed), and (x, y) the card's middle. */
const titleSign = (t, x, y, s, tone) =>
  t.shape(titleBox(x - 11, y - 12, x + 11, y + 12, 4), tone, 1.05, 0.6) + titleVector(x, y + 6, s, 14);
/* a car seen from above, 40 long. (x, y) is its middle. angle: 0 has its nose up, and it turns clockwise. */
const titleCar = (t, x, y, angle = 0, k = 1, tone = "teal") => {
  const at = (p) => sketch.place(p, x, y, angle, k);
  return (
    t.lines(
      [-9, 9].flatMap((x) => [
        at([
          [x, -11],
          [x, -5],
        ]),
        at([
          [x, 8],
          [x, 14],
        ]),
      ]),
      3.4,
    ) +
    t.shape(
      at([
        [-8, -17, 1],
        [-5, -20.4],
        [0, -21],
        [5, -20.4],
        [8, -17, 1],
        [9.4, -8],
        [9.2, 8],
        [8.4, 17, 1],
        [5, 19],
        [-5, 19],
        [-8.4, 17, 1],
        [-9.2, 8],
        [-9.4, -8],
      ]),
      tone,
      1.3,
      0.5,
    ) +
    t.shape(
      at([
        [-7, -7, 1],
        [0, -9],
        [7, -7, 1],
        [5.6, -1.6, 1],
        [-5.6, -1.6, 1],
      ]),
      "glass",
      0.95,
      0,
    ) +
    t.shape(
      at([
        [-5.4, 10, 1],
        [5.4, 10, 1],
        [6.6, 14, 1],
        [-6.6, 14, 1],
      ]),
      "glass",
      0.9,
      0,
    ) +
    t.fill(at(sketch.ring(-5.4, -18, 1.8, 6)), "yellow", 0) +
    t.fill(at(sketch.ring(5.4, -18, 1.8, 6)), "yellow", 0)
  );
};

const titleArt = {
  /* Chapter 1: a red pencil on a ruler (a gray tip can't be seen in dark mode). The magnifying glass shows how sure you can be:
     between 6.3 and 6.5 cm. */
  1: () => {
    const t = sketch(3011),
      X = (cm) => 28 + cm * 24,
      top = 137 /* the ruler's edge */,
      end = X(6.4),
      y = 122 /* the middle of the pencil */,
      lens = [232, 52, 45] /* x, y and size */,
      Z = (cm) => lens[0] + (cm - 6.4) * 215; /* the same ruler, seen through the glass */
    let ticks = "",
      zoom = "";
    for (let i = 0; i <= 100; i++) ticks += `M${X(i / 10).toFixed(1)} ${top + 1}v${i % 10 ? (i % 5 ? 5 : 8) : 12}`;
    for (let i = 61; i <= 67; i++) zoom += `M${Z(i / 10).toFixed(1)} ${lens[1] + 1}v${i % 5 ? 8 : 11}`;
    return titlePicture(
      "A pencil on a ruler. It is 6.4 plus or minus 0.1 centimeters long, and a magnifying glass shows its tip between 6.3 and 6.5",
      /* the ruler */
      t.shape(titleBox(16, top, 284, 178, 3), "yellow", 1.35) +
        sceneLine(ticks, "art-pen", 0.8) +
        Array.from({ length: 11 }, (_, i) => t.number(String(i), X(i), top + 21, 9.4, 1.15)).join("") +
        titleWords(X(10) + 7, 173, "cm", 11, "art-pen", "end", "") +
        /* the pencil: eraser, metal band, body, wood, tip */
        t.shape(
          [
            [X(0), y - 7, 1],
            [X(0) + 12, y - 8, 1],
            [X(0) + 12, y + 8, 1],
            [X(0), y + 7, 1],
            [X(0) - 0.4, y],
          ],
          "pink",
          1.25,
        ) +
        t.shape(titleBox(X(0) + 11, y - 8.6, X(0) + 25, y + 8.6, 1), "metal", 1.2, 0.5) +
        t.lines(
          [15.6, 20.4].map((d) => [
            [X(0) + d, y - 8],
            [X(0) + d, y + 8],
          ]),
          0.8,
        ) +
        t.fill(
          [
            [end - 25, y - 8.4, 1],
            [end, y, 1],
            [end - 25, y + 8.4, 1],
          ],
          "wood",
          0,
        ) +
        t.shape(
          [
            [X(0) + 25, y - 8.4, 1],
            [end - 25, y - 8.4, 1],
            [end - 21, y - 5.6],
            [end - 24.6, y - 2.8, 1],
            [end - 20.4, y],
            [end - 24.6, y + 2.8, 1],
            [end - 21, y + 5.6],
            [end - 25, y + 8.4, 1],
            [X(0) + 25, y + 8.4, 1],
          ],
          "red",
          1.25,
          0.5,
        ) +
        t.lines(
          [-2.8, 2.8].map((d) => [
            [X(0) + 25, y + d],
            [end - 26, y + d],
          ]),
          0.75,
        ) +
        t.fill(
          sketch.corners(
            [
              [end - 8.6, y - 2.8],
              [end, y],
              [end - 8.6, y + 2.8],
            ],
            0.6,
          ),
          "red-back",
          0,
        ) +
        t.lines(
          [-8.4, 8.4].map((d) => [
            [end - 25, y + d],
            [end, y],
          ]),
          1.1,
        ) +
        /* what the glass is looking at */
        sceneLine(
          `M${end - 1} ${y - 5}L${lens[0] - 35} ${lens[1] + 31}M${end + 4} ${y - 1}L${lens[0] - 12} ${lens[1] + 46}`,
          "muted",
          1,
          "3 3",
        ) +
        /* the magnifying glass */
        t.rod(
          [
            [lens[0] + 33, lens[1] + 33],
            [lens[0] + 43, lens[1] + 43],
            [lens[0] + 54, lens[1] + 54],
          ],
          "purple",
          9,
        ) +
        `<clipPath id="title1"><circle cx="${lens[0]}" cy="${lens[1]}" r="${lens[2] - 1}"/></clipPath><g clip-path="url(#title1)">` +
        t.fill(sketch.ring(lens[0], lens[1], lens[2], 14), "page", 0) +
        `<rect x="${lens[0] - 50}" y="${lens[1]}" width="100" height="50" fill="var(--art-yellow)"/>` +
        `<rect x="${Z(6.3)}" y="${lens[1] - 50}" width="${Z(6.5) - Z(6.3)}" height="100" fill="var(--art-teal)" opacity=".55"/>` +
        t.fill(
          [
            [Z(6.4) - 60, lens[1] - 36, 1],
            [Z(6.4), lens[1] - 14, 1],
            [Z(6.4) - 60, lens[1] + 8, 1],
          ],
          "wood",
          0,
        ) +
        t.fill(
          sketch.corners(
            [
              [Z(6.4) - 17, lens[1] - 20.4],
              [Z(6.4), lens[1] - 14],
              [Z(6.4) - 17, lens[1] - 7.6],
            ],
            0.8,
          ),
          "red-back",
          0,
        ) +
        t.lines(
          [-22, 22].map((d) => [
            [Z(6.4) - 60, lens[1] - 14 + d],
            [Z(6.4), lens[1] - 14],
          ]),
          1.2,
        ) +
        `<rect x="${lens[0] - 50}" y="${lens[1]}" width="${Z(6.3) - lens[0] + 50}" height="50" fill="var(--art-yellow)"/>` +
        sceneLine(`M${lens[0] - 50} ${lens[1]}h100`, "art-pen", 1.3) +
        sceneLine(zoom, "art-pen", 1.1) +
        ["6.3", "6.4", "6.5"].map((s) => titleWords(Z(+s), lens[1] + 23, s, 10.5, "art-pen", "middle", "")).join("") +
        `</g>` +
        t.line(sketch.ring(lens[0], lens[1], lens[2], 14), 3, "pen", true) +
        titleWords(16, 46, "6.4 ± 0.1 cm", 18, "ink") +
        titleWords(16, 69, "uncertainty 1.6%"),
    );
  },

  /* Chapter 2: a map, 4 blocks by 3. Take the sidewalk from home to the ice cream (A, then B), or cut across the grass (R). */
  2: () => {
    const t = sketch(3023),
      u = 34 /* one block */,
      [sx, sy] = [72, 137],
      [ex, ey] = [sx + 4 * u, sy - 3 * u],
      walk = 9; /* half as wide as the sidewalk */
    return titlePicture(
      "A map of a park. Vector A goes 4 blocks right, vector B goes 3 blocks up, and the resultant R cuts across the grass from start to end",
      t.shape(titleBox(6, 6, 294, 158, 7), "turf", 1.35) +
        /* the sidewalk */
        t.shape(
          sketch.corners(
            [
              [6, sy - walk],
              [ex - walk, sy - walk],
              [ex - walk, 6],
              [ex + walk, 6],
              [ex + walk, sy - walk],
              [294, sy - walk],
              [294, sy + walk],
              [6, sy + walk],
            ],
            2,
          ),
          "white",
          1,
          0,
        ) +
        sceneLine(
          Array.from({ length: 8 }, (_, i) => `M${sx + (i - 1) * u} ${sy - walk + 1.4}v${2 * walk - 2.8}`).join("") +
            Array.from({ length: 3 }, (_, i) => `M${ex - walk + 1.4} ${sy - (i + 1) * u}h${2 * walk - 2.8}`).join(""),
          "art-metal",
          1.1,
        ) +
        t.line(titleBox(6, 6, 294, 158, 7), 1.35, "pen", true) +
        /* home, and the ice cream stand */
        t.shape(titleBox(30, 96, 58, 122, 1), "cream", 1.15, 0.5) +
        t.shape(titleBox(40, 107, 48, 122, 1), "teal", 0.95, 0) +
        t.shape(
          [
            [25, 97, 1],
            [44, 80, 1],
            [63, 97, 1],
          ],
          "coral",
          1.2,
          0.5,
        ) +
        t.shape(titleBox(234, 40, 266, 62, 1), "blush", 1.15, 0.5) +
        t.shape(titleBox(240, 42, 260, 51, 1), "glass", 0.9, 0) +
        [0, 1, 2, 3, 4]
          .map((i) => t.shape(titleBox(230 + i * 8, 31, 238 + i * 8, 41, 2), i % 2 ? "page" : "pink", 0.95, 0))
          .join("") +
        t.shape(
          [
            [245, 21, 1],
            [255, 21, 1],
            [250, 31, 1],
          ],
          "wood",
          0.95,
          0,
        ) +
        t.shape(sketch.ring(250, 17, 5.4, 8), "cream", 1, 0.4) +
        /* pond, trees, grass */
        t.shape(
          [
            [150, 104],
            [160, 96],
            [176, 95],
            [190, 100],
            [192, 110],
            [180, 117],
            [162, 117],
            [151, 113],
          ],
          "blue",
          1.05,
          0.5,
        ) +
        t.lines(
          [
            [
              [163, 105],
              [168, 103.4],
              [173, 105],
            ],
            [
              [173, 111],
              [178, 109.4],
              [183, 111],
            ],
          ],
          0.9,
          "page",
        ) +
        props.tree(t, 28, 62, 38) +
        props.tree(t, 58, 48, 34) +
        props.tree(t, 96, 82, 32) +
        props.tree(t, 262, 114, 36) +
        props.tuft(t, 100, 30) +
        props.tuft(t, 160, 32) +
        props.tuft(t, 238, 100) +
        /* the vectors */
        sceneArrow(sx, sy, ex, sy, "art-pen", 2.8, "", "art-page") +
        sceneArrow(ex, sy, ex, ey, "art-pen", 2.8, "", "art-page") +
        sceneArrow(sx, sy, ex, ey, "art-red-back", 3.6, "", "art-page") +
        titleSign(t, sx + 2 * u, sy - 1.5 * u, "R", "coral") +
        titleSign(t, sx + 2 * u, sy, "A", "yellow") +
        titleSign(t, ex, sy - 1.5 * u, "B", "yellow") +
        titleVector(120, 182, "R", 15, "ink") +
        titleWords(138, 182, "=", 15, "muted", "middle") +
        titleVector(156, 182, "A", 15, "ink") +
        titleWords(174, 182, "+", 15, "muted", "middle") +
        titleVector(192, 182, "B", 15, "ink"),
    );
  },

  /* Chapter 3: a car seen from above speeds up from rest at 2 m/s². It drips one drop of oil each second, so the drops are at
     x = t²: 0, 1, 4, 9 and 16 m. The graph beside the road has the same x axis. */
  3: () => {
    const t = sketch(3037),
      X = (s) => 136 + s * 35,
      Y = (m) => 152 - m * 6.2,
      road = [34, 78],
      mid = 56,
      times = [0, 1, 2, 3, 4],
      curve = Array.from(
        { length: 41 },
        (_, i) => `${i ? "L" : "M"}${X(i / 10).toFixed(1)} ${Y((i * i) / 100).toFixed(1)}`,
      ).join("");
    return titlePicture(
      "A car seen from above speeds up from rest and leaves a drop of oil each second, farther and farther apart. Beside it, the position versus time graph: a parabola from 0 to 16 meters in 4 seconds",
      /* the road */
      `<path d="M${road[0]} 2V166H${road[1]}V2Z" fill="var(--art-tire)"/>` +
        t.lines(
          road.map((x) => [
            [x, 2],
            [x, 84],
            [x, 166],
          ]),
          1.3,
          "ground",
        ) +
        props.tuft(t, 16, 60, "leaf") +
        props.tuft(t, 22, 128, "leaf") +
        props.tuft(t, 88, 34, "leaf") +
        /* the same height on the road and on the graph */
        sceneLine(times.map((s) => `M${mid + 5} ${Y(s * s)}H${X(s)}`).join(""), "muted", 1, "2 3") +
        times.map((s) => t.shape(sketch.ring(mid, Y(s * s), 2.7, 7), "purple", 0.9, 0)).join("") +
        /* the car, nose up */
        titleCar(t, mid, Y(16) - 21) +
        /* the graph */
        sceneLine(`M${X(0)} ${Y(8)}H${X(4) + 6}M${X(0)} ${Y(16)}H${X(4) + 6}`, "grid-line") +
        sceneLine(`M${X(0)} 26V${Y(0)}H${X(4) + 12}`, "ink", 1.6) +
        sceneLine(
          times.map((s) => `M${X(s)} ${Y(0)}v4`).join("") + [8, 16].map((m) => `M${X(0)} ${Y(m)}h-4`).join(""),
          "ink",
          1.2,
        ) +
        times.map((s) => titleWords(X(s), 169, s, 12, "muted", "middle")).join("") +
        [0, 8, 16].map((m) => titleWords(X(0) - 7, Y(m) + 4, m, 12, "muted", "end")).join("") +
        titleWords(X(0) - 8, 17, "x (m)", 12) +
        titleWords(X(4) + 14, 186, "t (s)", 12, "muted", "end") +
        sceneLine(curve, "accent", 3) +
        times.map((s) => t.shape(sketch.ring(X(s), Y(s * s), 3.6, 8), "purple", 1, 0)).join("") +
        titleWords(6, 186, "one drop a second", 12),
    );
  },

  /* Chapter 4: a jump shot, drawn to scale: 36 units are 1 m, the rim is 3.05 m up, and the ball is shown every quarter of the
     way, always the same time apart. The marks on the floor are evenly spaced, because only y feels gravity. */
  4: () => {
    const t = sketch(3049),
      floor = 160,
      P = (s) => [72 + 151 * s, floor - 36 * (2.1 + 6.487 * s - 5.537 * s * s)],
      arc = Array.from(
        { length: 33 },
        (_, i) =>
          `${i ? "L" : "M"}${P((i + 8) / 40)
            .map((v) => v.toFixed(1))
            .join(" ")}`,
      ).join(""),
      [x0, y0] = P(0),
      [hx, hy] = P(1),
      k = 6 /* how long the arrow for v is */,
      vx = 4.2 * k,
      vy = 6.487 * k,
      ball = (x, y, r = 8) =>
        t.shape(sketch.ring(x, y, r, 10), "orange", 1.2, 0.4) +
        t.lines(
          [
            sketch.place(
              [
                [-1, 0],
                [0, 0.1],
                [1, 0],
              ],
              x,
              y,
              -20,
              r,
            ),
            sketch.place(
              [
                [-0.6, -0.8],
                [-0.2, 0],
                [-0.6, 0.8],
              ],
              x,
              y,
              -20,
              r,
            ),
            sketch.place(
              [
                [0.6, -0.8],
                [0.2, 0],
                [0.6, 0.8],
              ],
              x,
              y,
              -20,
              r,
            ),
          ],
          0.7,
        ),
      steps = [0.25, 0.5, 0.75],
      g = P(0.5);
    return titlePicture(
      "A jump shot in basketball. The ball leaves with velocity v, split into v x and v y, follows a parabola and drops into the hoop, while gravity g points down",
      t.line(
        [
          [6, floor + 0.4],
          [100, floor - 0.2],
          [200, floor + 0.4],
          [294, floor],
        ],
        1.4,
        "ground",
      ) +
        sceneLine(arc, "accent", 2.4, "1 6") +
        /* the hoop: pole, board, net, rim */
        t.rod(
          [
            [262, floor],
            [262, 100],
            [260, 58],
            [244, 44],
          ],
          "purple",
          5,
        ) +
        t.shape(titleBox(239, 14, 245, 58, 1.5), "white", 1.2, 0.5) +
        t.lines(
          [
            [
              [hx - 13, hy],
              [hx - 9, hy + 10],
              [hx - 7, hy + 22],
            ],
            [
              [hx - 4, hy],
              [hx + 1, hy + 11],
              [hx + 6, hy + 21],
            ],
            [
              [hx + 13, hy],
              [hx + 9, hy + 10],
              [hx + 7, hy + 22],
            ],
            [
              [hx + 4, hy],
              [hx - 1, hy + 11],
              [hx - 6, hy + 21],
            ],
          ],
          0.9,
          "ground",
        ) +
        t.rod(
          [
            [hx - 14, hy],
            [hx, hy + 0.3],
            [239, hy],
          ],
          "red",
          3.6,
        ) +
        /* the shooter, in the air */
        t.lines(
          [
            [
              [46, floor - 3],
              [52, floor - 2.4],
            ],
            [
              [58, floor - 2.2],
              [64, floor - 3],
            ],
          ],
          1,
          "ground",
        ) +
        sceneAt(
          54,
          floor - 9,
          props.person(t, {
            shirt: "yellow",
            pants: "purple",
            hair: "puffs",
            skin: "skin-brown",
            back: [
              [-4, -25],
              [4, -34],
              [9.4, -43],
            ],
            front: [
              [4.6, -25],
              [10.6, -33],
              [13.4, -43],
            ],
          }),
          1.35,
        ) +
        steps.map((s) => ball(...P(s), 6.4)).join("") +
        /* even steps in x */
        sceneLine(
          [0, ...steps, 1].map((s) => `M${P(s)[0].toFixed(1)} ${floor + 4}v6`).join("") + `M${x0} ${floor + 7}H${hx}`,
          "muted",
          1.2,
        ) +
        /* velocity at the start, and gravity */
        sceneArrow(x0, y0, x0 + vx, y0, "muted", 2, "", "card") +
        sceneArrow(x0, y0, x0, y0 - vy, "muted", 2, "", "card") +
        sceneArrow(x0, y0, x0 + vx, y0 - vy, "ink", 2.8, "", "card") +
        ball(x0, y0) +
        sceneArrow(g[0], g[1] + 8, g[0], g[1] + 36, "bad", 2.6, "", "card") +
        titleVector(g[0] + 13, g[1] + 32, "g", 14, "bad", "card") +
        titleWords(x0 + vx + 4, y0 + 4, `v<tspan font-size="10" dy="3">x</tspan>`, 14) +
        titleWords(x0 - 5, y0 - vy + 8, `v<tspan font-size="10" dy="3">y</tspan>`, 14, "muted", "end") +
        titleVector(x0 + vx - 5, y0 - vy - 6, "v", 14, "ink", "card") +
        titleWords(150, 186, "x and y move separately", 13, "muted", "middle"),
    );
  },

  /* Chapter 5: someone pushes a crate, and the free body diagram of the crate. N is as long as mg, and F is longer than f, so it
     speeds up to the right. */
  5: () => {
    const t = sketch(3061),
      floor = 152,
      [cx, cy] = [226, 86] /* the dot */,
      box = [84, 92, 146, floor],
      stand = props
        .person(t, {
          shirt: "teal",
          pants: "sky",
          hair: "curly",
          skin: "skin-tan",
          legs: "push",
          back: [
            [-3, -24],
            [5, -21],
            [13.6, -23],
          ],
          front: [
            [4.6, -24],
            [9, -19],
            [15.4, -19],
          ],
        })
        .replace('data-p="push1"', 'transform="rotate(12)"')
        .replace('data-p="push2"', 'transform="rotate(-16)"');
    return titlePicture(
      "Someone pushes a crate across the floor. Beside it, the free body diagram of the crate: normal force N up, weight mg down, the push F to the right and friction f to the left",
      t.line(
        [
          [6, floor + 0.6],
          [80, floor + 0.2],
          [166, floor + 0.7],
        ],
        1.4,
        "ground",
      ) +
        t.lines(
          Array.from({ length: 12 }, (_, i) => [
            [16 + i * 12.6, floor + 2.4],
            [11 + i * 12.6, floor + 8],
          ]),
          0.8,
          "ground",
        ) +
        /* the crate */
        t.shape(titleBox(...box, 2), "wood", 1.35) +
        t.lines(
          [
            [
              [box[0] + 9, box[1]],
              [box[0] + 9, floor],
            ],
            [
              [box[2] - 9, box[1]],
              [box[2] - 9, floor],
            ],
            [
              [box[0] + 9, box[1] + 20],
              [box[2] - 9, box[1] + 20],
            ],
            [
              [box[0] + 9, box[1] + 40],
              [box[2] - 9, box[1] + 40],
            ],
          ],
          0.95,
        ) +
        [
          [box[0] + 4.6, box[1] + 5],
          [box[2] - 4.6, box[1] + 5],
          [box[0] + 4.6, floor - 5],
          [box[2] - 4.6, floor - 5],
        ]
          .map(([x, y]) => t.dot(x, y, 1))
          .join("") +
        /* it slides to the right */
        t.lines(
          [
            [
              [8, 104],
              [17, 104],
            ],
            [
              [3, 117],
              [16, 117],
            ],
            [
              [6, 130],
              [15, 130],
            ],
          ],
          1.1,
          "ground",
        ) +
        `<g transform="translate(49.4 ${floor - 3}) rotate(16) scale(1.62)">${stand}</g>` +
        /* the free body diagram */
        sceneArrow(cx, cy, cx, cy - 56, "ink", 2.8) +
        sceneArrow(cx, cy, cx, cy + 56, "ink", 2.8) +
        sceneArrow(cx, cy, cx + 56, cy, "accent", 3.4) +
        sceneArrow(cx, cy, cx - 30, cy, "bad", 2.8) +
        t.shape(sketch.ring(cx, cy, 5.4, 9), "wood", 1.3, 0.3) +
        titleWords(cx + 8, cy - 46, "N", 15, "ink") +
        titleWords(cx + 8, cy + 54, "mg", 15, "ink") +
        titleWords(cx + 46, cy - 10, "F", 15, "accent") +
        titleWords(cx - 28, cy - 10, "f", 15, "bad") +
        titleWords(112, 184, "Σ", 15, "muted", "middle") +
        titleVector(123, 184, "F", 15, "ink") +
        titleWords(143, 184, "=", 15, "muted", "middle") +
        titleWords(163, 184, "m", 15, "ink", "middle") +
        titleVector(174, 184, "a", 15, "ink"),
    );
  },

  /* Chapter 6: a car in a roundabout, seen from above. v runs along the road and a points at the middle. They're always at a right angle. */
  6: () => {
    const t = sketch(3079),
      [cx, cy] = [150, 82],
      out = 66,
      inner = 36,
      r = (out + inner) / 2,
      half = 17 /* half as wide as the roads that lead in */,
      gap = Math.asin(half / out),
      at = (deg, d = r) => [cx + d * Math.cos((deg * Math.PI) / 180), cy + d * Math.sin((deg * Math.PI) / 180)],
      /* the edge between two roads: from one road's side, around the circle, to the next road's side */
      edge = (k) =>
        Array.from({ length: 6 }, (_, i) => {
          const a = (k * Math.PI) / 2 + gap + ((Math.PI / 2 - 2 * gap) * i) / 5;
          return [cx + out * Math.cos(a), cy + out * Math.sin(a), i % 5 ? 0 : 1];
        }),
      /* where a road meets the edge of the map */
      end = (x, y, dx, dy) => [-half, 2 - half, half - 2, half].map((d) => [x + d * dx, y + d * dy, 1]),
      flower = (x, y, tone) => t.shape(sketch.ring(x, y, 3.3, 6), tone, 0.85, 0.2) + t.dot(x, y, 1, "center"),
      A = 68 /* where the car is, clockwise from the right */,
      [x, y] = at(A),
      u = (A * Math.PI) / 180,
      v = [x + 58 * Math.sin(u), y - 58 * Math.cos(u)],
      a = [x - 40 * Math.cos(u), y - 40 * Math.sin(u)];
    return titlePicture(
      "A car in a roundabout, seen from above. Its velocity v points along the road, and its acceleration a points to the middle of the circle, at distance r",
      t.shape(titleBox(6, 6, 294, 158, 7), "turf", 1.35) +
        t.shape(
          [
            [292, cy + half, 1],
            ...edge(0),
            [cx + half, 156, 1],
            ...end(cx, 158, -1, 0),
            [cx - half, 156, 1],
            ...edge(1),
            [8, cy + half, 1],
            ...end(6, cy, 0, -1),
            [8, cy - half, 1],
            ...edge(2),
            [cx - half, 8, 1],
            ...end(cx, 6, 1, 0),
            [cx + half, 8, 1],
            ...edge(3),
            [292, cy - half, 1],
            ...end(294, cy, 0, 1),
          ],
          "tire",
          1.1,
          0,
        ) +
        sceneLine(`M10 ${cy}H${cx - out - 6}M${cx + out + 6} ${cy}H290`, "art-page", 1.6, "7 6") +
        t.line(titleBox(6, 6, 294, 158, 7), 1.35, "pen", true) +
        /* the island */
        t.shape(sketch.ring(cx, cy, inner, 16), "leaf", 1.2, 0.5) +
        flower(cx + 6, cy - 24, "pink") +
        flower(cx - 14, cy - 20, "yellow") +
        flower(cx + 21, cy - 13, "coral") +
        flower(cx - 14, cy + 23, "pink") +
        props.tuft(t, cx - 3, cy - 14) +
        props.tuft(t, cx - 27, cy + 13) +
        /* around it */
        props.tree(t, 34, 50, 38) +
        props.tree(t, 66, 42, 32) +
        props.tree(t, 262, 48, 40) +
        props.tree(t, 40, 148, 38) +
        props.tuft(t, 226, 34) +
        props.tuft(t, 84, 140) +
        props.tuft(t, 250, 146) +
        /* the circle the car follows, and its radius */
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--art-page)" stroke-width="1.8" stroke-dasharray="1 6" stroke-linecap="round"/>` +
        sceneLine(
          `M${cx} ${cy}L${at(180)
            .map((q) => q.toFixed(1))
            .join(" ")}`,
          "art-pen",
          1.6,
          "4 3",
        ) +
        titleCar(t, 36, cy + half / 2, 90, 0.66, "yellow") +
        sceneArrow(x, y, ...v, "art-pen", 2.8, "", "art-page") +
        sceneArrow(x, y, ...a, "art-red-back", 3.6, "", "art-page") +
        titleCar(t, x, y, A, 0.76, "teal") +
        t.dot(cx, cy, 2.6) +
        titleWords(cx - 24, cy - 6, "r", 14, "art-pen", "middle", "") +
        titleSign(t, v[0] + 15, v[1] - 1, "v", "yellow") +
        titleSign(t, a[0] + 23, a[1] + 6, "a", "coral") +
        titleWords(
          150,
          183,
          `<tspan fill="var(--ink)" font-size="16">a = v²/r</tspan> toward the center`,
          13,
          "muted",
          "middle",
        ),
    );
  },

  /* Chapter 7: someone clears a sidewalk. The snow piles up on the shovel, so the force grows along the way: 20 N at the start, 80 N
     after 4 m. The sidewalk and the graph share the x axis. The area under the line is 50 N × 4 m = 200 J. */
  7: () => {
    const t = sketch(3083),
      X = (m) => 92 + m * 38,
      Y = (F) => 98 - F * 0.95,
      ground = 183,
      blade = X(4),
      push = props
        .person(t, {
          shirt: "orange",
          pants: "purple",
          hair: "cap",
          tone: "pink",
          skin: "skin-tan",
          shoes: "teal",
          legs: "push",
          back: [
            [-3, -24],
            [1.6, -17.6],
            [8.4, -20.4],
          ],
          front: [
            [4.6, -24],
            [10.4, -16.6],
            [18.4, -20.6],
          ],
        })
        .replace('data-p="push1"', 'transform="rotate(12)"')
        .replace('data-p="push2"', 'transform="rotate(-16)"');
    return titlePicture(
      "Someone pushes a snow shovel 4 meters along a sidewalk. The snow piles up, so the force grows from 20 to 80 newtons. The graph above shows force against position, and the shaded area under the line is the work, 200 joules",
      /* the graph */
      `<path d="M${X(0)} ${Y(0)}V${Y(20)}L${X(4)} ${Y(80)}V${Y(0)}Z" fill="var(--accent)" opacity=".24"/>` +
        sceneLine(`M${X(0)} 13V${Y(0)}H${X(5)}`, "ink", 1.6) +
        sceneLine(
          [0, 1, 2, 3, 4].map((m) => `M${X(m)} ${Y(0)}v4`).join("") +
            [20, 80].map((F) => `M${X(0)} ${Y(F)}h-4`).join(""),
          "ink",
          1.2,
        ) +
        sceneLine(`M${X(0)} ${Y(0) + 21}V${ground - 2}M${X(4)} ${Y(0) + 21}V${ground - 24}`, "muted", 1, "2 3") +
        sceneLine(`M${X(0)} ${Y(20)}L${X(4)} ${Y(80)}`, "accent", 3) +
        [0, 1, 2, 3, 4].map((m) => titleWords(X(m), Y(0) + 16, m, 12, "muted", "middle")).join("") +
        [20, 80].map((F) => titleWords(X(0) - 7, Y(F) + 4, F, 12, "muted", "end")).join("") +
        titleWords(X(0) + 8, 15, "F (N)", 12) +
        titleWords(X(5) + 14, Y(0) + 16, "x (m)", 12, "muted", "end") +
        titleWords(X(2.55), Y(0) - 25, "W = area", 14, "ink", "middle", "") +
        titleWords(X(2.55), Y(0) - 9, "= 200 J", 12, "ink", "middle", "") +
        /* the house, with snow on the roof, the sidewalk, and the snow that's still there */
        t.shape(titleBox(18, ground - 40, 74, ground, 1), "cream", 1.2, 0.5) +
        t.shape(titleBox(52, ground - 27, 67, ground, 1), "teal", 1, 0) +
        t.dot(63.6, ground - 13, 1.2) +
        t.shape(titleBox(26, ground - 28, 43, ground - 13, 1), "glass", 1, 0) +
        t.lines(
          [
            [
              [34.5, ground - 28],
              [34.5, ground - 13],
            ],
            [
              [26, ground - 20.5],
              [43, ground - 20.5],
            ],
          ],
          0.8,
        ) +
        t.shape(
          [
            [9, ground - 38, 1],
            [24, ground - 61, 1],
            [68, ground - 61, 1],
            [83, ground - 38, 1],
          ],
          "coral",
          1.25,
          0.5,
        ) +
        t.shape(
          [
            [15, ground - 46, 1],
            [22, ground - 63],
            [46, ground - 66],
            [70, ground - 63],
            [77, ground - 46, 1],
            [69, ground - 49],
            [61, ground - 45],
            [51, ground - 50],
            [40, ground - 46],
            [30, ground - 50],
            [22, ground - 46],
          ],
          "white",
          1.1,
          0,
        ) +
        t.line(
          [
            [4, ground + 0.4],
            [90, ground],
            [180, ground + 0.5],
            [296, ground],
          ],
          1.4,
          "ground",
        ) +
        t.shape(
          [
            [blade + 6, ground, 1],
            [blade + 8, ground - 12],
            [blade + 24, ground - 11],
            [blade + 40, ground - 12.4],
            [294, ground - 11.6, 1],
            [294, ground, 1],
          ],
          "white",
          1.1,
          0,
        ) +
        /* the shovel and its pile */
        t.shape(
          [
            [blade - 1, ground - 1, 1],
            [blade - 2, ground - 20, 1],
            [blade + 6, ground - 28],
            [blade + 14, ground - 27, 1],
            [blade + 21, ground - 23],
            [blade + 28, ground - 14, 1],
            [blade + 34, ground - 8],
            [blade + 37, ground - 1, 1],
          ],
          "white",
          1.2,
          0,
        ) +
        t.rod(
          [
            [blade - 48, ground - 31],
            [blade - 26, ground - 20.4],
            [blade - 3, ground - 9],
          ],
          "wood",
          4,
        ) +
        t.shape(
          [
            [blade - 6, ground - 21, 1],
            [blade - 1, ground - 20, 1],
            [blade - 1.4, ground - 9],
            [blade + 4, ground - 0.4, 1],
            [blade - 2, ground - 0.2, 1],
            [blade - 6.4, ground - 9],
          ],
          "red",
          1.15,
          0.4,
        ) +
        `<g transform="translate(${blade - 62} ${ground - 3}) rotate(16) scale(1.38)">${push}</g>` +
        sceneArrow(blade + 3, ground - 13, blade + 33, ground - 13, "art-red-back", 3, "", "art-white") +
        titleWords(blade + 34, ground - 26, "F", 15, "ink", "middle"),
    );
  },

  /* Chapter 8: a child on a swing. The graph above shares the x axis: the swing turns around where U reaches E, and K is what's left
     between them. The swing isn't drawn on the curve on purpose, because a U graph isn't the path. */
  8: () => {
    const t = sketch(3089),
      x0 = 122,
      L = 70 /* the rope */,
      top = 96 /* where it hangs */,
      ground = 183,
      big = (44 * Math.PI) / 180 /* how far it swings */,
      ax = 80 /* the x axis */,
      E = 42 /* how tall the line for E is */,
      U = (x) => ax - (E * (1 - Math.sqrt(1 - (x / L) ** 2))) / (1 - Math.cos(big)),
      seat = (a) => [x0 + L * Math.sin(a), top + L * Math.cos(a)],
      turn = L * Math.sin(big),
      curve = Array.from({ length: 41 }, (_, i) => {
        const x = -55 + i * 2.75;
        return `${i ? "L" : "M"}${(x0 + x).toFixed(1)} ${U(x).toFixed(1)}`;
      }).join(""),
      ghost = (a) => {
        const d = (a * 180) / Math.PI;
        return (
          t.missing([[x0, top + 3], seat(a)], false) +
          t.missing(sketch.place(titleBox(-9, -1.6, 9, 2.4, 1), ...seat(a), -d), true)
        );
      };
    return titlePicture(
      "A child on a swing, and above it the graph of potential energy U against position x, shaped like a bowl. The dashed line is the total energy E. The swing turns around at the two places where U equals E",
      /* the graph */
      sceneLine(`M46 12V${ax}H${x0 + 82}`, "ink", 1.6) +
        titleWords(52, 16, "U (J)", 12) +
        titleWords(x0 + 86, ax + 4, "x (m)", 12) +
        sceneLine(curve, "ink", 2.4) +
        sceneLine(`M52 ${ax - E}H${x0 + 78}`, "accent", 2, "5 4") +
        titleWords(x0 + 84, ax - E + 5, "E", 15, "accent") +
        sceneArrow(x0, ax - E / 2, x0, ax - E + 1.5, "accent", 1.8) +
        sceneArrow(x0, ax - E / 2, x0, ax - 1.5, "accent", 1.8) +
        titleWords(x0 + 8, ax - E / 2 + 5, "K", 14, "accent") +
        /* the same x on the swing */
        [-1, 1].map((s) => sceneLine(`M${x0 + s * turn} ${ax - E}V${seat(big)[1] - 4}`, "muted", 1, "2 3")).join("") +
        [-1, 1].map((s) => t.shape(sketch.ring(x0 + s * turn, ax - E, 3.8, 8), "purple", 1, 0)).join("") +
        /* the swing set */
        t.line(
          [
            [30, ground + 0.4],
            [120, ground - 0.2],
            [210, ground + 0.4],
            [294, ground],
          ],
          1.4,
          "ground",
        ) +
        t.rod(
          [
            [x0, top],
            [x0 - 19, (top + ground) / 2],
            [x0 - 38, ground],
          ],
          "red",
          4.4,
        ) +
        t.rod(
          [
            [x0, top],
            [x0 + 19, (top + ground) / 2],
            [x0 + 38, ground],
          ],
          "red",
          4.4,
        ) +
        ghost(-big) +
        ghost(0) +
        `<g transform="translate(${seat(big)
          .map((q) => q.toFixed(1))
          .join(" ")}) rotate(-44)">` +
        t.line(
          [
            [0, -L],
            [0, -L / 2],
            [0, 0],
          ],
          1.5,
          "ground",
        ) +
        `<g transform="scale(1.2)">` +
        t.shape(titleBox(-10, -1, 9, 3, 1), "wood", 1.1, 0.3) +
        t.rod(
          [
            [-7, -3],
            [2, -3.8],
            [9.6, -3],
          ],
          "purple",
          5,
        ) +
        t.rod(
          [
            [9.6, -3],
            [13, 1.4],
            [15, 6.6],
          ],
          "purple",
          4.6,
        ) +
        t.shape(
          [
            [12.6, 7, 1],
            [17.2, 5.4, 1],
            [20.6, 7],
            [20.2, 9.2, 1],
            [13.6, 10.6, 1],
          ],
          "teal",
          0.9,
          0.2,
        ) +
        sceneAt(
          -7,
          12,
          props.person(t, {
            shirt: "yellow",
            hair: "long",
            skin: "skin-brown",
            legs: false,
            back: [
              [-3, -25],
              [3, -21],
              [8.4, -25.4],
            ],
            front: [
              [-1, -24.6],
              [1, -18.4],
              [7.6, -20.6],
            ],
          }),
        ) +
        `</g></g>` +
        t.shape(sketch.ring(x0, top, 4, 8), "metal", 1.1, 0) +
        props.tree(t, 254, ground, 46) +
        props.tuft(t, 228, ground, "ground") +
        titleWords(x0 + 86, 110, "turns where", 13) +
        titleWords(x0 + 86, 128, "U = E", 15, "ink"),
    );
  },

  /* Chapter 9: bumper cars with the same mass. Before: 4 m/s and 0. After: 1 and 3 m/s. The arrows are each car's momentum, to scale,
     tip to tail, so the total is as long after as before. */
  9: () => {
    const t = sketch(3109),
      unit = 36 /* the arrow for 1 m/s */,
      from = 92,
      rows = [62, 142],
      rider = [
        { shirt: "yellow", hair: "short", skin: "skin-brown" },
        { shirt: "orange", hair: "bun", skin: "skin-tan", tone: "hair-brown" },
      ],
      bumper = (n, x, y) =>
        sceneAt(
          x,
          y,
          sceneAt(
            -5,
            -1,
            props.person(t, {
              ...rider[n],
              legs: false,
              back: [
                [-3, -24],
                [4, -20],
                [11, -20],
              ],
              front: [
                [4.6, -24],
                [8, -18],
                [13, -19],
              ],
            }),
          ) +
            t.rod(
              [
                [16, -16],
                [12.4, -20],
                [9.4, -23.4],
              ],
              "metal",
              3,
            ) +
            t.shape(
              [
                [-25, -20, 1],
                [-20, -23, 1],
                [-13, -17],
                [8, -16, 1],
                [19, -16],
                [26, -9],
                [27, -4, 1],
                [-25, -4, 1],
              ],
              n ? "teal" : "coral",
              1.25,
              0.6,
            ) +
            t.shape(titleBox(-30, -8, 31, -1, 3.4), "tire", 1.2, 0.3) +
            t.shape(sketch.ring(20, -12, 2.2, 7), "yellow", 0.8, 0),
        ),
      rush = (x, y, k) =>
        t.lines(
          [-9, -15, -21].map((d, i) => [
            [x - 35 - k * (i % 2 ? 1.3 : 1), y + d],
            [x - 35, y + d],
          ]),
          1.1,
          "ground",
        ),
      floor = (y) =>
        t.line(
          [
            [6, y + 0.4],
            [100, y - 0.1],
            [200, y + 0.4],
            [294, y],
          ],
          1.3,
          "ground",
        );
    return titlePicture(
      "Two bumper cars with the same mass, before and after a collision. Before, one moves at 4 meters per second and the other is at rest. After, they move at 1 and 3. The momentum arrows add up to the same length",
      sceneLine(
        [from, from + 4 * unit].map((x) => `M${x} ${rows[0] + 6}V${rows[1] + 20}`).join(""),
        "muted",
        1,
        "2 3",
      ) +
        rows.map(floor).join("") +
        titleWords(6, rows[0] - 40, "before") +
        rush(84, rows[0], 14) +
        bumper(0, 84, rows[0]) +
        bumper(1, 200, rows[0]) +
        titleWords(98, rows[0] - 32, "4 m/s", 12, "ink") +
        titleWords(214, rows[0] - 32, "0 m/s", 12, "ink") +
        titleWords(6, rows[1] - 40, "after") +
        rush(236, rows[1], 10) +
        bumper(0, 122, rows[1]) +
        bumper(1, 236, rows[1]) +
        titleWords(136, rows[1] - 32, "1 m/s", 12, "ink") +
        titleWords(250, rows[1] - 32, "3 m/s", 12, "ink") +
        rows.map((y) => titleWords(from - 12, y + 16, "total p", 12, "muted", "end")).join("") +
        sceneArrow(from, rows[0] + 12, from + 4 * unit, rows[0] + 12, "bad", 3.2) +
        sceneArrow(from, rows[1] + 12, from + unit, rows[1] + 12, "bad", 3.2) +
        sceneArrow(from + unit, rows[1] + 12, from + 4 * unit, rows[1] + 12, "accent", 3.2) +
        titleWords(150, 185, "equal masses, total p stays the same", 12, "muted", "middle"),
    );
  },
};

/* the older drawings, for the chapters that aren't redrawn yet. viewBox 140 by 122. */
function heroArrow(x1, y1, x2, y2, c = "var(--ink)", w = 2) {
  const a = Math.atan2(y2 - y1, x2 - x1),
    h = 6,
    bx = x2 - h * Math.cos(a),
    by = y2 - h * Math.sin(a),
    p = [
      [x2, y2],
      [bx - 3.2 * Math.sin(a), by + 3.2 * Math.cos(a)],
      [bx + 3.2 * Math.sin(a), by - 3.2 * Math.cos(a)],
    ]
      .map((q) => q.map((v) => v.toFixed(1)).join(","))
      .join(" ");
  return `<line x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${c}" stroke-width="${w}"/><polygon points="${p}" fill="${c}"/>`;
}
function heroFor(n) {
  const A = heroArrow,
    svg = (label, body) =>
      `<svg viewBox="0 0 140 122" role="img" aria-label="${label}" font-family="IBM Plex Mono, monospace" font-size="8" fill="var(--muted)">${body}</svg>`;
  /* Chapter 10 */
  if (n === 10) {
    const cx = 56,
      cy = 60,
      R = 34,
      a = (-40 * Math.PI) / 180,
      px = cx + R * Math.cos(a),
      py = cy + R * Math.sin(a),
      sp = [];
    for (let k = 0; k < 6; k++) {
      const b = (k * Math.PI) / 3 + 0.3;
      sp.push(
        `<line x1="${cx}" y1="${cy}" x2="${(cx + R * Math.cos(b)).toFixed(1)}" y2="${(cy + R * Math.sin(b)).toFixed(1)}" stroke="var(--muted)" stroke-width="1"/>`,
      );
    }
    const arc = (r, a0, a1) =>
      `M${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy + r * Math.sin(a0)).toFixed(1)} A${r} ${r} 0 0 0 ${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)}`;
    const e1 = (205 * Math.PI) / 180,
      e0 = (125 * Math.PI) / 180,
      ex = cx + 46 * Math.cos(e0),
      ey = cy + 46 * Math.sin(e0);
    return svg(
      "A wheel on a fixed axle: a force at the rim, at a right angle to the radius, makes a torque that spins it counterclockwise",
      `${sp.join("")}<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="2.4"/><circle cx="${cx}" cy="${cy}" r="3" fill="var(--ink)"/>
      <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="var(--ink)" stroke-width="1.6"/><text x="${(cx + 14).toFixed(1)}" y="${(cy - 2).toFixed(1)}" fill="var(--ink)">r</text>
      ${A(px, py, px + 30 * Math.sin(a), py - 30 * Math.cos(a), "var(--accent)", 2.4)}<text x="${(px - 14).toFixed(1)}" y="${(py - 24).toFixed(1)}" fill="var(--accent)">F</text>
      <path d="${arc(46, e1, e0 + 0.2)}" fill="none" stroke="var(--muted)" stroke-width="1.5"/>${A(cx + 46 * Math.cos(e0 + 0.25), cy + 46 * Math.sin(e0 + 0.25), ex, ey, "var(--muted)", 1.5)}<text x="2" y="62">ω</text>
      <text x="70" y="114" text-anchor="middle">τ = rF sin θ</text>`,
    );
  }
  /* Chapter 11 */
  if (n === 11) {
    const fig = (cx, arm, arc, lab) => {
      const r = arm,
        pts = [0, Math.PI].map((b) => [cx + r * Math.cos(b), 52]);
      const a0 = (200 * Math.PI) / 180,
        a1 = a0 + arc,
        R = arm + 9,
        P = (t) => [(cx + R * Math.cos(t)).toFixed(1), (52 + R * 0.55 * Math.sin(t)).toFixed(1)];
      const [x0, y0] = P(a0),
        [x1, y1] = P(a1),
        [xb, yb] = P(a1 - 0.18);
      return `<line x1="${pts[0][0]}" y1="52" x2="${pts[1][0]}" y2="52" stroke="var(--ink)" stroke-width="2"/>
      <circle cx="${cx}" cy="52" r="7" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>
      ${pts.map((q) => `<circle cx="${q[0]}" cy="52" r="4.5" fill="var(--accent)"/>`).join("")}
      <path d="M${x0} ${y0} A${R} ${(R * 0.55).toFixed(1)} 0 ${arc > Math.PI ? 1 : 0} 1 ${x1} ${y1}" fill="none" stroke="var(--muted)" stroke-width="1.5"/>${A(+xb, +yb, +x1, +y1, "var(--muted)", 1.5)}
      <text x="${cx}" y="96" text-anchor="middle">${lab}</text>`;
    };
    return svg(
      "A skater seen from above, arms out spinning slowly, then arms in spinning faster; angular momentum stays the same",
      `${fig(36, 26, 1.6, "arms out")}${fig(106, 12, 3.6, "arms in")}<text x="70" y="116" text-anchor="middle">L = Iω stays the same</text>`,
    );
  }
  /* Chapter 12 */
  if (n === 12) {
    const y = 52,
      lx = 28,
      rx = 118,
      px = lx + (rx - lx) / 3,
      box = (x, w, lab, c) =>
        `<rect x="${x - w / 2}" y="${y - 1.5 - w}" width="${w}" height="${w}" rx="1.5" fill="${c}" opacity=".85"/><text x="${x}" y="${y - 6 - w}" text-anchor="middle" fill="var(--ink)">${lab}</text>`;
    return svg(
      "A seesaw balanced on a pivot: a block of mass 2m at distance d balances a block of mass m at distance 2d, so the torques cancel",
      `<line x1="14" y1="${y}" x2="128" y2="${y}" stroke="var(--ink)" stroke-width="3"/>
      <path d="M${px} ${y + 1.5} L${px - 10} ${y + 20} L${px + 10} ${y + 20} Z" fill="var(--card)" stroke="var(--ink)" stroke-width="1.6"/><line x1="${px - 24}" y1="${y + 20}" x2="${px + 24}" y2="${y + 20}" stroke="var(--ink)"/>
      ${box(lx, 16, "2m", "var(--accent)")}${box(rx, 11, "m", "var(--muted)")}
      <line x1="${lx}" y1="${y + 30}" x2="${px}" y2="${y + 30}" stroke="var(--muted)"/><text x="${(lx + px) / 2}" y="${y + 41}" text-anchor="middle">d</text>
      <line x1="${px}" y1="${y + 30}" x2="${rx}" y2="${y + 30}" stroke="var(--muted)" stroke-dasharray="2 2"/><text x="${(px + rx) / 2}" y="${y + 41}" text-anchor="middle">2d</text>
      <text x="70" y="116" text-anchor="middle">Στ = 0 and ΣF = 0</text>`,
    );
  }
  /* Chapter 13 */
  if (n === 13) {
    const ex = 40,
      mx = 112,
      cy = 52;
    return svg(
      "Earth and the Moon pull on each other with equal and opposite gravitational forces along the line between their centers",
      `<circle cx="${ex}" cy="${cy}" r="22" fill="var(--accent)" opacity=".85"/><circle cx="${mx}" cy="${cy}" r="7" fill="var(--muted)"/>
      ${A(mx - 9, cy, mx - 25, cy, "var(--ink)", 2)}${A(ex + 24, cy, ex + 40, cy, "var(--ink)", 2)}<text x="${mx - 17}" y="${cy - 8}" text-anchor="middle" fill="var(--ink)">F</text><text x="${ex + 32}" y="${cy - 8}" text-anchor="middle" fill="var(--ink)">F</text>
      <text x="${ex}" y="${cy + 36}" text-anchor="middle">M</text><text x="${mx}" y="${cy + 20}" text-anchor="middle">m</text>
      <line x1="${ex}" y1="${cy + 46}" x2="${mx}" y2="${cy + 46}" stroke="var(--muted)"/><line x1="${ex}" y1="${cy + 42}" x2="${ex}" y2="${cy + 50}" stroke="var(--muted)"/><line x1="${mx}" y1="${cy + 42}" x2="${mx}" y2="${cy + 50}" stroke="var(--muted)"/><text x="${(ex + mx) / 2}" y="${cy + 43}" text-anchor="middle">r</text>
      <text x="70" y="116" text-anchor="middle">F = GMm / r²</text>`,
    );
  }
  /* Chapter 14 */
  if (n === 14) {
    const wy = 46,
      bx = 50,
      bw = 40,
      top = 34,
      bh = 30;
    return svg(
      "A block floating in water: the buoyant force pushes up and its weight pulls down, and the two are equal",
      `<rect x="8" y="${wy}" width="124" height="54" fill="var(--accent-soft)"/><line x1="8" y1="${wy}" x2="132" y2="${wy}" stroke="var(--accent)" stroke-width="1.6"/>
      <rect x="${bx}" y="${top}" width="${bw}" height="${bh}" rx="2" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>
      ${A(bx + bw / 2, top + bh, bx + bw / 2, top + bh + 22, "var(--ink)", 2)}<text x="${bx + bw / 2 + 5}" y="${top + bh + 20}" fill="var(--ink)">mg</text>
      ${A(bx + bw / 2 - 8, top + bh - 2, bx + bw / 2 - 8, top - 18, "var(--accent)", 2.4)}<text x="${bx + bw / 2 - 12}" y="${top - 12}" text-anchor="end" fill="var(--accent)">F<tspan baseline-shift="sub" font-size="6">B</tspan></text>
      <text x="128" y="${wy + 12}" text-anchor="end">water</text>
      <text x="70" y="116" text-anchor="middle">F<tspan baseline-shift="sub" font-size="6">B</tspan> = ρV<tspan baseline-shift="sub" font-size="6">sub</tspan>g</text>`,
    );
  }
  /* Chapter 15 */
  if (n === 15) {
    const x0 = 24,
      x1 = 132,
      y0 = 54,
      amp = 26,
      per = 54;
    let d = "";
    for (let i = 0; i <= 108; i++) {
      const x = x0 + i,
        y = y0 - amp * Math.cos((2 * Math.PI * i) / per);
      d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return svg(
      "Position against time for simple harmonic motion: a cosine curve with amplitude A and period T marked",
      `<line x1="${x0}" y1="${y0}" x2="${x1 + 2}" y2="${y0}" stroke="var(--muted)"/><line x1="${x0}" y1="${y0 - amp - 10}" x2="${x0}" y2="${y0 + amp + 10}" stroke="var(--muted)"/>
      <text x="${x1 + 2}" y="${y0 + 11}" text-anchor="end">t</text><text x="${x0 - 4}" y="${y0 - amp - 2}" text-anchor="end">x</text>
      <path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
      <line x1="${x0 + per / 2}" y1="${y0}" x2="${x0 + per / 2}" y2="${y0 + amp}" stroke="var(--ink)" stroke-dasharray="2 2"/><text x="${x0 + per / 2 - 4}" y="${y0 + amp / 2 + 3}" text-anchor="end" fill="var(--ink)">A</text>
      <line x1="${x0}" y1="${y0 + amp + 8}" x2="${x0 + per}" y2="${y0 + amp + 8}" stroke="var(--ink)"/><line x1="${x0}" y1="${y0 + amp + 5}" x2="${x0}" y2="${y0 + amp + 11}" stroke="var(--ink)"/><line x1="${x0 + per}" y1="${y0 + amp + 5}" x2="${x0 + per}" y2="${y0 + amp + 11}" stroke="var(--ink)"/><text x="${x0 + per + 4}" y="${y0 + amp + 11}" fill="var(--ink)">T</text>
      <text x="70" y="116" text-anchor="middle">x = A cos(ωt), T = 2π√(m/k)</text>`,
    );
  }
  return "";
}
