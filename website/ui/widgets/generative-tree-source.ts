// Standalone HTML document for the GenerativeTree background.
//
// The original 21st.dev component imports this file but does not ship it, so this
// is a clean-room rewrite. generative-tree.tsx patches it with plain string
// replacements, so the following lines must stay byte-for-byte identical and appear
// exactly once each:
//
//   let GROWTH_SPEED_BASE = 0.006;
//   const HOLD_DURATION = 400;
//   const PARTICLE_COUNT = 50;
//   const _pad = parseFloat(new URLSearchParams(location.search).get('p')) || 1;
//   "function frame(time) {\n    // Decay shake"
//   b.growthProgress = Math.min(1, b.growthProgress + b.growthSpeed);
//   holdTimer++;  fadeTimer++;  waitTimer++;
//   "  createTree();\n  requestAnimationFrame(frame);"
//
// Colours are Vartha brass and cream. The canvas is transparent; the host page
// sets the background colour.

export const generativeTreeSource = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Generative Tree</title>
<style>
html, body { margin: 0; height: 100%; background: #1a1917; overflow: hidden; }
canvas { display: block; width: 100%; height: 100%; cursor: pointer; }
.label { position: fixed; left: 16px; bottom: 12px; font: 11px/1 ui-monospace, monospace; letter-spacing: .08em; text-transform: uppercase; color: rgba(243, 241, 236, .35); }
</style>
</head>
<body>
<canvas id="tree"></canvas>
<div class="label">generative tree / click to shake</div>
<script>
(function () {
  const canvas = document.getElementById('tree');
  const ctx = canvas.getContext('2d');
  let W = 0;
  let H = 0;
  let DPR = 1;

  let GROWTH_SPEED_BASE = 0.006;
  const HOLD_DURATION = 400;
  const PARTICLE_COUNT = 50;
  const FADE_DURATION = 90;
  const WAIT_DURATION = 30;
  const MAX_DEPTH = 9;
  const _pad = parseFloat(new URLSearchParams(location.search).get('p')) || 1;

  // Vartha palette: warm bone trunk, brass tips, cream motes.
  const TRUNK = [214, 200, 172];
  const TIP = [225, 173, 102];
  const MOTE = [243, 241, 236];
  const TIP_CSS = 'rgb(' + TIP.join(',') + ')';
  const MOTE_CSS = 'rgb(' + MOTE.join(',') + ')';

  let branches = [];
  let particles = [];
  let phase = 'grow';
  let holdTimer = 0;
  let fadeTimer = 0;
  let waitTimer = 0;
  let alpha = 1;
  let shake = 0;
  let seed = 7;
  let unit = 1;

  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }
  function range(a, b) { return a + (b - a) * rand(); }
  function mix(a, b, t) {
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * t) + ',' + Math.round(a[1] + (b[1] - a[1]) * t) + ',' + Math.round(a[2] + (b[2] - a[2]) * t) + ')';
  }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(W * DPR));
    canvas.height = Math.max(1, Math.floor(H * DPR));
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  function addBranch(parent, relAngle, length, depth) {
    const b = {
      parent: parent,
      relAngle: relAngle,
      length: length,
      depth: depth,
      width: Math.max(0.6, (MAX_DEPTH - depth + 1) * 1.15 * unit),
      growthProgress: 0,
      growthSpeed: GROWTH_SPEED_BASE * range(0.8, 1.3) * (1 + depth * 0.08),
      sway: range(0, Math.PI * 2),
      x1: 0, y1: 0, x2: 0, y2: 0, angle: 0,
      leaf: false
    };
    branches.push(b);
    return b;
  }

  function createTree() {
    seed = Math.floor(Math.random() * 2147483646) + 1;
    branches = [];
    const scale = 1 / _pad;
    const trunk = Math.min(H * 0.19, W * 0.19) * scale;
    unit = Math.max(0.55, Math.min(1.4, trunk / 170));
    const root = addBranch(null, -Math.PI / 2 + range(-0.05, 0.05), trunk, 0);
    const queue = [root];
    while (queue.length) {
      const p = queue.shift();
      if (p.depth >= MAX_DEPTH) { p.leaf = true; continue; }
      const roll = rand();
      const count = p.depth < 2 ? 2 : roll < 0.12 ? 1 : roll < 0.88 ? 2 : 3;
      const spread = range(0.32, 0.55);
      for (let i = 0; i < count; i++) {
        const t = count === 1 ? 0 : i / (count - 1) - 0.5;
        const rel = t * spread * 2 + range(-0.12, 0.12);
        const len = p.length * range(0.68, 0.8);
        queue.push(addBranch(p, rel, len, p.depth + 1));
      }
    }
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(makeParticle(true));
    phase = 'grow';
    holdTimer = 0;
    fadeTimer = 0;
    waitTimer = 0;
    alpha = 1;
  }

  function makeParticle(anywhere) {
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : H + 10,
      r: 0.6 + Math.random() * 1.6,
      vy: 0.15 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.15,
      tw: Math.random() * Math.PI * 2,
      warm: Math.random() < 0.45
    };
  }

  function layout(time) {
    const baseX = W / 2;
    const baseY = H * 0.94;
    for (let i = 0; i < branches.length; i++) {
      const b = branches[i];
      const wind = Math.sin(time * 0.0006 + b.sway) * 0.012 * b.depth;
      const jolt = shake * Math.sin(time * 0.02 + b.sway) * 0.06 * (b.depth + 1);
      if (b.parent) {
        b.x1 = b.parent.x2;
        b.y1 = b.parent.y2;
        b.angle = b.parent.angle + b.relAngle + wind + jolt;
      } else {
        b.x1 = baseX;
        b.y1 = baseY;
        b.angle = b.relAngle + wind * 0.3 + jolt * 0.3;
      }
      const len = b.length * b.growthProgress;
      b.x2 = b.x1 + Math.cos(b.angle) * len;
      b.y2 = b.y1 + Math.sin(b.angle) * len;
    }
  }

  function draw(time) {
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    for (let i = 0; i < branches.length; i++) {
      const b = branches[i];
      if (b.growthProgress <= 0) continue;
      const t = b.depth / MAX_DEPTH;
      ctx.globalAlpha = alpha * (0.95 - t * 0.35);
      ctx.strokeStyle = mix(TRUNK, TIP, t);
      ctx.lineWidth = b.width;
      ctx.beginPath();
      ctx.moveTo(b.x1, b.y1);
      ctx.lineTo(b.x2, b.y2);
      ctx.stroke();
      if (b.leaf && b.growthProgress >= 1) {
        const pulse = 0.6 + 0.4 * Math.sin(time * 0.002 + b.sway);
        ctx.globalAlpha = alpha * 0.85 * pulse;
        ctx.fillStyle = mix(TIP, MOTE, 0.15);
        ctx.beginPath();
        ctx.arc(b.x2, b.y2, 1.4 + pulse * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y -= p.vy;
      p.x += p.vx + Math.sin(time * 0.001 + p.tw) * 0.1;
      if (p.y < -10) particles[i] = makeParticle(false);
      ctx.globalAlpha = alpha * (0.25 + 0.35 * (0.5 + 0.5 * Math.sin(time * 0.003 + p.tw)));
      ctx.fillStyle = p.warm ? TIP_CSS : MOTE_CSS;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function frame(time) {
    // Decay shake
    shake *= 0.94;
    if (shake < 0.001) shake = 0;

    if (phase === 'grow') {
      let growing = false;
      for (let i = 0; i < branches.length; i++) {
        const b = branches[i];
        if (b.growthProgress >= 1) continue;
        if (b.parent && b.parent.growthProgress < 1) continue;
        b.growthProgress = Math.min(1, b.growthProgress + b.growthSpeed);
        growing = true;
      }
      if (!growing) phase = 'hold';
    } else if (phase === 'hold') {
      holdTimer++;
      if (holdTimer >= HOLD_DURATION) phase = 'fade';
    } else if (phase === 'fade') {
      fadeTimer++;
      alpha = Math.max(0, 1 - fadeTimer / FADE_DURATION);
      if (fadeTimer >= FADE_DURATION) phase = 'wait';
    } else if (phase === 'wait') {
      waitTimer++;
      if (waitTimer >= WAIT_DURATION) {
        createTree();
      }
    }

    layout(time);
    draw(time);
    requestAnimationFrame(frame);
  }

  canvas.addEventListener('pointerdown', function () { shake = 1; });
  window.addEventListener('resize', function () {
    resize();
    if (W > 0 && H > 0) createTree();
  });

  resize();
  createTree();
  requestAnimationFrame(frame);
})();
</script>
</body>
</html>`;
