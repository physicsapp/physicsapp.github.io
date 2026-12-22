/* What you see: one section's study page (summary, equations, worked examples). */
"use strict";

function renderSection(i) {
  const s = S[i],
    sm = SUMMARY[s.num];
  crumb.textContent = s.num + " " + s.title;
  const exs = EXS[s.num]
    ? EXS[s.num].map((x) => (x.book != null ? s.examples[x.book - 1] : x)).filter(Boolean)
    : s.examples;
  let callouts = (EQS[s.num] || []).map((e) => ({ name: e.name, tex: e.tex, back: e.back }));
  if (!EQS[s.num]) {
    callouts = s.callouts.map((t) => ({ tex: t }));
    if (!callouts.length)
      callouts = D.keyEquations.filter((e, j) => eqSec(j) === s.num).map((e) => ({ name: e.name, tex: e.tex }));
  }
  main.innerHTML = `
  <header class="stack">
    <div class="eyebrow">Section ${s.num}</div>
    <h1>${esc(s.title)}</h1>
    ${classDates(s.num) ? `<p class="classdate">In class ${classDates(s.num)}</p>` : ""}
  </header>
  ${
    sm
      ? `<section class="inshort">
    <div class="eyebrow">In short</div>
    <p>${esc(sm.s)}</p>
    ${sm.w ? `<p class="watch"><b>Watch out</b><span>${esc(sm.w)}</span></p>` : ""}
  </section>`
      : ""
  }
  <section class="stack"><h2>Key ideas from the book</h2><ul class="bullets">${s.keyConcepts.map((k) => `<li>${k}</li>`).join("")}</ul></section>
  ${callouts.length ? `<section class="stack"><h2>Equations to know</h2><div class="eqgrid">${callouts.map((e) => flipCard(e.back, `<div class="eqbox">${e.name ? `<div class="eqname">${esc(e.name)}</div>` : ""}\\[${e.tex}\\]</div>`, e.name)).join("")}</div></section>` : ""}
  ${
    exs.length
      ? `<section class="stack"><h2>Worked examples</h2>${exs
          .map(
            (ex, j) => `
    <details class="ex"><summary><span class="k">${s.num}.${j + 1}</span><span class="tt">${esc(ex.title || "Example")}</span><span class="plus" aria-hidden="true">+</span></summary>
    <div class="exbody">${ex.parts.map((p) => `<div class="part"><div class="lbl">${esc(p.label)}</div><div class="rich">${p.html}</div></div>`).join("")}</div></details>`,
          )
          .join("")}</section>`
      : ""
  }
  ${s.checks.length && store("showcyu") === true ? `<section class="stack"><h2>Check your understanding</h2>${s.checks.map((c) => `<div class="card"><div class="rich">${c.q}</div>${c.a ? `<details class="reveal"><summary>Show answer</summary><div class="ans rich">${c.a}</div></details>` : ""}</div>`).join("")}</section>` : ""}
  <section class="row">
    <button class="btn" id="goReview">Quick review of ${s.num}</button>
    ${bookOf(CH) === 1 ? `<a class="btn quiet" href="#read/${s.num}">Read the full section</a>` : `<a class="btn quiet" href="${bookUrl(i)}" target="_blank" rel="noopener">Read the full section</a>`}
  </section>
  <nav class="pager">
    ${i > 0 ? `<a href="${H(S[i - 1].num)}"><span>${S[i - 1].num}</span>${esc(S[i - 1].title)}</a>` : `<a href="${H("")}"><span>Chapter ${cn(CH)}</span>All sections</a>`}
    ${i < S.length - 1 ? `<a class="next" href="${H(S[i + 1].num)}"><span>${S[i + 1].num}</span>${esc(S[i + 1].title)}</a>` : `<a class="next" href="${H("review")}"><span>Next</span>Your garden</a>`}
  </nav>
  ${bookLine(bookOf(CH))}`;
  document.getElementById("goReview").onclick = () => startSession(s.num, false);
}
