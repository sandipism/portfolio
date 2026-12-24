// Runs step(dt, now) every frame while `el` is on screen and the tab is
// visible. Returns a stop function. dt is seconds, capped after pauses.
export function runLoop(el, step) {
  let raf = 0, last = 0, onScreen = false;
  const frame = (now) => {
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    step(dt, now);
    raf = requestAnimationFrame(frame);
  };
  const sync = () => {
    const run = onScreen && !document.hidden;
    if (run && !raf) { last = 0; raf = requestAnimationFrame(frame); }
    if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); });
  io.observe(el);
  document.addEventListener("visibilitychange", sync);
  return () => { io.disconnect(); document.removeEventListener("visibilitychange", sync); cancelAnimationFrame(raf); };
}

export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
