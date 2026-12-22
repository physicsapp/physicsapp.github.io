/* Chapter 3: Rocket
   What you see, and where it is in this file:
   TOYS.rocket: its name, the names of its parts, and its messages
   rocketToy: the toy itself, drawn part by part as plants bloom
   rocketQuestions: the minigame's questions and answers
   rocketAnimation: the minigame's animation
   TOYS.rocket.game: the minigame's title and button words */
"use strict";

const ROCKET_PARTS = ["launch pad", "body", "fins", "engine", "window", "nose cone"];
/* ---------- name, parts and messages ---------- */
TOYS.rocket = {
  eyebrow: "Launch pad",
  thing: "rocket",
  parts: ROCKET_PARTS,
  svg: rocketToy,
  route: "launch",
  ready: "Your rocket is ready",
  readyText: "Predict how high it will fly, then launch it.",
  go: "Go to the launch pad",
  count: (n, t) => `${n} of ${t} rocket parts`,
  wait: "Each plant that blooms adds a part. When all six bloom, you can fly it.",
};

/* ---------- the toy ---------- */
function rocketToy(have, label) {
  const on = (k) => have[k],
    off = 'fill="none" stroke="var(--rule)" stroke-width="1.5" stroke-dasharray="3 3"';
  const P = (k, d, fill) =>
    `<path d="${d}" ${on(k) ? `fill="${fill}" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round"` : off}/>`;
  return `<svg viewBox="0 0 120 176" role="img" aria-label="${esc(label)}">
    ${P(0, "M18 160 h84 v7 h-84 Z M30 167 l-6 8 M90 167 l6 8", "var(--muted)")}
    ${P(2, "M46 118 L30 150 L46 146 Z M74 118 L90 150 L74 146 Z", "var(--accent)")}
    ${P(1, "M46 62 h28 v88 h-28 Z", "var(--card)")}
    ${P(3, "M50 150 h20 l5 10 h-30 Z", "var(--muted)")}
    ${P(5, "M46 62 Q60 18 74 62 Z", "var(--petal-1)")}
    ${on(4) ? `<circle cx="60" cy="88" r="7" fill="var(--accent-soft)" stroke="var(--ink)" stroke-width="1.2"/>` : `<circle cx="60" cy="88" r="7" ${off}/>`}
  </svg>`;
}
const ROCKET_MISSIONS = ["Straight up", "Engine burn", "Round trip"];
function rocketQuestions(k) {
  if (k === 0) {
    const v0 = pickOne([20, 30, 40, 50]),
      h = (v0 * v0) / 20;
    return {
      kind: "height",
      value: h,
      sim: { v0, a: 0, tb: 0 },
      q: `The engine fires in one quick kick, so the rocket leaves the pad at \\(${v0}\\ \\text{m/s}\\) straight up. How high will it go? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      choices: dedupe([
        { t: fmtNum(h) + " m", ok: true },
        { t: fmtNum((v0 * v0) / 10) + " m", fb: "The 2 in \\(v_0^2 = 2g\\,y_{max}\\) is missing." },
        { t: fmtNum(v0 / 10) + " m", fb: "\\(v_0/g\\) is the time to reach the top, in seconds, not a height." },
        { t: fmtNum((v0 * v0) / 40) + " m", fb: "Divide \\(v_0^2\\) by \\(2g = 20\\), not by 40." },
      ]),
      work: `y_{max} = \\frac{v_0^2}{2g} = \\frac{(${v0})^2}{2(10)} = ${fmtNum(h, true)}\\ \\text{m}`,
    };
  }
  if (k === 1) {
    const a = pickOne([10, 20]),
      tb = pickOne([1, 2, 3]),
      hb = 0.5 * a * tb * tb,
      vb = a * tb,
      hc = (vb * vb) / 20,
      H = hb + hc;
    return {
      kind: "height",
      value: H,
      sim: { v0: 0, a, tb },
      q: `The engine burns for \\(${tb}\\ \\text{s}\\), giving the rocket a net upward acceleration of \\(${a}\\ \\text{m/s}^2\\). Then it shuts off and the rocket coasts. How high will it go? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      choices: dedupe([
        { t: fmtNum(H) + " m", ok: true },
        {
          t: fmtNum(hb) + " m",
          fb: "That's only the height when the engine shuts off. The rocket is still moving up, so it keeps coasting higher.",
        },
        { t: fmtNum(hc) + " m", fb: "That's only the coasting part. Add the height gained during the burn." },
        {
          t: fmtNum(a * tb * tb + hc) + " m",
          fb: "The burn height is \\(\\tfrac12at^2\\). The \\(\\tfrac12\\) is missing.",
        },
      ]),
      work: `\\begin{aligned}y_{burn}&=\\tfrac12at^2=\\tfrac12(${a})(${tb})^2=${fmtNum(hb, true)}\\ \\text{m},\\quad v=at=${vb}\\ \\text{m/s}\\\\ y_{coast}&=\\frac{v^2}{2g}=\\frac{(${vb})^2}{20}=${fmtNum(hc, true)}\\ \\text{m}\\\\ y_{max}&=${fmtNum(hb, true)}+${fmtNum(hc, true)}=${fmtNum(H, true)}\\ \\text{m}\\end{aligned}`,
    };
  }
  const v0 = pickOne([20, 30, 40, 50]),
    Tt = v0 / 5;
  return {
    kind: "time",
    value: Tt,
    sim: { v0, a: 0, tb: 0 },
    q: `The rocket leaves the pad at \\(${v0}\\ \\text{m/s}\\) straight up and falls back onto the pad. How long is it in the air? Use \\(g = 10\\ \\text{m/s}^2\\).`,
    choices: dedupe([
      { t: fmtNum(Tt) + " s", ok: true },
      { t: fmtNum(v0 / 10) + " s", fb: "That's only the trip up. Coming back down takes just as long." },
      {
        t: fmtNum(2 * Tt) + " s",
        fb: "That's twice too long. The time up is \\(v_0/g\\), and the whole flight is twice that.",
      },
      { t: fmtNum((v0 * v0) / 20) + " s", fb: "\\(v_0^2/2g\\) is the maximum height in meters, not a time." },
    ]),
    work: `t_{up}=\\frac{v_0}{g}=\\frac{${v0}}{10}=${fmtNum(v0 / 10, true)}\\ \\text{s},\\qquad t_{total}=2t_{up}=${fmtNum(Tt, true)}\\ \\text{s}`,
  };
}
function rocketPhysics(sim) {
  const yb = 0.5 * sim.a * sim.tb * sim.tb,
    vb = sim.tb > 0 ? sim.a * sim.tb : sim.v0;
  const tApex = sim.tb + vb / 10,
    apex = yb + (vb * vb) / 20,
    tLand = sim.tb + (vb + Math.sqrt(vb * vb + 20 * yb)) / 10;
  const at = (t) => {
    if (t < sim.tb) return { y: 0.5 * sim.a * t * t, v: sim.a * t, burn: true };
    const u = Math.min(t, tLand) - sim.tb;
    return { y: Math.max(0, yb + vb * u - 5 * u * u), v: vb - 10 * u, burn: t < sim.tb + 0.15 && sim.tb === 0 };
  };
  return { at, tApex, apex, tLand };
}
function rocketAnimation(t, F, m) {
  const canvas = startCanvas();
  if (!canvas) return;
  const { ctx, W, H, col } = canvas;
  const guess = m.kind === "height" && GAME.pick != null ? parseFloat(m.choices[GAME.pick].t.replace("−", "-")) : 0;
  const top = 50,
    bot = H - 26;
  let maxY = Math.max(F.apex, guess || 0) * 1.12;
  const steps = [5, 10, 20, 25, 50, 100, 200];
  let st = steps.find((s) => maxY / s <= 6) || 200;
  maxY = Math.ceil(maxY / st) * st;
  const Y = (y) => bot - (y / maxY) * (bot - top);
  ctx.font = "11px 'IBM Plex Mono', monospace";
  ctx.textBaseline = "middle";
  for (let y = 0; y <= maxY + 1e-9; y += st) {
    ctx.strokeStyle = col("--grid-line");
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(44, Y(y));
    ctx.lineTo(W - 10, Y(y));
    ctx.stroke();
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText(`${y} m`, 40, Y(y));
  }
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(44, bot);
  ctx.lineTo(W - 10, bot);
  ctx.stroke();
  const rx = W * 0.42,
    sx = W * 0.78;
  if (guess && GAME.state !== "pick") {
    ctx.setLineDash([6, 5]);
    ctx.strokeStyle = col("--accent");
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(44, Y(guess));
    ctx.lineTo(W - 10, Y(guess));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "left";
    ctx.fillText(`your guess ${fmtNum(guess)} m`, 50, Y(guess) + 11);
  }
  if (t >= F.tApex && GAME.state !== "pick") {
    ctx.strokeStyle = col("--good");
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(44, Y(F.apex));
    ctx.lineTo(W - 10, Y(F.apex));
    ctx.stroke();
    ctx.fillStyle = col("--good");
    ctx.textAlign = "left";
    ctx.fillText(`peak ${fmtNum(F.apex)} m`, 50, Y(F.apex) - 9);
  }
  ctx.fillStyle = col("--muted");
  for (let s = 0; s <= t + 1e-9; s += 0.5) {
    const p = F.at(s);
    ctx.beginPath();
    ctx.arc(sx + (s > F.tApex ? 10 : 0), Y(p.y), 3, 0, 7);
    ctx.fill();
  }
  ctx.textAlign = "right";
  ctx.fillText("dots: every 0.5 s", W - 12, top - 30);
  const p = F.at(t),
    ry = Y(p.y);
  if (p.burn && GAME.state === "flying") {
    ctx.fillStyle = col("--petal-6");
    ctx.beginPath();
    ctx.moveTo(rx - 5, ry + 4);
    ctx.lineTo(rx, ry + 20 + Math.random() * 6);
    ctx.lineTo(rx + 5, ry + 4);
    ctx.fill();
  }
  ctx.fillStyle = col("--card");
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.rect(rx - 6, ry - 24, 12, 26);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = col("--petal-1");
  ctx.beginPath();
  ctx.moveTo(rx - 6, ry - 24);
  ctx.quadraticCurveTo(rx, ry - 40, rx + 6, ry - 24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = col("--accent");
  ctx.beginPath();
  ctx.moveTo(rx - 6, ry - 6);
  ctx.lineTo(rx - 12, ry + 3);
  ctx.lineTo(rx - 6, ry + 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(rx + 6, ry - 6);
  ctx.lineTo(rx + 12, ry + 3);
  ctx.lineTo(rx + 6, ry + 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "left";
  ctx.fillText(`t = ${t.toFixed(1)} s`, 12, top - 36);
  ctx.fillText(`y = ${p.y.toFixed(0)} m   v = ${(Math.abs(p.v) < 0.05 ? 0 : p.v).toFixed(0)} m/s`, 12, top - 20);
  if (m.kind === "time" && GAME.pick != null && GAME.state !== "pick") {
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "right";
    ctx.fillText(`your guess: ${m.choices[GAME.pick].t}`, W - 12, top - 14);
  }
}
TOYS.rocket.game = {
  title: "Predict, then launch",
  names: ROCKET_MISSIONS,
  make: rocketQuestions,
  sim: (m) => {
    const F = rocketPhysics(m.sim);
    F.tEnd = F.tLand;
    return F;
  },
  draw: rocketAnimation,
  outcome: (F, m) =>
    m.kind === "height" ? `It peaked at ${fmtNum(F.apex)} m.` : `It landed after ${fmtNum(F.tLand)} s.`,
  right: "Right on.",
  go: "Launch",
  pickFirst: "Pick a prediction to launch",
  again: "Fly again with new numbers",
  cvLabel: "Rocket flight",
  notReadyTitle: "Not ready to fly yet",
  notReady: "Each plant in your garden that blooms adds a part to the rocket. Bloom all six to launch.",
};
