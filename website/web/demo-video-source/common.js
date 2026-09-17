// Shared helpers for deterministic, seekable animations.
// Every visual state is a pure function of t (seconds), so frames can be captured one by one.
window.clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
window.ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2); // easeInOutCubic
window.easeOut = (x) => 1 - Math.pow(1 - x, 3);
window.prog = (t, a, b) => clamp((t - a) / (b - a));
// piecewise keyframes: [[t, value], ...] with eased interpolation (numbers or [x,y] arrays)
window.kf = (t, frames, fn = ease) => {
  if (t <= frames[0][0]) return frames[0][1];
  for (let i = 1; i < frames.length; i++) {
    const [t1, v1] = frames[i];
    const [t0, v0] = frames[i - 1];
    if (t <= t1) {
      const p = fn((t - t0) / (t1 - t0 || 1));
      return Array.isArray(v0) ? v0.map((x, k) => x + (v1[k] - x) * p) : v0 + (v1 - v0) * p;
    }
  }
  return frames[frames.length - 1][1];
};
window.$ = (s) => document.querySelector(s);
window.$$ = (s) => Array.from(document.querySelectorAll(s));
window.center = (el, dx = 0, dy = 0) => {
  const r = el.getBoundingClientRect();
  return [r.left + r.width / 2 + dx, r.top + r.height / 2 + dy];
};
window.reveal = (el, p, dy = 14, dx = 0) => {
  el.style.opacity = p;
  el.style.transform = `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px)`;
};
window.money = (v) => '$' + Math.round(v).toLocaleString('en-US');
window.CURSOR_SVG = `<svg viewBox="0 0 26 32" width="26" height="32"><path d="M2 2 L2 26 L8.5 20 L13 30 L17 28.2 L12.6 18.6 L21 18.6 Z" fill="#F3F1EC" stroke="#131210" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
window.placeCursor = (t, pts, clicks = []) => {
  const [x, y] = kf(t, pts);
  const c = $('.cursor');
  let s = 1;
  for (const ct of clicks) s -= 0.18 * Math.max(0, 1 - Math.abs(t - ct) / 0.12);
  c.style.transform = `translate(${x - 3}px, ${y - 2}px) scale(${s})`;
  const ring = $('.ring');
  let ro = 0, rs = 0.4;
  for (const ct of clicks) {
    const p = (t - ct) / 0.6;
    if (p >= 0 && p <= 1) { ro = 1 - p; rs = 0.4 + p * 1.2; }
  }
  ring.style.left = x + 'px'; ring.style.top = y + 'px';
  ring.style.opacity = ro; ring.style.transform = `scale(${rs})`;
};
window.loopFade = (t, dur) => {
  $('.fade').style.opacity = Math.max(1 - prog(t, 0, 0.7), prog(t, dur - 0.7, dur));
};
