'use client';

import { useEffect, useRef } from 'react';
import { clamp01, easeInOut, easeOut, lerp, runScene, seeded } from './scene';

// Vibrant: Jenny's quarter-circle tiles, drawn as lines. Side by side they join into long
// ribbons. When a tile turns, the ribbons find a new way through, and glow where it happens.
// Streaks of light keep travelling along them.
type RGB = [number, number, number];
interface Look {
  lines: RGB[]; // colours that drift slowly across the field
  strength: number;
  glow: RGB;
  lights: RGB[];
}
const LOOKS: Record<'night' | 'coral', Look> = {
  night: {
    lines: [[104, 112, 255], [176, 92, 240], [236, 88, 170]],
    strength: 0.62,
    glow: [255, 138, 102],
    lights: [[255, 138, 102], [255, 196, 92], [255, 112, 176]],
  },
  coral: {
    lines: [[196, 52, 62], [170, 40, 110], [214, 70, 40]],
    strength: 0.75,
    glow: [255, 244, 236],
    lights: [[255, 244, 236], [255, 214, 120], [255, 244, 236]],
  },
};
const RADII = [0.3, 0.4, 0.5, 0.6, 0.7];
const TURN_TIME = 0.9;
const WAVE_EVERY = 3.6;
const LIGHT_SPEED = 2.1; // tiles per second
const LIGHT_TAIL = 2.6; // tiles
const LIGHT_LIFE = 16; // tiles
const PIECES = 7;

interface Tile {
  x: number;
  y: number;
  side: number; // how many quarter turns it has made
  turned: number; // seconds since the last turn started
  glow: number;
  luck: number;
  wave: number; // last wave that reached this tile
}
interface Wave {
  id: number;
  x: number;
  y: number;
  start: number;
  strong: boolean;
}

// One tile's worth of a light's path
interface Step {
  tile: Tile;
  cx: number;
  cy: number;
  from: number;
  to: number;
}
interface Light {
  color: RGB;
  steps: Step[];
  first: number; // how many steps were already dropped from the front
  head: number;
  wait: number;
  exit: number;
}

// Sides of a tile: 0 top, 1 right, 2 bottom, 3 left. Where a ribbon leaves, by where it came in.
const WAY_OUT = [[3, 2, 1, 0], [1, 0, 3, 2]];
const SIDE = [[0, -1], [1, 0], [0, 1], [-1, 0]];

const blend = (colors: RGB[], k: number): RGB => {
  const v = (((k % 1) + 1) % 1) * colors.length;
  const a = colors[Math.floor(v) % colors.length];
  const b = colors[(Math.floor(v) + 1) % colors.length];
  return a.map((c, n) => lerp(c, b[n], easeInOut(v % 1))) as RGB;
};

export default function RibbonField({ look = 'night', className = '' }: { look?: keyof typeof LOOKS; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const area = canvas?.parentElement;
    if (!canvas || !area) return;
    let tiles: Tile[] = [];
    const { lines, strength, glow: glowColor, lights: lightColors } = LOOKS[look];
    let lights: Light[] = [];
    let size = 120;
    let cols = 0;
    let rows = 0;
    let now = 0;
    let lastTile: Tile | undefined;
    let waves: Wave[] = [];
    let waveId = 0;
    let nextWave = 3;
    const random = seeded(77);

    const turn = (tile: Tile, glow: number) => {
      tile.glow = Math.max(tile.glow, glow);
      // A tile stays put while a light is passing through it
      if (tile.turned < TURN_TIME || lights.some((light) => light.steps.some((step) => step.tile === tile))) return;
      tile.side += 1;
      tile.turned = 0;
    };
    const stepInto = (light: Light, tile: Tile, side: number) => {
      const out = WAY_OUT[tile.side % 2][side];
      // The ribbon bends around the corner between the two sides
      const ux = SIDE[side][0] + SIDE[out][0];
      const uy = SIDE[side][1] + SIDE[out][1];
      const cx = tile.x + (ux * size) / 2;
      const cy = tile.y + (uy * size) / 2;
      const from = Math.atan2(tile.y + (SIDE[side][1] * size) / 2 - cy, tile.x + (SIDE[side][0] * size) / 2 - cx);
      const to = Math.atan2(tile.y + (SIDE[out][1] * size) / 2 - cy, tile.x + (SIDE[out][0] * size) / 2 - cx);
      light.steps.push({ tile, cx, cy, from, to: from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) });
      light.exit = out;
    };
    const launch = (light: Light) => {
      light.steps = [];
      light.first = 0;
      light.head = 0;
      const tile = tiles[Math.floor(random() * tiles.length)];
      if (tile.turned < TURN_TIME) light.wait = 0.2;
      else stepInto(light, tile, Math.floor(random() * 4));
    };
    const travel = (light: Light, dt: number) => {
      if (light.wait > 0) {
        light.wait -= dt;
        if (light.wait <= 0) launch(light);
        return;
      }
      light.head += dt * LIGHT_SPEED;
      const end = light.first + light.steps.length;
      if (light.head >= end && end < LIGHT_LIFE) {
        const last = light.steps[light.steps.length - 1];
        const index = tiles.indexOf(last.tile);
        const col = (index % cols) + SIDE[light.exit][0];
        const row = Math.floor(index / cols) + SIDE[light.exit][1];
        const next = col >= 0 && col < cols && row >= 0 && row < rows ? tiles[row * cols + col] : undefined;
        // At the edge, or at a tile that is still turning, the light runs out
        if (next && next.turned >= TURN_TIME) stepInto(light, next, (light.exit + 2) % 4);
      }
      while (light.steps.length && light.first + 1 < light.head - LIGHT_TAIL) {
        light.steps.shift();
        light.first += 1;
      }
      if (!light.steps.length || light.head - LIGHT_TAIL > light.first + light.steps.length) light.wait = 0.3 + random() * 1.2;
    };
    const drawLight = (ctx: CanvasRenderingContext2D, light: Light) => {
      if (light.wait > 0) return;
      light.steps.forEach((step, i) => {
        for (let p = 0; p < PIECES; p++) {
          const a = p / PIECES;
          const b = Math.min((p + 1) / PIECES, light.head - light.first - i);
          if (b <= a) break;
          const bright = 1 - (light.head - light.first - i - b) / LIGHT_TAIL;
          if (bright <= 0) continue;
          ctx.strokeStyle = `rgba(${light.color.join()}, ${bright * bright})`;
          ctx.lineWidth = 1.4 + bright * 2;
          ctx.beginPath();
          const start = lerp(step.from, step.to, a);
          const end = lerp(step.from, step.to, b);
          for (const r of RADII) {
            ctx.moveTo(step.cx + Math.cos(start) * r * size, step.cy + Math.sin(start) * r * size);
            ctx.arc(step.cx, step.cy, r * size, start, end, end < start);
          }
          ctx.stroke();
        }
      });
    };
    const at = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      return { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const { x, y } = at(e);
      const tile = tiles.find((t) => Math.abs(t.x - x) <= size / 2 && Math.abs(t.y - y) <= size / 2);
      if (tile && tile !== lastTile) turn(tile, 1);
      lastTile = tile;
    };
    const onDown = (e: PointerEvent) => {
      waves.push({ id: ++waveId, ...at(e), start: now, strong: true });
    };
    area.addEventListener('pointermove', onMove);
    area.addEventListener('pointerdown', onDown);

    const stop = runScene(canvas, {
      resize(w, h) {
        size = w >= 1024 ? Math.max(112, w / 11) : Math.max(76, w / 5);
        cols = Math.ceil(w / size) + 1;
        rows = Math.ceil(h / size) + 1;
        const layout = seeded(90210733);
        tiles = Array.from({ length: cols * rows }, (_, i) => ({
          x: (i % cols) * size + size * 0.25,
          y: Math.floor(i / cols) * size + size * 0.3,
          side: layout() > 0.5 ? 1 : 0,
          turned: TURN_TIME,
          glow: 0,
          luck: layout(),
          wave: 0,
        }));
        const count = Math.max(2, Math.min(7, Math.round(tiles.length / 14)));
        lights = Array.from({ length: count }, (_, i) => ({ color: lightColors[i % lightColors.length], steps: [], first: 0, head: 0, exit: 0, wait: 1.2 + i * 0.45 }));
      },
      frame(ctx, w, h, t, dt) {
        now = t;
        const reach = Math.hypot(w, h);
        if (dt && t > nextWave) {
          nextWave = t + WAVE_EVERY;
          waves.push({ id: ++waveId, x: random() * w, y: random() * h, start: t, strong: false });
        }
        waves = waves.filter((wave) => t - wave.start < 3);

        ctx.lineCap = 'butt';
        for (const tile of tiles) {
          for (const wave of waves) {
            if (wave.id <= tile.wave) continue;
            const front = ((t - wave.start) / 2.2) * reach;
            if (Math.hypot(tile.x - wave.x, tile.y - wave.y) > front) continue;
            tile.wave = wave.id;
            if (tile.luck > (wave.strong ? 0.5 : 0.76)) turn(tile, wave.strong ? 0.9 : 0.55);
          }
          tile.turned += dt;
          tile.glow *= Math.exp(-dt * 0.85);

          const grow = dt ? easeOut((t - ((tile.x + tile.y) / (w + h)) * 1.1) / 1.2) : 1;
          if (!grow) continue;
          const angle = (tile.side - 1 + easeInOut(tile.turned / TURN_TIME)) * (Math.PI / 2);
          const half = size / 2;
          const glow = clamp01(tile.glow);
          ctx.save();
          ctx.translate(tile.x, tile.y);
          ctx.rotate(angle);
          const base = blend(lines, (tile.x / w) * 0.45 + (tile.y / h) * 0.3 - t * 0.035);
          const color = base.map((c, n) => Math.round(lerp(c, glowColor[n], glow)));
          ctx.strokeStyle = `rgba(${color.join()}, ${lerp(strength, 1, glow)})`;
          ctx.lineWidth = lerp(1.5, 2.6, glow);
          ctx.beginPath();
          for (const r of RADII) {
            const radius = r * size;
            ctx.moveTo(-half + radius, -half);
            ctx.arc(-half, -half, radius, 0, (Math.PI / 2) * grow);
            ctx.moveTo(half - radius, half);
            ctx.arc(half, half, radius, Math.PI, Math.PI + (Math.PI / 2) * grow);
          }
          ctx.stroke();
          ctx.restore();
        }
        for (const light of lights) {
          if (dt) travel(light, dt);
          drawLight(ctx, light);
        }
      },
    });
    return () => {
      stop();
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerdown', onDown);
    };
  }, [look]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`absolute inset-0 size-full pointer-events-none ${className}`} />;
}
