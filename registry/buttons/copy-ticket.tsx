"use client";

// deps: React
import { useState } from "react";

interface CopyTicketProps {
  text?: string;
  label?: string;
  /** Ticket stock color in three- or six-digit hex. */
  paper?: string;
}

function ticketInk(paper: string) {
  const hex = paper.replace(/^#([\da-f])([\da-f])([\da-f])$/i, "#$1$1$2$2$3$3");
  if (!/^#[\da-f]{6}$/i.test(hex)) return "#171717";
  const [r, g, b] = [1, 3, 5].map(start => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#000" : "#fff";
}

export function CopyTicket({ text = "ORBIT-027", label = "Access code", paper = "#f1c979" }: CopyTicketProps = {}) {
  return <TicketFace key={text} text={text} label={label} paper={paper} />;
}

function TicketFace({ text, label, paper }: Required<CopyTicketProps>) {
  const [copies, setCopies] = useState(0);
  const [failed, setFailed] = useState(false);
  const [pending, setPending] = useState(false);

  async function copy() {
    if (pending) return;
    setPending(true);
    try {
      await navigator.clipboard.writeText(text);
      setFailed(false);
      setCopies(count => count + 1);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="w-full max-w-xs px-2 text-[#221e16]">
      <style>{`
        @keyframes orbit-ticket-feed {
          0% { transform: translateY(0) rotate(0); opacity: 1; }
          100% { transform: translateY(95%) rotate(-9deg); opacity: 0; }
        }
        .orbit-ticket-stub { display: none; }
        @media (prefers-reduced-motion: no-preference) {
          .orbit-ticket-stub { display: grid; animation: orbit-ticket-feed .48s ease-in both; }
        }
      `}</style>
      <button type="button" onClick={copy} aria-disabled={pending || !text}
        disabled={!text} aria-label={`Copy ${label}`}
        className="flex w-full items-stretch rounded-lg text-left shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:opacity-60"
        style={{ backgroundColor: paper, color: ticketInk(paper) }}>
        <span className="flex min-w-0 flex-1 flex-col gap-2 p-4">
          <span className="break-words font-mono text-xs uppercase tracking-wider">{label}</span>
          <span className="break-all font-mono text-xl font-bold leading-tight">{text || "—"}</span>
        </span>
        <span className="relative grid w-16 shrink-0 place-items-center overflow-hidden border-l-2 border-dashed border-current/40 font-mono text-xs font-semibold">
          {copies && !failed ? "Copied" : "Copy"}
          {copies > 0 && !failed && (
            <span key={copies} aria-hidden="true" className="orbit-ticket-stub pointer-events-none absolute inset-0 place-items-center" style={{ backgroundColor: paper }}>Copy</span>
          )}
        </span>
      </button>
      <p role="status" className={failed ? "mt-3 rounded bg-white p-2 text-xs text-black" : "sr-only"}>
        {failed ? "Clipboard unavailable. Select the text below to copy it." : copies ? `${label} copied.` : ""}
      </p>
      {failed && (
        <input readOnly aria-label={`${label} to copy manually`} value={text}
          onFocus={event => event.currentTarget.select()}
          className="mt-1 w-full rounded border border-zinc-400 bg-white px-2 py-1 font-mono text-sm text-black" />
      )}
    </div>
  );
}
