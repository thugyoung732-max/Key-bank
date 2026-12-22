import React from "react";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  showWord?: boolean;
  tone?: "ink" | "light";
};

/** KEY BANK's keyhole mark and wordmark. */
export function BrandMark({ className, showWord = true, tone = "ink" }: BrandMarkProps) {
  const text = tone === "ink" ? "text-foreground" : "text-white";
  const plate = tone === "ink" ? "bg-fm-ink" : "bg-white/10";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className={cn("grid h-9 w-9 place-items-center rounded-[12px] shadow-[0_7px_20px_-9px_rgba(8,26,53,0.75)]", plate)}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
          <circle cx="12" cy="8" r="4.1" stroke="#e7bd63" strokeWidth="2" />
          <path d="M12 12.2v7.1m0-2.5h3m-3-2.5h2" stroke="#e7bd63" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {showWord ? (
        <span className={cn("font-display text-[14px] font-bold uppercase leading-none tracking-[0.1em]", text)}>
          Key Bank
        </span>
      ) : null}
    </span>
  );
}
