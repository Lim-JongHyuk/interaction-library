"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";

interface PanelResizeHandleProps {
  onResize: (delta: number) => void;
  className?: string;
  label: string;
  value: number;
  min: number;
  max: number;
}

export function PanelResizeHandle({ onResize, className, label, value, min, max }: PanelResizeHandleProps) {
  const previousX = useRef(0);

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={`${value} pixels`}
      tabIndex={0}
      className={cn("group absolute z-30 hidden w-2 cursor-col-resize touch-none select-none lg:block", className)}
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        previousX.current = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId);
        event.preventDefault();
        event.currentTarget.focus({ preventScroll: true });
      }}
      onPointerMove={(event) => {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
        onResize(event.clientX - previousX.current);
        previousX.current = event.clientX;
      }}
      onKeyDown={(event) => {
        const deltas: Record<string, number> = { ArrowLeft: -16, ArrowRight: 16, Home: min - value, End: max - value };
        if (!Object.hasOwn(deltas, event.key)) return;
        event.preventDefault();
        onResize(deltas[event.key]);
      }}
    >
      <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-transparent transition-colors group-hover:bg-accent group-focus-visible:bg-accent" />
    </div>
  );
}
