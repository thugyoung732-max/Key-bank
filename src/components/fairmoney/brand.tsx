import React from "react";
import { cn } from "@/lib/utils";

type BrandMarkProps = { className?: string; showWord?: boolean; tone?: "ink" | "light" };

function KeySymbol({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 100" role="img" aria-label="Key Bank red key logo" className={className} xmlns="http://www.w3.org/2000/svg">
      <g fill="#e30613">
        <circle cx="43" cy="28" r="27" />
        <circle cx="66" cy="50" r="27" />
        <circle cx="43" cy="72" r="27" />
        <circle cx="20" cy="50" r="27" />
        <rect x="48" y="37" width="154" height="27" rx="13.5" />
        <rect x="150" y="54" width="22" height="35" />
        <rect x="183" y="54" width="19" height="35" />
      </g>
      <g fill="white">
        <circle cx="43" cy="39" r="11" />
        <circle cx="54" cy="50" r="11" />
        <circle cx="43" cy="61" r="11" />
        <circle cx="32" cy="50" r="11" />
      </g>
    </svg>
  );
}

export function BrandMark({ className, showWord = true, tone = "ink" }: BrandMarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <KeySymbol className="h-9 w-[78px] shrink-0" />
      {showWord ? <span className={cn("font-display text-[14px] font-bold uppercase leading-none tracking-[0.1em]", tone === "ink" ? "text-foreground" : "text-white")}>Key Bank</span> : null}
    </span>
  );
}
