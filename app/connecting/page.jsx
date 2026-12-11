"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CreditCard, KeyRound, ShieldCheck } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { DEVICES } from "@/lib/constants";
import { useWalletStore } from "@/lib/store";

const STAGE_DURATIONS = {
  1: 2200, // Connecting
  2: 2400, // Initializing Firmware Update
  3: 2000, // Launching Wallet
};

function ConnectingFlow() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedDeviceId = useWalletStore((s) => s.selectedDeviceId);
  const device = DEVICES.find((d) => d.id === selectedDeviceId) || DEVICES[0];

  const [stage, setStage] = useState(
    searchParams.get("modal") === "1" ? 4 : 1
  ); // 1 = Connecting, 2 = Firmware, 3 = Launching, 4 = Connected Modal
  const [modalOpen, setModalOpen] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (stage > 3) return;

    let rafId = null;
    const duration = STAGE_DURATIONS[stage];
    const start = performance.now();

    const update = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(update);
      } else {
        setStage((prev) => prev + 1);
      }
    };

    rafId = requestAnimationFrame(update);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [stage]);

  const handleVerifyContinue = () => {
    setModalOpen(false);
    router.push("/security-check");
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#0a0a0a] text-white">
      {/* Top Bar matching reference screenshots: centered Logo + top-right Back pill */}
      <header className="relative z-20 mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-4 sm:px-8">
        <div className="min-w-[80px]" aria-hidden="true" />

        <Logo size="md" showTag={false} href="/" />

        <div className="flex min-w-[80px] justify-end">
          <button
            type="button"
            onClick={() => router.push("/devices")}
            className="rounded-lg border border-white/15 bg-[#121214] px-4 py-1.5 text-xs font-medium text-white transition hover:border-white/30 hover:bg-[#1a1a1e] cursor-pointer"
          >
            Back
          </button>
        </div>
      </header>

      {/* Main Connecting / Firmware / Launching Center Stage */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pb-14">
        <div className="flex flex-col items-center text-center">
          {/* Wireframe Device Illustration + Stage Screen Overlays */}
          <div className="relative flex h-72 w-72 sm:h-80 sm:w-80 items-center justify-center">
            <Image
              src="/assets/connecting-wallet.svg"
              alt="Connecting hardware device"
              width={320}
              height={320}
              unoptimized
              className="h-full w-full object-contain"
            />

            {/* Stage 2 overlay: PIN dots + checkmark key */}
            {stage === 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="pointer-events-none absolute inset-0"
              >
                {/* 4 PIN dots inside the upper pill slot */}
                <div className="absolute left-[49%] top-[30.8%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5">
                  {[0, 1, 2, 3].map((dot) => (
                    <motion.span
                      key={dot}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: dot * 0.18, duration: 0.2 }}
                      className="h-2 w-2 rounded-full bg-white"
                    />
                  ))}
                </div>

                {/* Highlighted bottom-right keypad checkmark button */}
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.55, duration: 0.25 }}
                  className="absolute left-[56.5%] top-[59.5%] flex h-4.5 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[3px] bg-zinc-200 text-[#0a0a0a] shadow"
                >
                  <Check className="h-3 w-3 stroke-[3]" />
                </motion.div>
              </motion.div>
            )}

            {/* Stage 3 overlay: Launching screen silhouette inside device frame */}
            {stage >= 3 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="pointer-events-none absolute left-[49%] top-[44%] flex w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2.5 rounded-lg bg-[#08080a]/95 px-4 py-6"
              >
                <div className="h-7 w-7 rounded-md bg-zinc-700/80" />
                <div className="h-1 w-14 rounded-full bg-zinc-700/80" />
                <div className="h-1 w-10 rounded-full bg-zinc-800" />
                <div className="mt-2 h-4 w-20 rounded-full bg-zinc-700/75" />
              </motion.div>
            )}
          </div>

          {/* Bottom Stage Heading + Progress Bar(s) */}
          <div className="mt-4 w-full max-w-md space-y-3">
            <AnimatePresence mode="wait">
              <motion.h1
                key={stage}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="text-lg sm:text-xl font-semibold tracking-tight text-white"
              >
                {stage === 1 && `Connecting your ${device.name}`}
                {stage === 2 && "Initializing Firmware Update..."}
                {stage >= 3 && "Launching Wallet App..."}
              </motion.h1>
            </AnimatePresence>

            {/* Stage 1 Progress */}
            {stage === 1 && (
              <div className="space-y-2.5">
                <div className="mx-auto h-[2.5px] w-64 sm:w-72 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-violet-400 transition-[width] duration-75"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-lg text-zinc-400">
                  Connecting your device...
                </p>
              </div>
            )}

            {/* Stage 2 Dual Progress Bars matching screenshot 2 */}
            {stage === 2 && (
              <div className="space-y-3">
                <div className="mx-auto flex max-w-sm items-center justify-center gap-2.5">
                  <div className="h-[2.5px] w-44 sm:w-52 overflow-hidden rounded-full bg-white/15">
                    <div className="h-full w-full rounded-full bg-violet-400" />
                  </div>
                  <span className="text-[11px] text-zinc-500 whitespace-nowrap">
                    Connection Established . . .
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="mx-auto h-[2.5px] w-64 sm:w-72 overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-violet-400 transition-[width] duration-75"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-lg text-zinc-400">
                    Initializing Firmware Update...
                  </p>
                </div>
              </div>
            )}

            {/* Stage 3 Launching Progress */}
            {stage >= 3 && (
              <div className="space-y-2.5">
                <div className="mx-auto h-[2.5px] w-64 sm:w-72 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-violet-400 transition-[width] duration-75"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-lg text-zinc-400">
                  Launching Wallet App...
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Stage 4: Final Connected Modal matching screenshot 4 */}
      <AnimatePresence>
        {stage >= 4 && modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="w-full max-w-[450px] p-5 overflow-hidden rounded-3xl border border-white/12 bg-[#161618] shadow-[0_32px_90px_rgba(0,0,0,0.2)]"
            >
              {/* Top Gradient Device Showcase Banner */}
              <div className="relative flex h-56 w-full overflow-hidden rounded-3xl">
                <img
                  src="/assets/connect-modal-devices.webp"
                  alt="Wallet Flex"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Modal Body */}
              <div className="p-6 text-left">
                <h2 className="text-lg font-semibold text-white">
                  {device.name} Connected
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Your Wallet Device is Connected. Confirm Device Ownership to
                  access Wallet App.
                </p>

                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-zinc-300" />
                    <div>
                      <div className="text-xs font-semibold text-white">
                        Full ownership
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        You have control over your private keys.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-zinc-300" />
                    <div>
                      <div className="text-xs font-semibold text-white">
                        Trade securely
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        Verify transactions on a secure screen.
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-zinc-300" />
                    <div>
                      <div className="text-xs font-semibold text-white">
                        Access the most powerful wallet
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        Securely manage, buy, swap and stake crypto.
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleVerifyContinue}
                  className="mt-6 w-full rounded-full bg-white py-3 text-xs sm:text-sm font-semibold text-[#0a0a0a] shadow transition hover:bg-zinc-100 cursor-pointer"
                >
                  Verify and Continue
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ConnectingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a]" />}>
      <ConnectingFlow />
    </Suspense>
  );
}
