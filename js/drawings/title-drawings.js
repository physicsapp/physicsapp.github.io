/* What you see: the drawing at the top of each chapter page.
   titleArt has one drawing per chapter; look for "Chapter 1" and so on.
   They're drawn with sketch.js (the pen and the color) and scene.js (arrows and people). Everything that shows physics is to scale. */
"use strict";

for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])
  if (CHAPTER_EXTRAS[n]) CHAPTER_EXTRAS[n].hero = () => titleArt[n]();

/* the frame every title drawing sits in: 300 wide, 190 high. label: what a screen reader says. */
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

  /* Chapter 10: someone pulls down on the edge of a prize wheel. The axle is fixed, so the wheel turns in place. r goes from the axle to the
     hand, and F is at a right angle to it. She pulls down on the left side, so the wheel turns counterclockwise. */
  10: () => {
    const t = sketch(3119),
      R = 60,
      ground = 165,
      hub = [192, 81],
      hand = [hub[0] - R, hub[1]],
      size = 2.4 /* how big the person is */,
      feet = 97,
      colors = ["cream", "coral", "teal", "purple", "yellow", "coral", "teal", "purple"],
      wide = (2 * Math.PI) / colors.length,
      around = (a, d) => [hub[0] + d * Math.cos(a), hub[1] + d * Math.sin(a)],
      /* the middle of slice i. Slice 0 is just above r. */
      middle = (i) => Math.PI + (i + 0.5) * wide,
      slice = (tone, i) =>
        t.shape(
          [
            [...hub, 1],
            ...[-0.5, -0.25, 0, 0.25, 0.5].map((f) => [
              ...around(middle(i) + f * wide, R - 2),
              Math.abs(f) === 0.5 ? 1 : 0,
            ]),
          ],
          tone,
          0.9,
          0,
        ),
      star = (i) => {
        /* the two stars next to r sit a little away from it */
        const [x, y] = around(middle(i) + (i === 0 ? 0.09 : i === 7 ? -0.09 : 0), R * 0.68);
        return t.shape(
          Array.from({ length: 10 }, (_, n) => {
            const a = middle(i) + (n * Math.PI) / 5,
              d = n % 2 ? 2.9 : 6.4;
            return [x + d * Math.cos(a), y + d * Math.sin(a), 1];
          }),
          "page",
          0.8,
          0,
        );
      },
      leg = (side) =>
        t.rod([hub, [hub[0] + side * 17, (hub[1] + ground) / 2], [hub[0] + side * 34, ground - 2]], "wood", 7),
      /* the lock of hair in front of her shoulder, from the top of her head around to her cheek */
      lock = [
        [-6.5, -38.2],
        [-8.4, -34],
        [-9.6, -28.4],
        [-11.4, -21.4, 1],
        [-8.4, -22.6],
        [-6.4, -19.8, 1],
        [-4.2, -23.4],
        [-4.5, -28.4],
        [-5.6, -32],
        [-5.3, -35.4],
        [-4.2, -37.8],
      ],
      deg = Math.PI / 180,
      turn = Array.from({ length: 13 }, (_, i) => {
        const [x, y] = around((254 - i * 3.6) * deg, R + 11);
        return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join("");
    return titlePicture(
      "Someone pulls down on the left edge of a prize wheel. The force F is at a right angle to the radius r. Its torque turns the wheel counterclockwise around its axle, with angular velocity omega",
      t.line(
        [
          [6, ground + 0.6],
          [100, ground + 0.2],
          [200, ground + 0.7],
          [294, ground + 0.3],
        ],
        1.4,
        "ground",
      ) +
        /* the stand */
        leg(-1) +
        leg(1) +
        t.rod(
          [
            [hub[0] - 28, ground - 17],
            [hub[0], ground - 17.4],
            [hub[0] + 28, ground - 17],
          ],
          "wood",
          5,
        ) +
        /* the wheel, with a peg between every two slices */
        t.fill(sketch.ring(...hub, R - 1, 22), "pen", 0) +
        colors.map(slice).join("") +
        colors.map((_, i) => star(i)).join("") +
        t.line(sketch.ring(...hub, R - 1, 22), 5, "pen", true) +
        t.line(sketch.ring(...hub, R - 1, 22), 2.6, "red", true) +
        colors.map((_, i) => t.dot(...around(middle(i + 0.5), R - 1), 1.7, "page")).join("") +
        /* the pointer at the top */
        t.shape(
          [
            [hub[0] - 6, hub[1] - R - 11, 1],
            [hub[0] + 6, hub[1] - R - 11, 1],
            [hub[0], hub[1] - R + 7, 1],
          ],
          "blue",
          1.1,
          0.2,
        ) +
        sceneAt(
          feet,
          ground - 0.6,
          /* her hair, down past her shoulders: the part behind her, then a lock in front of her shoulder */
          t.shape(
            [
              [-5, -37],
              [5, -37],
              [7.8, -32],
              [8.8, -26.6],
              [10, -21.6, 1],
              [7.4, -22.4],
              [5, -20, 1],
              [-5, -22, 1],
            ],
            "hair-dark",
            0.9,
            0.2,
          ) +
            props.person(t, {
              shirt: "orange",
              pants: "blue",
              skin: "skin-tan",
              front: [
                [4.6, -25],
                [10.6, -28.6],
                [(hand[0] - feet) / size, (hand[1] - ground) / size],
              ],
            }) +
            t.fill([[-4.4, -39.2, 1], ...lock], "hair-dark", 0) +
            t.line(lock, 0.9),
          size,
        ) +
        /* r, with its letter on the arrow, so it doesn't look like something to win */
        sceneArrow(...hub, hand[0] + 5, hand[1], "art-pen", 2.8, "", "art-page") +
        t.shape(sketch.ring(...hub, 5, 9), "metal", 1.1, 0) +
        `<circle cx="${hub[0] - 25}" cy="${hub[1]}" r="8.4" fill="var(--art-page)" stroke="var(--art-pen)" stroke-width="1.8"/>` +
        titleWords(hub[0] - 25, hub[1] + 4.4, "r", 16, "art-pen", "middle", "") +
        /* F, from her hand */
        sceneLine(`M${hand[0] + 11} ${hand[1] + 3}V${hand[1] + 11}H${hand[0] + 3}`, "art-pen", 1.3) +
        sceneArrow(hand[0], hand[1] + 1, hand[0], hand[1] + 44, "accent", 3.8, "", "card") +
        t.shape(sketch.ring(...hand, 4.4, 9), "skin-tan", 1.6, 0) +
        titleWords(hand[0], hand[1] + 59, "F", 17, "accent", "middle") +
        /* how it turns */
        sceneLine(turn, "ink", 2.4) +
        sceneArrow(...around(213 * deg, R + 11), ...around(204 * deg, R + 11), "ink", 2.4) +
        titleWords(...around(232 * deg, R + 22), "ω", 19, "ink", "middle") +
        titleWords(150, 185, "τ = rF sin θ", 15, "ink", "middle"),
    );
  },

  /* Chapter 11: a skater pulls her arms and her free leg in. I drops to a third, so she turns three times as far in the same time: the
     arrows on the ice go around 100 and 300 degrees. L is the same, so its arrows are equally long. It points up because she turns counterclockwise
     seen from above. */
  11: () => {
    const t = sketch(3121),
      ice = 128,
      k = 1.34,
      tall = 13 /* how much longer her legs are than on the other people */,
      ring = (cx, from, to) =>
        Array.from({ length: 25 }, (_, i) => {
          const a = ((from + ((to - from) * i) / 24) * Math.PI) / 180;
          return `${i ? "L" : "M"}${(cx + 36 * Math.cos(a)).toFixed(1)} ${(ice + 9 * Math.sin(a)).toFixed(1)}`;
        }).join(""),
      tip = (cx) => {
        const at = (deg) => [cx + 36 * Math.cos((deg * Math.PI) / 180), ice + 9 * Math.sin((deg * Math.PI) / 180)];
        return sceneArrow(...at(52), ...at(30), "art-pen", 2.2);
      },
      /* a white boot with its blade. (x, y) is the ankle; angle 0 stands on the ice. */
      boot = (x, y, angle) => {
        const at = (p) => sketch.place(p, x, y, angle);
        return (
          t.lines(
            [
              at([
                [-3, 4.6],
                [1.6, 4.8],
                [6, 4],
              ]),
              at([
                [-1.2, 2.2],
                [-1.2, 4.6],
              ]),
              at([
                [3.4, 2.2],
                [3.4, 4.6],
              ]),
            ],
            0.8,
          ) +
          t.shape(
            at([
              [-2.5, -4.4, 1],
              [2.3, -4.4, 1],
              [2.4, -1],
              [5.4, 0.6],
              [5.4, 2.4, 1],
              [-2.6, 2.4, 1],
            ]),
            "white",
            0.9,
            0.2,
          )
        );
      },
      /* her hair is loose, black on top and then striped blond and black straight across. half: the right half of its outline, from the top of her head to
         the tips and in to her neck. stripes: the heights where each one starts and ends. */
      looseHair = (half, stripes) => {
        const mirror = (pts) => pts.map(([x, y, corner]) => [-x, y, corner]),
          all = [...half, ...mirror(half.slice(1)).reverse()],
          edge = (y) => {
            const n = half.findIndex((q) => q[1] >= y),
              [a, b] = [half[n - 1], half[n]];
            return a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]);
          };
        return (
          t.fill(all, "page", 0) +
          t.fill(all, "yellow", 0.2) +
          stripes
            .map(([from, to]) => {
              const right = [[edge(from), from, 1], ...half.filter(([, y]) => y > from && y < to), [edge(to), to, 1]];
              return t.fill([...right, [0, to + 0.8], ...mirror(right).reverse(), [0, from + 0.8]], "pen", 0);
            })
            .join("") +
          t.line(all, 0.95, "pen", true)
        );
      },
      /* her bangs, the first blond stripe, and solid black above them */
      bangs =
        t.fill(
          [
            [-6.6, -40],
            [0, -44.6],
            [6.6, -40],
          ],
          "pen",
          0,
        ) +
        t.fill(
          [
            [-7.5, -40, 1],
            [0, -40.8],
            [7.5, -40, 1],
            [7.7, -36.4, 1],
            [4.6, -36.9],
            [0, -37.2],
            [-4.6, -36.9],
            [-7.7, -36.4, 1],
          ],
          "yellow",
          0,
        ) +
        t.line(
          [
            [-6.7, -36.4],
            [-3.4, -36.8],
            [-2.6, -37.6, 1],
            [-1.8, -36.9],
            [1.8, -36.9],
            [2.6, -37.7, 1],
            [3.4, -36.8],
            [6.7, -36.4],
          ],
          0.8,
        ),
      /* leg: the free leg, as hip, knee and ankle, and how far its boot is turned. hair: its outline and stripes. It swings out when she's fast. */
      skater = (cx, hair, back, front, leg, turned, extra = "") =>
        sceneAt(
          cx,
          ice - 1,
          t.rod(
            [
              [-0.8, -15 - tall],
              [0.3, -9 - tall / 2],
              [0, -6],
            ],
            "skin-light",
            4.4,
          ) +
            boot(0, -4, 0) +
            t.rod(leg, "skin-light", 4.4) +
            boot(...leg[2].slice(0, 2), turned) +
            `<g transform="translate(0 ${-tall})">` +
            looseHair(...hair) +
            props.person(t, {
              shirt: "purple",
              legs: false,
              hair: "short",
              tone: "pen",
              skin: "skin-light",
              back,
              front,
            }) +
            bangs +
            t.shape(
              [
                [-5.6, -18.4, 1],
                [5.6, -18.4, 1],
                [11, -12.4, 1],
                [6, -10.4],
                [0, -11.4],
                [-6, -10.4],
                [-11, -12.4, 1],
              ],
              "purple",
              0.95,
              0.4,
            ) +
            [
              [-3, -23],
              [0.4, -25.6],
              [2.8, -21.4],
              [-1.4, -19.4],
              [-6, -13.6],
              [0, -14.4],
              [6, -13.4],
            ]
              .map(([x, y]) => t.dot(x, y, 0.75, "cream"))
              .join("") +
            extra +
            `</g>`,
          k,
        ),
      up = (cx) => sceneArrow(cx, 45, cx, 11, "accent", 3.6) + titleWords(cx + 10, 28, "L", 17, "accent");
    return titlePicture(
      "An ice skater spins slowly with her arms and one leg out, then three times as fast with them pulled in. The arrow for her angular momentum L is the same length both times",
      t.shape(sketch.ring(150, ice, 143, 20, 17), "white", 1.2, 0.4) +
        t.lines(
          [
            [
              [28, ice - 6],
              [44, ice - 9],
              [62, ice - 10],
            ],
            [
              [138, ice + 9],
              [152, ice + 10],
              [168, ice + 8],
            ],
            [
              [252, ice + 6],
              [264, ice + 3],
              [272, ice - 1],
            ],
          ],
          0.8,
          "white-back",
        ) +
        sceneLine(ring(222, 340, 180), "art-pen", 2.2) +
        skater(
          78,
          [
            [
              [0, -44.2],
              [6.8, -41.2],
              [9.2, -35],
              [10.2, -28.5],
              [11.8, -20.4, 1],
              [8.6, -22],
              [7, -19, 1],
              [3, -23],
            ],
            [
              [-44, -40],
              [-36.4, -33],
              [-29.6, -26.2],
            ],
          ],
          [
            [-5, -25],
            [-13, -25.6],
            [-21, -27],
          ],
          [
            [4.6, -25],
            [13, -25.6],
            [21, -27],
          ],
          [
            [1.8, -27],
            [11.6, -22.4],
            [21.4, -18.6],
          ],
          -58,
        ) +
        skater(
          222,
          [
            [
              [0, -44.2],
              [6.8, -41.4],
              [10.8, -36.2],
              [15, -31],
              [21, -25.6, 1],
              [14.6, -25.4],
              [12.8, -21.6, 1],
              [6, -26],
            ],
            [
              [-44, -40],
              [-36.4, -33.6],
              [-30.6, -27.9],
            ],
          ],
          [
            [-5, -25],
            [-6, -22],
            [-5, -20],
          ],
          [
            [4.6, -25],
            [7.8, -19.6],
            [0.8, -21.6],
          ],
          [
            [1.8, -27],
            [7.4, -19.4],
            [0.6, -13.4],
          ],
          52,
          t.rod(
            [
              [-4.6, -25],
              [-7.8, -19.6],
              [-0.8, -22.6],
            ],
            "skin-light",
            3.4,
          ),
        ) +
        sceneLine(ring(78, 140, 52), "art-pen", 2.2) +
        tip(78) +
        sceneLine(ring(222, 180, 52), "art-pen", 2.2) +
        tip(222) +
        up(78) +
        up(222) +
        titleWords(78, 162, "big I, small ω", 12, "muted", "middle") +
        titleWords(222, 162, "small I, big ω", 12, "muted", "middle") +
        titleWords(
          150,
          184,
          `<tspan fill="var(--ink)" font-size="16">L = Iω</tspan> stays the same`,
          13,
          "muted",
          "middle",
        ),
    );
  },

  /* Chapter 12: a parent twice as heavy as the child sits half as far from the middle, so the seesaw balances. It turns around its own
     middle, so its own weight makes no torque. */
  12: () => {
    const t = sketch(3137),
      d = 52,
      mid = 150,
      top = 108,
      ground = 145,
      rider = (o, k) =>
        `<g transform="scale(${k})">` +
        t.rod(
          [
            [15, 0],
            [15.2, -6],
            [15, -11],
          ],
          "metal",
          2.8,
        ) +
        sceneAt(
          -1,
          13.6,
          props.person(t, {
            legs: false,
            back: [
              [-3, -24],
              [5, -20],
              [14.6, -23],
            ],
            front: [
              [4.6, -24],
              [8.6, -18.6],
              [15.8, -22.4],
            ],
            ...o,
          }),
        ) +
        t.rod(
          [
            [-1.6, -2.6],
            [5, -3.6],
            [10.6, -2.6],
          ],
          o.pants,
          5,
        ) +
        t.rod(
          [
            [10.6, -2.6],
            [11.4, 4],
            [10.4, 10],
          ],
          o.pants,
          4.6,
        ) +
        t.shape(
          [
            [8, 9.6, 1],
            [12.4, 9.6],
            [15.4, 11.6],
            [15, 13.6, 1],
            [8, 13.6, 1],
          ],
          o.shoes,
          0.9,
          0.2,
        ) +
        `</g>`,
      size = (x0, x1, s) =>
        sceneLine(
          `M${x0} ${ground + 11}H${(x0 + x1) / 2 - 5 * s.length - 2}M${(x0 + x1) / 2 + 5 * s.length + 2} ${ground + 11}H${x1}M${x0} ${ground + 7}v8M${x1} ${ground + 7}v8`,
          "ink",
          1.3,
        ) + titleWords((x0 + x1) / 2, ground + 16, s, 15, "ink", "middle", "");
    return titlePicture(
      "A parent and a child balance on a seesaw. The parent has mass 2m and sits a distance d from the middle. The child has mass m and sits twice as far away, 2d, on the other side, so the torques cancel",
      props.sun(t, 276, 26, 11) +
        props.cloud(t, 46, 44, 1.5) +
        props.tree(t, 200, ground, 108) +
        t.line(
          [
            [4, ground + 0.4],
            [100, ground],
            [200, ground + 0.5],
            [296, ground],
          ],
          1.4,
          "ground",
        ) +
        props.tuft(t, 22, ground, "ground") +
        props.tuft(t, 232, ground, "ground") +
        props.tuft(t, 286, ground, "ground") +
        /* the stand */
        t.shape(
          [
            [mid - 5, top + 4, 1],
            [mid + 5, top + 4, 1],
            [mid + 17, ground, 1],
            [mid - 17, ground, 1],
          ],
          "red",
          1.3,
          0.6,
        ) +
        /* the plank */
        t.shape(
          sketch.corners(sketch.beam([mid - 2 * d - 14, top + 3.4], [mid + 2 * d + 14, top + 3.4], 8), 2.4),
          "wood",
          1.3,
          0.6,
        ) +
        t.shape(sketch.ring(mid, top + 4, 4.2, 9), "metal", 1.1, 0) +
        `<g transform="translate(${mid - d} ${top})">${rider({ shirt: "teal", pants: "purple", hair: "curly", skin: "skin-brown", shoes: "red" }, 1.72)}</g>` +
        `<g transform="translate(${mid + 2 * d} ${top}) scale(-1 1)">${rider({ shirt: "yellow", pants: "coral", hair: "puffs", skin: "skin-brown", shoes: "teal" }, 1.22)}</g>` +
        titleWords(mid - d - 2, top - 59, "2m", 15, "ink", "middle") +
        titleWords(mid + 2 * d + 1, top - 43, "m", 15, "ink", "middle") +
        size(mid - d, mid, "d") +
        size(mid, mid + 2 * d, "2d") +
        titleWords(150, 186, "Στ = 0 and ΣF = 0", 15, "ink", "middle"),
    );
  },

  /* Chapter 13: Earth and the Moon. Their sizes are to scale, but the real distance is 60 times Earth's radius. The two pulls are equally
     strong, and r goes from center to center. */
  13: () => {
    const t = sketch(3163),
      y = 80,
      earth = 78,
      moon = 244,
      R = 44,
      m = 12 /* 0.27 of Earth's */,
      low = 137,
      land = (p) => t.shape(p, "leaf", 0.8, 0.3),
      star = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--art-cream)"/>`;
    return titlePicture(
      "Earth and the Moon in space. Each pulls the other with the same force F, in opposite directions. The distance r goes from the center of Earth to the center of the Moon",
      t.shape(titleBox(6, 6, 294, 150, 7), "night", 1.35, 0.6) +
        [
          [22, 24, 1.3],
          [40, 140, 1],
          [136, 20, 1.1],
          [158, 46, 1.6],
          [186, 22, 1],
          [214, 40, 1.2],
          [282, 30, 1.5],
          [268, 58, 1],
          [280, 118, 1.3],
          [150, 118, 1.1],
          [200, 120, 1.4],
          [18, 104, 1.2],
        ]
          .map((s) => star(...s))
          .join("") +
        /* Earth */
        t.shape(sketch.ring(earth, y, R, 20), "blue", 1.3, 0.6) +
        land([
          [earth - 33, y - 22],
          [earth - 22, y - 34],
          [earth - 6, y - 36],
          [earth - 2, y - 27],
          [earth - 12, y - 20],
          [earth - 14, y - 9],
          [earth - 22, y - 5],
          [earth - 30, y - 11],
        ]) +
        land([
          [earth - 14, y + 4],
          [earth - 4, y + 5],
          [earth + 3, y + 13],
          [earth - 3, y + 23],
          [earth - 9, y + 35],
          [earth - 15, y + 26],
          [earth - 18, y + 14],
        ]) +
        land([
          [earth + 18, y - 28],
          [earth + 28, y - 24],
          [earth + 36, y - 12],
          [earth + 30, y - 7],
          [earth + 22, y - 12],
          [earth + 15, y - 18],
        ]) +
        land([
          [earth + 22, y + 14],
          [earth + 33, y + 10],
          [earth + 34, y + 20],
          [earth + 26, y + 29],
          [earth + 20, y + 23],
        ]) +
        /* the Moon */
        t.shape(sketch.ring(moon, y, m, 12), "white", 1.2, 0.5) +
        t.shape(sketch.ring(moon - 5, y - 5, 2.6, 7), "white-back", 0.7, 0) +
        t.shape(sketch.ring(moon + 5, y - 3, 1.8, 7), "white-back", 0.7, 0) +
        t.shape(sketch.ring(moon + 2, y + 7, 2.2, 7), "white-back", 0.7, 0) +
        /* r, from center to center */
        sceneLine(`M${earth} ${y}V${low + 5}M${moon} ${y}V${low + 5}`, "art-pen", 1.3, "3 3") +
        sceneLine(`M${earth} ${y + R + 2}V${low + 5}M${moon} ${y + m + 2}V${low + 5}`, "art-page", 1.3, "3 3") +
        sceneLine(
          `M${earth} ${low}H${(earth + moon) / 2 - 8}M${(earth + moon) / 2 + 8} ${low}H${moon}`,
          "art-page",
          1.5,
        ) +
        titleWords((earth + moon) / 2, low + 5, "r", 17, "art-page", "middle", "") +
        t.dot(earth, y, 2.6) +
        t.dot(moon, y, 2) +
        /* the two pulls */
        sceneArrow(earth + R + 3, y, earth + R + 41, y, "art-yellow", 3.6) +
        sceneArrow(moon - m - 3, y, moon - m - 41, y, "art-yellow", 3.6) +
        titleWords(earth + R + 20, y - 10, "F", 16, "art-yellow", "middle", "art-night") +
        titleWords(moon - m - 20, y - 10, "F", 16, "art-yellow", "middle", "art-night") +
        titleWords(earth + 11, y + 5, "M", 14, "art-pen", "middle", "") +
        titleWords(moon + m + 12, y + 5, "m", 14, "art-page", "middle", "") +
        titleWords(150, 170, "F = GMm/r²", 16, "ink", "middle") +
        titleWords(150, 186, "in real life, r is 60 Earth radii", 12, "muted", "middle"),
    );
  },

  /* Chapter 14: a rubber duck floats in a bathtub that's cut open. The two forces are equally long. V sub is the part of the duck
     that's under the water. */
  14: () => {
    const t = sketch(3167),
      wy = 92 /* the water */,
      [x, y] = [146, wy],
      f = 46 /* how long both forces are */,
      at = (p) => p.map(([a, b, c]) => [x + a, y + b, c]),
      wall = (s) => [150 + s * 126, 150 + s * 116, 150 + s * 98, 150 + s * 106],
      [lo, li, lbi, lbo] = wall(-1),
      [ro, ri, rbi, rbo] = wall(1),
      edge = (s) => 150 + s * (116 - (18 * (wy - 76)) / 64) /* the inside of the tub at the water */,
      water = `M${edge(-1) - 3} ${wy}H${edge(1) + 3}L${rbi + 2} 145H${lbi - 2}Z`,
      sub = (s) => `<tspan dy="4" font-size="11">${s}</tspan>`,
      back = (s) => `<tspan dy="-4">${s}</tspan>`;
    return titlePicture(
      "A rubber duck floats in a bathtub. The buoyant force pushes it up and its weight mg pulls it down, and the two arrows are equally long",
      t.line(
        [
          [6, 160.4],
          [100, 160],
          [200, 160.5],
          [294, 160],
        ],
        1.4,
        "ground",
      ) +
        /* the faucet */
        t.rod(
          [
            [287, 159],
            [287, 110],
            [287, 58],
            [282, 44],
            [268, 40],
            [256, 45],
            [254, 55],
          ],
          "metal",
          6,
        ) +
        t.rod(
          [
            [280, 74],
            [287, 74],
            [294, 74],
          ],
          "red",
          5,
        ) +
        t.shape(
          [
            [254, 62, 1],
            [256.6, 67],
            [254, 70],
            [251.4, 67],
          ],
          "blue",
          0.9,
          0.2,
        ) +
        /* the feet of the tub */
        [-1, 1]
          .map((s) =>
            t.shape(
              [
                [150 + s * 98, 146, 1],
                [150 + s * 82, 148, 1],
                [150 + s * 88, 156],
                [150 + s * 90, 160, 1],
                [150 + s * 101, 160, 1],
                [150 + s * 99, 154],
              ],
              "yellow",
              1.1,
              0.4,
            ),
          )
          .join("") +
        `<path d="${water}" fill="var(--art-sky)"/>` +
        /* the duck */
        t.shape(
          at([
            [-46, -20, 1],
            [-34, -9],
            [-20, -8],
            [-4, -10],
            [8, -18],
            [28, -16],
            [35, -4],
            [33, 9],
            [20, 18],
            [-4, 21],
            [-26, 17],
            [-39, 4],
          ]),
          "yellow",
          1.35,
          0.8,
        ) +
        t.shape(
          at([
            [32, -34, 1],
            [40, -36],
            [47, -33, 1],
            [42, -29],
            [47, -26, 1],
            [38, -24],
            [31, -26, 1],
          ]),
          "orange",
          1.1,
          0.3,
        ) +
        t.shape(sketch.ring(x + 19, y - 32, 16, 12), "yellow", 1.35, 0.6) +
        t.dot(x + 25, y - 36, 2.3) +
        t.shape(
          at([
            [-28, -2],
            [-14, -6],
            [2, -4],
            [8, 2],
            [-2, 9],
            [-16, 9],
            [-26, 5],
          ]),
          "yellow-back",
          1,
          0.3,
        ) +
        /* the water in front of it, and the foam */
        `<path d="${water}" fill="var(--art-sky)" opacity=".5"/>` +
        t.line(
          Array.from({ length: 15 }, (_, i) => [edge(-1) + ((edge(1) - edge(-1)) * i) / 14, wy + (i % 2 ? 0.9 : -0.9)]),
          1.2,
          "sky-back",
        ) +
        t.puff(58, wy - 3, 7) +
        t.puff(72, wy - 2, 5) +
        t.puff(232, wy - 3, 7.4) +
        t.puff(217, wy - 1.6, 4.6) +
        /* the tub */
        t.shape(
          [
            [lo - 5, 72, 1],
            [li + 1, 72, 1],
            [li + 1, 78, 1],
            [lbi - 6, 134],
            [lbi + 4, 141],
            [150, 141.6],
            [rbi - 4, 141],
            [rbi + 6, 134],
            [ri - 1, 78, 1],
            [ri - 1, 72, 1],
            [ro + 5, 72, 1],
            [ro + 5, 78, 1],
            [ro - 1, 79, 1],
            [rbo + 4, 139],
            [rbo - 8, 150],
            [150, 150.4],
            [lbo + 8, 150],
            [lbo - 4, 139],
            [lo + 1, 79, 1],
            [lo - 5, 78, 1],
          ],
          "white",
          1.3,
          0.5,
        ) +
        /* the two forces */
        sceneArrow(x - 12, y + 10, x - 12, y + 10 - f, "accent", 3.8, "", "card") +
        sceneArrow(x + 3, y - 2, x + 3, y - 2 + f, "art-pen", 3.4, "", "art-page") +
        titleWords(x - 22, y - 30, `F${sub("B")}`, 17, "accent", "end") +
        titleWords(x + 13, y + 41, "mg", 15, "art-pen", "start", "") +
        titleWords(150, 183, `F${sub("B")}${back(" = ρV")}${sub("sub")}${back("g")}`, 16, "ink", "middle"),
    );
  },

  /* Chapter 15: a hanging plant bobs on a spring. Its height and the graph share the x axis: it starts A above the middle,
     and the graph shows the next two and a bit periods. */
  15: () => {
    const t = sketch(3169),
      mid = 97,
      A = 30,
      px = 48 /* the plant */,
      x0 = 122,
      T = 72,
      X = (n) => x0 + n * T,
      spring = (y0, y1) => {
        const n = 9;
        return t.line(
          [
            [px, y0],
            ...Array.from({ length: n }, (_, i) => [px + (i % 2 ? 7 : -7), y0 + 3 + ((y1 - y0 - 6) * (i + 0.5)) / n]),
            [px, y1],
          ],
          1.5,
          "ground",
        );
      },
      pot = [
        [-15, -9, 1],
        [15, -9, 1],
        [10.4, 13, 1],
        [-10.4, 13, 1],
      ],
      curve = Array.from({ length: 85 }, (_, i) => {
        const n = (i * 2.2) / 84;
        return `${i ? "L" : "M"}${X(n).toFixed(1)} ${(mid - A * Math.cos(2 * Math.PI * n)).toFixed(1)}`;
      }).join(""),
      up = mid - A,
      size = 1.26 /* the plant is drawn around (0, 0) and then made this much bigger */,
      vine = (s, len) =>
        t.line(
          [
            [s * 9, -10],
            [s * 17, -6],
            [s * 18, len],
          ],
          1.3,
          "stem",
        ) +
        [0, 1, 2]
          .map((i) =>
            t.shape(sketch.ring(s * (18 + (i % 2 ? -3 : 3)), -2 + ((len + 2) * i) / 2, 3.6, 7, 2.8), "leaf", 0.8, 0.2),
          )
          .join(""),
      flower = (x, y, tone) => t.shape(sketch.ring(x, y, 4.6, 7), tone, 0.95, 0.2) + t.dot(x, y, 1.5, "center");
    return titlePicture(
      "A hanging plant bobs up and down on a spring. Beside it, the graph of its position x against time t is a cosine curve, with the amplitude A and the period T marked",
      /* the graph */

      sceneLine(`M${x0} ${up - 26}V${mid + A + 12}`, "ink", 1.6) +
        sceneLine(`M${x0} ${mid}H${X(2.2) + 8}`, "ink", 1.6) +
        sceneLine(
          `M${px + 34} ${up}H${x0}M${px + 24} ${mid}H${x0}M${px + 24} ${mid + A}H${X(0.5)}`,
          "muted",
          1,
          "2 3",
        ) +
        titleWords(x0 - 8, up - 16, "x", 15, "ink", "end") +
        titleWords(X(2.2) + 8, mid + 17, "t", 15, "ink", "end") +
        sceneLine(curve, "accent", 3) +
        sceneLine(
          `M${X(0)} ${up - 11}H${X(0.5) - 9}M${X(0.5) + 9} ${up - 11}H${X(1)}M${X(1)} ${up - 15}v8`,
          "ink",
          1.4,
        ) +
        titleWords(X(0.5), up - 6, "T", 16, "ink", "middle", "") +
        sceneArrow(x0 - 20, mid - A / 2, x0 - 20, up + 1, "ink", 1.8) +
        sceneArrow(x0 - 20, mid - A / 2, x0 - 20, mid - 1, "ink", 1.8) +
        titleWords(x0 - 14, mid - A / 2 + 5, "A", 15, "ink") +
        /* where the plant hangs at the bottom */
        t.missing(sketch.place(pot, px, mid + A, 0, size)) +
        /* the plant */
        t.rod(
          [
            [8, 9],
            [50, 9.4],
            [96, 9],
          ],
          "wood",
          7.4,
        ) +
        spring(12, up - 26 * size) +
        sceneAt(
          px,
          up,
          t.lines(
            [-1, 1].map((s) => [
              [0, -26],
              [s * 7, -18],
              [s * 13.4, -9],
            ]),
            1,
            "ground",
          ) +
            t.shape(
              [
                [-12, -9, 1],
                [-11, -15],
                [-4, -14],
                [0, -18],
                [5, -14],
                [11, -15],
                [12, -9, 1],
              ],
              "leaf",
              1,
              0.3,
            ) +
            flower(-7, -14, "pink") +
            flower(7, -15, "yellow") +
            t.shape(pot, "clay", 1.1, 0.6) +
            t.shape(titleBox(-17, -11, 17, -5, 1.6), "clay", 1, 0.3) +
            vine(-1, 10) +
            vine(1, 4),
          size,
        ) +
        titleWords(150, 168, "x = A cos ωt", 15, "ink", "middle") +
        titleWords(150, 185, "T = 2π√(m/k)", 13, "muted", "middle"),
    );
  },
};
