"use client";

import Image from "next/image";

export default function DeviceCard({
  device,
  isSelected = false,
  onSelect,
}) {
  return (
    <div
      onClick={() => onSelect?.(device.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.(device.id);
        }
      }}
      className="group relative flex flex-col items-center justify-between px-3 pt-14 pb-10 text-center cursor-pointer select-none"
    >
      {/* Tall vertical column backdrop matching screenshot on hover/selected */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border-t transition-all duration-300 ${
          isSelected
            ? "opacity-100 border-white/20 bg-gradient-to-b from-[#1e1e1e] via-[#121212]/90 to-transparent"
            : "opacity-0 border-white/15 bg-gradient-to-b from-[#1e1e1e] via-[#121212]/90 to-transparent group-hover:opacity-100"
        }`}
      />

      {/* Device Image */}
      <div className="relative z-10 mb-8 flex h-48 sm:h-52 w-full items-center justify-center">
        <Image
          src={device.image}
          alt={device.name}
          width={175}
          height={210}
          unoptimized
          className="h-44 sm:h-48 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03] drop-shadow-[0_18px_28px_rgba(0,0,0,0.85)]"
        />
      </div>

      {/* Device Name (aligned baseline across columns) */}
      <div className="relative z-10 min-h-[2.75rem] flex items-start justify-center">
        <h3 className="text-sm sm:text-base font-semibold tracking-tight text-white leading-snug max-w-[140px]">
          {device.name}
        </h3>
      </div>

      {/* Select pill shown on hover / selected matching screenshot */}
      <div className="relative z-10 mt-4 flex h-10 items-center justify-center">
        <span
          className={`inline-flex items-center justify-center rounded-full bg-white px-7 py-2 text-xs font-semibold text-[#0a0a0a] shadow-[0_6px_20px_rgba(0,0,0,0.5)] transition-all duration-200 ${
            isSelected
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0"
          }`}
        >
          Select
        </span>
      </div>
    </div>
  );
}
