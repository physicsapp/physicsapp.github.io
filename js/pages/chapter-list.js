/* What you see: the first page, with all the chapters, and the "Use Phytos Physics with no signal" card. */
"use strict";

/* ---------- install on the Home Screen ----------
   A card under the chapter list explains how to add the app to the Home Screen, where it opens full screen and works offline.
   Hidden once the app runs from the Home Screen, or after the student closes it (fb:install-hide). */
let INSTALL_EVT = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  INSTALL_EVT = e;
  const b = document.getElementById("inst-go");
  if (b) b.hidden = false;
});
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function installCard() {
  if (standalone() || store("install-hide") === true) return "";
  const how = isIOS()
    ? `In Safari, tap the Share button, then <b>Add to Home Screen</b>.`
    : `In Chrome, tap the ⋮ menu, then <b>Add to Home screen</b> or <b>Install app</b>.`;
  return `<section class="card install" id="install">
    <h2>Use Phytos Physics with no signal</h2>
    <p class="small">The app saves itself on this phone as you use it. Add it to your Home Screen and it opens like any other app. ${how}</p>
    ${isIOS() ? `<p class="small muted">On iPhone the Home Screen app keeps its own gardens. To bring the ones from Safari, use <b>Back up or move your garden</b> on a chapter's garden page.</p>` : ""}
    <button type="button" class="btn" id="inst-go" style="width:max-content"${INSTALL_EVT ? "" : " hidden"}>Install Phytos Physics</button>
    <button type="button" class="x" id="inst-x" aria-label="Hide this">×</button></section>`;
}
function wireInstall() {
  const x = document.getElementById("inst-x");
  if (x)
    x.onclick = () => {
      store("install-hide", true);
      document.getElementById("install").remove();
    };
  const g = document.getElementById("inst-go");
  if (g)
    g.onclick = async () => {
      if (!INSTALL_EVT) return;
      INSTALL_EVT.prompt();
      try {
        await INSTALL_EVT.userChoice;
      } catch (e) {}
      INSTALL_EVT = null;
      g.hidden = true;
    };
}
async function renderMenu(my) {
  let ready = READY_V;
  if (!ready && BOOKSEL === 1) {
    /* Physics 1 is complete, so the list shows right away. If a chapter's file does turn out to be missing, it's drawn again */
    ready = {};
    const look = () =>
      probeReady().then((r) => {
        if (my === ROUTE_N && bookChs().some(([n]) => r[n] === false)) renderMenu(my);
      });
    SAVED ? setTimeout(look, 1500) : look(); /* a phone with the app saved has better things to do while it opens */
  } else if (!ready) {
    const loaded = sayLoading("Loading chapters…", my);
    ready = await probeReady();
    loaded();
    if (my !== ROUTE_N) return;
  }
  crumb.textContent = "Chapters";
  main.innerHTML = `
  ${bookSwitch("")}
  <header class="stack"><div class="eyebrow">University Physics, Volume ${BOOKSEL}</div><h1>${BOOKSEL === 2 ? "Physics 2 chapters" : "Chapters"}</h1>
    <p class="muted">Pick a chapter to read the key ideas, practice, and grow its garden. Each chapter has its own garden.</p></header>
  <nav class="seclist chlist" aria-label="Chapters">
    ${bookChs()
      .map(([n, t]) => {
        const ok = ready[n] !== false,
          st = chStart(n),
          g = ok ? chGrowth(n) : "";
        const meta = [ok ? "" : "Coming soon", st ? `In class from ${st}` : "", g].filter(Boolean).join(" · ");
        return `<a class="secrow${ok ? "" : " soon"}" href="#ch${n}"${ok ? "" : ` aria-label="Chapter ${cn(n)}, ${esc(t)}, coming soon"`}>
      <span class="n">${cn(n)}</span>
      <span class="t">${esc(t)}${meta ? `<span class="meta" style="display:block">${meta}</span>` : ""}</span>
      <span class="chev" aria-hidden="true">›</span></a>`;
      })
      .join("")}
  </nav>
  ${
    BOOKSEL === 1
      ? `<nav class="seclist" aria-label="The book"><a class="secrow bookrow" href="#read">
      <span class="n"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg></span>
      <span class="t">The whole book<span class="meta" style="display:block">Full text of all 17 chapters, with every end of chapter problem. Save it to read offline.</span></span>
      <span class="chev" aria-hidden="true">›</span></a></nav>`
      : ""
  }
  ${installCard()}`;
  wireInstall();
}
function renderSoon(n) {
  crumb.textContent = "Chapter " + cn(n);
  setBook(bookOf(n));
  main.innerHTML = `
  <a class="backlink" href="#chapters">‹ All chapters</a>
  <header class="stack"><div class="eyebrow">${n > P2 ? "Physics 2, " : ""}Chapter ${cn(n)}</div><h1>${esc(chTitle(n))}</h1>
    ${chStart(n) ? `<p class="classdate">In class from ${chStart(n)}</p>` : ""}
    <p class="muted">This chapter is coming soon. Until then, you can read it free on OpenStax.</p></header>
  <div class="row"><a class="btn" href="${volUrl(bookOf(n))}" target="_blank" rel="noopener">Open the book on OpenStax</a>
  <a class="btn quiet" href="#chapters">All chapters</a></div>`;
}
