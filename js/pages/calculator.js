/* What you see: the Calculator tab. */
"use strict";

/* ---------- calculator ----------
   A small parser of its own (never eval). Expressions use the same symbols shown on the keys:
   + − × ÷ ^ ² ³ ⁻¹ ! √ π e ( ) sin cos tan sin⁻¹ cos⁻¹ tan⁻¹ ln log Ans.
   A number written as 6.67×10^−11 is read as ONE number, like the EE key on a handheld calculator,
   so 1÷2×10^3 is 1 divided by 2000. Missing closing parentheses are added at the end.

   What's on screen: expr is the calculation, pos the cursor, shown the answer after = (null while typing), was the angle mode
   and the Ans that answer was worked out with, sci whether the SCI key is on (until the next calculation), and valueEnd where
   a tapped constant, prefix or old answer ends (-1 for none). */
const CALC = { deg: true, ans: 0, hist: [], panel: "fn", expr: "", pos: 0, shown: null, was: null, sci: false, valueEnd: -1 };
(function () {
  const s = store("calc");
  if (s) {
    CALC.deg = s.deg !== false;
    CALC.ans = +s.ans || 0;
    CALC.hist = Array.isArray(s.hist) ? s.hist.slice(0, 20) : [];
    if (typeof s.expr === "string") {
      CALC.expr = s.expr;
      CALC.pos = s.expr.length - (s.expr.endsWith("^(1÷)") ? 1 : 0);
      CALC.sci = s.sci === true;
      /* an answer that was on screen comes back as it was. Working out Ans×2 again would double it, because Ans is now that answer */
      if (typeof s.shown === "number" && s.was) {
        CALC.shown = s.shown;
        CALC.was = s.was;
      }
    }
  }
})();
function saveCalc() {
  store("calc", { deg: CALC.deg, ans: CALC.ans, hist: CALC.hist, expr: CALC.expr, shown: CALC.shown, was: CALC.was, sci: CALC.sci });
}
/* the calculation on screen is being changed, so it has no answer yet. SCI was for the answer that was there */
function calcEdited() {
  if (CALC.shown !== null) CALC.sci = false;
  CALC.shown = null;
  CALC.valueEnd = -1;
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
function calcLex(src, ans) {
  const T = [];
  let i = 0;
  const s = src;
  const isD = (c) => c >= "0" && c <= "9";
  const isMinus = (c) => c === "−" || c === "-";
  /* is the number coming up an exponent, like the 3 in 10^3 or 10^−3? (or after a function with no parentheses, like sin30) */
  const isExponent = () => {
    let k = T.length - 1;
    while (k >= 0 && T[k].t === "op" && (T[k].v === "-" || T[k].v === "+")) k--;
    return k >= 0 && (T[k].t === "fn" || (T[k].t === "op" && T[k].v === "^"));
  };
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
      if (T.length && T[T.length - 1].digits) throw calcErr("Two numbers in a row. Put × between them, or take out the space.");
      let v = parseFloat(txt);
      /* scientific notation glued to the number: 3×10^8, 3*10^-8, 3E8, 3e-8. Not in an exponent, because 10^3×10^4 is 10³ times 10⁴,
         and never with parentheses: in 5÷2×10^(3) the 10^(3) is a step of its own, and a ) belongs to whatever opened it */
      const rest = s.slice(j),
        m =
          (!isExponent() && rest.match(/^\s*[×*xX]\s*10\s*\^\s*([−\-+]?)\s*(\d+\.?\d*|\.\d+)(?![\d.])/)) ||
          rest.match(/^[eE]([−\-+]?)(\d+\.?\d*)(?![\d.])/);
      if (m) {
        const n = (isMinus(m[1]) ? "-" : "") + m[2];
        v = n.includes(".") ? v * Math.pow(10, +n) : parseFloat(txt + "e" + n);
        j += m[0].length;
      }
      if (!isFinite(v)) throw calcErr("There's a number in here that's too big.");
      /* base: a plain 10 might be the start of 10^(3), which works like eˣ */
      T.push({ t: "num", v, digits: true, base: txt === "10" && !m });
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
      /* Ans typed right before a function runs into its name: Anssin(30) is Ans times sin(30) */
      if (w.startsWith("ans")) {
        w = "ans";
        j = i + 3;
      }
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
        T.push({ t: "num", v: ans });
        i = j;
        continue;
      }
      if (w === "pi") {
        T.push({ t: "num", v: Math.PI });
        i = j;
        continue;
      }
      if (w === "e") {
        T.push({ t: "num", v: Math.E, base: true });
        i = j;
        continue;
      }
      throw calcErr(`“${s.slice(i, j)}” isn't something this calculator knows.`);
    }
    if (c in SUP) {
      /* raised digits in a row are one exponent: ², ⁻¹, or ⁻¹² in something pasted */
      let j = i,
        e = "";
      while (j < s.length && s[j] in SUP) e += SUP[s[j++]];
      if (!/^-?\d+$/.test(e)) throw calcErr(`“${s.slice(i, j)}” can't be used here.`);
      T.push({ t: "post", v: +e });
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
function calcEval(src, deg, ans = CALC.ans) {
  const T = calcLex(src, ans);
  let i = 0;
  const peek = () => T[i],
    eat = () => T[i++];
  const isOp = (t, v) => t && t.t === "op" && t.v === v;
  const startsPrimary = (t) => t && (t.t === "num" || t.t === "fn" || isOp(t, "("));
  const fromR = (x) => (deg ? (x * 180) / Math.PI : x);
  /* A computer keeps about 16 digits of a number and drops the rest, so cos(60) comes out 0.5000000000000001 and 0.1+0.2−0.3
     leaves 0.00000000000000006. sum, near1 and trig clear up those leftovers, so the answers are 0.5 and 0. */
  const tens = (x) => +x.toExponential().split("e")[1];
  /* when most of a sum cancels, keep only the digits a handheld would: down to the 15th digit of the bigger number */
  function sum(a, b) {
    const r = a + b;
    if (r === 0 || !isFinite(r)) return r;
    const lost = tens(Math.max(Math.abs(a), Math.abs(b))) - tens(r);
    return lost < 1 ? r : lost > 14 ? 0 : +r.toPrecision(15 - lost);
  }
  const near1 = (x) => (Math.abs(Math.abs(x) - 1) < 1e-14 ? Math.sign(x) : x);
  const finite = (x) => {
    if (!isFinite(x)) throw calcErr("The result is too big to show.");
    return x;
  };
  /* sin, cos and tan, with the exact answer for multiples of 15° (or π÷12): sin(30) is 0.5 and tan(π÷2) is undefined */
  const SIN = { 0: 0, 30: 0.5, 90: 1, 150: 0.5, 180: 0, 210: -0.5, 270: -1, 330: -0.5 },
    TAN = { 0: 0, 45: 1, 135: -1 };
  function trig(name, x) {
    const d = deg ? x : (x * 180) / Math.PI,
      whole = Math.round(d / 15) * 15;
    if (Math.abs(d - whole) > 4e-15 * Math.abs(d)) return Math[name](deg ? ((x % 360) * Math.PI) / 180 : x);
    const turn = name === "tan" ? 180 : 360,
      a = (((whole + (name === "cos" ? 90 : 0)) % turn) + turn) % turn;
    if (name === "tan") {
      if (a === 90) throw calcErr(deg ? `tan of ${calcFmt(x)}° is undefined.` : "tan of this angle is undefined.");
      return a in TAN ? TAN[a] : Math.tan((a * Math.PI) / 180);
    }
    return a in SIN ? SIN[a] : Math.sin((a * Math.PI) / 180);
  }
  function fn(name, x) {
    switch (name) {
      case "sin":
      case "cos":
      case "tan":
        return trig(name, x);
      case "asin":
        x = near1(x);
        if (x < -1 || x > 1) throw calcErr("sin⁻¹ needs a value from −1 to 1.");
        return fromR(Math.asin(x));
      case "acos":
        x = near1(x);
        if (x < -1 || x > 1) throw calcErr("cos⁻¹ needs a value from −1 to 1.");
        return fromR(Math.acos(x));
      case "atan":
        return fromR(Math.atan(x));
      case "ln":
        if (x <= 0) throw calcErr("ln needs a positive number.");
        return Math.log(near1(x));
      case "log":
        if (x <= 0) throw calcErr("log needs a positive number.");
        return Math.log10(near1(x));
      case "sqrt":
        if (x < 0) throw calcErr("The square root of a negative number isn't a real number.");
        return Math.sqrt(x);
    }
  }
  /* the nth root of b */
  function root(b, n) {
    if (n === 0 || (b === 0 && n < 0)) throw calcErr("Can't divide by zero.");
    if (b < 0) {
      if (n % 2 === 0) throw calcErr("An even root of a negative number isn't a real number.");
      if (Math.abs(n % 2) !== 1) throw calcErr("A negative number can't be raised to that power.");
      return -root(-b, n);
    }
    /* a computer's 1÷3 is a hair under a third, so its cube root of 125 is 4.999999999999999. One small correction makes it 5 */
    const r = Math.pow(b, 1 / n),
      back = Math.pow(r, n);
    return back > 0 && isFinite(back) ? r + (r * ((b - back) / b)) / n : r;
  }
  /* does (1÷ start at the kth piece? That's how the ʸ√x key types a root: ^(1÷3) */
  const isOneOver = (k) => isOp(T[k], "(") && T[k + 1] && T[k + 1].digits && T[k + 1].v === 1 && isOp(T[k + 2], "/");
  /* if a root comes next, go past it and say which one: 3 for ^(1÷3) */
  function whichRoot() {
    const start = i;
    if (!isOp(peek(), "^") || !isOneOver(i + 1)) return null;
    i += 4;
    if (!peek() || isOp(peek(), ")")) throw calcErr("Now type which root: 3 for a cube root.");
    const n = startsPrimary(peek()) ? primary() : null;
    if (n !== null && (!peek() || isOp(peek(), ")"))) {
      eat();
      return n;
    }
    i = start;
    return null;
  }
  function expr() {
    let v = term();
    for (;;) {
      const t = peek();
      if (isOp(t, "+")) {
        eat();
        v = finite(sum(v, term()));
      } else if (isOp(t, "-")) {
        eat();
        v = finite(sum(v, -term()));
      } else return v;
    }
  }
  function term() {
    let v = unary();
    for (;;) {
      const t = peek();
      if (isOp(t, "*")) {
        eat();
        v = finite(v * unary());
      } else if (isOp(t, "/")) {
        eat();
        const d = unary();
        if (d === 0) throw calcErr("Can't divide by zero.");
        v = finite(v / d);
      } else if (startsPrimary(t)) {
        v = finite(v * power());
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
    let b = postfix();
    /* like any function, a root is done at its ), so 8^(1÷3)² is the cube root of 8, squared */
    for (let n = whichRoot(); n !== null; n = whichRoot()) b = postfix(finite(root(b, n)));
    if (isOp(peek(), "^")) {
      eat();
      const e = unary();
      if (b === 0 && e < 0) throw calcErr("Can't divide by zero.");
      /* (−8)^(−1÷3): 1 over an odd root is fine for a negative number */
      if (b < 0 && !Number.isInteger(e) && 1 / Math.round(1 / e) === e) return finite(root(b, Math.round(1 / e)));
      const r = Math.pow(b, e);
      if (Number.isNaN(r)) throw calcErr("A negative number can't be raised to that power.");
      return finite(r);
    }
    return b;
  }
  function postfix(v = primary()) {
    for (;;) {
      const t = peek();
      if (t && t.t === "post") {
        eat();
        if (t.v < 0 && v === 0) throw calcErr("Can't divide by zero.");
        v = finite(Math.pow(v, t.v));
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
    /* the eˣ key, and 10^( typed by hand: like any function, they apply to what's in their parentheses, so e^(−1)² is (e^(−1))² */
    if (t.base && isOp(peek(), "^") && isOp(T[i + 1], "(")) {
      eat();
      return finite(Math.pow(t.v, primary()));
    }
    if (t.t === "num") return t.v;
    /* sin(30)² is (sin 30)², so parentheses end what the function applies to */
    if (t.t === "fn") return fn(t.v, isOp(peek(), "(") ? primary() : unary());
    if (isOp(t, "(")) {
      if (isOp(peek(), ")")) throw calcErr("Empty parentheses.");
      const v = expr();
      if (isOp(peek(), ")")) eat();
      else if (peek()) throw calcErr("Check the parentheses.");
      return v;
    }
    if (isOp(t, ")")) throw calcErr("There's a “)” without a matching “(”.");
    if (isOp(t, "^") && isOneOver(i))
      throw calcErr("Type the number first, then ʸ√x, then which root.");
    throw calcErr(
      `“${t.t === "post" ? calcSup(t.v) : { "*": "×", "/": "÷", "-": "−" }[t.v] || t.v}” needs a number before it.`,
    );
  }
  if (!T.length) return null;
  const v = expr();
  if (i < T.length)
    throw calcErr(isOp(T[i], ")") ? "There's a “)” without a matching “(”." : "Check the expression near the end.");
  return finite(v);
}
/* display: up to 10 significant figures, scientific notation for very big or very small numbers, or for all of them with sci */
const SUPD = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹", "-": "⁻" };
function calcSci(m, e) {
  return `${m.replace("-", "−")} × 10${String(e)
    .split("")
    .map((ch) => SUPD[ch])
    .join("")}`;
}
function calcFmt(x, p = 10, keep = false, sci = false) {
  if (x === 0) return "0";
  /* 5 rounds up. A computer's 2.675 is really 2.67499999999999982, so without this nudge 3 sig figs would be 2.67 */
  x *= 1 + 1e-15;
  const [mm, ee] = x.toExponential(p - 1).split("e"),
    e = +ee;
  const m = keep ? mm : mm.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  if (sci || e >= 10 || e < -4 || (keep && e >= p)) return calcSci(m, e);
  return (keep ? x.toPrecision(p) : String(+x.toPrecision(p))).replace("-", "−");
}
/* a constant as the book writes it, keeping its significant figures: 9.80, 1.000 × 10³ */
function calcShowTxt(t) {
  const m = t.match(/^(.*)×10\^(−?\d+)$/);
  return m ? calcSci(m[1], m[2].replace("−", "-")) : t;
}
/* what gets typed back into the expression for an old answer: 12 digits, so 1÷3 from the history times 3 is 1, and parentheses
   around a negative one, so squaring it works */
function calcInsertText(x) {
  if (x === 0) return "0";
  const [mm, ee] = Math.abs(x).toExponential(11).split("e"),
    e = +ee,
    m = mm.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  const t = e >= 10 || e < -4 ? `${m}×10^${e < 0 ? "−" + -e : e}` : String(+Math.abs(x).toPrecision(12));
  return x < 0 ? `(−${t})` : t;
}
/* what's typed or pasted from a computer, in this calculator's own symbols. A pasted 5.97 × 10²⁴ becomes 5.97×10^24 */
function calcTidy(t, pasted) {
  t = t.replace(/[*·⋅]/g, "×").replace(/\//g, "÷").replace(/[-–]/g, "−");
  if (!pasted) return t;
  const plain = (up) => [...up].map((c) => (c === "⁻" ? "−" : SUP[c])).join("");
  return t.replace(/\s*×\s*10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, up) => "×10^" + plain(up));
}
/* p2: a Physics 2 constant, listed only when Physics 2 is on */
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
    p2: true,
    k: "k",
    name: "Coulomb constant",
    val: 8.99e9,
    txt: "8.99×10^9",
    unit: "N·m²/C²",
    note: "Quick review items round this to 9 × 10⁹.",
  },
  {
    p2: true,
    k: "ε₀",
    tex: "ε<sub>0</sub>",
    name: "Permittivity of free space",
    val: 8.854e-12,
    txt: "8.854×10^−12",
    unit: "C²/N·m²",
  },
  { p2: true, k: "e", name: "Elementary charge", val: 1.602e-19, txt: "1.602×10^−19", unit: "C" },
  { p2: true, k: "m_e", tex: "m<sub>e</sub>", name: "Electron mass", val: 9.109e-31, txt: "9.109×10^−31", unit: "kg" },
  { p2: true, k: "m_p", tex: "m<sub>p</sub>", name: "Proton mass", val: 1.673e-27, txt: "1.673×10^−27", unit: "kg" },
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
/* The function keys, laid out like the iPhone's: three rows of six. sin, cos, tan and ln have their inverses right under
   them, so there's no inv key: sin⁻¹, cos⁻¹ and tan⁻¹ for finding an angle, eˣ for ln. There are no log and 10ˣ keys, because
   Physics 1 hardly uses log and ×10ⁿ covers the other; both still work when typed.
   ʸ√x goes in the iPhone's order, 8 ʸ√x 3 for the cube root of 8. SCI switches the answer to scientific notation.
   Each key is [what it types, label, name read aloud, look]. */
const KEYS_FN = [
  ["(", "(", "Open parenthesis"],
  [")", ")", "Close parenthesis"],
  ["²", "x²", "Square"],
  ["^", "xʸ", "Power"],
  ["√(", "√", "Square root"],
  ["⁻¹", "x⁻¹", "Reciprocal"],
  ["deg", "DEG", "Switch between degrees and radians"],
  ["sin(", "sin", "Sine"],
  ["cos(", "cos", "Cosine"],
  ["tan(", "tan", "Tangent"],
  ["ln(", "ln", "Natural log"],
  ["sci", "SCI", "Answer in scientific notation"],
  ["π", "π", "Pi"],
  ["sin⁻¹(", "sin⁻¹", "Inverse sine"],
  ["cos⁻¹(", "cos⁻¹", "Inverse cosine"],
  ["tan⁻¹(", "tan⁻¹", "Inverse tangent"],
  ["e^(", "eˣ", "e to the power"],
  ["^(1÷)", "ʸ√x", "Root: the number first, then this key, then which root"],
];
const BACKSPACE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M8.5 5H21v14H8.5L2.5 12zM11.5 9l5.5 6M17 9l-5.5 6"/></svg>`;
/* the number pad: five rows of four */
const KEYS_NUM = [
  ["bs", BACKSPACE, "Backspace", "gray"],
  ["ac", "AC", "Clear", "gray"],
  ["×10^", "×10ⁿ", "Times ten to the power", "gray"],
  ["÷", "÷", "Divide", "op"],
  ["7", "7"],
  ["8", "8"],
  ["9", "9"],
  ["×", "×", "Times", "op"],
  ["4", "4"],
  ["5", "5"],
  ["6", "6"],
  ["−", "−", "Minus", "op"],
  ["1", "1"],
  ["2", "2"],
  ["3", "3"],
  ["+", "+", "Plus", "op"],
  ["Ans", "Ans", "Last answer", "gray"],
  ["0", "0"],
  [".", ".", "Decimal point"],
  ["=", "=", "Equals", "op eq"],
];
/* the line above the keys: which page shows */
const CALC_PAGES = [
  ["fn", "Functions"],
  ["pre", "Prefixes"],
  ["consts", "Constants"],
  ["hist", "History"],
];
const calcSup = (n) =>
  String(n)
    .split("")
    .map((c) => SUPD[c])
    .join("");
/* Everything has to fit on one screen, so the page never scrolls: the keys' height is worked out from the space that's
   left (--k in style.css, under "calculator"), and past answers fill any extra space on tall phones. */
function renderCalc() {
  crumb.textContent = "Calculator";
  main.innerHTML = `
  <div class="calcpage">
  <section class="calcbox" id="calcbox" aria-label="Calculator">
    <div class="calcdisp">
      <div class="cpast" id="cpast" aria-hidden="true"></div>
      <input id="cx" class="cx" type="text" inputmode="none" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Expression" placeholder="0" value="${esc(CALC.expr)}">
      <div class="cres" id="cres" aria-live="polite"></div>
      <div class="cfoot"><span class="cmode" id="cmode"></span><span class="c3" id="c3"></span></div>
    </div>
    <div class="cpages" role="group" aria-label="Show">
      ${CALC_PAGES.map(([p, t]) => `<button type="button" data-panel="${p}">${t}</button>`).join("")}
    </div>
    <div class="cfn" id="cfn"></div>
    <div class="cnum" id="cnum"></div>
    <div class="clist" id="clist" hidden></div>
  </section>
  </div>`;
  const cx = document.getElementById("cx");
  CALC.pos = Math.min(CALC.pos || CALC.expr.length, CALC.expr.length);
  const keepPos = () => {
    CALC.pos = cx.selectionStart ?? cx.value.length;
  };
  ["keyup", "click", "select", "focus"].forEach((ev) => cx.addEventListener(ev, keepPos));
  cx.addEventListener("input", (e) => {
    const p = cx.selectionStart,
      pasted = /Paste|Drop/.test(e.inputType);
    let before = calcTidy(cx.value.slice(0, p), pasted),
      after = calcTidy(cx.value.slice(p), pasted);
    /* in 8^(1÷3), the ʸ√x key already typed the ), so what's typed after the 3 goes past it */
    const typed = before.slice(-1);
    if (before.length === CALC.pos + 1 && calcStepsOut(before.slice(0, -1), after, typed)) {
      before = before.slice(0, -1) + ")" + (typed === ")" && calcOpen(before.slice(0, -1) + after) < 1 ? "" : typed);
      after = after.slice(1);
    }
    /* typing after an answer works like the keys: an operator continues from the answer, anything else starts over */
    if (CALC.shown !== null && !after && before.length > CALC.expr.length && before.startsWith(CALC.expr)) {
      const next = before.slice(CALC.expr.length);
      before = (/^[×÷+−^²³!]/.test(next) ? "Ans" : "") + next;
    }
    if (before + after !== cx.value || before.length !== p) {
      cx.value = before + after;
      cx.setSelectionRange(before.length, before.length);
    }
    CALC.expr = cx.value;
    calcEdited();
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
  main.querySelectorAll("[data-panel]").forEach((b) => (b.onclick = () => calcPanel(b.dataset.panel)));
  calcPanel(CALC.panel);
  calcPreview();
}
const calcKey = ([k, l, a, look]) =>
  `<button type="button" class="key${look ? " " + look : ""}${/⁻¹$/.test(l) && l.length > 3 ? " long" : ""}" data-k="${esc(k)}" aria-label="${esc(a || l)}"${k === "sci" ? ` aria-pressed="${CALC.sci}"` : ""}>${l}</button>`;
/* Functions and Prefixes sit above the number pad. Constants and History are lists, so they cover the pad until one is tapped. */
function calcPanel(p) {
  if (!CALC_PAGES.some(([x]) => x === p)) p = "fn";
  CALC.panel = p;
  main.querySelectorAll("[data-panel]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.panel === p));
  const fn = document.getElementById("cfn"),
    num = document.getElementById("cnum"),
    list = document.getElementById("clist"),
    isList = p === "consts" || p === "hist";
  fn.hidden = num.hidden = isList;
  list.hidden = !isList;
  if (!isList) {
    calcDrawKeys();
    return;
  }
  list.className = "clist " + p;
  list.scrollTop = 0;
  if (p === "consts") {
    list.innerHTML = CONSTS.map((c, i) =>
      c.p2 && !P2ON
        ? ""
        : `<button type="button" class="crow" data-c="${i}">
      <span class="sym">${c.tex || esc(c.k)}</span><span class="cname">${esc(c.name)}${c.note ? `<span class="cnote">${esc(c.note)}</span>` : ""}</span>
      <span class="cval">${calcShowTxt(c.txt)} <span class="u">${esc(c.unit)}</span></span></button>`,
    ).join("");
    list.querySelectorAll("[data-c]").forEach(
      (b) =>
        (b.onclick = () => {
          calcInsertValue(CONSTS[+b.dataset.c].txt);
          calcPanel("fn");
        }),
    );
    return;
  }
  list.innerHTML = CALC.hist.length
    ? CALC.hist
        .map(
          (h, i) => `<button type="button" class="crow hrow" data-h="${i}">
      <span class="hx">${esc(h.x)}</span><span class="cval">${calcFmt(h.v)}</span></button>`,
        )
        .join("") + `<button type="button" class="linkbtn" id="hclear">Clear history</button>`
    : `<p class="small muted">Results you work out show up here. Tap one to use it again.</p>`;
  list.querySelectorAll("[data-h]").forEach(
    (b) =>
      (b.onclick = () => {
        calcInsertValue(calcInsertText(CALC.hist[+b.dataset.h].v));
        calcPanel("fn");
      }),
  );
  const hc = document.getElementById("hclear");
  if (hc)
    hc.onclick = () => {
      CALC.hist = [];
      saveCalc();
      calcPanel("hist");
      calcPreview();
    };
}
function calcDrawKeys() {
  const fn = document.getElementById("cfn"),
    num = document.getElementById("cnum");
  if (!fn || CALC.panel === "consts" || CALC.panel === "hist") return;
  const pre = CALC.panel === "pre";
  fn.className = "cfn" + (pre ? " prefixes" : "");
  fn.innerHTML = pre
    ? PREFIX.map(
        ([s, n, w]) =>
          `<button type="button" class="pk" data-pre="${n}" aria-label="${w}, times ten to the ${n}">${s}<small>${w} 10${calcSup(n)}</small></button>`,
      ).join("")
    : KEYS_FN.map((key) => {
        const k = key[0];
        if (k === "deg")
          return calcKey([k, CALC.deg ? "DEG" : "RAD", `Angles in ${CALC.deg ? "degrees" : "radians"}, tap to switch`]);
        return calcKey(key);
      }).join("");
  num.innerHTML = KEYS_NUM.map((key) => calcKey(key)).join("");
  main.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => calcPress(b.dataset.k)));
  fn.querySelectorAll("[data-pre]").forEach(
    (b) =>
      (b.onclick = () => {
        const n = +b.dataset.pre,
          e = n < 0 ? "−" + -n : String(n);
        /* glued to a number it reads as 4.5×10^3; with nothing before it, as 10^3 */
        calcInsertWhole(calcFresh() || calcAfterValue() ? "×10^" + e : "10^" + e);
        calcPanel("fn");
      }),
  );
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
    calcDrawKeys();
    calcPreview();
    return;
  }
  if (k === "sci") {
    CALC.sci = !CALC.sci;
    saveCalc();
    calcPreview();
    return;
  }
  if (k === "ac") {
    CALC.expr = "";
    CALC.pos = 0;
    calcEdited();
    CALC.sci = false;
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
    /* the ) of a root typed itself, so backspace steps over it to the 3 in 8^(1÷3), then takes out the whole ^(1÷) */
    if (/\^\(1÷[\d.]*\)$/.test(v.slice(0, p))) p--;
    const emptyRoot = v.slice(0, p).endsWith("^(1÷") && (p === v.length || v[p] === ")");
    const t = CALC_TOKENS.find((t) => v.slice(0, p).endsWith(t));
    const n = emptyRoot ? 4 : t ? t.length : 1;
    CALC.expr = v.slice(0, p - n) + v.slice(emptyRoot ? p + 1 : p);
    CALC.pos = p - n;
    calcEdited();
    cx.value = CALC.expr;
    cx.setSelectionRange(CALC.pos, CALC.pos);
    calcPreview();
    return;
  }
  /* after a result, an operator continues from it and a number starts over */
  if (calcFresh()) {
    if (/^[×÷+−^²⁻]/.test(k)) {
      CALC.expr = "Ans";
      CALC.pos = 3;
    } else {
      CALC.expr = "";
      CALC.pos = 0;
    }
    calcEdited();
    cx.value = CALC.expr;
  }
  if (calcStepOut(k) && k === ")" && calcOpen(CALC.expr) < 1) {
    cx.setSelectionRange(CALC.pos, CALC.pos);
    return;
  }
  const before = CALC.expr.slice(0, CALC.pos);
  /* the root of a power is the root of all of it: 5^3 then ʸ√x is (5^3)^(1÷, because 5^3^(1÷3) would be 5 to the ∛3 */
  if (k === "^(1÷)") {
    const start = calcPowerStart(before);
    if (start >= 0) {
      CALC.expr = before.slice(0, start) + "(" + before.slice(start) + ")" + CALC.expr.slice(CALC.pos);
      CALC.pos += 2;
    }
    calcInsert(k, 1);
    return;
  }
  /* a digit after a tapped constant or old answer is 9.80×2, not 9.802 */
  if (/^[\d.]/.test(k) && CALC.valueEnd === CALC.pos) k = "×" + k;
  /* squaring twice is 3²^2, because 3²² would be 3 to the 22nd */
  if ((k === "²" || k === "⁻¹") && (before.slice(-1) in SUP || CALC.expr[CALC.pos] in SUP)) k = k === "²" ? "^2" : "^−1";
  calcInsert(k);
}
/* ʸ√x types ^(1÷) with the cursor before the ). On the iPhone you type 8 ʸ√x 3 and go on, so here anything but another digit
   goes after the ) by itself. A ) typed where its match is already there just steps over it. */
const calcOpen = (s) => s.split("(").length - s.split(")").length;
function calcStepsOut(before, after, typed) {
  if (after[0] !== ")") return false;
  if (typed === ")" && calcOpen(before + after) < 1) return true;
  const root = before.lastIndexOf("^(1÷", calcValueStart(before) - 1);
  return !/^[\d.]/.test(typed) && root >= 0 && calcIsValue(before.slice(root + 4));
}
function calcStepOut(typed) {
  const out = calcStepsOut(CALC.expr.slice(0, CALC.pos), CALC.expr.slice(CALC.pos), typed);
  if (out) CALC.pos++;
  return out;
}
/* is all of s one value, like the 3 in 8^(1÷3)? */
const calcIsValue = (s) => s !== "" && calcValueStart(s) === 0 && !(s.slice(-1) in SUP) && !s.endsWith("!");
/* where the value that ends s starts: a number (4×10^2 is one), parentheses with their function, like sin(30) or e^(2),
   or a root, like 8^(1÷3). -1 if s doesn't end in one */
function calcValueStart(s) {
  let end = s.length;
  while (end && (s[end - 1] in SUP || s[end - 1] === "!")) end--;
  s = s.slice(0, end);
  if (!s.endsWith(")")) return s.search(/((\d+\.?\d*|\.\d+)×10\^−?\d+\.?\d*|\d+\.?\d*|\.\d+|π|e|Ans)$/);
  let i = end,
    open = 0;
  do open += { ")": 1, "(": -1 }[s[--i]] || 0;
  while (open && i > 0);
  const before = s.slice(0, i);
  if (/\^$/.test(before) && s.startsWith("(1÷", i) && calcIsValue(s.slice(i + 3, -1))) return calcValueStart(before.slice(0, -1));
  const name = before.match(/((sin|cos|tan)(⁻¹)?|ln|log|√|e\^)$/) || before.match(/(?:^|[^\d.])(10\^)$/);
  return i - (name ? name[1].length : 0);
}
/* if s ends in a power, like 5^3 or sin(30)^2, where that power starts; -1 if not */
function calcPowerStart(s) {
  const e = calcValueStart(s),
    up = e > 0 && s.slice(0, e).match(/\^−?$/);
  if (!up) return -1;
  /* right after a ^, 4×10^3 isn't one number: 2^4×10^3 ends in the power 10^3 */
  if (/^[\d.]+×10\^/.test(s.slice(e))) return s.lastIndexOf("10^");
  const base = s.slice(0, up.index),
    more = calcPowerStart(base); /* 2^3^2 starts at the 2 */
  return more >= 0 ? more : calcValueStart(base);
}
/* an answer is on screen with the cursor after it, so the next key starts something new or continues from Ans */
const calcFresh = () => CALC.shown !== null && CALC.pos === CALC.expr.length;
/* is there a number (or a closing parenthesis, π, ...) right before the cursor? */
const calcAfterValue = () => /[0-9.)πe²³¹s!]$/.test(CALC.expr.slice(0, Math.min(CALC.pos, CALC.expr.length)));
/* a constant or an old answer: right after a number it multiplies, so 5 then g is 5×9.80 */
function calcInsertValue(t) {
  if (!calcFresh()) calcStepOut("×");
  /* an exponent has to stay in one piece: 2^(1.5×10^3) */
  if (!calcFresh() && /\^−?$/.test(CALC.expr.slice(0, CALC.pos)) && t.includes("^") && t[0] !== "(") t = `(${t})`;
  calcInsertWhole((!calcFresh() && calcAfterValue() ? "×" : "") + t);
}
/* types in a constant, an old answer or a prefix in one go, and keeps the digits around it from running into it */
function calcInsertWhole(t) {
  if (!calcFresh()) calcStepOut(t);
  const digitNext = !calcFresh() && /[\d.]/.test(CALC.expr[CALC.pos] || "");
  calcInsert(t + (digitNext ? "×" : ""));
  CALC.valueEnd = digitNext ? -1 : CALC.pos;
}
/* back: how far before the end of t the cursor goes */
function calcInsert(t, back = 0) {
  const cx = document.getElementById("cx");
  if (!cx) return;
  if (calcFresh()) {
    CALC.expr = /^×10\^/.test(t) ? "Ans" : "";
    CALC.pos = CALC.expr.length;
  }
  calcEdited();
  const p = Math.min(CALC.pos, CALC.expr.length);
  CALC.expr = CALC.expr.slice(0, p) + t + CALC.expr.slice(p);
  CALC.pos = p + t.length - back;
  cx.value = CALC.expr;
  /* keep the phone keyboard closed while still showing the cursor spot */
  try {
    cx.setSelectionRange(CALC.pos, CALC.pos);
  } catch (e) {}
  if (document.activeElement !== cx) cx.scrollLeft = cx.scrollWidth;
  calcPreview();
}
/* fail: what went wrong when = was pressed, if anything */
function calcPreview(fail) {
  const out = document.getElementById("cres");
  if (!out) return;
  const why = (e) => (e.calc ? e.message : "Check the expression.");
  const done = CALC.shown !== null && !fail;
  let v = done ? CALC.shown : null,
    err = fail ? why(fail) : "",
    old = false;
  if (!done && !fail)
    try {
      v = calcEval(CALC.expr, CALC.deg);
    } catch (e) {
      err = why(e);
    }
  /* DEG or RAD was tapped after the answer: if that changes the answer, say so instead of putting the new label on the old number */
  if (done && CALC.was.deg !== CALC.deg)
    try {
      old = calcEval(CALC.expr, CALC.deg, CALC.was.ans) !== v;
    } catch (e) {
      old = true;
    }
  const full = v == null ? "" : calcFmt(v, 10, false, CALC.sci),
    three = v == null ? "" : calcFmt(v, 3, true, CALC.sci);
  const sci = main.querySelector('[data-k="sci"]');
  if (sci) sci.setAttribute("aria-pressed", CALC.sci);
  out.className = "cres" + (err ? " cerr" : done ? " big" : "") + (full.length > 17 ? " long" : full.length > 14 ? " mid" : "");
  out.textContent = err || (full && !done ? "= " + full : full);
  document.getElementById("c3").textContent = v && !old && three !== full ? "3 sig figs: " + three : "";
  document.getElementById("cmode").textContent = (CALC.deg ? "DEG" : "RAD") + (old ? " · press = to redo" : "");
  /* earlier results, newest at the bottom; the one on show isn't repeated */
  document.getElementById("cpast").innerHTML = CALC.hist
    .slice(done && CALC.hist[0] && CALC.hist[0].x === CALC.expr ? 1 : 0)
    .map((h) => `<div>${esc(h.x)} = ${calcFmt(h.v)}</div>`)
    .join("");
}
function calcEquals() {
  /* after tapping DEG or RAD, = redoes the calculation on screen, with the Ans it had then */
  const ans = CALC.shown !== null && CALC.was.deg !== CALC.deg ? CALC.was.ans : CALC.ans;
  let v;
  try {
    v = calcEval(CALC.expr, CALC.deg, ans);
  } catch (e) {
    calcPreview(e);
    return;
  }
  if (v == null) return;
  /* close any parentheses left open so the history reads cleanly */
  const opens = calcOpen(CALC.expr);
  const x = CALC.expr + (opens > 0 ? ")".repeat(opens) : "");
  CALC.ans = v;
  if (!(CALC.hist[0] && CALC.hist[0].x === x && CALC.hist[0].v === v)) CALC.hist.unshift({ x, v });
  CALC.hist = CALC.hist.slice(0, 20);
  CALC.expr = x;
  CALC.pos = x.length;
  CALC.shown = v;
  CALC.was = { deg: CALC.deg, ans };
  saveCalc();
  const cx = document.getElementById("cx");
  cx.value = x;
  try {
    cx.setSelectionRange(x.length, x.length);
  } catch (e) {}
  calcPreview();
}
