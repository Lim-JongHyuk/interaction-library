"use client";

import { useEffect, useRef, useState } from "react";

interface FieldProps {
  fragment: string;
  accent: string;
  speed: number;
  scale: number;
}

export function FieldCanvas({ fragment, accent, speed, scale }: FieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const settings = useRef({ accent, speed, scale });
  const repaint = useRef<() => void>(() => {});
  const [generation, setGeneration] = useState(0);

  useEffect(() => {
    settings.current = { accent, speed, scale };
    repaint.current();
  }, [accent, speed, scale]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { alpha: true, antialias: false, depth: false });
    if (!canvas || !gl) return;

    const program = gl.createProgram();
    if (!program) return;
    const sources = [
      [gl.VERTEX_SHADER, "attribute vec2 vertex; void main(){ gl_Position=vec4(vertex,0.,1.); }"],
      [
        gl.FRAGMENT_SHADER,
        `precision mediump float;
        uniform vec2 resolution, pointer;
        uniform vec3 ink;
        uniform float time, scale;
        ${fragment}
        void main() {
          vec2 p = (gl_FragCoord.xy - resolution * .5) / resolution.y;
          gl_FragColor = vec4(field(p * scale, time), 1.);
        }`,
      ],
    ] as const;
    for (const [kind, source] of sources) {
      const shader = gl.createShader(kind);
      if (!shader) continue;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const vertex = gl.getAttribLocation(program, "vertex");
    gl.enableVertexAttribArray(vertex);
    gl.vertexAttribPointer(vertex, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const locations = {
      resolution: uniform("resolution"),
      pointer: uniform("pointer"),
      ink: uniform("ink"),
      scale: uniform("scale"),
      time: uniform("time"),
    };
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      frame = 0,
      last = 0,
      elapsed = 2.4;
    let pointerX = 0,
      pointerY = 0;

    function draw(now: number) {
      if (!gl || !canvas || gl.isContextLost()) return;
      frame = 0;
      const { accent, speed, scale } = settings.current;
      if (last && !motion.matches) elapsed += Math.min(now - last, 80) * 0.001 * speed;
      last = now;
      const color = parseInt(
        accent.replace("#", "").replace(/^([\da-f])([\da-f])([\da-f])$/i, "$1$1$2$2$3$3"),
        16,
      );
      gl.uniform3f(
        locations.ink,
        ((color >> 16) & 255) / 255,
        ((color >> 8) & 255) / 255,
        (color & 255) / 255,
      );
      gl.uniform2f(locations.resolution, canvas.width, canvas.height);
      gl.uniform2f(locations.pointer, motion.matches ? 0 : pointerX, motion.matches ? 0 : pointerY);
      gl.uniform1f(locations.scale, scale);
      gl.uniform1f(locations.time, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(draw);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      last = 0;
      if (!document.hidden) draw(performance.now());
    }
    repaint.current = refresh;
    const resize = new ResizeObserver(() => {
      const dpr = Math.min(devicePixelRatio, 1.5, 1400 / Math.max(1, canvas.clientWidth));
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      refresh();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    function move(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width - 0.5;
      pointerY = 0.5 - (event.clientY - rect.top) / rect.height;
    }
    function leave() {
      pointerX = 0;
      pointerY = 0;
    }
    function lost(event: Event) {
      event.preventDefault();
      cancelAnimationFrame(frame);
    }
    function restored() {
      setGeneration((value) => value + 1);
    }
    resize.observe(canvas);
    visibility.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    motion.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      repaint.current = () => {};
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      motion.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [fragment, generation]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block h-full min-h-44 w-full rounded-[inherit]"
      style={{ background: `radial-gradient(ellipse at 30% 65%, ${accent}, #101027 68%)` }}
    />
  );
}
