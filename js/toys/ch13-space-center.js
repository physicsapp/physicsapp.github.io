/* Chapter 13: Space center
   What you see, and where it is in this file:
   TOYS.space: its name, the names of its parts, and its messages
   spaceToy: the toy itself, drawn part by part as plants bloom
   spaceQuestions: the minigame's questions and answers
   SPACE_LOOK, spaceSceneArt, spaceScene: its pictures
   spaceAnimation: the minigame's animation
   TOYS.space.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.space = {
  eyebrow: "The space center",
  thing: "space center",
  parts: ["launch pad", "rocket stage", "solar panels", "dish antenna", "Moon", "tide marker", "GPS satellite"],
  svg: spaceToy,
  route: "space",
  ready: "Your space center is ready",
  readyText: "Use gravity to plan each mission, then fly it.",
  go: "Go to the space center",
  count: (n, t) => `${n} of ${t} space center parts`,
  wait: "Each plant that blooms adds a part. When all seven bloom, you can fly the missions.",
};

/* ---------- the toy ----------
   Each part has its own sketch(seed), so it looks the same whichever other parts are there. have = false gives the dashed
   outline of a part that isn't earned yet. Once all seven are there, the rocket steams and the dish calls the satellite. */
const spaceArt = {
  ground: () =>
    sketch(613).line(
      [
        [2, 140.4],
        [40, 139.8],
        [84, 140.7],
        [118, 140.2],
      ],
      1.15,
      "ground",
    ),
  moon: (have) => {
    const t = sketch(617),
      moon = sketch.ring(24, 25, 17, 14);
    if (!have) return t.missing(moon);
    return (
      t.shape(moon, "cream", 1.2) +
      t.shape(sketch.ring(17.6, 19, 4.4, 9), "yellow", 0.9, 0.3) +
      t.shape(sketch.ring(30.6, 28, 5.2, 9), "yellow", 0.9, 0.3) +
      t.shape(sketch.ring(19, 34, 2.8, 8), "yellow", 0.85, 0.3) +
      t.shape(sketch.ring(28.6, 14.8, 2.2, 7), "yellow", 0.8, 0.3)
    );
  },
  pad: (have) => {
    const t = sketch(619),
      slab = sketch.corners(
        [
          [6, 130],
          [72, 130],
          [75, 140],
          [3, 140],
        ],
        2,
      ),
      tower = [
        [10, 130, 1],
        [10, 62, 1],
        [22, 62, 1],
        [22, 130, 1],
      ];
    if (!have) return t.missing(slab) + t.missing(tower);
    return (
      t.lines(
        [0, 1, 2, 3].flatMap((i) => [
          [
            [11, 129 - i * 17],
            [21.4, 113 - i * 17],
          ],
          [
            [21.4, 129 - i * 17],
            [11, 113 - i * 17],
          ],
        ]),
        0.9,
        "ground",
      ) +
      t.rod(
        [
          [10.6, 130],
          [10.4, 96],
          [10.6, 62],
        ],
        "red",
        4.2,
      ) +
      t.rod(
        [
          [21.8, 130],
          [22, 96],
          [21.8, 62],
        ],
        "red",
        4.2,
      ) +
      [62, 79, 96, 113]
        .map((y) =>
          t.rod(
            [
              [9.4, y],
              [16, y + 0.2],
              [23, y],
            ],
            "red",
            3.6,
          ),
        )
        .join("") +
      /* the two arms that hold the rocket */
      t.rod(
        [
          [22, 79],
          [29, 79.2],
          [36, 79],
        ],
        "yellow",
        4,
      ) +
      t.rod(
        [
          [22, 105],
          [29, 105.2],
          [36, 105],
        ],
        "yellow",
        4,
      ) +
      t.shape(slab, "metal", 1.2) +
      t.lines(
        [
          [
            [12, 134.8],
            [30, 134.6],
          ],
          [
            [44, 135.4],
            [66, 135],
          ],
        ],
        0.7,
      )
    );
  },
  rocket: (have) => {
    const t = sketch(631),
      body = [
        [36, 122, 1],
        [35, 100],
        [35.4, 74],
        [39, 58],
        [47, 45, 1],
        [55, 58],
        [58.6, 74],
        [59, 100],
        [58, 122, 1],
      ],
      nose = [
        [37.6, 62, 1],
        [41, 53],
        [47, 45, 1],
        [53, 53],
        [56.4, 62, 1],
        [47, 63.6],
      ],
      fin = (d) => [
        [47 + d * 11, 102, 1],
        [47 + d * 18, 111],
        [47 + d * 20.4, 127, 1],
        [47 + d * 11, 121.6, 1],
      ];
    if (!have) return t.missing(body) + t.missing(fin(-1)) + t.missing(fin(1));
    return (
      t.shape(
        [
          [41, 121, 1],
          [53, 121, 1],
          [55.4, 128.6, 1],
          [38.6, 128.6, 1],
        ],
        "tire",
        1.1,
        0.4,
      ) +
      t.shape(fin(-1), "teal", 1.15, 0.5) +
      t.shape(fin(1), "teal", 1.15, 0.5) +
      t.shape(body, "white", 1.25) +
      t.fill(nose, "teal", 0) +
      t.fill(
        [
          [35.2, 111.4, 1],
          [58.8, 111.4, 1],
          [58.2, 121.4, 1],
          [36, 121.4, 1],
        ],
        "teal",
        0,
      ) +
      t.lines(
        [
          [
            [37, 62.2],
            [47, 63.8],
            [57, 62.2],
          ],
          [
            [35.4, 111.4],
            [47, 112.2],
            [58.8, 111.4],
          ],
        ],
        0.9,
      ) +
      t.line(body, 1.25, "pen", true) +
      t.shape(sketch.ring(47, 75.4, 5.6, 10), "blue", 1.1, 0.3) +
      t.line(
        [
          [44.6, 76.4],
          [46.8, 73],
        ],
        0.9,
        "page",
      ) +
      /* number 13, for Chapter 13 */
      t.number("13", 47, 96.4, 13, 1.7)
    );
  },
  dish: (have) => {
    const t = sketch(641),
      at = (p) => sketch.place(p, 90, 84, 38),
      bowl = at([
        [-20, -2, 1],
        [-14, 9],
        [0, 13.4],
        [14, 9],
        [20, -2, 1],
        [0, 0.6],
      ]),
      legs = [
        [78, 140, 1],
        [87, 97, 1],
        [93, 97, 1],
        [100, 140, 1],
      ];
    if (!have)
      return (
        t.missing(bowl) +
        t.missing(
          [
            [79, 139],
            [89, 97, 1],
            [99, 139],
          ],
          false,
        ) +
        t.missing(
          at([
            [0, 0],
            [0, -14],
          ]),
          false,
        )
      );
    return (
      t.lines(
        [
          [
            [82, 124],
            [97, 124],
          ],
          [
            [82, 125],
            [94.6, 109],
          ],
          [
            [96.6, 125],
            [84.4, 109],
          ],
        ],
        0.9,
        "ground",
      ) +
      t.rod([legs[0], [83, 118], [89, 98]], "purple", 4.6) +
      t.rod([legs[3], [96, 118], [90, 98]], "purple", 4.6) +
      t.shape(bowl, "coral", 1.25) +
      t.shape(at(sketch.ring(0, -2, 20, 16, 4.6)), "blush", 1.15, 0.3) +
      t.lines(
        [
          at([
            [-12, -2],
            [0, -15],
          ]),
          at([
            [12, -2],
            [0, -15],
          ]),
        ],
        1,
        "ground",
      ) +
      t.shape(at(sketch.ring(0, -16, 3, 8)), "yellow", 1, 0.3)
    );
  },
  panels: (have) => {
    const t = sketch(643),
      face = [
        [104, 131, 1],
        [111, 108, 1],
        [134, 108, 1],
        [127, 131, 1],
      ],
      on = (u, v) => [104 + 23 * u + 7 * v, 131 - 23 * v];
    if (!have)
      return (
        t.missing(face) +
        t.missing(
          [
            [119, 131],
            [119, 140],
          ],
          false,
        )
      );
    return (
      t.rod(
        [
          [111, 140],
          [112, 134],
          [113, 126],
        ],
        "metal",
        4,
      ) +
      t.rod(
        [
          [124, 140],
          [124.6, 134],
          [125, 126],
        ],
        "metal",
        4,
      ) +
      t.shape(face, "sky", 1.25, 0.8) +
      t.lines(
        [
          [on(1 / 3, 0), on(1 / 3, 1)],
          [on(2 / 3, 0), on(2 / 3, 1)],
          [on(0, 0.5), on(1, 0.5)],
        ],
        0.85,
      ) +
      t.lines(
        [
          [on(0.08, 0.62), on(0.2, 0.86)],
          [on(0.74, 0.12), on(0.86, 0.36)],
        ],
        1.1,
        "page",
      )
    );
  },
  tide: (have) => {
    const t = sketch(647),
      pole = sketch.corners(
        [
          [141, 92],
          [148, 92],
          [148, 139],
          [141, 139],
        ],
        1.2,
      ),
      water = [
        [129, 134, 1],
        [133, 131.8],
        [137, 134],
        [141, 136],
        [145, 133.6],
        [149, 131.8],
        [153, 134],
        [157, 135.4, 1],
        [157, 145, 1],
        [143, 145.8],
        [128, 145, 1],
      ];
    if (!have) return t.missing(pole) + t.missing(water);
    return (
      t.shape(pole, "page", 1.15) +
      [0, 2, 4]
        .map((i) =>
          t.fill(
            [
              [141.4, 93 + i * 8, 1],
              [147.6, 93 + i * 8, 1],
              [147.6, 101 + i * 8, 1],
              [141.4, 101 + i * 8, 1],
            ],
            "orange",
            0,
          ),
        )
        .join("") +
      t.line(pole, 1.15, "pen", true) +
      t.lines(
        [0, 1, 2, 3, 4].map((i) => [
          [144.6, 97 + i * 8],
          [148, 97 + i * 8],
        ]),
        0.8,
      ) +
      t.shape(water, "blue", 1.2) +
      t.line(
        [
          [133, 140],
          [137, 138.6],
          [141, 140.4],
        ],
        0.9,
        "page",
      ) +
      t.line(
        [
          [146, 141],
          [149.6, 139.6],
          [153, 141],
        ],
        0.9,
        "page",
      )
    );
  },
  satellite: (have) => {
    const t = sketch(653),
      at = (p) => sketch.place(p, 125, 31, 18),
      wing = (d) =>
        at([
          [d * 9, -5.6, 1],
          [d * 25, -5.6, 1],
          [d * 25, 5.6, 1],
          [d * 9, 5.6, 1],
        ]),
      box = at(
        sketch.corners(
          [
            [-7, -8],
            [7, -8],
            [7, 8],
            [-7, 8],
          ],
          2,
        ),
      );
    if (!have) return t.missing(wing(-1)) + t.missing(wing(1)) + t.missing(box);
    return (
      t.rod(
        at([
          [-10, 0],
          [0, 0],
          [10, 0],
        ]),
        "metal",
        3.4,
      ) +
      [-1, 1]
        .map(
          (d) =>
            t.shape(wing(d), "blue", 1.1, 0.6) +
            t.lines(
              [
                at([
                  [d * 14.4, -5.4],
                  [d * 14.4, 5.4],
                ]),
                at([
                  [d * 19.8, -5.4],
                  [d * 19.8, 5.4],
                ]),
              ],
              0.8,
            ),
        )
        .join("") +
      t.rod(
        at([
          [0, 8],
          [0, 11],
          [0, 13],
        ]),
        "metal",
        3,
      ) +
      t.shape(
        at([
          [-5, 16.4, 1],
          [-3.6, 13],
          [0, 11.6],
          [3.6, 13],
          [5, 16.4, 1],
        ]),
        "coral",
        1,
        0.3,
      ) +
      t.shape(box, "yellow", 1.2, 0.7) +
      t.line(
        at([
          [-3.4, -3],
          [3.4, -3],
        ]),
        0.9,
      ) +
      t.line(
        at([
          [-3.4, 1],
          [3.4, 1],
        ]),
        0.9,
      )
    );
  },
  flying: () => {
    const t = sketch(659),
      star = (x, y, r) =>
        t.shape(
          Array.from({ length: 8 }, (_, i) => [
            x + (i % 2 ? r * 0.36 : r) * Math.sin((i * Math.PI) / 4),
            y - (i % 2 ? r * 0.36 : r) * Math.cos((i * Math.PI) / 4),
            1,
          ]),
          "yellow",
          0.8,
          0.2,
        ),
      wave = (r) =>
        Array.from({ length: 5 }, (_, i) => {
          const a = ((-78 + i * 13) * Math.PI) / 180;
          return [100 + r * Math.cos(a), 71 + r * Math.sin(a)];
        });
    return (
      star(63, 14, 5) +
      star(86, 30, 3.8) +
      star(8, 54, 3.8) +
      t.lines([wave(9), wave(14.4), wave(19.8)], 1.1, "ground") +
      t.puff(30, 126.6, 3.6) +
      t.puff(64.6, 126.8, 3.8) +
      t.puff(71, 122.4, 2.6)
    );
  },
};
function spaceToy(have, label) {
  const [pad, rocket, panels, dish, moon, tide, satellite] = have;
  return toyPicture(
    [
      spaceArt.ground(),
      spaceArt.moon(moon),
      spaceArt.pad(pad),
      spaceArt.rocket(rocket),
      spaceArt.dish(dish),
      spaceArt.panels(panels),
      spaceArt.tide(tide),
      spaceArt.satellite(satellite),
      have.every(Boolean) && spaceArt.flying(),
    ],
    label,
    "0 2 160 148",
    true,
  );
}
/* ---------- Chapter 13: the space center ----------
   Real bodies, real numbers (NASA fact sheets and mission pages), G = 6.67 × 10⁻¹¹ as in the book.
   Mission 0 (13.1, 13.2, prediction): jump on another world. g = GM/R², height v0²/(2g).
   Mission 1 (13.3, prediction): escape speed √(2GM/R) on a small asteroid or Phobos. The picture squeezes distance as
     1 − R/r, so the top line is infinitely far away and a pebble at exactly escape speed creeps up to it.
   Mission 2 (13.4, command): circular orbit speed √(GM/r) with r = R + h. Integrated in 2D, so a wrong speed
     crashes, stretches into an ellipse (13.5) or escapes.
   Mission 3 (13.4, 13.5, command): stationary orbit, T equal to the planet's turn, r = (GMT²/4π²)^(1/3).
   spaceNewMission redraws until every wrong choice misses by at least 2.5 tolerances and the right one succeeds. */
const SPACE_MISSIONS = [
    "Jump on another world",
    "Toss it off an asteroid",
    "Put it in orbit",
    "Park a stationary satellite",
  ],
  SPACE_G = 6.67e-11,
  SPACE_GE = 9.8,
  SPACE_ME = 5.97e24;
const SPACE_NS = "https://nssdc.gsfc.nasa.gov/planetary/factsheet/";
const SPACE_JUMP = [
  { name: "the Moon", Name: "The Moon", M: 7.35e22, Rkm: 1737, url: SPACE_NS + "moonfact.html" },
  { name: "Mars", Name: "Mars", M: 6.42e23, Rkm: 3390, url: SPACE_NS + "marsfact.html" },
  {
    name: "Europa",
    Name: "Europa",
    note: "Jupiter's icy moon",
    M: 4.8e22,
    Rkm: 1561,
    url: SPACE_NS + "galileanfact_table.html",
  },
  {
    name: "Titan",
    Name: "Titan",
    note: "Saturn's biggest moon",
    M: 1.35e23,
    Rkm: 2575,
    url: SPACE_NS + "saturniansatfact.html",
  },
  { name: "Pluto", Name: "Pluto", M: 1.3e22, Rkm: 1188, url: SPACE_NS + "plutofact.html" },
];
const SPACE_ROCKS = [
  {
    name: "asteroid Bennu",
    M: 7.33e10,
    Rkm: 0.245,
    url: "https://en.wikipedia.org/wiki/101955_Bennu",
    story: "NASA's OSIRIS-REx spacecraft visited Bennu and brought a sample of it back to Earth in 2023.",
  },
  {
    name: "asteroid Ryugu",
    M: 4.5e11,
    Rkm: 0.448,
    url: "https://en.wikipedia.org/wiki/162173_Ryugu",
    story: "Japan's Hayabusa2 spacecraft brought a sample of Ryugu back to Earth in 2020.",
  },
  {
    name: "Phobos, the bigger moon of Mars",
    short: "Phobos",
    M: 1.06e16,
    Rkm: 11.1,
    url: "https://en.wikipedia.org/wiki/Phobos_(moon)",
    story: "Mars still holds on to whatever escapes Phobos, so the pebble ends up orbiting Mars instead.",
  },
];
const SPACE_EARTH = { name: "Earth", Name: "Earth", M: 5.97e24, Rkm: 6370 },
  SPACE_MOON = { name: "the Moon", Name: "The Moon", M: 7.35e22, Rkm: 1737 };
const SPACE_ORBIT = [
  {
    name: "the International Space Station",
    short: "ISS",
    body: SPACE_EARTH,
    h: 420,
    ht: "about 420 km",
    url: "https://en.wikipedia.org/wiki/International_Space_Station",
  },
  {
    name: "a GPS satellite",
    short: "GPS",
    body: SPACE_EARTH,
    h: 20200,
    ht: "20,200 km",
    url: "https://www.gps.gov/systems/gps/space",
  },
  { name: "a lunar orbiter", short: "orbiter", body: SPACE_MOON, h: 100, ht: "100 km" },
];
const SPACE_SYNC = [
  {
    name: "Earth",
    Name: "Earth",
    what: "a TV satellite that stays over one spot, so home dishes never have to move",
    M: 5.97e24,
    Rkm: 6370,
    Th: 23.93,
    url: SPACE_NS + "earthfact.html",
    note: " (a sidereal day, about 4 minutes short of 24 h)",
  },
  {
    name: "Mars",
    Name: "Mars",
    what: "a relay satellite that stays over one spot on Mars, so it always hears the same rover",
    M: 6.42e23,
    Rkm: 3390,
    Th: 24.62,
    url: SPACE_NS + "marsfact.html",
    note: "",
  },
  {
    name: "Jupiter",
    Name: "Jupiter",
    what: "a probe that stays over one spot in Jupiter's clouds",
    M: 1.9e27,
    Rkm: 71500,
    Th: 9.925,
    url: SPACE_NS + "jupiterfact.html",
    note: "",
  },
];
const spaceSup = (s) => s.replace(/[-0-9]/g, (c) => "⁻⁰¹²³⁴⁵⁶⁷⁸⁹"["-0123456789".indexOf(c)]);
/* a × 10ⁿ in TeX (p significant figures) and as plain text for the picture */
function spaceTx(x, p) {
  p = p || 3;
  const e = Math.floor(Math.log10(Math.abs(x)) + 1e-12);
  if (e >= -2 && e < 5) {
    const v = Number(x.toPrecision(p));
    return (Math.abs(v) >= 1e4 ? Math.round(v).toLocaleString("en-US") : String(v)).replace(/,/g, "{,}");
  }
  const a = Number((x / Math.pow(10, e)).toPrecision(p));
  return `${a}\\times10^{${e}}`;
}
function spacePl(x) {
  const e = Math.floor(Math.log10(Math.abs(x)) + 1e-12);
  if (e >= -2 && e < 5) return numberText(x);
  return `${Number((x / Math.pow(10, e)).toPrecision(3))} × 10${spaceSup(String(e))}`;
}
const spaceInt = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, "{,}");
function spaceTime(s) {
  s = Math.max(0, s);
  if (s < 120) return `${s.toFixed(s < 10 ? 1 : 0)} s`;
  if (s < 7200) return `${(s / 60).toFixed(s < 600 ? 1 : 0)} min`;
  if (s < 172800) return `${(s / 3600).toFixed(1)} h`;
  return `${(s / 86400).toFixed(1)} days`;
}
function spaceTolerance(m) {
  return m.kind === 0 ? 0.03 * m.h : m.kind === 1 ? 0.03 * m.ve : m.kind === 2 ? 0.01 * m.vc : 0.015 * m.r0;
}
const SPACE_GTX = "G = 6.67\\times10^{-11}\\ \\text{N·m}^2/\\text{kg}^2";
function spaceQuestions(k) {
  if (k === 0) {
    const b = pickOne(SPACE_JUMP),
      v0 = pickOne([2.5, 3, 3.5]),
      R = b.Rkm * 1e3,
      g = (SPACE_G * b.M) / (R * R),
      h = (v0 * v0) / (2 * g),
      hE = (v0 * v0) / (2 * SPACE_GE),
      gm = (SPACE_GE * b.M) / SPACE_ME;
    const ch = [
      { h, ok: true },
      {
        h: hE,
        fb: `That's how high the same jump goes on Earth, where \\(g = 9.80\\ \\text{m/s}^2\\). First find this world's own surface gravity, \\(g = GM/R^2\\).`,
      },
      {
        h: (v0 * v0) / (2 * gm),
        fb: `Surface gravity depends on the radius too, not just the mass: \\(g = GM/R^2\\). ${b.Name} is much smaller than Earth, so you stand closer to its center, and that makes its gravity stronger than its mass alone suggests.`,
      },
      {
        h: (v0 * v0) / g,
        fb: "At the top, \\(v = 0\\), so \\(0 = v_0^2 - 2gh\\) and \\(h = v_0^2/(2g)\\). Without the 2 the height comes out twice too big.",
      },
    ];
    ch.forEach((c) => {
      c.h = round3(c.h);
      c.t = `${fmtNum(c.h)} m`;
    });
    const gr = round3(g);
    return {
      kind: 0,
      b,
      v0,
      R,
      g,
      h,
      hE,
      choices: dedupe(ch),
      q: `You land the probe on ${b.name}${b.note ? `, ${b.note}` : ""}. ${b.Name} has a mass of \\(${spaceTx(b.M)}\\ \\text{kg}\\) and a radius of \\(${spaceInt(b.Rkm)}\\ \\text{km}\\). In your spacesuit you jump straight up at \\(${v0}\\ \\text{m/s}\\). How high do you go? Use \\(${SPACE_GTX}\\).`,
      work: `\\begin{aligned}g&=\\tfrac{GM}{R^2}=\\tfrac{(6.67\\times10^{-11})(${spaceTx(b.M)})}{(${spaceTx(R, 4)})^2}\\\\&=${fmtNum(gr, true)}\\ \\text{m/s}^2\\\\h&=\\tfrac{v_0^2}{2g}=\\tfrac{(${v0})^2}{2(${fmtNum(gr, true)})}=${fmtNum(h, true)}\\ \\text{m}\\end{aligned}`,
      after: `On Earth the same jump only reaches \\(${fmtNum(hE, true)}\\ \\text{m}\\), so you go about ${Math.round(SPACE_GE / g)} times higher. You also hang in the air for \\(2v_0/g = ${fmtNum((2 * v0) / g, true)}\\ \\text{s}\\). <a href="${b.url}" target="_blank" rel="noopener">NASA facts for ${b.name.replace("the ", "")}</a>.`,
    };
  }
  if (k === 1) {
    const b = pickOne(SPACE_ROCKS),
      R = b.Rkm * 1e3,
      GM = SPACE_G * b.M,
      ve = Math.sqrt((2 * GM) / R);
    const ch = [
      { v: ve, ok: true },
      {
        v: Math.sqrt(GM / R),
        fb: "\\(\\sqrt{GM/R}\\) is the speed for a low circular orbit. Tossed straight up at that speed, the pebble only rises to \\(2R\\) from the center and falls back. To escape, \\(\\tfrac12mv^2\\) must cover the whole \\(GMm/R\\).",
      },
      {
        v: ve * Math.sqrt(1000),
        fb: "The radius has to be in meters. Leaving it in kilometers makes \\(R\\) 1000 times too small and the speed about 32 times too big.",
      },
      {
        v: Math.sqrt(2 * SPACE_GE * R),
        fb: `\\(9.80\\ \\text{m/s}^2\\) is gravity at Earth's surface. On ${b.short || b.name.replace("asteroid ", "")} gravity is far weaker, so work from \\(G\\), \\(M\\) and \\(R\\).`,
      },
    ];
    ch.forEach((c) => {
      c.v = round3(c.v);
      c.t = `${fmtNum(c.v)} m/s`;
    });
    return {
      kind: 1,
      b,
      R,
      GM,
      ve,
      choices: dedupe(ch),
      q: `You stand at the north pole of ${b.name}, where its spin doesn't help you. Its mass is \\(${spaceTx(b.M)}\\ \\text{kg}\\) and its radius is \\(${b.Rkm}\\ \\text{km}\\). How fast must you toss a pebble straight up so it never comes back? Use \\(${SPACE_GTX}\\).`,
      work: `\\begin{aligned}\\tfrac12mv^2&=\\tfrac{GMm}{R}\\\\v&=\\sqrt{\\tfrac{2GM}{R}}\\\\&=\\sqrt{\\tfrac{2(6.67\\times10^{-11})(${spaceTx(b.M)})}{${spaceTx(R)}}}\\\\&=${fmtNum(ve, true)}\\ \\text{m/s}\\end{aligned}`,
      after: `${ve < 1 ? "That's slower than a slow walk. Even a gentle hop would send you off into space for good." : "That's an easy throw. A good baseball pitch would leave and never come back."} ${b.story} <a href="${b.url}" target="_blank" rel="noopener">About ${b.short || b.name.replace("asteroid ", "")}</a>.`,
    };
  }
  if (k === 2) {
    const o = pickOne(SPACE_ORBIT),
      b = o.body,
      R = b.Rkm * 1e3,
      r = R + o.h * 1e3,
      GM = SPACE_G * b.M,
      vc = Math.sqrt(GM / r),
      gs = GM / (R * R);
    const ch = [
      { v: vc, ok: true },
      {
        v: Math.sqrt(GM / R),
        fb: `In \\(v = \\sqrt{GM/r}\\), \\(r\\) is measured from the center of ${b.name}: \\(r = R + h\\). Using \\(R\\) alone leaves out the height, so the speed is too big.`,
      },
      {
        v: Math.sqrt((2 * GM) / r),
        fb: "\\(\\sqrt{2GM/r}\\) is the escape speed. At that speed it leaves for good instead of circling.",
      },
      {
        v: Math.sqrt(2 * gs * o.h * 1e3),
        fb: "\\(\\sqrt{2gh}\\) is how fast something hits the ground after falling a small height \\(h\\) near the surface. An orbit needs gravity to supply exactly the centripetal force: \\(GMm/r^2 = mv^2/r\\).",
      },
    ];
    ch.forEach((c) => {
      c.v = round3(c.v / 1000) * 1000;
      c.t = `${fmtNum(c.v / 1000)} km/s`;
    });
    const T = (2 * Math.PI * r) / vc;
    const after =
      o.short === "ISS"
        ? `That's the real station's speed: once around Earth every \\(T = 2\\pi r/v = ${Math.round(T / 60)}\\) minutes, about 16 sunrises a day. You can see it pass overhead with NASA's <a href="https://spotthestation.nasa.gov/" target="_blank" rel="noopener">Spot the Station</a>.`
        : o.short === "GPS"
          ? `Its period is \\(T = 2\\pi r/v = ${fmtNum(T / 3600, true)}\\ \\text{h}\\), two orbits a day, just like the real ones (<a href="${o.url}" target="_blank" rel="noopener">GPS.gov</a>). Up there gravity is weaker, and Einstein's theory (13.7) says clocks run faster in weaker gravity: GPS clocks gain about 38 microseconds a day on ground clocks, and engineers correct for it (<a href="https://link.springer.com/article/10.12942/lrr-2003-1" target="_blank" rel="noopener">Ashby, 2003</a>). Without that, your phone's position would drift by kilometers a day.`
          : `It goes around in \\(T = 2\\pi r/v = ${Math.round(T / 60)}\\) minutes. With no air on the Moon, an orbit this low never slows down from drag.`;
    return {
      kind: 2,
      o,
      b,
      R,
      r,
      GM,
      vc,
      T,
      choices: dedupe(ch),
      q: `Put ${o.name} into a circular orbit ${o.ht} above ${b.name}. ${b.Name} has a mass of \\(${spaceTx(b.M)}\\ \\text{kg}\\) and a radius of \\(${spaceInt(b.Rkm)}\\ \\text{km}\\). What sideways speed should it have at that height? Use \\(${SPACE_GTX}\\).`,
      work: `\\begin{aligned}r&=R+h=${spaceTx(r, 4)}\\ \\text{m}\\\\\\tfrac{GMm}{r^2}&=\\tfrac{mv^2}{r}\\ \\Rightarrow\\ v=\\sqrt{\\tfrac{GM}{r}}\\\\v&=\\sqrt{\\tfrac{(6.67\\times10^{-11})(${spaceTx(b.M)})}{${spaceTx(r, 4)}}}\\\\&=${numberTex(vc)}\\ \\text{m/s}=${fmtNum(vc / 1000, true)}\\ \\text{km/s}\\end{aligned}`,
      after,
    };
  }
  const s = pickOne(SPACE_SYNC),
    R = s.Rkm * 1e3,
    GM = SPACE_G * s.M,
    T = s.Th * 3600,
    r0 = Math.cbrt((GM * T * T) / (4 * Math.PI * Math.PI));
  const ch = [
    { r: r0, ok: true },
    {
      r: r0 * Math.cbrt(4 * Math.PI * Math.PI),
      fb: "Kepler's third law has a \\(4\\pi^2\\) in it: \\(T^2 = \\tfrac{4\\pi^2}{GM}r^3\\). Leaving it out puts the orbit about 3.4 times too far out, where it goes around too slowly.",
    },
    {
      r: r0 * Math.cbrt(2 * Math.PI),
      fb: "\\(T = 2\\pi r/v\\), and squaring it gives \\((2\\pi)^2 = 4\\pi^2\\), not \\(2\\pi\\).",
    },
    {
      r: r0 - R,
      fb: `That's the height above the surface. Kepler's third law gives \\(r\\) from the center of ${s.name}; the height is \\(r - R\\).`,
    },
  ];
  ch.forEach((c) => {
    c.r = round3(c.r / 1000) * 1000;
    c.t = `${numberText(c.r / 1000)} km`;
  });
  const after =
    s.name === "Earth"
      ? `Why \\(23.93\\ \\text{h}\\) and not 24? In 24 hours Earth turns a little more than once, because it also moves along its orbit around the Sun. A satellite parked using 24 h would sit only about 0.2% too far out, yet it would drift west about \\(1^\\circ\\) a day and slowly leave the dish. <a href="${s.url}" target="_blank" rel="noopener">NASA Earth facts</a>.`
      : s.name === "Mars"
        ? `That's about ${fmtNum((r0 - R) / 1000)} km up. From there one satellite sees the same half of Mars all day. <a href="${s.url}" target="_blank" rel="noopener">NASA Mars facts</a>.`
        : `Jupiter spins so fast that this orbit is only ${fmtNum(r0 / R)} Jupiter radii from the center, well inside the orbit of its moon Io. <a href="${s.url}" target="_blank" rel="noopener">NASA Jupiter facts</a>.`;
  return {
    kind: 3,
    s,
    R,
    GM,
    T,
    r0,
    choices: dedupe(ch),
    q: `Park ${s.what}. It must go around in exactly the time ${s.name} takes to turn once, \\(${s.Th}\\ \\text{h}\\)${s.note}. ${s.Name} has a mass of \\(${spaceTx(s.M)}\\ \\text{kg}\\) and a radius of \\(${spaceInt(s.Rkm)}\\ \\text{km}\\). What orbit radius, measured from the center of ${s.name}, should it have? Use \\(${SPACE_GTX}\\).`,
    work: `\\begin{aligned}T&=${s.Th}\\times3600=${spaceTx(T, 4)}\\ \\text{s}\\\\T^2&=\\tfrac{4\\pi^2}{GM}r^3\\\\r^3&=\\tfrac{GMT^2}{4\\pi^2}\\\\&=\\tfrac{(6.67\\times10^{-11})(${spaceTx(s.M)})(${spaceTx(T, 4)})^2}{4\\pi^2}\\\\&=${spaceTx(Math.pow(r0, 3))}\\ \\text{m}^3\\\\r&=${spaceTx(r0)}\\ \\text{m}=${numberTex(r0 / 1000)}\\ \\text{km}\\end{aligned}`,
    after,
  };
}
/* Mission 1: in units of R and R/v_esc, r'' = −0.5/r². Stops when the pebble lands again, or at 50 R. */
function spaceToss(s) {
  const pts = [{ t: 0, r: 1, v: s }];
  let r = 1,
    v = s,
    t = 0,
    rmax = 1;
  const f = (x) => -0.5 / (x * x);
  while (t < 2000) {
    const dt = Math.min(0.02, 0.004 * Math.pow(r, 1.5));
    const k1r = v,
      k1v = f(r),
      k2r = v + 0.5 * dt * k1v,
      k2v = f(r + 0.5 * dt * k1r),
      k3r = v + 0.5 * dt * k2v,
      k3v = f(r + 0.5 * dt * k2r),
      k4r = v + dt * k3v,
      k4v = f(r + dt * k3r);
    r += (dt / 6) * (k1r + 2 * k2r + 2 * k3r + k4r);
    v += (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
    t += dt;
    rmax = Math.max(rmax, r);
    if (r <= 1) {
      pts.push({ t, r: 1, v });
      break;
    }
    pts.push({ t, r, v });
    if (r >= 50) break;
  }
  return { pts, rmax, back: r <= 1 };
}
/* Mission 2: in units of r and r/v_c, a = −1/ρ². Starts at (0, 1) moving in −x (counterclockwise seen from the north). */
function spaceOrbit(s, rp, tMax) {
  let x = 0,
    y = 1,
    vx = -s,
    vy = 0,
    t = 0;
  const pts = [{ t, x, y }];
  const dt = 0.002;
  let rmax = 1,
    rmin = 1,
    crash = false,
    out = false;
  const acc = (x, y) => {
    const r3 = Math.pow(x * x + y * y, 1.5);
    return [-x / r3, -y / r3];
  };
  while (t < tMax) {
    const [a1x, a1y] = acc(x, y),
      [a2x, a2y] = acc(x + 0.5 * dt * vx, y + 0.5 * dt * vy),
      [a3x, a3y] = acc(x + 0.5 * dt * (vx + 0.5 * dt * a1x), y + 0.5 * dt * (vy + 0.5 * dt * a1y)),
      [a4x, a4y] = acc(x + dt * (vx + 0.5 * dt * a2x), y + dt * (vy + 0.5 * dt * a2y));
    const nx = x + dt * (vx + (dt / 6) * (a1x + a2x + a3x)),
      ny = y + dt * (vy + (dt / 6) * (a1y + a2y + a3y));
    vx += (dt / 6) * (a1x + 2 * a2x + 2 * a3x + a4x);
    vy += (dt / 6) * (a1y + 2 * a2y + 2 * a3y + a4y);
    x = nx;
    y = ny;
    t += dt;
    const r = Math.hypot(x, y);
    rmax = Math.max(rmax, r);
    rmin = Math.min(rmin, r);
    if (r <= rp) {
      crash = true;
      pts.push({ t, x: (x * rp) / r, y: (y * rp) / r });
      break;
    }
    if (r > 2.2) {
      out = true;
      pts.push({ t, x, y });
      break;
    }
    if (pts.length % 1 === 0 && Math.round(t / dt) % 5 === 0) pts.push({ t, x, y });
  }
  return { pts, rmax, rmin, crash, out, tEnd: t };
}
function spaceAt(pts, t, keys) {
  let lo = 0,
    hi = pts.length - 1;
  if (t >= pts[hi].t) return pts[hi];
  if (t <= 0) return pts[0];
  while (hi - lo > 1) {
    const md = (lo + hi) >> 1;
    if (pts[md].t <= t) lo = md;
    else hi = md;
  }
  const a = pts[lo],
    b = pts[hi],
    u = (t - a.t) / (b.t - a.t || 1),
    o = { t };
  keys.forEach((k) => (o[k] = a[k] + (b[k] - a[k]) * u));
  return o;
}
function spacePhysics(m, c) {
  const tol = spaceTolerance(m);
  if (m.kind === 0) {
    const tEnd = (2 * m.v0) / m.g;
    return {
      tEnd,
      tApex: m.v0 / m.g,
      y: (t) => Math.max(0, m.v0 * t - 0.5 * m.g * t * t),
      vy: (t) => m.v0 - m.g * t,
      aim: c.h,
      miss: Math.abs(c.h - m.h),
      hit: Math.abs(c.h - m.h) <= tol,
    };
  }
  if (m.kind === 1) {
    const s = c.v / m.ve,
      T = m.R / m.ve,
      o = spaceToss(s);
    const last = o.pts[o.pts.length - 1];
    return {
      tEnd: last.t * T,
      T,
      o,
      s,
      back: o.back,
      rmax: o.rmax,
      vinf: s > 1 ? m.ve * Math.sqrt(s * s - 1) : 0,
      at: (t) => spaceAt(o.pts, t / T, ["r", "v"]),
      miss: Math.abs(c.v - m.ve),
      hit: Math.abs(c.v - m.ve) <= tol,
    };
  }
  if (m.kind === 2) {
    const s = c.v / m.vc,
      T0 = m.r / m.vc,
      rp = m.R / m.r,
      o = spaceOrbit(s, rp, 1.15 * 2 * Math.PI);
    const kind =
      Math.abs(c.v - m.vc) <= tol ? "circle" : o.crash ? "crash" : o.out || s * s >= 2 ? "escape" : "ellipse";
    return {
      tEnd: o.tEnd * T0,
      T0,
      o,
      s,
      rp,
      kind,
      at: (t) => spaceAt(o.pts, t / T0, ["x", "y"]),
      apo: o.rmax * m.r,
      miss: Math.abs(c.v - m.vc),
      hit: Math.abs(c.v - m.vc) <= tol,
    };
  }
  const wp = (2 * Math.PI) / m.T,
    ws = Math.sqrt(m.GM / Math.pow(c.r, 3)),
    tEnd = 3 * m.T,
    dw = ws - wp,
    lim = (15 * Math.PI) / 180;
  const tLost = Math.abs(dw) < 1e-15 ? Infinity : lim / Math.abs(dw);
  return {
    tEnd,
    wp,
    ws,
    dw,
    tLost,
    lost: tLost < tEnd,
    drift: (t) => dw * t,
    miss: Math.abs(c.r - m.r0),
    hit: Math.abs(c.r - m.r0) <= tol,
  };
}
function spaceNewMission(k) {
  for (let tries = 0; tries < 300; tries++) {
    const m = spaceQuestions(k);
    if (!m || m.choices.length < 4) continue;
    const tol = spaceTolerance(m);
    if (!m.choices.every((c) => (c.ok ? spacePhysics(m, c).hit : spacePhysics(m, c).miss >= 2.5 * tol))) continue;
    return m;
  }
}
/* ---------- the minigame's pictures ----------
   The numbers are on top, and below them a window into space (or onto the world you land on). Everything is flat, seen from the side,
   except the last two missions, which look down on the planet's north pole. */
const SPACE_TOP = 57; /* where the window starts */
/* how each world looks: the sky, the ground, its craters, and the colors words and lines get on that sky */
const SPACE_NIGHT = { sky: "night", say: "art-page", guess: "art-yellow", peak: "art-leaf" },
  SPACE_HAZE = { sky: "cream", say: "art-pen", guess: "art-plum-back", peak: "art-pen" },
  SPACE_LOOK = {
    Moon: { ...SPACE_NIGHT, ground: "white", pit: "white-back" },
    Mars: { ...SPACE_HAZE, ground: "clay", pit: "orange-back" },
    Europa: { ...SPACE_NIGHT, ground: "page", pit: "sky" },
    Titan: { ...SPACE_HAZE, sky: "yellow", ground: "wood", pit: "glass" },
    Pluto: { ...SPACE_NIGHT, ground: "blush", pit: "cream" },
  };
const spaceSceneArt = {
  window: (t, W, H, sky, stars = 34) =>
    `<rect x="-2" y="${SPACE_TOP}" width="${W + 4}" height="${H - SPACE_TOP + 2}" fill="var(--art-${sky})"/>` +
    (sky === "night"
      ? Array.from({ length: Math.round((stars * W) / 358) }, (_, i) =>
          t.dot(
            t.random() * W,
            SPACE_TOP + 6 + t.random() * (H - SPACE_TOP - 12),
            i % 6 ? 0.8 : 1.3,
            i % 4 ? "page" : "yellow",
          ),
        ).join("")
      : "") +
    t.line(
      [
        [-6, SPACE_TOP],
        [W * 0.4, SPACE_TOP + 0.4],
        [W + 6, SPACE_TOP],
      ],
      1.2,
      "ground",
    ),
  /* an astronaut, 46 tall, facing right. (0, 0) is between the boots. pose: "stand", "jump" or "toss" */
  astronaut: (pose) => {
    const t = sketch(2203),
      jump = pose === "jump",
      leg = (x, d) =>
        t.rod(
          jump
            ? [
                [x, -15],
                [x + d * 2, -9],
                [x + d * 1, -3.4],
              ]
            : [
                [x, -15],
                [x + 0.2, -9],
                [x, -3],
              ],
          "page",
          6.4,
        ) +
        t.shape(
          sketch.place(
            [
              [-3.4, -4, 1],
              [2.6, -4, 1],
              [5, -1.6],
              [4.6, 0.4, 1],
              [-3.6, 0.4, 1],
            ],
            x + (jump ? d : 0),
            0,
            jump ? 14 : 0,
          ),
          "tire",
          0.9,
          0.2,
        ),
      arm = (x, d) => {
        const up = jump || (pose === "toss" && d > 0),
          pts = up
            ? [
                [x, -26],
                [x + d * 6, -29],
                [x + d * 7.4, -36],
              ]
            : [
                [x, -26],
                [x + d * 4.4, -21],
                [x + d * 4, -15.4],
              ];
        return t.rod(pts, "page", 5.4) + t.shape(sketch.ring(pts[2][0], pts[2][1], 2.7, 7), "coral", 0.85, 0.2);
      };
    return (
      t.shape(
        sketch.corners(
          [
            [-12, -31],
            [-3, -31],
            [-3, -14],
            [-12, -14],
          ],
          2,
        ),
        "metal",
        1,
        0.4,
      ) +
      leg(-3.2, -1) +
      leg(3.2, 1) +
      arm(-5, -1) +
      t.shape(
        [
          [-6, -29],
          [0, -30.4],
          [6, -29],
          [7, -20],
          [6.4, -12.6, 1],
          [-6.4, -12.6, 1],
          [-7, -20],
        ],
        "page",
        1.05,
        0,
      ) +
      t.shape(
        sketch.corners(
          [
            [-3, -24],
            [4, -24],
            [4, -18.4],
            [-3, -18.4],
          ],
          1,
        ),
        "teal",
        0.8,
        0,
      ) +
      t.dot(-1, -21.2, 0.8, "red") +
      t.dot(1.8, -21.2, 0.8, "yellow") +
      arm(5, 1) +
      t.shape(sketch.ring(0, -36.4, 8.6, 12), "page", 1.1, 0) +
      t.shape(
        [
          [-3.4, -39.4],
          [2, -41],
          [7.2, -38.6],
          [7.4, -34.4],
          [2, -31.8],
          [-3.4, -33.6],
        ],
        "glass",
        0.95,
        0,
      ) +
      t.line(
        [
          [-0.8, -37.4],
          [2, -39],
        ],
        1.2,
        "page",
      )
    );
  },
  /* the probe from Chapter 1, landed. (0, 0) is between its feet */
  probe: () => {
    const t = sketch(2207);
    return (
      t.lines(
        [
          [
            [-8, -8],
            [-15, 0],
          ],
          [
            [8, -8],
            [15, 0],
          ],
          [
            [-19, 0],
            [-11.6, 0],
          ],
          [
            [11.6, 0],
            [19, 0],
          ],
        ],
        1.5,
      ) +
      t.rod(
        [
          [-15, -16],
          [0, -16.4],
          [15, -16],
        ],
        "metal",
        2.8,
      ) +
      [-1, 1]
        .map(
          (d) =>
            t.shape(
              sketch.corners(
                [
                  [d * 14, -21],
                  [d * 28, -21],
                  [d * 28, -11.6],
                  [d * 14, -11.6],
                ],
                1,
              ),
              "blue",
              0.95,
              0.3,
            ) +
            t.line(
              [
                [d * 21, -21],
                [d * 21, -11.6],
              ],
              0.7,
            ),
        )
        .join("") +
      t.shape(
        sketch.corners(
          [
            [-9.6, -23],
            [9.6, -23],
            [9.6, -8],
            [-9.6, -8],
          ],
          2.4,
        ),
        "yellow",
        1.05,
        0.5,
      ) +
      t.shape(sketch.ring(-2.4, -15.6, 3.4, 8), "page", 0.85, 0) +
      t.dot(-2.4, -15.6, 1.2) +
      t.line(
        [
          [4, -23],
          [7, -29],
        ],
        1.2,
      ) +
      t.shape(
        [
          [2, -31, 1],
          [5, -27.6],
          [10, -28.4],
          [12.4, -33, 1],
        ],
        "coral",
        0.95,
        0.2,
      )
    );
  },
  /* what hangs in each world's sky. (x, y) is its middle */
  neighbor: (t, name, x, y) =>
    name === "Moon"
      ? spaceSceneArt.globe(t, "Earth", x, y, 17)
      : name === "Europa"
        ? spaceSceneArt.globe(t, "Jupiter", x, y, 30)
        : name === "Pluto"
          ? t.shape(sketch.ring(x, y, 11, 11), "metal", 1, 0.3) +
            t.shape(sketch.ring(x - 3, y - 2, 2.6, 7), "white", 0.7, 0)
          : name === "Mars"
            ? t.shape(sketch.ring(x, y, 7, 10), "yellow", 1, 0.3) +
              t.shape(sketch.ring(x - 46, y + 12, 3, 7), "metal", 0.8, 0) +
              t.shape(sketch.ring(x - 74, y - 5, 2, 7), "metal", 0.8, 0)
            : props.cloud(t, x - 10, y, 1.1).replace(/art-sky/g, "art-cream") +
              props.cloud(t, x - 96, y + 16, 0.8).replace(/art-sky/g, "art-cream"),
  /* a planet seen from the side */
  globe: (t, name, x, y, r) => {
    const at = (p) => sketch.place(p, x, y, 0, r);
    if (name === "Jupiter")
      return (
        t.shape(sketch.ring(x, y, r, 16), "seed", 1.1, 0) +
        [-0.42, 0.24]
          .map((v, i) =>
            t.fill(
              at([
                [-0.86 + (i ? -0.08 : 0), v, 1],
                [0, v + 0.05],
                [0.86 + (i ? 0.08 : 0), v, 1],
                [0.94 - (i ? 0.12 : 0), v + 0.24, 1],
                [0, v + 0.29],
                [-0.94 + (i ? 0.12 : 0), v + 0.24, 1],
              ]),
              "clay",
              0,
            ),
          )
          .join("") +
        t.shape(sketch.ring(x + r * 0.36, y + r * 0.36, r * 0.17, 8, r * 0.11), "red", 0.7, 0) +
        t.line(sketch.ring(x, y, r, 16), 1.1, "pen", true)
      );
    if (name !== "Earth")
      return (
        t.shape(sketch.ring(x, y, r, 16), "cream", 1.15, 0) +
        [
          [-0.4, -0.36, 0.2],
          [0.36, 0.16, 0.24],
          [-0.26, 0.42, 0.14],
          [0.28, -0.52, 0.11],
          [-0.66, 0.14, 0.1],
        ]
          .map(([u, v, q]) => t.shape(sketch.ring(x + u * r, y + v * r, q * r, 9), "yellow", 0.8, 0.2))
          .join("")
      );
    return (
      t.shape(sketch.ring(x, y, r, 18), "blue", 1.15, 0) +
      t.shape(
        at([
          [-0.66, -0.56],
          [-0.24, -0.7],
          [0.02, -0.46],
          [-0.2, -0.2],
          [-0.34, 0.02],
          [-0.12, 0.2],
          [-0.1, 0.52],
          [-0.3, 0.72],
          [-0.42, 0.34],
          [-0.56, 0.06],
          [-0.82, -0.14],
        ]),
        "leaf",
        0.8,
        0,
      ) +
      t.shape(
        at([
          [0.3, -0.5],
          [0.62, -0.5],
          [0.84, -0.14],
          [0.76, 0.24],
          [0.5, 0.5],
          [0.36, 0.14],
          [0.16, -0.1],
        ]),
        "leaf",
        0.8,
        0,
      ) +
      t.line(sketch.ring(x, y, r, 18), 1.1, "pen", true)
    );
  },
  /* a planet seen from above its north pole, so it can turn. (0, 0) is the pole. */
  pole: (name, r) => {
    const t = sketch(2213),
      land = (a, r0, r1, wide) =>
        [
          [a - wide, r0],
          [a - wide * 1.2, (r0 + r1) / 2],
          [a - wide * 0.7, r1],
          [a + wide * 0.6, r1 * 0.98],
          [a + wide, (r0 + r1) / 2],
          [a + wide * 0.5, r0 * 0.9],
        ].map(([b, q]) => [q * r * Math.cos(b), q * r * Math.sin(b)]);
    if (name === "Jupiter")
      return (
        t.shape(sketch.ring(0, 0, r, 18), "seed", 1.2, 0) +
        t.fill(sketch.ring(0, 0, r * 0.8, 16), "clay", 0) +
        t.fill(sketch.ring(0, 0, r * 0.6, 14), "seed", 0) +
        t.fill(sketch.ring(0, 0, r * 0.38, 12), "clay", 0) +
        t.fill(sketch.ring(0, 0, r * 0.2, 10), "cream", 0) +
        t.shape(sketch.ring(r * 0.62, r * 0.42, r * 0.13, 8), "red", 0.7, 0)
      );
    const cap = t.shape(sketch.ring(0, 0, r * 0.24, 10), "page", 0.8, 0);
    if (name === "Mars")
      return (
        t.shape(sketch.ring(0, 0, r, 18), "clay", 1.2, 0) +
        t.fill(land(0.7, 0.45, 0.8, 0.4), "orange-back", 0) +
        t.fill(land(2.9, 0.5, 0.86, 0.5), "orange-back", 0) +
        t.fill(land(4.9, 0.4, 0.74, 0.3), "orange-back", 0) +
        cap
      );
    return (
      t.shape(sketch.ring(0, 0, r, 18), "blue", 1.2, 0) +
      t.shape(land(0.5, 0.36, 0.86, 0.62), "leaf", 0.8, 0) +
      t.shape(land(3.2, 0.34, 0.9, 0.44), "leaf", 0.8, 0) +
      t.shape(land(4.9, 0.5, 0.8, 0.16), "leaf", 0.7, 0) +
      cap
    );
  },
  /* a satellite. Its own up is away from the planet. what: "ISS" gets the long station */
  satellite: (what) => {
    const t = sketch(2221),
      panel = (x, w, h) =>
        t.shape(
          sketch.corners(
            [
              [x - w / 2, -h / 2],
              [x + w / 2, -h / 2],
              [x + w / 2, h / 2],
              [x - w / 2, h / 2],
            ],
            0.8,
          ),
          "blue",
          0.85,
          0,
        );
    if (what === "ISS")
      return (
        t.rod(
          [
            [-19, 0],
            [0, 0.2],
            [19, 0],
          ],
          "white",
          2.6,
        ) +
        [-16.6, -10.6, 10.6, 16.6].map((x) => panel(x, 4.4, 15)).join("") +
        t.shape(
          sketch.corners(
            [
              [-5, -3.4],
              [5, -3.4],
              [5, 3.4],
              [-5, 3.4],
            ],
            1.4,
          ),
          "white",
          0.95,
          0,
        ) +
        t.shape(
          sketch.corners(
            [
              [-2, -7],
              [2, -7],
              [2, 7],
              [-2, 7],
            ],
            1.2,
          ),
          "metal",
          0.85,
          0,
        )
      );
    return (
      t.line(
        [
          [-9, 0],
          [9, 0],
        ],
        1.3,
      ) +
      panel(-12, 9, 7) +
      panel(12, 9, 7) +
      t.lines(
        [-12, 12].map((x) => [
          [x, -3.4],
          [x, 3.4],
        ]),
        0.6,
      ) +
      t.shape(
        sketch.corners(
          [
            [-4.6, -5],
            [4.6, -5],
            [4.6, 5],
            [-4.6, 5],
          ],
          1.4,
        ),
        "yellow",
        1,
        0,
      ) +
      t.shape(
        [
          [-3.4, 8, 1],
          [0, 5],
          [3.4, 8, 1],
        ],
        "coral",
        0.85,
        0,
      )
    );
  },
  /* the dish on the ground, looking straight up */
  dish: () => {
    const t = sketch(2237);
    return (
      t.line(
        [
          [0, 1],
          [0, -5],
        ],
        2,
      ) +
      t.shape(
        [
          [-8, -12, 1],
          [-5, -6.4],
          [0, -4.6],
          [5, -6.4],
          [8, -12, 1],
          [0, -10],
        ],
        "coral",
        1,
        0,
      ) +
      t.line(
        [
          [0, -9],
          [0, -14],
        ],
        0.9,
      ) +
      t.dot(0, -14.4, 1.3, "yellow")
    );
  },
};
/* ---------- where things go ---------- */
function spaceStage(W, H, m, F, c, pre) {
  if (m.kind === 0) {
    const top = SPACE_TOP + 22,
      bot = H - 34,
      steps = [0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5, 10, 20, 25, 50, 100, 200, 250, 500];
    let maxY = (pre ? Math.max(...m.choices.map((q) => q.h)) : Math.max(m.h, c ? c.h : 0, m.hE)) * 1.18;
    const step = steps.find((s) => maxY / s <= 6) || 1000;
    maxY = Math.ceil(maxY / step) * step;
    return { top, bot, step, maxY, L: 50, ax: W * 0.52, Y: (y) => bot - (y / maxY) * (bot - top) };
  }
  if (m.kind === 1) {
    const top = SPACE_TOP + 26,
      bot = H - 60;
    return { top, bot, L: 50, px: W * 0.6, Y: (r) => bot - (1 - 1 / r) * (bot - top) };
  }
  if (m.kind === 2) {
    const sc = Math.min(W - 24, H - SPACE_TOP - 26) / 2 / 1.3,
      cx = W / 2,
      cy = (H + SPACE_TOP) / 2 - 5;
    return { sc, cx, cy, P: (x, y) => [cx + x * sc, cy - y * sc] };
  }
  const far = pre ? 4.2 * m.R : 1.15 * Math.max(c.r, m.r0),
    big = Math.min(W - 24, H - SPACE_TOP - 14) / 2,
    sc = big / far,
    cx = W / 2,
    cy = (H + SPACE_TOP) / 2;
  return { sc, cx, cy, big, Rp: m.R * sc, P: (r, a) => [cx + r * sc * Math.cos(a), cy - r * sc * Math.sin(a)] };
}
function spaceScene(W, H, m, F, c, pre) {
  const t = sketch(2243),
    A = spaceSceneArt,
    G = spaceStage(W, H, m, F, c, pre),
    say = (x, y, s, tone, anchor = "start") => sceneText(x, y, s, tone, anchor, 0, ""),
    soft = (d, tone, w, dash, a) => `<g opacity="${a}">${sceneLine(d, tone, w, dash)}</g>`;
  if (m.kind === 0) {
    const { bot, step, maxY, L, ax, Y } = G,
      name = m.b.Name.replace("The ", ""),
      K = SPACE_LOOK[name];
    let marks = "";
    for (let y = 0; y <= maxY + 1e-9; y += step)
      marks +=
        soft(`M${L} ${Y(y).toFixed(1)}H${W - 10}`, K.say, 1, "", 0.24) +
        (y ? say(L - 5, Y(y) + 4, `${fmtNum(y)} m`, K.say, "end") : "");
    const pits = [
        [0.16, 13, 9],
        [0.37, 22, 6],
        [0.7, 24, 8],
        [0.93, 12, 7],
      ].map(([f, dy, r]) => t.shape(sketch.ring(W * f, bot + dy, r * 1.5, 10, r * 0.42), K.pit, 0.85, 0)),
      dt = F.tEnd / 14;
    return (
      A.window(t, W, H, K.sky) +
      A.neighbor(t, name, W - 46, SPACE_TOP + (name === "Europa" ? 44 : 32)) +
      marks +
      /* the ground: far hills, then the place you stand on */
      t.shape(
        [
          [-8, bot + 4, 1],
          [W * 0.1, bot - 9],
          [W * 0.24, bot - 4],
          [W * 0.4, bot - 1],
          [W * 0.72, bot - 2],
          [W * 0.88, bot - 12],
          [W + 8, bot - 5, 1],
          [W + 8, bot + 6, 1],
          [-8, bot + 6, 1],
        ],
        K.pit,
        0.95,
        0,
      ) +
      props.band(W, bot, H + 2, K.ground) +
      t.line(
        [
          [-6, bot],
          [W * 0.3, bot + 0.5],
          [W * 0.7, bot - 0.4],
          [W + 6, bot],
        ],
        1.4,
      ) +
      pits.join("") +
      say(L - 5, bot + 14, "0 m", "art-pen", "end") +
      (name === "Europa"
        ? t.lines(
            [
              [
                [W * 0.05, H - 4],
                [W * 0.2, bot + 16],
                [W * 0.5, bot + 26],
                [W * 0.62, bot + 4],
              ],
              [
                [W * 0.44, H],
                [W * 0.6, bot + 20],
                [W * 0.86, bot + 6],
              ],
            ],
            1.1,
            "clay",
          )
        : "") +
      sceneAt(W - 56, bot + 1, A.probe()) +
      scenePart(
        "lines",
        (c
          ? sceneLine(`M${L} ${Y(c.h).toFixed(1)}H${W - 10}`, K.guess, 1.8, "6 4") +
            sceneText(
              L + 5,
              Y(c.h) + (Math.abs(Y(c.h) - Y(m.hE)) < 18 ? -6 : 13),
              `your guess ${c.t}`,
              K.guess,
              "start",
              0,
              `art-${K.sky}`,
            )
          : "") +
          sceneLine(`M${L} ${Y(m.hE).toFixed(1)}H${W - 96}`, K.say, 1.2, "2 4") +
          (Y(m.hE) > bot - 14
            ? say(L + 5, bot + 14, "same jump on Earth", "art-pen")
            : sceneText(L + 5, Y(m.hE) + 13, "same jump on Earth", K.say, "start", 0, `art-${K.sky}`)),
        pre,
      ) +
      scenePart(
        "peak",
        sceneLine(`M${L} ${Y(m.h).toFixed(1)}H${W - 10}`, K.peak, 1.8) +
          sceneText(L + 5, Y(m.h) - 6, `peak ${fmtNum(m.h)} m`, K.peak, "start", 0, `art-${K.sky}`),
        true,
      ) +
      Array.from({ length: 13 }, (_, i) =>
        scenePart(
          `dot${i}`,
          `<circle cx="${(ax + 25).toFixed(1)}" cy="${Y(F.y((i + 1) * dt)).toFixed(1)}" r="2.3" fill="var(--${K.say})"/>`,
          true,
        ),
      ).join("") +
      scenePart("stand", A.astronaut("stand")) +
      scenePart("jump", A.astronaut("jump"), true) +
      scenePart("dust", t.puff(-13, -2, 3.2) + t.puff(13, -2, 3.6), true) +
      scenePart("words")
    );
  }
  if (m.kind === 1) {
    const { top, bot, L, px, Y } = G,
      wide = Math.max(W * 0.62, 230),
      phobos = m.b.short === "Phobos",
      rock = Array.from({ length: 17 }, (_, i) => {
        const a = Math.PI * (1.02 + (0.96 * i) / 16),
          lump = 1 + 0.03 * Math.sin(5 * a + 1) + 0.016 * Math.sin(13 * a);
        /* flat under the astronaut, so the boots touch */
        return [px + wide * Math.cos(a) * lump, i === 8 ? bot : bot + 74 + 74 * Math.sin(a) * lump];
      });
    return (
      A.window(t, W, H, "night") +
      (phobos
        ? A.globe(t, "Moon", W - 34, SPACE_TOP + 76, 24)
            .replace(/art-cream/g, "art-clay")
            .replace(/art-yellow/g, "art-orange-back")
        : "") +
      t.shape([...rock, [px + wide, H + 8, 1], [px - wide, H + 8, 1]], phobos ? "clay" : "tire", 1.3, 0) +
      [
        [-0.36, 26, 10],
        [-0.12, 40, 7],
        [0.13, 24, 8],
        [0.36, 38, 11],
        [0.02, 18, 3.6],
      ]
        .map(([f, dy, r]) =>
          t.shape(
            sketch.ring(px + f * wide, bot + dy, r * 1.4, 10, r * 0.55),
            phobos ? "orange-back" : "metal",
            0.85,
            0,
          ),
        )
        .join("") +
      t.shape(
        [
          [px + 44, bot + 6, 1],
          [px + 47, bot - 6],
          [px + 56, bot - 9, 1],
          [px + 63, bot - 2],
          [px + 65, bot + 7, 1],
        ],
        phobos ? "clay" : "metal",
        1,
        0.2,
      ) +
      /* the squeezed distance scale */
      sceneLine(`M${L} ${top}V${bot}`, "art-page", 1.4) +
      [
        [1, "R"],
        [1.5, "1.5R"],
        [2, "2R"],
        [3, "3R"],
        [5, "5R"],
        [10, "10R"],
      ]
        .map(
          ([r, name]) =>
            soft(`M${L} ${Y(r).toFixed(1)}H${r === 1 ? L + 8 : W - 10}`, "art-page", 1, "", 0.24) +
            say(L - 6, Y(r) + 4, name, "art-page", "end"),
        )
        .join("") +
      sceneLine(`M${L} ${top}H${W - 10}`, "art-yellow", 1.6, "4 4") +
      sceneText(L - 6, top + 5, "∞", "art-yellow", "end", 14, "") +
      say(L + 4, top - 8, "gone for good", "art-yellow") +
      say(W - 12, top - 8, "squeezed scale", "art-page", "end") +
      (F.back
        ? scenePart(
            "high",
            sceneLine(`M${L} ${Y(F.rmax).toFixed(1)}H${W - 10}`, "art-coral", 1.6) +
              sceneText(W - 12, Y(F.rmax) - 6, `highest: ${fmtNum(F.rmax)}R`, "art-coral", "end", 0, "art-night"),
            true,
          )
        : "") +
      scenePart("dots") +
      sceneAt(
        px - 13,
        bot + 1,
        scenePart("stand", A.astronaut("stand"), true) + scenePart("toss", A.astronaut("toss")),
      ) +
      scenePart(
        "pebble",
        t.shape(
          [
            [-4, -2.4],
            [0, -4.4, 1],
            [4, -2],
            [3.6, 2.6, 1],
            [-1, 4],
            [-4.4, 1.6, 1],
          ],
          "yellow",
          1,
          0.2,
        ),
      ) +
      scenePart("words")
    );
  }
  if (m.kind === 2) {
    const { sc, cx, cy } = G,
      rp = m.R / m.r,
      earth = m.b === SPACE_EARTH,
      up = `target orbit, ${m.o.ht.replace("about ", "")} up`;
    return (
      A.window(t, W, H, "night", 46) +
      A.globe(t, earth ? "Earth" : "Moon", cx, cy, rp * sc) +
      (rp * sc > 40
        ? sceneText(cx, cy + 4, m.b.Name, "art-pen", "middle", 0, earth ? "art-blue" : "art-cream")
        : sceneText(cx, cy + rp * sc + 16, m.b.Name, "art-page", "middle", 0, "art-night")) +
      `<circle cx="${cx}" cy="${cy}" r="${sc.toFixed(1)}" fill="none" stroke="var(--art-yellow)" stroke-width="1.5" stroke-dasharray="5 4"/>` +
      sceneText(cx, cy + sc + 17, up, "art-yellow", "middle", 0, "art-night") +
      scenePart("path") +
      (pre
        ? sceneArrow(cx - 24, cy - sc, cx - 54, cy - sc, "art-page", 2.4) +
          sceneText(cx - 39, cy - sc - 9, "v = ?", "art-page", "middle", 0, "art-night")
        : "") +
      scenePart("sat", `<g transform="scale(.92)">${A.satellite(m.o.short)}</g>`) +
      scenePart(
        "boom",
        t.shape(
          Array.from({ length: 16 }, (_, i) => {
            const a = (i * Math.PI) / 8,
              r = i % 2 ? 7 : 14;
            return [r * Math.cos(a), r * Math.sin(a), 1];
          }),
          "orange",
          1.1,
          0,
        ) + t.fill(sketch.ring(0, 0, 5, 8), "yellow", 0),
        true,
      ) +
      scenePart("words")
    );
  }
  /* mission 3: the planet turns, the dish looks straight up, the satellite has to keep pace */
  const { sc, cx, cy, big, Rp } = G,
    a = (15 * Math.PI) / 180,
    r = big + 5;
  return (
    A.window(t, W, H, "night", 46) +
    /* the piece of sky the dish can see */
    scenePart(
      "view",
      `<path d="M0 0L${(-r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}Z" fill="var(--art-yellow)" opacity=".34"/>`,
    ) +
    (c
      ? `<circle cx="${cx}" cy="${cy}" r="${(c.r * sc).toFixed(1)}" fill="none" stroke="var(--art-page)" stroke-width="1.3" opacity=".7"/>`
      : "") +
    scenePart(
      "right",
      `<circle cx="${cx}" cy="${cy}" r="${(m.r0 * sc).toFixed(1)}" fill="none" stroke="var(--art-leaf)" stroke-width="1.7" stroke-dasharray="5 4"/>` +
        sceneText(
          Math.min(cx + m.r0 * sc * 0.707 + 6, W - 118),
          Math.min(cy + m.r0 * sc * 0.707 + 14, H - 8),
          "stationary orbit",
          "art-leaf",
          "start",
          0,
          "art-night",
        ),
      true,
    ) +
    scenePart("beam") +
    scenePart("planet", A.pole(m.s.name, Math.max(Rp, 5))) +
    scenePart("dish", `<g transform="scale(${Rp > 20 ? 1 : 0.8})">${A.dish()}</g>`) +
    sceneText(12, H - 10, `${m.s.Name} from above`, "art-page", "start", 0, "art-night") +
    scenePart("sat", `<g transform="scale(.92)">${A.satellite("")}</g>`, !c) +
    scenePart("words")
  );
}
function spaceAnimation(t, F, m) {
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    pre = GAME.state === "pick",
    /* drawn again when it starts, because the scale then only has to fit the choice you made */
    S = openScene((W, H) => spaceScene(W, H, m, F, c, pre), pre ? "pick" : "play");
  if (!S) return;
  const { W, H } = S,
    ended = t >= F.tEnd - 1e-9 && !pre,
    tt = pre ? 0 : Math.min(t, F.tEnd),
    sp = "\u00a0\u00a0 ",
    say = (y, s, tone, bold) => sceneText(12, y, s, tone, "start", bold),
    right = (y, s, tone = "muted", bold) => sceneText(W - 12, y, s, tone, "end", bold),
    result = (s) => (ended ? say(50, s, F.hit ? "good" : "bad", 12) : "");
  const G = spaceStage(W, H, m, F, c, pre);
  if (m.kind === 0) {
    const { ax, Y } = G,
      y = F.y(tt),
      flying = !pre && !ended && tt > 0;
    S.show("lines", !pre);
    S.show("peak", !pre && tt >= F.tApex);
    for (let i = 0; i < 13; i++) S.show(`dot${i}`, !pre && ((i + 1) * F.tEnd) / 14 < tt);
    S.show("stand", !flying);
    S.show("jump", flying);
    S.move("stand", ax, Y(y));
    S.move("jump", ax, Y(y));
    S.show("dust", ended || (flying && tt < 0.07 * F.tEnd));
    S.move("dust", ax, Y(0));
    S.fill(
      "words",
      say(18, `t = ${tt.toFixed(1)} s${sp}height = ${y.toFixed(2)} m`) +
        right(18, m.b.Name) +
        (c && !pre ? say(34, `you said: ${c.t}`, "accent") + right(34, `g = ${fmtNum(m.g)} m/s²`) : "") +
        result(F.hit ? "Spot on" : `Off by ${fmtNum(F.miss)} m`),
    );
    return;
  }
  if (m.kind === 1) {
    const { px, Y } = G,
      p = pre ? { r: 1, v: 0 } : F.at(tt),
      /* it leaves the hand, 36 pixels up, and comes back down to the ground */
      hand = pre ? 38 : Math.max(0, 38 * (1 - tt / (F.tEnd * 0.05))),
      rising = pre || tt < F.tEnd * 0.12;
    S.show("toss", rising);
    S.show("stand", !rising);
    S.move(
      "pebble",
      px + (pre ? 0 : 8 * Math.min(1, tt / (F.tEnd * 0.05))),
      Y(p.r) - hand - (hand ? 0 : 2),
      40 * tt * (6 / F.tEnd),
    );
    let dots = "";
    if (!pre)
      for (let i = 1; i < 24; i++) {
        const q = F.at((tt * i) / 24);
        dots += `<circle cx="${(px + 22).toFixed(1)}" cy="${Y(q.r).toFixed(1)}" r="1.8" fill="var(--art-page)"/>`;
      }
    S.fill("dots", dots);
    if (F.back) S.show("high", ended);
    const dist = (p.r - 1) * m.R,
      now = Math.abs(p.v) * m.ve;
    S.fill(
      "words",
      say(18, `t = ${spaceTime(tt)}`) +
        say(
          34,
          `height = ${dist >= 1000 ? fmtNum(dist / 1000) + " km" : fmtNum(dist) + " m"}${sp}v = ${fmtNum(now)} m/s`,
        ) +
        (c && !pre ? right(18, `tossed at ${c.t}`, "accent") : "") +
        result(F.hit ? "Gone for good" : F.back ? "It fell back" : `Escaped, ${fmtNum(F.vinf)} m/s to spare`),
    );
    return;
  }
  if (m.kind === 2) {
    const { P } = G,
      crash = ended && F.kind === "crash";
    let p = { x: 0, y: 1 };
    if (!pre) {
      p = F.at(tt);
      const now = tt / F.T0,
        step = Math.max(1, Math.floor(F.o.pts.length / 220)),
        pts = F.o.pts.filter((q, i) => q.t <= now && i % step === 0).concat([p]);
      S.fill(
        "path",
        sceneLine(
          "M" +
            pts
              .map((q) =>
                P(q.x, q.y)
                  .map((v) => v.toFixed(1))
                  .join(" "),
              )
              .join("L"),
          "art-page",
          2,
        ),
      );
    }
    const [x, y] = P(p.x, p.y),
      r = Math.hypot(p.x, p.y);
    S.show("sat", !crash);
    S.move("sat", x, y, 90 - (Math.atan2(p.y, p.x) * 180) / Math.PI);
    S.show("boom", crash);
    if (crash) S.move("boom", x, y);
    S.fill(
      "words",
      say(18, `t = ${spaceTime(tt)}${sp}height = ${numberText(Math.max(0, ((r - m.R / m.r) * m.r) / 1000))} km`) +
        (c && !pre
          ? say(34, `sent: ${c.t}`, "accent") + right(34, m.o.short === "orbiter" ? "lunar orbiter" : m.o.short)
          : "") +
        result(
          F.kind === "circle"
            ? "Circular orbit"
            : F.kind === "crash"
              ? "Crashed"
              : F.kind === "escape"
                ? "Escaped"
                : `Ellipse, up to ${numberText((F.apo - m.R) / 1000)} km`,
        ),
    );
    return;
  }
  const { cx, cy, Rp, P } = G,
    turned = pre ? 0 : F.wp * tt,
    deg = (turned * 180) / Math.PI,
    lim = (15 * Math.PI) / 180;
  S.move("view", cx, cy, -deg);
  S.move("planet", cx, cy, -deg);
  const [dx, dy] = P(Math.max(m.R, 5 / G.sc), Math.PI / 2 + turned);
  S.move("dish", dx, dy, -deg);
  S.show("right", ended);
  let locked = true;
  if (c) {
    const a = Math.PI / 2 + (pre ? 0 : F.ws * tt),
      [x, y] = P(c.r, a);
    locked = pre || Math.abs(F.drift(tt)) <= lim;
    S.move("sat", x, y, 90 - (a * 180) / Math.PI);
    /* the signal, as long as the dish can see the satellite */
    S.fill(
      "beam",
      locked && !pre
        ? sceneLine(`M${dx.toFixed(1)} ${dy.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`, "art-leaf", 2, "2 5")
        : "",
    );
  }
  const dd = c && !pre ? (F.drift(tt) * 180) / Math.PI : 0,
    wrap = ((((dd + 180) % 360) + 360) % 360) - 180;
  S.fill(
    "words",
    say(18, `t = ${spaceTime(tt)}${sp}${m.s.Name} turned ${(turned / (2 * Math.PI)).toFixed(2)} times`) +
      (c && !pre
        ? say(34, `sent: r = ${c.t}`, "accent") +
          sceneText(
            W - 12,
            SPACE_TOP + 17,
            locked ? `signal locked, drift ${Math.abs(wrap) < 0.5 ? "0" : Math.round(wrap)}°` : "signal lost",
            locked ? "art-leaf" : "art-coral",
            "end",
            0,
            "art-night",
          )
        : "") +
      result(F.hit ? "Parked over the dish" : F.dw > 0 ? "Ran ahead of the dish" : "Fell behind the dish"),
  );
}
TOYS.space.game = {
  title: "Run the space center",
  intro: "Every mission uses real numbers for real worlds, and gravity follows Newton's law exactly.",
  names: SPACE_MISSIONS,
  make: spaceNewMission,
  ms: (m) => (m.kind === 0 ? 4200 : m.kind === 1 ? 5200 : 5600),
  sim: (m) => spacePhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  draw: spaceAnimation,
  outcome: (F, m) => {
    const c = m.choices[GAME.pick == null ? 0 : GAME.pick];
    if (m.kind === 0)
      return F.hit
        ? `You rose ${fmtNum(m.h)} m off ${m.b.name}, just as you said.`
        : `You rose ${fmtNum(m.h)} m off ${m.b.name}, not ${c.t}.`;
    if (m.kind === 1) {
      if (F.hit) return `At ${c.t} the pebble kept slowing down but never stopped, and it never came back.`;
      if (F.back)
        return `The pebble rose to ${fmtNum(F.rmax)} times the radius from the center, then fell back after ${spaceTime(F.tEnd)}.`;
      return `It escaped, but far away it still had ${fmtNum(F.vinf)} m/s left over. Escape speed is the slowest toss that never comes back, ${fmtNum(m.ve)} m/s.`;
    }
    if (m.kind === 2) {
      if (F.hit) return `It circled ${m.b.name} at a steady height, once every ${spaceTime(m.T)}.`;
      if (F.kind === "crash") return `Too slow: gravity pulled it down and it crashed into ${m.b.name}.`;
      if (F.kind === "escape") return `Too fast: that's escape speed, so it flew off and left ${m.b.name} behind.`;
      return `Too fast for a circle: it swung out into an ellipse, as high as ${numberText((F.apo - m.R) / 1000)} km.`;
    }
    if (F.hit) return `It went around in exactly ${m.s.Th} h and stayed over the dish the whole time.`;
    return F.dw > 0
      ? `That orbit is too low, so it goes around faster than ${m.s.name} turns and ran ahead of the dish after ${spaceTime(F.tLost)}.`
      : `That orbit is too high, so it goes around slower than ${m.s.name} turns and fell behind the dish after ${spaceTime(F.tLost)}.`;
  },
  right: "Mission accomplished!",
  go: "Fly the mission",
  pickFirst: "Pick an answer to fly",
  again: "Fly again with new numbers",
  cvLabel: "Space mission",
  notReadyTitle: "The space center isn't built yet",
  notReady:
    "Each plant in your garden that blooms adds a part to the space center. Bloom all seven to fly the missions.",
};
