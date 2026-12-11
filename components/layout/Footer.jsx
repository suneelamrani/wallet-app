"use client";

import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-20 mt-auto border-t border-white/[0.06] bg-[#08070D]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-zinc-500 sm:flex-row sm:px-8">
        <div className="flex items-center gap-2 text-center sm:text-left">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-violet-400" />
          <span>
            Wallet App UI Demonstration — Never enter real recovery phrases,
            PINs, or private keys on any website.
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/help"
            className="transition-colors hover:text-zinc-300"
          >
            Help
          </Link>
          <Link
            href="/protection"
            className="transition-colors hover:text-zinc-300"
          >
            Sample Policy
          </Link>
          <Link
            href="/security"
            className="transition-colors hover:text-zinc-300"
          >
            Security Guide
          </Link>
          <Link
            href="/services"
            className="transition-colors hover:text-zinc-300"
          >
            Services
          </Link>
        </div>
      </div>
    </footer>
  );
}
