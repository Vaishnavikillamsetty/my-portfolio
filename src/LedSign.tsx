import { useEffect, useRef } from "react";
import { prefersStill } from "./motion";

/** 5x7 dot-matrix letters. Each number is one column, with the top dot in the lowest bit. */
const FONT: Record<string, number[]> = {
  A: [126, 17, 17, 17, 126], B: [127, 73, 73, 73, 54], C: [62, 65, 65, 65, 34], D: [127, 65, 65, 34, 28],
  E: [127, 73, 73, 73, 65], F: [127, 9, 9, 9, 1], G: [62, 65, 73, 73, 122], H: [127, 8, 8, 8, 127],
  I: [0, 65, 127, 65, 0], J: [32, 64, 65, 63, 1], K: [127, 8, 20, 34, 65], L: [127, 64, 64, 64, 64],
  M: [127, 2, 12, 2, 127], N: [127, 4, 8, 16, 127], O: [62, 65, 65, 65, 62], P: [127, 9, 9, 9, 6],
  Q: [62, 65, 81, 33, 94], R: [127, 9, 25, 41, 70], S: [70, 73, 73, 73, 49], T: [1, 1, 127, 1, 1],
  U: [63, 64, 64, 64, 63], V: [31, 32, 64, 32, 31], W: [63, 64, 56, 64, 63], X: [99, 20, 8, 20, 99],
  Y: [7, 8, 112, 8, 7], Z: [97, 81, 73, 69, 67], "0": [62, 81, 73, 69, 62], "1": [0, 66, 127, 64, 0],
  "2": [66, 97, 81, 73, 70], "3": [33, 65, 69, 75, 49], "4": [24, 20, 18, 127, 16], "5": [39, 69, 69, 69, 57],
  "6": [60, 74, 73, 73, 48], "7": [1, 113, 9, 5, 3], "8": [54, 73, 73, 73, 54], "9": [6, 73, 73, 41, 30],
  " ": [0, 0, 0], "-": [8, 8, 8, 8, 8], ".": [0, 96, 96, 0], "!": [0, 95, 0], "?": [2, 1, 81, 9, 6],
  "+": [8, 8, 62, 8, 8], "/": [32, 16, 8, 4, 2], "'": [0, 7, 0], ",": [0, 80, 48, 0], ":": [0, 54, 0], "&": [54, 73, 85, 34, 80]
};

const toColumns = (text: string) =>
  [...text.toUpperCase()].flatMap((letter) => [...(FONT[letter] ?? FONT[" "]), 0]);

export interface LedLine {
  text: string;
  color: string;
  /** Dots per second. Without it the line stays in the centre. */
  scroll?: number;
}

/**
 * A working LED matrix board drawn on a canvas. Dots swell and change colour around the pointer,
 * and a wave crosses the board now and then. It stops when it is off screen.
 */
export function LedSign({ lines, columns, rows, waveColor, className = "" }: {
  lines: LedLine[]; columns: number; rows?: number; waveColor: string; className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = JSON.stringify(lines);

  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d")!;
    const still = prefersStill();
    const content = (JSON.parse(key) as LedLine[]).map((line) => ({ ...line, dots: toColumns(line.text) }));
    let cols = columns, pitch = 10, rowCount = 0, glow = new Float32Array(0), unlit: HTMLCanvasElement | null = null;
    let frame = 0, last = 0, clock = 0, visible = false;
    const pointer = { x: -99, y: -99, power: 0 };
    let wave = { x: columns / 2, y: 0, age: 9 };

    const resize = () => {
      const width = canvas.clientWidth, height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      // Use more, smaller dots when the board is too short for all of its lines
      cols = Math.max(columns, Math.ceil((width * (content.length * 10 + 1)) / height));
      pitch = width / cols;
      rowCount = Math.floor(height / pitch);
      glow = new Float32Array(cols * rowCount);
      unlit = document.createElement("canvas");
      unlit.width = canvas.width;
      unlit.height = canvas.height;
      const base = unlit.getContext("2d")!;
      base.scale(ratio, ratio);
      base.fillStyle = "rgba(255,255,255,0.075)";
      base.beginPath();
      for (let y = 0; y < rowCount; y++) for (let x = 0; x < cols; x++) {
        const cx = (x + 0.5) * pitch, cy = (y + 0.5) * pitch;
        base.moveTo(cx + pitch * 0.3, cy);
        base.arc(cx, cy, pitch * 0.3, 0, 7);
      }
      base.fill();
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (still || !visible) draw(0);
    };

    const draw = (delta: number) => {
      clock += delta;
      wave.age += delta;
      pointer.power *= Math.pow(0.12, delta);
      context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      if (unlit) context.drawImage(unlit, 0, 0, canvas.clientWidth, canvas.clientHeight);

      const blockRows = content.length * 7 + (content.length - 1) * 3;
      const top = Math.max(0, Math.round((rowCount - blockRows) / 2));
      const boot = still ? 1e3 : clock * cols * 1.1;
      const paths = new Map<string, Path2D>();

      for (let y = 0; y < rowCount; y++) {
        const index = Math.floor((y - top) / 10), bit = (y - top) - index * 10;
        const line = bit < 7 ? content[index] : undefined;
        for (let x = 0; x < cols; x++) {
          let on = false;
          if (line) {
            const size = line.dots.length;
            if (line.scroll) {
              const loop = size + cols * 0.4;
              const at = Math.floor((x + clock * line.scroll) % loop);
              on = at < size && !!(line.dots[at] >> bit & 1);
            } else {
              const at = x - Math.round((cols - size + 1) / 2);
              on = at >= 0 && at < size && !!(line.dots[at] >> bit & 1);
            }
          }
          if (x > boot) on = false;
          const edge = !still && Math.abs(x - boot) < 1.5;
          const fromWave = Math.hypot(x - wave.x, y - wave.y) - wave.age * 34;
          const waveGlow = Math.abs(fromWave) < 2.4 ? 0.75 * Math.max(0, 1 - wave.age / 2.6) : 0;
          const near = pointer.power * Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 6);
          const target = Math.max(on ? 1 : 0, edge ? 1 : 0, waveGlow, near);
          const i = y * cols + x;
          glow[i] = still ? target : target > glow[i] ? glow[i] + (target - glow[i]) * 0.5 : line?.scroll ? 0 : glow[i] * Math.pow(0.02, delta);
          if (glow[i] < 0.06) continue;
          const accent = near > 0.25 || waveGlow > 0.15 || !line || (!on && !line.scroll);
          const level = Math.ceil(glow[i] * 4) / 4;
          const style = `${accent ? waveColor : line!.color}|${level}`;
          let path = paths.get(style);
          if (!path) paths.set(style, (path = new Path2D()));
          const radius = pitch * (0.24 + 0.16 * level + near * 0.12);
          const cx = (x + 0.5) * pitch, cy = (y + 0.5) * pitch;
          path.moveTo(cx + radius, cy);
          path.arc(cx, cy, radius, 0, 7);
        }
      }
      paths.forEach((path, style) => {
        const [color, level] = style.split("|");
        context.globalAlpha = Number(level);
        context.fillStyle = color;
        context.fill(path);
      });
      context.globalAlpha = 1;
      if (wave.age > 6) wave = { x: Math.random() * cols, y: Math.random() * rowCount, age: 0 };
    };

    const tick = (time: number) => {
      draw(Math.min(0.05, (time - last) / 1000));
      last = time;
      frame = requestAnimationFrame(tick);
    };
    const play = (next: boolean) => {
      visible = next;
      cancelAnimationFrame(frame);
      if (next && !still) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const locate = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - box.left) / pitch;
      pointer.y = (event.clientY - box.top) / pitch;
    };
    const move = (event: PointerEvent) => { locate(event); pointer.power = 1; };
    const press = (event: PointerEvent) => { locate(event); wave = { x: pointer.x, y: pointer.y, age: 0 }; };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const screen = new IntersectionObserver(([entry]) => play(entry.isIntersecting));
    screen.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", press);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      screen.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", press);
    };
  }, [key, columns, waveColor]);

  return <canvas ref={ref} aria-hidden className={`block w-full ${className}`} style={rows ? { aspectRatio: `${columns} / ${rows}` } : undefined} />;
}
