"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Logo from "@/components/ui/Logo";

export default function Navbar({ showBack = true, backHref = null }) {
  const router = useRouter();

  const handleBack = () => {
    if (backHref) {
      router.push(backHref);
    } else {
      router.back();
    }
  };

  return (
    <header className="relative z-40 w-full">
      <div className="mx-auto flex h-18 w-full max-w-[1600px] items-center justify-between px-4 sm:px-8">
        {/* Left: Previous button */}
        <div className="flex min-w-[110px] items-center">
          {showBack && (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-200 transition-colors hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>
          )}
        </div>

        {/* Center: Ledger Brand Logo */}
        <div className="flex items-center justify-center">
          <Logo size="md" showTag={false} href="/" />
        </div>

        {/* Right: Balancing spacer */}
        <div className="min-w-[110px]" aria-hidden="true" />
      </div>
    </header>
  );
}
