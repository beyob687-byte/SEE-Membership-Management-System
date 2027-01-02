"use client";

import { useMemo } from "react";
import { generateQrMatrix } from "@/lib/qr";

interface QrCodePreviewProps {
  size?: "sm" | "md" | "lg" | "certificate";
  dimmed?: boolean;
  verificationCode?: string | null;
  verifyUrl?: string | null;
  certificateNumber?: string | null;
  showLabel?: boolean;
}

const QUIET_ZONE_MODULES = 4;

export default function QrCodePreview({
  size = "md",
  dimmed = false,
  verificationCode,
  verifyUrl,
  certificateNumber,
  showLabel = false,
}: QrCodePreviewProps) {
  const payload = verifyUrl || verificationCode || certificateNumber || "";

  const { viewBoxSize, pathData } = useMemo(() => {
    const matrix = generateQrMatrix(payload);
    const moduleCount = matrix.length;
    const total = moduleCount + QUIET_ZONE_MODULES * 2;
    const commands: string[] = [];

    for (let r = 0; r < moduleCount; r++) {
      const row = matrix[r];
      for (let c = 0; c < moduleCount; c++) {
        if (row[c]) {
          commands.push(
            `M${c + QUIET_ZONE_MODULES} ${r + QUIET_ZONE_MODULES}h1v1h-1z`
          );
        }
      }
    }

    return {
      viewBoxSize: total,
      pathData: commands.join(""),
    };
  }, [payload]);

  const dimensionClass =
    size === "sm"
      ? "w-20 h-20"
      : size === "lg"
        ? "w-32 h-32"
        : size === "certificate"
          ? "w-24 h-24 sm:w-28 sm:h-28"
          : "w-24 h-24";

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
        className={`${dimensionClass} rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden flex items-center justify-center ${
          dimmed ? "opacity-40 grayscale" : ""
        }`}
      >
        <svg
          viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
          className="w-full h-full"
          shapeRendering="crispEdges"
          role="img"
          aria-hidden="true"
        >
          <rect width={viewBoxSize} height={viewBoxSize} fill="#ffffff" />
          <path d={pathData} fill="#0f172a" />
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
