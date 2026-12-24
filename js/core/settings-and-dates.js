/* Reads settings.txt and schedule.txt. */
"use strict";

/* ---------- settings.txt and schedule.txt: both optional, both yours to edit ---------- */
const CFG = { perReview: 5, toBloom: 15, perDay: 0, showDates: true, year: new Date().getFullYear() };
const CFG_START = { ...CFG };
let CFG_ERRS = [],
  SCHED = {},
  HAVE_SETTINGS = false,
  HAVE_SCHED = false,
  CFG_BASE = null;
/* "Physics 2: on" or "off" in settings.txt. Off (also when the line is missing) hides Physics 2 everywhere; see shownChs in chapters.js. */
let P2ON = false;
const CHSET = {}; /* settings that apply to one chapter only, from "Chapter N" lines in settings.txt */
function applyChCfg() {
  if (!CFG_BASE) CFG_BASE = { ...CFG };
  Object.assign(CFG, CFG_BASE, CHSET[CH] || {});
}
function bloomFor(n) {
  return (CHSET[n] || {}).toBloom || (CFG_BASE || CFG).toBloom;
}
const SETTING_KEYS = {
  "questions per review": ["perReview", 1, 50],
  "right answers to grow a flower": ["toBloom", 1, 500],
  "reviews per day": ["perDay", 0, 100],
};
function parseSettings(txt) {
  let cur = null; /* null means every chapter */
  const put = (key, val) => {
    if (cur == null) CFG[key] = val;
    else (CHSET[cur] = CHSET[cur] || {})[key] = val;
  };
  const now = (key) => (cur != null && CHSET[cur] && key in CHSET[cur] ? CHSET[cur][key] : CFG[key]);
  txt
    .replace(/\r/g, "")
    .split("\n")
    .forEach((raw, i) => {
      const line = raw.replace(/#.*$/, "").trim();
      if (!line) return;
      const ch = line.match(/^(physics\s*2\s*,?\s*)?ch(?:apter|\.)?\s*(\d+)$/i);
      if (ch) {
        const n = +ch[2] + (ch[1] ? P2 : 0);
        if (!CHAPTERS.some((c) => c[0] === n)) {
          CFG_ERRS.push(
            `settings.txt line ${i + 1}: there is no ${n > P2 ? "Physics 2 " : ""}Chapter ${cn(n)}, so the lines below it are skipped until the next chapter line`,
          );
          cur = -1;
        } else cur = n;
        return;
      }
      if (/^every\s*chapter$/i.test(line)) {
        cur = null;
        return;
      }
      const m = line.match(/^([^:]+):\s*(.*)$/);
      if (!m) {
        CFG_ERRS.push(`settings.txt line ${i + 1}: should look like "Questions per review: 5" or "Chapter 4"`);
        return;
      }
      const name = m[1].trim(),
        k = name.toLowerCase(),
        v = m[2].trim();
      if (/^physics\s*2$/.test(k)) {
        /* for the whole app, wherever the line is */
        if (/^(on|off)$/i.test(v)) P2ON = /^on$/i.test(v);
        else CFG_ERRS.push(`settings.txt line ${i + 1}: Physics 2 should be on or off`);
        return;
      }
      if (cur === -1) return;
      if (k === "show class dates") {
        if (/^(yes|no)$/i.test(v)) put("showDates", /^yes$/i.test(v));
        else CFG_ERRS.push(`settings.txt line ${i + 1}: Show class dates should be yes or no`);
        return;
      }
      const spec = SETTING_KEYS[k];
      if (!spec) {
        CFG_ERRS.push(`settings.txt line ${i + 1}: "${name}" isn't a setting the app knows`);
        return;
      }
      const n = Number(v);
      if (v === "" || !Number.isInteger(n) || n < spec[1] || n > spec[2]) {
        CFG_ERRS.push(
          `settings.txt line ${i + 1}: ${name} should be a whole number from ${spec[1]} to ${spec[2]}, so the app is using ${now(spec[0])}`,
        );
        return;
      }
      put(spec[0], n);
    });
}
function parseSchedule(txt) {
  const add = (k, d) => {
    (SCHED[k] = SCHED[k] || []).push(d);
  };
  txt
    .replace(/\r/g, "")
    .split("\n")
    .forEach((raw, i) => {
      const line = raw.replace(/#.*$/, "").trim();
      if (!line) return;
      let m;
      if ((m = line.match(/^year\s*:\s*(\d{4})$/i))) {
        CFG.year = +m[1];
        return;
      }
      m = line.match(/^(\d{1,2})\/(\d{1,2})\s*:\s*(.+)$/);
      if (!m) {
        CFG_ERRS.push(`schedule.txt line ${i + 1}: should look like "1/29: 3.1, 3.2"`);
        return;
      }
      const d = { mo: +m[1], dy: +m[2] };
      if (d.mo < 1 || d.mo > 12 || d.dy < 1 || d.dy > 31) {
        CFG_ERRS.push(`schedule.txt line ${i + 1}: ${m[1]}/${m[2]} isn't a real date`);
        return;
      }
      for (const part of m[3]
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)) {
        let r;
        if ((r = part.match(/^ch(?:apter)?\.?\s*(\d+)$/i))) add("ch" + +r[1], d);
        else if ((r = part.match(/^(\d+)\.(\d+)\s+to\s+(?:(\d+)\.)?(\d+)$/i))) {
          if (r[3] && r[3] !== r[1]) {
            CFG_ERRS.push(`schedule.txt line ${i + 1}: "${part}" should stay inside one chapter`);
            continue;
          }
          const a = +r[2],
            b = +r[4];
          if (b < a) {
            CFG_ERRS.push(`schedule.txt line ${i + 1}: "${part}" should go from low to high`);
            continue;
          }
          for (let k = a; k <= b; k++) add(r[1] + "." + k, d);
        } else if ((r = part.match(/^(\d+)\.(\d+)$/))) add(+r[1] + "." + +r[2], d);
        else
          CFG_ERRS.push(
            `schedule.txt line ${i + 1}: "${part}" should be a section like 3.1, a range like 3.3 to 3.6, or a chapter like Ch. 1`,
          );
      }
    });
}
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function classDates(sec) {
  if (!CFG.showDates || CH > P2) return "";
  const l = SCHED[sec] || SCHED["ch" + sec.split(".")[0]];
  if (!l) return "";
  return l.map((d) => `${WD[new Date(CFG.year, d.mo - 1, d.dy).getDay()]} ${d.mo}/${d.dy}`).join(" and ");
}
