"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "@/components/ui/Logo";
import { useWalletStore } from "@/lib/store";

const STEP_HEADLINES = [
  "A wallet that protects and puts you in control",
  "Send, receive, swap and stake thousands of crypto",
  "Verify all your transactions with peace of mind",
];

const STEP_DURATION_MS = 5000;

export default function WelcomeScreen() {
  const router = useRouter();
  const videoRef = useRef(null);
  const setHasStarted = useWalletStore((s) => s.setHasStarted);

  const [step, setStep] = useState(0); // 0 = Step 1, 1 = Step 2, 2 = Step 3
  const [stepProgress, setStepProgress] = useState(0); // 0 to 100

  const handleStart = () => {
    setHasStarted(true);
    router.push("/devices");
  };

  // Synchronized 3-step video playback & 5-second step timing:
  // Step 1 (5s): play 0s -> 2.5s, pause at 2.5s until 5s completes
  // Step 2 (5s): play 2.5s -> 5.0s, pause at 5.0s until 5s completes
  // Step 3: play remaining video (5.0s -> end), then loop back to Step 1
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId = null;
    let stepTimer = null;
    let cancelled = false;

    const startTime = performance.now();

    if (step === 0) {
      video.currentTime = 0;
      video.play().catch(() => { });
    } else if (step === 1) {
      if (video.currentTime < 2.45 || video.currentTime > 2.65) {
        video.currentTime = 2.5;
      }
      video.play().catch(() => { });
    } else {
      if (video.currentTime < 4.95) {
        video.currentTime = 5.0;
      }
      video.play().catch(() => { });
    }

    const tick = () => {
      if (cancelled) return;

      if (step === 0) {
        if (video.currentTime >= 2.5 && !video.paused) {
          video.pause();
          video.currentTime = 2.5;
        }
        const elapsed = performance.now() - startTime;
        setStepProgress(Math.min(100, (elapsed / STEP_DURATION_MS) * 100));
      } else if (step === 1) {
        if (video.currentTime >= 5.0 && !video.paused) {
          video.pause();
          video.currentTime = 5.0;
        }
        const elapsed = performance.now() - startTime;
        setStepProgress(Math.min(100, (elapsed / STEP_DURATION_MS) * 100));
      } else {
        const duration =
          Number.isFinite(video.duration) && video.duration > 5.0
            ? video.duration
            : 8.0;
        const remaining = Math.max(0.2, duration - 5.0);
        const pct = Math.min(
          100,
          Math.max(0, ((video.currentTime - 5.0) / remaining) * 100)
        );
        setStepProgress(pct);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    if (step === 0 || step === 1) {
      stepTimer = setTimeout(() => {
        if (!cancelled) {
          setStepProgress(0);
          setStep((prev) => prev + 1);
        }
      }, STEP_DURATION_MS);
    }

    const handleEnded = () => {
      if (!cancelled && step === 2) {
        setStepProgress(0);
        setStep(0);
      }
    };

    video.addEventListener("ended", handleEnded);

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (stepTimer) clearTimeout(stepTimer);
      video.removeEventListener("ended", handleEnded);
    };
  }, [step]);

  const handleSelectStep = (targetStep) => {
    setStepProgress(0);
    setStep(targetStep);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050507] text-white">
      {/* Full-bleed background video */}
      <video
        ref={videoRef}
        src="/assets/welcome-secure.webm"
        muted
        playsInline
        preload="auto"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Subtle top and bottom gradients for crisp text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/75"
      />

      {/* Top Centered Header: Logo + 3-Segment Step Bar + Headline */}
      <header className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-4 pt-7 sm:pt-9 text-center">
        <Logo size="md" showTag={false} href="/" />

        {/* 3-segment progress bar matching reference screenshot */}
        <div
          className="mt-10 flex w-44 sm:w-82 items-center gap-1.5"
          role="tablist"
          aria-label="Welcome story progress"
        >
          {[0, 1, 2].map((index) => {
            const fillPct =
              index < step ? 100 : index === step ? stepProgress : 0;
            return (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={step === index}
                aria-label={`Step ${index + 1}`}
                onClick={() => handleSelectStep(index)}
                className="relative h-[2] flex-1 overflow-hidden rounded-full bg-white/25 cursor-pointer"
              >
                <span
                  className="absolute inset-y-0 left-0 rounded-full bg-white transition-[width] duration-75"
                  style={{ width: `${fillPct}%` }}
                />
              </button>
            );
          })}
        </div>

        {/* Clean Headline matching screenshot & Inter font */}
        <div className="mt-5 min-h-[3.5rem] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.h1
              key={step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="text-xl sm:text-2xl md:text-[28px] font-semibold tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]"
            >
              {STEP_HEADLINES[step]}
            </motion.h1>
          </AnimatePresence>
        </div>
      </header>

      {/* Middle spacer so video pillars remain completely unobstructed */}
      <div className="relative z-10 flex-1" />

      {/* Bottom Centered White Pill CTA & Disclaimer */}
      <footer className="relative z-20 mx-auto flex w-full max-w-xl flex-col items-center px-6 pb-8 sm:pb-10 text-center">
        <motion.button
          type="button"
          onClick={handleStart}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="min-w-[200px] sm:min-w-[220px] rounded-full bg-white px-8 py-3 text-sm font-semibold text-[#08070D] shadow-[0_10px_30px_rgba(0,0,0,0.55)] transition hover:bg-zinc-100 cursor-pointer"
        >
          Get started
        </motion.button>

        <p className="mt-4 text-[11px] sm:text-xs leading-relaxed text-zinc-300/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
          By continuing, you agree to Wallet App&apos;s{" "}
          <Link
            href="/protection"
            className="underline decoration-zinc-400/70 underline-offset-2 hover:text-white"
          >
            Terms &amp; Conditions
          </Link>{" "}
          and{" "}
          <Link
            href="/security"
            className="underline decoration-zinc-400/70 underline-offset-2 hover:text-white"
          >
            Privacy Policy
          </Link>
          . Wallet App provides no financial advice. Swap and staking services
          are simulated UI previews only.
        </p>
      </footer>
    </div>
  );
}
