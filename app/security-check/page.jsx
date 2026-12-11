"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Info, Lock, ShieldAlert } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { SAMPLE_WORD_LABELS } from "@/lib/constants";
import { useWalletStore } from "@/lib/store";

const WORD_COUNTS = [12, 18, 24];

const LEFT_STEP_HEADLINES = [
  "A wallet that protects and puts you in control",
  "Send, receive, swap and stake thousands of crypto",
  "Verify all your transactions with peace of mind",
];

const STEP_DURATION_MS = 5000;

export default function SecurityCheckPage() {
  const router = useRouter();
  const videoRef = useRef(null);
  const [passphraseDemoOpen, setPassphraseDemoOpen] = useState(false);

  const [step, setStep] = useState(0);
  const [stepProgress, setStepProgress] = useState(0);

  const WORD_COUNTS = [12, 18, 24];


  const [demoValues, setDemoValues] = useState({});
  const [recoveryWordCount, setRecoveryWordCount] = useState(24);

  // Match the Welcome screen 3-step video choreography in the left panel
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


  const slots = Array.from(
    { length: recoveryWordCount },
    (_, index) => ({
      index: index + 1,
    })
  );

  const handlePrevious = () => {
    router.push("/connecting?modal=1");
  };

  const handleContinue = () => {
    router.push("/services");
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#0a0a0a] text-white">
      <header className="relative z-20 w-full bg-transparent">
        <div className="mx-auto flex h-18 w-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <div className="flex min-w-[110px] items-center">
            <button
              type="button"
              onClick={handlePrevious}
              className="inline-flex items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>
          </div>

          <div className="flex items-center justify-center">
            <Logo size="md" showTag={false} href="/" />
          </div>

          <div className="min-w-[110px]" aria-hidden="true" />
        </div>
      </header>

      {/* Main Two-Column Content */}
      <main className="relative z-10 mx-auto min-h-[90vh] h-full flex w-full max-w-[1600px] flex-1 items-center px-4 py-6 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid w-full grid-cols-1 gap-6 lg:grid-cols-10 h-full min-h-[85vh]"
        >
          <div className="lg:col-span-3 relative flex min-h-[360px] lg:min-h-full h-full flex-col items-center justify-between overflow-hidden rounded-2xl border border-[#292929] bg-[#050507] p-6 text-center shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
            <video
              ref={videoRef}
              src="/assets/welcome-secure.webm"
              muted
              playsInline
              preload="auto"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/70"
            />

            <div className="relative z-10 flex w-full flex-col items-center pt-2">
              <Logo size="sm" showTag={false} href="/" />

              <div className="mt-3.5 flex w-36 items-center gap-1.5">
                {[0, 1, 2].map((index) => {
                  const fillPct =
                    index < step ? 100 : index === step ? stepProgress : 0;
                  return (
                    <button
                      key={index}
                      type="button"
                      aria-label={`Welcome step ${index + 1}`}
                      onClick={() => {
                        setStepProgress(0);
                        setStep(index);
                      }}
                      className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/25 cursor-pointer"
                    >
                      <span
                        className="absolute inset-y-0 left-0 rounded-full bg-white transition-[width] duration-75"
                        style={{ width: `${fillPct}%` }}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 min-h-[2.75rem] flex items-center justify-center px-2">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={step}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="text-xs sm:text-sm font-medium text-white/95 leading-snug drop-shadow"
                  >
                    {LEFT_STEP_HEADLINES[step]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

          </div>

          <div className="lg:col-span-7 flex flex-col rounded-2xl border border-[#292929] bg-[#121014]/85 p-6 sm:p-8">
            <div className="space-y-2.5">
              <h1 className="wallet-heading text-xl sm:text-2xl lg:text-[26px] text-white">
                SECURITY CHECK &ndash;{" "}
                <span className="text-[#43D99A]">BACK UP WORDS</span>
              </h1>

              <p className="text-sm text-white/90">
                Review the security information for your wallet recovery
                process.
              </p>

              <p className="text-xs leading-relaxed text-[#999999]">
                Recovery phrases must remain strictly private and should only be
                handled directly on your hardware device or through official
                wallet manufacturer software.
              </p>
            </div>

            <div className="space-y-6 pt-10">
              <div className="grid grid-cols-3 gap-3">
                {WORD_COUNTS.map((count) => {
                  const isSelected = recoveryWordCount === count;

                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setRecoveryWordCount(count)}
                      className={`rounded-lg border px-3 py-3 text-xs sm:text-base font-medium transition-all cursor-pointer ${isSelected
                        ? "border-[#A34DFF]/70 bg-gradient-to-r from-[#A34DFF] to-[#7B2CBF] text-white"
                        : "border-[#292929] bg-[#151515] text-[#999999] hover:border-[#A34DFF]/40 hover:text-white"
                        }`}
                    >
                      {count} Words
                    </button>
                  );
                })}
              </div>

              {/* Responsive Non-Editable Numbered Grid */}

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                {slots.map((slot) => (
                  <div
                    key={slot.index}
                    className="flex items-center overflow-hidden rounded-lg border border-[#292929] bg-[#151515] transition-all focus-within:border-[#A34DFF]"
                  >
                    {/* Fixed Number */}
                    <span className="shrink-0 border-r border-[#292929] h-full flex items-center justify-center w-10 text-sm text-[#999999]">
                      {slot.index}.
                    </span>

                    {/* Editable Demo Field */}
                    <input
                      type="text"
                      value={demoValues[slot.index] || ""}
                      maxLength={20}
                      autoComplete="off"
                      spellCheck={false}
                      onChange={(e) => {
                        const value = e.target.value;

                        if (value === "" || /^demo(?:\s?\d*)?$/i.test(value)) {
                          setDemoValues((prev) => ({
                            ...prev,
                            [slot.index]: value,
                          }));
                        }
                      }}
                      className="w-full min-w-0 bg-transparent px-3 py-3 text-sm text-white placeholder:text-[#777777] outline-none"
                    />
                  </div>
                ))}
              </div>

            </div>

            <div className="space-y-4 mt-auto pt-6">
              {/* Horizontal Passphrase Informational Toggle Card */}
              <div className="rounded-xl border border-[#292929] bg-[#151515] px-4 py-3.5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm font-medium text-white">
                    I have a passphrase
                  </span>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={passphraseDemoOpen}
                    aria-label="Toggle passphrase informational note"
                    onClick={() => setPassphraseDemoOpen((prev) => !prev)}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${passphraseDemoOpen ? "bg-[#A34DFF]" : "bg-zinc-700"
                      }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${passphraseDemoOpen ? "translate-x-6" : "translate-x-1"
                        }`}
                    />
                  </button>
                </div>
              </div>

              {/* Bottom Continue Button */}
              <div>
                <button
                  type="button"
                  onClick={handleContinue}
                  className="w-full sm:w-auto min-w-[160px] rounded-lg bg-gradient-to-r from-[#A34DFF] to-[#7B2CBF] px-7 py-2.5 text-base font-medium text-white transition hover:brightness-110 cursor-pointer"
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
