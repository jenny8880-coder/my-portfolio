// Small runner shared by the animated backgrounds. It keeps the canvas sharp, pauses it
// when it is off screen, and shows one still, finished picture to people who ask for less motion.
export interface Scene {
  resize?(w: number, h: number): void;
  // t: seconds since the scene started, dt: seconds since the last frame
  frame(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, dt: number): void;
  // Jump to the finished state, for reduced motion
  settle?(): void;
}

const STILL_TIME = 30;

export function runScene(canvas: HTMLCanvasElement, scene: Scene): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let w = 0;
  let h = 0;
  let raf = 0;
  let last = 0;
  let t = 0;
  let onScreen = true;

  const draw = (dt: number) => {
    ctx.clearRect(0, 0, w, h);
    scene.frame(ctx, w, h, t, dt);
  };
  const tick = (now: number) => {
    const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 0;
    last = now;
    t += dt;
    draw(dt);
    raf = requestAnimationFrame(tick);
  };
  const update = () => {
    cancelAnimationFrame(raf);
    last = 0;
    if (!w || !h) return;
    if (motion.matches) {
      t = STILL_TIME;
      scene.settle?.();
      draw(0);
    } else if (onScreen) {
      raf = requestAnimationFrame(tick);
    }
  };
  const fit = () => {
    const nw = canvas.clientWidth;
    const nh = canvas.clientHeight;
    if (nw === w && nh === h) return;
    w = nw;
    h = nh;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (!w || !h) return;
    scene.resize?.(w, h);
    draw(0);
    update();
  };

  const size = new ResizeObserver(fit);
  const view = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  });
  size.observe(canvas);
  view.observe(canvas);
  motion.addEventListener('change', update);
  fit();

  return () => {
    cancelAnimationFrame(raf);
    size.disconnect();
    view.disconnect();
    motion.removeEventListener('change', update);
  };
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const easeOut = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);
export const easeInOut = (v: number) => {
  const c = clamp01(v);
  return c * c * (3 - 2 * c);
};

// Repeatable random numbers, so a scene looks the same on every visit
export function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
