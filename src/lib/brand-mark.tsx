import React from "react";
import { ImageResponse } from "next/og";

/** KEY BANK identity: the red key mark from the supplied logo. */
export const BRAND = {
  ink: "#1b1112",
  plate: "#ffffff",
  green: "#e30613",
  greenBright: "#f21b28",
  lime: "#e30613",
} as const;

export function MarkIcon({ size }: { size: number }) {
  const unit = size / 220;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff" }}>
      <svg width={220 * unit} height={100 * unit} viewBox="0 0 220 100" fill="none">
        <g fill="#e30613">
          <circle cx="43" cy="28" r="27" /><circle cx="66" cy="50" r="27" /><circle cx="43" cy="72" r="27" /><circle cx="20" cy="50" r="27" />
          <rect x="48" y="37" width="154" height="27" rx="13.5" /><rect x="150" y="54" width="22" height="35" /><rect x="183" y="54" width="19" height="35" />
        </g>
        <g fill="#fff"><circle cx="43" cy="39" r="11" /><circle cx="54" cy="50" r="11" /><circle cx="43" cy="61" r="11" /><circle cx="32" cy="50" r="11" /></g>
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
  view.setUint16(0, 0, true); view.setUint16(2, 1, true); view.setUint16(4, frames.length, true);
  let offset = headerSize;
  frames.forEach((frame, index) => {
    const entry = 6 + 16 * index;
    file[entry] = frame.size >= 256 ? 0 : frame.size; file[entry + 1] = frame.size >= 256 ? 0 : frame.size;
    view.setUint16(entry + 4, 1, true); view.setUint16(entry + 6, 32, true);
    view.setUint32(entry + 8, frame.png.byteLength, true); view.setUint32(entry + 12, offset, true);
    file.set(frame.png, offset); offset += frame.png.byteLength;
  });
  return file;
}
