"use client";

import { motion } from "framer-motion";

const VARIANT_CLASSES = {
  purple:
    "wallet-purple-btn text-white border border-violet-400/25 disabled:opacity-45 disabled:cursor-not-allowed",
  white:
    "bg-white text-[#08070D] hover:bg-zinc-100 shadow-[0_6px_24px_rgba(255,255,255,0.18)] disabled:opacity-45 disabled:cursor-not-allowed",
  emerald:
    "bg-[#10b981] hover:bg-[#059669] text-[#052e16] font-semibold shadow-[0_8px_24px_rgba(16,185,129,0.3)] disabled:opacity-45 disabled:cursor-not-allowed",
  outline:
    "bg-[#171521]/90 hover:bg-[#1f1c2e] text-white border border-white/15 hover:border-violet-400/40 disabled:opacity-45 disabled:cursor-not-allowed",
};

export default function PrimaryButton({
  children,
  onClick,
  type = "button",
  variant = "purple",
  size = "md",
  disabled = false,
  fullWidth = false,
  className = "",
  ...rest
}) {
  const sizeClass =
    size === "sm"
      ? "px-4 py-2 text-xs rounded-full"
      : size === "lg"
        ? "px-8 py-3.5 text-sm sm:text-base rounded-full"
        : "px-6 py-3 text-sm rounded-xl";

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.985 }}
      className={`inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 cursor-pointer ${sizeClass} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.purple} ${fullWidth ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
