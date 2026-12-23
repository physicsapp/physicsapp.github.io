/* Freebody offline support (service worker).
   The phone keeps a copy of every file the app opens, in a cache named "freebody", so the app works with no signal.
   - The app itself (index.html, style.css and js/) is saved as one matching set. index.html lists the files (APP_FILES) and
     their version (APP_VERSION); a new index.html is only kept once every file it lists has been saved too, so the app
     never opens offline with half of an update.
   - Pages and text files (index.html, settings.txt, schedule.txt, book, notes): the site first, so edits show up
     right away; the saved copy when there's no connection or the site takes longer than WAIT to answer. After one slow
     answer, the next files don't wait at all for a little while (SLOW_FOR). The site's copy is still saved when it arrives,
     so an edit missed on a slow connection shows up the next time the page is opened.
   - Pictures and the book reader (img/, read/): the saved copy first, then a quiet refresh from the site.
   - MathJax, fonts, icons and the app's own files (their address has ?v=version) never change at the same address, so the
     saved copy is always used. js/core/offline.js checks the app's own files against the site now and then, just in case.
   The app (js/core/offline.js) also saves every chapter and its figures in the background, and the book reader's
   "Save" buttons save whole chapters of the book. Nothing here sends anything anywhere.
   If you change this file, change SW_VERSION too so phones pick up the new copy. */
const SW_VERSION = "12/23f";
const WAIT = 500;           // milliseconds to wait for the site when there is a saved copy
const WAIT_UPDATE = 4000;   // the same, right after the student taps Update
const SLOW_FOR = 15000;     // after a slow answer, how long to go straight to the saved copies
let slowUntil = 0;
const CACHE = "freebody";
const CORE = [
  "manifest.webmanifest", "vendor/mathjax/tex-svg.js",
  "fonts/archivo-latin-wdth-normal.woff2", "fonts/archivo-latin-ext-wdth-normal.woff2",
  "fonts/source-sans-3-latin-wght-normal.woff2", "fonts/source-sans-3-latin-wght-italic.woff2",
  "fonts/source-sans-3-latin-ext-wght-normal.woff2", "fonts/source-sans-3-latin-ext-wght-italic.woff2",
  "fonts/source-sans-3-greek-wght-normal.woff2", "fonts/source-sans-3-greek-wght-italic.woff2",
  "fonts/ibm-plex-mono-latin-400-normal.woff2", "fonts/ibm-plex-mono-latin-500-normal.woff2",
  "icons/icon-192.png", "icons/apple-touch-icon.png"
];

/* one key per file: the address without ?query, so index.html?v=123 and index.html share a copy.
   The app's own files keep their ?v=version, so two versions never mix. */
const isAppFile = p => /\/style\.css$/.test(p) || /\/js\/.+\.js$/.test(p);
const keyOf = u => { const x = new URL(u, self.location.href); return x.origin + x.pathname + (isAppFile(x.pathname) ? x.search : ""); };
const HOME = new URL("./", self.location.href).pathname;
const isHome = u => { const p = new URL(u, self.location.href).pathname; return p === HOME || p === HOME + "index.html"; };

/* the versioned addresses of every file an index.html lists */
function appFiles(html) {
  const v = (html.match(/const APP_VERSION\s*=\s*"([^"]+)"/) || [])[1];
  const list = (html.match(/const APP_FILES\s*=\s*\[([\s\S]*?)\];/) || [])[1];
  if (!v || !list) return [];
  return [...list.matchAll(/"([^"]+\.(?:js|css))"/g)].map(m => keyOf(m[1] + "?v=" + encodeURIComponent(v)));
}
/* save an index.html together with all its files; if any file can't be reached, the older saved set stays as it is */
async function saveApp(r) {
  const c = await caches.open(CACHE), html = await r.clone().text(), files = appFiles(html);
  const old = await c.match(keyOf("index.html")), oldHtml = old ? await old.text() : "";
  if (oldHtml === html) return;                         // nothing new, and its files were saved together with it
  await Promise.all(files.map(async f => {
    if (await c.match(f)) return;
    const x = await fetch(f);
    if (!x.ok) throw new Error(f);
    await c.put(f, x);
  }));
  const before = appFiles(oldHtml);
  await c.put(keyOf("index.html"), r.clone());
  await c.put(keyOf("./"), r.clone());
  /* tidy up: keep this version and the one before it (a page may still be open on it) */
  if (before.length && before[0] !== files[0]) {
    const want = new Set([...files, ...before]);
    for (const k of await c.keys()) if (isAppFile(new URL(k.url).pathname) && !want.has(k.url)) await c.delete(k);
  }
}

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u =>
    fetch(u, { cache: "no-cache" }).then(r => { if (r.ok) return c.put(keyOf(u), r); }).catch(() => {})
  ).concat(fetch("./", { cache: "reload" }).then(r => { if (r.ok) return saveApp(r); }).catch(() => {}))
  )).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });

async function saved(req) {
  const c = await caches.open(CACHE);
  const k = keyOf(req.url);
  let r = await c.match(k);
  if (!r && req.mode === "navigate") r = (await c.match(keyOf("index.html"))) || (await c.match(keyOf("./")));
  return r;
}
async function keep(req, r) {
  if (r && r.ok && r.type === "basic" && r.status === 200) {
    if (isHome(req.url)) { await saveApp(r); return r; }
    const c = await caches.open(CACHE);
    await c.put(keyOf(req.url), r.clone());
  }
  return r;
}
function siteFirst(e) {
  const req = e.request;
  const update = req.mode === "navigate" ? new URL(req.url).searchParams.has("v") : req.cache === "reload"; // see js/core/updates.js
  const net = fetch(req), start = Date.now();
  let answered = false;
  net.then(() => { answered = true; }, () => { answered = true; });
  e.waitUntil(net.then(r => keep(req, r.clone())).catch(() => {}));
  return saved(req).then(have => {
    if (!have) return net;
    if (req.mode !== "navigate" && !update && !answered && Date.now() < slowUntil) return have;   // opening the app always asks the site
    const slow = new Promise(res => setTimeout(() => {
      if (!answered) slowUntil = Date.now() + SLOW_FOR;
      res(have);
    }, update ? WAIT_UPDATE : WAIT));
    const quick = net.then(r => { if (Date.now() - start < WAIT) slowUntil = 0; return r; }, () => have);
    return Promise.race([quick, slow]);
  });
}
function savedFirst(e, refresh) {
  const req = e.request;
  return saved(req).then(have => {
    if (have) {
      if (refresh) e.waitUntil(fetch(req, { cache: "no-cache" }).then(r => keep(req, r)).catch(() => {}));
      return have;
    }
    return fetch(req).then(r => keep(req, r));
  });
}

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.searchParams.has("check")) return;            // the app's "is there a new version?" check must reach the site
  if (url.pathname.endsWith("/sw.js")) return;
  if (req.method === "HEAD") {                          // "is this chapter on the site?" is yes at once for saved chapters
    e.respondWith(saved(req).then(h => h ? new Response(null, { status: 200 }) : fetch(req)));
    return;
  }
  if (req.method !== "GET") return;
  const p = url.pathname;
  if (/\/(vendor|fonts|icons)\//.test(p) || (isAppFile(p) && url.searchParams.has("v"))) e.respondWith(savedFirst(e, false));
  else if (isAppFile(p) || /\/(img|read)\//.test(p) || /\.(jpe?g|png|webp|gif|svg)$/i.test(p)) e.respondWith(savedFirst(e, true));
  else e.respondWith(siteFirst(e));
});
