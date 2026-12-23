/* Saves the chapters on the phone in the background. Works together with sw.js. */
"use strict";

/* ---------- offline ----------
   sw.js (the service worker) keeps a copy of every file the app opens. In the background, a few seconds after the app
   starts with a connection, warmOffline also saves every chapter's book and notes files and their figures, plus
   settings.txt and schedule.txt, so every chapter works offline even before it's opened. It runs at most every 12 hours
   (fb:warm), and again whenever APP_VERSION changes. It asks with ?check=saved, which sw.js leaves alone, so it always gets
   the site's copy, however slow the connection is. The book reader's text (read/) is saved only when opened or saved;
   for chapters that are, refreshBook gets their text again if it changed on the site, and any photos added since. */
async function warmOffline() {
  if (!window.caches || !window.isSecureContext || navigator.onLine === false) return;
  const last = store("warm") || {};
  if (last.v === APP_VERSION && Date.now() - (last.t || 0) < 12 * 3600e3) return;
  try {
    const c = await caches.open(OFF);
    const keep = async (u, fresh) => {
      if (!fresh && (await c.match(u))) return null;
      const r = await fetch(u + (u.includes("?") ? "&" : "?") + "check=saved", { cache: "no-cache" });
      if (r.ok) {
        await c.put(u, r.clone());
        return r;
      }
      return null;
    };
    /* the app's own files (index.html, style.css, js/) are saved by sw.js, always as one matching set */
    if (navigator.serviceWorker && navigator.serviceWorker.controller)
      await fetch("./", { cache: "no-cache" }).catch(() => {});
    /* and checked here against the site, but only while the site has this same version, so two versions never mix */
    if ((await latestVersion()) === APP_VERSION) for (const f of APP_FILES) await keep(appFile(f), true).catch(() => {});
    for (const u of ["settings.txt", "schedule.txt", "manifest.webmanifest", "read/contents.json"])
      await keep(u, true).catch(() => {});
    await loadSetup(); /* so a hidden Physics 2 isn't downloaded */
    const ready = await probeReady().catch(() => ({}));
    for (const [n] of shownChs()) {
      if (ready[n] === false) continue;
      const r = await keep(bookFile(n), true).catch(() => null);
      if (!r) continue;
      await keep(notesFile(n), true).catch(() => {});
      let d = null;
      try {
        d = await r.json();
      } catch (e) {}
      const figs = new Set((d && d.figures) || []);
      JSON.stringify(d || {}).replace(/img\/([\w.-]+\.(?:jpe?g|png))/g, (x, f) => {
        figs.add(f);
        return x;
      });
      for (const f of figs) await keep("img/" + f, false).catch(() => {});
    }
    await refreshBook(c);
    store("warm", { v: APP_VERSION, t: Date.now() });
  } catch (e) {}
}
/* keeps the saved parts of the book up to date; nothing that isn't saved yet is downloaded */
async function refreshBook(c) {
  try {
    const r = await fetch("read/contents.json?check=" + encodeURIComponent(APP_VERSION), { cache: "no-cache" });
    if (!r.ok) return;
    await c.put("read/contents.json", r.clone());
    const con = await r.json();
    RCON = Promise.resolve(con);
    for (const ch of con.chapters) {
      if (!(await c.match(rdir(ch.num) + "text.json"))) continue;
      await saveNewText(ch).catch(() => {});
      await addPhotos(ch);
    }
  } catch (e) {}
}
async function offlineStatus() {
  if (!("serviceWorker" in navigator) || !window.caches) return "";
  try {
    const c = await caches.open(OFF);
    let have = 0,
      total = 0;
    for (const [n] of shownChs()) {
      if (READY_V && READY_V[n] === false) continue;
      total++;
      if (await c.match(bookFile(n))) have++;
    }
    let book = "";
    try {
      const con = await readContents();
      let full = 0;
      for (const ch of con.chapters) if ((await savedShare(ch)) === 1) full++;
      book =
        full === con.chapters.length
          ? " The whole book is saved too."
          : full
            ? ` ${plural(full, "chapter")} of the book ${full === 1 ? "is" : "are"} saved (<a href="#read">save the rest</a>).`
            : ` The book isn't saved yet (<a href="#read">save it</a>).`;
    } catch (e) {}
    if (!navigator.serviceWorker.controller && !have)
      return "The app will save itself for offline use the next time it opens with a connection.";
    return `${have} of ${total} study chapters are saved on this phone and open with no signal.${book}`;
  } catch (e) {
    return "";
  }
}
