/* What you see: the Review tab's first page, with every chapter's plants in one field. */
"use strict";

/* ---------- the whole garden: every chapter's plants in one field (Review picker) ---------- */
let BIGCOLS = +store("bigcols") === 3 ? 3 : 5,
  FSEL = 0;
function pickCard(r) {
  const n = FSEL;
  if (!n) return `<p class="muted" style="margin:0">Tap a plot to pick a chapter.</p>`;
  const ok = r[n] !== false,
    st = chStart(n);
  const meta = [ok ? chGrowth(n) || "Not started yet" : "Coming soon", st ? `In class from ${st}` : ""]
    .filter(Boolean)
    .join(" · ");
  return `<div class="eyebrow">Chapter ${cn(n)}</div><h2>${esc(chTitle(n))}</h2>
    <p class="small muted" style="margin:0">${meta}</p>
    ${
      ok
        ? `<a class="btn" id="fieldgo" href="#ch${n}/review" style="width:max-content">Open this garden</a>`
        : `<a class="btn quiet" id="fieldgo" href="#ch${n}" style="width:max-content">See the chapter page</a>`
    }`;
}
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
      return `<button type="button" class="plot soon" data-n="${n}" aria-pressed="${FSEL === n}" aria-label="Chapter ${cn(n)}, ${esc(t)}, coming soon">${plotSVG(n, null, `Chapter ${cn(n)} plot, empty`)}<span class="plotlbl">soon</span></button>`;
    const k = fr ? fr.length : 0,
      b = fr ? fr.filter((f) => f >= BLOOM).length : 0;
    tot += k;
    bl += b;
    const txt = fr ? (BIGCOLS === 3 ? `${b} of ${k}` : `${b}/${k}`) : "";
    return `<button type="button" class="plot" data-n="${n}" aria-pressed="${FSEL === n}" aria-label="Chapter ${cn(n)}, ${esc(t)}${fr ? `, ${b} of ${k} plants in bloom` : ""}">${plotSVG(n, fr || [], `Chapter ${cn(n)} plot`)}<span class="plotlbl">${txt || "&nbsp;"}</span></button>`;
  });
  return { cells: cells.join(""), tot, bl };
}
function fieldSection(r) {
  const f = fieldHTML(r);
  return `<section class="stack" id="bigfield" aria-label="The whole garden">
    <div class="fieldhead"><div><h2>The whole garden</h2><p class="small muted" id="fieldsum">${f.tot ? `${f.bl} of ${plural(f.tot, "flower")} in bloom` : ""}</p></div>
      <div class="seg" role="group" aria-label="Garden layout"><button type="button" data-cols="5" aria-pressed="${BIGCOLS === 5}">5 across</button><button type="button" data-cols="3" aria-pressed="${BIGCOLS === 3}">3 across</button></div></div>
    <div class="paper field" id="fieldgrid" style="grid-template-columns:repeat(${BIGCOLS},minmax(0,1fr))">${f.cells}</div>
    <section class="card stack" id="fieldpick" aria-live="polite">${pickCard(r)}</section>
  </section>`;
}
/* scroll so all of el (with its button) sits above the fixed tab bar; scrollIntoView "nearest" left it under the bar on phones */
function showAbove(el) {
  if (!el) return;
  const tb = document.querySelector(".tabs"),
    bar = tb ? tb.getBoundingClientRect().height : 0;
  const vh = window.visualViewport ? visualViewport.height : innerHeight,
    r = el.getBoundingClientRect();
  let d = r.bottom - (vh - bar - 12);
  if (r.top - d < 12) d = r.top - 12;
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
    wirePlots();
  };
  const wireGo = () => {
    const go = document.getElementById("fieldgo");
    if (go)
      go.addEventListener("click", () => {
        FSEL = 0;
      });
  };
  const wirePlots = () =>
    main.querySelectorAll(".plot").forEach(
      (b) =>
        (b.onclick = () => {
          const n = +b.dataset.n;
          FSEL = FSEL === n ? 0 : n;
          main.querySelectorAll(".plot").forEach((x) => x.setAttribute("aria-pressed", +x.dataset.n === FSEL));
          const c = document.getElementById("fieldpick");
          if (c) {
            c.innerHTML = pickCard(r);
            wireGo();
            if (FSEL) requestAnimationFrame(() => showAbove(c));
          }
        }),
    );
  wirePlots();
  wireGo();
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
  crumb.textContent = "Review";
  main.innerHTML = `<p class="muted">Loading chapters…</p>`;
  const r = await probeReady();
  if (my !== ROUTE_N) return;
  const l = pickOrder(r),
    last = +store("last-chapter");
  if (FSEL && bookOf(FSEL) !== BOOKSEL) FSEL = 0;
  main.innerHTML = `
  ${bookSwitch("review")}
  <header class="stack"><div class="eyebrow">Review${BOOKSEL === 2 ? " · Physics 2" : ""}</div><h1>Pick a garden</h1>
    <p class="muted">Each chapter has its own garden. Quick reviews of a chapter grow its plants. Tap a plot, then open its garden.</p></header>
  ${l.length ? fieldSection(r) : `<p class="note">No chapters could be found. Check your connection and reload.</p>`}
  <a class="btn quiet" href="#chapters" style="width:max-content">All chapters</a>
  ${PICK_ATTRIB_()}`;
  wireField(r, my);
}
