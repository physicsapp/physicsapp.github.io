/* Fetches a chapter's book and notes files and makes it the current chapter. Also the "didn't load" message. */
"use strict";

/* ---------- chapter menu and loading ---------- */
const CACHE = {};
let SETUP = null;
/* sw.js can have news about a file before part 2 of the code is here to read it (workerNews in js/core/updates.js), so it waits */
if (navigator.serviceWorker)
  navigator.serviceWorker.addEventListener("message", (e) => CODE.pages.then(() => workerNews(e.data || {})).catch(() => {}));
/* chapters whose book file is on the site: checked once per visit */
let READY = null,
  READY_V = null;
function probeReady() {
  if (READY) return READY;
  READY = (async () => {
    /* a chapter saved on this phone is there; only the others are asked about */
    const have = typeof savedNames === "function" ? await savedNames("book").catch(() => new Set()) : new Set();
    const l = await Promise.all(
      shownChs().map(([n]) =>
        CACHE[n] || have.has(bookFile(n))
          ? [n, true]
          : fetch(bookFile(n), { method: "HEAD", cache: "no-cache" })
              .then((r) => [n, r.ok])
              .catch(() => [n, null]),
      ),
    );
    return (READY_V = Object.fromEntries(l));
  })();
  return READY;
}
function loadSetup() {
  if (SETUP) return SETUP;
  const soft = (u) =>
    getText(u) /* index.html already asked for these */
      .then((r) => (r.ok ? r.text() : null))
      .catch(() => null);
  SETUP = (
    SAVED ? Promise.resolve([SAVED.settings, SAVED.schedule]) : Promise.all([soft("settings.txt"), soft("schedule.txt")])
  ).then(([st, sc]) => applySetup(st, sc));
  return SETUP;
}
/* starts over from the app's own settings, then reads both files (null for one that isn't on the site). Runs again when they change */
function applySetup(st, sc) {
  Object.assign(CFG, CFG_START);
  for (const k of Object.keys(CHSET)) delete CHSET[k];
  CFG_ERRS = [];
  SCHED = {};
  P2ON = false;
  HAVE_SETTINGS = st != null;
  HAVE_SCHED = sc != null;
  if (HAVE_SETTINGS) parseSettings(st);
  if (HAVE_SCHED) parseSchedule(sc);
  if (!P2ON) {
    /* a phone that last had Physics 2 open goes to Physics 1, and its tabs forget the Physics 2 pages (progress stays saved) */
    if (BOOKSEL !== 1) setBook(1);
    for (const t of Object.keys(TABM)) if (+(String(TABM[t]).match(/^#ch(\d+)/) || [])[1] > P2) delete TABM[t];
    setTabLinks();
  }
  CFG_BASE = { ...CFG };
  if (CH) applyChCfg();
}
/* returns "ok", "missing" (no book file yet), or "error" (the site couldn't be reached) */
async function fetchChapter(n) {
  if (CACHE[n]) return "ok";
  let b, nt;
  try {
    [b, nt] = await Promise.all([getText(bookFile(n)), getText(notesFile(n)).catch(() => null)]);
  } catch (e) {
    return "error";
  }
  if (b.status === 404) return "missing";
  if (!b.ok) return "error";
  let d;
  try {
    d = await b.json();
  } catch (e) {
    CACHE[n] = {
      bad: `${bookFile(n)} has a mistake in it (${e.message}). A single backslash in that file breaks it; every backslash there must be doubled.`,
    };
    return "ok";
  }
  const secs = d.sections.map((x) => x.num);
  let r = {
    sum: {},
    items: [],
    eqs: {},
    exs: {},
    errs: [`${notesFile(n)} could not be loaded, so summaries and review items are missing.`],
  };
  const txt = nt && nt.ok ? await nt.text().catch(() => null) : null;
  if (CACHE[n]) return "ok";
  if (txt !== null) {
    const keepSecs = SECS;
    SECS = secs;
    try {
      r = parseNotes(txt);
    } finally {
      SECS = keepSecs;
    }
  }
  CACHE[n] = { D: d, secs, sum: r.sum, items: r.items, errs: r.errs, eqs: r.eqs || {}, exs: r.exs || {} };
  const meta = store("chapters") || {};
  meta[n] = { secs: secs.length };
  store("chapters", meta);
  return "ok";
}
/* While something loads, the page already on screen stays up, so a quick load doesn't flash. The message shows right away only
   when the screen is still empty (the app just opened), or after "empty" milliseconds, and after half a second on a slow
   connection. Returns a function to call once the load is over. */
function sayLoading(text, my, empty = 0) {
  const show = () => {
    if (my === ROUTE_N) main.innerHTML = `<p class="muted">${text}</p>`;
  };
  const wait = main.firstChild ? setTimeout(show, 500) : empty ? setTimeout(show, empty) : show();
  return () => clearTimeout(wait);
}
const CHMEM = {};
function useChapter(n) {
  if (CH === n) return;
  const c = CACHE[n],
    CH0 = CH;
  CH = n;
  D = c.D;
  S = D.sections;
  SECS = c.secs;
  SUMMARY = c.sum;
  ITEMS = c.items;
  NOTE_ERRS = c.errs;
  EQS = c.eqs || {};
  EXS = c.exs || {};
  if (CH0) CHMEM[CH0] = { SESS, GSEL, LP: GAME };
  PKEY = "progress-ch" + n;
  SKEY = "session-ch" + n;
  PROG = loadProg();
  const kept = CHMEM[n];
  if (kept) {
    SESS = kept.SESS;
    GSEL = kept.GSEL;
    GAME = kept.LP;
  } else {
    SESS = loadSess();
    GSEL = -1;
    GAME = { k: 0, m: null, pick: null, state: "pick", raf: 0 };
  }
  store("last-chapter", n);
  setBook(bookOf(n));
  applyChCfg();
  setTabLinks();
}
function setTabLinks() {
  const t = {
    learn: TABM.learn || (CH ? H("") : "#chapters"),
    equations: TABM.equations || "#equations",
    calc: TABM.calc || "#calc",
    review: TABM.review || "#review",
  };
  document.querySelectorAll(".tabs a").forEach((a) => {
    if (t[a.dataset.tab]) a.setAttribute("href", t[a.dataset.tab]);
  });
}
function chTitle(n) {
  const c = CHAPTERS.find((x) => x[0] === n);
  return c ? c[1] : "";
}
function chName(n) {
  return (n > P2 ? "Physics 2 Chapter " : "Chapter ") + cn(n);
}
const bookChs = () => CHAPTERS.filter((c) => bookOf(c[0]) === BOOKSEL);
function chStart(n) {
  if (!CFG.showDates || n > P2) return "";
  let best = null;
  for (const k of Object.keys(SCHED)) {
    if (k !== "ch" + n && !k.startsWith(n + ".")) continue;
    for (const d of SCHED[k]) if (!best || d.mo * 40 + d.dy < best.mo * 40 + best.dy) best = d;
  }
  return best ? `${WD[new Date(CFG.year, best.mo - 1, best.dy).getDay()]} ${best.mo}/${best.dy}` : "";
}
function chGrowth(n) {
  const p = store("progress-ch" + n),
    meta = (store("chapters") || {})[n];
  if (!p || !p.grow) return "";
  const b = Object.values(p.grow).filter((v) => v >= bloomFor(n)).length;
  if (meta && meta.secs)
    return b === meta.secs ? "Every plant in bloom" : b ? `${b} of ${meta.secs} plants in bloom` : "Garden started";
  return b ? plural(b, "plant") + " in bloom" : "Garden started";
}
function loadFail(what) {
  if (navigator.onLine === false) {
    main.innerHTML = `<p class="note err">You're offline, and this chapter (${esc(what)}) isn't saved on this phone yet. Open it once with a connection and it will work offline after that.</p>`;
    return;
  }
  main.innerHTML = `<p class="note err">The chapter content (${esc(what)}) didn't load. If you opened index.html straight from your computer, open it through a web address instead, such as GitHub Pages. Otherwise check your connection and reload.</p>`;
}
