'use client';

import { useEffect, useRef } from 'react';
import { clamp01, easeInOut, easeOut, lerp, runScene, seeded } from './scene';

// Focused: a field of needles starts as noise, then snaps into order. The ordered needles
// draw a solid form, one after the other: a lit sphere, a cube, a target.
const HOLD = 7; // seconds per form
const REACH = 190; // how far the pointer pulls

interface Needle {
  x: number;
  y: number;
  angle: number;
  speed: number;
  size: number; // 0..1, length of the needle
  glow: number; // 0..1, quiet grey to full bronze
  noise: number;
}
interface Target {
  angle: number;
  size: number;
  glow: number;
}

type Form = (dx: number, dy: number, t: number) => Target | null;

// dx and dy are measured from the middle of the form, where 1 is its radius
const sphere: Form = (dx, dy, t) => {
  const d = dx * dx + dy * dy;
  if (d > 1) return null;
  const light = t * 0.5;
  const shade = dx * Math.cos(light) * 0.75 + dy * Math.sin(light) * 0.75 + Math.sqrt(1 - d) * 0.66;
  const lit = clamp01(shade);
  return { angle: light + Math.PI / 2, size: 0.42 + lit * 0.62, glow: 0.3 + lit * 0.75 };
};
const cube: Form = (dx, dy) => {
  const x = Math.abs(dx);
  if (x > 0.87 || Math.abs(dy) > 1 - x * 0.577) return null;
  if (dy < -x * 0.577 + 0 && dy > -1 + x * 0.577) return { angle: 0, size: 1, glow: 1 };
  return dx < 0 ? { angle: Math.PI / 6, size: 0.8, glow: 0.62 } : { angle: -Math.PI / 6, size: 0.5, glow: 0.34 };
};
const target: Form = (dx, dy, t) => {
  const d = Math.hypot(dx, dy);
  if (d > 1) return null;
  const ring = 0.5 + 0.5 * Math.cos(d * Math.PI * 6 - t * 1.3);
  return { angle: Math.atan2(dy, dx) + Math.PI / 2, size: 0.2 + ring * 0.8, glow: 0.18 + ring * 0.82 };
};
const FORMS = [sphere, cube, target];

export default function NeedleField({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let needles: Needle[] = [];
    let gap = 30;
    const mouse = { x: -9999, y: -9999, pull: 0, on: false };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const box = canvas.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
      mouse.on = mouse.y > 0 && mouse.y < box.height;
    };
    const onLeave = () => (mouse.on = false);
    window.addEventListener('pointermove', onMove);
    document.documentElement.addEventListener('pointerleave', onLeave);

    const aim = (n: Needle, w: number, h: number, t: number): Target => {
      const wide = w >= 1024;
      const radius = wide ? Math.min(w * 0.215, h * 0.37) : Math.min(w * 0.4, h * 0.2);
      const cx = w * (wide ? 0.755 : 0.5);
      const cy = h * (wide ? 0.5 : 0.775);
      const dx = (n.x - cx) / radius;
      const dy = (n.y - cy) / radius;
      // Each form opens from its middle as a wave
      const clock = Math.max(0, t - 1.1);
      const wave = clamp01(((clock % HOLD) - Math.hypot(dx, dy) * 0.55) * 20);
      const index = Math.floor(clock / HOLD);
      const form = FORMS[(wave ? index : Math.max(0, index - 1)) % FORMS.length];
      const calm = Math.sin(n.x * 0.003 + t * 0.25) * 0.35 + Math.sin(n.y * 0.004 - t * 0.2) * 0.35;
      return form(dx, dy, t) ?? { angle: calm, size: 0.3, glow: 0 };
    };

    const stop = runScene(canvas, {
      resize(w, h) {
        gap = w >= 1024 ? 25 : 17;
        const random = seeded(7);
        needles = [];
        const cols = Math.ceil(w / gap);
        const rows = Math.ceil(h / gap);
        const ox = (w - (cols - 1) * gap) / 2;
        const oy = (h - (rows - 1) * gap) / 2;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const noise = random();
            needles.push({ x: ox + c * gap, y: oy + r * gap, angle: noise * Math.PI * 4, speed: 0, size: 0.25 + random() * 0.5, glow: random() * 0.35, noise });
          }
        }
      },
      settle() {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        for (const n of needles) Object.assign(n, aim(n, w, h, 3));
      },
      frame(ctx, w, h, t, dt) {
        mouse.pull += ((mouse.on ? 1 : 0) - mouse.pull) * (1 - Math.exp(-dt * 6));
        const shown = dt ? easeOut(t / 0.9) : 1;
        const wide = w >= 1024;
        ctx.lineCap = 'round';
        for (const n of needles) {
          if (dt) {
            if (t < 0.9 + n.noise * 0.35) {
              // Noise
              n.angle += Math.sin(t * 9 + n.noise * 40) * dt * 9;
            } else {
              const goal = aim(n, w, h, t);
              if (mouse.pull > 0.01) {
                const mx = mouse.x - n.x;
                const my = mouse.y - n.y;
                const near = easeInOut(1 - Math.hypot(mx, my) / REACH) * mouse.pull;
                if (near > 0.02) {
                  const turn = Math.atan2(Math.sin(2 * (Math.atan2(my, mx) - goal.angle)), Math.cos(2 * (Math.atan2(my, mx) - goal.angle))) / 2;
                  goal.angle += turn * near;
                  goal.size = lerp(goal.size, 0.95, near);
                  goal.glow = Math.max(goal.glow, near * 0.9);
                }
              }
              // A needle looks the same turned half way round, so it takes the short way
              const turn = Math.atan2(Math.sin(2 * (goal.angle - n.angle)), Math.cos(2 * (goal.angle - n.angle))) / 2;
              n.speed += (turn * 95 - n.speed * 13) * dt;
              n.angle += n.speed * dt;
              const k = 1 - Math.exp(-dt * 7);
              n.size += (goal.size - n.size) * k;
              n.glow += (goal.glow - n.glow) * k;
            }
          }
          const half = (gap * 0.44 * n.size + 0.6) * shown;
          const quiet = wide ? 0.13 : 0.1;
          const c = Math.cos(n.angle) * half;
          const s = Math.sin(n.angle) * half;
          ctx.strokeStyle = `rgba(${Math.round(lerp(255, 222, n.glow))}, ${Math.round(lerp(244, 172, n.glow))}, ${Math.round(lerp(230, 122, n.glow))}, ${lerp(quiet, 1, n.glow) * shown})`;
          ctx.lineWidth = 1 + n.glow * 1.1;
          ctx.beginPath();
          ctx.moveTo(n.x - c, n.y - s);
          ctx.lineTo(n.x + c, n.y + s);
          ctx.stroke();
        }
      },
    });
    return () => {
      stop();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block size-full pointer-events-none ${className}`} />;
}
