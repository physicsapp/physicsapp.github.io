/* Small tools used everywhere: math typesetting (MathJax), rounding, saving to the phone. */
"use strict";

/* Book diagrams are drawn up to 1.5 times their own size, so small ones are easy to read but not blurry. A diagram that would get
   taller than 600 px is enlarged less, or not at all. Photos keep their own size, and nothing is wider than the page (style.css). */
function sizeDiagram(img, w = img.naturalWidth, h = img.naturalHeight) {
  if (!w || !h || !img.closest("figure") || img.closest(".photo")) return;
  img.style.width = Math.round(w * Math.min(1.5, Math.max(1, 600 / h))) + "px";
}
const PIC_SIZE = {}; /* every picture shown since the app was opened: its address and its own width and height */
document.addEventListener(
  "load",
  (e) => {
    const p = e.target;
    if (!(p instanceof HTMLImageElement)) return;
    PIC_SIZE[p.src] = [p.naturalWidth, p.naturalHeight];
    sizeDiagram(p);
  },
  true,
);
/* A page that was open before keeps room for its pictures while they load, so the text under them doesn't jump. */
function holdPictures() {
  main.querySelectorAll("figure img").forEach((p) => {
    const z = PIC_SIZE[p.src];
    if (!z || !z[0] || p.naturalWidth) return;
    p.width = z[0];
    p.height = z[1];
    sizeDiagram(p, z[0], z[1]);
  });
}

/* While MathJax is still on its way (a first visit on a slow connection), each equation is a soft gray box instead of its
   raw code. Once MathJax is in, freeMath puts the page back exactly as it was, and the equations are drawn. */
const TEX = /(\\\([^]*?\\\)|\\\[[^]*?\\\])/;
function holdMath(el) {
  const texts = [],
    walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const t = walk.currentNode;
    if (TEX.test(t.data) && !t.parentElement.closest(".eqwait,svg")) texts.push(t);
  }
  for (const t of texts)
    t.replaceWith(
      ...t.data.split(TEX).map((part, i) => {
        if (i % 2 === 0) return part;
        const box = document.createElement("span"),
          size = part.slice(2, -2).replace(/\\[a-z]+/gi, "x").replace(/[\\{}^_&\s]/g, "").length;
        box.className = part[1] === "[" ? "eqwait big" : "eqwait";
        box.style.width = Math.max(1, Math.min(18, size * 0.55)) + "em";
        box.setAttribute("aria-label", "equation, still loading");
        box.setAttribute("role", "img");
        box.textContent = part;
        return box;
      }),
    );
}
function freeMath(el) {
  el.querySelectorAll(".eqwait").forEach((box) => {
    const p = box.parentNode;
    box.replaceWith(box.textContent);
    p.normalize();
  });
}
/* does something once the page now being drawn is on screen, so it can't hold the page up */
function afterPaint(fn) {
  let done = false;
  const go = () => {
    if (!done) fn();
    done = true;
  };
  requestAnimationFrame(() => setTimeout(go));
  setTimeout(go, 1000); /* a page in the background isn't drawn at all */
}
/* returns a promise that is done once the math is drawn. Once MathJax has loaded, that is before the page is shown. */
function typeset(el) {
  const go = () => {
    try {
      window.MathJax.typesetClear && window.MathJax.typesetClear([el]);
      return window.MathJax.typesetPromise([el])
        .then(() => fitMath(el))
        .catch(() => {});
    } catch (e) {}
  };
  if (window.MathJax && window.MathJax.startup && window.MathJax.startup.promise) {
    return window.MathJax.startup.promise.then(go);
  }
  if (!TEX.test(el.textContent)) return Promise.resolve(); /* no equations, so no need for MathJax yet */
  holdMath(el);
  return CODE.math.then(() => {
    freeMath(el);
    return typeset(el);
  });
}
/* A drill's Work line is one equation. If it's wider than the screen once typeset, fitMath swaps in
   this stacked version: one "=" per line, lines lined up on the left, a new line at \Rightarrow and after ",\quad" or ",\ ". */
function stackTex(t, first) {
  const rows = [];
  let row = "",
    eq = false,
    d = 0;
  const end = () => {
    rows.push(row.replace(/^(\\ |\s)+|(\\ |\s)+$/g, ""));
    row = "";
    eq = false;
  };
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (c === "\\" && d === 0 && t.startsWith("\\Rightarrow", i)) {
      if (row.trim()) end();
      row = "\\Rightarrow";
      i += 10;
      continue;
    }
    if (c === "," && d === 0 && t.startsWith(",\\quad", i)) {
      row += ",";
      end();
      i += 5;
      continue;
    }
    if (c === "," && d === 0 && t.startsWith(",\\ ", i)) {
      row += ",";
      end();
      i += 2;
      continue;
    }
    if (c === "\\") {
      row += c + (t[i + 1] || "");
      i++;
      continue;
    }
    if (c === "{") d++;
    else if (c === "}") d--;
    if (c === "=" && d === 0) {
      if (eq || first) {
        end();
        row = "\\quad= ";
        eq = true;
      } else {
        row += "=";
        eq = true;
      }
      continue;
    }
    row += c;
  }
  if (row.trim()) end();
  if (rows.filter(Boolean).length < 2 && !first) return stackTex(t, true);
  return (
    "\\begin{aligned}" +
    rows
      .filter(Boolean)
      .map((r) => "&" + r)
      .join(" \\\\ ") +
    "\\end{aligned}"
  );
}
function fitMath(el) {
  if (el.querySelectorAll)
    el.querySelectorAll(".eqbox[data-stack]").forEach((b) => {
      const m = b.querySelector("mjx-container");
      const tex = b.dataset.stack;
      b.removeAttribute("data-stack");
      if (m && m.scrollWidth > m.clientWidth + 1) {
        b.innerHTML = "\\[" + tex + "\\]";
        typeset(b);
      }
    });
  el.querySelectorAll("mjx-container:not([display])").forEach((m) => {
    const box = m.parentElement && m.parentElement.closest(".rich,p,li,.card,.inshort,.fb,.opt,.ans,section");
    if (!box) return;
    const w = box.getBoundingClientRect().width;
    if (m.getBoundingClientRect().width > w - 4) m.classList.add("wide");
  });
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
function store(k, v) {
  try {
    if (v === undefined) return JSON.parse(localStorage.getItem("fb:" + k));
    localStorage.setItem("fb:" + k, JSON.stringify(v));
  } catch (e) {
    return null;
  }
}
/* number formatting: 3 significant figures, like the book */
function sig(x) {
  if (!isFinite(x)) return "?";
  if (x === 0) return "0";
  const a = Math.abs(x);
  if (a >= 1e5 || a < 1e-3) {
    const [m, e] = x.toExponential(2).split("e");
    return m + "\\times10^{" + parseInt(e, 10) + "}";
  }
  if (a >= 1000) return String(Math.round(Number(x.toPrecision(3))));
  return x.toPrecision(3);
}
const sigText = (x) => sig(x).replace("\\times10^{", "×10^").replace("}", "");
const P = (x) => "(" + sig(x) + ")";
const r = (lo, hi, st) =>
  Math.round((lo + Math.floor(Math.random() * (Math.round((hi - lo) / st) + 1)) * st) * 1000) / 1000;
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
