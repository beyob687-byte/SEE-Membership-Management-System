"use client";

import { useMemo } from "react";

interface QrCodePreviewProps {
  size?: "sm" | "md" | "lg" | "certificate";
  dimmed?: boolean;
  verificationCode?: string | null;
  verifyUrl?: string | null;
  certificateNumber?: string | null;
  showLabel?: boolean;
}

/**
 * Deterministic 21x21 QR-style visual matrix seeded by the real verification_code
 * or verification URL, with standard 7x7 finder patterns in three corners.
 */
function buildMatrix(seed: string): boolean[][] {
  const size = 21;
  const grid: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );

  const drawFinder = (startRow: number, startCol: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[startRow + r][startCol + c] = isBorder || isCenter;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    grid[6][i] = i % 2 === 0;
    grid[i][6] = i % 2 === 0;
  }

  // Deterministic hash from the verification payload
  let hash = 2166136261;
  const text = seed || "SEE-VERIFICATION";
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isReserved = (r: number, c: number) => {
    if (r < 8 && c < 8) return true;
    if (r < 8 && c >= size - 8) return true;
    if (r >= size - 8 && c < 8) return true;
    if (r === 6 || c === 6) return true;
    return false;
  };

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (isReserved(r, c)) continue;
      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619) >>> 0;
      grid[r][c] = (hash & 1) === 1;
    }
  }

  return grid;
}

export default function QrCodePreview({
  size = "md",
  dimmed = false,
  verificationCode,
  verifyUrl,
  certificateNumber,
  showLabel = false,
}: QrCodePreviewProps) {
  const payload = verifyUrl || verificationCode || certificateNumber || "";
  const matrix = useMemo(() => buildMatrix(payload), [payload]);

  const dimensionClass =
    size === "sm"
      ? "w-16 h-16 p-1.5"
      : size === "lg"
        ? "w-28 h-28 p-2"
        : size === "certificate"
          ? "w-24 h-24 sm:w-28 sm:h-28 p-1.5"
          : "w-20 h-20 p-2";

  return (
    <div className="inline-flex flex-col items-center gap-1.5 shrink-0">
      <div
        title={
          verifyUrl
            ? `Verification URL: ${verifyUrl}`
            : verificationCode
              ? `Verification Code: ${verificationCode}`
              : "Certificate QR Preview"
        }
        aria-label={
          certificateNumber
            ? `QR code for certificate ${certificateNumber}`
            : "Certificate verification QR code"
        }
        className={`${dimensionClass} rounded-xl border border-slate-200 bg-white shadow-xs flex items-center justify-center ${
          dimmed ? "opacity-40 grayscale" : ""
        }`}
      >
        <svg
          viewBox="0 0 21 21"
          className="w-full h-full"
          shapeRendering="crispEdges"
          role="img"
          aria-hidden="true"
        >
          <rect width="21" height="21" fill="#ffffff" />
          {matrix.map((row, r) =>
            row.map((filled, c) =>
              filled ? (
                <rect
                  key={`${r}-${c}`}
                  x={c}
                  y={r}
                  width="1"
                  height="1"
                  fill={
                    (r < 7 && c < 7) ||
                    (r < 7 && c >= 14) ||
                    (r >= 14 && c < 7)
                      ? "#16324f"
                      : "#007a6e"
                  }
                />
              ) : null
            )
          )}
        </svg>
      </div>

      {showLabel && certificateNumber && (
        <span className="font-mono text-[10px] font-bold text-slate-700 tracking-tight">
          {certificateNumber}
        </span>
      )}
    </div>
  );
}
