"use client";

import { useEffect, useRef } from "react";

export type Frame = {
  time: number;
  x: number;
  y: number;
  hover: number;
  width: number;
  height: number;
};

export type Settings = {
  speed: number;
  primary: string;
  accent: string;
};

export type Setup<T extends Settings> = (canvas: HTMLCanvasElement, gl: WebGL2RenderingContext) => {
  draw: (frame: Frame, settings: T) => void;
  dispose: () => void;
};

type Props<T extends Settings> = {
  setup: Setup<T>;
  settings: T;
  background: string;
  className?: string;
};

export function KineticStage<T extends Settings>({ setup, settings, background, className }: Props<T>) {
  const host = useRef<HTMLDivElement>(null);
  const current = useRef(settings);
  const refresh = useRef<(() => void) | null>(null);

  useEffect(() => {
    current.current = settings;
    refresh.current?.();
  }, [settings]);

  useEffect(() => {
    const root = host.current!;
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
    if (!gl) return;

    let renderer = setup(canvas, gl);
    Object.assign(canvas.style, { width: "100%", height: "100%", display: "block" });
    root.appendChild(canvas);
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const frame: Frame = { time: 0, x: 0, y: 0, hover: 0, width: 0, height: 0 };
    let x = 0, y = 0, hover = 0;
    let visible = false, dirty = true, pending = 0, last = 0, interval = 0;

    function schedule() {
      if (!visible || document.hidden || gl?.isContextLost()) {
        cancelAnimationFrame(pending);
        last = pending = 0;
      } else if (!pending && (dirty || !preference.matches)) {
        pending = requestAnimationFrame(render);
      }
    }

    function invalidate() {
      dirty = true;
      schedule();
    }

    function render(now: number) {
      pending = 0;
      // Limit work when many small previews are on screen together.
      if (!dirty && now - last < interval) {
        schedule();
        return;
      }
      const dt = last ? Math.min(0.064, (now - last) / 1000) : 0;
      last = now;
      dirty = false;
      if (preference.matches) {
        frame.x = frame.y = frame.hover = frame.time = 0;
      } else {
        const ease = 1 - Math.exp(-7 * dt);
        frame.x += (x - frame.x) * ease;
        frame.y += (y - frame.y) * ease;
        frame.hover += (hover - frame.hover) * ease;
        frame.time += dt * current.current.speed;
      }
      renderer.draw(frame, current.current);
      schedule();
    }

    function resize() {
      const w = Math.max(1, root.clientWidth), h = Math.max(1, root.clientHeight);
      const dpr = Math.min(devicePixelRatio, h < 330 ? 1.25 : 2, Math.sqrt(850000 / (w * h)));
      interval = h < 330 ? 31 : 15;
      frame.width = Math.max(1, Math.round(w * dpr));
      frame.height = Math.max(1, Math.round(h * dpr));
      invalidate();
    }

    function point(event: PointerEvent) {
      const rect = root.getBoundingClientRect();
      x = 2 * (event.clientX - rect.left) / rect.width - 1;
      y = 1 - 2 * (event.clientY - rect.top) / rect.height;
      hover = 1;
    }
    function leave() { x = y = hover = 0; }
    function lost(event: Event) {
      event.preventDefault();
      cancelAnimationFrame(pending);
      last = pending = 0;
    }
    function restored() {
      renderer.dispose();
      renderer = setup(canvas, gl!);
      invalidate();
    }
    const bounds = new ResizeObserver(resize);
    const viewport = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      invalidate();
    });
    refresh.current = invalidate;
    resize();
    bounds.observe(root);
    viewport.observe(root);
    preference.addEventListener("change", invalidate);
    document.addEventListener("visibilitychange", invalidate);
    root.addEventListener("pointermove", point);
    root.addEventListener("pointerdown", point);
    root.addEventListener("pointerleave", leave);
    root.addEventListener("pointercancel", leave);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    return () => {
      refresh.current = null;
      cancelAnimationFrame(pending);
      bounds.disconnect();
      viewport.disconnect();
      preference.removeEventListener("change", invalidate);
      document.removeEventListener("visibilitychange", invalidate);
      root.removeEventListener("pointermove", point);
      root.removeEventListener("pointerdown", point);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("pointercancel", leave);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      renderer.dispose();
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [setup]);

  return (
    <div ref={host} aria-hidden="true" className={className}
      style={{ width: "100%", height: "100%", aspectRatio: "1.6", overflow: "hidden", background }} />
  );
}
