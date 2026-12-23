/* What every toy shares. The drawings themselves are in the chapter files next to this one.
   renderGame = the minigame page around the animation; runGame = plays it; partPopup = the "New part" popup;
   arrow and number helpers used by more than one toy. */
"use strict";

/* Each chapter's toy gets one part per bloomed section. A chapter without a toy yet just has its garden. */
const TOYS = {}; /* filled in by the chapter files: TOYS.ferris and so on */
const toy = () => TOYS[chapterExtras().toy] || null;
/* A toy's drawing. layers: the pictures from back to front, each one its own group, so the popup can find the new part.
   wide: for a toy about as wide as it is tall, so it isn't shown too small. */
const toyPicture = (layers, label, viewBox = "0 0 120 176", wide = false) =>
  `<svg${wide ? ' class="wide"' : ""} viewBox="${viewBox}" role="img" aria-label="${esc(label)}">${layers
    .filter(Boolean)
    .map((g) => `<g>${g}</g>`)
    .join("")}</svg>`;
/* ---------- new toy part popup ---------- */
/* shows the toy with the newly earned parts dropping into place; the new parts are found by
   comparing the toy drawn before and after, so it works for every toy without per toy code */
function partPopup(T, idx, haveIn) {
  const have = haveIn || bloomed(),
    before = have.map((h, i) => h && !idx.includes(i)),
    nHave = have.filter(Boolean).length,
    nAll = have.length,
    done = nHave === nAll;
  const names = idx.map((i) => T.parts[i]),
    list = names.length < 3 ? names.join(" and ") : names.slice(0, -1).join(", ") + ", and " + names[names.length - 1];
  const Thing = T.thing[0].toUpperCase() + T.thing.slice(1);
  const mk = (h) => {
    const t = document.createElement("template");
    t.innerHTML = T.svg(h, "").trim();
    return t.content.firstElementChild;
  };
  const art = mk(have),
    was = [...mk(before).children],
    same = (list) => new Set(list.map((e) => e.outerHTML)),
    old = same(was),
    now = same([...art.children]),
    fresh = [...art.children].filter((e) => !old.has(e.outerHTML));
  /* everything stays in one drawing, so a new part lands behind whatever is in front of it */
  const wrap = (e, name) => {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", name);
    e.before(g);
    g.append(e);
  };
  was.forEach((e) => {
    if (!fresh.length || now.has(e.outerHTML)) return;
    fresh[0].before(e); /* the dashed outline, or whatever was there before, fades away */
    wrap(e, "oldpart");
  });
  fresh.forEach((e) => wrap(e, "newpart"));
  art.setAttribute("aria-label", `${Thing} with ${nHave} of ${nAll} parts`);
  const d = document.createElement("dialog");
  d.className = "partpop";
  d.setAttribute("aria-labelledby", "pp-h");
  d.innerHTML = `<p class="small muted" style="margin:0">${idx.length > 1 ? "Sections" : "Section"} ${idx.map((i) => SECS[i]).join(" and ")} bloomed</p>
    <div class="toyart">${art.outerHTML}</div>
    <h2 id="pp-h">${done ? esc(T.ready) : `${idx.length > 1 ? "New parts" : "New part"}: ${esc(list)}`}</h2>
    <p class="small muted" style="margin:0">${done ? T.readyText : esc(T.count(nHave, nAll))}</p>
    <div class="pips" aria-hidden="true">${have.map((h, i) => `<span class="${h ? "on" : ""}${idx.includes(i) ? " new" : ""}"></span>`).join("")}</div>
    ${
      done
        ? `<a class="btn" href="${H(T.route)}" id="pp-go">${esc(T.go)}</a><button class="linkbtn" id="pp-x">Later</button>`
        : `<button class="btn" id="pp-x">Continue</button><button class="linkbtn" id="pp-g">See my garden</button>`
    }`;
  document.body.appendChild(d);
  d.addEventListener("close", () => d.remove());
  d.querySelector("#pp-x").onclick = () => d.close();
  const g = d.querySelector("#pp-g");
  if (g)
    g.onclick = () => {
      d.close();
      const bk = document.getElementById("back");
      if (bk) bk.click();
    };
  const go = d.querySelector("#pp-go");
  if (go)
    go.onclick = () => {
      SESS = null;
      d.close();
    };
  d.addEventListener("click", (e) => {
    if (e.target !== d) return;
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
  });
  window.addEventListener(
    "hashchange",
    () => {
      if (d.open) d.close();
    },
    { once: true },
  );
  if (d.showModal) d.showModal();
  else d.setAttribute("open", "");
  (d.querySelector("#pp-go") || d.querySelector("#pp-x")).focus();
}
/* Every minigame's animation starts with this: it clears the canvas, keeps it sharp on phone screens, and gives back
   ctx (to draw with), W and H (its size), and col, which looks up a color from style.css, like col("--accent"). */
function startCanvas() {
  const cv = document.getElementById("cv");
  if (!cv) return null;
  const W = cv.clientWidth || 320,
    H = cv.clientHeight || 340,
    dpr = window.devicePixelRatio || 1;
  if (cv.width !== Math.round(W * dpr)) {
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
  }
  const ctx = cv.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const cs = getComputedStyle(document.documentElement),
    col = (n) => cs.getPropertyValue(n).trim() || "#888";
  return { ctx, W, H, col };
}
/* a label with a soft edge in the background color, so it stays readable where it crosses a line or a path */
function clearLabel(ctx, col, text, x, y) {
  const color = ctx.fillStyle;
  ctx.save();
  ctx.setLineDash([]);
  ctx.lineJoin = "round";
  ctx.lineWidth = 4;
  ctx.strokeStyle = col("--card");
  ctx.strokeText(text, x, y);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
function dedupe(cs) {
  const seen = new Set();
  return shuffle(
    cs.filter((c) => {
      if (seen.has(c.t)) return false;
      seen.add(c.t);
      return true;
    }),
  );
}
let GAME = { k: 0, m: null, pick: null, state: "pick", raf: 0 };
/* Every toy's minigame works the same way: pick a mission, pick a prediction or a command, run it, see the result.
   Each toy gives a game object: title, names, make(k), sim(m) returning {tEnd,...}, draw(t,F,m), outcome(F,m), and button words.
   Two extras: svg: true gives draw an SVG instead of a canvas, and free: {name, go, open} adds free play that opens once every
   mission has been played (k is then "free"). */
function renderGame() {
  const T = toy(),
    G = T.game;
  crumb.textContent = T.eyebrow;
  cancelAnimationFrame(GAME.raf);
  if (GAME.state === "flying" && GAME.m) recordFlight();
  const have = bloomed();
  if (!have.every(Boolean)) {
    main.innerHTML = `<header class="stack"><div class="eyebrow">${T.eyebrow}</div><h1>${G.notReadyTitle}</h1></header>
    <section class="card rocketcard">${T.svg(have, `${T.thing[0].toUpperCase() + T.thing.slice(1)} parts collected`)}<div class="stack"><p>${G.notReady}</p><a class="btn" href="${H("review")}" style="width:max-content">Back to your garden</a></div></section>`;
    return;
  }
  const M = PROG.missions || {},
    freeOpen = !!G.free && G.names.every((_, k) => M[k] && M[k].flown);
  if (GAME.k === "free") {
    if (freeOpen) return G.free.open();
    GAME.k = 0;
  }
  if (!GAME.m) GAME.m = G.make(GAME.k);
  const m = GAME.m,
    flown = GAME.state !== "pick";
  main.innerHTML = `
  <header class="stack"><div class="eyebrow">${T.eyebrow}</div><h1>${G.title}</h1>${G.intro ? `<p class="muted">${G.intro}</p>` : ""}</header>
  <div class="chips" role="group" aria-label="Missions">
    ${freeOpen ? `<button class="chip" data-k="free" aria-pressed="false">${G.free.name}</button>` : ""}${G.names
      .map((n, k) => {
        const open = k === 0 || (M[k - 1] && M[k - 1].flown);
        return `<button class="chip" data-k="${k}" aria-pressed="${GAME.k === k}" ${open ? "" : "disabled"}>${k + 1}. ${n}${M[k] && M[k].star ? " ★" : ""}</button>`;
      })
      .join("")}${G.free && !freeOpen ? `<button class="chip" disabled>${G.free.name}</button>` : ""}
  </div>
  <section class="card stack">
    <p class="qtext">${m.q}</p>
    <div class="opts">${m.choices.map((c, j) => `<button class="opt${flown ? (c.ok ? " right" : GAME.pick === j ? " wrong" : "") : GAME.pick === j ? " chosen" : ""}" data-j="${j}" ${flown ? "disabled" : ""} aria-pressed="${GAME.pick === j}">${esc(c.t)}</button>`).join("")}</div>
    ${GAME.state === "pick" ? `<button class="btn big" id="launch" ${GAME.pick == null ? "disabled" : ""}>${GAME.pick == null ? G.pickFirst : G.go}</button>` : ""}
  </section>
  <div class="flightwrap paper">${G.svg ? `<svg id="cv" viewBox="0 0 180 170" preserveAspectRatio="xMidYMax meet" aria-label="${G.cvLabel}" role="img"></svg>` : `<canvas id="cv" aria-label="${G.cvLabel}" role="img"></canvas>`}</div>
  <div id="lres" aria-live="polite">${GAME.state === "done" ? gameResult() : ""}</div>
  <a class="btn quiet" href="${H("review")}" style="width:max-content">Back to your garden</a>`;
  main.querySelectorAll("[data-k]").forEach(
    (b) =>
      (b.onclick = () => {
        GAME = { k: b.dataset.k === "free" ? "free" : +b.dataset.k, m: null, pick: null, state: "pick", raf: 0 };
        renderGame();
        typeset(main);
      }),
  );
  main.querySelectorAll(".opt").forEach(
    (b) =>
      (b.onclick = () => {
        GAME.pick = +b.dataset.j;
        renderGame();
        typeset(main);
      }),
  );
  const lb = document.getElementById("launch");
  if (lb) lb.onclick = () => runGame();
  const nb = document.getElementById("again");
  if (nb)
    nb.onclick = () => {
      GAME = { k: GAME.k, m: null, pick: null, state: "pick", raf: 0 };
      renderGame();
      typeset(main);
    };
  const nx = document.getElementById("nextm");
  if (nx)
    nx.onclick = () => {
      GAME = { k: GAME.k < G.names.length - 1 ? GAME.k + 1 : "free", m: null, pick: null, state: "pick", raf: 0 };
      renderGame();
      typeset(main);
    };
  const F = G.sim(m);
  G.draw(GAME.state === "done" ? F.tEnd : 0, F, m);
}
function recordFlight() {
  const m = GAME.m;
  GAME.state = "done";
  const k = GAME.k;
  PROG.missions = PROG.missions || {};
  const prev = PROG.missions[k] || {};
  PROG.missions[k] = { flown: true, star: prev.star || !!m.choices[GAME.pick].ok };
  saveProg();
}
function gameResult() {
  const G = toy().game,
    m = GAME.m,
    c = m.choices[GAME.pick],
    F = G.sim(m);
  return `<div class="fb ${c.ok ? "good" : "bad"}"><b>${c.ok ? G.right : "Not this time."} ${G.outcome(F, m)}</b>${c.ok ? "" : `<p>${esc(c.fb || "")}</p>`}<div class="eqbox">\\[${m.work}\\]</div>${m.after ? `<p>${m.after}</p>` : ""}</div>
  <div class="row" style="margin-top:10px"><button class="btn quiet" id="again">${G.again}</button>${GAME.k < G.names.length - 1 ? `<button class="btn" id="nextm">Next mission</button>` : G.free ? `<button class="btn" id="nextm">${G.free.go}</button>` : ""}</div>`;
}
function runGame() {
  const G = toy().game,
    m = GAME.m,
    F = G.sim(m);
  GAME.state = "flying";
  main.querySelectorAll(".opt").forEach((b) => (b.disabled = true));
  const lb = document.getElementById("launch");
  if (lb) lb.remove();
  const cvEl = document.getElementById("cv");
  if (cvEl && cvEl.scrollIntoView) cvEl.scrollIntoView({ block: "center", behavior: "smooth" });
  const done = () => {
    if (GAME.m !== m || GAME.state !== "flying") return;
    recordFlight();
    if (!document.getElementById("cv")) return;
    renderGame();
    typeset(main);
    const lr = document.getElementById("lres");
    if (lr && lr.scrollIntoView) lr.scrollIntoView({ block: "nearest" });
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    done();
    return;
  }
  const real = (typeof G.ms === "function" ? G.ms(m) : G.ms) || 3600,
    t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / real);
    G.draw(k * F.tEnd, F, m);
    if (k < 1) GAME.raf = requestAnimationFrame(step);
    else setTimeout(done, 500);
  };
  GAME.raf = requestAnimationFrame(step);
}
const big = (x) => Number(x.toPrecision(3)).toLocaleString("en-US"),
  bigT = (x) => big(x).replace(/,/g, "{,}");
/* numbers for the bigger toys: 3 significant figures, commas in large values (plain text, then TeX) */
/* 1 decimal place, no ".0" on whole numbers */
const oneDecimal = (x) => {
  const r = Math.round(x * 10) / 10;
  return (Number.isInteger(r) ? String(r) : r.toFixed(1)).replace("-", "−");
};
/* 3 significant figures */
const round3 = (x) => Number(x.toPrecision(3));
const numberText = (x) => {
  const r = round3(x);
  return Math.abs(r) >= 1e4 ? Math.round(r).toLocaleString("en-US") : fmtNum(r);
};
const numberTex = (x) => numberText(x).replace(/,/g, "{,}").replace("−", "-");
