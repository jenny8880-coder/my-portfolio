'use client';

import { useEffect, useRef } from 'react';
import type { ThemeId } from '@/lib/context/personalization-context';
import { easeOut, runScene } from './scene';

// Quiet lines behind the opening screens. Pointing at an answer only warms or cools
// their colour a little, as a small clue of the theme behind it.
type RGB = [number, number, number];
const STRANDS = 30;
const FROM: RGB = [92, 99, 216];
const TO: RGB = [214, 120, 178];
const HINTS: Record<ThemeId, RGB> = {
  calm: [110, 150, 235],
  focused: [150, 112, 72],
  vibrant: [240, 96, 64],
};
const HINT_STRENGTH = 0.4;

export default function LineField({ hint }: { hint: ThemeId | null }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hintRef = useRef(hint);

  useEffect(() => {
    hintRef.current = hint;
  }, [hint]);

  useEffect(() => {
    if (!canvasRef.current) return;
    let tint: RGB = HINTS.calm;
    let strength = 0;

    return runScene(canvasRef.current, {
      frame(ctx, w, h, t, dt) {
        const k = dt ? 1 - Math.exp(-dt * 3) : 0;
        const goal = hintRef.current;
        strength += ((goal ? HINT_STRENGTH : 0) - strength) * k;
        if (goal) tint = tint.map((c, n) => c + (HINTS[goal][n] - c) * k) as RGB;

        const step = Math.max(8, w / 150);
        ctx.lineCap = 'round';
        ctx.lineWidth = 1.1;
        for (let i = 0; i < STRANDS; i++) {
          const drawn = easeOut((t - i * 0.03) / 1.8);
          if (!drawn) continue;
          const u = i / (STRANDS - 1);
          const color = FROM.map((c, n) => {
            const own = c + (TO[n] - c) * u;
            return Math.round(own + (tint[n] - own) * strength);
          });
          ctx.strokeStyle = `rgba(${color.join()}, 0.42)`;
          ctx.beginPath();
          for (let x = -step; x <= w * drawn + step; x += step) {
            const p = x / w;
            ctx.lineTo(x, h * 0.5 + Math.sin(p * 4 + t * 0.32) * h * 0.1 + (u * 2 - 1) * h * 0.34 * Math.sin(p * 3.6 + t * 0.24 + 0.6));
          }
          ctx.stroke();
        }
      },
    });
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="line-field absolute inset-0 size-full pointer-events-none" />;
}
