/* The notebook sketch look, shared by every redrawn picture: flat bright color that slides a little off the lines,
   and a dark pen that goes around twice and never lands in quite the same place.
   sketch(seed) gives the drawing tools. The same seed always gives the same wobble, so a picture never jitters.
   Points are [x, y]. A point written [x, y, 1] is a sharp corner. Colors are names from style.css without the "--art-". */
"use strict";

const sketch = (() => {
  const SLIDE = [1.5, 1.15] /* how far the color slides off the lines, right and down */,
    PEN = 1.03; /* how thick the pen is */
  /* how the digits are written: each line's points, 1 high, with (0, 0) in the middle */
  const DIGITS = {
    0: [
      [
        [0.02, -0.5],
        [-0.24, -0.3],
        [-0.27, 0.1],
        [-0.1, 0.48],
        [0.14, 0.44],
        [0.27, 0.06],
        [0.2, -0.36],
        [0.02, -0.5],
      ],
    ],
    1: [
      [
        [-0.14, -0.3],
        [0.05, -0.5, 1],
        [0.04, 0.5],
      ],
    ],
    2: [
      [
        [-0.24, -0.28],
        [-0.04, -0.5],
        [0.22, -0.34],
        [0.14, -0.02],
        [-0.26, 0.48, 1],
        [0.28, 0.46],
      ],
    ],
    3: [
      [
        [-0.24, -0.42],
        [0.04, -0.5],
        [0.22, -0.28],
        [-0.03, -0.04, 1],
        [0.27, 0.18],
        [0.06, 0.5],
        [-0.27, 0.38],
      ],
    ],
    4: [
      [
        [0.02, -0.5, 1],
        [-0.28, 0.16, 1],
        [0.3, 0.14],
      ],
      [
        [0.14, -0.14],
        [0.12, 0.5],
      ],
    ],
    5: [
      [
        [0.24, -0.5, 1],
        [-0.18, -0.48, 1],
        [-0.22, -0.06, 1],
        [0.1, -0.12],
        [0.27, 0.16],
        [0.08, 0.48],
        [-0.24, 0.4],
      ],
    ],
    6: [
      [
        [0.18, -0.5],
        [-0.14, -0.26],
        [-0.27, 0.14],
        [-0.12, 0.48],
        [0.2, 0.42],
        [0.24, 0.1],
        [-0.02, -0.04],
        [-0.25, 0.18],
      ],
    ],
    7: [
      [
        [-0.26, -0.46, 1],
        [0.27, -0.48, 1],
        [-0.06, 0.5],
      ],
    ],
    8: [
      [
        [0.02, -0.03],
        [-0.22, -0.24],
        [0, -0.5],
        [0.22, -0.24],
        [-0.02, -0.03],
        [-0.26, 0.24],
        [0, 0.5],
        [0.26, 0.24],
        [0.02, -0.03],
      ],
    ],
    9: [
      [
        [0.24, -0.24],
        [0, 0],
        [-0.24, -0.22],
        [-0.02, -0.5],
        [0.24, -0.26],
        [0.2, 0.16],
        [0, 0.5],
      ],
    ],
  };
  const color = (name) => `var(--art-${name})`;
  const short = (v) => (Math.round(v * 10) / 10).toString().replace(/^(-?)0\./, "$1.");
  const pair = (x, y) => {
    const a = short(x),
      b = short(y);
    return a + (b[0] === "-" ? b : " " + b);
  };
  const limits = (p) => {
    const X = p.map((a) => a[0]),
      Y = p.map((a) => a[1]);
    return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)];
  };
  /* extra points along a smooth curve through the given ones */
  function curve(q, closed, k = 2) {
    const n = q.length,
      at = (i) => (closed ? q[(i + n) % n] : q[Math.max(0, Math.min(n - 1, i))]),
      out = [];
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const b = at(i),
        c = at(i + 1),
        a = b[2] ? b : at(i - 1),
        e = c[2] ? c : at(i + 2);
      for (let s = 0; s < k; s++) {
        const t = s / k;
        out.push(
          [0, 1].map(
            (d) =>
              0.5 *
              (2 * b[d] +
                (c[d] - a[d]) * t +
                (2 * a[d] - 5 * b[d] + 4 * c[d] - e[d]) * t * t +
                (3 * b[d] - a[d] - 3 * c[d] + e[d]) * t * t * t),
          ),
        );
      }
    }
    if (!closed) out.push(q[n - 1]);
    return out;
  }
  /* the points as an SVG path. Each step is measured from the last point, which keeps the path short. */
  function path(p, closed) {
    const n = p.length,
      mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
      r = (v) => Math.round(v * 10) / 10;
    let at = (closed ? mid(p[n - 1], p[0]) : p[0]).map(r),
      d = "M" + pair(at[0], at[1]);
    const to = (c, e) => {
      const dx = r(e[0] - at[0]),
        dy = r(e[1] - at[1]),
        end = pair(dx, dy);
      d += "q" + pair(c[0] - at[0], c[1] - at[1]) + (end[0] === "-" ? end : " " + end);
      at = [r(at[0] + dx), r(at[1] + dy)];
    };
    if (closed) {
      p.forEach((a, i) => to(a, mid(a, p[(i + 1) % n])));
      return d + "Z";
    }
    if (n < 3) return d + "L" + pair(p[n - 1][0], p[n - 1][1]);
    for (let i = 1; i < n - 1; i++) to(p[i], i === n - 2 ? p[n - 1] : mid(p[i], p[i + 1]));
    return d;
  }
  /* thin shapes, like a sunflower petal, get less slide so they keep their color */
  function slideFor(p) {
    let area = 0;
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length];
      area += a[0] * b[1] - b[0] * a[1];
    });
    const [x0, y0, x1, y1] = limits(p);
    return Math.max(0.42, Math.min(1, Math.abs(area / 2) / Math.hypot(x1 - x0, y1 - y0, 1) / 3.4));
  }

  function tools(seed) {
    let s = seed;
    const random = () => {
      s = (s * 16807 + 11) % 2147483647;
      return s / 2147483647;
    };
    const shake = (p, j) => p.map(([x, y, k]) => [x + (random() - 0.5) * 2 * j, y + (random() - 0.5) * 2 * j, k]);
    const T = {
      random,
      /* a pen line. w: 1 is the normal pen. */
      line(pts, w = 1, tone = "pen", closed = false) {
        const [x0, y0, x1, y1] = limits(pts),
          j = Math.max(0.25, Math.min(1, Math.max(x1 - x0, y1 - y0) / 14)),
          once = (a) => path(curve(shake(pts, a * j), closed), closed);
        return `<path d="${once(0.3)}${once(0.55)}" fill="none" stroke="${color(tone)}" stroke-width="${(w * PEN).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      },
      lines: (list, w, tone) => list.map((l) => T.line(l, w, tone)).join(""),
      /* just the color, with no line around it. slide: 1 is the normal amount. */
      fill(pts, tone, slide = 1) {
        const p = shake(pts, slide ? 0.35 : 0).map(([x, y, k]) => [x + SLIDE[0] * slide, y + SLIDE[1] * slide, k]);
        return `<path d="${path(curve(p, true), true)}" fill="${color(tone)}"/>`;
      },
      /* a whole shape: white page, then color, then pen */
      shape(pts, tone, w = 1, slide = slideFor(pts)) {
        return T.fill(pts, "page", 0) + (tone ? T.fill(pts, tone, slide) : "") + T.line(pts, w, "pen", true);
      },
      /* a pole, a rope or a pipe: a thick pen line with color inside */
      rod: (pts, tone, w = 3.2) => T.line(pts, w) + T.line(pts, w * 0.46, tone),
      /* a puff of smoke or steam */
      puff: (x, y, r) =>
        T.shape(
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
        ),
      /* a chapter number, written by hand. (x, y) is its middle, h its height. */
      number(text, x, y, h, w = 1.3, tone = "pen") {
        const wide = [...text].map((d) => (d === "1" ? 0.6 : 0.8));
        let u = x - (h * wide.reduce((a, b) => a + b, 0)) / 2;
        return [...text]
          .map((d, i) => {
            const mid = u + (h * wide[i]) / 2;
            u += h * wide[i];
            return DIGITS[d].map((l) => T.line(tools.place(l, mid, y, 0, h), w, tone)).join("");
          })
          .join("");
      },
      /* the dashed outline of a toy part that isn't earned yet */
      missing: (pts, closed = true) =>
        `<path d="${path(curve(pts, closed), closed)}" fill="none" stroke="${color("missing")}" stroke-width="1.5" stroke-dasharray="3 3" stroke-linejoin="round"/>`,
      dot: (x, y, r, tone = "pen") =>
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color(tone)}"/>`,
    };
    return T;
  }
  /* turn, size and move points: angle in degrees, then the size, then where (0, 0) goes */
  tools.place = (pts, x, y, angle = 0, sx = 1, sy = sx) => {
    const a = (angle * Math.PI) / 180,
      c = Math.cos(a),
      s = Math.sin(a);
    return pts.map(([u, v, k]) => [x + u * sx * c - v * sy * s, y + u * sx * s + v * sy * c, k]);
  };
  /* a straight beam from p to q, w wide */
  tools.beam = (p, q, w) => {
    const d = Math.hypot(q[0] - p[0], q[1] - p[1]),
      x = ((q[1] - p[1]) / d) * (w / 2),
      y = ((p[0] - q[0]) / d) * (w / 2);
    return [
      [p[0] + x, p[1] + y, 1],
      [q[0] + x, q[1] + y, 1],
      [q[0] - x, q[1] - y, 1],
      [p[0] - x, p[1] - y, 1],
    ];
  };
  /* a box or board from its corners, straight sided with slightly rounded corners. r: how round. */
  tools.corners = (pts, r = 2) =>
    pts.flatMap((p, i) => {
      const toward = (q) => {
        const f = Math.min(0.4, r / Math.hypot(q[0] - p[0], q[1] - p[1]));
        return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, 1];
      };
      return [toward(pts[(i + pts.length - 1) % pts.length]), [p[0], p[1], 1], toward(pts[(i + 1) % pts.length])];
    });
  tools.ring = (x, y, r, n = 9, ry = r) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i * 2 * Math.PI) / n;
      return [x + r * Math.cos(a), y + ry * Math.sin(a)];
    });
  return tools;
})();
