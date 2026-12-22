/* What you see: one chapter's front page. */
"use strict";

function renderLearn() {
  crumb.textContent = "Chapter " + cn(CH);
  const X = chapterExtras();
  main.innerHTML = `
  <a class="backlink" href="#chapters">‹ All chapters</a>
  <section class="paper hero${X.hero ? "" : " plain"}">
    <div class="stack">
      <div class="eyebrow">University Physics, Volume ${bookOf(CH)}</div>
      <h1>${esc(D.chapter.title)}</h1>
      <p class="muted small">Chapter ${cn(CH)} · ${plural(S.length, "section")} · ${plural(sheetOf(CH).length, "key equation")}</p>
    </div>
    ${X.hero ? X.hero() : ""}
  </section>
  <nav class="seclist" aria-label="Sections">
    ${S.map(
      (s, i) => `<a class="secrow" href="${H(s.num)}">
      <span class="n">${s.num}</span>
      <span class="t">${esc(s.title)}<span class="meta" style="display:block">${classDates(s.num, true) ? `In class ${classDates(s.num, true)} · ` : ""}${s.examples.length} worked example${s.examples.length === 1 ? "" : "s"} · ${secItems(s.num).length} review items</span></span>
      <span class="chev" aria-hidden="true">›</span></a>`,
    ).join("")}
  </nav>
  ${ITEMS.length ? `<button class="btn endlink" id="endless">${endlessSess() ? `Keep going in endless review · question ${endlessSess().i + 1} of ${endlessSess().queue.length}` : `Endless review · all ${ITEMS.length} questions`}</button>` : ""}
  <nav class="chnav" aria-label="Other chapters">
    ${CHAPTERS.some((c) => c[0] === CH - 1) ? `<a class="btn quiet prev" href="#ch${CH - 1}" aria-label="Previous: Chapter ${cn(CH - 1)}, ${esc(chTitle(CH - 1))}"><small>‹ Previous</small>Chapter ${cn(CH - 1)}</a>` : "<span></span>"}
    <a class="btn mid" href="${H("review")}">Open your garden</a>
    ${CHAPTERS.some((c) => c[0] === CH + 1) ? `<a class="btn quiet next" href="#ch${CH + 1}" aria-label="Next: Chapter ${cn(CH + 1)}, ${esc(chTitle(CH + 1))}"><small>Next ›</small>Chapter ${cn(CH + 1)}</a>` : "<span></span>"}
  </nav>
  ${attrib()}`;
  const en = document.getElementById("endless");
  if (en) en.onclick = startEndless;
  if (bookOf(CH) === 1 && !main.querySelector(".readlink")) {
    const a = document.createElement("a");
    a.className = "btn quiet readlink";
    a.href = "#read/" + CH;
    a.textContent = `Read Chapter ${CH} in the book`;
    main.querySelector(".chnav").before(a);
  }
}
function attrib() {
  return `<p class="attrib">Adapted from <a href="${D.bookUrl}" target="_blank" rel="noopener">${esc(D.book || "University Physics Volume 1")}</a> by OpenStax, licensed <a href="${D.licenseUrl}" target="_blank" rel="noopener">CC BY NC SA 4.0</a>. Access for free at openstax.org. <a href="#about">What changed</a></p>`;
}
