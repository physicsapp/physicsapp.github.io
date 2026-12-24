/* Freebody offline support (service worker): what the phone keeps, so the app opens fast and works with no signal.

   Two places:
   - The app itself, in a small cache named "freebody-app". The first page is saved as ONE ready made file: index.html with
     style.css, part 1 of the code, settings.txt and schedule.txt already inside it (makePage below). Parts 2 and 3 of the code are
     one more file each, saved/part2.json and saved/part3.json. MathJax, the fonts and the icons are kept here too.
   - Everything else (chapters, notes, pictures, the book) in one database named "freebody".
   Why it's done this way: before an iPhone shows a web app's first page, it reads through every file the app has in its caches.
   With the whole book saved that was over 1,000 files, at every opening. A database counts as one file. And one ready made page
   opens much faster than 45 separate ones. So please don't save pictures or chapters in a cache again.

   How it answers:
   - The app: always the saved page, right away, with or without a connection. The site is asked afterward (check below). A new
     version is only used once every file it needs is on the phone, so nobody waits for a download or gets half of an update.
   - Chapters, notes and pictures: the saved copy right away, then a quiet look at the site. If the site's copy is different it's
     saved, and the page is told, so an edit shows up a moment later (js/core/updates.js).
   - A download that was cut off is never saved, and neither is a chapter file or a version of the app with a mistake that would
     break it (fromSite, saveApp). The phone keeps the last good copy; the About page tells about a chapter file's mistake.
   - The open page is what asks for a new version. If it doesn't, this file does (lookAnyway), so a phone can't get stuck on a
     version that breaks while it opens. Upload a good one, and phones get it the next time or two they open the app.
   js/core/offline.js saves every chapter in the background, and the book reader's Save buttons save the book.
   Nothing here sends anything anywhere.
   If you change this file, change SW_VERSION too so phones pick up the new copy. */
const SW_VERSION = "12/24a";
/* the last line of this file sets it to true. If the end is missing, the file was cut off on the way and must not take over */
let allHere = false;
self.addEventListener("install", e => { if (!allHere) e.waitUntil(Promise.reject(new Error("sw.js was cut off"))); });
/* for the opening time on the About page: when the phone woke this worker, and when it was last asked for the first page */
const UP = Date.now();
let asked = 0;
let heard = 0; // when an open page last asked for a new version
const APP = "freebody-app";
const OLD = "freebody"; // the cache where versions before 12/24a kept everything. js/core/saved-files.js empties it
const BASE = new URL("./", self.location.href);
const MATH = "vendor/mathjax/tex-svg.js";
const EXTRAS = [
  "manifest.webmanifest", "icons/icon-192.png", "icons/apple-touch-icon.png",
  "fonts/archivo-latin-wdth-normal.woff2", "fonts/archivo-latin-ext-wdth-normal.woff2",
  "fonts/source-sans-3-latin-wght-normal.woff2", "fonts/source-sans-3-latin-wght-italic.woff2",
  "fonts/source-sans-3-latin-ext-wght-normal.woff2", "fonts/source-sans-3-latin-ext-wght-italic.woff2",
  "fonts/source-sans-3-greek-wght-normal.woff2", "fonts/source-sans-3-greek-wght-italic.woff2",
  "fonts/ibm-plex-mono-latin-400-normal.woff2", "fonts/ibm-plex-mono-latin-500-normal.woff2"
];
const SOURCE = "saved/source.html"; // index.html as it is on the site, to tell when it changes

const full = p => new URL(p, BASE).href;
/* a file's name inside the app, like book/ch05.json, or null for anything that isn't on this site */
const nameOf = u => {
  const x = new URL(u);
  return x.origin === BASE.origin && x.pathname.startsWith(BASE.pathname) ? decodeURIComponent(x.pathname.slice(BASE.pathname.length)) : null;
};
const isData = p => /^(book2?|notes2?|img|read)\/./.test(p) || p === "settings.txt" || p === "schedule.txt";
const isCode = p => p === "style.css" || /^js\/.+\.js$/.test(p);

/* ---------- the database ---------- same one as in js/core/saved-files.js: name of the file -> {t: its type, b: its bytes} */
let DB = null;
const openDb = () => DB || (DB = new Promise((ok, no) => {
  const q = indexedDB.open("freebody", 1);
  q.onupgradeneeded = () => q.result.createObjectStore("files");
  q.onsuccess = () => {
    const d = q.result;
    d.onclose = () => { DB = null; };
    d.onversionchange = () => { DB = null; d.close(); };
    ok(d);
  };
  q.onerror = () => no(q.error);
}).catch(e => { DB = null; throw e; }));
/* iPhones sometimes close the database while the app is in the background, so a failed try opens it once more */
async function db(mode, work, again) {
  try {
    const d = await openDb();
    return await new Promise((ok, no) => {
      const t = d.transaction("files", mode), q = work(t.objectStore("files"));
      t.oncomplete = () => ok(q && q.result);
      t.onerror = t.onabort = () => no(t.error);
    });
  } catch (e) {
    if (again) throw e;
    DB = null;
    return db(mode, work, true);
  }
}
let oldGone = false;
async function inOld(key) {
  if (oldGone) return;
  if (!(await caches.has(OLD))) { oldGone = true; return; }
  return (await caches.open(OLD)).match(key);
}
async function savedFile(p) {
  const f = await db("readonly", s => s.get(p)).catch(() => null);
  if (f) return f;
  const r = await inOld(full(p)).catch(() => null);
  return r && { t: typeOf(r), b: await r.arrayBuffer() };
}
const haveFile = async p => !!(await db("readonly", s => s.count(p)).catch(() => 0)) || !!(await inOld(full(p)));
const saveFile = (p, t, b) => db("readwrite", s => s.put({ t, b }, p));
/* does a start with b? With the same length that means they're the same */
const begins = (a, b) => {
  const x = new Uint8Array(a), y = new Uint8Array(b);
  if (x.length < y.length) return false;
  for (let i = 0; i < y.length; i++) if (x[i] !== y[i]) return false;
  return true;
};
const same = (a, b) => a.byteLength === b.byteLength && begins(a, b);
const words = b => new TextDecoder().decode(b);

/* ---------- the site ----------
   Gets a file from the site: {t: type, b: bytes}, or null if it isn't there. On a weak signal a download can end halfway without
   the browser noticing. So a file that may be cut off, or has a mistake in it, is asked for again, past the browser's own memory.
   If it comes back the same, it's like that on the site, and "bad" says what the mistake is.
   A download that gets stuck is given up after PATIENCE, so it can't hold up the ones after it. */
const PATIENCE = 90000;
const typeOf = r => r.headers.get("content-type") || "";
/* a mistake that would break the app or a chapter, or "" */
function mistake(p, b) {
  try {
    if (/\.(json|webmanifest)$/.test(p)) JSON.parse(words(b));
    if (/\.js(\?|$)/.test(p)) new Function(words(b)); // only reads the code, doesn't run it
  } catch (e) { return e.message; }
  return "";
}
/* Could it be cut off? The site says how long a picture is in content-length, and for every file when its etag looks like
   W/"6789abcd-1f4": the last part is the length (1f4 is 500 bytes). Without that, .json files and MathJax show it by themselves
   (mistake). Notes, code and other text may not, so they're only trusted right away if they're the same as the copy on the phone
   ("had"). */
function maybeCut(p, r, b, had) {
  const n = r.headers.get("content-encoding") ? null : r.headers.get("content-length"), tag = (r.headers.get("etag") || "").match(/^(?:W\/)?"[0-9a-f]{8}-([0-9a-f]+)"$/);
  if (!b.byteLength || (n && +n !== b.byteLength)) return true;
  if (tag) return parseInt(tag[1], 16) !== b.byteLength;
  return !n && !/^vendor\/|\.(json|webmanifest)$/.test(p) && !(had && same(had, b));
}
async function fromSite(p, had) {
  const seen = [];
  for (const cache of ["no-cache", "reload", "reload"]) {
    const stop = new AbortController(), clock = setTimeout(() => stop.abort(), PATIENCE);
    let r, b;
    try {
      r = await fetch(full(p), { cache, signal: stop.signal });
      if (r.status === 404) return null;
      if (!r.ok) throw new Error(p);
      b = await r.arrayBuffer();
    } finally {
      clearTimeout(clock);
    }
    const bad = mistake(p, b);
    if ((!bad && !maybeCut(p, r, b, had)) || seen.some(x => same(x, b))) return { t: typeOf(r), b, bad };
    seen.push(b);
  }
  throw new Error(p + " was cut off");
}

/* ---------- the app ---------- */
/* reads index.html: its version and the code files it lists, in the three parts explained there */
function parts(html) {
  const v = (html.match(/const APP_VERSION\s*=\s*"([^"]+)"/) || [])[1], list = (html.match(/const APP_FILES\s*=\s*\[([\s\S]*?)\];/) || [])[1];
  if (!v || !list) return null;
  const js = [...list.matchAll(/"([^"]+\.js)"/g)].map(m => m[1]), cut = js.indexOf("js/core/router.js") + 1, toy = f => f.startsWith("js/toys/ch");
  return { v, code: [js.slice(0, cut), js.slice(cut).filter(f => !toy(f)), js.slice(cut).filter(toy)], at: f => f + "?v=" + encodeURIComponent(v) };
}
/* where parts 2 and 3 are kept: a list with each file's code */
const isPart = p => /^saved\/part\d\.json$/.test(p);
const partAt = (n, v) => full("saved/part" + n + ".json?v=" + encodeURIComponent(v));
const put = (s, mark, text) => {
  const i = s.indexOf(mark);
  if (i < 0) throw new Error("index.html has no " + mark);
  return s.slice(0, i) + text + s.slice(i + mark.length);
};
/* settings.txt and schedule.txt go between the two marks after "const SAVED=" */
const setupText = setup => JSON.stringify(setup).replace(/</g, "\\u003c").replace(/\//g, "\\/");
function putSetup(page, setup) {
  const p = page.split("/*saved*/");
  if (p.length !== 3) throw new Error("index.html has no saved marks");
  return p[0] + "/*saved*/" + setupText(setup) + "/*saved*/" + p[2];
}
const inPage = t => "<script>" + t.replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--") + "</script>";
/* the ready made page. Each file of part 1 is its own script, like on the site */
const makePage = (html, css, code, setup) =>
  put(put(putSetup(html, setup), "<!--saved:style-->", "<style>" + css.replace(/<\/style/gi, "<\\/style") + "</style>"),
    "<!--saved:code-->", code.map(inPage).join("\n"));
const answerOf = (text, type) => new Response(text, { headers: { "content-type": type + "; charset=utf-8" } });
/* gets every file of the version in html and saves them together. The page goes last, so an unfinished try changes nothing */
async function saveApp(c, html, setup) {
  const a = parts(html);
  if (!a) throw new Error("index.html has no version or file list");
  const text = async f => {
    const x = await fromSite(a.at(f));
    if (!x || (x.bad && f.endsWith(".js"))) throw new Error(f + " is missing or has a mistake in it"); // the phone stays on the version that works
    return words(x.b);
  };
  const [css, ...code] = await Promise.all([text("style.css"), ...a.code.map(l => Promise.all(l.map(text)))]);
  new Function(";" + code.flat().join("\n;\n")); // all of it together: no name is used in two files
  const was = await c.match(full(SOURCE)), before = was && parts(await was.text()), want = new Set();
  for (const v of [a.v, before && before.v]) if (v) want.add(partAt(2, v)).add(partAt(3, v));
  let page = null;
  try {
    page = makePage(html, css, code[0], setup);
  } catch (e) {}
  if (page) for (const n of [2, 3]) await c.put(partAt(n, a.v), answerOf(JSON.stringify(code[n - 1]), "application/json"));
  else {
    /* index.html lost one of its marks: save the files one by one, so the app still works offline, just slower to open */
    page = html;
    const names = ["style.css", ...a.code.flat()], texts = [css, ...code.flat()];
    for (const [i, f] of names.entries()) {
      want.add(full(a.at(f)));
      await c.put(full(a.at(f)), answerOf(texts[i], i ? "text/javascript" : "text/css"));
    }
  }
  await c.put(BASE.href, answerOf(page, "text/html"));
  await c.put(full(SOURCE), answerOf(html, "text/html"));
  /* tidy up: this version and the one before it stay (a page may still be open on it) */
  for (const k of await c.keys()) {
    const p = nameOf(k.url) || "";
    if ((isCode(p) || isPart(p)) && !want.has(k.url)) await c.delete(k);
  }
  return a.v;
}
/* Asks the site if anything about the app changed: a new version, settings.txt or schedule.txt. Answers with the version now
   saved on the phone and, when they changed, the new settings and class dates. With "all" it gets every file again even when the
   version is the same, just in case (js/core/offline.js does that twice a day at most). */
async function check(all) {
  const c = await caches.open(APP), text = f => (f ? words(f.b) : null);
  if (all) await saveExtras(c);
  const was = await c.match(full(SOURCE)), oldIndex = was && (await was.arrayBuffer()), old = was ? words(oldIndex) : "";
  const [s0, s1] = await Promise.all([savedFile("settings.txt"), savedFile("schedule.txt")]);
  const [index, settings, schedule] = await Promise.all([fromSite("", oldIndex), fromSite("settings.txt", s0 && s0.b), fromSite("schedule.txt", s1 && s1.b)]);
  if (!index) throw new Error("no index.html");
  const html = text(index), setup = { settings: text(settings), schedule: text(schedule) };
  const fileNews = text(s0) !== setup.settings || text(s1) !== setup.schedule;
  if (fileNews && settings) await saveFile("settings.txt", settings.t, settings.b).catch(() => {});
  if (fileNews && schedule) await saveFile("schedule.txt", schedule.t, schedule.b).catch(() => {});
  /* what the saved page has inside it now; "null" when it isn't a ready made one */
  const saved = await c.match(BASE.href), page = saved ? await saved.text() : "", inside = page.split("/*saved*/")[1] || "null";
  let v = old && (parts(old) || {}).v;
  if (!page || html !== old || (all && Date.now() - fullAt > 600000)) {
    v = await saveApp(c, html, setup);
    fullAt = Date.now();
  } else if (inside !== "null" && inside !== setupText(setup)) await c.put(BASE.href, answerOf(putSetup(page, setup), "text/html"));
  return { v, setup: (inside === "null" ? fileNews : inside !== setupText(setup)) ? setup : null };
}
/* MathJax, the fonts and the icons. They never change at the same address, so only missing ones are asked for, or all of them when
   this file is new ("again"). Phones from before 12/24a have them in the old cache already. */
async function saveExtras(c, again) {
  await Promise.all([MATH, ...EXTRAS].map(async p => {
    const have = await c.match(full(p)), moved = !have && (await inOld(full(p)));
    if (moved) return c.put(full(p), moved);
    if (have && !again) return;
    const x = await fromSite(p).catch(() => null);
    if (x && !x.bad) await c.put(full(p), new Response(x.b, { headers: { "content-type": x.t } }));
    else if (p === MATH && !have) throw new Error(p);
  }));
}
let checking = null, fullAt = 0;
function checkOnce(all) {
  if (checking) return all ? checking.catch(() => {}).then(() => checkOnce(all)) : checking;
  return (checking = check(all).finally(() => { checking = null; }));
}
/* an open page asks for a new version within a second or so. If none did, something in it may be broken */
async function lookAnyway() {
  const at = Date.now();
  await new Promise(ok => setTimeout(ok, 3000));
  if (heard < at) await checkOnce();
}

self.addEventListener("install", e => {
  /* if anything needed can't be reached, this version isn't installed and the phone tries again at the next opening */
  e.waitUntil((async () => {
    await saveExtras(await caches.open(APP), true);
    await checkOnce(true);
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });

/* the page asks (askWorker in js/core/saved-files.js) and gets its answer on the port it sent along */
self.addEventListener("message", e => {
  const m = e.data || {}, port = e.ports && e.ports[0];
  if (!m.fb || !port) return;
  if (m.fb === "hello") port.postMessage({ v: SW_VERSION, up: UP, asked });
  if (m.fb === "check") {
    heard = Date.now();
    e.waitUntil(checkOnce(m.all).then(a => port.postMessage(a), () => port.postMessage(null)));
  }
  /* "save book/ch05.json": gets it from the site, even if there's a copy already. The answer is "saved", "missing" or "failed" */
  if (m.fb === "save") {
    const save = async f => {
      if (!f || f.bad) return "missing";
      await saveFile(m.file, f.t, f.b);
      return "saved";
    };
    e.waitUntil(fromSite(m.file).then(save).catch(() => "failed").then(a => port.postMessage(a)));
  }
});

async function home(req) {
  asked = Date.now();
  const r = await caches.open(APP).then(c => c.match(BASE.href)).catch(() => null);
  if (r) return r;
  try {
    return await fetch(req);
  } catch (e) {
    const o = await inOld(full("index.html"));
    if (o) return o;
    throw e;
  }
}
async function appFile(e, p) {
  const mine = isCode(p) || isPart(p), key = mine ? e.request.url : full(p); // these have ?v=version in their address
  const have = await caches.open(APP).then(async c => (await c.match(key)) || inOld(key)).catch(() => null);
  if (have) return have;
  const r = await fetch(e.request);
  if (r.ok && !mine) {
    const copy = r.clone();
    e.waitUntil(copy.arrayBuffer().then(async b => {
      if (!mistake(p, b) && !maybeCut(p, r, b)) await (await caches.open(APP)).put(key, new Response(b, { headers: { "content-type": typeOf(r) } }));
    }).catch(() => {}));
  }
  return r;
}
async function refresh(p, had, client) {
  const f = await fromSite(p, had).catch(() => null);
  if (!f || same(had, f.b)) return;
  if (!f.bad) await saveFile(p, f.t, f.b);
  const page = client && (await self.clients.get(client));
  if (page) page.postMessage(f.bad ? { fb: "mistake", file: p, why: f.bad } : { fb: "changed", file: p });
}
async function dataFile(e, p) {
  const f = await savedFile(p);
  if (f) {
    e.waitUntil(refresh(p, f.b, e.clientId));
    return new Response(f.b, { headers: { "content-type": f.t } });
  }
  const r = await fetch(e.request);
  if (r.ok) {
    const copy = r.clone();
    e.waitUntil(copy.arrayBuffer().then(async b => {
      const f = mistake(p, b) || maybeCut(p, r, b) ? await fromSite(p) : { t: typeOf(r), b };
      if (f && !f.bad) await saveFile(p, f.t, f.b);
    }).catch(() => {}));
  }
  return r;
}

self.addEventListener("fetch", e => {
  const req = e.request, p = nameOf(req.url), q = new URL(req.url).searchParams;
  if (p === null || p === "sw.js" || q.has("check")) return; // "?check" always goes to the site
  if (req.mode === "navigate") {
    if (p === "" || p === "index.html") {
      e.respondWith(home(req));
      e.waitUntil(lookAnyway().catch(() => {}));
    }
    return;
  }
  if (req.method === "HEAD" && isData(p)) { // "is this chapter on the site?" is yes at once for saved chapters
    e.respondWith(haveFile(p).then(yes => (yes ? new Response(null, { status: 200 }) : fetch(req))));
    return;
  }
  if (req.method !== "GET") return;
  if (isData(p)) e.respondWith(dataFile(e, p));
  else if (/^(vendor|fonts|icons|saved)\//.test(p) || p === "manifest.webmanifest" || (isCode(p) && q.has("v"))) e.respondWith(appFile(e, p));
});
allHere = true;
