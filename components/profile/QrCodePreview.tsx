/**
 * Visual QR code placeholder aligned with the SEE Digital Certificate design.
 * TODO: Replace with real QR SVG generated from the member's signed verification URL.
 */
export default function QrCodePreview({
  size = "md",
  dimmed = false,
}: {
  size?: "sm" | "md";
  dimmed?: boolean;
}) {
  const dimensionClass = size === "sm" ? "w-14 h-14 p-1.5" : "w-20 h-20 p-2";

  return (
    <div
      aria-hidden="true"
      className={`${dimensionClass} rounded-xl border border-slate-200 bg-white grid grid-cols-5 gap-0.5 shrink-0 shadow-xs ${
        dimmed ? "opacity-40 grayscale" : ""
      }`}
    >
      <span className="col-span-2 row-span-2 rounded-[2px] border-2 border-[#16324f]" />
      <span className="bg-[#007a6e] rounded-[1px]" />
      <span className="col-span-2 row-span-2 rounded-[2px] border-2 border-[#16324f]" />
      <span className="bg-[#16324f] rounded-[1px]" />
      <span className="bg-[#16324f] rounded-[1px]" />
      <span className="bg-[#007a6e] rounded-[1px]" />
      <span className="bg-[#16324f] rounded-[1px]" />
      <span className="bg-transparent" />
      <span className="bg-[#007a6e] rounded-[1px]" />
      <span className="col-span-2 row-span-2 rounded-[2px] border-2 border-[#16324f]" />
      <span className="bg-[#16324f] rounded-[1px]" />
      <span className="bg-transparent" />
      <span className="bg-[#007a6e] rounded-[1px]" />
      <span className="bg-[#16324f] rounded-[1px]" />
      <span className="bg-[#007a6e] rounded-[1px]" />
    </div>
  );
}
