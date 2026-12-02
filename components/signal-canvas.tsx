"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

const REST = 0.58;
const LINES = 16;

/** Draws one frame: noise up to the gate, one clean line after it. */
function draw(canvas: HTMLCanvasElement, gateRatio: number, t: number, accent: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const pw = Math.round(w * dpr);
  const ph = Math.round(h * dpr);
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw;
    canvas.height = ph;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const gate = gateRatio * w;
  const mid = h / 2;
  const height = h * 0.17;
  const cycles = w < 640 ? 2.8 : 5.2;
  const k = (cycles * Math.PI * 2) / w;
  const clean = (x: number) => Math.sin(x * k - t * 1.1) * height;

  ctx.lineWidth = 1;
  for (let n = 0; n < LINES; n++) {
    ctx.beginPath();
    ctx.strokeStyle = `rgba(242,245,243,${0.16 + 0.035 * (n % 6)})`;
    for (let x = 0; x <= gate; x += 4) {
      const amp = Math.pow(1 - x / gate, 0.55);
      const noise =
        (Math.sin(x * (0.021 + n * 0.0031) + n * 4.1 + t * (0.5 + n * 0.07)) +
          Math.sin(x * (0.063 + n * 0.0047) - t * (0.9 + n * 0.05) + n) * 0.6 +
          Math.sin(x * 0.17 + n * 9 + t * 1.7) * 0.25) *
        h * 0.2 * amp;
      ctx.lineTo(x, mid + clean(x) * (1 - amp) + noise);
    }
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.25;
  for (let x = gate; x <= w + 4; x += 4) ctx.lineTo(x, mid + clean(x));
  ctx.stroke();

  ctx.fillStyle = "rgba(242,245,243,0.4)";
  ctx.fillRect(Math.round(gate), 16, 1, h - 32);
}

type SignalCanvasProps = {
  label: string;
  /** Shown until the canvas has drawn its first frame. */
  children: ReactNode;
};

export function SignalCanvas({ label, children }: SignalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stillRef = useRef<HTMLDivElement>(null);
  const progress = useRef({ time: 2, gate: REST });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const accent =
      getComputedStyle(document.documentElement).getPropertyValue("--color-signal").trim() || "#ffb224";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const state = progress.current;
    let target = state.gate;
    let frame = 0;
    let visible = true;
    let previous = 0;

    const tick = (ms: number) => {
      if (previous) state.time += Math.min(ms - previous, 100) / 1000;
      previous = ms;
      state.gate += (target - state.gate) * 0.06;
      draw(canvas, state.gate, state.time, accent);
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      draw(canvas, state.gate, state.time, accent);
      if (stillRef.current) stillRef.current.hidden = true;
      if (!paused && !reduced.matches && visible) frame = requestAnimationFrame(tick);
    };
    const onPointer = (e: PointerEvent) => {
      if (!hover.matches) return;
      target = Math.max(0.25, Math.min(0.85, e.clientX / window.innerWidth));
    };

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const sized = new ResizeObserver(sync);
    seen.observe(canvas);
    sized.observe(canvas);
    reduced.addEventListener("change", sync);
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      sized.disconnect();
      reduced.removeEventListener("change", sync);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [paused]);

  return (
    <>
      <div ref={stillRef}>{children}</div>
      <canvas ref={canvasRef} role="img" aria-label={label} className="absolute inset-0 block size-full" />
      <div className="wrap relative flex justify-end motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="min-h-11 text-sm text-muted transition-colors duration-200 hover:text-ink"
        >
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </div>
    </>
  );
}
