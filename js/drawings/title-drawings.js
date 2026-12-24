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
      walk = 9 /* half as wide as the sidewalk */,
      sign = (x, y, s, tone) =>
        t.shape(titleBox(x - 11, y - 12, x + 11, y + 12, 4), tone, 1.05, 0.6) + titleVector(x, y + 6, s, 14);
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
        sign(sx + 2 * u, sy - 1.5 * u, "R", "coral") +
        sign(sx + 2 * u, sy, "A", "yellow") +
        sign(ex, sy - 1.5 * u, "B", "yellow") +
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
      ).join(""),
      car = (p) => sketch.place(p, mid, Y(16) - 21);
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
        t.lines(
          [-9, 9].flatMap((x) => [
            car([
              [x, -11],
              [x, -5],
            ]),
            car([
              [x, 8],
              [x, 14],
            ]),
          ]),
          3.4,
        ) +
        t.shape(
          car([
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
          "teal",
          1.3,
          0.5,
        ) +
        t.shape(
          car([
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
          car([
            [-5.4, 10, 1],
            [5.4, 10, 1],
            [6.6, 14, 1],
            [-6.6, 14, 1],
          ]),
          "glass",
          0.9,
          0,
        ) +
        t.fill(car(sketch.ring(-5.4, -18, 1.8, 6)), "yellow", 0) +
        t.fill(car(sketch.ring(5.4, -18, 1.8, 6)), "yellow", 0) +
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
  const axes = (xl, yl) =>
    `<line x1="30" y1="96" x2="132" y2="96" stroke="var(--ink)"/><line x1="30" y1="96" x2="30" y2="10" stroke="var(--ink)"/><text x="134" y="108" text-anchor="end">${xl}</text><text x="34" y="8">${yl}</text>`;
  /* Chapter 6 */
  if (n === 6)
    return svg(
      "A car going around a curve: velocity points along the track, the acceleration points toward the center",
      `<circle cx="66" cy="66" r="42" fill="none" stroke="var(--muted)" stroke-width="7" opacity=".35"/><circle cx="66" cy="66" r="1.8" fill="var(--ink)"/>
      <line x1="66" y1="66" x2="95.7" y2="95.7" stroke="var(--muted)" stroke-dasharray="2 2"/><text x="84" y="80">r</text>
      <rect x="59" y="19" width="14" height="10" rx="3" fill="var(--accent)"/>${A(74, 24, 112, 24)}${A(66, 31, 66, 52, "var(--accent)", 2.2)}
      <text x="114" y="27" fill="var(--ink)">v</text><text x="61" y="48" fill="var(--accent)" text-anchor="end">a</text><text x="70" y="118" text-anchor="middle">a = v²/r toward the center</text>`,
    );
  /* Chapter 7 */
  if (n === 7) {
    const X = (x) => 30 + x * 24,
      Y = (F) => 96 - F * 4.2;
    let d = "",
      ar = `M${X(0.5)} 96`;
    for (let i = 0; i <= 40; i++) {
      const x = i / 10,
        F = 4 + 3 * x;
      d += (i ? "L" : "M") + X(x) + " " + Y(F).toFixed(1);
      if (x >= 0.5 && x <= 3.5) ar += `L${X(x)} ${Y(F).toFixed(1)}`;
    }
    ar += `L${X(3.5)} 96Z`;
    return svg(
      "Force versus position graph; the shaded area under the line is the work done",
      `<path d="${ar}" fill="var(--accent)" opacity=".25"/>${axes("x (m)", "F (N)")}<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
      <text x="${X(2)}" y="74" text-anchor="middle" fill="var(--ink)" font-size="10">W</text><text x="${X(2)}" y="84" text-anchor="middle">= area</text>`,
    );
  }
  /* Chapter 8 */
  if (n === 8) {
    const X = (x) => 81 + x * 24,
      Y = (U) => 96 - U * 7;
    let d = "";
    for (let i = 0; i <= 40; i++) {
      const x = -2.1 + i * 0.105;
      d += (i ? "L" : "M") + X(x).toFixed(1) + " " + Y(2.6 * x * x).toFixed(1);
    }
    const E = 8.4,
      xt = Math.sqrt(E / 2.6);
    return svg(
      "Potential energy curve shaped like a bowl with the total energy line; the object turns around where they meet",
      `<line x1="22" y1="96" x2="136" y2="96" stroke="var(--ink)"/><line x1="22" y1="96" x2="22" y2="10" stroke="var(--ink)"/><text x="26" y="8">U (J)</text><text x="136" y="106" text-anchor="end">x (m)</text>
      <path d="${d}" fill="none" stroke="var(--ink)" stroke-width="2"/><line x1="26" y1="${Y(E)}" x2="134" y2="${Y(E)}" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3"/>
      <circle cx="${X(-xt).toFixed(1)}" cy="${Y(E)}" r="3" fill="var(--accent)"/><circle cx="${X(xt).toFixed(1)}" cy="${Y(E)}" r="3" fill="var(--accent)"/>
      <line x1="${X(0.55)}" y1="${Y(E) + 2}" x2="${X(0.55)}" y2="${Y(2.6 * 0.3) - 2}" stroke="var(--muted)"/><text x="${X(0.55) + 3}" y="70">K</text>
      <text x="${X(0)}" y="${Y(E) - 5}" text-anchor="middle" fill="var(--accent)">E</text><text x="24" y="119">turns where U = E</text>`,
    );
  }
  /* Chapter 9 */
  if (n === 9) {
    const ball = (x, y, r, c) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="var(--ink)" stroke-width="1"/>`;
    return svg(
      "Two balls before and after a collision; the total momentum is the same",
      `<text x="8" y="16">before</text><line x1="8" y1="46" x2="132" y2="46" stroke="var(--grid-line)"/>
      ${ball(30, 36, 9, "var(--accent)")}${A(41, 36, 76, 36)}${ball(104, 36, 7, "var(--muted)")}
      <text x="8" y="66">after</text><line x1="8" y1="96" x2="132" y2="96" stroke="var(--grid-line)"/>
      ${ball(58, 86, 9, "var(--accent)")}${A(69, 86, 80, 86)}${ball(104, 86, 7, "var(--muted)")}${A(113, 86, 136, 86)}
      <text x="70" y="116" text-anchor="middle">total p stays the same</text>`,
    );
  }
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
