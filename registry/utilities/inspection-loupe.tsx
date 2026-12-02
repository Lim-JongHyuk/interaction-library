"use client";

// deps: React
import { useId, useState, type KeyboardEvent, type PointerEvent } from "react";

interface InspectionLoupeProps {
  magnification?: number;
  radius?: number;
  rim?: string;
  src?: string;
  alt?: string;
}

const width = 420, height = 218;
const home = { x: 261, y: 110 };
const bound = (n: number, max: number) => Math.min(max, Math.max(0, n));

function coil(angle: number, fraction = 1) {
  const r = fraction * 85 * Math.exp(.22 * (angle - .7));
  return [239 + 1.25 * r * Math.cos(angle), 101 + r * Math.sin(angle)];
}
function point(angle: number, fraction: number) {
  return coil(angle, fraction).map(n => n.toFixed(2)).join(" ");
}
function spiral(fraction: number) {
  return Array.from({ length: 168 }, (_, i) =>
    (i ? "L" : "M") + point(-9.3 + 10 * i / 167, fraction)).join(" ");
}
const shell = [1, .975, .948, .90, .83, .74, .63, .52, .41, .33].map(spiral);
const chambers = Array.from({ length: 41 }, (_, i) => {
  const a = -9.3 + i * .25;
  return `M${point(a, 1)} Q${point(a - .42, .65)} ${point(a, Math.exp(-2 * Math.PI * .22))}`;
});

export function InspectionLoupe({ magnification = 2.6, radius = 49, rim = "#cf6543", src, alt = "Ammonite shell engraving" }: InspectionLoupeProps = {}) {
  const id = useId();
  const [focus, setFocus] = useState(home);
  const r = Math.max(14, Math.min(height / 2 - 5, radius));
  const lensX = Math.max(r + 3, Math.min(width - r - 3, focus.x));
  const lensY = Math.max(r + 3, Math.min(height - r - 3, focus.y));

  function inspect(event: PointerEvent<SVGSVGElement>) {
    const matrix = event.currentTarget.getScreenCTM();
    if (!matrix || !event.isPrimary) return;
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    setFocus({ x: bound(p.x, width), y: bound(p.y, height) });
  }
  function nudge(event: KeyboardEvent<HTMLDivElement>) {
    const keys: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (event.key === "Home") { event.preventDefault(); setFocus(home); return; }
    const offset = keys[event.key];
    if (!offset) return;
    event.preventDefault();
    const step = event.shiftKey ? 18 : 5;
    setFocus(p => ({ x: bound(p.x + offset[0] * step, width), y: bound(p.y + offset[1] * step, height) }));
  }

  return (
    <div tabIndex={0} role="group" aria-label={alt} aria-describedby={id + "-help"} onKeyDown={nudge}
      className="w-full max-w-lg overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current">
      <span id={id + "-help"} className="sr-only">Move the lens with the pointer or arrow keys. Hold Shift for larger steps. Home centres the lens on the specimen.</span>
      <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`} className="block w-full cursor-crosshair touch-pan-y" onPointerDown={inspect} onPointerMove={inspect}>
        <defs>
          <pattern id={id + "-hatch"} width="3" height="3" patternUnits="userSpaceOnUse">
            <path d="m-1 1 2-2M0 3l3-3m-1 4 2-2" stroke="#314e51" strokeWidth=".48" opacity=".36" />
          </pattern>
          <g id={id + "-plate"}>
            <rect width={width} height={height} fill="#e9e1c5" />
            {src ? <image href={src} width={width} height={height} preserveAspectRatio="xMidYMid meet" /> : <>
              <rect x="12" y="12" width="396" height="194" fill={`url(#${id}-hatch)`} stroke="#365554" />
              <rect x="18" y="18" width="384" height="182" fill="#efe7cb" stroke="#365554" strokeWidth=".65" />
              <path d="M34 54h80M34 161h80" stroke="#59726a" />
              <g fill="#294b48">
                <text x="34" y="44" fontFamily="monospace" fontSize="10" letterSpacing="1.5">PLATE 01</text>
                <text x="34" y="130" fontFamily="Georgia, serif" fontStyle="italic" fontSize="24">Ammonite</text>
                <text x="35" y="149" fontFamily="monospace" fontSize="9">Shell section</text>
              </g>
              <g fill="none" stroke="#2c514c">
                {shell.map((path, i) => <path key={i} d={path} strokeWidth={i === 0 ? 1.8 : .45} />)}
                {chambers.map((path, i) => <path key={i} d={path} strokeWidth={i % 4 === 0 ? 1.15 : .7} />)}
              </g>
              <path d="M299 178h70m-70-3v6m35-6v6m35-6v6" fill="none" stroke="#2c514c" />
            </>}
          </g>
          <clipPath id={id + "-glass"}><circle cx={lensX} cy={lensY} r={r} /></clipPath>
        </defs>
        <use href={`#${id}-plate`} />
        <circle cx={lensX + 1} cy={lensY + 3} r={r + 2} fill="#18251d" opacity=".3" />
        <g clipPath={`url(#${id}-glass)`}>
          <rect width={width} height={height} fill="#e9e1c5" />
          <use href={`#${id}-plate`} transform={`translate(${lensX} ${lensY}) scale(${Math.max(1, magnification)}) translate(${-focus.x} ${-focus.y})`} />
        </g>
        <g transform={`translate(${lensX} ${lensY})`} fill="none">
          <circle r={r + 1} stroke="#343b36" strokeWidth="4" />
          <circle r={r + 1} stroke={rim} strokeWidth="2" />
          <path d={`M${-r + 3} 0h6M${r - 3} 0h-6M0 ${-r + 3}v6M0 ${r - 3}v-6`} stroke="#393b34" />
        </g>
      </svg>
    </div>
  );
}
