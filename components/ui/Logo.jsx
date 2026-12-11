"use client";

import Link from "next/link";

export default function Logo({ size = "md", showTag = false, href = "/" }) {
  const iconSize = size === "lg" ? 36 : size === "sm" ? 24 : 30;
  const textClass =
    size === "lg"
      ? "text-xl tracking-[0.22em]"
      : size === "sm"
        ? "text-sm tracking-[0.18em]"
        : "text-base sm:text-lg tracking-[0.2em]";

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 group focus:outline-none"
      aria-label="Wallet App Home"
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:scale-105"
      >
        {/* Four corner brackets matching reference aesthetic */}
        <path
          d="M3 11V4.5C3 3.67157 3.67157 3 4.5 3H11"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M25 3H31.5C32.3284 3 33 3.67157 33 4.5V11"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M33 25V31.5C33 32.3284 32.3284 33 31.5 33H25"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M11 33H4.5C3.67157 33 3 32.3284 3 31.5V25"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Crisp geometric W mark for Wallet App */}
        <path
          d="M10.5 12.5L13.8 23.5L18 15.2L22.2 23.5L25.5 12.5"
          stroke="url(#walletLogoGrad)"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient
            id="walletLogoGrad"
            x1="10.5"
            y1="12.5"
            x2="25.5"
            y2="23.5"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#C4B5FD" />
          </linearGradient>
        </defs>
      </svg>

      <div className="flex items-center gap-2">
        <span className={`font-semibold text-white uppercase ${textClass}`}>
          WALLET
        </span>
        {showTag && (
          <span className="hidden sm:inline-flex items-center rounded-full border border-violet-500/35 bg-violet-500/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-violet-300">
            APP
          </span>
        )}
      </div>
    </Link>
  );
}
