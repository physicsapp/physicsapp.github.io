/* The files this phone keeps: chapters, notes, pictures and the book, all in one database that sw.js reads too.
   (sw.js keeps the app itself in a small cache. The top of sw.js says why the two are apart.) */
"use strict";

const CAN_SAVE = !!(window.isSecureContext && "serviceWorker" in navigator && window.caches && window.indexedDB);
const APP_CACHE = "freebody-app"; /* must match APP in sw.js */
const OLD_CACHE = "freebody"; /* where versions before 12/24a kept everything; must match OLD in sw.js */

/* ---------- the database ---------- same one as in sw.js: name of the file, like book/ch05.json -> {t: its type, b: its bytes} */
let FILES_DB = null;
function openFiles() {
  if (!FILES_DB)
    FILES_DB = new Promise((ok, no) => {
      const q = indexedDB.open("freebody", 1);
      q.onupgradeneeded = () => q.result.createObjectStore("files");
      q.onsuccess = () => {
        const d = q.result;
        d.onclose = () => {
          FILES_DB = null;
        };
        d.onversionchange = () => {
          FILES_DB = null;
          d.close();
        };
        ok(d);
      };
      q.onerror = () => no(q.error);
    }).catch((e) => {
      FILES_DB = null;
      throw e;
    });
  return FILES_DB;
}
/* iPhones sometimes close the database while the app is in the background, so a failed try opens it once more */
async function filesDb(mode, work, again) {
  try {
    const d = await openFiles();
    return await new Promise((ok, no) => {
      const t = d.transaction("files", mode),
        q = work(t.objectStore("files"));
      t.oncomplete = () => ok(q && q.result);
      t.onerror = t.onabort = () => no(t.error);
    });
  } catch (e) {
    if (again) throw e;
    FILES_DB = null;
    return filesDb(mode, work, true);
  }
}
const fileName = (u) => new URL(u).pathname.slice(new URL("./", location.href).pathname.length);
const startsWith = (a) => IDBKeyRange.bound(a, a + "\uffff");
/* the names of the saved files that start with "start" (all of them without it) */
async function savedNames(start = "") {
  if (!CAN_SAVE) return new Set();
  const names = new Set(await filesDb("readonly", (s) => s.getAllKeys(start ? startsWith(start) : null)));
  if (await caches.has(OLD_CACHE))
    for (const k of await (await caches.open(OLD_CACHE)).keys()) {
      const p = fileName(k.url);
      if (p.startsWith(start)) names.add(p);
    }
  return names;
}
/* a saved file's bytes, or null */
async function savedBytes(p) {
  const f = await filesDb("readonly", (s) => s.get(p));
  if (f) return f.b;
  if (!(await caches.has(OLD_CACHE))) return null;
  const r = await (await caches.open(OLD_CACHE)).match(p);
  return r ? r.arrayBuffer() : null;
}
/* has sw.js get a file from the site and save it. Answers false if the site doesn't have it, and fails if the site can't be
   reached or the download was cut off */
async function getAndSave(p) {
  const a = await askWorker({ fb: "save", file: p }, 60000);
  if (a !== "saved" && a !== "missing") throw new Error(p);
  return a === "saved";
}
async function removeSaved(start) {
  await filesDb("readwrite", (s) => s.delete(startsWith(start)));
  if (!(await caches.has(OLD_CACHE))) return;
  const c = await caches.open(OLD_CACHE);
  for (const k of await c.keys()) if (fileName(k.url).startsWith(start)) await c.delete(k);
}

/* ---------- talking to sw.js ---------- */
/* asks sw.js something and waits for the answer. Null when there's no worker yet, it's an older one, or it takes longer than ms */
function askWorker(msg, ms = 3000) {
  const w = CAN_SAVE && navigator.serviceWorker.controller;
  if (!w) return Promise.resolve(null);
  return new Promise((ok) => {
    const c = new MessageChannel();
    c.port1.onmessage = (e) => ok(e.data);
    w.postMessage(msg, [c.port2]);
    setTimeout(() => ok(null), ms);
  });
}
/* waits until a worker that knows the database is in charge of this page (on a first visit it takes a moment to install) */
async function workerReady(ms = 300000) {
  if (!CAN_SAVE) return false;
  for (const end = Date.now() + ms; Date.now() < end; ) {
    if (await askWorker({ fb: "hello" })) return true;
    await new Promise((ok) => {
      navigator.serviceWorker.addEventListener("controllerchange", ok, { once: true });
      setTimeout(ok, 10000);
    });
  }
  return false;
}

/* ---------- moving in ----------
   Phones that used a version before 12/24a have everything in one big cache, which made the app slow to open. This moves it to
   the database, a few files at a time so nothing else has to wait, and then deletes the cache. If the app is closed halfway,
   it goes on the next time: until a file is moved, sw.js still finds it in the old place. */
async function moveOldFiles() {
  if (!CAN_SAVE || !(await caches.has(OLD_CACHE))) return;
  const c = await caches.open(OLD_CACHE),
    old = await c.keys(),
    have = new Set(await filesDb("readonly", (s) => s.getAllKeys()));
  for (let i = 0; i < old.length; i += 8) {
    const some = old.slice(i, i + 8),
      move = [];
    for (const k of some) {
      const p = fileName(k.url);
      if (have.has(p) || !/^((book|notes)2?|img|read)\/.|^(settings|schedule)\.txt$/.test(p)) continue; /* the app's own files are saved anew by sw.js */
      const r = await c.match(k);
      if (r) move.push([p, r.headers.get("content-type") || "", await r.arrayBuffer()]);
    }
    if (move.length)
      await filesDb("readwrite", (s) => {
        for (const [p, t, b] of move) s.put({ t, b }, p);
      });
    for (const k of some) await c.delete(k);
    await new Promise((ok) => setTimeout(ok, 30));
  }
  await caches.delete(OLD_CACHE);
}
