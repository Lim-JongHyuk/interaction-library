"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export function CopyButton({ text, label, className }: { text: string; label?: string; className?: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);

  return (
    <button
      type="button"
      aria-label={label ? `Copy ${label}` : undefined}
      onClick={async () => {
        clearTimeout(timeout.current);
        try {
          await navigator.clipboard.writeText(text);
          setStatus("copied");
          timeout.current = setTimeout(() => setStatus("idle"), 1600);
        } catch {
          setStatus("failed");
        }
      }}
      className={cn(
        "rounded-md border border-border px-2.5 py-1 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
        className
      )}
    >
      <span aria-live="polite">{status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "Copy"}</span>
    </button>
  );
}
