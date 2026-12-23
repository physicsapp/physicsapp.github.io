/* What you see: the row of chapter buttons and the chapter lists on the Equations and Review tabs. */
"use strict";

/* ---------- chapter switcher (Equations and Garden pages) ---------- */
function readyList(r) {
  return bookChs()
    .map((c) => c[0])
    .filter((n) => r && r[n] !== false);
}
function chipsHTML(sub, r) {
  const l = readyList(r);
  if (l.length < 2) return "";
  return `<span class="lbl">Chapter</span><div class="chips">${l.map((n) => `<a class="chip" href="#ch${n}/${sub}"${n === CH ? ` aria-current="page"` : ""} aria-label="Chapter ${cn(n)}, ${esc(chTitle(n))}">${cn(n)}</a>`).join("")}</div>`;
}
function showCur(el) {
  const c = el && el.querySelector('[aria-current="page"]'),
    box = el && el.querySelector(".chips");
  if (c && box) box.scrollLeft = c.offsetLeft - box.offsetLeft - box.clientWidth / 2 + c.offsetWidth / 2;
}
/* the tapped number turns dark right away, while its chapter is still loading */
function markChip(h) {
  const c = main.querySelector(`a.chip[href="#${CSS.escape(h)}"]`);
  if (!c) return;
  main.querySelectorAll("a.chip[aria-current]").forEach((x) => x.removeAttribute("aria-current"));
  c.setAttribute("aria-current", "page");
}
function chSwitch(sub) {
  if (READY_V) {
    const h = chipsHTML(sub, READY_V);
    if (!h) return "";
    /* right after the page is drawn but before it is shown, so the row never shows up at Chapter 1 first and then moves */
    queueMicrotask(() => showCur(main.querySelector(".chswitch")));
    return `<nav class="chswitch" aria-label="Switch chapter">${h}</nav>`;
  }
  probeReady().then((r) => {
    const el = main.querySelector(".chswitch");
    if (!el) return;
    const h = chipsHTML(sub, r);
    if (h) {
      el.innerHTML = h;
      el.hidden = false;
      showCur(el);
    }
  });
  return `<nav class="chswitch" aria-label="Switch chapter" hidden></nav>`;
}
/* ---------- chapter pickers for the Equations and Review tabs ---------- */
const BOOK = {};
function fetchBook(n) {
  if (CACHE[n] && CACHE[n].D) return Promise.resolve(CACHE[n].D);
  if (BOOK[n]) return BOOK[n];
  BOOK[n] = fetch(bookFile(n), { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);
  return BOOK[n];
}
function pickOrder(r) {
  const l = readyList(r),
    last = +store("last-chapter");
  return l.includes(last) ? [last, ...l.filter((n) => n !== last)] : l;
}
function pickRow(n, href, meta, cur) {
  meta = [cur ? "Last opened" : "", meta].filter(Boolean).join(" · ");
  return `<a class="secrow${cur ? " cur" : ""}" href="${href}">
    <span class="n">${cn(n)}</span>
    <span class="t">${esc(chTitle(n))}${meta ? `<span class="meta" style="display:block">${meta}</span>` : ""}</span>
    <span class="chev" aria-hidden="true">›</span></a>`;
}
