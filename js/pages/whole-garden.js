/* What you see: the Review tab's first page, with every chapter's plants in one field. */
"use strict";

/* ---------- the whole garden: every chapter's plants in one field (Review picker) ---------- */
let BIGCOLS = +store("bigcols") === 3 ? 3 : 5;
function chFracs(n) {
  const meta = (store("chapters") || {})[n],
    c = CACHE[n];
  const secs =
    c && c.secs ? c.secs : meta && meta.secs ? Array.from({ length: meta.secs }, (_, i) => `${cn(n)}.${i + 1}`) : null;
  if (!secs) return null;
  const p = store("progress-ch" + n) || {},
    b = bloomFor(n);
  return secs.map((s) => (p.preview ? 1 : Math.min(1, ((p.grow || {})[s] || 0) / b)));
}
function fieldHTML(r) {
  let tot = 0,
    bl = 0;
  const cells = bookChs().map(([n, t]) => {
    const ok = r[n] !== false,
      fr = ok ? chFracs(n) : null;
    if (!ok)
      return `<a class="plot soon" href="#ch${n}" aria-label="Chapter ${cn(n)}, ${esc(t)}, coming soon">${plotSVG(n, null, `Chapter ${cn(n)} plot, empty`)}<span class="plotlbl">soon</span></a>`;
    const k = fr ? fr.length : 0,
      b = fr ? fr.filter((f) => f >= BLOOM).length : 0;
    tot += k;
    bl += b;
    const txt = fr ? (BIGCOLS === 3 ? `${b} of ${k}` : `${b}/${k}`) : "";
    return `<a class="plot" href="#ch${n}/review" aria-label="Chapter ${cn(n)}, ${esc(t)}${fr ? `, ${b} of ${k} plants in bloom` : ""}">${plotSVG(n, fr || [], `Chapter ${cn(n)} plot`)}<span class="plotlbl">${txt || "&nbsp;"}</span></a>`;
  });
  return { cells: cells.join(""), tot, bl };
}
function fieldSection(r) {
  const f = fieldHTML(r);
  return `<section class="stack" id="bigfield" aria-label="The whole garden">
    <div class="fieldhead"><div><h2>The whole garden</h2><p class="small muted" id="fieldsum">${f.tot ? `${f.bl} of ${plural(f.tot, "flower")} in bloom` : ""}</p></div>
      <div class="seg" role="group" aria-label="Garden layout"><button type="button" data-cols="5" aria-pressed="${BIGCOLS === 5}">5 across</button><button type="button" data-cols="3" aria-pressed="${BIGCOLS === 3}">3 across</button></div></div>
    <div class="paper field" id="fieldgrid" style="grid-template-columns:repeat(${BIGCOLS},minmax(0,1fr))">${f.cells}</div>
  </section>`;
}
/* scroll so all of el (with its button) sits above the fixed tab bar, and above "more" px of anything else down there, like the
   Next button in a review; scrollIntoView "nearest" left it under the bar on phones. If el is too tall, its top stays in view */
function showAbove(el, more = 0) {
  if (!el) return;
  const tb = document.querySelector(".tabs"),
    bar = (tb ? tb.getBoundingClientRect().height : 0) + more,
    top = document.querySelector(".top").getBoundingClientRect().bottom + 12;
  const vh = window.visualViewport ? visualViewport.height : innerHeight,
    r = el.getBoundingClientRect();
  let d = r.bottom - (vh - bar - 12);
  if (r.top - d < top) d = r.top - top;
  if (d <= 0) return;
  window.scrollBy({ top: d, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
function wireField(r, my) {
  const redraw = () => {
    const g = document.getElementById("fieldgrid");
    if (!g) return;
    const f = fieldHTML(r);
    g.style.gridTemplateColumns = `repeat(${BIGCOLS},minmax(0,1fr))`;
    g.innerHTML = f.cells;
    const s = document.getElementById("fieldsum");
    if (s) s.textContent = f.tot ? `${f.bl} of ${plural(f.tot, "flower")} in bloom` : "";
  };
  main.querySelectorAll("[data-cols]").forEach(
    (b) =>
      (b.onclick = () => {
        BIGCOLS = +b.dataset.cols;
        store("bigcols", BIGCOLS);
        main
          .querySelectorAll("[data-cols]")
          .forEach((x) => x.setAttribute("aria-pressed", +x.dataset.cols === BIGCOLS));
        redraw();
      }),
  );
  /* chapters never opened on this device: read their section count from the book */
  const meta = store("chapters") || {},
    need = readyList(r).filter((n) => !(CACHE[n] && CACHE[n].secs) && !(meta[n] && meta[n].secs));
  if (need.length)
    Promise.all(
      need.map((n) =>
        fetchBook(n).then((d) => {
          if (d && d.sections) {
            const m = store("chapters") || {};
            m[n] = { secs: d.sections.length };
            store("chapters", m);
          }
        }),
      ),
    ).then(() => {
      if (my === ROUTE_N) redraw();
    });
}
async function renderReviewPicker(my) {
  const loaded = sayLoading("Loading chapters…", my);
  const r = await probeReady();
  loaded();
  if (my !== ROUTE_N) return;
  crumb.textContent = "Review";
  const l = pickOrder(r),
    last = +store("last-chapter");
  main.innerHTML = `
  ${bookSwitch("review")}
  <header class="stack"><div class="eyebrow">Review${BOOKSEL === 2 ? " · Physics 2" : ""}</div><h1>Pick a garden</h1>
    <p class="muted">Each chapter has its own garden. Quick reviews of a chapter grow its plants. Tap a garden to open it.</p></header>
  ${l.length ? fieldSection(r) : `<p class="note">No chapters could be found. Check your connection and reload.</p>`}
  <a class="btn quiet" href="#chapters" style="width:max-content">All chapters</a>`;
  wireField(r, my);
}
