/* What you see: the About page (the "i" button). */
"use strict";

function renderAbout() {
  crumb.textContent = "About";
  main.innerHTML = `
  <header class="stack"><div class="eyebrow">About</div><h1>Phytos Physics</h1>
  <p>A free study companion for calculus based introductory physics: short summaries, every key equation, worked examples, a scientific calculator, and quick review that grows a garden. Nothing is locked.</p></header>
  <section class="card stack"><h2>Source and license</h2>
  <p>Content is adapted from <a href="${volUrl(1)}" target="_blank" rel="noopener"><i>University Physics Volume 1</i></a>${P2ON ? ` and <a href="${volUrl(2)}" target="_blank" rel="noopener"><i>Volume 2</i></a>` : ""} by Samuel J. Ling, Jeff Sanny, and William Moebs, published by OpenStax at Rice University.</p>
  <p>The book is licensed under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">Creative Commons Attribution NonCommercial ShareAlike 4.0</a>, and this adapted content is shared under the same license. It may not be used commercially.</p>
  <p>The values of the calculator's constants are from <a href="${volUrl(1)}" target="_blank" rel="noopener"><i>University Physics Volume 1</i></a> (Appendices B and D, Sections 13.2 and 14.1)${P2ON ? ` and <a href="${volUrl(2)}" target="_blank" rel="noopener"><i>Volume 2</i></a> (Appendix B)` : ""}.</p>
  <p class="small muted">Phytos Physics is not affiliated with or endorsed by OpenStax or Rice University.</p>
  ${bookLine(1)}${P2ON ? bookLine(2) : ""}</section>
  <section class="card stack"><h2>What changed from the book</h2>
  <ul class="bullets small">
    <li>Key concepts, key equations, worked examples, and Check Your Understanding items are taken from the book and reformatted for phones. Learning objectives are left out and stay in the book.</li>
    <li>On the study pages, figure references inside the text are reworded because figure numbers are not shown. The book reader keeps the book's numbers.</li>
    <li>Photos, diagrams and graphs are resized. Photos from other sources keep the book's credit under each one. Two pictures that may not be openly licensed (Figures 12.1 and 13.33) are left out, with a link to the online book in their place.</li>
    <li>The “In short” summaries, the review items, the garden, and its minigames are new. Quick review items use g = 10 m/s²${P2ON ? " and, in Physics 2, k = 9 × 10⁹ N·m²/C²" : ""}.</li>
    <li>The full text of <i>University Physics Volume 1</i>, all 17 chapters with the end of chapter questions and problems and the book's answers, is in the book reader (<a href="#read">The whole book</a>), formatted for phones.${P2ON ? " Physics 2 sections link to the full text on openstax.org." : ""}</li>
  </ul></section>
  <section class="card stack"><h2>Notes file check, ${chName(CH)}</h2>
  ${NOTE_ERRS.length ? `<p class="small">${notesFile(CH)} loaded with ${NOTE_ERRS.length} problem${NOTE_ERRS.length === 1 ? "" : "s"}. Blocks with a problem are skipped until it's fixed.</p><ul class="bullets small">${NOTE_ERRS.map((e) => `<li class="note err">${esc(e)}</li>`).join("")}</ul>` : `<p class="small">${notesFile(CH)} loaded with no problems: ${Object.keys(SUMMARY).length} summaries and ${ITEMS.length} review items.</p>`}
  </section>
  <section class="card stack"><h2>Settings check</h2>
  <p class="small">${HAVE_SETTINGS ? "settings.txt" : "No settings.txt was found, so the app"}${CHSET[CH] ? ` (with its own lines for ${chName(CH)})` : ""} is using ${plural(CFG.perReview, "question")} per review, ${plural(CFG.toBloom, "right answer")} to grow a flower, and ${CFG.perDay ? `a limit of ${plural(CFG.perDay, "review")} a day` : "no daily limit"}.
  ${HAVE_SCHED ? (CFG.showDates ? `Class dates from schedule.txt are shown (year ${CFG.year}).` : "Class dates are turned off in settings.txt.") : "No schedule.txt was found, so no class dates are shown."}</p>
  ${CFG_ERRS.length ? `<ul class="bullets small">${CFG_ERRS.map((e) => `<li class="note err">${esc(e)}</li>`).join("")}</ul>` : ""}
  </section>
  <section class="card stack"><h2>For teachers: preview the garden</h2>
  <p class="small">Turn this on to see every plant in ${chName(CH)} fully grown${toy() ? " and try " + toy().eyebrow.toLowerCase().replace(/^(?!the |mission)/, "the ") : ""}. Real progress is kept and comes back when you turn it off.</p>
  <label class="toggle"><input type="checkbox" id="pv" ${PROG.preview ? "checked" : ""}> Show a fully grown garden</label></section>
  <section class="card stack"><h2>For teachers: Check your understanding</h2>
  <p class="small">The book's Check Your Understanding questions are hidden on section pages, since quick review covers the practice. Turn this on to show them again. It changes this device only.</p>
  <label class="toggle"><input type="checkbox" id="cyu" ${store("showcyu") === true ? "checked" : ""}> Show Check your understanding</label></section>
  <section class="card stack"><h2>Offline</h2>
  <p class="small" id="offmsg">${CAN_SAVE ? "Checking what's saved on this phone…" : "This browser can't save the app for offline use."}</p>
  <p class="small muted">MathJax and the fonts are kept on this site, so the app makes no requests to other sites. Saved files stay on this phone; nothing is sent anywhere.</p></section>
  <section class="card stack"><h2>App version</h2>
  <p class="small" id="vermsg">This copy is version ${APP_VERSION}. New versions are saved on their own and are there the next time the app opens; tap below to look for one now.</p>
  <p class="small muted" id="opened" hidden></p>
  <button type="button" class="btn" id="vercheck" style="width:max-content">Check for updates</button></section>
  <section class="card stack"><h2>Chapters</h2>
  <p class="small">Chapters are added as they're written. The book content is generated from the OpenStax source files by a script, and a chapter shows up in the <a href="#chapters">chapter list</a> as soon as its files are on the site.</p></section>`;
  document.getElementById("pv").onchange = (e) => {
    freshProg();
    PROG.preview = e.target.checked;
    saveProg();
  };
  document.getElementById("cyu").onchange = (e) => store("showcyu", e.target.checked);
  offlineStatus().then((t) => {
    const o = document.getElementById("offmsg");
    if (o && t) o.innerHTML = t;
  });
  openingTime().then((s) => {
    const o = document.getElementById("opened");
    if (!o || !s) return;
    o.textContent = `This time the app took ${s < 0.1 ? "less than 0.1" : s.toFixed(1)} seconds to open, not counting the moment the phone needs to start it.`;
    o.hidden = false;
  });
  const vb = document.getElementById("vercheck"),
    vm = document.getElementById("vermsg");
  vb.onclick = async () => {
    vb.disabled = true;
    vm.textContent = "Checking…";
    const v = await checkSite();
    if (v && v !== APP_VERSION) {
      vm.textContent = `Version ${v} is ready. Updating…`;
      applyUpdate();
    } else {
      vm.textContent = v
        ? `You have the newest version (${APP_VERSION}).`
        : "Couldn't reach the site. Check your connection and try again.";
      vb.disabled = false;
    }
  };
}
