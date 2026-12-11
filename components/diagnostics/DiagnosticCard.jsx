"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PrimaryButton from "@/components/ui/PrimaryButton";

export default function DiagnosticCard({
  method,
  illustration,
  isSelected = false,
  onSelect,
  onContinue,
}) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22 }}
      onClick={() => onSelect?.(method.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.(method.id);
        }
      }}
      className={`group flex flex-col items-center justify-between rounded-xl border p-6 sm:p-8 text-center transition-all duration-300 cursor-pointer ${
        isSelected
          ? "border-[#A34DFF]/70 bg-[#1a1424] shadow-[0_0_32px_rgba(163,77,255,0.24)]"
          : "border-[#292929] bg-[#151515] hover:border-[#A34DFF]/45 hover:bg-[#1a1a1a]"
      }`}
    >
      <div className="mb-5 flex h-32 items-center justify-center transition-transform duration-300 group-hover:scale-105">
        {illustration}
      </div>

      <span className="mb-2 inline-flex items-center rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-0.5 text-[11px] font-medium text-violet-300">
        {method.subtitle}
      </span>

      <h3 className="mb-2 text-base sm:text-lg font-bold uppercase tracking-[0.05em] text-white">
        {method.title}
      </h3>

      <p className="mb-6 max-w-xs text-xs sm:text-sm leading-relaxed text-zinc-400">
        {method.description}
      </p>

      <PrimaryButton
        variant={isSelected ? "purple" : "outline"}
        size="md"
        className="w-full sm:w-auto min-w-[175px] text-xs font-semibold"
        onClick={(e) => {
          e.stopPropagation();
          onContinue?.(method.id);
        }}
      >
        <span>{method.buttonLabel}</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </PrimaryButton>
    </motion.div>
  );
}
