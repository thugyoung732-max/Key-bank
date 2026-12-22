import React from "react";
import { ImageResponse } from "next/og";

/** KEY BANK's navy and gold identity. */
export const BRAND = {
  ink: "#081a35",
  plate: "#10284a",
  green: "#2f67dc",
  greenBright: "#4d8cff",
  lime: "#e7bd63",
} as const;

export function MarkIcon({ size }: { size: number }) {
  const unit = size / 64;
  return (
    <div style={{
      width: "100%", height: "100%", display: "flex", alignItems: "center",
      justifyContent: "center", borderRadius: 14 * unit,
      background: `linear-gradient(145deg, ${BRAND.plate} 0%, ${BRAND.ink} 100%)`,
    }}>
      <svg width={39 * unit} height={39 * unit} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4.1" stroke={BRAND.lime} strokeWidth="2" />
        <path d="M12 12.2v7.1m0-2.5h3m-3-2.5h2" stroke={BRAND.lime} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function markIconResponse(size: number): ImageResponse {
  return new ImageResponse(<MarkIcon size={size} />, { width: size, height: size });
}

export function buildIco(frames: Array<{ size: number; png: Uint8Array }>): Uint8Array {
  const headerSize = 6 + 16 * frames.length;
  const totalBytes = frames.reduce((sum, frame) => sum + frame.png.byteLength, headerSize);
  const file = new Uint8Array(totalBytes);
  const view = new DataView(file.buffer);
  view.setUint16(0, 0, true);
  view.setUint16(2, 1, true);
  view.setUint16(4, frames.length, true);
  let offset = headerSize;
  frames.forEach((frame, index) => {
    const entry = 6 + 16 * index;
    file[entry] = frame.size >= 256 ? 0 : frame.size;
    file[entry + 1] = frame.size >= 256 ? 0 : frame.size;
    file[entry + 2] = 0;
    file[entry + 3] = 0;
    view.setUint16(entry + 4, 1, true);
    view.setUint16(entry + 6, 32, true);
    view.setUint32(entry + 8, frame.png.byteLength, true);
    view.setUint32(entry + 12, offset, true);
    file.set(frame.png, offset);
    offset += frame.png.byteLength;
  });
  return file;
}
