/* Chapter 1: Mars probe
   What you see, and where it is in this file:
   TOYS.probe: its name, the names of its parts, and its messages
   probeToy: the toy itself, drawn part by part as plants bloom
   probeQuestions: the minigame's questions and answers
   probeAnimation: the minigame's animation
   TOYS.probe.game: the minigame's title and button words */
"use strict";

/* ---------- name, parts and messages ---------- */
TOYS.probe = {
  eyebrow: "Mission control",
  thing: "probe",
  parts: ["body", "solar panels", "antenna", "heat shield", "parachute", "thrusters", "landing legs"],
  svg: probeToy,
  route: "land",
  ready: "Your Mars probe is ready",
  readyText: "Send it the right numbers and land it on Mars.",
  go: "Go to mission control",
  count: (n, t) => `${n} of ${t} probe parts`,
  wait: "Each plant that blooms adds a part. When all seven bloom, you can land it on Mars.",
};

/* ---------- the toy ---------- */
function probeToy(have, label) {
  const on = (k) => have[k],
    off = 'fill="none" stroke="var(--rule)" stroke-width="1.5" stroke-dasharray="3 3"';
  const P = (k, d, fill) =>
    `<path d="${d}" ${on(k) ? `fill="${fill}" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round"` : off}/>`;
  const L = (k, d) =>
    `<path d="${d}" fill="none" ${on(k) ? `stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"` : 'stroke="var(--rule)" stroke-width="1.5" stroke-dasharray="3 3"'}/>`;
  return `<svg viewBox="0 0 120 176" role="img" aria-label="${esc(label)}">
    ${L(4, "M44 72 L34 34 M76 72 L86 34 M60 72 L60 34")}
    ${P(4, "M24 36 Q60 -6 96 36 Q78 30 60 36 Q42 30 24 36 Z", "var(--petal-4)")}
    ${L(6, "M44 110 L26 150 M76 110 L94 150 M18 150 h16 M86 150 h16")}
    ${P(5, "M44 118 h12 l2 10 h-16 Z M64 118 h12 l2 10 h-16 Z", "var(--muted)")}
    ${P(3, "M34 106 h52 l-8 12 h-36 Z", "var(--petal-6)")}
    ${P(1, "M6 80 h30 v18 h-30 Z M84 80 h30 v18 h-30 Z M16 80 v18 M26 80 v18 M94 80 v18 M104 80 v18", "var(--petal-5)")}
    ${P(0, "M38 72 h44 v34 h-44 Z", "var(--card)")}
    ${on(0) ? `<circle cx="60" cy="89" r="5" fill="var(--accent-soft)" stroke="var(--ink)" stroke-width="1.2"/>` : ""}
    ${L(2, "M74 72 L80 58")}
    ${P(2, "M70 60 Q80 44 92 54 Z", "var(--accent-soft)")}
    <path d="M8 162 h104" stroke="var(--rule)" stroke-width="1.5"/>
  </svg>`;
}
/* ---------- Chapter 1: Mars landing ----------
   The landing computer brakes at a steady rate a = r × v²/(2h), where r is (number sent) ÷ (right number).
   r = 1 stops the probe right at the ground. r < 1 brakes too gently and it hits the ground.
   r > 1 stops it too high; the computer thinks it has landed, cuts the engine, and the probe falls. Mars g = 3.71 m/s². */
const MARS_G = 3.71,
  PROBE_MISSIONS = ["Speed check", "Formula check", "Pounds or newtons"];
function probePhysics(v0, h0, r) {
  const a = (r * v0 * v0) / (2 * h0),
    t0 = (0.25 * h0) / v0,
    top = h0 * 1.25;
  let ts, hs, tImp, kind, speed;
  if (Math.abs(r - 1) < 1e-9) {
    ts = (2 * h0) / v0;
    hs = 0;
    tImp = ts;
    kind = "land";
    speed = 0;
  } else if (r < 1) {
    const d = v0 * v0 - 2 * a * h0;
    tImp = (v0 - Math.sqrt(d)) / a;
    ts = tImp;
    hs = 0;
    kind = "crash";
    speed = Math.sqrt(d);
  } else {
    ts = v0 / a;
    hs = h0 - (v0 * v0) / (2 * a);
    tImp = ts + Math.sqrt((2 * hs) / MARS_G);
    kind = "stall";
    speed = MARS_G * (tImp - ts);
  }
  const at = (t) => {
    if (t < t0) return { y: top - v0 * t, v: -v0, burn: false };
    const u = Math.min(t - t0, tImp);
    if (u < ts || kind === "crash") /* a crash keeps its speed to the ground */
      return { y: Math.max(0, h0 - v0 * u + 0.5 * a * u * u), v: -v0 + a * u, burn: true };
    const w = u - ts;
    return { y: Math.max(0, hs - 0.5 * MARS_G * w * w), v: -MARS_G * w, burn: false };
  };
  return { at, tEnd: t0 + tImp, tStop: t0 + ts, h0, top, hs, kind, speed, v0 };
}
function probeQuestions(k) {
  const H0 = 300;
  if (k === 0) {
    const kmh = pickOne([72, 108, 144, 180, 216]),
      v = kmh / 3.6;
    const ch = [
      { t: fmtNum(v) + " m/s", ok: true, r: 1 },
      {
        t: fmtNum(kmh * 3.6) + " m/s",
        r: 3.6 * 3.6 * 3.6 * 3.6,
        fb: "Multiplying by 3.6 goes the wrong way. A meter per second is bigger than a kilometer per hour, so the speed in m/s is the smaller number.",
      },
      {
        t: fmtNum(kmh) + " m/s",
        r: 3.6 * 3.6,
        fb: "That's the speed in km/h with the label changed. The computer read it as m/s, a speed 3.6 times too big, so it braked far too hard.",
      },
      {
        t: fmtNum(kmh / 3600) + " m/s",
        r: Math.pow(1 / 1000, 2),
        fb: "Dividing by 3600 changes hours to seconds, but the kilometers never became meters. Multiply by 1000 too.",
      },
    ];
    return {
      h0: H0,
      v0: v,
      choices: dedupe(ch),
      q: `The probe is falling at \\(${kmh}\\ \\text{km/h}\\) when its braking engine starts, ${H0} m above the ground. The landing computer only reads meters per second. What speed should mission control send?`,
      work: `\\begin{aligned}v&=${kmh}\\ \\tfrac{\\text{km}}{\\text{h}}\\times\\tfrac{1000\\ \\text{m}}{1\\ \\text{km}}\\times\\tfrac{1\\ \\text{h}}{3600\\ \\text{s}}\\\\&=${fmtNum(v, true)}\\ \\text{m/s}\\end{aligned}`,
    };
  }
  if (k === 1) {
    const v = pickOne([20, 30, 40]),
      h = pickOne([150, 250, 300]),
      a = (v * v) / (2 * h);
    const ch = [
      { t: "\\(a = \\dfrac{v^2}{2h}\\)", plain: "a = v²/(2h)", ok: true, r: 1 },
      {
        t: "\\(a = \\dfrac{v}{2h}\\)",
        plain: "a = v/(2h)",
        r: 1 / v,
        fb: "Check the units: \\(\\frac{\\text{m/s}}{\\text{m}}=\\text{s}^{-1}\\). That isn't an acceleration, so the number the computer got was far too small.",
      },
      {
        t: "\\(a = \\dfrac{2h}{v^2}\\)",
        plain: "a = 2h/v²",
        r: (4 * h * h) / Math.pow(v, 4),
        fb: "Check the units: \\(\\frac{\\text{m}}{\\text{m}^2/\\text{s}^2}=\\text{s}^2/\\text{m}\\). The formula is upside down.",
      },
      {
        t: "\\(a = \\dfrac{v^2 h}{2}\\)",
        plain: "a = v²h/2",
        r: h * h,
        fb: "Check the units: \\(\\frac{\\text{m}^2}{\\text{s}^2}\\cdot\\text{m}=\\text{m}^3/\\text{s}^2\\). That isn't an acceleration, so the computer braked far too hard.",
      },
    ];
    return {
      h0: h,
      v0: v,
      choices: shuffle(ch),
      q: `The probe is falling at \\(${v}\\ \\text{m/s}\\) when its engine starts, \\(${h}\\ \\text{m}\\) above the ground. The computer needs a steady braking acceleration that stops the probe right at the ground. Which formula should it use? Check the units of each one.`,
      work: `\\begin{aligned}\\left[\\tfrac{v^2}{2h}\\right]&=\\tfrac{(\\text{m/s})^2}{\\text{m}}=\\tfrac{\\text{m}}{\\text{s}^2}\\\\a&=\\tfrac{(${v})^2}{2(${h})}=${fmtNum(a, true)}\\ \\text{m/s}^2\\end{aligned}`,
    };
  }
  const J = pickOne([1500, 2000, 2500, 3000]),
    N = J * 4.448;
  const ch = [
    { t: big(N) + " N·s", ok: true, r: 1 },
    {
      t: big(J) + " N·s",
      r: 1 / 4.448,
      fb: "That's the impulse in pound force seconds, sent as if it were newton seconds. It's 4.448 times too small. This is the real mistake that lost NASA's Mars Climate Orbiter in 1999.",
    },
    {
      t: big(J / 4.448) + " N·s",
      r: 1 / (4.448 * 4.448),
      fb: "Dividing goes the wrong way. A pound force is bigger than a newton, so the impulse in newton seconds is the bigger number.",
    },
    {
      t: big(J * 0.4536) + " N·s",
      r: 0.4536 / 4.448,
      fb: "0.4536 changes pounds of mass into kilograms. A pound force is a force, and 1 lbf = 4.448 N.",
    },
  ];
  return {
    h0: H0,
    v0: 50,
    choices: dedupe(ch),
    q: `Final approach. The engine team's software gives the braking impulse as \\(${bigT(J)}\\ \\text{lbf}\\cdot\\text{s}\\) (pound force seconds). The landing computer works only in newton seconds, and \\(1\\ \\text{lbf} = 4.448\\ \\text{N}\\). What should mission control send?`,
    work: `\\begin{aligned}&${bigT(J)}\\ \\text{lbf}\\cdot\\text{s}\\times\\tfrac{4.448\\ \\text{N}}{1\\ \\text{lbf}}\\\\&=${bigT(N)}\\ \\text{N}\\cdot\\text{s}\\end{aligned}`,
    after: `True story: in 1999 one team's software gave thruster impulses in pound force seconds while the navigation team expected newton seconds. NASA's Mars Climate Orbiter flew too close to Mars and was lost. <a href="https://science.nasa.gov/mission/mars-climate-orbiter/" target="_blank" rel="noopener">Read about the mission</a>.`,
  };
}
function probeAnimation(t, F, m) {
  const canvas = startCanvas();
  if (!canvas) return;
  const { ctx, W, H, col } = canvas;
  const top = 82,
    bot = H - 34;
  let maxY = F.top * 1.05;
  const steps = [25, 50, 100];
  const st = steps.find((s) => maxY / s <= 6) || 100;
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
    ctx.fillText(`${y} m`, 40, Y(y) - (y === 0 ? 9 : 0));
  }
  /* Mars ground with a few rocks */
  ctx.fillStyle = col("--petal-6");
  ctx.globalAlpha = 0.35;
  ctx.fillRect(0, bot, W, H - bot);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, bot);
  ctx.lineTo(W, bot);
  ctx.stroke();
  ctx.fillStyle = col("--petal-6");
  [
    [0.28, 3],
    [0.66, 4],
    [0.86, 6],
  ].forEach(([fx, r]) => {
    ctx.beginPath();
    ctx.arc(W * fx, bot + r * 0.6, r, Math.PI, 0);
    ctx.fill();
  });
  const px = W * 0.5,
    p = F.at(t),
    py = Y(p.y),
    flying = GAME.state === "flying",
    ended = t >= F.tEnd - 1e-9 && GAME.state !== "pick";
  /* where the burn starts */
  ctx.setLineDash([4, 5]);
  ctx.strokeStyle = col("--accent");
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(44, Y(F.h0));
  ctx.lineTo(W - 10, Y(F.h0));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = col("--accent");
  ctx.textAlign = "right";
  ctx.fillText("engine starts", W - 12, Y(F.h0) - 9);
  if (F.kind === "stall" && GAME.state !== "pick" && t >= F.tStop) {
    ctx.fillStyle = col("--bad");
    ctx.textAlign = "left";
    ctx.fillText(`stopped ${fmtNum(F.hs)} m up`, 50, Y(F.hs) - 10);
  }
  /* probe */
  if (p.burn && flying) {
    ctx.fillStyle = col("--petal-6");
    ctx.beginPath();
    ctx.moveTo(px - 7, py + 2);
    ctx.lineTo(px, py + 16 + Math.random() * 8);
    ctx.lineTo(px + 7, py + 2);
    ctx.fill();
  }
  const crashed = ended && F.kind !== "land";
  ctx.save();
  ctx.translate(px, py);
  if (crashed) ctx.rotate(0.5);
  ctx.strokeStyle = col("--ink");
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-8, -6);
  ctx.lineTo(-14, 0);
  ctx.moveTo(8, -6);
  ctx.lineTo(14, 0);
  ctx.stroke();
  ctx.lineWidth = 1.2;
  ctx.fillStyle = col("--petal-5");
  ctx.fillRect(-26, -19, 12, 7);
  ctx.strokeRect(-26, -19, 12, 7);
  ctx.fillRect(14, -19, 12, 7);
  ctx.strokeRect(14, -19, 12, 7);
  ctx.fillStyle = col("--card");
  ctx.fillRect(-10, -22, 20, 14);
  ctx.strokeRect(-10, -22, 20, 14);
  ctx.fillStyle = col("--petal-6");
  ctx.beginPath();
  ctx.moveTo(-12, -8);
  ctx.lineTo(12, -8);
  ctx.lineTo(9, -4);
  ctx.lineTo(-9, -4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  if (crashed) {
    ctx.fillStyle = col("--muted");
    ctx.globalAlpha = 0.45;
    [
      [-16, 6],
      [0, 9],
      [15, 7],
      [-6, 5],
      [9, 4],
    ].forEach(([dx, r]) => {
      ctx.beginPath();
      ctx.arc(px + dx, bot - r * 0.5, r, 0, 7);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }
  if (ended) {
    ctx.font = "bold 13px 'IBM Plex Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillStyle = col(F.kind === "land" ? "--good" : "--bad");
    ctx.fillText(F.kind === "land" ? "Touchdown" : "Crash", px, bot - 40);
    ctx.font = "11px 'IBM Plex Mono', monospace";
  }
  ctx.fillStyle = col("--ink");
  ctx.textAlign = "left";
  ctx.fillText(`t = ${t.toFixed(1)} s`, 12, 16);
  ctx.fillText(`height = ${p.y.toFixed(0)} m   speed = ${Math.abs(p.v).toFixed(1)} m/s`, 12, 32);
  if (GAME.pick != null && GAME.state !== "pick") {
    ctx.fillStyle = col("--accent");
    ctx.textAlign = "left";
    ctx.fillText(`sent: ${m.choices[GAME.pick].plain || m.choices[GAME.pick].t}`, 12, 48);
  }
}
TOYS.probe.game = {
  title: "Land it on Mars",
  intro:
    "The landing computer does exactly what it's told. Send it the right number and the probe touches down gently.",
  names: PROBE_MISSIONS,
  make: probeQuestions,
  ms: 3800,
  sim: (m) => probePhysics(m.v0, m.h0, m.choices[GAME.pick == null ? 0 : GAME.pick].r),
  draw: probeAnimation,
  outcome: (F) =>
    F.kind === "land"
      ? "The probe touched down at 0 m/s, safe on Mars."
      : F.kind === "crash"
        ? `The engine braked too gently, and the probe hit the ground at ${fmtNum(F.speed)} m/s.`
        : `The engine braked so hard that the probe stopped ${fmtNum(F.hs)} m up. The computer thought it had landed and shut the engine off, so the probe fell and hit at ${fmtNum(F.speed)} m/s.`,
  right: "Nice landing.",
  go: "Send the command",
  pickFirst: "Pick a number to send",
  again: "Land again with new numbers",
  cvLabel: "Probe landing",
  notReadyTitle: "Not ready to land yet",
  notReady: "Each plant in your garden that blooms adds a part to the probe. Bloom all seven to land it on Mars.",
};
