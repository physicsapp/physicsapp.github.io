/* What you see: one chapter's garden page. The plants are drawn in js/drawings/plants.js. */
"use strict";

function secTitle(sec) {
  const s = S.find((x) => x.num === sec);
  return s ? s.title : "";
}
function startCard() {
  const nx = nextSec(),
    allBloom = SECS.every((s) => secFrac(s) >= BLOOM);
  const P = pausedSess();
  if (P && !P.endless)
    return `<button class="btn big" id="resume">${resumeLabel(P)} · question ${P.i + 1} of ${P.queue.length}</button>
    <p class="small muted">You stopped partway through, and your spot is saved. Tapping a different plant starts that section instead.</p>`;
  if (allBloom) return ""; /* endless review and tapping a plant cover practice */
  if (dayCapped())
    return `<h2>That's today's ${CFG.perDay === 1 ? "review" : plural(CFG.perDay, "review")}</h2>
    <p class="muted small">Come back tomorrow to keep growing, or tap a plant to practice it.</p>`;
  if (nx)
    return `<button class="btn big" id="go">Grow ${nx.sec} · ${plural(nx.n, "question")}</button>
    <p class="small muted">${esc(secTitle(nx.sec))}: ${secCount(nx.sec)} of ${CFG.toBloom} right answers so far. About ${Math.max(1, Math.round(nx.n * 0.4))} minutes.</p>`;
  return `<h2>All caught up for today</h2><p class="muted small">You've answered every question that can still grow a plant today. Come back tomorrow, or tap a plant to practice it.</p>`;
}
function howGrow() {
  const per = CFG.perReview,
    need = CFG.toBloom,
    n = Math.ceil(need / per);
  return `<li>Each section has its own plant. Every question you get right on the first try grows it a little, and ${plural(need, "right answer")} make it bloom.</li>
      <li>A review is ${plural(per, "question")}, so a plant can bloom in ${n === 1 ? "one review" : `about ${n} reviews`}. Go as fast as you like.</li>
      <li>A question with set choices grows a plant once a day. Number drills get new numbers every time, so they count every time.</li>
      <li>A wrong answer never shrinks a plant. The question comes back soon, mixed in with the others, for another try.</li>
      ${CFG.perDay > 0 ? `<li>You can do ${CFG.perDay === 1 ? "one review" : `up to ${CFG.perDay} reviews`} a day. Practice is always open.</li>` : ""}
      <li>Your garden is saved on this device only. Nobody else can see it.</li>`;
}
function renderGarden() {
  if (SESS && !SESS.done && !SESS.paused) return renderSession();
  freshProg();
  crumb.textContent = "Your garden";
  const nx = nextSec(),
    have = bloomed(),
    nHave = have.filter(Boolean).length,
    T = toy(),
    nAll = have.length;
  const start = startCard();
  const cols = nAll <= 3 ? nAll : nAll === 4 ? 2 : 3;
  main.innerHTML = `
  ${chSwitch("review")}
  <header class="stack"><div class="eyebrow">Chapter ${cn(CH)} · only you can see this</div><h1>Your garden</h1></header>
  ${saveNote()}
  ${PROG.preview ? `<p class="note">Preview mode is on: every plant shows fully grown. <button class="linkbtn" id="pvoff">Turn it off</button></p>` : ""}
  <section class="paper garden" aria-label="Plants, one per section" style="grid-template-columns:repeat(${cols},1fr)">
    ${SECS.map((s, i) => {
      const f = secFrac(s);
      return `<button class="pot${GSEL === i ? " sel" : ""}" data-i="${i}" aria-expanded="${GSEL === i}">
      ${plantSVG(f, i, `Section ${s} plant, ${stageName(f)}`)}<span class="potlbl"><b>${s}</b> ${stageName(f)}</span></button>`;
    }).join("")}
  </section>
  ${isIOS() && !standalone() && Object.keys(PROG.grow).length ? `<p class="small muted">Safari can clear this garden if you don't open the app for about a week. The Home Screen app keeps it safer. You can also copy a backup code (below) now and then, so you can bring your garden back.</p>` : ""}
  ${GSEL >= 0 ? potDetail(GSEL) : ""}
  ${start ? `<section class="card stack startcard">${start}</section>` : ""}
  ${endlessCard()}
  ${
    T
      ? `<section class="card rocketcard">
    ${T.svg(have, `${T.thing[0].toUpperCase() + T.thing.slice(1)} with ${nHave} of ${nAll} parts`)}
    <div class="stack" style="min-width:0">
      <div class="eyebrow">${T.eyebrow}</div>
      <h2>${nHave === nAll ? T.ready : T.count(nHave, nAll)}</h2>
      <p class="small muted">${nHave === nAll ? T.readyText : T.wait}</p>
      ${nHave === nAll ? `<a class="btn" href="${H(T.route)}" style="width:max-content">${T.go}</a>` : ""}
    </div>
  </section>`
      : ""
  }
  <details class="card howgrow"><summary><b>How the garden grows</b></summary>
    <ul class="bullets small">${howGrow()}</ul></details>
  <details class="card"><summary><b>Back up or move your garden</b></summary>
    <div class="stack" style="margin-top:10px">
      <p class="small muted">Copy this code somewhere safe. It holds your gardens from every chapter. Paste it here on another device, or after clearing your browser, to get them back.</p>
      <textarea class="code" id="bk-out" readonly rows="3" aria-label="Your backup code"></textarea>
      <div class="row"><button class="btn quiet" id="bk-copy">Copy code</button><span class="small muted" id="bk-msg" aria-live="polite"></span></div>
      <label class="small" for="bk-in">Restore from a code</label>
      <textarea class="code" id="bk-in" rows="3" placeholder="Paste a backup code"></textarea>
      <div class="row"><button class="btn quiet" id="bk-restore">Restore</button></div>
      <div id="bk-confirm"></div>
    </div></details>`;
  main.querySelectorAll(".pot").forEach(
    (b) =>
      (b.onclick = () => {
        const i = +b.dataset.i;
        GSEL = GSEL === i ? -1 : i;
        renderGarden();
        typeset(main);
        if (GSEL >= 0) requestAnimationFrame(() => showAbove(main.querySelector(".potdetail")));
      }),
  );
  const go = document.getElementById("go");
  if (go) go.onclick = () => startSession(nx.sec, false);
  const rs = document.getElementById("resume");
  if (rs) rs.onclick = resumeSess;
  const en = document.getElementById("endless");
  if (en) en.onclick = startEndless;
  const pv = document.getElementById("pvoff");
  if (pv)
    pv.onclick = () => {
      freshProg();
      PROG.preview = false;
      saveProg();
      renderGarden();
    };
  main
    .querySelectorAll("[data-focus]")
    .forEach((b) => (b.onclick = () => startSession(b.dataset.focus, b.dataset.practice === "1")));
  wireBackup();
}
function potDetail(i) {
  const s = SECS[i],
    l = secItems(s),
    t = today();
  const fresh = l.filter((it) => !PROG.items[it.id]).length;
  const P = pausedSess(),
    mine = P && P.sec === s;
  const can = mine ? !P.practice : secFrac(s) < BLOOM && !dayCapped() && queueFor(s).length > 0;
  return `<section class="card stack potdetail" aria-live="polite">
    <div class="eyebrow">Section ${s}</div><h2>${esc(secTitle(s))}</h2>
    <p class="small muted">${secCount(s)} of ${CFG.toBloom} right answers · ${plural(l.length, "question")}, ${fresh} not tried yet</p>
    <div class="row">
      <button class="btn" data-focus="${s}" data-practice="${can ? 0 : 1}">${mine ? `Continue ${s}` : can ? `Grow ${s}` : `Practice ${s}`}</button>
      <a class="btn quiet" href="${H(s)}">Read ${s}</a>
    </div></section>`;
}
