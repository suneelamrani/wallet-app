"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PageContainer from "@/components/layout/PageContainer";
import LoadingAnimation from "@/components/diagnostics/LoadingAnimation";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { ServiceSecurityIllustration } from "@/components/illustrations/WalletIllustrations";
import { DEVICES, DIAGNOSTIC_METHODS } from "@/lib/constants";
import { useWalletStore } from "@/lib/store";

const STATUS_MESSAGES = [
  "Initializing simulated diagnostic session...",
  "Checking demo connection profile...",
  "Running security check...",
  "Preparing demonstration results...",
];

export default function DiagnosticLoadingPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(8);
  const selectedDeviceId = useWalletStore((s) => s.selectedDeviceId);
  const diagnosticMethod = useWalletStore((s) => s.diagnosticMethod);
  const setDiagnosticCompleted = useWalletStore(
    (s) => s.setDiagnosticCompleted
  );

  const method =
    DIAGNOSTIC_METHODS.find((m) => m.id === diagnosticMethod) ||
    DIAGNOSTIC_METHODS[0];
  const device =
    DEVICES.find((d) => d.id === selectedDeviceId) || DEVICES[4];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + 12);
      });
    }, 340);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setDiagnosticCompleted(true);
      const timer = setTimeout(() => {
        router.push("/results");
      }, 450);
      return () => clearTimeout(timer);
    }
  }, [progress, router, setDiagnosticCompleted]);

  const activeStepIndex =
    progress < 35 ? 0 : progress < 70 ? 1 : 2;
  const statusMessage =
    STATUS_MESSAGES[
      Math.min(
        STATUS_MESSAGES.length - 1,
        Math.floor((progress / 100) * STATUS_MESSAGES.length)
      )
    ];

  return (
    <PageContainer backHref="/diagnostics" maxWidth="max-w-[1000px]" glow>
      <div className="wallet-card rounded-2xl border border-[#292929] bg-[#151515] p-6 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-0.5 text-[11px] font-medium text-amber-300">
            Simulated Demonstration Only • {device.name}
          </span>
          <h1 className="wallet-heading text-2xl sm:text-3xl text-white">
            {method.id === "wireless" ? "WIRELESS" : "WIRED"}{" "}
            <span className="wallet-purple-gradient-text">
              DIAGNOSTIC CHECK
            </span>
          </h1>
          <p className="wallet-subtitle mx-auto max-w-lg">
            Running a simulated connection and display check sequence.
          </p>
        </div>

        {/* Top split layout inside inner panel matching Security Checkpoint step badges */}
        <div className="rounded-xl border border-white/10 bg-[#111019]/90 p-5 sm:p-6">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-5 flex justify-center">
              <ServiceSecurityIllustration className="h-36 w-44" />
            </div>

            <div className="md:col-span-7 relative space-y-4">
              <div
                aria-hidden="true"
                className="absolute left-[15px] top-4 bottom-4 w-px bg-white/10"
              />
              {method.steps.map((stepText, idx) => {
                const isDoneOrActive = idx <= activeStepIndex;
                return (
                  <div key={idx} className="relative flex items-start gap-3.5">
                    <span
                      className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
                        isDoneOrActive
                          ? "border-violet-400/50 bg-violet-600/25 text-violet-200"
                          : "border-white/15 bg-[#1B1927] text-zinc-500"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <p
                      className={`pt-1 text-xs sm:text-sm leading-relaxed ${
                        isDoneOrActive ? "text-zinc-200" : "text-zinc-500"
                      }`}
                    >
                      {stepText}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom loading progress panel */}
        <div className="rounded-xl border border-white/10 bg-[#111019]/90 p-5 sm:p-6 text-center">
          <LoadingAnimation
            progress={progress}
            statusText={statusMessage}
            method={method.id}
          />
          <div className="mt-4 flex justify-center">
            <PrimaryButton
              variant="purple"
              size="sm"
              onClick={() => router.push("/results")}
              className="px-5 py-2 rounded-xl"
            >
              View Demo Results Now
            </PrimaryButton>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
