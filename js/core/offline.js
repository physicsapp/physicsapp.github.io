/* Saves the chapters on the phone in the background. Works together with sw.js and js/core/saved-files.js. */
"use strict";

/* ---------- offline ----------
   sw.js keeps the app itself, and every chapter, note and picture that is opened. In the background, a few seconds after the app
   starts with a connection, warmOffline also saves every chapter's book and notes files and their figures, so every chapter works
   offline even before it's opened. It runs at most every 12 hours (fb:warm), and again whenever APP_VERSION changes.
   The book reader's text (read/) is saved only when opened or saved; for chapters that are, refreshBook gets their text again if
   it changed on the site, and any photos added since. */
async function warmOffline() {
  if (!(await workerReady())) return;
  await moveOldFiles().catch(() => {});
  if (navigator.onLine === false) return;
  const last = store("warm") || {};
  if (last.v === APP_VERSION && Date.now() - (last.t || 0) < 12 * 3600e3) return;
  let failed = 0;
  const get = async (p) => {
    if (failed > 4) return false; /* the connection is gone; the rest is saved the next time the app opens */
    try {
      return await getAndSave(p);
    } catch (e) {
      failed++;
      return false;
    }
  };
  try {
    await askWorker({ fb: "check", all: true }, 120000); /* the app itself, checked against the site file by file */
    await loadSetup(); /* so a hidden Physics 2 isn't downloaded */
    const pics = await savedNames("img/");
    for (const [n] of shownChs()) {
      if (!(await get(bookFile(n)))) continue;
      await get(notesFile(n));
      const text = new TextDecoder().decode(await savedBytes(bookFile(n))),
        figs = new Set();
      try {
        for (const f of JSON.parse(text).figures || []) figs.add("img/" + f);
      } catch (e) {}
      for (const [f] of text.matchAll(/img\/[\w.-]+\.(?:jpe?g|png)/g)) figs.add(f);
      for (const f of figs) if (!pics.has(f)) await get(f);
    }
    await refreshBook();
    if (!failed) store("warm", { v: APP_VERSION, t: Date.now() });
  } catch (e) {}
}
/* keeps the saved parts of the book up to date; nothing that isn't saved yet is downloaded */
async function refreshBook() {
  try {
    await getAndSave("read/contents.json");
    const con = JSON.parse(new TextDecoder().decode(await savedBytes("read/contents.json"))),
      have = await savedNames("read/");
    RCON = Promise.resolve(con);
    for (const ch of con.chapters) {
      if (!have.has(rdir(ch.num) + "text.json")) continue;
      await saveNewText(ch).catch(() => {});
      await addPhotos(ch);
    }
  } catch (e) {}
}
async function offlineStatus() {
  if (!CAN_SAVE) return "";
  try {
    const names = await savedNames(),
      chs = shownChs().filter(([n]) => !(READY_V && READY_V[n] === false)),
      have = chs.filter(([n]) => names.has(bookFile(n))).length;
    let book = "";
    try {
      const con = await readContents(),
        full = con.chapters.filter((ch) => ch.files.every((f) => names.has(rdir(ch.num) + f))).length;
      book =
        full === con.chapters.length
          ? " The whole book is saved too."
          : full
            ? ` ${plural(full, "chapter")} of the book ${full === 1 ? "is" : "are"} saved (<a href="#read">save the rest</a>).`
            : ` The book isn't saved yet (<a href="#read">save it</a>).`;
    } catch (e) {}
    if (!navigator.serviceWorker.controller && !have)
      return "The app will save itself for offline use the next time it opens with a connection.";
    return `${have} of ${chs.length} study chapters are saved on this phone and open with no signal.${book}`;
  } catch (e) {
    return "";
  }
}
