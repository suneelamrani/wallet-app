"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ServiceCard({
  title,
  description,
  illustration,
  onSelect,
  badge = null,
  buttonLabel = "Open",
  isSelected = false,
}) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.();
        }
      }}
      className={`group relative flex h-full flex-col items-center justify-between rounded-xl border p-5 text-center transition-all duration-300 cursor-pointer select-none ${
        isSelected
          ? "border-[#A34DFF]/70 bg-[#1a1424]"
          : "border-[#292929] bg-[#151515] hover:border-[#A34DFF]/50 hover:bg-[#1a1a1a]"
      }`}
    >
      {badge && (
        <span className="absolute right-3 top-3 rounded-full border border-violet-500/35 bg-violet-500/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-300">
          {badge}
        </span>
      )}

      <div className="mb-4 flex h-28 items-center justify-center transition-transform duration-300 group-hover:scale-105">
        {illustration}
      </div>

      <div className="flex flex-1 flex-col items-center">
        <h3 className="mb-2 text-xs sm:text-[13px] font-bold uppercase tracking-[0.06em] text-white leading-snug">
          {title}
        </h3>
        <p className="mb-5 text-xs leading-relaxed text-zinc-400">
          {description}
        </p>
      </div>

      <div className="mt-auto pt-1 w-full">
        <span
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-medium transition-all duration-200 border border-[#292929] bg-[#111111] text-zinc-200 group-hover:border-[#A34DFF]/50 group-hover:bg-gradient-to-r group-hover:from-[#A34DFF] group-hover:to-[#7B2CBF] group-hover:text-white"
        >
          <span>{buttonLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </motion.div>
  );
}
