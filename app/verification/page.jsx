"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import toast from "react-hot-toast";
import PageContainer from "@/components/layout/PageContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { DEVICES } from "@/lib/constants";
import { useWalletStore } from "@/lib/store";

export default function VerificationPage() {
  const router = useRouter();
  const selectedDeviceId = useWalletStore((s) => s.selectedDeviceId);
  const diagnosticMethod = useWalletStore((s) => s.diagnosticMethod);
  const recoveryWordCount = useWalletStore((s) => s.recoveryWordCount);
  const resetDemoProgress = useWalletStore((s) => s.resetDemoProgress);

  const selectedDevice = DEVICES.find((d) => d.id === selectedDeviceId);

  const handleRestart = () => {
    resetDemoProgress();
    toast.success("Demo flow restarted");
    router.push("/");
  };

  return (
    <PageContainer backHref="/recovery" maxWidth="max-w-[1600px]" glow>
      <div className="wallet-card relative overflow-hidden rounded-2xl p-6 sm:p-10 text-center space-y-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-52 w-72 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[65px]"
        />

        <motion.div
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15">
            <Check className="h-7 w-7 text-emerald-400 stroke-[2.5]" />
          </div>
        </motion.div>

        <div className="space-y-2">
          <span className="inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-0.5 text-[11px] font-medium text-emerald-300">
            Frontend Demo Complete
          </span>

          <h1 className="wallet-heading text-2xl sm:text-3xl text-white">
            VERIFICATION{" "}
            <span className="text-emerald-400">COMPLETE</span>
          </h1>

          <p className="wallet-subtitle mx-auto max-w-lg">
            You have completed the Ledger interactive interface walkthrough.
            All steps shown are non-sensitive UI demonstrations ready for
            future authorized hardware integrations.
          </p>
        </div>

        {/* Summary of non-sensitive demo selections */}
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-3 rounded-xl border border-white/10 bg-[#111019]/90 p-4 text-xs text-zinc-300 sm:grid-cols-3">
          <div>
            <div className="text-zinc-500">Device</div>
            <div className="mt-0.5 font-semibold text-white truncate">
              {selectedDevice ? selectedDevice.name : "Not selected"}
            </div>
          </div>
          <div>
            <div className="text-zinc-500">Diagnostic</div>
            <div className="mt-0.5 font-semibold text-white capitalize">
              {diagnosticMethod || "Preview"}
            </div>
          </div>
          <div>
            <div className="text-zinc-500">Layout Demo</div>
            <div className="mt-0.5 font-semibold text-white">
              {recoveryWordCount}-Word Grid
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <PrimaryButton
            variant="outline"
            size="md"
            onClick={handleRestart}
            className="w-full sm:w-auto px-6"
          >
            <RotateCcw className="h-4 w-4" />
            Restart Demo
          </PrimaryButton>
          <PrimaryButton
            variant="purple"
            size="md"
            onClick={() => router.push("/services")}
            className="w-full sm:w-auto px-7"
          >
            <span>Explore Services</span>
            <ArrowRight className="h-4 w-4" />
          </PrimaryButton>
        </div>
      </div>
    </PageContainer>
  );
}
