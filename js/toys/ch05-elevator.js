/* Chapter 5: Elevator
   What you see, and where it is in this file:
   TOYS.elevator: its name, the names of its parts, and its messages
   elevatorToy: the toy itself, drawn part by part as plants bloom
   elevatorQuestions: the minigame's questions and answers
   elevatorAnimation: the minigame's animation
   TOYS.elevator.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.elevator = {
  eyebrow: "The tower",
  thing: "elevator",
  parts: ["shaft", "pulley and motor", "cable", "car", "doors", "floor buttons", "bathroom scale"],
  svg: elevatorToy,
  route: "ride",
  ready: "Your elevator is ready",
  readyText: "Predict what the scale reads, then ride.",
  go: "Go to the tower",
  count: (n, t) => `${n} of ${t} elevator parts`,
  wait: "Each plant that blooms adds a part. When all seven bloom, you can ride it.",
};

/* ---------- the toy ---------- */
function elevatorToy(have, label) {
  const on = (k) => have[k],
    off = 'fill="none" stroke="var(--rule)" stroke-width="1.5" stroke-dasharray="3 3"';
  const P = (k, d, fill) =>
    `<path d="${d}" ${on(k) ? `fill="${fill}" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round"` : off}/>`;
  const L = (k, d, w) =>
    `<path d="${d}" fill="none" ${on(k) ? `stroke="var(--ink)" stroke-width="${w || 2.6}" stroke-linecap="round"` : 'stroke="var(--rule)" stroke-width="1.5" stroke-dasharray="3 3"'}/>`;
  return `<svg viewBox="0 0 120 176" role="img" aria-label="${esc(label)}">
    ${L(0, "M28 20 V164 M92 20 V164 M28 20 H92 M28 62 h-6 M28 104 h-6 M28 146 h-6")}
    ${P(1, "M50 12 h20 v8 h-20 Z M53 30 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 Z", "var(--muted)")}
    ${L(2, "M60 37 V74", 1.8)}
    ${P(3, "M36 74 h48 v62 h-48 Z", "var(--accent-soft)")}
    ${P(4, "M39 79 h9 v54 h-9 Z M72 79 h9 v54 h-9 Z", "var(--petal-6)")}
    ${P(5, "M98 108 h12 v22 h-12 Z", "var(--muted)")}${on(5) ? `<circle cx="104" cy="114" r="2.4" fill="var(--petal-2)"/><circle cx="104" cy="124" r="2.4" fill="var(--petal-2)"/>` : ""}
    ${P(6, "M51 126 h18 v6 h-18 Z", "var(--petal-5)")}
    <path d="M4 164 h112" stroke="var(--rule)" stroke-width="1.5"/>
  </svg>`;
}
/* ---------- Chapter 5: elevator ----------
   g = 10 m/s² as in the Ch 5 notes, up is positive. Every ride: 0.5 s at rest, 2 s speeding up at a, 1.5 s at steady speed,
   2 s slowing down at a, 0.5 s at rest, so the car travels 7a meters. The scale reads N = m(g + a_up).
   Mission 0: predict the scale while speeding up on the way up. Mission 1: one of the other three cases.
   Mission 2: pick the cable tension so the car (car plus riders) speeds up at a; it must reach the floor sensor after 3 s.
   elevatorNewMission redraws until every wrong choice misses by at least 2.5 times the tolerance. */
const ELEVATOR_MISSIONS = ["Going up", "Heavier or lighter?", "Set the motor"],
  ELEVATOR_G = 10;
const elevatorN2 = (x) => String(Math.round(x * 100) / 100);
const ELEVATOR_CASE = [
  { dir: 1, ph: 0, w: "speeding up on the way up", short: "speeding up" },
  { dir: 1, ph: 1, w: "slowing down as it nears the top floor", short: "slowing down" },
  { dir: -1, ph: 0, w: "speeding up on the way down", short: "speeding up" },
  { dir: -1, ph: 1, w: "slowing down as it nears the ground floor", short: "slowing down" },
];
function elevatorRide(dir, a) {
  const t1 = 0.5,
    t2 = 2.5,
    t3 = 4,
    t4 = 6,
    tEnd = 6.5,
    v = 2 * a,
    D = 7 * a;
  const at = (t) => {
    t = Math.max(0, Math.min(t, tEnd));
    let s, sp, acc;
    if (t < t1) {
      s = 0;
      sp = 0;
      acc = 0;
    } else if (t < t2) {
      const u = t - t1;
      s = 0.5 * a * u * u;
      sp = a * u;
      acc = a;
    } else if (t < t3) {
      s = 2 * a + v * (t - t2);
      sp = v;
      acc = 0;
    } else if (t < t4) {
      const u = t - t3;
      s = 5 * a + v * u - 0.5 * a * u * u;
      sp = v - a * u;
      acc = -a;
    } else {
      s = D;
      sp = 0;
      acc = 0;
    }
    return { pos: dir > 0 ? s : D - s, vUp: dir * sp, aUp: dir * acc };
  };
  return {
    tEnd,
    dir,
    a,
    D,
    band: [
      [t1, t2],
      [t3, t4],
    ],
    at,
  };
}
const elevatorTolerance = (m) => (m.kind === 2 ? Math.max(0.3, 0.05 * m.h) : 0.03 * m.Ntrue);
function elevatorQuestions(k) {
  if (k < 2) {
    const cs = k === 0 ? ELEVATOR_CASE[0] : pickOne(ELEVATOR_CASE.slice(1));
    const mass = pickOne([50, 60, 70, 80, 90]),
      a = pickOne([1, 1.5, 2, 2.5]),
      aUp = cs.dir * (cs.ph === 0 ? a : -a),
      up = aUp > 0;
    const N = mass * (ELEVATOR_G + aUp),
      Nw = mass * (ELEVATOR_G - aUp),
      mg = mass * ELEVATOR_G;
    const ch = [
      { N, ok: true },
      {
        N: mg,
        fb: "That is the reading at a steady speed. While the speed changes, the scale also has to supply the net force \\(ma\\).",
      },
      {
        N: Nw,
        fb: up
          ? cs.dir > 0
            ? "The acceleration points up here, so the scale pushes on you harder than gravity pulls: \\(N - mg = ma\\) with \\(a\\) positive."
            : "Slowing down on the way down means the acceleration points up, so the scale reads more than your weight: \\(N = m(g + a)\\)."
          : cs.dir > 0
            ? "Moving up does not make you heavier. Slowing down on the way up means the acceleration points down, so the scale reads less than your weight."
            : "Speeding up on the way down means the acceleration points down, so the scale reads less than your weight: \\(N = m(g - a)\\).",
      },
      {
        N: mass * Math.abs(aUp),
        fb: "That is only the net force. The scale also holds you up against gravity, so \\(N = mg + ma\\) with up as positive.",
      },
    ];
    ch.forEach((c) => {
      c.t = `${oneDecimal(c.N)} N`;
    });
    const aTx = `${up ? "" : "-"}${a}`;
    return {
      kind: k,
      mass,
      a,
      aUp,
      cs,
      Ntrue: N,
      mg,
      choices: dedupe(ch),
      q: `You stand on a bathroom scale in an elevator. Your mass is \\(${mass}\\ \\text{kg}\\). The elevator is ${cs.w}, and the size of its acceleration is \\(${a}\\ \\text{m/s}^2\\). What does the scale read? Use \\(g = 10\\ \\text{m/s}^2\\).`,
      work: `\\begin{aligned}a&=${aTx}\\ \\text{m/s}^2\\ \\text{(${up ? "up" : "down"})}\\\\N-mg&=ma\\\\N&=m(g+a)\\\\&=${mass}(10${up ? "+" : "-"}${a})\\\\&=${oneDecimal(N).replace("−", "-")}\\ \\text{N}\\end{aligned}`,
      after: `At a steady speed, or at rest, the scale reads your weight, \\(mg = ${mg}\\ \\text{N}\\).`,
    };
  }
  const Mc = pickOne([500, 600, 700, 800]),
    Mr = pickOne([200, 250, 300, 350, 400]),
    M = Mc + Mr,
    a = pickOne([1, 1.5, 2, 2.5]);
  const T = M * (ELEVATOR_G + a),
    h = 0.5 * a * 9;
  const ch = [
    { T, ok: true },
    {
      T: M * a,
      fb: "That is only the net force. The cable must also hold up the weight \\(Mg\\), so \\(T - Mg = Ma\\).",
    },
    {
      T: M * ELEVATOR_G,
      fb: "That only balances the weight. With zero net force the car stays at rest. To speed up going up, \\(T\\) must be bigger than \\(Mg\\).",
    },
    {
      T: Mc * (ELEVATOR_G + a),
      fb: "The cable lifts the car and everyone in it. Use the total mass, car plus riders.",
    },
  ];
  ch.forEach((c) => {
    c.t = `${oneDecimal(c.T)} N`;
  });
  return {
    kind: 2,
    Mc,
    Mr,
    M,
    a,
    T,
    h,
    choices: dedupe(ch),
    q: `An elevator car has a mass of \\(${Mc}\\ \\text{kg}\\) and carries riders with a total mass of \\(${Mr}\\ \\text{kg}\\). It starts from rest and should speed up going up at \\(${a}\\ \\text{m/s}^2\\). What tension should the motor put in the cable? Use \\(g = 10\\ \\text{m/s}^2\\).`,
    work: `\\begin{aligned}M&=${Mc}+${Mr}=${M}\\ \\text{kg}\\\\T-Mg&=Ma\\\\T&=M(g+a)\\\\&=${M}(10+${a})\\\\&=${oneDecimal(T)}\\ \\text{N}\\end{aligned}`,
    after: `A floor sensor sits \\(${elevatorN2(h)}\\ \\text{m}\\) up, where the car should be after \\(3\\ \\text{s}\\): \\(y = \\tfrac12at^2\\).`,
  };
}
function elevatorPhysics(m, c) {
  if (m.kind < 2) {
    const R = elevatorRide(m.cs.dir, m.a);
    return Object.assign(R, {
      N: (t) => m.mass * (ELEVATOR_G + R.at(t).aUp),
      aim: c.N,
      miss: Math.abs(c.N - m.Ntrue),
      hit: Math.abs(c.N - m.Ntrue) <= elevatorTolerance(m),
    });
  }
  const a2 = c.T / m.M - ELEVATOR_G,
    t0 = 0.5,
    tEnd = 3.5;
  const at = (t) => {
    const u = Math.max(0, Math.min(t, tEnd) - t0);
    let y = 0.5 * a2 * u * u,
      v = a2 * u,
      acc = u > 0 ? a2 : 0,
      caught = false;
    if (a2 < 0 && y < -0.5) {
      caught = true;
      y = -0.5;
      v = 0;
      acc = 0;
    }
    return { pos: y, vUp: v, aUp: acc, caught };
  };
  const yEnd = at(tEnd).pos;
  return {
    kind: 2,
    tEnd,
    a2,
    at,
    yEnd,
    aim: m.h,
    miss: Math.abs(yEnd - m.h),
    hit: Math.abs(yEnd - m.h) <= elevatorTolerance(m),
    sank: a2 < -1e-9,
    still: Math.abs(a2) < 1e-9,
  };
}
function elevatorNewMission(k) {
  for (let tries = 0; tries < 500; tries++) {
    const m = elevatorQuestions(k);
    if (!m || m.choices.length < 4) continue;
    const tol = elevatorTolerance(m);
    if (!m.choices.every((c) => c.ok || elevatorPhysics(m, c).miss >= 2.5 * tol)) continue;
    return m;
  }
}
function elevatorAnimation(t, F, m) {
  const canvas = startCanvas();
  if (!canvas) return;
  const { ctx, W, H, col } = canvas;
  const c = GAME.pick == null ? null : m.choices[GAME.pick],
    pre = GAME.state === "pick",
    ended = t >= F.tEnd - 1e-9 && !pre;
  const tt = pre ? 0 : t,
    p = F.at(tt);
  ctx.font = "11px 'IBM Plex Mono', monospace";
  ctx.textBaseline = "middle";
  /* the shaft, on the left */
  const sx = 14,
    sw = 86,
    top = 70,
    bot = H - 16,
    ch = 50,
    cw = 56;
  const yLo = m.kind < 2 ? 0 : -0.8,
    yHi = m.kind < 2 ? F.D : Math.max(m.h * 1.18, 1);
  const Yb = (y) => bot - 6 - ((y - yLo) / (yHi - yLo)) * (bot - top - ch - 14);
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.5;
  ctx.strokeRect(sx, top, sw, bot - top);
  ctx.fillStyle = col("--muted");
  ctx.globalAlpha = 0.12;
  ctx.fillRect(sx, top, sw, bot - top);
  ctx.globalAlpha = 1;
  const land = (y, lab) => {
    const yy = Yb(y);
    ctx.strokeStyle = col("--muted");
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(sx, yy);
    ctx.lineTo(sx + sw, yy);
    ctx.stroke();
    ctx.setLineDash([]);
    if (lab) {
      ctx.fillStyle = col("--muted");
      ctx.textAlign = "left";
      ctx.fillText(lab, sx + sw + 4, yy);
    }
  };
  if (m.kind < 2) {
    land(0, "");
    land(F.D, "");
  } else {
    land(0, "start");
    const yy = Yb(m.h);
    ctx.strokeStyle = col("--accent");
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx, yy);
    ctx.lineTo(sx + sw, yy);
    ctx.stroke();
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "left";
    ctx.fillText("sensor", sx + sw + 4, yy - 7);
    ctx.fillText(`${elevatorN2(m.h)} m`, sx + sw + 4, yy + 7);
  }
  /* car, cable and pulley */
  const cx = sx + sw / 2,
    cb = Yb(p.pos),
    ct = cb - ch;
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, top + 9, 7, 0, 7);
  ctx.stroke();
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cx, top + 16);
  ctx.lineTo(cx, ct);
  ctx.stroke();
  ctx.fillStyle = col("--accent-soft");
  ctx.fillRect(cx - cw / 2, ct, cw, ch);
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.5;
  ctx.strokeRect(cx - cw / 2, ct, cw, ch);
  if (p.caught) {
    ctx.fillStyle = col("--bad");
    ctx.fillRect(cx - cw / 2 - 5, cb - 8, 4, 8);
    ctx.fillRect(cx + cw / 2 + 1, cb - 8, 4, 8);
  }
  if (m.kind < 2) {
    /* rider on a scale, with the scale's reading above */
    ctx.fillStyle = col("--petal-5");
    ctx.fillRect(cx - 11, cb - 6, 22, 5);
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1;
    ctx.strokeRect(cx - 11, cb - 6, 22, 5);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, ct + 20, 3.5, 0, 7);
    ctx.moveTo(cx, ct + 24);
    ctx.lineTo(cx, ct + 34);
    ctx.moveTo(cx - 6, ct + 28);
    ctx.lineTo(cx + 6, ct + 28);
    ctx.moveTo(cx, ct + 34);
    ctx.lineTo(cx - 4, cb - 6);
    ctx.moveTo(cx, ct + 34);
    ctx.lineTo(cx + 4, cb - 6);
    ctx.stroke();
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "center";
    ctx.font = "bold 11px 'IBM Plex Mono', monospace";
    ctx.fillText(`${oneDecimal(F.N(tt))} N`, cx, ct + 8);
    ctx.font = "11px 'IBM Plex Mono', monospace";
  } else {
    ctx.fillStyle = col("--ink");
    ctx.textAlign = "center";
    ctx.fillText(`${m.M} kg`, cx, ct + ch / 2);
  }
  /* right side: a graph of the scale reading (missions 0 and 1) or the car's free body diagram (mission 2) */
  const gx = 154,
    gr = W - 12,
    gt = 96,
    gb = H - 40;
  if (m.kind < 2) {
    const nMax = Math.max(m.mass * (ELEVATOR_G + m.a), ...m.choices.map((q) => q.N)) * 1.12;
    const GX = (u) => gx + (u / F.tEnd) * (gr - gx),
      GY = (n) => gb - (n / nMax) * (gb - gt);
    const [b0, b1] = F.band[m.cs.ph];
    ctx.fillStyle = col("--accent");
    ctx.globalAlpha = 0.13;
    ctx.fillRect(GX(b0), gt, GX(b1) - GX(b0), gb - gt);
    ctx.globalAlpha = 1;
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "center";
    ctx.fillText(m.cs.short, (GX(b0) + GX(b1)) / 2, gt - 8);
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(gx, gt - 2);
    ctx.lineTo(gx, gb);
    ctx.lineTo(gr, gb);
    ctx.stroke();
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "right";
    ctx.fillText("0", gx - 4, gb);
    ctx.strokeStyle = col("--grid-line");
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gx, GY(m.mg));
    ctx.lineTo(gr, GY(m.mg));
    ctx.stroke();
    ctx.fillText(`mg ${m.mg}`, gx - 4, GY(m.mg));
    ctx.textAlign = "left";
    ctx.fillText("scale (N)", gx - 36, gt - 24);
    ctx.textAlign = "center";
    for (let s = 0; s <= 6; s += 2) ctx.fillText(`${s} s`, GX(s), gb + 12);
    if (c) {
      ctx.strokeStyle = col("--accent");
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(GX(b0), GY(c.N));
      ctx.lineTo(GX(b1), GY(c.N));
      ctx.stroke();
      ctx.setLineDash([]);
      const ly = GY(c.N),
        lx = Math.abs(ly - GY(m.mg)) < 14 ? (b0 < 1 ? GX(b1) + 4 : GX(b0) - 4) : (GX(b0) + GX(b1)) / 2;
      ctx.fillStyle = col("--accent");
      ctx.textAlign = Math.abs(ly - GY(m.mg)) < 14 ? (b0 < 1 ? "left" : "right") : "center";
      ctx.fillText("you", lx, ly - 9);
    }
    if (!pre) {
      ctx.strokeStyle = col("--ink");
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let u = 0; u <= tt + 1e-9; u += 0.02) {
        const x = GX(Math.min(u, tt)),
          y = GY(F.N(Math.min(u, tt)));
        if (u === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  } else {
    const Tsel = c ? c.T : null,
      wgt = m.M * ELEVATOR_G,
      big = Math.max(wgt, ...m.choices.map((q) => q.T)),
      L = (v) => 12 + (v / big) * ((gb - gt) / 2 - 18);
    const bx = (gx + gr) / 2,
      by = (gt + gb) / 2 + 4;
    ctx.fillStyle = col("--muted");
    ctx.textAlign = "center";
    ctx.fillText("forces on the car", bx, gt - 24);
    ctx.fillStyle = col("--accent-soft");
    ctx.fillRect(bx - 18, by - 14, 36, 28);
    ctx.strokeStyle = col("--ink");
    ctx.lineWidth = 1.4;
    ctx.strokeRect(bx - 18, by - 14, 36, 28);
    const arrow = (y0, dy, color, lab) => {
      ctx.strokeStyle = col(color);
      ctx.fillStyle = col(color);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(bx, y0);
      ctx.lineTo(bx, y0 + dy);
      ctx.stroke();
      const s = Math.sign(dy);
      ctx.beginPath();
      ctx.moveTo(bx, y0 + dy + s * 2);
      ctx.lineTo(bx - 5, y0 + dy - s * 7);
      ctx.lineTo(bx + 5, y0 + dy - s * 7);
      ctx.closePath();
      ctx.fill();
      ctx.textAlign = "left";
      ctx.fillText(lab, bx + 9, y0 + dy - s * 4);
    };
    arrow(by + 14, L(wgt), "--ink", `Mg ${oneDecimal(wgt)} N`);
    if (Tsel != null) arrow(by - 14, -L(Tsel), "--accent", `T ${oneDecimal(Tsel)} N`);
  }
  /* readouts */
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "left";
  const dirw = (v) => (Math.abs(v) < 1e-9 ? "" : v > 0 ? " up" : " down");
  ctx.fillText(
    m.kind < 2
      ? `t = ${tt.toFixed(2)} s   v = ${oneDecimal(Math.abs(p.vUp))} m/s${dirw(p.vUp)}   a = ${oneDecimal(Math.abs(p.aUp))}${dirw(p.aUp)}`
      : `t = ${tt.toFixed(2)} s   y = ${oneDecimal(p.pos)} m   v = ${oneDecimal(p.vUp)} m/s`,
    12,
    14,
  );
  if (c && !pre) {
    ctx.fillStyle = col("--accent");
    ctx.fillText(`sent: ${c.t}`, 12, 30);
    if (m.kind === 2) {
      ctx.fillStyle = col("--muted");
      ctx.textAlign = "right";
      ctx.fillText(`a = T/M − g = ${oneDecimal(F.a2)} m/s²`, W - 12, 30);
      ctx.textAlign = "left";
    }
  }
  if (ended) {
    ctx.font = "bold 12px 'IBM Plex Mono', monospace";
    ctx.fillStyle = col(F.hit ? "--good" : "--bad");
    ctx.fillText(
      F.hit
        ? m.kind < 2
          ? "Spot on"
          : "Right at the sensor"
        : m.kind < 2
          ? `Off by ${oneDecimal(F.miss)} N`
          : F.sank
            ? "Safety brakes caught it"
            : F.still
              ? "It never moved"
              : `Missed the sensor by ${oneDecimal(F.miss)} m`,
      12,
      46,
    );
    ctx.font = "11px 'IBM Plex Mono', monospace";
  }
}
TOYS.elevator.game = {
  title: "Ride the elevator",
  intro: "The elevator follows Newton's laws exactly. Predict right and the ride matches your answer.",
  names: ELEVATOR_MISSIONS,
  make: elevatorNewMission,
  ms: (m) => (m.kind < 2 ? 5200 : 3600),
  sim: (m) => elevatorPhysics(m, m.choices[GAME.pick == null ? 0 : GAME.pick]),
  draw: elevatorAnimation,
  outcome: (F, m) => {
    if (m.kind < 2) {
      const n = oneDecimal(m.Ntrue);
      return F.hit
        ? `While it was ${m.cs.short}, the scale read ${n} N, just as you said.`
        : `While it was ${m.cs.short}, the scale read ${n} N, not ${oneDecimal(F.aim)} N.`;
    }
    if (F.hit) return `The car reached the sensor ${elevatorN2(m.h)} m up right on time.`;
    if (F.sank) return "The cable couldn't even hold the car up. It sank until the safety brakes caught it.";
    if (F.still) return "The car just hung there. The tension only balanced its weight.";
    return `The car rose only ${oneDecimal(F.yEnd)} m in 3 s instead of ${elevatorN2(m.h)} m.`;
  },
  right: "Spot on!",
  go: "Ride",
  pickFirst: "Pick an answer to ride",
  again: "Ride again with new numbers",
  cvLabel: "Elevator ride",
  notReadyTitle: "The elevator isn't built yet",
  notReady: "Each plant in your garden that blooms adds a part to the elevator. Bloom all seven to ride it.",
};
