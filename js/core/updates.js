/* Keeps an open app up to date: the "A new version of the app is ready" bar, and edits to notes, settings and class dates. */
"use strict";

/* ---------- updates ----------
   The app always opens from the copy saved on the phone, so nobody waits for the site. Once the first page is on screen, checkSite
   has sw.js ask the site for news (and again whenever the app comes back to the front):
   - A new version: sw.js saves all of it first, then the Update bar shows. Tapping it is quick, because everything is already on
     the phone. Without a tap, the new version is there the next time the app opens.
     APP_VERSION is in index.html. Change it (any new text) whenever index.html, style.css or anything in js/ is uploaded.
   - An edit to settings.txt, schedule.txt, a book file or a notes file: the page is drawn again with it, a moment after it opened
     (fileChanged and newSetup). These need no new version. */
/* after an update the address can have ?v=time in it; it has done its job */
if (/[?&]v=/.test(location.search)) history.replaceState(null, "", location.pathname + location.hash);
async function latestVersion() {
  try {
    const r = await fetch("./index.html?check=" + Date.now(), { cache: "no-store" });
    if (!r.ok) return null;
    const m = (await r.text()).match(/const APP_VERSION\s*=\s*"([^"]+)"/);
    return m ? m[1] : null;
  } catch (e) {
    return null;
  }
}
/* answers with the newest version, or null if the site couldn't be reached */
async function checkSite() {
  if (navigator.onLine === false) return null;
  const a = await askWorker({ fb: "check" }, 60000);
  if (a && a.setup) newSetup(a.setup);
  if (a) {
    if (a.v && a.v !== APP_VERSION) updateBar(a.v);
    return a.v;
  }
  /* No worker yet, or sw.js couldn't get all of the new version (a file may still be on its way to the site). In that second case
     the app stays on the version it has, which works, and tries again the next time. */
  const v = await latestVersion();
  if (v && v !== APP_VERSION && !(await askWorker({ fb: "hello" }))) updateBar(v);
  return v;
}
async function applyUpdate() {
  const a = await askWorker({ fb: "check" }, 60000);
  if (a && a.v !== APP_VERSION) return location.reload(); /* already on the phone */
  if (await latestVersion())
    /* no worker, or it couldn't save the new version: let go of the saved page, so the next one comes from the site */
    await (window.caches ? caches.delete(APP_CACHE) : Promise.resolve()).catch(() => {});
  location.replace(location.pathname.replace(/[^/]*$/, "") + "?v=" + Date.now() + location.hash);
}
function updateBar(v) {
  if (document.getElementById("updbar")) return;
  const b = document.createElement("div");
  b.id = "updbar";
  b.className = "updbar";
  b.setAttribute("role", "status");
  b.innerHTML = `<span>A new version of the app is ready.</span><button type="button" class="btn">Update</button><button type="button" class="x" aria-label="Not now">×</button>`;
  document.body.appendChild(b);
  b.querySelector(".btn").onclick = () => {
    b.querySelector("span").textContent = "Updating…";
    applyUpdate();
  };
  b.querySelector(".x").onclick = () => b.remove();
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") checkSite();
});

/* ---------- edits ---------- */
/* Pages that are only read can be drawn again at any time: the chapter list and pickers, a chapter, a section, its equations, About.
   A review or a minigame is left alone; the edit is there the next time the chapter is opened. */
const justReading = () =>
  LASTHASH !== null &&
  /^(#?|#(chapters|equations|review|about)|#ch\d+(\/(\d+\.\d+|equations|about))?)$/.test(LASTHASH) &&
  !document.querySelector("dialog[open]");
function drawAgain() {
  if (!justReading()) return;
  RESTORE = true; /* same place on the page, same open examples */
  route();
}
function newSetup(s) {
  applySetup(s.settings, s.schedule);
  READY = READY_V = null;
  drawAgain();
}
/* the chapter a book or notes file belongs to, or 0 */
function chapterOf(file) {
  const m = file.match(/^(?:book|notes)(2?)\/ch(\d+)\.(?:json|txt)$/);
  return m ? +m[2] + (m[1] ? P2 : 0) : 0;
}
async function fileChanged(file, late) {
  const n = chapterOf(file),
    was = CACHE[n];
  if (!n) return;
  delete BOOK[n];
  if (!was) {
    if (!late) setTimeout(() => fileChanged(file, true), 1500); /* the page may still be reading the older copy */
    return;
  }
  if (CH === n && !justReading()) return;
  delete CACHE[n];
  if ((await fetchChapter(n)) !== "ok" || CACHE[n].bad) {
    CACHE[n] = was;
    return;
  }
  if (CH !== n || !justReading()) return;
  CH = 0;
  useChapter(n);
  drawAgain();
}
/* a book file on the site has a mistake that would break its chapter: the phone keeps the copy from before, and the About page says so */
function fileMistake(file, why, late) {
  const c = CACHE[chapterOf(file)];
  if (c && c.errs) c.errs.push(`${file} on the site has a mistake in it (${why}), so the app is still using the copy from before.`);
  else if (!late) setTimeout(() => fileMistake(file, why, true), 1500);
}
function workerNews(m) {
  if (m.fb === "changed") fileChanged(m.file);
  if (m.fb === "mistake") fileMistake(m.file, m.why);
}

/* ---------- how long opening took ----------
   For the About page: seconds until the first page was on screen, counted from the first moment any of the app's code runs. iPhones
   start the page's own clock late, only after sw.js has found the saved page, so if sw.js was woken for this opening its clock counts
   too. What the phone does before that, from the tap on the icon, can't be seen from here. */
async function openingTime() {
  if (!OPENED) return null;
  const o = performance.timeOrigin,
    w = await askWorker({ fb: "hello" });
  let start = o;
  if (w && w.asked < o + 5000 && w.asked > o - 15000) start = Math.min(o, w.asked - w.up < 1000 ? w.up : w.asked);
  return (OPENED - start) / 1000;
}
