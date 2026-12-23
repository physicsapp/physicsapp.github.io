/* The chapter list, file names and web addresses, and CHAPTER_EXTRAS: each chapter's toy, search hint and equation order.
   To give a chapter a toy, set toy:"..." here and add a file in js/toys/. */
"use strict";

let D = null,
  S = [];
const main = document.getElementById("main");
const crumb = document.getElementById("crumb");
const G = 9.8;
/* OpenStax page names follow the section number and title, like 3-1-position-displacement-and-average-velocity */
const slug = (s) =>
  s.num.replace(".", "-") +
  "-" +
  s.title
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
/* Physics 2 (University Physics Volume 2) chapters use ids above P2 inside the app: Volume 2 Chapter 5 is 105.
   cn(n) is the chapter number students see. Its files are book2/chNN.json and notes2/chNN.txt. */
const P2 = 100;
const bookOf = (n) => (n > P2 ? 2 : 1);
const cn = (n) => (n > P2 ? n - P2 : n);
/* the chapters students can see: Physics 2 only when settings.txt says "Physics 2: on" */
const shownChs = () => CHAPTERS.filter((c) => P2ON || c[0] <= P2);
const isShown = (n) => shownChs().some((c) => c[0] === n);
const volUrl = (b) => "https://openstax.org/details/books/university-physics-volume-" + b;
/* The one credit line under every page with book content. OpenStax asks for this wording, with the address written out,
   on every page view. All other credits (authors, license, changes, constants) are on the About page, js/pages/about.js. */
const introUrl = (b) => `https://openstax.org/books/university-physics-volume-${b}/pages/1-introduction`;
const bookLine = (b) =>
  `<p class="attrib">Access for free at <a href="${introUrl(b)}" target="_blank" rel="noopener">${introUrl(b)}</a></p>`;
const bookFile = (n) => `${n > P2 ? "book2" : "book"}/ch${pad2(cn(n))}.json`;
const notesFile = (n) => `${n > P2 ? "notes2" : "notes"}/ch${pad2(cn(n))}.txt`;
const bookUrl = (i) => "https://openstax.org/books/university-physics-volume-" + bookOf(CH) + "/pages/" + slug(S[i]);
/* A chapter appears in the menu as soon as book/chNN.json is on the site. notes/chNN.txt adds its summaries and review items. */
const CHAPTERS = [
  [1, "Units and Measurement"],
  [2, "Vectors"],
  [3, "Motion Along a Straight Line"],
  [4, "Motion in Two and Three Dimensions"],
  [5, "Newton’s Laws of Motion"],
  [6, "Applications of Newton’s Laws"],
  [7, "Work and Kinetic Energy"],
  [8, "Potential Energy and Conservation of Energy"],
  [9, "Linear Momentum and Collisions"],
  [10, "Fixed Axis Rotation"],
  [11, "Angular Momentum"],
  [12, "Static Equilibrium and Elasticity"],
  [13, "Gravitation"],
  [14, "Fluid Mechanics"],
  [15, "Oscillations"],
  [105, "Electric Charges and Fields"],
  [106, "Gauss’s Law"],
  [107, "Electric Potential"],
  [108, "Capacitance"],
  [109, "Current and Resistance"],
  [110, "Direct Current Circuits"],
  [111, "Magnetic Forces and Fields"],
  [112, "Sources of Magnetic Fields"],
  [113, "Electromagnetic Induction"],
  [114, "Inductance"],
  [115, "Alternating Current Circuits"],
  [116, "Electromagnetic Waves"],
];
/* the book shown in the chapter menu and pickers: 1 or 2, saved as fb:book */
let BOOKSEL = store("book") === 2 ? 2 : 1;
function setBook(b) {
  BOOKSEL = b === 2 ? 2 : 1;
  store("book", BOOKSEL);
}
const BOOKS = [
  [1, "Physics 1"],
  [2, "Physics 2"],
];
/* the Physics 1 / Physics 2 switch, only when Physics 2 is on; "to" is where it goes after switching (chapters, equations, review) */
function bookSwitch(to) {
  if (!P2ON) return "";
  return `<nav class="seg bookswitch" aria-label="Book">${BOOKS.map(([b, l]) => `<a href="#book${b}${to ? "/" + to : ""}"${b === BOOKSEL ? ` aria-current="page"` : ""}>${l}</a>`).join("")}</nav>`;
}
const pad2 = (n) => String(n).padStart(2, "0");
let CH = 0;
const H = (r) => "#ch" + (CH || lastCh()) + (r ? "/" + r : "");
function lastCh() {
  const n = +store("last-chapter");
  return isShown(n) ? n : 3;
}
/* chapter extras: which section each key equation belongs to, the hero graph, the search hint, and the toy built from blooms */
const CHAPTER_EXTRAS = {
  3: {
    eqSec: [
      "3.1",
      "3.1",
      "3.1",
      "3.2",
      "3.1",
      "3.2",
      "3.3",
      "3.3",
      "3.4",
      "3.4",
      "3.4",
      "3.4",
      "3.4",
      "3.5",
      "3.5",
      "3.5",
      "3.6",
      "3.6",
    ],
    hero: () => heroGraph(),
    eqHint: "Search, for example “free fall” or “average”",
    toy: "rocket",
  },
  1: { eqSec: ["1.6"], eqHint: "Search, for example “uncertainty”", toy: "probe" },
  2: {
    eqSec: [
      "2.1",
      "2.1",
      "2.1",
      "2.1",
      "2.1",
      "2.1",
      "2.2",
      "2.2",
      "2.2",
      "2.2",
      "2.2",
      "2.2",
      "2.2",
      "2.2",
      "2.2",
      "2.3",
      "2.3",
      "2.3",
      "2.3",
      "2.3",
      "2.4",
      "2.4",
      "2.4",
      "2.4",
      "2.4",
      "2.4",
      "2.4",
      "2.4",
      "2.4",
      "2.4",
      "2.4",
    ],
    eqHint: "Search, for example “dot product” or “magnitude”",
    toy: "sail",
  },
  4: {
    eqSec: [
      "4.1",
      "4.1",
      "4.1",
      "4.1",
      "4.1",
      "4.1",
      "4.2",
      "4.2",
      "4.2",
      "4.3",
      "4.3",
      "4.3",
      "4.4",
      "4.4",
      "4.4",
      "4.4",
      "4.4",
      "4.4",
      "4.5",
      "4.5",
      "4.5",
      "4.5",
    ],
    eqHint: "Search, for example “range” or “centripetal”",
    toy: "catapult",
  },
  5: {
    eqSec: ["5.1", "5.2", "5.3", "5.3", "5.3", "5.3", "5.4", "5.4", "5.5", "5.6", "5.6", "5.6", "5.6", "5.6"],
    toy: "elevator",
    eqHint: "Search, for example “weight” or “second law”",
  },
  6: {
    eqSec: ["6.2", "6.2", "6.3", "6.3", "6.4", "6.4"],
    toy: "race",
    eqHint: "Search, for example “friction” or “drag”",
  },
  7: {
    eqSec: ["7.1", "7.1", "7.1", "7.1", "7.1", "7.2", "7.3", "7.4", "7.4"],
    toy: "curling",
    eqHint: "Search, for example “spring” or “power”",
  },
  8: {
    eqSec: ["8.1", "8.1", "8.1", "8.1", "8.2", "8.2", "8.2", "8.3"],
    toy: "coaster",
    eqHint: "Search, for example “spring” or “force”",
  },
  9: {
    eqSec: ["9.1", "9.2", "9.2", "9.2", "9.2", "9.3", "9.3", "9.5", "9.6", "9.6", "9.6", "9.6", "9.6", "9.6", "9.7"],
    toy: "billiards",
    eqHint: "Search, for example “impulse” or “rocket”",
  },
  10: {
    eqSec: [
      "10.1",
      "10.1",
      "10.1",
      "10.1",
      "10.1",
      "10.2",
      "10.2",
      "10.2",
      "10.2",
      "10.2",
      "10.3",
      "10.4",
      "10.4",
      "10.4",
      "10.5",
      "10.5",
      "10.5",
      "10.6",
      "10.6",
      "10.6",
      "10.7",
      "10.8",
      "10.8",
      "10.8",
      "10.8",
    ],
    toy: "ferris",
    eqHint: "Search, for example “torque” or “inertia”",
  },
  11: {
    eqSec: ["11.1", "11.1", "11.1", "11.1", "11.2", "11.2", "11.2", "11.2", "11.2", "11.3", "11.3", "11.4"],
    toy: "mgr",
    eqHint: "Search, for example “rolling” or “precession”",
  },
  12: { toy: "books", eqHint: "Search, for example “torque” or “stress”" },
  13: { toy: "space", eqHint: "Search, for example “orbit” or “escape”" },
  14: {
    eqSec: ["14.1", "14.1", "14.1", "14.1", "14.2", "14.3", "14.5", "14.5", "14.5", "14.6", "14.7", "14.7", "14.7"],
    toy: "yard",
    eqHint: "Search, for example “buoyant” or “Bernoulli”",
  },
  15: {
    eqSec: [
      "15.1",
      "15.1",
      "15.1",
      "15.1",
      "15.1",
      "15.1",
      "15.1",
      "15.1",
      "15.1",
      "15.1",
      "15.1",
      "15.2",
      "15.2",
      "15.3",
      "15.3",
      "15.3",
      "15.4",
      "15.4",
      "15.4",
      "15.4",
      "15.4",
      "15.4",
      "15.5",
      "15.5",
      "15.5",
      "15.5",
      "15.6",
      "15.6",
      "15.6",
    ],
    toy: "car",
    eqHint: "Search, for example “pendulum” or “energy”",
  },
};
const chapterExtras = () => CHAPTER_EXTRAS[CH] || {};
const eqSec = (j) => (D.keyEquations[j] || {}).sec || (chapterExtras().eqSec || [])[j] || "";
