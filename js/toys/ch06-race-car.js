/* Chapter 6: Race car
   What you see, and where it is in this file:
   TOYS.race: its name, the names of its parts, and its messages
   raceToy: the toy itself, drawn part by part as plants bloom
   raceQuestions: the minigame's questions and answers
   raceAnimation: the minigame's animation
   TOYS.race.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.race = {
  eyebrow: "The race track",
  thing: "race car",
  parts: ["body", "tires", "steering and driver", "rear wing"],
  svg: raceToy,
  route: "race",
  ready: "Your race car is ready",
  readyText: "Find the fastest safe speed, then race.",
  go: "Go to the track",
  count: (n, t) => `${n} of ${t} race car parts`,
  wait: "Each plant that blooms adds a part. When all four bloom, you can race it.",
};

/* ---------- the toy ---------- */
function raceToy(have, label) {
  const on = (k) => have[k],
    off = 'fill="none" stroke="var(--rule)" stroke-width="1.5" stroke-dasharray="3 3"';
  const P = (k, d, fill) =>
    `<path d="${d}" ${on(k) ? `fill="${fill}" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round"` : off}/>`;
  return `<svg viewBox="0 0 120 176" role="img" aria-label="${esc(label)}"><g transform="translate(0 -26)">
    ${P(3, "M4 92 h26 v7 h-26 Z M15 99 h4 v18 h-4 Z", "var(--muted)")}
    ${P(2, "M65 95 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 Z M81 104 l7 -7 l2 2 l-7 7 Z", "var(--petal-2)")}
    ${P(0, "M8 134 L14 118 L50 112 L62 102 L86 102 L94 114 L114 122 L114 134 Z", "var(--petal-1)")}
    ${P(1, "M19 136 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 Z M83 136 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 Z", "var(--ink)")}
    ${on(1) ? `<circle cx="30" cy="136" r="4" fill="var(--muted)"/><circle cx="94" cy="136" r="4" fill="var(--muted)"/>` : ""}
    <path d="M4 147 h112" stroke="var(--rule)" stroke-width="1.5"/>
  </g></svg>`;
}
/* ---------- Chapter 6: race car ----------
   g = 10 m/s² as in the Ch 6 notes. Top view in meters, same scale both ways. The track: a straight going up (x = r),
   a half circle of radius r around the origin, and a straight coming back down (x = −r).
   On a curve the car can turn with at most a_max sideways: μs·g on a flat curve, exactly g·tanθ on an icy banked one.
   It follows a circle of radius v²/a_max (never tighter than the track on a flat curve, where friction can be smaller),
   so too fast drifts outward and, on the icy bank, too slow drifts inward. Leaving the track edge ends the run.
   Mission 0: fastest speed on a flat curve (a rival car drives the right speed). Mission 1: the speed for an icy banked curve.
   Mission 2: top speed on the straight, where the engine's push balances drag: v = √(2F/(CρA)).
   raceNewMission redraws until every wrong choice misses by at least 2.5 times the tolerance (2.5% of the right speed). */
const RACE_MISSIONS = ["Flat curve", "Banked turn", "Top speed"],
  RACE_G = 10,
  RACE_RHO = 1.2;
const raceTolerance = (m) => 0.025 * m.vok;
function raceQuestions(k) {
  if (k === 0) {
    const r = pickOne([40, 50, 60, 80, 100]),
      [mus, muk] = pickOne([
        [0.9, 0.7],
        [0.8, 0.6],
        [0.7, 0.5],
        [0.6, 0.4],
      ]);
    const vok = Math.sqrt(mus * r * RACE_G);
    const ch = [
      { v: vok, ok: true },
      {
        v: Math.sqrt(muk * r * RACE_G),
        fb: "Tires that roll without slipping grip with static friction, so use \\(\\mu_s\\), not \\(\\mu_k\\). That speed was safe but slow, and the rival passed you.",
      },
      {
        v: Math.sqrt(r * RACE_G),
        fb: "The most friction can give is \\(\\mu_sN\\), not \\(N\\). Without \\(\\mu_s\\) the speed is too high and the car slides off.",
      },
      {
        v: Math.sqrt((mus * RACE_G) / r),
        fb: "From \\(\\mu_sg = v^2/r\\), multiply both sides by \\(r\\): \\(v^2 = \\mu_srg\\).",
      },
    ];
    ch.forEach((c) => {
      c.t = `${fmtNum(c.v)} m/s`;
    });
    return {
      kind: 0,
      r,
      mus,
      muk,
      vok,
      amax: mus * RACE_G,
      choices: dedupe(ch),
      q: `A race car takes a flat curve of radius \\(${r}\\ \\text{m}\\). Between its tires and the track \\(\\mu_s = ${mus}\\) and \\(\\mu_k = ${muk}\\). What is the fastest speed it can take the curve without sliding? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}\\mu_smg&=\\tfrac{mv^2}{r}\\\\v&=\\sqrt{\\mu_srg}\\\\&=\\sqrt{${mus}(${r})(10)}\\\\&=${fmtNum(vok, true)}\\ \\text{m/s}\\end{aligned}`,
      after: `The mass cancels, so a heavy car and a light car have the same top speed on this curve.`,
    };
  }
  if (k === 1) {
    const r = pickOne([50, 80, 100, 120, 150]),
      th = pickOne([30, 35, 40]),
      tn = +Math.tan((th * Math.PI) / 180).toFixed(3);
    const vok = Math.sqrt(r * RACE_G * tn);
    const ch = [
      { v: vok, ok: true },
      {
        v: Math.sqrt(r * RACE_G),
        fb: "Only the sideways part of the normal force, \\(N\\sin\\theta\\), turns the car. Dividing it by the vertical part, \\(N\\cos\\theta = mg\\), brings in \\(\\tan\\theta\\).",
      },
      {
        v: Math.sqrt((r * RACE_G) / tn),
        fb: "Dividing \\(N\\sin\\theta = mv^2/r\\) by \\(N\\cos\\theta = mg\\) gives \\(\\tan\\theta = v^2/(rg)\\), so \\(\\tan\\theta\\) multiplies \\(rg\\).",
      },
      {
        v: Math.sqrt(r * RACE_G * Math.sin((th * Math.PI) / 180)),
        fb: "On a bank the normal force is not \\(mg\\). Its vertical part balances gravity, \\(N\\cos\\theta = mg\\), and that turns \\(\\sin\\theta\\) into \\(\\tan\\theta\\).",
      },
    ];
    ch.forEach((c) => {
      c.t = `${fmtNum(c.v)} m/s`;
    });
    return {
      kind: 1,
      r,
      th,
      tn,
      vok,
      amax: RACE_G * tn,
      choices: dedupe(ch),
      q: `A curve of radius \\(${r}\\ \\text{m}\\) is banked at \\(${th}^\\circ\\ (\\tan ${th}^\\circ = ${tn})\\). The track is icy, so there is no friction. At what speed can a car take the curve without sliding up or down the bank? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}N\\cos\\theta&=mg\\\\N\\sin\\theta&=\\tfrac{mv^2}{r}\\\\\\tan\\theta&=\\tfrac{v^2}{rg}\\\\v&=\\sqrt{rg\\tan\\theta}\\\\&=\\sqrt{${r}(10)(${tn})}\\\\&=${fmtNum(vok, true)}\\ \\text{m/s}\\end{aligned}`,
      after: `Faster than that the car slides up the bank, slower and it slides down. Real tracks have friction, which allows a range of speeds around this one.`,
    };
  }
  const F = pickOne([3000, 4000, 5000, 6000]),
    C = pickOne([0.3, 0.35, 0.4]),
    A = pickOne([1.8, 2, 2.2]),
    mass = pickOne([700, 750, 800]);
  const vok = Math.sqrt((2 * F) / (C * RACE_RHO * A));
  const ch = [
    { v: vok, ok: true },
    {
      v: Math.sqrt(F / (C * RACE_RHO * A)),
      fb: "Drag is \\(\\tfrac12C\\rho Av^2\\). Solving for \\(v\\) puts a 2 on top: \\(v = \\sqrt{2F/(C\\rho A)}\\).",
    },
    {
      v: Math.sqrt((2 * F) / (RACE_RHO * A)),
      fb: "The drag coefficient \\(C\\) belongs in the drag force. Leaving it out makes the drag look smaller, so the top speed comes out too high.",
    },
    {
      v: Math.sqrt((2 * F) / (C * A)),
      fb: "Drag depends on the density of the air, \\(\\rho\\). Without it the units don't even come out as a speed.",
    },
  ];
  ch.forEach((c) => {
    c.t = `${fmtNum(c.v)} m/s`;
  });
  return {
    kind: 2,
    F,
    C,
    A,
    mass,
    vok,
    choices: dedupe(ch),
    q: `On the long straight, the engine of a \\(${mass}\\ \\text{kg}\\) race car pushes it forward with \\(${F}\\ \\text{N}\\). Air drag is \\(\\tfrac12C\\rho Av^2\\) with \\(C = ${C}\\), \\(A = ${A}\\ \\text{m}^2\\), and \\(\\rho = 1.2\\ \\text{kg/m}^3\\). What is the car's top speed?`,
    work: `\\begin{aligned}F&=\\tfrac12C\\rho Av^2\\\\v&=\\sqrt{\\tfrac{2F}{C\\rho A}}\\\\&=\\sqrt{\\tfrac{2(${F})}{(${C})(1.2)(${A})}}\\\\&=${fmtNum(vok, true)}\\ \\text{m/s}\\end{aligned}`,
    after: `At top speed the push and the drag balance, so the net force is zero and the car stops speeding up. That's about ${Math.round(vok * 3.6)} km/h. The mass only sets how long it takes to get there.`,
  };
}
/* the path of a car on the track at speed v: position and heading after driving a distance s */
function racePath(m, v) {
  const r = m.r,
    L = 0.7 * r,
    hw = Math.max(5, 0.08 * r),
    need = (v * v) / r;
  let rp = r;
  if (m.kind === 0) {
    if (need > m.amax) rp = (v * v) / m.amax;
  } else rp = (v * v) / m.amax;
  const S = 2 * L + Math.PI * r;
  const at0 = (s) => {
    if (s <= L) return { x: r, y: -L + s, h: Math.PI / 2 };
    if (Math.abs(rp - r) < 1e-9 * r) {
      const u = s - L;
      if (u <= Math.PI * r) {
        const f = u / r;
        return { x: r * Math.cos(f), y: r * Math.sin(f), h: f + Math.PI / 2 };
      }
      return { x: -r, y: -(u - Math.PI * r), h: -Math.PI / 2 };
    }
    const f = (s - L) / rp;
    return { x: r - rp + rp * Math.cos(f), y: rp * Math.sin(f), h: f + Math.PI / 2 };
  };
  /* where it leaves the track, if it does */
  let sOff = null;
  if (Math.abs(rp - r) > 1e-9 * r) {
    for (let s = L; s <= L + Math.PI * rp * 1.2; s += r / 400) {
      const p = at0(s),
        d = Math.hypot(p.x, p.y);
      if (d > r + hw || d < r - hw) {
        sOff = s;
        break;
      }
    }
  }
  /* after leaving the track: skids on into the gravel (flat), stops at the wall (bank, too fast), or slides down into the infield (bank, too slow) */
  let sEnd = S,
    at = at0;
  if (sOff != null) {
    const b = at0(sOff),
      d = Math.hypot(b.x, b.y),
      outw = d > r,
      ux = b.x / d,
      uy = b.y / d,
      tx = Math.cos(b.h),
      ty = Math.sin(b.h);
    const fwd = 0.14 * r,
      side = (outw ? 1 : -1) * (m.kind === 1 ? 0.16 : 0.1) * r,
      D = m.kind === 1 && outw ? 0 : Math.hypot(fwd, side);
    sEnd = sOff + D;
    at = (s) => {
      if (s <= sOff) return at0(s);
      const u = D ? Math.min(1, (s - sOff) / D) : 0,
        e = u * (2 - u);
      return { x: b.x + e * (fwd * tx + side * ux), y: b.y + e * (fwd * ty + side * uy), h: b.h };
    };
  }
  return { r, L, hw, rp, S, sOff, sEnd, at, need };
}
function racePhysics(m, c) {
  if (m.kind === 2) {
    const vt = m.vok,
      k = m.F / (m.mass * vt),
      tEnd = Math.ceil(2.65 / k / 10) * 10;
    const v = (t) => vt * Math.tanh(k * t),
      x = (t) => (Math.log(Math.cosh(k * t)) * vt) / k;
    return {
      kind: 2,
      tEnd,
      vAt: v,
      xAt: x,
      vt,
      aim: c.v,
      miss: Math.abs(c.v - vt),
      hit: Math.abs(c.v - vt) <= raceTolerance(m),
    };
  }
  const P = racePath(m, c.v),
    G = racePath(m, m.vok);
  const tG = G.S / m.vok,
    tCar = P.sEnd / c.v;
  const off = P.sOff != null,
    tEnd = off ? tCar : Math.min(tCar, 1.4 * tG);
  const hit = Math.abs(c.v - m.vok) <= raceTolerance(m);
  return {
    kind: m.kind,
    P,
    G,
    tG,
    tEnd,
    off,
    slow: !off && !hit,
    done: !off && tCar <= tEnd + 1e-9,
    out: off && Math.hypot(P.at(P.sOff).x, P.at(P.sOff).y) > P.r,
    aim: c.v,
    miss: Math.abs(c.v - m.vok),
    hit,
  };
}
function raceNewMission(k) {
  for (let tries = 0; tries < 500; tries++) {
    const m = raceQuestions(k);
    if (!m || m.choices.length < 4) continue;
    const tol = raceTolerance(m);
    if (!m.choices.every((c) => c.ok || Math.abs(c.v - m.vok) >= 2.5 * tol)) continue;
    /* every wrong choice must fail where you can see it: slide off, or lose to the rival on the flat curve */
    if (
      !m.choices.every((c) => {
        if (c.ok) return true;
        const F = racePhysics(m, c);
        return m.kind === 2 || F.off || (m.kind === 0 && F.slow);
      })
    )
      continue;
    return m;
  }
}
function drawRaceCar(ctx, x, y, h, s, fill, ink, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha || 1;
  ctx.translate(x, y);
  ctx.rotate(-h);
  const l = Math.max(16, 4.6 * s),
    w = Math.max(9, 2 * s);
  ctx.fillStyle = ink;
  ctx.fillRect(-l * 0.32 - 3, -w / 2 - 2, 6, 3);
  ctx.fillRect(-l * 0.32 - 3, w / 2 - 1, 6, 3);
  ctx.fillRect(l * 0.3 - 3, -w / 2 - 2, 6, 3);
  ctx.fillRect(l * 0.3 - 3, w / 2 - 1, 6, 3);
  ctx.fillStyle = fill;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-l / 2, -w / 2);
  ctx.lineTo(l * 0.3, -w / 2);
  ctx.lineTo(l / 2, 0);
  ctx.lineTo(l * 0.3, w / 2);
  ctx.lineTo(-l / 2, w / 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.fillRect(-l / 2 - 1, -w / 2 - 1, 3, w + 2);
  ctx.restore();
}
function raceAnimation(t, F, m) {
  const canvas = startCanvas();
  if (!canvas) return;
  const { ctx, W, H, col } = canvas;
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre;
  const tt = pre ? 0 : Math.min(t, F.tEnd);
  ctx.font = "11px 'IBM Plex Mono', monospace";
  ctx.textBaseline = "middle";
  if (m.kind === 2) {
    /* the straight: lane marks slide by at the car's speed */
    const v = F.vAt(tt),
      x = F.xAt(tt),
      ry = 70,
      rh = 56,
      ppm = 5;
    ctx.fillStyle = col("--muted");
    ctx.globalAlpha = 0.25;
    ctx.fillRect(0, ry, W, rh);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, ry);
    ctx.lineTo(W, ry);
    ctx.moveTo(0, ry + rh);
    ctx.lineTo(W, ry + rh);
    ctx.stroke();
    ctx.strokeStyle = col("--ink");
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 2;
    const off = (x * ppm) % 40;
    for (let gx = -off; gx < W; gx += 40) {
      ctx.beginPath();
      ctx.moveTo(gx, ry + rh / 2);
      ctx.lineTo(gx + 20, ry + rh / 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    drawRaceCar(ctx, W * 0.32, ry + rh / 2 + 12, 0, 4, col("--petal-1"), col("--ink"));
    const gx = 46,
      gr = W - 14,
      gt = 160,
      gb = H - 34,
      vMax = Math.max(F.vt, ...m.choices.map((q) => q.v)) * 1.12;
    const GX = (u) => gx + (u / F.tEnd) * (gr - gx),
      GY = (s) => gb - (s / vMax) * (gb - gt);
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(gx, gt - 4);
    ctx.lineTo(gx, gb);
    ctx.lineTo(gr, gb);
    ctx.stroke();
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "left";
    ctx.fillText("speed (m/s)", gx - 34, gt - 18);
    const step = [25, 50, 100].find((s) => vMax / s <= 4) || 100;
    ctx.textAlign = "right";
    for (let s = 0; s <= vMax; s += step) {
      ctx.fillText(String(s), gx - 5, GY(s));
      if (s) {
        ctx.strokeStyle = col("--grid-line");
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(gx, GY(s));
        ctx.lineTo(gr, GY(s));
        ctx.stroke();
      }
    }
    const ts = F.tEnd <= 60 ? 10 : 20;
    ctx.textAlign = "center";
    for (let s = 0; s <= F.tEnd; s += ts) ctx.fillText(`${s} s`, GX(s), gb + 12);
    if (c) {
      ctx.strokeStyle = col("--accent");
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(gx, GY(c.v));
      ctx.lineTo(gr, GY(c.v));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = col("--accent");
      ctx.textAlign = "right";
      ctx.fillText("you", gr, GY(c.v) + (c.v > F.vt ? -9 : 9));
    }
    if (!pre) {
      ctx.strokeStyle = col("--ink");
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let u = 0; u <= tt; u += F.tEnd / 300) {
        const y = GY(F.vAt(u));
        if (u === 0) ctx.moveTo(GX(u), y);
        else ctx.lineTo(GX(u), y);
      }
      ctx.lineTo(GX(tt), GY(v));
      ctx.stroke();
    }
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "left";
    ctx.fillText(
      `t = ${tt.toFixed(1)} s   v = ${fmtNum(v)} m/s   drag = ${fmtNum(0.5 * m.C * RACE_RHO * m.A * v * v)} N`,
      12,
      14,
    );
    if (c && !pre) {
      ctx.fillStyle = col("--accent");
      ctx.fillText(`sent: ${c.t}`, 12, 30);
      ctx.fillStyle = col("--muted");
      ctx.textAlign = "right";
      ctx.fillText(`push ${m.F} N`, W - 12, 30);
      ctx.textAlign = "left";
    }
    if (ended) {
      ctx.font = "bold 12px 'IBM Plex Mono', monospace";
      ctx.fillStyle = col(F.hit ? "--good" : "--bad");
      ctx.fillText(
        F.hit ? "Right on the top speed" : `Top speed ${fmtNum(F.vt)} m/s, off by ${fmtNum(F.miss)} m/s`,
        12,
        46,
      );
      ctx.font = "11px 'IBM Plex Mono', monospace";
    }
    return;
  }
  /* top view of the curve */
  const P = F.P,
    G = F.G,
    r = P.r,
    hw = P.hw,
    mg = Math.max(10, 0.22 * r);
  const x0 = -r - hw - mg,
    x1 = r + hw + mg,
    y0 = -P.L - Math.max(8, 0.1 * r),
    y1 = r + hw + mg,
    top = 60,
    bot = H - 8;
  const s = Math.min((W - 16) / (x1 - x0), (bot - top) / (y1 - y0)),
    ox = (W - (x1 - x0) * s) / 2;
  const X = (x) => ox + (x - x0) * s,
    Y = (y) => bot - (y - y0) * s;
  const ring = (rad) => {
    ctx.beginPath();
    ctx.moveTo(X(rad), Y(y0));
    ctx.lineTo(X(rad), Y(0));
    ctx.arc(X(0), Y(0), rad * s, 0, Math.PI, true);
    ctx.lineTo(X(-rad), Y(y0));
  };
  /* outside: gravel (flat) or a wall (banked); inside: grass */
  ctx.fillStyle = col("--leaf");
  ctx.globalAlpha = 0.22;
  ctx.fillRect(0, top - 4, W, bot - top + 8);
  ctx.globalAlpha = 1;
  ctx.fillStyle = col(m.kind === 0 ? "--soil-seed" : "--muted");
  ctx.globalAlpha = 0.35;
  ring(r + hw + Math.min(mg, 0.12 * r));
  ctx.lineTo(X(r + hw + Math.min(mg, 0.12 * r)), Y(y0));
  ctx.closePath();
  ctx.save();
  ctx.clip();
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
  ctx.globalAlpha = 1;
  ctx.fillStyle = col("--leaf");
  ctx.globalAlpha = 0.22;
  ring(r - hw);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  /* the track itself */
  ctx.strokeStyle = col("--muted");
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2 * hw * s;
  ctx.lineCap = "butt";
  ring(r);
  ctx.stroke();
  ctx.globalAlpha = 1;
  if (m.kind === 1) {
    /* shading shows the bank: darker toward the outside */
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = col("--ink");
      ctx.globalAlpha = 0.05 * (i + 1);
      ctx.lineWidth = (hw * s) / 2;
      ring(r - hw + (hw * (i + 0.5)) / 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 3;
    ring(r + hw);
    ctx.stroke();
  }
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.2;
  ring(r + hw);
  ctx.stroke();
  ring(r - hw);
  ctx.stroke();
  ctx.strokeStyle = col("--rule");
  ctx.lineWidth = 1;
  ctx.setLineDash([6, 6]);
  ring(r);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "center";
  ctx.fillText(m.kind === 0 ? `flat, r = ${r} m` : `banked ${m.th}°, r = ${r} m`, X(0), Y(r * 0.25));
  ctx.fillStyle = col("--muted");
  ctx.fillText(m.kind === 0 ? "grass" : "infield", X(0), Y(r * 0.25) + 16);
  /* tire marks of the run so far, the rival, then the car */
  if (!pre && c) {
    const sNow = Math.min(c.v * tt, P.sEnd);
    ctx.strokeStyle = col("--accent");
    ctx.globalAlpha = 0.6;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let u = 0; u <= sNow; u += r / 60) {
      const q = P.at(Math.min(u, sNow));
      if (u === 0) ctx.moveTo(X(q.x), Y(q.y));
      else ctx.lineTo(X(q.x), Y(q.y));
    }
    const q = P.at(sNow);
    ctx.lineTo(X(q.x), Y(q.y));
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  if (m.kind === 0) {
    const sg = Math.min(m.vok * tt, G.S),
      q = G.at(sg);
    drawRaceCar(ctx, X(q.x) + (pre ? -14 : 0), Y(q.y), q.h, s, col("--muted"), col("--ink"), 0.55);
  }
  const sc = pre ? 0 : Math.min((c ? c.v : 0) * tt, P.sEnd),
    q = P.at(sc);
  drawRaceCar(ctx, X(q.x) + (m.kind === 0 && pre ? 14 : 0), Y(q.y), q.h, s, col("--petal-1"), col("--ink"));
  /* readouts */
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "left";
  ctx.fillText(
    `t = ${tt.toFixed(1)} s   v = ${c && !pre ? fmtNum(c.v) : "0"} m/s${c && !pre ? `   needs v²/r = ${String(Math.round(((c.v * c.v) / r) * 100) / 100)} m/s²` : ""}`,
    12,
    14,
  );
  if (c && !pre) {
    ctx.fillStyle = col("--accent");
    ctx.fillText(`sent: ${c.t}`, 12, 30);
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText(
      `${m.kind === 0 ? "grip gives at most μg" : "bank gives g tanθ"} = ${String(Math.round(m.amax * 100) / 100)} m/s²`,
      W - 12,
      30,
    );
    ctx.textAlign = "left";
  }
  if (ended) {
    ctx.font = "bold 12px 'IBM Plex Mono', monospace";
    ctx.fillStyle = col(F.hit ? "--good" : "--bad");
    ctx.fillText(
      F.hit
        ? m.kind === 0
          ? "Flat out, and it held"
          : "Right on the line"
        : F.off
          ? F.out
            ? m.kind === 0
              ? "Slid off into the gravel"
              : "Slid up into the wall"
            : "Slid down into the infield"
          : "The rival got there first",
      12,
      46,
    );
    ctx.font = "11px 'IBM Plex Mono', monospace";
  }
}
TOYS.race.game = {
  title: "Race the curves",
  intro: "The tires and the track follow the physics exactly. Pick the right speed and you take every curve flat out.",
  names: RACE_MISSIONS,
  make: raceNewMission,
  ms: 4600,
  sim: (m) => racePhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  draw: raceAnimation,
  outcome: (F, m) => {
    const v = fmtNum(m.vok);
    if (m.kind === 2)
      return F.hit
        ? `It topped out at ${v} m/s, just as you said.`
        : `It topped out at ${v} m/s, not ${fmtNum(F.aim)} m/s.`;
    if (F.hit)
      return m.kind === 0
        ? `At ${v} m/s friction gave every bit of grip it had, and the car held the curve.`
        : `At ${v} m/s the bank alone turned the car, with no friction needed.`;
    if (F.off)
      return F.out
        ? `At ${fmtNum(F.aim)} m/s the car needed more sideways force than ${m.kind === 0 ? "friction" : "the bank"} could give, so it slid outward.`
        : `At ${fmtNum(F.aim)} m/s the bank pushed the car inward more than the turn needed, so it slid down the bank.`;
    return `The curve was safe at ${fmtNum(F.aim)} m/s, but the rival took it at ${v} m/s and won.`;
  },
  right: "Fastest line!",
  go: "Race",
  pickFirst: "Pick a speed to race",
  again: "Race again with new numbers",
  cvLabel: "Race car on the curve",
  notReadyTitle: "The race car isn't built yet",
  notReady: "Each plant in your garden that blooms adds a part to the race car. Bloom all four to race it.",
};
