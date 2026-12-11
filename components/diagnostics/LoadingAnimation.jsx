"use client";

import { motion } from "framer-motion";
import { Bluetooth, Usb } from "lucide-react";

export default function LoadingAnimation({
  progress = 0,
  statusText = "Checking simulated connection...",
  method = "wireless",
}) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center py-6">
      <div className="relative flex h-24 w-24 items-center justify-center">
        {/* Background ring */}
        <svg className="h-24 w-24 -rotate-90" viewBox="0 0 84 84">
          <circle
            cx="42"
            cy="42"
            r={radius}
            stroke="rgba(139, 92, 246, 0.2)"
            strokeWidth="5"
            fill="none"
          />
          <motion.circle
            cx="42"
            cy="42"
            r={radius}
            stroke="url(#spinnerGrad)"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="spinnerGrad" x1="0" y1="0" x2="84" y2="84">
              <stop stopColor="#A78BFA" />
              <stop offset="1" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute flex flex-col items-center justify-center">
          {method === "wireless" ? (
            <Bluetooth className="h-5 w-5 text-violet-300 animate-pulse" />
          ) : (
            <Usb className="h-5 w-5 text-violet-300 animate-pulse" />
          )}
          <span className="mt-0.5 text-[11px] font-semibold text-zinc-300">
            {progress}%
          </span>
        </div>
      </div>

      <p className="mt-4 text-sm sm:text-base font-medium text-white">
        {statusText}
      </p>
      <p className="mt-1 text-xs text-zinc-400">
        Simulated demonstration sequence — no physical hardware is queried.
      </p>
    </div>
  );
}
