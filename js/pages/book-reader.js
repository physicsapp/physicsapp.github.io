/* What you see: the whole book (#read). */
"use strict";

/* ---------- the book reader ----------
   The full text of University Physics Volume 1 (all 17 chapters, end of chapter problems included) is in read/:
   read/contents.json lists the chapters and their files, read/chNN/text.json holds one chapter, and its figures sit next to it.
   These files are made by tools/fulltext.py from the OpenStax source files; don't edit them by hand.
   Pages: #read (contents, and saving the whole book for offline), #read/3 (introduction and contents of Chapter 3),
   #read/3.2 (a section), #read/3/review (key terms, key equations, summary), and the end of chapter pages
   #read/3/conceptual-questions, #read/3/problems, #read/3/additional-problems, #read/3/challenge.
   ":id" after any of them jumps to that figure, equation, example or problem (links inside the book use this). */
const OFF = "freebody"; /* the name of the offline copy; must match CACHE in sw.js */
const RKINDS = [
  ["conceptual-questions", "Conceptual Questions"],
  ["problems", "Problems"],
  ["additional-problems", "Additional Problems"],
  ["challenge", "Challenge Problems"],
];
const RONLINE = "https://openstax.org/books/university-physics-volume-1/pages/";
let RCON = null;
const RCH = {},
  RDONE = {};
const rdir = (n) => `read/ch${pad2(n)}/`;
const mb = (b) => (b / 1e6 < 0.95 ? (b / 1e6).toFixed(1) : Math.round(b / 1e6)) + " MB";
function readContents() {
  if (!RCON)
    RCON = fetch("read/contents.json", { cache: "no-cache" })
      .then((r) => {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .catch((e) => {
        RCON = null;
        throw e;
      });
  return RCON;
}
function readChapter(n) {
  if (!RCH[n])
    RCH[n] = fetch(rdir(n) + "text.json", { cache: "no-cache" })
      .then((r) => {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .then((d) => ((RDONE[n] = true), d))
      .catch((e) => {
        delete RCH[n];
        throw e;
      });
  return RCH[n];
}
function readFail(what) {
  main.innerHTML = `<a class="backlink" href="#read">‹ The whole book</a>
  <p class="note err">${navigator.onLine === false ? `You're offline, and ${what} isn't saved on this phone yet. Open it once with a connection, or save it from <a href="#read">the book's contents</a>, and it will work offline after that.` : `${what[0].toUpperCase() + what.slice(1)} didn't load. Check your connection and try again.`}</p>`;
}
/* ----- what's saved on this phone ----- */
async function savedShare(ch) {
  if (!window.caches) return null;
  try {
    const c = await caches.open(OFF);
    let have = 0;
    for (const f of ch.files) if (await c.match(rdir(ch.num) + f)) have++;
    return have / ch.files.length;
  } catch (e) {
    return null;
  }
}
/* gets a chapter's text from the site, unless the saved copy is already the newest one (read/contents.json has a
   fingerprint of each text file, made by tools/fulltext.py). "?check" makes sw.js skip the saved copy. */
async function saveNewText(ch) {
  const c = await caches.open(OFF),
    u = rdir(ch.num) + "text.json",
    have = await c.match(u);
  if (have) {
    const h = await crypto.subtle.digest("SHA-256", await have.arrayBuffer());
    if ([...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("").startsWith(ch.text)) return;
  }
  const r = await fetch(u + "?check=" + encodeURIComponent(APP_VERSION), { cache: "no-cache" });
  if (!r.ok) throw new Error(u);
  await c.put(u, r);
  delete RCH[ch.num];
}
/* Phones that saved a chapter before the credited photos were added (Dec 2026) have everything except those photos.
   This gets the photos, and the text that shows them, so the chapter counts as saved again. Answers true if it added any.
   Runs from warmOffline and from the whole book page; ADDING keeps the two from fetching the same chapter twice. */
const ADDING = {};
function addPhotos(ch) {
  if (!ADDING[ch.num])
    ADDING[ch.num] = (async () => {
      if (navigator.onLine === false || !(ch.photos || []).length) return false;
      const c = await caches.open(OFF),
        photos = new Set(ch.photos),
        miss = [];
      for (const f of ch.files)
        if (!(await c.match(rdir(ch.num) + f))) {
          if (!photos.has(f)) return false;
          miss.push(f);
        }
      if (!miss.length) return false;
      await saveChapter(ch, () => {});
      return true;
    })()
      .catch(() => false)
      .finally(() => delete ADDING[ch.num]);
  return ADDING[ch.num];
}
async function saveChapter(ch, step) {
  const c = await caches.open(OFF);
  await saveNewText(ch);
  const todo = ch.files.slice();
  const one = async () => {
    while (todo.length) {
      const u = rdir(ch.num) + todo.shift();
      if (!(await c.match(u))) {
        const r = await fetch(u, { cache: "no-cache" });
        if (!r.ok) throw new Error(u);
        await c.put(u, r);
      }
      step();
    }
  };
  await Promise.all([one(), one(), one(), one()]);
}
async function unsaveBook() {
  const c = await caches.open(OFF);
  for (const k of await c.keys()) if (new URL(k.url).pathname.includes("/read/ch")) await c.delete(k);
}
const persist = () => {
  try {
    navigator.storage && navigator.storage.persist && navigator.storage.persist();
  } catch (e) {}
};
/* ----- pages ----- */
async function renderRead(path, id, my) {
  let m;
  const key = path || "home";
  const here = main.querySelector(`[data-read="${key}"]`);
  if (here) {
    LASTHASH = location.hash;
    if (id) readJump(id);
    else if (VIEW[location.hash]) window.scrollTo(0, VIEW[location.hash].y);
    return "same";
  }
  if (!path) {
    crumb.textContent = "The book";
    main.innerHTML = `<p class="muted">Loading the book…</p>`;
    let con;
    try {
      con = await readContents();
    } catch (e) {
      if (my === ROUTE_N) readFail("the book's contents");
      return "failed";
    }
    if (my !== ROUTE_N) return "stale";
    readHome(con);
    return "drawn";
  }
  const n = +(path.match(/^(\d+)/) || [])[1];
  if (!(n >= 1 && n <= 17)) {
    location.replace("#read");
    return "stale";
  }
  crumb.textContent = "The book · Chapter " + n;
  if (!RDONE[n]) main.innerHTML = `<p class="muted">Loading Chapter ${n}…</p>`;
  let c;
  try {
    c = await readChapter(n);
  } catch (e) {
    if (my === ROUTE_N) readFail(`Chapter ${n} of the book`);
    return "failed";
  }
  if (my !== ROUTE_N) return "stale";
  if (path === String(n)) {
    readChapterPage(c);
    return "drawn";
  }
  if ((m = path.match(/^(\d+)\.(\d+)$/))) {
    const i = c.sections.findIndex((x) => x.num === path);
    if (i < 0) {
      location.replace("#read/" + n);
      return "stale";
    }
    readSection(c, i);
    return "drawn";
  }
  if ((m = path.match(/^\d+\/([a-z-]+)$/)) && (m[1] === "review" || RKINDS.some((k) => k[0] === m[1]))) {
    readReview(c, m[1]);
    return "drawn";
  }
  location.replace("#read/" + n);
  return "stale";
}
/* the order a reader pages through one chapter: introduction, sections, review, then each end of chapter page that exists */
function readPages(c) {
  const p = [[`#read/${c.num}`, "Introduction"]];
  c.sections.forEach((s) => p.push([`#read/${s.num}`, `${s.num} ${s.title}`]));
  p.push([`#read/${c.num}/review`, "Chapter Review"]);
  RKINDS.forEach(([k, t]) => {
    if (c.review.groups.some((g) => g.kind === k)) p.push([`#read/${c.num}/${k}`, t]);
  });
  return p;
}
function readPager(c, href) {
  const p = readPages(c),
    i = p.findIndex((x) => x[0] === href);
  const prev =
    i > 0
      ? p[i - 1]
      : c.num > 1
        ? [`#read/${c.num - 1}`, `Chapter ${c.num - 1}`, "Previous chapter"]
        : ["#read", "Contents", "The book"];
  const next =
    i < p.length - 1
      ? p[i + 1]
      : c.num < 17
        ? [`#read/${c.num + 1}`, `Chapter ${c.num + 1}`, "Next chapter"]
        : ["#read", "Contents", "The book"];
  const lab = (x) => {
    const mm = x[1].match(/^(\d+\.\d+) (.*)$/);
    return mm ? `<span>${mm[1]}</span>${esc(mm[2])}` : `<span>${x[2] || "Chapter " + c.num}</span>${esc(x[1])}`;
  };
  return `<nav class="pager"><a href="${prev[0]}">${lab(prev)}</a><a class="next" href="${next[0]}">${lab(next)}</a></nav>`;
}
/* The save box shows the right button from the start: fb:booksaved is true once the whole book was found saved, so it's drawn as
   saved right away. Without it, the buttons stay hidden until the check has an answer. marks() always checks the files again,
   and goes back to Save if any are missing. MARKRUN stops an older check that is still going when something newer starts. */
const SAVED_MSG = "The whole book is saved on this phone and opens with no signal.";
let MARKRUN = 0;
function readHome(con) {
  const known = store("booksaved") === true;
  const total = con.chapters.reduce((a, c) => a + c.bytes, 0);
  const askMsg = `Chapters you open are saved on this phone as you read. To have the whole book ready ahead of time, save it now (${mb(total)}, best on WiFi).`;
  const meta = (c, saved) =>
    `${plural(c.sections.length, "section")} · ${mb(c.bytes)}${saved ? ` · <span class="savedmark">Saved ✓</span>` : ""}`;
  main.innerHTML = `<div data-read="home" hidden></div>
  <a class="backlink" href="#chapters">‹ All chapters</a>
  <header class="stack"><div class="eyebrow">The whole book</div><h1>University Physics Volume 1</h1>
    <p class="muted">Every section's full text, the figures and tables, worked examples, and every end of chapter question and problem, with the book's answers to the odd numbered ones.</p></header>
  ${
    window.caches
      ? `<section class="card stack" id="savebox"><h2>Read it offline</h2>
    <p class="small" id="savemsg">${known ? SAVED_MSG : "Checking what's saved on this phone…"}</p>
    <div class="pbar" id="savebar" hidden><span></span></div>
    <div class="row" id="saverow"${known ? "" : ` style="visibility:hidden"`}><button type="button" class="btn" id="saveall"${known ? " hidden" : ""}>Save the whole book</button><button type="button" class="btn quiet" id="unsave"${known ? "" : " hidden"}>Remove it from this phone</button></div></section>`
      : ""
  }
  <nav class="seclist" aria-label="Chapters of the book">
    ${con.chapters
      .map(
        (c) => `<a class="secrow" href="#read/${c.num}"><span class="n">${c.num}</span>
      <span class="t">${esc(c.title)}<span class="meta" style="display:block" id="rs-${c.num}">${meta(c, known)}</span></span>
      <span class="chev" aria-hidden="true">›</span></a>`,
      )
      .join("")}
  </nav>
  ${bookLine(1)}`;
  if (!window.caches) return;
  const sa = document.getElementById("saveall"),
    un = document.getElementById("unsave"),
    row = document.getElementById("saverow"),
    bar = document.getElementById("savebar"),
    msg = document.getElementById("savemsg");
  let shown = known ? true : null; /* which button is up: true Remove, false Save, null neither yet */
  const show = (saved) => {
    if (saved === shown) return;
    shown = saved;
    sa.hidden = saved;
    un.hidden = !saved;
    row.style.visibility = "";
    msg.textContent = saved ? SAVED_MSG : askMsg;
  };
  const marks = async () => {
    const my = ++MARKRUN;
    let all = true,
      unsure = false;
    for (const c of con.chapters) {
      let f = await savedShare(c); /* null: the browser couldn't say */
      if (f !== null && f < 1 && (await addPhotos(c))) f = await savedShare(c);
      if (my !== MARKRUN) return;
      if (f === null) {
        unsure = true;
        continue;
      }
      const el = document.getElementById("rs-" + c.num);
      if (el) el.innerHTML = meta(c, f === 1);
      if (f !== 1 && all) {
        all = false;
        store("booksaved", false);
        show(false);
      }
    }
    if (all && !unsure) {
      store("booksaved", true);
      show(true);
    } else if (shown === null) show(false);
  };
  marks();
  sa.onclick = async () => {
    if (navigator.onLine === false) {
      msg.textContent = "You're offline. Connect to save the book.";
      return;
    }
    persist();
    MARKRUN++;
    sa.disabled = true;
    bar.hidden = false;
    const n = con.chapters.reduce((a, c) => a + c.files.length, 0);
    let k = 0;
    const step = () => {
      k++;
      bar.firstChild.style.width = ((100 * k) / n).toFixed(1) + "%";
      msg.textContent = `Saving… ${Math.round((100 * k) / n)}%`;
    };
    try {
      for (const c of con.chapters) await saveChapter(c, step);
      msg.textContent = "Saved.";
    } catch (e) {
      msg.textContent =
        "Saving stopped because the connection dropped. Tap Save again to finish; what's saved so far is kept.";
    }
    sa.disabled = false;
    bar.hidden = true;
    marks();
  };
  un.onclick = async () => {
    MARKRUN++;
    un.disabled = true;
    store("booksaved", false);
    await unsaveBook();
    un.disabled = false;
    show(false);
    msg.textContent = "Removed. Chapters you open are saved again as you read.";
    marks();
  };
}
function readChapterPage(c) {
  const href = `#read/${c.num}`;
  const nq = (k) => {
    const g = c.review.groups.find((x) => x.kind === k);
    return g ? g.sections.reduce((a, s) => a + s.items.length, 0) : 0;
  };
  main.innerHTML = `<a class="backlink" href="#read">‹ The whole book</a>
  <header class="stack" data-read="${c.num}"><div class="eyebrow">Chapter ${c.num}</div><h1>${esc(c.title)}</h1>
    ${c.num <= 15 ? `<a class="small" href="#ch${c.num}">Study Chapter ${c.num} in Freebody ›</a>` : ""}</header>
  <nav class="seclist" aria-label="Sections">
    ${c.sections.map((s) => `<a class="secrow" href="#read/${s.num}"><span class="n">${s.num}</span><span class="t">${esc(s.title)}</span><span class="chev" aria-hidden="true">›</span></a>`).join("")}
    <a class="secrow" href="#read/${c.num}/review"><span class="n">✦</span><span class="t">Chapter Review<span class="meta" style="display:block">Key terms, key equations, summary</span></span><span class="chev" aria-hidden="true">›</span></a>
    ${RKINDS.filter(([k]) => nq(k))
      .map(
        ([k, t]) =>
          `<a class="secrow" href="#read/${c.num}/${k}"><span class="n">?</span><span class="t">${t}<span class="meta" style="display:block">${plural(nq(k), k === "conceptual-questions" ? "question" : "problem")}</span></span><span class="chev" aria-hidden="true">›</span></a>`,
      )
      .join("")}
  </nav>
  ${window.caches ? `<p class="small muted" id="chsave"></p>` : ""}
  <article class="book"><h2>Introduction</h2>${c.intro.html}</article>
  ${readPager(c, href)}
  ${bookLine(1)}`;
  chapterSaveLine(c.num);
}
async function chapterSaveLine(n) {
  const el = document.getElementById("chsave");
  if (!el) return;
  let con;
  try {
    con = await readContents();
  } catch (e) {
    return;
  }
  const ch = con.chapters.find((x) => x.num === n);
  if (!ch) return;
  const f = await savedShare(ch);
  if (!document.body.contains(el)) return;
  if (f === 1) {
    el.innerHTML = `<span class="savedmark">Saved on this phone ✓</span> This chapter opens with no signal.`;
    return;
  }
  el.innerHTML = `<button type="button" class="btn quiet" id="chsavebtn">Save Chapter ${n} for offline (${mb(ch.bytes)})</button>`;
  document.getElementById("chsavebtn").onclick = async (e) => {
    const b = e.target;
    if (navigator.onLine === false) {
      el.textContent = "You're offline. Connect to save this chapter.";
      return;
    }
    persist();
    b.disabled = true;
    let k = 0;
    try {
      await saveChapter(ch, () => {
        k++;
        b.textContent = `Saving… ${Math.round((100 * k) / ch.files.length)}%`;
      });
    } catch (err) {
      el.textContent = "Saving stopped because the connection dropped. Try again with a connection.";
      return;
    }
    chapterSaveLine(n);
  };
}
function readSection(c, i) {
  const s = c.sections[i],
    href = `#read/${s.num}`;
  crumb.textContent = "The book · " + s.num;
  main.innerHTML = `<a class="backlink" href="#read/${c.num}">‹ Chapter ${c.num} contents</a>
  <header class="stack" data-read="${s.num}"><div class="eyebrow">Section ${s.num}</div><h1>${esc(s.title)}</h1></header>
  ${s.objectives.length ? `<section class="objbox"><div class="eyebrow">Learning objectives</div><p class="small">By the end of this section, you will be able to:</p><ul class="small">${s.objectives.map((o) => `<li>${o}</li>`).join("")}</ul></section>` : ""}
  <article class="book">${s.html}</article>
  ${c.num <= 15 ? `<section class="row"><a class="btn quiet" href="#ch${c.num}/${s.num}">Study ${s.num} in Freebody</a></section>` : ""}
  ${readPager(c, href)}
  ${bookLine(1)}`;
}
function readReview(c, kind) {
  const href = `#read/${c.num}/${kind}`,
    R = c.review;
  let body;
  if (kind === "review") {
    crumb.textContent = `The book · ${c.num} Review`;
    body = `<header class="stack" data-read="${c.num}/review"><div class="eyebrow">Chapter ${c.num} review</div><h1>Key terms, equations and summary</h1></header>
    <article class="book">
      ${R.terms.length ? `<h2>Key Terms</h2><dl>${R.terms.map((t) => `<div><dt>${t.t}</dt><dd>${t.d}</dd></div>`).join("")}</dl>` : ""}
      ${R.equations.length ? `<h2>Key Equations</h2>${R.equations.map((e) => `<div class="eqbox"><div class="eqname">${esc(e.name)}</div>\\[${e.tex}\\]</div>`).join("")}` : ""}
      ${R.summary.length ? `<h2>Summary</h2>${R.summary.map((x) => `<h3><a href="#read/${x.num}">${x.num} ${esc(x.title)}</a></h3><ul>${x.items.map((k) => `<li>${k}</li>`).join("")}</ul>`).join("")}` : ""}
    </article>`;
  } else {
    const g = R.groups.find((x) => x.kind === kind),
      t = RKINDS.find((x) => x[0] === kind)[1];
    crumb.textContent = `The book · ${c.num} ${t}`;
    const bySec = kind === "conceptual-questions" || kind === "problems";
    body = `<header class="stack" data-read="${c.num}/${kind}"><div class="eyebrow">Chapter ${c.num} · end of chapter</div><h1>${t}</h1>
      <p class="small muted">Answers from the book are under the odd numbered ones.</p></header>
    <article class="book">${g ? g.sections.map((x) => (bySec ? `<h2><a href="#read/${x.num}">${x.num} ${esc(x.title)}</a></h2>` : "") + x.items.join("")).join("") : ""}</article>`;
  }
  main.innerHTML = `<a class="backlink" href="#read/${c.num}">‹ Chapter ${c.num} contents</a>${body}${readPager(c, href)}${bookLine(1)}`;
}
/* scroll to a figure, equation, example or problem; opens any closed answer around it and flashes it */
function readJump(id) {
  let moved = false;
  const stop = () => {
    moved = true;
  };
  ["wheel", "touchstart", "keydown"].forEach((e) => window.addEventListener(e, stop, { once: true, passive: true }));
  const go = (first) => {
    if (moved) return;
    let el;
    try {
      el = document.getElementById(id);
    } catch (e) {}
    if (!el) return;
    for (let d = el.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) d.open = true;
    el.scrollIntoView({ block: el.offsetHeight > innerHeight * 0.6 ? "start" : "center" });
    if (first) {
      el.classList.remove("flash");
      void el.offsetWidth;
      el.classList.add("flash");
    }
  };
  [0, 250, 700, 1400, 2400].forEach((ms, k) => setTimeout(() => go(k === 0), ms));
}
