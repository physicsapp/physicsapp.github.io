/* What you see: the Calculator tab. */
"use strict";

/* ---------- calculator ----------
   A small parser of its own (never eval). Expressions use the same symbols shown on the keys:
   + − × ÷ ^ ² ⁻¹ √ π e ( ) sin cos tan sin⁻¹ cos⁻¹ tan⁻¹ ln log Ans.
   A number written as 6.67×10^−11 is read as ONE number, like the EE key on a handheld calculator,
   so 1÷2×10^3 is 1 divided by 2000. Missing closing parentheses are added at the end. */
const CALC = { deg: true, inv: false, ans: 0, hist: [], panel: "keys", expr: "", pos: 0, shown: null };
(function () {
  const s = store("calc");
  if (s) {
    CALC.deg = s.deg !== false;
    CALC.ans = +s.ans || 0;
    CALC.hist = Array.isArray(s.hist) ? s.hist.slice(0, 20) : [];
    if (typeof s.expr === "string") {
      CALC.expr = s.expr;
      CALC.pos = s.expr.length;
    }
  }
})();
function saveCalc() {
  store("calc", { deg: CALC.deg, ans: CALC.ans, hist: CALC.hist, expr: CALC.expr });
}
function calcErr(m) {
  const e = new Error(m);
  e.calc = true;
  return e;
}
const SUP = {
  "⁰": "0",
  "¹": "1",
  "²": "2",
  "³": "3",
  "⁴": "4",
  "⁵": "5",
  "⁶": "6",
  "⁷": "7",
  "⁸": "8",
  "⁹": "9",
  "⁻": "-",
};
function calcLex(src) {
  const T = [];
  let i = 0;
  const s = src;
  const isD = (c) => c >= "0" && c <= "9";
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (isD(c) || (c === "." && isD(s[i + 1] || ""))) {
      let j = i;
      while (j < s.length && (isD(s[j]) || s[j] === ".")) j++;
      const txt = s.slice(i, j);
      if ((txt.match(/\./g) || []).length > 1) throw calcErr("A number has two decimal points.");
      let v = parseFloat(txt);
      /* scientific notation glued to the number: 3×10^8, 3*10^-8, 3E8, 3e-8 */
      let m = s.slice(j).match(/^\s*[×*xX]\s*10\s*\^\s*\(?\s*([−\-+]?)\s*(\d+(?:\.\d+)?)\s*(\)?)/);
      if (m && (!m[0].includes("(") || m[3])) {
        v = v * Math.pow(10, (m[1] === "−" || m[1] === "-" ? -1 : 1) * parseFloat(m[2]));
        j += m[0].length;
      } else if ((m = s.slice(j).match(/^[eE]([−\-+]?)(\d+)/))) {
        v = v * Math.pow(10, (m[1] === "−" || m[1] === "-" ? -1 : 1) * parseInt(m[2]));
        j += m[0].length;
      }
      T.push({ t: "num", v });
      i = j;
      continue;
    }
    if (/[a-zA-Zπ√]/.test(c)) {
      if (c === "π") {
        T.push({ t: "num", v: Math.PI });
        i++;
        continue;
      }
      if (c === "√") {
        T.push({ t: "fn", v: "sqrt" });
        i++;
        continue;
      }
      let j = i;
      while (j < s.length && /[a-zA-Z]/.test(s[j])) j++;
      let w = s.slice(i, j).toLowerCase();
      if (s.slice(j, j + 2) === "⁻¹" && /^(sin|cos|tan)$/.test(w)) {
        w = "a" + w;
        j += 2;
      }
      const names = {
        sin: "sin",
        cos: "cos",
        tan: "tan",
        asin: "asin",
        acos: "acos",
        atan: "atan",
        arcsin: "asin",
        arccos: "acos",
        arctan: "atan",
        ln: "ln",
        log: "log",
        sqrt: "sqrt",
      };
      if (names[w]) {
        T.push({ t: "fn", v: names[w] });
        i = j;
        continue;
      }
      if (w === "ans") {
        T.push({ t: "num", v: CALC.ans, ans: true });
        i = j;
        continue;
      }
      if (w === "pi") {
        T.push({ t: "num", v: Math.PI });
        i = j;
        continue;
      }
      if (w === "e") {
        T.push({ t: "num", v: Math.E });
        i = j;
        continue;
      }
      throw calcErr(`“${s.slice(i, j)}” isn't something this calculator knows.`);
    }
    if (c === "²" || c === "³") {
      T.push({ t: "post", v: c === "²" ? 2 : 3 });
      i++;
      continue;
    }
    if (c === "⁻" && s[i + 1] === "¹") {
      T.push({ t: "post", v: -1 });
      i += 2;
      continue;
    }
    if (c in SUP) {
      let j = i,
        e = "";
      while (j < s.length && s[j] in SUP) {
        e += SUP[s[j]];
        j++;
      }
      T.push({ t: "op", v: "^" });
      T.push({ t: "num", v: parseFloat(e) });
      i = j;
      continue;
    }
    const ops = {
      "+": "+",
      "-": "-",
      "−": "-",
      "–": "-",
      "×": "*",
      "*": "*",
      "·": "*",
      "÷": "/",
      "/": "/",
      "^": "^",
      "(": "(",
      ")": ")",
      "[": "(",
      "]": ")",
      "!": "!",
    };
    if (ops[c]) {
      T.push({ t: "op", v: ops[c] });
      i++;
      continue;
    }
    throw calcErr(`“${c}” can't be used here.`);
  }
  return T;
}
function calcEval(src, deg) {
  const T = calcLex(src);
  let i = 0;
  const peek = () => T[i],
    eat = () => T[i++];
  const isOp = (t, v) => t && t.t === "op" && t.v === v;
  const startsPrimary = (t) => t && (t.t === "num" || t.t === "fn" || isOp(t, "("));
  const toR = (x) => (deg ? (x * Math.PI) / 180 : x),
    fromR = (x) => (deg ? (x * 180) / Math.PI : x);
  const snap = (x) => (Math.abs(x) < 1e-12 ? 0 : x);
  function fn(name, x) {
    switch (name) {
      case "sin":
        return snap(Math.sin(toR(x)));
      case "cos":
        return snap(Math.cos(toR(x)));
      case "tan": {
        if (deg && Math.abs((((x % 180) + 180) % 180) - 90) < 1e-9) throw calcErr(`tan of ${sig(x)}° is undefined.`);
        return snap(Math.tan(toR(x)));
      }
      case "asin":
        if (x < -1 || x > 1) throw calcErr("sin⁻¹ needs a value from −1 to 1.");
        return fromR(Math.asin(x));
      case "acos":
        if (x < -1 || x > 1) throw calcErr("cos⁻¹ needs a value from −1 to 1.");
        return fromR(Math.acos(x));
      case "atan":
        return fromR(Math.atan(x));
      case "ln":
        if (x <= 0) throw calcErr("ln needs a positive number.");
        return Math.log(x);
      case "log":
        if (x <= 0) throw calcErr("log needs a positive number.");
        return Math.log10(x);
      case "sqrt":
        if (x < 0) throw calcErr("The square root of a negative number isn't a real number.");
        return Math.sqrt(x);
    }
  }
  function expr() {
    let v = term();
    for (;;) {
      const t = peek();
      if (isOp(t, "+")) {
        eat();
        v += term();
      } else if (isOp(t, "-")) {
        eat();
        v -= term();
      } else return v;
    }
  }
  function term() {
    let v = unary();
    for (;;) {
      const t = peek();
      if (isOp(t, "*")) {
        eat();
        v *= unary();
      } else if (isOp(t, "/")) {
        eat();
        const d = unary();
        if (d === 0) throw calcErr("Can't divide by zero.");
        v /= d;
      } else if (startsPrimary(t)) {
        v *= power();
      } /* written side by side, like 2π or 3(4) */
      else return v;
    }
  }
  function unary() {
    const t = peek();
    if (isOp(t, "-")) {
      eat();
      return -unary();
    }
    if (isOp(t, "+")) {
      eat();
      return unary();
    }
    return power();
  }
  function power() {
    const b = postfix();
    if (isOp(peek(), "^")) {
      eat();
      const e = unary();
      const r = Math.pow(b, e);
      if (Number.isNaN(r)) throw calcErr("A negative number can't be raised to that power.");
      return r;
    }
    return b;
  }
  function postfix() {
    let v = primary();
    for (;;) {
      const t = peek();
      if (t && t.t === "post") {
        eat();
        if (t.v === -1 && v === 0) throw calcErr("Can't divide by zero.");
        v = Math.pow(v, t.v);
      } else if (isOp(t, "!")) {
        eat();
        if (v < 0 || v !== Math.floor(v) || v > 170) throw calcErr("! needs a whole number from 0 to 170.");
        let f = 1;
        for (let k = 2; k <= v; k++) f *= k;
        v = f;
      } else return v;
    }
  }
  function primary() {
    const t = eat();
    if (!t) throw calcErr("The expression ends too soon.");
    if (t.t === "num") return t.v;
    if (t.t === "fn") return fn(t.v, unary());
    if (isOp(t, "(")) {
      if (isOp(peek(), ")")) throw calcErr("Empty parentheses.");
      const v = expr();
      if (isOp(peek(), ")")) eat();
      else if (peek()) throw calcErr("Check the parentheses.");
      return v;
    }
    if (isOp(t, ")")) throw calcErr("There's a “)” without a matching “(”.");
    throw calcErr(
      `“${{ "*": "×", "/": "÷", "^": "^", "-": "−", "+": "+", "!": "!" }[t.v] || t.v}” needs a number before it.`,
    );
  }
  if (!T.length) return null;
  const v = expr();
  if (i < T.length)
    throw calcErr(isOp(T[i], ")") ? "There's a “)” without a matching “(”." : "Check the expression near the end.");
  if (!isFinite(v)) throw calcErr("The result is too big to show.");
  return v;
}
/* display: up to 10 significant figures, scientific notation for very big or very small numbers */
const SUPD = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹", "-": "⁻" };
function calcSci(m, e) {
  return `${m.replace("-", "−")} × 10${String(e)
    .split("")
    .map((ch) => SUPD[ch])
    .join("")}`;
}
function calcFmt(x, p = 10, keep = false) {
  if (x === 0) return "0";
  const [mm, ee] = x.toExponential(p - 1).split("e"),
    e = +ee;
  const m = keep ? mm : mm.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  if (e >= 10 || e < -4 || (keep && e >= p)) return calcSci(m, e);
  return (keep ? x.toPrecision(p) : String(+x.toPrecision(p))).replace("-", "−");
}
/* a constant as the book writes it, keeping its significant figures: 9.80, 1.000 × 10³ */
function calcShowTxt(t) {
  const m = t.match(/^(.*)×10\^(−?\d+)$/);
  return m ? calcSci(m[1], m[2].replace("−", "-")) : t;
}
/* what gets typed back into the expression for a value (Ans, history, constants) */
function calcInsertText(x) {
  if (x === 0) return "0";
  const [mm, ee] = x.toExponential(9).split("e"),
    e = +ee;
  if (e >= 10 || e < -4)
    return `${mm
      .replace(/(\.\d*?)0+$/, "$1")
      .replace(/\.$/, "")
      .replace("-", "−")}×10^${e < 0 ? "−" + -e : e}`;
  return String(+x.toPrecision(10)).replace("-", "−");
}
const CONSTS = [
  {
    k: "g",
    name: "Free fall acceleration near Earth",
    val: 9.8,
    txt: "9.80",
    unit: "m/s²",
    note: "Quick review items round this to 10.",
  },
  { k: "G", name: "Gravitational constant", val: 6.67428e-11, txt: "6.67428×10^−11", unit: "N·m²/kg²" },
  { k: "c", name: "Speed of light in vacuum", val: 2.99792458e8, txt: "2.99792458×10^8", unit: "m/s" },
  { k: "M_E", tex: "M<sub>E</sub>", name: "Mass of Earth", val: 5.97e24, txt: "5.97×10^24", unit: "kg" },
  { k: "R_E", tex: "R<sub>E</sub>", name: "Average radius of Earth", val: 6.37e6, txt: "6.37×10^6", unit: "m" },
  { k: "M_S", tex: "M<sub>Sun</sub>", name: "Mass of the Sun", val: 1.99e30, txt: "1.99×10^30", unit: "kg" },
  { k: "ρ", tex: "ρ<sub>water</sub>", name: "Density of water (4 °C)", val: 1.0e3, txt: "1.000×10^3", unit: "kg/m³" },
  {
    k: "p",
    tex: "p<sub>atm</sub>",
    name: "Atmospheric pressure at sea level",
    val: 1.013e5,
    txt: "1.013×10^5",
    unit: "Pa",
  },
  {
    k: "k",
    name: "Coulomb constant",
    val: 8.99e9,
    txt: "8.99×10^9",
    unit: "N·m²/C²",
    note: "Quick review items round this to 9 × 10⁹.",
  },
  {
    k: "ε₀",
    tex: "ε<sub>0</sub>",
    name: "Permittivity of free space",
    val: 8.854e-12,
    txt: "8.854×10^−12",
    unit: "C²/N·m²",
  },
  { k: "e", name: "Elementary charge", val: 1.602e-19, txt: "1.602×10^−19", unit: "C" },
  { k: "m_e", tex: "m<sub>e</sub>", name: "Electron mass", val: 9.109e-31, txt: "9.109×10^−31", unit: "kg" },
  { k: "m_p", tex: "m<sub>p</sub>", name: "Proton mass", val: 1.673e-27, txt: "1.673×10^−27", unit: "kg" },
];
const PREFIX = [
  ["p", -12, "pico"],
  ["n", -9, "nano"],
  ["μ", -6, "micro"],
  ["m", -3, "milli"],
  ["c", -2, "centi"],
  ["k", 3, "kilo"],
  ["M", 6, "mega"],
  ["G", 9, "giga"],
];
const KEYS = [
  [
    ["deg", "DEG", "Switch between degrees and radians", "fn"],
    ["inv", "inv", "Inverse functions", "fn"],
    ["π", "π", "Pi"],
    ["e", "e", "Euler's number e"],
    ["⁻¹", "x⁻¹", "Reciprocal"],
  ],
  [
    ["sin(", "sin", "Sine", "fnk"],
    ["cos(", "cos", "Cosine", "fnk"],
    ["tan(", "tan", "Tangent", "fnk"],
    ["ln(", "ln", "Natural log", "fnk"],
    ["log(", "log", "Log base 10", "fnk"],
  ],
  [
    ["(", "(", "Open parenthesis"],
    [")", ")", "Close parenthesis"],
    ["²", "x²", "Square"],
    ["^", "xʸ", "Power"],
    ["√(", "√", "Square root"],
  ],
  [
    ["7", "7"],
    ["8", "8"],
    ["9", "9"],
    ["bs", "⌫", "Backspace", "op"],
    ["ac", "AC", "Clear", "op"],
  ],
  [
    ["4", "4"],
    ["5", "5"],
    ["6", "6"],
    ["×", "×", "Times", "op"],
    ["÷", "÷", "Divide", "op"],
  ],
  [
    ["1", "1"],
    ["2", "2"],
    ["3", "3"],
    ["+", "+", "Plus", "op"],
    ["−", "−", "Minus", "op"],
  ],
  [
    ["0", "0"],
    [".", ".", "Decimal point"],
    ["×10^", "×10ⁿ", "Times ten to the power", "sci"],
    ["Ans", "Ans", "Last answer"],
    ["=", "=", "Equals", "eq"],
  ],
];
const INVK = {
  "sin(": ["sin⁻¹(", "sin⁻¹"],
  "cos(": ["cos⁻¹(", "cos⁻¹"],
  "tan(": ["tan⁻¹(", "tan⁻¹"],
  "ln(": ["e^(", "eˣ"],
  "log(": ["10^(", "10ˣ"],
};
function renderCalc() {
  crumb.textContent = "Calculator";
  main.innerHTML = `
  <header class="calchead"><div><div class="eyebrow">SI units only</div><h1>Calculator</h1></div>
    <div class="seg angseg" role="group" aria-label="Angle unit"><button type="button" data-ang="deg" aria-pressed="${CALC.deg}">DEG</button><button type="button" data-ang="rad" aria-pressed="${!CALC.deg}">RAD</button></div></header>
  <section class="calcbox" aria-label="Calculator">
    <div class="calcdisp">
      <input id="cx" class="cx" type="text" inputmode="none" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Expression" placeholder="0" value="${esc(CALC.expr)}">
      <div class="cres" id="cres" aria-live="polite"></div>
    </div>
    <div class="prefixes" role="group" aria-label="SI prefixes">
      ${PREFIX.map(
        ([s, n, w]) =>
          `<button type="button" class="pk" data-pre="${n}" aria-label="${w}, times ten to the ${n}" title="${w} ×10${String(
            n,
          )
            .split("")
            .map((c) => SUPD[c])
            .join("")}">${s}</button>`,
      ).join("")}
    </div>
    <div class="seg calcseg" role="group" aria-label="Show">
      <button type="button" data-panel="keys" aria-pressed="true">Keys</button><button type="button" data-panel="consts" aria-pressed="false">Constants</button><button type="button" data-panel="hist" aria-pressed="false">History</button></div>
    <div id="cpanel"></div>
  </section>
  <p class="small muted">Values of the constants are from OpenStax <a href="https://openstax.org/details/books/university-physics-volume-1" target="_blank" rel="noopener">University Physics Volume 1</a> (Appendices B and D, Sections 13.2 and 14.1) and <a href="https://openstax.org/details/books/university-physics-volume-2" target="_blank" rel="noopener">University Physics Volume 2</a> (Appendix B).</p>`;
  const cx = document.getElementById("cx");
  CALC.pos = Math.min(CALC.pos || CALC.expr.length, CALC.expr.length);
  const keepPos = () => {
    CALC.pos = cx.selectionStart ?? cx.value.length;
  };
  ["keyup", "click", "select", "focus"].forEach((ev) => cx.addEventListener(ev, keepPos));
  cx.addEventListener("input", () => {
    const p = cx.selectionStart;
    const v = cx.value.replace(/\*/g, "×").replace(/\//g, "÷").replace(/-/g, "−");
    if (v !== cx.value) {
      cx.value = v;
      cx.setSelectionRange(p, p);
    }
    CALC.expr = cx.value;
    CALC.shown = null;
    keepPos();
    calcPreview();
  });
  cx.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === "=") {
      e.preventDefault();
      calcEquals();
    } else if (e.key === "Escape") {
      e.preventDefault();
      calcPress("ac");
    }
  });
  main.querySelectorAll("[data-ang]").forEach(
    (b) =>
      (b.onclick = () => {
        CALC.deg = b.dataset.ang === "deg";
        saveCalc();
        main
          .querySelectorAll("[data-ang]")
          .forEach((x) => x.setAttribute("aria-pressed", x.dataset.ang === (CALC.deg ? "deg" : "rad")));
        calcDrawKeys();
        calcPreview();
      }),
  );
  main.querySelectorAll("[data-pre]").forEach(
    (b) =>
      (b.onclick = () => {
        const n = +b.dataset.pre,
          e = n < 0 ? "−" + -n : String(n);
        /* glued to a number it reads as 4.5×10^3; with nothing before it, as 10^3 */
        const before = CALC.expr.slice(0, Math.min(CALC.pos, CALC.expr.length));
        calcInsert(CALC.shown !== null || /[0-9.)πe²³¹s]$/.test(before) ? "×10^" + e : "10^" + e);
      }),
  );
  main.querySelectorAll("[data-panel]").forEach((b) => (b.onclick = () => calcPanel(b.dataset.panel)));
  calcPanel(CALC.panel || "keys");
  calcPreview();
}
function calcPanel(p) {
  CALC.panel = p;
  main.querySelectorAll("[data-panel]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.panel === p));
  const el = document.getElementById("cpanel");
  if (p === "keys") {
    el.innerHTML = `<div class="keypad" id="keypad"></div>`;
    calcDrawKeys();
    return;
  }
  if (p === "consts") {
    el.innerHTML = `<p class="small muted cpnote">Tap a constant to put its value in the expression.</p><div class="clist">${CONSTS.map(
      (c, i) => `<button type="button" class="crow" data-c="${i}">
      <span class="sym">${c.tex || esc(c.k)}</span><span class="cname">${esc(c.name)}${c.note ? `<span class="cnote">${esc(c.note)}</span>` : ""}</span>
      <span class="cval">${calcShowTxt(c.txt)} <span class="u">${esc(c.unit)}</span></span></button>`,
    ).join("")}</div>`;
    el.querySelectorAll("[data-c]").forEach(
      (b) =>
        (b.onclick = () => {
          calcInsert(CONSTS[+b.dataset.c].txt);
          calcPanel("keys");
        }),
    );
    return;
  }
  el.innerHTML = CALC.hist.length
    ? `<p class="small muted cpnote">Tap a result to use it again.</p><div class="clist">${CALC.hist
        .map(
          (h, i) => `<button type="button" class="crow hrow" data-h="${i}">
      <span class="hx">${esc(h.x)}</span><span class="cval">= ${calcFmt(h.v)}</span></button>`,
        )
        .join("")}</div>
      <button type="button" class="linkbtn" id="hclear">Clear history</button>`
    : `<p class="small muted cpnote">Results you work out show up here.</p>`;
  el.querySelectorAll("[data-h]").forEach(
    (b) =>
      (b.onclick = () => {
        calcInsert(calcInsertText(CALC.hist[+b.dataset.h].v));
        calcPanel("keys");
      }),
  );
  const hc = document.getElementById("hclear");
  if (hc)
    hc.onclick = () => {
      CALC.hist = [];
      saveCalc();
      calcPanel("hist");
    };
}
function calcDrawKeys() {
  const kp = document.getElementById("keypad");
  if (!kp) return;
  kp.innerHTML = KEYS.flat()
    .map(([k, l, a, cls]) => {
      let key = k,
        lab = l;
      if (CALC.inv && INVK[k]) {
        key = INVK[k][0];
        lab = INVK[k][1];
      }
      if (k === "deg") lab = CALC.deg ? "DEG" : "RAD";
      const pressed = k === "inv" ? ` aria-pressed="${CALC.inv}"` : "";
      const al =
        k === "deg"
          ? `Angles in ${CALC.deg ? "degrees" : "radians"}, tap to switch`
          : CALC.inv && INVK[k]
            ? lab
            : a || l;
      return `<button type="button" class="key${cls ? " " + cls : ""}" data-k="${esc(key)}"${pressed} aria-label="${esc(al)}">${lab}</button>`;
    })
    .join("");
  kp.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => calcPress(b.dataset.k)));
}
const CALC_TOKENS = [
  "sin⁻¹(",
  "cos⁻¹(",
  "tan⁻¹(",
  "sin(",
  "cos(",
  "tan(",
  "ln(",
  "log(",
  "10^(",
  "e^(",
  "√(",
  "Ans",
  "×10^",
  "⁻¹",
];
function calcPress(k) {
  const cx = document.getElementById("cx");
  if (k === "deg") {
    CALC.deg = !CALC.deg;
    saveCalc();
    main
      .querySelectorAll("[data-ang]")
      .forEach((x) => x.setAttribute("aria-pressed", x.dataset.ang === (CALC.deg ? "deg" : "rad")));
    calcDrawKeys();
    calcPreview();
    return;
  }
  if (k === "inv") {
    CALC.inv = !CALC.inv;
    calcDrawKeys();
    return;
  }
  if (k === "ac") {
    CALC.expr = "";
    CALC.pos = 0;
    CALC.shown = null;
    cx.value = "";
    calcPreview();
    return;
  }
  if (k === "=") {
    calcEquals();
    return;
  }
  if (k === "bs") {
    let p = CALC.pos,
      v = CALC.expr;
    if (p <= 0) return;
    const t = CALC_TOKENS.find((t) => v.slice(0, p).endsWith(t));
    const n = t ? t.length : 1;
    CALC.expr = v.slice(0, p - n) + v.slice(p);
    CALC.pos = p - n;
    CALC.shown = null;
    cx.value = CALC.expr;
    cx.setSelectionRange(CALC.pos, CALC.pos);
    calcPreview();
    return;
  }
  /* after a result, an operator continues from it and a number starts over */
  if (CALC.shown !== null && CALC.pos === CALC.expr.length) {
    if (/^[×÷+−^²⁻]/.test(k)) {
      CALC.expr = "Ans";
      CALC.pos = 3;
    } else {
      CALC.expr = "";
      CALC.pos = 0;
    }
    CALC.shown = null;
    cx.value = CALC.expr;
  }
  if (CALC.inv && /[(]$/.test(k)) {
    CALC.inv = false;
    calcDrawKeys();
  }
  calcInsert(k);
}
function calcInsert(t) {
  const cx = document.getElementById("cx");
  if (!cx) return;
  if (CALC.shown !== null && CALC.pos === CALC.expr.length) {
    CALC.expr = /^×10\^/.test(t) ? "Ans" : "";
    CALC.pos = CALC.expr.length;
  }
  CALC.shown = null;
  const p = Math.min(CALC.pos, CALC.expr.length);
  CALC.expr = CALC.expr.slice(0, p) + t + CALC.expr.slice(p);
  CALC.pos = p + t.length;
  cx.value = CALC.expr;
  /* keep the phone keyboard closed while still showing the cursor spot */
  try {
    cx.setSelectionRange(CALC.pos, CALC.pos);
  } catch (e) {}
  if (document.activeElement !== cx) cx.scrollLeft = cx.scrollWidth;
  calcPreview();
}
function calcResultHTML(v, big) {
  const three = calcFmt(v, 3, true),
    full = calcFmt(v);
  return `<div class="cval ${big ? "big" : ""}">= ${full}</div>${three !== full && v !== 0 ? `<div class="c3">3 sig figs: ${three}</div>` : ""}`;
}
function calcPreview() {
  const out = document.getElementById("cres");
  if (!out) return;
  if (CALC.shown !== null) {
    out.innerHTML = calcResultHTML(CALC.shown, true) + `<div class="cmode">${CALC.deg ? "Degrees" : "Radians"}</div>`;
    return;
  }
  let v = null,
    err = "";
  try {
    v = calcEval(CALC.expr, CALC.deg);
  } catch (e) {
    if (e.calc) err = e.message;
    else err = "Check the expression.";
  }
  out.innerHTML =
    (v != null
      ? calcResultHTML(v, false)
      : err
        ? `<div class="cerr">${esc(err)}</div>`
        : `<div class="c3">&nbsp;</div>`) + `<div class="cmode">${CALC.deg ? "Degrees" : "Radians"}</div>`;
}
function calcEquals() {
  const out = document.getElementById("cres");
  let v;
  try {
    v = calcEval(CALC.expr, CALC.deg);
  } catch (e) {
    out.innerHTML = `<div class="cerr">${esc(e.calc ? e.message : "Check the expression.")}</div><div class="cmode">${CALC.deg ? "Degrees" : "Radians"}</div>`;
    return;
  }
  if (v == null) return;
  /* close any parentheses left open so the history reads cleanly */
  const opens = (CALC.expr.match(/\(/g) || []).length - (CALC.expr.match(/\)/g) || []).length;
  const x = CALC.expr + (opens > 0 ? ")".repeat(opens) : "");
  CALC.ans = v;
  if (!(CALC.hist[0] && CALC.hist[0].x === x && CALC.hist[0].v === v)) CALC.hist.unshift({ x, v });
  CALC.hist = CALC.hist.slice(0, 20);
  saveCalc();
  CALC.expr = x;
  CALC.pos = x.length;
  CALC.shown = v;
  const cx = document.getElementById("cx");
  cx.value = x;
  calcPreview();
}
