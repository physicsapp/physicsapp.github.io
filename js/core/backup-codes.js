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
      box.innerHTML = `<p class="note err">That code isn't valid. Copy the whole code, from FB3: (FB2: or FB1: in an older code) to its very end.</p>`;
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
/* One backup code holds every chapter. The older FB1 and FB2 codes spelled everything out, and a full garden came to about
   70,000 characters on one line, enough to freeze a notes app. An FB3 code packs the same garden into small numbers, about 12 times
   shorter, on short lines. Inside: the day, then for each chapter its plants, minigames and tried questions (5 bytes each: the
   question's id, then its spaced review box and whether it was missed, right today, or due). The exact day a question comes back
   isn't kept, only its box. The last 4 bytes are a check, so a code that lost its end is turned away instead of half restored.
   FB1 codes came from the first version, which only had Chapter 3. Both old kinds still restore. */
function backupCheck(bytes) {
  let h = 2166136261;
  for (const b of bytes) h = Math.imul(h ^ b, 16777619);
  return h >>> 0;
}
function backupCode() {
  const out = [],
    t = today();
  const num = (x) => {
    x = Math.max(0, Math.floor(+x || 0));
    for (; x > 127; x = Math.floor(x / 128)) out.push((x % 128) + 128);
    out.push(x);
  };
  const id4 = (x) => out.push(x >>> 24, (x >>> 16) & 255, (x >>> 8) & 255, x & 255);
  try {
    num(t);
    for (const [n] of CHAPTERS) {
      const p = store("progress-ch" + n);
      if (!p || !p.items) continue;
      const grow = Object.entries(p.grow || {}).filter(([k, x]) => /^\d+\.\d+$/.test(k) && x > 0);
      const games = Object.entries(p.missions || {}).filter(([k, m]) => /^\d+$/.test(k) && m);
      const tried = Object.entries(p.items).filter(([k, r]) => r && /^[0-9a-z]{1,7}$/.test(k) && parseInt(k, 36) < 2 ** 32);
      num(n);
      num(p.preview ? 1 : 0);
      num((p.days || {})[t]);
      num(grow.length);
      for (const [k, x] of grow) {
        k.split(".").forEach(num);
        num(x);
      }
      num(games.length);
      for (const [k, m] of games) {
        num(k);
        num((m.flown ? 1 : 0) + (m.star ? 2 : 0));
      }
      num(tried.length);
      for (const [k, r] of tried) {
        id4(parseInt(k, 36));
        out.push((r.box & 7) + (r.miss ? 8 : 0) + (r.lastRight === t ? 16 : 0) + (r.due <= t ? 32 : 0));
      }
    }
    id4(backupCheck(out));
    return ("FB3:" + btoa(out.map((x) => String.fromCharCode(x)).join(""))).match(/.{1,40}/g).join("\n");
  } catch (e) {
    return "";
  }
}
/* The other way around. Any mistake in the code throws, and readBackup then says it isn't valid. */
function unpackBackup(b64) {
  const all = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)),
    end = all.length - 4;
  let i = 0;
  const byte = () => {
    if (i >= all.length) throw new Error("too short");
    return all[i++];
  };
  const num = () => {
    let x = 0,
      m = 1,
      b;
    do {
      b = byte();
      x += (b & 127) * m;
      m *= 128;
    } while (b > 127);
    return x;
  };
  const id4 = () => ((byte() << 24) | (byte() << 16) | (byte() << 8) | byte()) >>> 0;
  i = end;
  if (end < 1 || id4() !== backupCheck(all.subarray(0, end))) throw new Error("damaged");
  i = 0;
  const t = num(),
    chs = {};
  while (i < end) {
    const n = num(),
      p = { items: {}, missions: {}, preview: num() === 1, grow: {}, days: {} };
    const d = num();
    if (d) p.days[t] = d;
    for (let c = num(); c > 0; c--) {
      const k = num() + "." + num();
      p.grow[k] = num();
    }
    for (let c = num(); c > 0; c--) {
      const k = num(),
        f = num();
      p.missions[k] = { flown: !!(f & 1), star: !!(f & 2) };
    }
    for (let c = num(); c > 0; c--) {
      const k = id4().toString(36),
        f = byte(),
        box = f & 7;
      const r = (p.items[k] = { box, due: f & 32 ? t : t + (GAP[box] || 0), last: t, n: 1 });
      if (f & 8) r.miss = true;
      if (f & 16) r.lastRight = t;
    }
    chs[n] = p;
  }
  return chs;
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
    const m = raw.replace(/\s+/g, "").match(/^FB([123]):([A-Za-z0-9+/=]+)$/);
    if (!m) return null;
    const p = m[1] === "3" ? { ch: unpackBackup(m[2]) } : JSON.parse(decodeURIComponent(escape(atob(m[2]))));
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
