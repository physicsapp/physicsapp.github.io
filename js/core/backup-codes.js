/* The backup code that moves a garden to another phone. */
"use strict";

function wireBackup() {
  const out = document.getElementById("bk-out");
  if (!out) return;
  const code = backupCode();
  out.value = code;
  const msg = document.getElementById("bk-msg");
  document.getElementById("bk-copy").onclick = () => {
    const fallback = () => {
      out.focus();
      out.select();
      msg.textContent = "Selected. Copy it with your phone's menu.";
    };
    try {
      navigator.clipboard.writeText(code).then(() => {
        msg.textContent = "Copied.";
      }, fallback);
    } catch (e) {
      fallback();
    }
  };
  document.getElementById("bk-restore").onclick = () => {
    const box = document.getElementById("bk-confirm"),
      raw = document.getElementById("bk-in").value.trim();
    const got = readBackup(raw);
    if (!got) {
      box.innerHTML = `<p class="note err">That code isn't valid. Copy the whole code, starting with FB2: (or FB1: for an older code).</p>`;
      return;
    }
    const chs = Object.keys(got)
      .map(Number)
      .sort((a, b) => a - b);
    box.innerHTML = `<p class="note">This replaces the ${chs.length === 1 ? `${chName(chs[0])} garden` : `gardens for ${chs.map(chName).join(", ")}`} on this device. <button class="btn quiet" id="bk-yes">Replace</button></p>`;
    document.getElementById("bk-yes").onclick = () => {
      for (const n of chs) store("progress-ch" + n, Object.assign({ missions: {}, preview: false }, got[n]));
      PROG = loadProg();
      GSEL = -1;
      renderGarden();
      typeset(main);
    };
  };
}
/* One backup code holds every chapter. FB1 codes came from the first version, which only had Chapter 3. */
function backupCode() {
  const all = {};
  for (const [n] of CHAPTERS) {
    const p = store("progress-ch" + n);
    if (p && p.items) all[n] = p;
  }
  try {
    return "FB2:" + btoa(unescape(encodeURIComponent(JSON.stringify({ v: 2, ch: all }))));
  } catch (e) {
    return "";
  }
}
/* A pasted code can come from anyone, so keep only the fields the app writes, with the types it writes,
   and drop everything else. A broken or tampered code then can't break the garden or sneak in other data. */
function cleanProg(p) {
  const isObj = (o) => !!o && typeof o === "object" && !Array.isArray(o);
  if (!isObj(p) || !isObj(p.items)) return null;
  const int = (x, lo, hi) => (Number.isInteger(x) && x >= lo && x <= hi ? x : undefined);
  const map = (o, f, max) => {
    const r = Object.create(null);
    if (!isObj(o)) return {};
    let c = 0;
    for (const k of Object.keys(o)) {
      if (k.length > 40 || k === "__proto__" || k === "constructor" || k === "prototype") continue;
      if (++c > max) break;
      const v = f(o[k]);
      if (v !== undefined) r[k] = v;
    }
    return Object.assign({}, r);
  };
  const items = map(
    p.items,
    (r) => {
      if (!isObj(r)) return;
      const o = {
        box: int(r.box, 0, GAP.length - 1) ?? 0,
        due: int(r.due, -1, 1e7) ?? 0,
        last: int(r.last, -1, 1e7) ?? -1,
        n: int(r.n, 0, 1e7) ?? 0,
      };
      const lr = int(r.lastRight, -1, 1e7);
      if (lr !== undefined) o.lastRight = lr;
      if (r.miss === true) o.miss = true;
      return o;
    },
    5000,
  );
  return {
    v: 2,
    items,
    missions: map(p.missions, (m) => (isObj(m) ? { flown: m.flown === true, star: m.star === true } : undefined), 100),
    preview: p.preview === true,
    grow: map(p.grow, (x) => int(x, 0, 1e6), 500),
    days: map(p.days, (x) => int(x, 0, 1e4), 100),
  };
}
function readBackup(raw) {
  try {
    if (typeof raw !== "string" || raw.length > 2e6) return null;
    const m = raw.replace(/\s+/g, "").match(/^FB([12]):([A-Za-z0-9+/=]+)$/);
    if (!m) return null;
    const p = JSON.parse(decodeURIComponent(escape(atob(m[2]))));
    if (m[1] === "1") {
      const c = cleanProg(p);
      return c ? { 3: c } : null;
    }
    if (!p || !p.ch || typeof p.ch !== "object") return null;
    const out = {};
    for (const k of Object.keys(p.ch)) {
      const n = +k;
      const c = cleanProg(p.ch[k]);
      if (CHAPTERS.some((x) => x[0] === n) && c) out[n] = c;
    }
    return Object.keys(out).length ? out : null;
  } catch (e) {
    return null;
  }
}
