/* Decides which page shows for each web address, runs the tab bar, and starts the app. Must load last. */
"use strict";

/* ---------- router ---------- */
/* Addresses: #book1 and #book2 switch between Physics 1 and Physics 2 (then show #chapters, or #book2/review shows #review).
   Physics 2 chapters are #ch105 to #ch116 (Volume 2 Chapter 5 is #ch105). While Physics 2 is off in settings.txt, all of these go to #chapters. #chapters is the menu, #equations and #review pick a chapter, #calc is the calculator (#solver goes there), #ch4 a chapter, #ch4/4.2 a section, #ch4/equations, #ch4/review, #ch3/launch.
   Older links like #learn and #sec-3-2 still work and are sent to the matching new address.
   The book reader: #read, #read/3, #read/3.2, #read/3/review, #read/3/problems (and :id after any of them to jump to a figure or problem). */
/* ---------- tab memory ----------
   Each tab remembers the last page shown in it (TABM, saved as fb:tabs). Tapping a different tab goes back to that page
   and puts back what it looked like: scroll position, open worked examples and answers, and search words (VIEW, per address,
   kept while the app is open). Tapping the tab you are already on goes up one level (tabUp): section to chapter to menu,
   minigame to garden to chapter picker, chapter equations to picker. */
const TABROOT = {
  learn: () => "#chapters",
  equations: () => "#equations",
  calc: () => "#calc",
  review: () => "#review",
};
function tabUp(t, h) {
  const rd = h.match(/^#read(?:\/(\d+)([^:]*))?/);
  if (rd && t === "learn") return !rd[1] ? "#chapters" : rd[2] ? "#read/" + rd[1] : "#read";
  const m = h.match(/^#ch(\d+)(?:\/(.+))?$/);
  if (!m) return TABROOT[t]();
  if (t === "learn") return m[2] && m[2] !== "about" ? "#ch" + m[1] : "#chapters";
  if (t === "review") return m[2] && m[2] !== "review" ? "#ch" + m[1] + "/review" : "#review";
  return TABROOT[t]();
}
let TABM = store("tabs") || {},
  CURTAB = "",
  LASTHASH = null,
  RESTORE = false;
const VIEW = {};
function setTab(t) {
  CURTAB = t;
  if (t) {
    TABM[t] = location.hash || "#chapters";
    store("tabs", TABM);
  }
  document.querySelectorAll(".tabs a").forEach((a) => {
    if (a.dataset.tab === t) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  setTabLinks();
}
function snapView() {
  if (LASTHASH == null) return;
  VIEW[LASTHASH] = {
    y: window.scrollY,
    open: [...main.querySelectorAll("details")].map((d) => d.open),
    q: [...main.querySelectorAll("input[type=search]")].map((i) => [i.id, i.value]),
  };
  LASTHASH = null;
}
function restoreView(h) {
  const v = VIEW[h];
  if (!v) {
    window.scrollTo(0, 0);
    return;
  }
  const ds = main.querySelectorAll("details");
  if (ds.length === v.open.length)
    ds.forEach((d, i) => {
      d.open = v.open[i];
    });
  v.q.forEach(([id, val]) => {
    const el = id && document.getElementById(id);
    if (el && val) {
      el.value = val;
      el.dispatchEvent(new Event("input"));
    }
  });
  /* math and search results change the page height for a moment, so try the scroll a few times unless the student moves first */
  let moved = false;
  const stop = () => {
    moved = true;
  };
  ["wheel", "touchstart", "keydown"].forEach((e) => window.addEventListener(e, stop, { once: true, passive: true }));
  [0, 120, 350, 800, 1400].forEach((ms) =>
    setTimeout(() => {
      if (!moved && LASTHASH === h) window.scrollTo(0, v.y);
    }, ms),
  );
}
function wireTabs() {
  document.querySelectorAll(".tabs a").forEach((a) =>
    a.addEventListener("click", (e) => {
      const t = a.dataset.tab;
      if (t === CURTAB) {
        e.preventDefault();
        const r = tabUp(t, location.hash || "#chapters");
        if (location.hash !== r) location.hash = r;
        else
          window.scrollTo({
            top: 0,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          });
        return;
      }
      RESTORE = true;
    }),
  );
  const keep = () => {
    snapView0();
    saveCalc();
  };
  window.addEventListener("pagehide", keep);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) keep();
  });
}
/* a snapshot that does not end the page (used when the app is put in the background) */
function snapView0() {
  const h = LASTHASH;
  if (h == null) return;
  snapView();
  LASTHASH = h;
}
let ROUTE_N = 0;
async function route() {
  const my = ++ROUTE_N;
  snapView();
  cancelAnimationFrame(GAME.raf);
  let h = (location.hash || "").slice(1);
  try {
    h = decodeURIComponent(h);
  } catch (e) {
    location.replace("#chapters");
    return;
  }
  let m;
  if ((m = h.match(/^sec-(\d+)-(\d+)$/))) {
    location.replace(`#ch${+m[1]}/${+m[1]}.${+m[2]}`);
    return;
  }
  await loadSetup();
  if (my !== ROUTE_N) return;
  if (/^(learn|practice|launch)$/.test(h)) {
    location.replace(`#ch${lastCh()}` + (h === "learn" ? "" : "/" + (h === "practice" ? "review" : h)));
    return;
  }
  const done = () => {
    const r = RESTORE;
    RESTORE = false;
    LASTHASH = location.hash;
    if (r) restoreView(LASTHASH);
    else window.scrollTo(0, 0);
    typeset(main);
  };
  if ((m = h.match(/^book([12])(?:\/(equations|review))?$/))) {
    const ok = m[1] === "1" || P2ON;
    if (ok) setBook(+m[1]);
    location.replace("#" + ((ok && m[2]) || "chapters"));
    return;
  }
  if (!h || h === "chapters") {
    setTab("learn");
    await renderMenu(my);
    if (my === ROUTE_N) done();
    return;
  }
  if (h === "equations") {
    setTab("equations");
    await renderEqPicker(my);
    if (my === ROUTE_N) done();
    return;
  }
  if (h === "review") {
    setTab("review");
    await renderReviewPicker(my);
    if (my === ROUTE_N) done();
    return;
  }
  if ((m = h.match(/^read(?:\/([^:]*))?(?::(.+))?$/))) {
    setTab("learn");
    const r = await renderRead(m[1] || "", m[2] || "", my);
    if (my === ROUTE_N && r === "drawn") {
      done();
      if (m[2]) readJump(m[2]);
    }
    return;
  }
  if (h === "solver") {
    location.replace("#calc");
    return;
  }
  if (h === "calc") {
    setTab("calc");
    renderCalc();
    done();
    return;
  }
  /* every other page needs a chapter: the one in the address, or the last one opened */
  m = h.match(/^ch(\d+)(?:\/(.*))?$/);
  const want = m ? +m[1] : CH || lastCh(),
    sub = m ? m[2] || "" : h;
  if (m && !isShown(want)) {
    location.replace("#chapters");
    return;
  }
  if (want !== CH) {
    main.innerHTML = `<p class="muted">Loading chapter…</p>`;
    let st = await fetchChapter(want);
    if (my !== ROUTE_N) return;
    if (st !== "ok" && !m && want !== 3) {
      st = await fetchChapter(3);
      if (my !== ROUTE_N) return;
      if (st === "ok") {
        useChapter(3);
      }
    } else if (st === "ok" && CACHE[want].bad) {
      setTab("learn");
      loadFail(CACHE[want].bad);
      return;
    } else if (st === "ok") useChapter(want);
    if (st === "missing") {
      setTab("learn");
      renderSoon(want);
      done();
      return;
    }
    if (st === "error") {
      loadFail(bookFile(want));
      return;
    }
  }
  if (CH) setBook(bookOf(CH));
  if (sub === "about") {
    renderAbout();
    setTab("");
  } else if (!m) {
    location.replace("#chapters");
    return;
  } else if ((m = sub.match(/^(\d+)\.(\d+)$/)) && S.some((x) => x.num === sub)) {
    renderSection(S.findIndex((x) => x.num === sub));
    setTab("learn");
  } else if (sub === "equations") {
    renderEquations();
    setTab("equations");
  } else if (sub === "review" || sub === "practice") {
    renderGarden();
    setTab("review");
  } else if (toy() && sub === toy().route) {
    renderGame();
    setTab("review");
  } else {
    if (sub) return location.replace(H(""));
    renderLearn();
    setTab("learn");
  }
  done();
}
window.addEventListener("hashchange", route);
function boot() {
  setTabLinks();
  wireTabs();
  route();
  if ("serviceWorker" in navigator && window.isSecureContext) navigator.serviceWorker.register("sw.js").catch(() => {});
  setTimeout(warmOffline, 4000);
  window.__fb = {
    calcEval,
    calcFmt,
    sig,
    makeDrill,
    parseNotes,
    record,
    queueFor,
    secFrac,
    makeMission: rocketQuestions,
    flight: rocketPhysics,
    makeLanding: probeQuestions,
    landSim: probePhysics,
    makeSail: sailNewMission,
    sailSim: sailPhysics,
    makeCat: catapultNewMission,
    catSim: catapultPhysics,
    makeElv: elevatorNewMission,
    elvSim: elevatorPhysics,
    makeRace: raceNewMission,
    raceSim: racePhysics,
    makeCst: coasterNewMission,
    cstSim: coasterPhysics,
    makeBil: poolNewMission,
    bilSim: poolPhysics,
    makeCurl: curlingNewMission,
    curlSim: curlingPhysics,
    makeFer: ferrisNewMission,
    ferSim: ferrisPhysics,
    makeSpace: spaceNewMission,
    spaceSim: spacePhysics,
    makeYard: backyardNewMission,
    yardSim: backyardPhysics,
    makeCar: carNewMission,
    carSim: carPhysics,
    makeMgr: merryNewMission,
    mgrSim: merryPhysics,
    backupCode,
    readBackup,
    partPopup,
    startEndless,
    bloomed,
    toy,
    get CH() {
      return CH;
    },
    get LP() {
      return GAME;
    },
    get ITEMS() {
      return ITEMS;
    },
    get ERRS() {
      return NOTE_ERRS;
    },
    get PROG() {
      return PROG;
    },
    set PROG(v) {
      PROG = v;
    },
    setDay(n) {
      DAY_OFF = n;
    },
  };
}
if (!window.__fbMissing) boot(); /* index.html sets __fbMissing if one of these files did not load */
