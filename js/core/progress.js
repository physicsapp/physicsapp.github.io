/* What a student has answered, how far each plant has grown, and which question comes next. Saved on this phone only. */
"use strict";

/* ---------- progress and growth (saved on this device only) ---------- */
/* each chapter keeps its own garden: fb:progress-ch3, fb:progress-ch4, and so on */
let PKEY = "progress-ch3";
const GAP = [0, 1, 3, 7, 14],
  BLOOM = 1;
let DAY_OFF = 0;
function loadProg() {
  const p = store(PKEY);
  return Object.assign(
    { v: 2, items: {}, missions: {}, preview: false, grow: {}, days: {} },
    p && typeof p === "object" && p.items ? p : {},
  );
}
let PROG = loadProg(); /* replaced when a chapter loads */
/* NOSAVE: the last save didn't work, because the browser blocks saving or the phone is full. saveNote then says so */
let NOSAVE = false;
function saveProg() {
  NOSAVE = store(PKEY, PROG) === null;
}
/* The app can be open in two tabs. This reads the garden again right before it changes, so one tab doesn't erase what the other
   one added. If saving doesn't work, the garden in memory is all there is, so it stays. */
function freshProg() {
  if (!NOSAVE && store(PKEY)) PROG = loadProg();
}
function saveNote() {
  if (!NOSAVE && store("test", 1) !== null) return "";
  return `<p class="note err">Your garden isn't being saved. This browser is blocking it, or the phone is out of space. Allow cookies and website data for this site or free up some space, then open the app again.</p>`;
}
function today() {
  const d = new Date();
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5) + DAY_OFF;
}
function secItems(sec) {
  return ITEMS.filter((i) => i.sec === sec);
}
function secCount(sec) {
  return Math.min(CFG.toBloom, (PROG.grow || {})[sec] || 0);
}
function secFrac(sec) {
  if (PROG.preview) return 1;
  return Math.min(1, secCount(sec) / CFG.toBloom);
}
function isDue(it, t) {
  const r = PROG.items[it.id];
  return !!r && r.due <= t;
}
/* A question with fixed choices grows a plant once a day. A drill draws new numbers every time, so it counts every time. */
function canGrow(it, t) {
  const r = PROG.items[it.id];
  return it.type === "DRILL" || !r || r.lastRight !== t;
}
function reviewsToday() {
  return (PROG.days || {})[today()] || 0;
}
function dayCapped() {
  return CFG.perDay > 0 && reviewsToday() >= CFG.perDay;
}
function record(it, ok) {
  freshProg();
  const t = today();
  let r = PROG.items[it.id];
  const grows = ok && canGrow(it, t);
  if (!r) r = PROG.items[it.id] = { box: 0, due: t, last: -1, n: 0 };
  r.n++;
  if (ok) {
    if (r.box === 0 || r.due <= t) {
      r.box = Math.min(GAP.length - 1, r.box + 1);
      r.due = t + GAP[r.box];
    }
    if (grows) {
      PROG.grow = PROG.grow || {};
      PROG.grow[it.sec] = (PROG.grow[it.sec] || 0) + 1;
      r.lastRight = t;
    }
    delete r.miss;
  } else {
    r.box = Math.min(r.box, 1);
    r.due = t;
    r.miss = true;
  } /* a miss can come back in the very next review */
  r.last = t;
  saveProg();
}
/* A random pick of the questions that can still grow the plant today. Missed questions are about twice as
   likely to be picked as a new one, and questions due for spaced review a bit more likely, but none is certain,
   so other questions still come up in between. The order is shuffled. */
const W_MISS = 2,
  W_DUE = 1.5;
function queueFor(sec) {
  const t = today(),
    pool = ITEMS.filter((i) => (!sec || i.sec === sec) && canGrow(i, t));
  const w = (i) => {
    const r = PROG.items[i.id];
    return !r ? 1 : r.miss ? W_MISS : r.due <= t ? W_DUE : 1;
  };
  const pick = pool
    .map((i) => ({ i, k: Math.pow(Math.random(), 1 / w(i)) }))
    .sort((a, b) => b.k - a.k)
    .slice(0, CFG.perReview)
    .map((x) => x.i);
  return shuffle(pick);
}
/* the next plant to grow: the first section, in book order, that hasn't bloomed and still has questions for today */
function nextSec() {
  for (const s of SECS) {
    if (secFrac(s) >= BLOOM) continue;
    const n = queueFor(s).length;
    if (n) return { sec: s, n };
  }
  return null;
}
function nextDue() {
  const t = today();
  let best = null,
    n = 0;
  for (const i of ITEMS) {
    const r = PROG.items[i.id];
    if (!r || r.due <= t) continue;
    if (best === null || r.due < best) {
      best = r.due;
      n = 1;
    } else if (r.due === best) n++;
  }
  return best === null ? null : { days: best - t, n };
}
function bloomed() {
  return SECS.map((s) => secFrac(s) >= BLOOM);
}
