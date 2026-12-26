/* Swiping sideways to the next or previous chapter, section, equation sheet or garden, on a touch screen.
   Left goes forward and right goes back, to the same pages as the buttons and the chapter numbers, which all still work.
   Where a swipe leads is in swipeTo. How far or how fast it has to be is in SWIPE.
   On an iPhone, a swipe that starts at the very left of the screen goes up one level instead: section, chapter, all chapters, and
   there it stops (upTo). Android keeps that side for its own Back. */
"use strict";

const SWIPE = {
  edge: 24 /* px. A swipe that starts this close to the left side of the screen goes up one level (or is the phone's own Back) */,
  start: 8 /* px. The finger has moved this far before we decide between scrolling and swiping */,
  slant: 1.5 /* it's a swipe only when it goes at least this many times more sideways than up or down */,
  far: 0.2 /* of the screen's width: a slow swipe turns the page from here on */,
  flick: 40 /* px. A quick flick turns the page from here on */,
  speed: 0.3 /* px per ms: how fast a flick is */,
  wait: 500 /* ms. A finger that rests this long before it moves is selecting text, not swiping */,
};

/* Where a swipe leads from the page on screen: {back, next}, each {href, label, ch} or null at either end of the book.
   Null for a page that doesn't swipe: menus, the whole garden, a review or its summary, minigames, calculator, book, About. */
function swipeTo(h = location.hash) {
  const m = h.match(/^#ch(\d+)(?:\/(equations|review|\d+\.\d+))?$/);
  if (!m) return null;
  const n = +m[1],
    sub = m[2] || "",
    failed = main.querySelector(".note.err"); /* a chapter that didn't load: a swipe can still leave it */
  if (n !== CH && !failed) return null;
  if (sub === "review" && !failed && !main.querySelector("button.pot")) return null;
  const chs = CHAPTERS.map((c) => c[0]).filter(
    (k) => bookOf(k) === bookOf(n) && isShown(k) && !(READY_V && READY_V[k] === false),
  );
  const chapter = (k, page) => (k ? { href: `#ch${k}${page ? "/" + page : ""}`, label: "Ch " + cn(k), ch: k } : null);
  const before = chs.filter((k) => k < n).pop(),
    after = chs.find((k) => k > n);
  if (!/^\d/.test(sub)) return { back: chapter(before, sub), next: chapter(after, sub) };
  /* sections: before the first one is the chapter's own page, after the last one the next chapter's page */
  const i = n === CH ? S.findIndex((s) => s.num === sub) : -1;
  if (i < 0) return null;
  const section = (s) => ({ href: `#ch${n}/${s.num}`, label: s.num, ch: n });
  return {
    back: i > 0 ? section(S[i - 1]) : chapter(n),
    next: i < S.length - 1 ? section(S[i + 1]) : chapter(after),
  };
}
/* One level up from the page on screen, the same as tapping its tab again (tabUp in js/core/router.js). In a review that is its
   garden, with the spot saved. Null on the four pages at the top. */
function upTo(h = location.hash) {
  const up = (href, label, more) => ({ back: { href, label, up: true, ...more }, next: null });
  if (sideTrip(h)) {
    const from = CAMEFROM || (h.startsWith("#read") ? h.split(":")[0] : "#chapters");
    return up(from, "Back", { stay: from.split(":")[0] === h.split(":")[0] });
  }
  const m = h.match(/^#ch(\d+)(?:\/(.+))?$/),
    sub = (m && m[2]) || "";
  if (!m && !h.startsWith("#read")) return null;
  if (sub === "review" && +m[1] === CH && SESS && !main.querySelector("button.pot,.note.err"))
    return up(h, "↑ Garden", { draw: leaveReview });
  const tab = !m || !sub || /^\d/.test(sub) ? "learn" : sub === "equations" ? "equations" : "review",
    href = tabUp(tab, h),
    to = href.match(/^#(ch|read\/)(\d+)(\/review)?$/);
  if (to) return up(href, to[3] ? "↑ Garden" : "↑ Ch " + cn(+to[2]), to[1] === "ch" ? { ch: +to[2] } : {});
  return up(href, { "#chapters": "↑ Chapters", "#read": "↑ Book" }[href] || "↑ All");
}
function pauseReview() {
  if (SESS.done) SESS = null;
  else {
    SESS.paused = true;
    saveSess();
  }
  GSEL = -1;
}
/* The page to show after the iPhone's own Back (way -1) or Forward (1) from page h: one level up, or the next page. At the top it
   stays where it is. If a swipe from the side was already handled here a moment ago, this is the same finger, so it counts once. */
let LASTEDGE = 0;
function pageInstead(way, h) {
  if (performance.now() - LASTEDGE < 1200) return h;
  const to = way < 0 ? (upTo(h) || {}).back : (swipeTo(h) || {}).next;
  if (to && to.draw) pauseReview();
  return to ? to.href : h;
}
function leaveReview() {
  pauseReview();
  renderGarden();
  typeset(main);
  window.scrollTo(0, 0);
}
/* gets the next page's files on their way while the finger is still moving. Done once the page can be drawn without waiting */
function swipeReady(to) {
  if (!to.ch) return Promise.resolve();
  const garden = to.href.endsWith("/review");
  return Promise.all([fetchChapter(to.ch), garden ? CODE.toy(to.ch) : 0]).catch(() => {});
}

/* DRAG is the finger that is down: where it started and, once it is a swipe, the parts of the page that move with it.
   TURNING is 1 or -1 from the moment a swipe turns the page until the new one is drawn, otherwise 0. */
let DRAG = null,
  TURNING = 0,
  TURNUP = false; /* whether that swipe goes up one level */
const stillPage = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/* everything on the page moves, except the row of chapter numbers when only the chapter changes */
const swipeParts = (up) => [...main.children].filter((e) => up || !e.matches(".chswitch"));

/* a wide equation or table and the row of chapter numbers scroll sideways themselves, so a swipe that starts there stays there */
function scrollsSideways(el) {
  for (let e = el; e && e !== main && e !== document.body; e = e.parentElement) {
    if (e.matches(".chswitch,input,textarea,select")) return true;
    if (e.scrollWidth > e.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(e).overflowX)) return true;
  }
  return false;
}
function swipeDown(e) {
  /* a second finger is a pinch, not a swipe. (Or the page was drawn again under the finger, and its touchend never came) */
  if (DRAG) dropPage();
  if (e.touches.length !== 1 || TURNING || (window.visualViewport && visualViewport.scale > 1.05)) return;
  const f = e.touches[0],
    el = e.target,
    up = f.clientX < SWIPE.edge;
  if (document.querySelector("dialog[open]") || String(getSelection()) !== "" || (up && !OWNBACK)) return;
  if (!up && !(main.contains(el) || el === document.body || el === document.documentElement)) return;
  if (!up && scrollsSideways(el)) return;
  DRAG = {
    up,
    right: f.clientX > innerWidth - SWIPE.edge,
    x: f.clientX,
    y: f.clientY,
    dx: 0,
    dy: 0,
    t: e.timeStamp,
    path: [],
    parts: null,
    to: null,
  };
}
function swipeMove(e) {
  const d = DRAG;
  if (!d) return;
  d.dx = e.touches[0].clientX - d.x;
  d.dy = e.touches[0].clientY - d.y;
  if (!d.parts) {
    if (Math.hypot(d.dx, d.dy) < SWIPE.start) return;
    const sideways = Math.abs(d.dx) >= SWIPE.slant * Math.abs(d.dy);
    /* not cancelable means the page is already scrolling */
    if (!sideways || !e.cancelable || e.timeStamp - d.t > SWIPE.wait || !(d.to = d.up ? upTo() : swipeTo())) {
      DRAG = null;
      return;
    }
    d.from = location.hash;
    d.parts = swipeParts(d.up);
    d.parts.forEach((p) => p.getAnimations().forEach((a) => a.cancel()));
    main.classList.add("swiping");
  }
  e.preventDefault(); /* no scrolling up and down during a swipe */
  d.path.push([e.timeStamp, d.dx]);
  while (d.path.length > 2 && e.timeStamp - d.path[0][0] > 100) d.path.shift();
  const to = d.dx < 0 ? d.to.next : d.to.back;
  if (to && !to.ready) to.ready = swipeReady(to);
  /* past the first or last page there is nothing, so the page only gives a little */
  movePage(d.parts, to ? d.dx : Math.sign(d.dx) * Math.min(28, Math.abs(d.dx) * 0.2));
  swipeSign(to, d.dx);
}
function movePage(parts, x) {
  if (stillPage()) return;
  for (const p of parts) {
    p.style.transform = x ? `translateX(${x}px)` : "";
    p.style.opacity = x ? 1 - Math.min(0.5, (0.6 * Math.abs(x)) / innerWidth) : "";
  }
}
/* the little sign at the side that says where the swipe leads. It fills with color once letting go would turn the page */
function swipeSign(to, dx) {
  let s = document.getElementById("swipeto");
  if (!to) {
    if (s) s.remove();
    return;
  }
  if (!s) {
    s = document.createElement("div");
    s.id = "swipeto";
    s.className = "swipeto";
    s.setAttribute("aria-hidden", "true");
    document.body.appendChild(s);
  }
  const box = main.getBoundingClientRect(),
    side = (dx < 0 ? innerWidth - box.right : box.left) + 10 + "px";
  s.textContent = to.label;
  s.style.right = dx < 0 ? side : "";
  s.style.left = dx < 0 ? "" : side;
  s.style.opacity = Math.min(1, Math.abs(dx) / (SWIPE.far * innerWidth));
  s.classList.toggle("on", Math.abs(dx) >= SWIPE.far * innerWidth);
}
function swipeUp(e) {
  const d = DRAG;
  if (!d) return;
  if (!d.parts) {
    DRAG = null;
    return;
  }
  const to = d.dx < 0 ? d.to.next : d.to.back,
    way = Math.sign(d.dx),
    [t0, x0] = d.path[0],
    speed = (way * (d.dx - x0)) / Math.max(1, e.timeStamp - t0); /* below 0 when the finger was on its way back */
  const far = Math.abs(d.dx) >= SWIPE.far * innerWidth && speed > -0.2,
    flick = Math.abs(d.dx) >= SWIPE.flick && speed >= SWIPE.speed;
  if (to && (far || flick) && Math.abs(d.dx) > Math.abs(d.dy) && location.hash === d.from) turnPage(d, to, way);
  else dropPage();
}
/* the swipe was too short, or something else took over: everything goes back to where it was */
function dropPage() {
  const d = DRAG;
  DRAG = null;
  swipeSign(null);
  if (!d || !d.parts) return;
  slide(
    d.parts,
    d.parts.map((p) => ({ transform: p.style.transform || "none", opacity: p.style.opacity || 1 })),
    { transform: "none", opacity: 1 },
    180,
  ).then(() => DRAG || TURNING || main.classList.remove("swiping"));
  movePage(d.parts, 0);
}
function slide(parts, from, to, ms) {
  if (stillPage()) return Promise.resolve();
  return Promise.all(
    parts.map((p, i) => p.animate([from[i] || from, to], { duration: ms, easing: "ease-out", fill: "none" }).finished),
  ).catch(() => {});
}
async function turnPage(d, to, way) {
  if (d.up || d.right) LASTEDGE = performance.now();
  if (to.stay) {
    /* back from a figure to the reading spot on the same page */
    dropPage();
    location.replace(to.href);
    return;
  }
  DRAG = null;
  TURNING = way;
  TURNUP = !!to.up;
  swipeSign(null);
  markChip(to.href.slice(1)); /* the number row shows the new chapter right away */
  const x = way * innerWidth * 0.45,
    from = d.parts.map((p) => ({ transform: p.style.transform || "none", opacity: p.style.opacity || 1 }));
  const out = slide(d.parts, from, { transform: `translateX(${x}px)`, opacity: 0 }, 120);
  if (!stillPage())
    for (const p of d.parts) {
      p.style.transform = `translateX(${x}px)`;
      p.style.opacity = 0;
    }
  await out;
  await Promise.race([to.ready, new Promise((r) => setTimeout(r, 400))]);
  /* a tab or the phone's back swipe got there first */
  if (location.hash !== d.from) return pageTurned();
  if (to.draw) {
    to.draw();
    return pageTurned();
  }
  /* a review left open in that chapter waits as paused, so the swipe leads to its garden and not into a question */
  const kept = CHMEM[to.ch];
  if (to.href.endsWith("/review") && kept && kept.SESS && !kept.SESS.done) kept.SESS.paused = true;
  RESTORE = TURNUP; /* up a level, the page is where it was left */
  /* no history for a swipe: the Back button of a browser then leaves the row of pages that was swiped through */
  location.replace(to.href);
  /* on a slow connection the old page is already out of sight, so say what's going on. The new page then shows without sliding */
  setTimeout(() => {
    if (!TURNING) return;
    TURNING = 0;
    main.classList.remove("swiping");
    if (d.parts.some((p) => p.isConnected)) main.innerHTML = `<p class="muted">Loading…</p>`;
  }, 300);
}
/* route in js/core/router.js calls this each time it has drawn a page. After a swipe the new page slides in from the other side */
function pageTurned() {
  /* listening to a moving finger costs a little on every scroll, so only pages that swipe do it */
  const on = OWNBACK || /^#ch\d+(\/(equations|review|\d+\.\d+))?$/.test(location.hash);
  document[on ? "addEventListener" : "removeEventListener"]("touchmove", swipeMove, { passive: false });
  if (!TURNING) return;
  const x = -TURNING * innerWidth * 0.3;
  TURNING = 0;
  const parts = swipeParts(TURNUP);
  movePage(parts, 0);
  slide(parts, { transform: `translateX(${x}px)`, opacity: 0 }, { transform: "none", opacity: 1 }, 200).then(
    () => DRAG || TURNING || main.classList.remove("swiping"),
  );
}
document.addEventListener("touchstart", swipeDown, { passive: true });
document.addEventListener("touchend", swipeUp, { passive: true });
document.addEventListener("touchcancel", dropPage, { passive: true });
