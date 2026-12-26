/* What you see: a review session, from the first question to the summary at the end. Also endless review. */
"use strict";

/* ---------- review: garden home, sessions, summary ---------- */
let SESS = null,
  GSEL = -1;
/* an unfinished session is saved on this device, so a student can stop and come back later to the same question */
let SKEY = "session-ch3";
function saveSess() {
  if (!SESS || SESS.done) {
    store(SKEY, null);
    return;
  }
  store(
    SKEY,
    Object.assign({}, SESS, { queue: SESS.queue.map((q) => Object.assign({}, q, { it: undefined, id: q.it.id })) }),
  );
}
function loadSess() {
  const s = store(SKEY);
  if (!s || !Array.isArray(s.queue) || s.done) return null;
  const byId = {};
  ITEMS.forEach((i) => (byId[i.id] = i));
  /* older builds added a retry at the end for each miss; drop any not yet answered */
  const queue = s.queue
    .filter((q) => byId[q.id] && !(!s.endless && q.retry && !q.answered))
    .map((q) => {
      const c = Object.assign({}, q, { it: byId[q.id] });
      delete c.id;
      return c;
    });
  let i = s.i;
  if (queue.length !== s.queue.length) i = queue.findIndex((q) => !q.answered);
  if (!queue.length || i < 0 || i >= queue.length) return null;
  return Object.assign(s, { queue, i, paused: true });
}
function pausedSess() {
  return SESS && !SESS.done && SESS.paused ? SESS : null;
}
function resumeLabel(P) {
  return P.endless ? "Keep going in endless review" : P.practice ? "Keep practicing" : `Keep growing ${P.sec}`;
}
/* ---------- endless review: every question in the chapter, shuffled, from every section ----------
   Works like practice (never grows plants, not limited by the daily review count). A miss comes back
   a few questions later as "Try again". End pauses it, so the spot is saved like any other session. */
function endlessSess() {
  const P = pausedSess();
  return P && P.endless ? P : null;
}
function startEndless() {
  if (endlessSess()) return resumeSess();
  const before = {};
  SECS.forEach((s) => (before[s] = secFrac(s)));
  SESS = {
    queue: shuffle(ITEMS.slice()).map((it) => ({ it })),
    i: 0,
    first: 0,
    firstN: 0,
    practice: true,
    endless: true,
    sec: null,
    before,
    done: false,
  };
  saveSess();
  GSEL = -1;
  if (location.hash === H("review")) {
    renderSession();
    typeset(main);
    window.scrollTo(0, 0);
  } else openPage(H("review"));
}
function endlessCard() {
  if (!ITEMS.length) return "";
  const E = endlessSess();
  return `<section class="card stack endcard">
    <div class="eyebrow">Endless review</div><h2>Every question in Chapter ${cn(CH)}</h2>
    <p class="small muted">All ${ITEMS.length} questions from every section, shuffled. A miss comes back a few questions later. It doesn't grow plants, so go as long as you like and stop any time.${E ? " Your spot is saved until you start another review." : ""}</p>
    <button class="btn quiet" id="endless" style="width:max-content">${E ? `Keep going · question ${E.i + 1} of ${E.queue.length}` : "Start endless review"}</button></section>`;
}
function resumeSess() {
  SESS.paused = false;
  saveSess();
  GSEL = -1;
  if (location.hash === H("review")) {
    renderSession();
    typeset(main);
    window.scrollTo(0, 0);
  } else openPage(H("review"));
}
function renderPaused() {
  const Ss = SESS;
  crumb.textContent = "Paused";
  main.innerHTML = `
  <header class="stack"><div class="eyebrow">${Ss.endless ? "Endless review" : Ss.practice ? "Practice" : "Review"} paused</div><h1>Your spot is saved</h1>
    <p class="muted">You're on question ${Ss.i + 1} of ${Ss.queue.length}${Ss.sec ? ` in section ${Ss.sec}` : ""}. Answers you already gave are counted. Come back any time, even after closing the app, and you'll pick up right here.</p></header>
  <div class="row">
    <button class="btn" id="resume">${resumeLabel(Ss)}</button>
    <a class="btn quiet" href="${H("review")}" id="back">Back to your garden</a>
  </div>
  ${Ss.endless && Ss.firstN ? `<button class="linkbtn" id="score">Finish and see my score (${Ss.first} of ${Ss.firstN} right so far)</button>` : ""}`;
  document.getElementById("resume").onclick = resumeSess;
  const sc = document.getElementById("score");
  if (sc)
    sc.onclick = () => {
      Ss.paused = false;
      Ss.quit = true;
      renderSummary();
      typeset(main);
      window.scrollTo(0, 0);
    };
  document.getElementById("back").onclick = (e) => {
    e.preventDefault();
    GSEL = -1;
    renderGarden();
    typeset(main);
    window.scrollTo(0, 0);
  };
}
function startSession(sec, practice) {
  const P = pausedSess();
  if (P && P.sec === sec && !!P.practice === !!practice) return resumeSess();
  if (!practice && dayCapped()) practice = true;
  let items = practice ? shuffle(ITEMS.filter((i) => !sec || i.sec === sec)).slice(0, CFG.perReview) : queueFor(sec);
  if (!items.length) {
    items = shuffle(ITEMS.filter((i) => !sec || i.sec === sec)).slice(0, CFG.perReview);
    practice = true;
  }
  const before = {};
  SECS.forEach((s) => (before[s] = secFrac(s)));
  SESS = { queue: items.map((it) => ({ it })), i: 0, first: 0, firstN: 0, practice, sec, before, done: false };
  saveSess();
  GSEL = -1;
  if (location.hash === H("review")) {
    renderSession();
    typeset(main);
    window.scrollTo(0, 0);
  } else openPage(H("review"));
}
function renderSession() {
  const Ss = SESS;
  crumb.textContent = Ss.endless ? "Endless review" : Ss.practice ? "Practice" : "Review";
  if (Ss.i >= Ss.queue.length) return renderSummary();
  const q = Ss.queue[Ss.i],
    it = q.it;
  if (it.type === "DRILL" && !q.inst) {
    try {
      q.inst = makeDrill(it);
    } catch (e) {
      Ss.i++;
      return renderSession();
    }
  }
  const prompt = it.type === "DRILL" ? q.inst.q : it.q;
  let choices = "";
  if (it.type === "DRILL") choices = q.inst.choices.map((c, j) => optBtn(q, j, c.t, c.ok)).join("");
  else if (!it.tap) choices = it.o.map((o, j) => optBtn(q, j, o, j === it.c)).join("");
  main.innerHTML = `
  ${saveNote()}
  <div class="sesshead">
    ${
      Ss.endless
        ? `<div class="endhead"><div class="endnums"><span>Question ${Ss.i + 1} of ${Ss.queue.length}</span><span>${Ss.first} of ${Ss.firstN} right</span></div>
      <div class="ebar" role="progressbar" aria-label="Endless review progress" aria-valuemin="0" aria-valuemax="${Ss.queue.length}" aria-valuenow="${Ss.i}"><span style="width:${((100 * Ss.i) / Ss.queue.length).toFixed(1)}%"></span></div></div>`
        : `<div class="dots" aria-label="Item ${Ss.i + 1} of ${Ss.queue.length}">${Ss.queue.map((x, j) => `<span class="dot${j < Ss.i ? (x.ok ? " ok" : " no") : j === Ss.i ? " cur" : ""}"></span>`).join("")}</div>`
    }
    <button class="linkbtn" id="quit">End</button>
  </div>
  <article class="card stack qcard">
    <div class="probhead"><span>${it.sec} ${esc(secTitle(it.sec))}</span><span>${q.retry ? "Try again" : Ss.endless ? "Endless" : Ss.practice ? "Practice" : ""}</span></div>
    <p class="qtext">${esc(prompt)}</p>
    ${it.plot ? graphSVG(it, q) : ""}
    ${it.tap && !q.answered ? `<p class="small muted">Tap the graph, then check your answer.</p>` : ""}
    ${choices ? `<div class="opts">${choices}</div>` : ""}
    ${q.answered ? "" : `<div id="checkwrap"></div>`}
    <div id="fb">${q.answered ? feedback(q) : ""}</div>
  </article>
  ${q.answered ? `<div class="nextbar"><button class="btn big" id="next">${Ss.i + 1 < Ss.queue.length ? "Next" : "Finish"}</button></div>` : ""}`;
  document.getElementById("quit").onclick = () => {
    Ss.paused = true;
    saveSess();
    renderPaused();
    typeset(main);
    window.scrollTo(0, 0);
  };
  /* a tap only selects; the answer counts when the student presses Check answer */
  const showCheck = () => {
    const w = document.getElementById("checkwrap");
    if (!w || w.firstChild) return;
    w.innerHTML = `<button class="btn big checkbtn" id="check">Check answer</button>`;
    document.getElementById("check").onclick = () => {
      if (q.answered) return;
      if (it.tap) {
        if (q.tapT == null) return;
        answer(
          q,
          it.tap.ts.some((x) => Math.abs(x - q.tapT) <= it.tap.tol),
        );
      } else {
        if (q.sel == null) return;
        const b = main.querySelector(`.opt[data-j="${q.sel}"]`);
        q.pick = q.sel;
        answer(q, !!b && b.dataset.ok === "1");
      }
    };
  };
  main.querySelectorAll(".opt").forEach(
    (b) =>
      (b.onclick = () => {
        if (q.answered) return;
        q.sel = +b.dataset.j;
        main.querySelectorAll(".opt").forEach((o) => {
          const on = o === b;
          o.classList.toggle("chosen", on);
          o.setAttribute("aria-pressed", on ? "true" : "false");
        });
        showCheck();
      }),
  );
  if (it.tap && !q.answered) wireTap(it, q, showCheck);
  if (!q.answered && (it.tap ? q.tapT != null : q.sel != null)) showCheck();
  const nx = document.getElementById("next");
  if (nx) {
    nx.onclick = () => {
      Ss.i++;
      saveSess();
      renderSession();
      typeset(main);
      window.scrollTo(0, 0);
    };
    nx.focus({ preventScroll: true });
  }
}
function optBtn(q, j, text, ok) {
  let cls = "opt";
  if (q.answered) {
    if (ok) cls += " right";
    else if (q.pick === j) cls += " wrong";
  } else if (q.sel === j) cls += " chosen";
  return `<button class="${cls}" data-j="${j}" data-ok="${ok ? 1 : 0}" ${q.answered ? "disabled" : ""}>${esc(text)}</button>`;
}
function answer(q, ok) {
  const Ss = SESS;
  q.answered = true;
  q.ok = ok;
  if (!q.retry) {
    Ss.firstN++;
    if (ok) Ss.first++;
    if (!Ss.practice) record(q.it, ok);
  }
  if (Ss.endless && !ok)
    Ss.queue.splice(Math.min(Ss.queue.length, Ss.i + 4 + Math.floor(Math.random() * 4)), 0, { it: q.it, retry: true });
  saveSess();
  renderSession();
  /* once the equations are drawn and the explanation has its real height, it moves up until the Next button doesn't cover it */
  Promise.resolve(typeset(main)).then(() => {
    const bar = main.querySelector(".nextbar");
    if (bar && SESS === Ss && Ss.queue[Ss.i] === q) showAbove(document.getElementById("fb"), bar.offsetHeight + 10);
  });
}
function feedback(q) {
  const it = q.it;
  let extra = "";
  if (it.type === "DRILL" && !q.ok) {
    const c = q.inst.choices[q.pick];
    if (c && c.fb) extra = `<p>${esc(c.fb)}</p>`;
  }
  const work =
    it.type === "DRILL" && q.inst.work
      ? `<div class="eqbox" data-stack="${esc(stackTex(q.inst.work))}">\\[${q.inst.work}\\]</div>`
      : "";
  const why = it.why ? `<p>${esc(it.why)}</p>` : "";
  const head = q.ok
    ? q.retry
      ? "Got it this time"
      : "Correct"
    : SESS && SESS.endless
      ? "Not quite. It will come back in a few questions."
      : SESS && SESS.practice
        ? "Not quite."
        : "Not quite. This one will come back soon for another try.";
  return `<div class="fb ${q.ok ? "good" : "bad"}"><b>${head}</b>${extra}${why}${work}</div>`;
}
function renderSummary() {
  const Ss = SESS;
  if (!Ss.counted && !Ss.practice && Ss.firstN > 0) {
    Ss.counted = true;
    const t = today();
    freshProg();
    PROG.days = PROG.days || {};
    PROG.days[t] = (PROG.days[t] || 0) + 1;
    for (const k of Object.keys(PROG.days)) if (+k < t - 30) delete PROG.days[k];
    saveProg();
  }
  Ss.done = true;
  saveSess();
  crumb.textContent = "Session done";
  const after = {};
  SECS.forEach((s) => (after[s] = secFrac(s)));
  const grown = SECS.map((s, i) => ({ s, i, b: Ss.before[s], a: after[s] })).filter((x) => x.a > x.b + 1e-9);
  const newBloom = grown.filter((x) => x.b < BLOOM && x.a >= BLOOM);
  /* keep growing the same section until it blooms, then move on to the next one */
  const same = !Ss.practice && Ss.sec && secFrac(Ss.sec) < BLOOM && queueFor(Ss.sec).length ? Ss.sec : null;
  const nxSec = dayCapped() ? null : same || (nextSec() || {}).sec || null;
  main.innerHTML = `
  <header class="stack"><div class="eyebrow">${Ss.endless ? "Endless review" : Ss.practice ? "Practice" : "Review"} ${Ss.quit ? "ended" : "done"}</div>
    <h1>${Ss.firstN ? `${Ss.first} of ${Ss.firstN} right on the first try` : "No items answered"}</h1></header>
  ${saveNote()}
  ${
    grown.length
      ? `<section class="paper garden grown">${grown.map((x) => `<div class="pot static" data-i="${x.i}" data-b="${x.b}" data-a="${x.a}">${plantSVG(x.b, x.i, "")}<span class="potlbl"><b>${x.s}</b> grew</span></div>`).join("")}</section>`
      : `<p class="muted">${Ss.endless ? (Ss.quit ? "Endless review doesn't grow plants. Start a new round any time." : "You made it through every question in the chapter.") : Ss.practice ? "Practice doesn't grow plants, so it's a safe place to try things." : "No growth this time. Missed questions come back soon, mixed in with the others."}</p>`
  }
  ${!Ss.practice && Ss.sec ? `<p class="small muted">Section ${Ss.sec}: ${secCount(Ss.sec)} of ${CFG.toBloom} right answers.</p>` : ""}
  ${newBloom.map((x) => `<p class="note good">Section ${x.s} bloomed.${toy() && toy().parts[x.i] ? ` It added the ${toy().parts[x.i]} to your ${toy().thing}.` : ""}</p>`).join("")}
  <div class="row">
    <a class="btn" href="${H("review")}" id="back">Back to your garden</a>
    ${Ss.endless ? `<button class="btn quiet" id="eagain">New endless round</button>` : ""}
    ${nxSec && !Ss.practice ? `<button class="btn quiet" id="again">${nxSec === Ss.sec ? `Keep growing ${nxSec}` : `Next: grow ${nxSec}`}</button>` : ""}
  </div>
  ${dayCapped() && !Ss.practice ? `<p class="small muted">That's today's ${CFG.perDay === 1 ? "review" : plural(CFG.perDay, "review")}. Come back tomorrow to keep growing.</p>` : ""}`;
  document.getElementById("back").onclick = (e) => {
    e.preventDefault();
    SESS = null;
    renderGarden();
    typeset(main);
    window.scrollTo(0, 0);
  };
  const ag = document.getElementById("again");
  if (ag)
    ag.onclick = () => {
      SESS = null;
      startSession(nxSec, false);
    };
  const ea = document.getElementById("eagain");
  if (ea)
    ea.onclick = () => {
      SESS = null;
      startEndless();
    };
  const cells = [...main.querySelectorAll(".pot.static")];
  if (!cells.length) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches,
    t0 = performance.now(),
    dur = 1400;
  const T = toy(),
    earned = T && !Ss.practice ? newBloom.map((x) => x.i).filter((i) => T.parts[i]) : [];
  if (earned.length) {
    const mark = cells[0];
    setTimeout(
      () => {
        if (document.body.contains(mark)) partPopup(T, earned);
      },
      reduce ? 300 : 1900,
    );
  }
  const frame = (now) => {
    const k = reduce ? 1 : Math.min(1, (now - t0) / dur),
      e = ease(k);
    cells.forEach((c) => {
      const b = +c.dataset.b,
        a = +c.dataset.a,
        i = +c.dataset.i;
      const svg = c.querySelector("svg");
      if (svg) svg.outerHTML = plantSVG(b + (a - b) * e, i, `Section ${SECS[i]} plant`);
    });
    if (k < 1) requestAnimationFrame(frame);
  };
  setTimeout(() => requestAnimationFrame(frame), reduce ? 0 : 350);
}
