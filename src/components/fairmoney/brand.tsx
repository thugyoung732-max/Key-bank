import React from 'react';

import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  /** Render the wordmark next to the glyph. */
  showWord?: boolean;
  tone?: "ink" | "light";
};

/**
 * KEY BANK mark: a clean key symbol representing secure access.
 */
export function BrandMark({ className, showWord = true, tone = "ink" }: BrandMarkProps) {
  const text = tone === "ink" ? "text-foreground" : "text-white";
  const plate = tone === "ink" ? "bg-[#0b1d35]" : "bg-white/10";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "grid h-9 w-9 place-items-center rounded-[11px] shadow-[0_6px_18px_-8px_rgba(7,24,20,0.7)]",
          plate,
        )}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
          <circle cx="7.5" cy="9" r="4.2" stroke="#36d6cf" strokeWidth="2"/>
          <path d="M11 12l8 8m-3-3 2-2m-5-1 2-2" stroke="#f5c76b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </span>
      {showWord ? (
        <span
          className={cn(
            "font-display text-[13.5px] font-bold uppercase leading-none tracking-[0.06em]",
            text,
          )}
        >
          Key Bank
        </span>
      ) : null}
    </span>
  );
}
