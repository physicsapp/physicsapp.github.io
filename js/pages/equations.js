/* What you see: the Equations tab. flipCard is a card that flips; renderEqPicker chooses a chapter; renderEquations is one chapter. */
"use strict";

/* ---------- equation notecards ----------
   An equation with text after "|" in the notes' EQUATIONS block becomes a card that flips over (180°) to show
   what each symbol means. Both faces share one grid cell, so the card is as tall as its taller side and the page
   doesn't jump. Cards always start on the equation side. Without a back it stays a plain card. */
function flipCard(back, front, name, kind) {
  if (!back) return front;
  const k = kind === "card" ? " fcard" : "";
  return `<div class="flip${k}" role="button" tabindex="0" aria-pressed="false" aria-label="${esc(name || "Equation")}. Tap to see what it means.">
    <div class="face front">${front}<span class="fhint" aria-hidden="true">Tap to flip ↻</span></div>
    <div class="face back" aria-hidden="true"><div class="${kind === "card" ? "card eqcard" : "eqbox"} fback">${name ? `<div class="eqname">${esc(name)}</div>` : ""}<div class="rich"><p style="margin:0">${esc(back)}</p></div></div><span class="fhint" aria-hidden="true">Tap to flip back ↻</span></div>
  </div>`;
}
function flipToggle(f) {
  const on = !f.classList.contains("on");
  f.classList.toggle("on", on);
  f.setAttribute("aria-pressed", on);
  f.querySelector(".front").setAttribute("aria-hidden", on);
  f.querySelector(".back").setAttribute("aria-hidden", !on);
}
document.addEventListener("click", (e) => {
  const f = e.target.closest && e.target.closest(".flip");
  if (!f || e.target.closest("a")) return;
  if (String(window.getSelection && getSelection()) !== "") return;
  flipToggle(f);
});
document.addEventListener("keydown", (e) => {
  const f = e.target.closest && e.target.closest(".flip");
  if (f && e.target === f && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    flipToggle(f);
  }
});
function renderEquations() {
  crumb.textContent = "Key equations";
  main.innerHTML = `
  ${chSwitch("equations")}
  <header class="stack"><div class="eyebrow">Chapter ${cn(CH)}</div><h1>Key equations</h1>
    <p class="muted small">The equation sheet for this chapter. Each section page in Learn lists every equation from that section.</p></header>
  <input class="search" id="eqq" type="search" placeholder="${esc(chapterExtras().eqHint || "Search the equations")}" aria-label="Search equations">
  <div class="stack" id="eqlist">
  ${sheetOf(CH)
    .map(
      (e) =>
        `<div class="eqitem" data-name="${esc(e.name.toLowerCase())} ${e.sec}">${flipCard(
          e.back,
          `<article class="card eqcard">
    <div class="head"><h3>${esc(e.name)}</h3>${e.sec ? `<span class="tag">${e.sec}</span>` : ""}</div>
    <div class="eq">\\[${e.tex}\\]</div>
  </article>`,
          e.name,
          "card",
        )}</div>`,
    )
    .join("")}
  </div>
  <p class="muted small" id="eqnone" hidden>No equation matches that search.</p>
  ${bookLine(bookOf(CH))}`;
  const q = document.getElementById("eqq");
  q.addEventListener("input", () => {
    const v = q.value.trim().toLowerCase();
    let n = 0;
    main.querySelectorAll(".eqitem").forEach((c) => {
      const ok = !v || c.dataset.name.includes(v);
      c.hidden = !ok;
      if (ok) n++;
    });
    document.getElementById("eqnone").hidden = n > 0;
  });
}
async function renderEqPicker(my) {
  const loaded = sayLoading("Loading chapters…", my);
  const r = await probeReady();
  if (my !== ROUTE_N) return;
  const l = pickOrder(r),
    last = +store("last-chapter");
  await Promise.all(l.map(fetchChapter));
  loaded();
  if (my !== ROUTE_N) return;
  crumb.textContent = "Key equations";
  const B = {};
  l.forEach((n) => {
    if (CACHE[n] && CACHE[n].D) B[n] = sheetOf(n);
  });
  const all = [];
  bookChs().forEach(([n]) => {
    if (!B[n]) return;
    B[n].forEach((e) => {
      const sc = e.sec || "";
      all.push({ n, e, sec: sc, key: (e.name + " " + sc + " chapter " + cn(n)).toLowerCase() });
    });
  });
  main.innerHTML = `
  ${bookSwitch("equations")}
  <header class="stack"><div class="eyebrow">Key equations${BOOKSEL === 2 ? " · Physics 2" : ""}</div><h1>Equations</h1>
    <p class="muted">Pick a chapter, or search the key equations of every chapter at once.</p></header>
  <input class="search" id="eqall" type="search" placeholder="Search all chapters" aria-label="Search the key equations of all chapters">
  <div class="stack" id="eqhits" hidden></div>
  <nav class="seclist chlist" id="eqchs" aria-label="Chapters">
    ${l.includes(last) ? pickRow(last, `#ch${last}/equations`, B[last] ? plural(B[last].length, "key equation") : "", true) : ""}
    ${readyList(r)
      .map((n) => pickRow(n, `#ch${n}/equations`, B[n] ? plural(B[n].length, "key equation") : "", false))
      .join("")}
  </nav>
  ${bookLine(BOOKSEL)}`;
  const q = document.getElementById("eqall"),
    hits = document.getElementById("eqhits"),
    chs = document.getElementById("eqchs");
  const MAX = 30;
  let tm = 0;
  q.addEventListener("input", (e) => {
    clearTimeout(tm);
    const find = () => {
      const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      if (!words.length) {
        hits.hidden = true;
        hits.innerHTML = "";
        chs.hidden = false;
        return;
      }
      const f = all.filter((x) => words.every((w) => x.key.includes(w)));
      chs.hidden = true;
      hits.hidden = false;
      hits.innerHTML =
        `<p class="muted small" aria-live="polite">${f.length ? (f.length > MAX ? `Showing ${MAX} of ${f.length} matches. Add a word to narrow it down.` : f.length + (f.length === 1 ? " match" : " matches") + " in " + plural(new Set(f.map((x) => x.n)).size, "chapter")) : "No equation matches that search."}</p>` +
        f
          .slice(0, MAX)
          .map(
            (x) => `<div class="stack eqhit" style="gap:6px">${flipCard(
              x.e.back,
              `<article class="card eqcard">
        <div class="head"><h3>${esc(x.e.name)}</h3><span class="tag">${x.sec || "Ch " + cn(x.n)}</span></div>
        <div class="eq">\\[${x.e.tex}\\]</div></article>`,
              x.e.name,
              "card",
            )}
        <a class="open small" href="#ch${x.n}/equations" style="align-self:flex-end">Chapter ${cn(x.n)} equations ›</a></div>`,
          )
          .join("");
      typeset(hits);
    };
    /* typing waits for a pause; coming back to the tab (restoreView) shows the results right away */
    if (e.isTrusted) tm = setTimeout(find, 200);
    else find();
  });
}
