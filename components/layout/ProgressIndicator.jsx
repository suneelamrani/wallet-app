"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { JOURNEY_STEPS } from "@/lib/constants";

export default function ProgressIndicator() {
  const pathname = usePathname();
  const normalizedPath = pathname === "/" ? "/welcome" : pathname;
  const activeIndex = JOURNEY_STEPS.findIndex((s) => s.path === normalizedPath);

  if (activeIndex === -1) return null;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pt-1 pb-4">
      <div className="flex items-center justify-between gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {JOURNEY_STEPS.map((step, index) => {
          const isActive = index === activeIndex;
          const isCompleted = index < activeIndex;
          return (
            <Link
              key={step.key}
              href={step.path}
              className="group flex flex-1 min-w-[60px] flex-col items-center gap-1.5"
            >
              <div
                className={`h-1 w-full rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-violet-400 to-purple-500 shadow-[0_0_12px_rgba(139,92,246,0.6)]"
                    : isCompleted
                      ? "bg-violet-500/60"
                      : "bg-white/10 group-hover:bg-white/20"
                }`}
              />
              <span
                className={`text-[10px] font-medium tracking-wide whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-violet-300"
                    : isCompleted
                      ? "text-zinc-300"
                      : "text-zinc-500 group-hover:text-zinc-300"
                }`}
              >
                {step.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
