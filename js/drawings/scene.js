/* What the redrawn minigame scenes share. A scene is an SVG that is drawn once with sketch.js; after that only its parts move.
   openScene = starts a scene and gives back what's needed to move its parts; sceneText, sceneLine, sceneArrow = words, thin lines and arrows on it;
   sceneAt = puts a drawing somewhere;
   props = things that show up in more than one scene: clouds, grass, trees, flags, the speed trap, smoke. */
"use strict";

/* 11 px words, the same size as on the other minigames. halo: a soft edge in the background color, for words that cross a line.
   Words on top of a drawing use tone "art-pen" and halo "" */
const sceneText = (x, y, s, tone = "ink", anchor = "start", bold = 0, halo = "card") =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="var(--${tone})" text-anchor="${anchor}" font-family="var(--font-mono)" font-size="${bold || 11}"${bold ? ' font-weight="700"' : ""}${halo ? ` paint-order="stroke" stroke="var(--${halo})" stroke-width="4" stroke-linejoin="round"` : ""}>${s}</text>`;
/* an exact line, for scales and graphs. d is an SVG path. */
const sceneLine = (d, tone, w = 1, dash = "") =>
  `<path d="${d}" fill="none" stroke="var(--${tone})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
/* an exact arrow, for a vector or a force. (x1, y1) is its tip. halo: a soft edge in that color, for an arrow on top of a drawing */
const sceneArrow = (x0, y0, x1, y1, tone, w = 2, dash = "", halo = "") => {
  const a = Math.atan2(y1 - y0, x1 - x0),
    n = 5 + w * 1.6,
    p = (d) => `${(x1 - n * Math.cos(a + d)).toFixed(1)} ${(y1 - n * Math.sin(a + d)).toFixed(1)}`,
    line = `M${x0.toFixed(1)} ${y0.toFixed(1)}L${(x1 - n * 0.7 * Math.cos(a)).toFixed(1)} ${(y1 - n * 0.7 * Math.sin(a)).toFixed(1)}`,
    head = `M${x1.toFixed(1)} ${y1.toFixed(1)}L${p(0.42)}L${p(-0.42)}Z`;
  return (
    (halo ? sceneLine(line, halo, w + 3) + sceneLine(head, halo, 3) : "") +
    sceneLine(line, tone, w, dash) +
    `<path d="${head}" fill="var(--${tone})"/>`
  );
};
/* puts a drawing at (x, y), k times its size */
const sceneAt = (x, y, art, k = 1) =>
  `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})${k === 1 ? "" : ` scale(${k.toFixed(3)})`}">${art}</g>`;
/* a part that moves, or comes and goes. id: its name for move, show and fill below. */
const scenePart = (id, art = "", hidden = false) =>
  `<g data-p="${id}"${hidden ? ' style="display:none"' : ""}>${art}</g>`;

/* build(W, H) gives the whole picture for a scene W wide and H high, in the same pixels as the page. It runs once: renderGame puts
   in a new empty SVG for every new question, pick or result. Gives back null when the page is already gone. */
function openScene(build) {
  const sv = document.getElementById("cv");
  if (!sv) return null;
  if (!sv.firstChild) {
    const box = sv.getBoundingClientRect(),
      W = Math.round(box.width) || 320,
      H = Math.round(box.height) || 340;
    sv.setAttribute("viewBox", `0 0 ${W} ${H}`);
    sv.innerHTML = build(W, H);
  }
  const [, , W, H] = sv.getAttribute("viewBox").split(" ").map(Number),
    part = (id) => sv.querySelector(`[data-p="${id}"]`);
  return {
    W,
    H,
    /* turn is in degrees, clockwise */
    move: (id, x, y, turn = 0, sx = 1, sy = sx) =>
      part(id).setAttribute(
        "transform",
        `translate(${x.toFixed(2)} ${y.toFixed(2)})${turn ? ` rotate(${turn.toFixed(2)})` : ""}${sx !== 1 || sy !== 1 ? ` scale(${sx.toFixed(3)} ${sy.toFixed(3)})` : ""}`,
      ),
    show: (id, on) => (part(id).style.display = on ? "" : "none"),
    fade: (id, a) => (part(id).style.opacity = a),
    fill: (id, art) => (part(id).innerHTML = art),
    /* puts parts that share a parent in this order, back to front */
    stack: (ids) => {
      const parent = part(ids[0]).parentNode,
        now = ids.join(" ");
      if (parent.dataset.order === now) return;
      parent.dataset.order = now;
      parent.append(...ids.map(part));
    },
  };
}

/* t is a sketch(seed). (x, y) is where the thing stands, or the middle of a cloud, a sun or a puff. */
const props = {
  /* the ground: a strip of color from y0 down to y1, right across the picture */
  band: (W, y0, y1, tone) => `<path d="M-2 ${y0}H${W + 2}V${y1}H-2Z" fill="var(--art-${tone})"/>`,
  cloud: (t, x, y, s = 1) =>
    t.shape(
      sketch.place(
        [
          [-10, 4, 1],
          [-12, 0],
          [-8, -3.6],
          [-4, -3],
          [-1, -7],
          [5, -6],
          [7, -2],
          [11.6, -1],
          [11, 4, 1],
          [0, 4.4],
        ],
        x,
        y,
        0,
        s,
      ),
      "sky",
      0.95,
      0.6,
    ),
  sun: (t, x, y, r) =>
    t.lines(
      Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4 + 0.2;
        return [
          [x + (r + 3.4) * Math.cos(a), y + (r + 3.4) * Math.sin(a)],
          [x + (r + 7.4) * Math.cos(a), y + (r + 7.4) * Math.sin(a)],
        ];
      }),
      1.2,
      "yellow",
    ) + t.shape(sketch.ring(x, y, r, 10), "yellow", 1, 0.6),
  tuft: (t, x, y, tone = "pen") =>
    t.lines(
      [
        [
          [x, y],
          [x - 2.4, y - 4.4],
        ],
        [
          [x + 1, y],
          [x + 1.2, y - 6],
        ],
        [
          [x + 2, y],
          [x + 4.6, y - 4],
        ],
      ],
      0.85,
      tone,
    ),
  /* h: how tall */
  tree: (t, x, y, h) => {
    const r = h * 0.3;
    return (
      t.shape(
        [
          [x - h * 0.055, y - h * 0.5, 1],
          [x + h * 0.055, y - h * 0.5, 1],
          [x + h * 0.075, y + 1, 1],
          [x - h * 0.075, y + 1, 1],
        ],
        "clay",
        1,
        0.5,
      ) +
      t.shape(
        sketch.place(
          [
            [-0.9, 0.55],
            [-1.1, 0.05],
            [-0.72, -0.4, 1],
            [-0.62, -0.92],
            [0, -1.2],
            [0.6, -0.96],
            [0.72, -0.42, 1],
            [1.12, 0],
            [0.9, 0.55],
            [0.3, 0.74],
            [-0.3, 0.72],
          ],
          x,
          y - h * 0.62,
          0,
          r,
        ),
        "leaf",
        1.1,
      ) +
      t.lines(
        [
          [
            [-0.5, 0.1],
            [-0.28, 0.26],
            [-0.04, 0.12],
          ],
          [
            [0.12, -0.5],
            [0.36, -0.36],
            [0.56, -0.5],
          ],
          [
            [0.3, 0.34],
            [0.5, 0.44],
            [0.68, 0.3],
          ],
        ].map((l) => sketch.place(l, x, y - h * 0.62, 0, r)),
        0.7,
      )
    );
  },
  bush: (t, x, y, s = 1) =>
    t.shape(
      sketch.place(
        [
          [-15, 1, 1],
          [-16, -5],
          [-10, -9, 1],
          [-6, -14],
          [1, -13.6],
          [4.4, -10, 1],
          [11, -11],
          [15.6, -5],
          [15, 1, 1],
        ],
        x,
        y,
        0,
        s,
      ),
      "leaf",
      1,
      0.6,
    ),
  /* a small white board with a word or a number on it. (x, y) is its middle. */
  board: (t, x, y, s) => {
    const w = s.length * 3.3 + 6;
    return (
      t.shape(
        sketch.corners(
          [
            [x - w, y - 8],
            [x + w, y - 8],
            [x + w, y + 8],
            [x - w, y + 8],
          ],
          2,
        ),
        "white",
        0.95,
        0.5,
      ) + sceneText(x, y + 3.8, s, "art-pen", "middle", 0, "")
    );
  },
  /* a hot air balloon. (x, y) is the bottom of its basket. */
  balloon: (t, x, y, s = 1, tone = "coral") => {
    const at = (p) => sketch.place(p, x, y, 0, s),
      skin = at([
        [0, -60],
        [-13, -56],
        [-20, -44],
        [-17, -29],
        [-6, -15, 1],
        [6, -15, 1],
        [17, -29],
        [20, -44],
        [13, -56],
      ]);
    return (
      t.lines(
        [
          at([
            [-5.6, -15],
            [-4, -7],
          ]),
          at([
            [5.6, -15],
            [4, -7],
          ]),
        ],
        0.7,
        "ground",
      ) +
      t.shape(skin, tone, 1.05, 0.8) +
      t.fill(
        at([
          [0, -59.4],
          [-7, -45],
          [-6.4, -30],
          [-2.4, -15.4, 1],
          [2.4, -15.4, 1],
          [6.4, -30],
          [7, -45],
        ]),
        "yellow",
        0,
      ) +
      t.lines(
        [
          at([
            [-0.6, -60],
            [-7, -45],
            [-6.4, -30],
            [-2.4, -15],
          ]),
          at([
            [0.6, -60],
            [7, -45],
            [6.4, -30],
            [2.4, -15],
          ]),
        ],
        0.7,
      ) +
      t.line(skin, 1.05, "pen", true) +
      t.shape(
        at([
          [-5, -7.4, 1],
          [5, -7.4, 1],
          [4, 0, 1],
          [-4, 0, 1],
        ]),
        "wood",
        0.95,
        0.4,
      )
    );
  },
  /* a pole with a small pennant. side: 1 waves to the right, -1 to the left */
  flag: (t, x, y, h, tone, side = 1) =>
    t.line(
      [
        [x, y],
        [x + 0.3, y - h / 2],
        [x, y - h],
      ],
      1.5,
      "ground",
    ) +
    t.shape(
      [
        [x, y - h, 1],
        [x + side * 8, y - h + 2.2],
        [x + side * 16, y - h + 5.2, 1],
        [x + side * 8, y - h + 7.6],
        [x, y - h + 10.6, 1],
      ],
      tone,
      0.95,
      0.5,
    ),
  /* a speed trap: a post with a screen on top. The screen's words are the part "trap". (x, y) is the foot of the post. */
  trap: (t, x, y, h, w = 84) =>
    t.rod(
      [
        [x, y],
        [x + 0.2, y - h / 2],
        [x, y - h],
      ],
      "teal",
      4,
    ) +
    t.shape(
      sketch.corners(
        [
          [x - w / 2, y - h - 20],
          [x + w / 2, y - h - 20],
          [x + w / 2, y - h],
          [x - w / 2, y - h],
        ],
        3,
      ),
      "teal",
      1.15,
      0.7,
    ) +
    t.shape(
      sketch.corners(
        [
          [x - w / 2 + 3, y - h - 17],
          [x + w / 2 - 3, y - h - 17],
          [x + w / 2 - 3, y - h - 3],
          [x - w / 2 + 3, y - h - 3],
        ],
        2,
      ),
      "white",
      0.7,
      0,
    ) +
    scenePart("trap", props.trapWords(x, y, h, "speed trap")),
  trapWords: (x, y, h, s, bold = 0) => sceneText(x, y - h - 6.4, s, "art-pen", "middle", bold, ""),
  /* short lines flying out from (x, y): something just hit here */
  burst: (t, x, y, r, from = 200, to = 340, n = 5, tone = "ground") =>
    t.lines(
      Array.from({ length: n }, (_, i) => {
        const a = ((from + ((to - from) * i) / (n - 1)) * Math.PI) / 180;
        return [
          [x + r * Math.cos(a), y + r * Math.sin(a)],
          [x + r * 1.7 * Math.cos(a), y + r * 1.7 * Math.sin(a)],
        ];
      }),
      1.2,
      tone,
    ),
};
