'use client';

import { useEffect, useRef } from 'react';
import { clamp01, easeInOut, easeOut, lerp, runScene, seeded } from './scene';

// Calm: the sun rises behind quiet ridges, each drawn line by line, and shimmers in the water below.
const LAYERS = [
  { seed: 11, base: 0.02, amp: 0.3, wave: 2.1, fill: [205, 211, 245], ink: 0.3 },
  { seed: 29, base: 0.03, amp: 0.235, wave: 2.9, fill: [184, 193, 240], ink: 0.36 },
  { seed: 47, base: 0.025, amp: 0.165, wave: 3.7, fill: [158, 169, 232], ink: 0.42 },
  { seed: 83, base: 0.01, amp: 0.095, wave: 4.8, fill: [128, 141, 219], ink: 0.5 },
];
const CONTOURS = 9;

function ridgeShape(seed: number, wave: number) {
  const random = seeded(seed * 991);
  const points = Array.from({ length: 96 }, random);
  const noise = (v: number) => {
    const i = Math.floor(v);
    return lerp(points[i % 96], points[(i + 1) % 96], easeInOut(v - i));
  };
  return (p: number) => {
    const v = (p + 0.5) * wave * 1.6;
    const height = noise(v) * 0.64 + noise(v * 2.3 + 11) * 0.27 + noise(v * 5.1 + 31) * 0.09;
    return Math.pow(height, 1.7) * 1.45;
  };
}

interface DawnSceneProps {
  // Where the sun stops: 0 is the waterline, 1 is high in the sky
  sunHeight?: number;
  className?: string;
}

export default function DawnScene({ sunHeight = 1, className = '' }: DawnSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const shapes = LAYERS.map((l) => ridgeShape(l.seed, l.wave));
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouse.tx = e.clientX / window.innerWidth - 0.5;
      mouse.ty = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('pointermove', onMove);

    const stop = runScene(canvas, {
      frame(ctx, w, h, t, dt) {
        const k = dt ? 1 - Math.exp(-dt * 2.5) : 0;
        mouse.x += (mouse.tx - mouse.x) * k;
        mouse.y += (mouse.ty - mouse.y) * k;

        const wide = w >= 1024;
        const water = h * 0.8;
        const scale = wide ? 1 : 0.72;
        const spread = Math.min(1, Math.max(0.55, w / 1300));
        const scrolled = Math.max(0, -canvas.getBoundingClientRect().top) / h;

        // Sun
        const radius = Math.min(w * 0.19, h * 0.125);
        const sunX = w * (wide ? 0.77 : 0.62) - mouse.x * 14;
        const rest = water - h * 0.4 * scale * sunHeight;
        const sunY = lerp(water + radius, rest, easeOut((t - 0.9) / 4.2)) + Math.sin(t * 0.4) * 3 + scrolled * h * 0.3;

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, w, water);
        ctx.clip();
        const halo = ctx.createRadialGradient(sunX, sunY, radius * 0.6, sunX, sunY, radius * 4);
        halo.addColorStop(0, 'rgba(240, 160, 205, 0.5)');
        halo.addColorStop(0.45, 'rgba(206, 176, 244, 0.24)');
        halo.addColorStop(1, 'rgba(206, 190, 250, 0)');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, w, water);
        const disc = ctx.createLinearGradient(sunX, sunY - radius, sunX + radius * 0.3, sunY + radius);
        disc.addColorStop(0, '#ffe3e0');
        disc.addColorStop(0.45, '#f3a9cf');
        disc.addColorStop(1, '#a88cf0');
        ctx.fillStyle = disc;
        ctx.beginPath();
        ctx.arc(sunX, sunY, radius, 0, Math.PI * 2);
        ctx.fill();

        // Three birds crossing now and then
        const flight = ((t + 21) % 30) / 13;
        if (flight < 1 && sunHeight > 0.5) {
          ctx.strokeStyle = 'rgba(62, 72, 140, 0.55)';
          ctx.lineWidth = 1.3;
          [[0, 0], [-26, 11], [-44, -5]].forEach(([ox, oy], i) => {
            const bx = lerp(w * 0.44, w * 1.06, flight) + ox;
            const by = water - h * 0.46 * scale - flight * h * 0.07 + oy + Math.sin(t + i) * 3;
            const flap = Math.sin(t * 5 + i * 1.4) * 3.2;
            ctx.beginPath();
            ctx.moveTo(bx - 8, by - flap);
            ctx.quadraticCurveTo(bx - 3, by - 2.5, bx, by);
            ctx.quadraticCurveTo(bx + 3, by - 2.5, bx + 8, by - flap);
            ctx.stroke();
          });
        }

        // Ridges, far to near
        LAYERS.forEach((layer, n) => {
          const drawn = easeInOut((t - 0.25 - n * 0.35) / 2.6);
          if (!drawn) return;
          const shift = mouse.x * (n + 1) * -9;
          const lift = scrolled * h * (0.16 - n * 0.045);
          const top = (x: number) => {
            const p = (x - shift) / w;
            const lean = wide ? 0.42 + 0.58 * easeInOut((p - 0.12) / 0.6) : 0.85;
            return water - h * layer.base - h * layer.amp * scale * lean * (0.25 + shapes[n](p * spread) * 0.95) + lift;
          };
          const edge = w * drawn;

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(-10, water + 2);
          for (let x = -10; x <= w + 12; x += 10) ctx.lineTo(x, top(x));
          ctx.lineTo(w + 12, water + 2);
          ctx.closePath();
          const body = ctx.createLinearGradient(0, water - h * layer.amp * scale, 0, water);
          const [r, g, b] = layer.fill;
          body.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.94 * clamp01(drawn * 1.6)})`);
          body.addColorStop(1, `rgba(238, 236, 252, ${0.96 * clamp01(drawn * 1.6)})`);
          ctx.fillStyle = body;
          ctx.fill();
          ctx.clip();

          // The lines that follow each ridge, like the contours on a hiking map
          for (let j = 0; j < CONTOURS; j++) {
            const gap = j * (7 + j * 1.5) * (h / 900 + 0.25) * 0.8;
            ctx.strokeStyle = `rgba(74, 84, 176, ${layer.ink * (j ? 0.72 * (1 - j / CONTOURS) : 1)})`;
            ctx.lineWidth = j ? 0.9 : 1.5;
            ctx.beginPath();
            for (let x = -10; x <= edge; x += 10) {
              ctx.lineTo(x, top(x) + gap * (0.85 + 0.15 * Math.sin(x * 0.004 + j)) + Math.sin(x * 0.007 + t * 0.55 + j * 0.8 + n) * j * 0.55);
            }
            ctx.stroke();
          }
          ctx.restore();
        });
        ctx.restore();

        // Water
        const arrive = easeInOut((t - 0.8) / 2.6);
        const surface = ctx.createLinearGradient(0, water, 0, h);
        surface.addColorStop(0, `rgba(190, 199, 244, ${0.85 * arrive})`);
        surface.addColorStop(1, 'rgba(247, 247, 252, 0)');
        ctx.fillStyle = surface;
        ctx.fillRect(0, water, w, h - water);
        ctx.lineCap = 'round';
        for (let i = 0; i < 17; i++) {
          const depth = i / 17;
          const y = water + 5 + Math.pow(depth, 1.35) * (h - water) * 0.95;
          const fade = (1 - depth) * arrive;
          // Light ripples across the lake
          ctx.strokeStyle = `rgba(92, 104, 196, ${0.2 * fade})`;
          ctx.lineWidth = 1;
          for (let n = 0; n < 4; n++) {
            const cx = ((i * 0.371 + n * 0.27 + Math.sin(t * 0.07 + i) * 0.03) % 1) * w;
            const half = (30 + ((i * 37 + n * 53) % 70)) * (0.7 + 0.3 * Math.sin(t * 0.6 + i + n));
            ctx.beginPath();
            ctx.moveTo(cx - half, y);
            ctx.lineTo(cx + half, y);
            ctx.stroke();
          }
          // The sun's path on the water
          const half = radius * (1.05 - depth * 0.45) * (0.72 + 0.28 * Math.sin(t * 1.1 + i * 1.9));
          const sway = Math.sin(t * 0.8 + i * 1.3) * (3 + depth * 12);
          ctx.strokeStyle = `rgba(${Math.round(lerp(246, 172, depth))}, ${Math.round(lerp(160, 140, depth))}, ${Math.round(lerp(200, 240, depth))}, ${0.85 * fade})`;
          ctx.lineWidth = 2 + depth * 3.5;
          ctx.beginPath();
          ctx.moveTo(sunX + sway - half, y);
          ctx.lineTo(sunX + sway + half, y);
          ctx.stroke();
        }
      },
    });
    return () => {
      stop();
      window.removeEventListener('pointermove', onMove);
    };
  }, [sunHeight]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block size-full pointer-events-none ${className}`} />;
}
