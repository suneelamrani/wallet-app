"use client";

import Navbar from "@/components/layout/Navbar";
import PageTransition from "@/components/ui/PageTransition";

export default function PageContainer({
  children,
  showBack = true,
  backHref = null,
  maxWidth = "max-w-[1600px]",
  className = "",
  glow = false,
}) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#080808]">
      {glow ? <div className="wallet-ambient-glow" aria-hidden="true" /> : null}
      <Navbar showBack={showBack} backHref={backHref} />

      <main
        className={`relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-6 sm:px-6 lg:px-10 ${className}`}
      >
        <PageTransition className={`w-full ${maxWidth} mx-auto`}>
          {children}
        </PageTransition>
      </main>
    </div>
  );
}
