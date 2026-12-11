"use client";

export default function AcknowledgeToggle({
  checked,
  onChange,
  label,
}) {
  return (
    <div
      onClick={() => onChange?.(!checked)}
      role="checkbox"
      aria-checked={checked}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onChange?.(!checked);
        }
      }}
      className="flex items-center gap-4 rounded-xl border border-[#292929] bg-[#151515] px-4 py-3.5 transition hover:border-[#A34DFF]/45 cursor-pointer select-none"
    >
      <div
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
          checked ? "bg-[#A34DFF]" : "bg-zinc-700"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </div>
      <span className="text-xs sm:text-sm font-medium text-white">{label}</span>
    </div>
  );
}
