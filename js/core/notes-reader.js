/* Turns notes/chNN.txt into summaries and questions, and draws new numbers for each DRILL. */
"use strict";

/* Short summaries written for this app (adapted, same license as the book). */
let SUMMARY = {},
  ITEMS = [],
  NOTE_ERRS = [],
  EQS = {},
  EXS = {};
/* The chapter's equation sheet (Equations tab): lines starred with * in the notes' ## EQUATIONS blocks,
   in section order. A chapter with no EQUATIONS blocks falls back to the book's key equations. */
function sheetOf(n) {
  const c = CACHE[n];
  if (!c || !c.D) return [];
  const E = c.eqs || {},
    secs = c.secs.filter((x) => E[x]);
  if (secs.length) return secs.flatMap((x) => E[x].filter((e) => e.sheet));
  const es = (CHAPTER_EXTRAS[n] || {}).eqSec || [];
  return (c.D.keyEquations || []).map((e, j) => ({ name: e.name, tex: e.tex, sec: e.sec || es[j] || "" }));
}
let SECS = [];
/* ---------- notes file parser: summaries and review items you can edit ---------- */
function hashStr(s) {
  let h = 2166136261;
  for (const c of s) {
    h ^= c.codePointAt(0);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}
function parsePlot(spec) {
  if (!spec) throw new Error('GRAPH needs a "Plot:" line');
  const parts = spec
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean);
  const m = parts[0].match(/^([A-Za-zωθατ])\s*(?:\(\s*t\s*\))?\s*=\s*(.+)$/);
  if (!m) throw new Error(`Plot: should start like "x = 4*t - t^2"`);
  const p = {
    name: m[1],
    expr: m[2],
    t0: 0,
    t1: 4,
    y0: null,
    y1: null,
    unit:
      {
        x: "m",
        y: "m",
        v: "m/s",
        a: "m/s²",
        F: "N",
        P: "W",
        K: "J",
        W: "J",
        U: "J",
        E: "J",
        ω: "rad/s",
        θ: "rad",
        α: "rad/s²",
        τ: "N·m",
        L: "kg·m²/s",
      }[m[1]] || "",
    h: "t",
  };
  for (const part of parts.slice(1)) {
    let r;
    if ((r = part.match(/^([txθ])\s+from\s+(.+?)\s+to\s+(.+)$/))) {
      p.h = r[1];
      p.t0 = evalExpr(r[2], {});
      p.t1 = evalExpr(r[3], {});
    } else if ((r = part.match(/^y\s+from\s+(.+?)\s+to\s+(.+)$/i))) {
      p.y0 = evalExpr(r[1], {});
      p.y1 = evalExpr(r[2], {});
    } else if ((r = part.match(/^unit\s+(.+)$/i))) {
      p.unit = r[1].trim();
    } else
      throw new Error(
        `Plot: "${part}" isn't understood. Use "t from 0 to 4" (or "x from 0 to 4" for a position axis), "y from 0 to 5", or "unit m/s"`,
      );
  }
  if (!(p.t1 > p.t0)) throw new Error("Plot: the t range should go from low to high");
  let lo = Infinity,
    hi = -Infinity;
  for (let i = 0; i <= 60; i++) {
    const t = p.t0 + ((p.t1 - p.t0) * i) / 60;
    const y = evalExpr(p.expr, { t, x: t, th: t });
    if (!isFinite(y)) throw new Error(`Plot: the formula isn't a number at ${p.h} = ${clean(t)}`);
    lo = Math.min(lo, y);
    hi = Math.max(hi, y);
  }
  if (p.y0 == null) {
    const pad = (hi - lo) * 0.1 || 1;
    p.y0 = Math.min(0, lo - pad);
    p.y1 = hi + pad;
  }
  if (!(p.y1 > p.y0)) throw new Error("Plot: the y range should go from low to high");
  return p;
}
function parseTap(s, plot) {
  const m = s.match(/^\s*[txθ]\s*=\s*(.+?)(?:\s+within\s+(.+))?\s*$/i);
  if (!m) throw new Error('Tap: should look like "t = 2" or "t = 1, 3 within 0.3"');
  const ts = m[1].split(",").map((x) => evalExpr(x, {}));
  const tol = m[2] ? evalExpr(m[2], {}) : 0.08 * (plot.t1 - plot.t0);
  if (ts.some((t) => !(t >= plot.t0 && t <= plot.t1))) throw new Error("Tap: the time is outside the graph's t range");
  return { ts, tol };
}
function parseNotes(txt) {
  const errs = [],
    sum = {},
    items = [],
    eqs = {},
    exs = {};
  const lines = txt.replace(/\r/g, "").split("\n");
  let blk = null,
    key = null;
  const choices = (blk, L) => {
    const letters = Object.keys(blk.opts);
    const ans = (blk.f["answer"] || "")
      .trim()
      .toUpperCase()
      .replace(/[^A-F]/g, "");
    if (letters.length < 2) throw new Error("needs at least two choices like A) and B)");
    if (!ans || !blk.opts[ans]) throw new Error(`"Answer:" should be one of the letters ${letters.join(", ")}`);
    return { o: letters.map((k) => blk.opts[k]), c: letters.indexOf(ans) };
  };
  const finish = () => {
    if (!blk) return;
    const f = blk.f,
      L = blk.line,
      T = blk.type;
    try {
      if (T === "EQUATIONS") {
        if (!blk.sec) throw new Error("EQUATIONS needs a section number, like ## EQUATIONS 3.4");
        if (!SECS.includes(blk.sec)) throw new Error(`section ${blk.sec} isn't part of this chapter`);
        (eqs[blk.sec] = eqs[blk.sec] || []).push(...blk.eqs);
      } else if (T === "EXAMPLE") {
        if (!blk.sec) throw new Error("EXAMPLE needs a section number, like ## EXAMPLE 3.4");
        if (!SECS.includes(blk.sec)) throw new Error(`section ${blk.sec} isn't part of this chapter`);
        const ex = blk.ex;
        if (ex.book != null) {
          if (ex.parts.length || ex.title) throw new Error('"Book:" should be the only line in its block');
        } else {
          if (!ex.title) throw new Error('EXAMPLE has no "Title:" line');
          if (!ex.parts.length) throw new Error("EXAMPLE has no parts, like Problem: or Solution:");
        }
        (exs[blk.sec] = exs[blk.sec] || []).push({ ...ex, line: L });
      } else if (T === "SUMMARY") {
        if (!blk.sec) throw new Error("SUMMARY needs a section number, like ## SUMMARY 3.4");
        if (!f["in short"]) throw new Error(`SUMMARY ${blk.sec} has no "In short:" line`);
        sum[blk.sec] = { s: f["in short"], w: f["watch out"] || "" };
      } else {
        if (!blk.sec) throw new Error(`${T} needs a section number, like ## ${T} 3.4`);
        if (!SECS.includes(blk.sec)) throw new Error(`section ${blk.sec} isn't part of this chapter`);
        if (!f.q) throw new Error(`${T} has no "Q:" line`);
        const base = { id: hashStr(T + blk.sec + f.q), type: T, sec: blk.sec, q: f.q, why: f["why"] || "", line: L };
        if (T === "QUIZ") {
          items.push({ ...base, ...choices(blk, L) });
        } else if (T === "GRAPH") {
          const plot = parsePlot(f["plot"]);
          if (f["tap"]) items.push({ ...base, plot, tap: parseTap(f["tap"], plot) });
          else items.push({ ...base, plot, ...choices(blk, L) });
        } else if (T === "DRILL") {
          if (!f["answer"]) throw new Error('DRILL has no "Answer:" line');
          const wrong = (blk.wrong || []).map((w) => {
            const i = w.indexOf("|");
            return i < 0 ? { f: w.trim(), fb: "" } : { f: w.slice(0, i).trim(), fb: w.slice(i + 1).trim() };
          });
          const d = {
            ...base,
            let: f["let"] || "",
            answer: f["answer"],
            wrong,
            u: f["unit"] || "",
            work: f["work"] || "",
          };
          for (let k = 0; k < 6; k++) makeDrill(d);
          items.push(d);
        }
      }
    } catch (e) {
      errs.push(`Line ${L}: ${T} problem: ${e.message}`);
    }
    blk = null;
    key = null;
  };
  lines.forEach((raw, i) => {
    const n = i + 1,
      line = raw.trimEnd();
    if (/^##/.test(line)) {
      finish();
      const m = line
        .replace(/^##\s*/, "")
        .match(/^(SUMMARY|EQUATIONS|EXAMPLE|QUIZ|DRILL|GRAPH)\b\s*([0-9]+\.[0-9]+)?/i);
      if (!m) {
        errs.push(
          `Line ${n}: "${line}" isn't a known block. Use ## SUMMARY, ## EQUATIONS, ## EXAMPLE, ## QUIZ, ## DRILL, or ## GRAPH`,
        );
        return;
      }
      blk = {
        type: m[1].toUpperCase(),
        sec: m[2] || "",
        f: {},
        opts: {},
        wrong: [],
        eqs: [],
        ex: { title: "", parts: [], book: null },
        line: n,
      };
      return;
    }
    if (/^#/.test(line) || !blk) return;
    if (blk.type === "EXAMPLE") {
      const ex = blk.ex,
        last = ex.parts[ex.parts.length - 1];
      if (!line.trim()) {
        if (last && last.cur.length) {
          last.paras.push(last.cur.join(" "));
          last.cur = [];
        }
        return;
      }
      const kx = line.match(/^\s*(Title|Book|Problem|Strategy|Solution|Significance|Answer|Note)\s*:\s*(.*)$/i);
      if (kx) {
        const k = kx[1].toLowerCase();
        if (k === "title") {
          ex.title = kx[2].trim();
          return;
        }
        if (k === "book") {
          const b = parseInt(kx[2], 10);
          if (!(b >= 1))
            errs.push(
              `Line ${n}: "Book:" should be a number, like Book: 2 for the book's second example in this section`,
            );
          else ex.book = b;
          return;
        }
        const lab = kx[1][0].toUpperCase() + kx[1].slice(1).toLowerCase();
        if (last && last.label === lab) {
          if (last.cur.length) {
            last.paras.push(last.cur.join(" "));
            last.cur = [];
          }
          if (kx[2].trim()) last.cur.push(kx[2].trim());
        } else ex.parts.push({ label: lab, paras: [], cur: kx[2].trim() ? [kx[2].trim()] : [] });
        return;
      }
      if (last) {
        last.cur.push(line.trim());
        return;
      }
      errs.push(
        `Line ${n}: inside an EXAMPLE, start with Title: and then parts like Problem:, Strategy:, Solution:, Significance:`,
      );
      return;
    }
    if (!line.trim()) {
      key = null;
      return;
    }
    if (blk.type === "EQUATIONS") {
      const e = line.match(/^\s*(\*)?\s*(.*?)\s*\\\((.*?)\\\)\s*(?:\|\s*(.*))?$/);
      if (!e)
        errs.push(
          `Line ${n}: an equation line looks like  Name: \\(math\\) | what it means  with a * in front to put it on the equation sheet`,
        );
      else
        blk.eqs.push({
          name: e[2].replace(/:\s*$/, "").trim(),
          tex: e[3].trim(),
          back: (e[4] || "").trim(),
          sheet: !!e[1],
          sec: blk.sec,
          line: n,
        });
      return;
    }
    const opt = line.match(/^\s*([A-Fa-f])\)\s*(.*)$/);
    if ((blk.type === "QUIZ" || blk.type === "GRAPH") && opt) {
      key = "opt:" + opt[1].toUpperCase();
      blk.opts[opt[1].toUpperCase()] = opt[2];
      return;
    }
    const kv = line.match(/^\s*(Q|In short|Watch out|Answer|Why|Let|Unit|Work|Wrong|Plot|Tap)\s*:\s*(.*)$/i);
    if (kv) {
      key = kv[1].toLowerCase();
      if (key === "wrong") blk.wrong.push(kv[2]);
      else blk.f[key] = kv[2];
      return;
    }
    if (key && key.startsWith("opt:")) {
      blk.opts[key.slice(4)] += " " + line.trim();
      return;
    }
    if (key === "wrong") {
      blk.wrong[blk.wrong.length - 1] += " " + line.trim();
      return;
    }
    if (key) {
      blk.f[key] += " " + line.trim();
      return;
    }
    errs.push(`Line ${n}: this line doesn't start with a label like Q:, Why:, or A)`);
  });
  finish();
  Object.values(exs).forEach((l) =>
    l.forEach((ex) =>
      ex.parts.forEach((p) => {
        if (p.cur.length) p.paras.push(p.cur.join(" "));
        p.html = p.paras.map((t) => `<p>${esc(t)}</p>`).join("");
        delete p.cur;
        delete p.paras;
      }),
    ),
  );
  return { sum, items, errs, eqs, exs };
}
/* small, safe formula evaluator: + - * / ^ ( ) and a few functions */
const FN = {
  sqrt: Math.sqrt,
  abs: Math.abs,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  asin: Math.asin,
  acos: Math.acos,
  atan: Math.atan,
  ln: Math.log,
  log: Math.log10,
  exp: Math.exp,
};
function evalExpr(src, vars) {
  const toks =
    String(src)
      .replace(/−/g, "-")
      .match(/\d*\.?\d+(?:e[+-]?\d+)?|[A-Za-z_]\w*|[-+*/^(),]|\S/gi) || [];
  let p = 0;
  const peek = () => toks[p],
    take = () => toks[p++];
  const expect = (t) => {
    if (take() !== t) throw new Error(`expected "${t}" in ${src}`);
  };
  function expr() {
    let v = term();
    while (peek() === "+" || peek() === "-") {
      const o = take(),
        r = term();
      v = o === "+" ? v + r : v - r;
    }
    return v;
  }
  function term() {
    let v = unary();
    while (peek() === "*" || peek() === "/") {
      const o = take(),
        r = unary();
      v = o === "*" ? v * r : v / r;
    }
    return v;
  }
  function unary() {
    if (peek() === "-") {
      take();
      return -unary();
    }
    if (peek() === "+") {
      take();
      return unary();
    }
    return power();
  }
  function power() {
    const b = atom();
    if (peek() === "^") {
      take();
      return Math.pow(b, unary());
    }
    return b;
  }
  function atom() {
    const t = take();
    if (t === undefined) throw new Error(`formula ended early: ${src}`);
    if (/^\d|^\./.test(t)) return parseFloat(t);
    if (t === "(") {
      const v = expr();
      expect(")");
      return v;
    }
    if (/^[A-Za-z_]/.test(t)) {
      if (t === "pi") return Math.PI;
      if (FN[t]) {
        expect("(");
        const v = expr();
        expect(")");
        return FN[t](v);
      }
      if (t in vars) return vars[t];
      throw new Error(`"${t}" isn't defined in Let:`);
    }
    throw new Error(`unexpected "${t}" in ${src}`);
  }
  const v = expr();
  if (p < toks.length) throw new Error(`unexpected "${toks[p]}" in ${src}`);
  return v;
}
const clean = (x) => String(Math.round(x * 1000) / 1000);
function fmtNum(x, tex) {
  if (Math.abs(x) < 1e-9) return "0";
  let s = String(Number(x.toPrecision(3)));
  return tex ? s : s.replace("-", "−");
}
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function drawVars(d) {
  const vars = {};
  for (const part of d.let
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean)) {
    const m = part.match(/^([A-Za-z_]\w*)\s*=\s*(.+)$/);
    if (!m) throw new Error(`Let: "${part}" should look like a = 1 to 5 by 0.5`);
    const list = m[2].match(/^one\s+of\s+(.+)$/i);
    const rng = m[2].match(/^(.+?)\s+to\s+(.+?)(?:\s+by\s+(.+))?$/i);
    if (list) {
      const opts = list[1].split(",").map((x) => evalExpr(x, vars));
      vars[m[1]] = opts[Math.floor(Math.random() * opts.length)];
    } else if (rng) {
      const lo = evalExpr(rng[1], vars),
        hi = evalExpr(rng[2], vars),
        st = rng[3] ? evalExpr(rng[3], vars) : 1;
      if (!(st > 0) || hi < lo) throw new Error(`Let: "${part}" needs a positive step and a range from low to high`);
      vars[m[1]] = Math.round((lo + Math.floor(Math.random() * (Math.round((hi - lo) / st) + 1)) * st) * 1000) / 1000;
    } else vars[m[1]] = evalExpr(m[2], vars);
  }
  return vars;
}
function makeDrill(d) {
  let vars, ans, wr;
  for (let k = 0; k < 40; k++) {
    vars = drawVars(d);
    ans = evalExpr(d.answer, vars);
    if (!isFinite(ans)) {
      if (k === 39) throw new Error("the answer is not a number for some values");
      continue;
    }
    wr = d.wrong.length
      ? d.wrong.map((w) => ({ v: evalExpr(w.f, vars), fb: w.fb }))
      : [
          { v: ans * 2, fb: "Check for a missing or extra factor of 2." },
          { v: ans / 2, fb: "Check for a missing or extra factor of 2." },
          { v: -ans, fb: "Check the sign." },
        ];
    wr = wr.filter((w) => isFinite(w.v));
    const texts = [ans, ...wr.map((w) => w.v)].map((x) => fmtNum(x));
    if (new Set(texts).size === texts.length) break;
  }
  const unit = d.u ? " " + d.u : "";
  const seen = new Set([fmtNum(ans)]);
  const choices = [{ t: fmtNum(ans) + unit, ok: true, fb: "" }];
  for (const w of wr) {
    const s = fmtNum(w.v);
    if (seen.has(s)) continue;
    seen.add(s);
    choices.push({ t: s + unit, ok: false, fb: w.fb });
  }
  if (choices.length < 2) throw new Error("every wrong answer came out equal to the right one");
  const fill = (s) =>
    s.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) =>
      k === "answer" ? fmtNum(ans, true) : k in vars ? clean(vars[k]) : "?",
    );
  return { q: fill(d.q), choices: shuffle(choices), work: d.work ? fill(d.work) : "" };
}
