"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, RotateCcw } from "lucide-react";
import PageContainer from "@/components/layout/PageContainer";
import StatusCard from "@/components/diagnostics/StatusCard";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { MalfunctionWarningIllustration } from "@/components/illustrations/WalletIllustrations";
import { DEVICES } from "@/lib/constants";
import { useWalletStore } from "@/lib/store";

export default function ResultsPage() {
  const router = useRouter();
  const selectedDeviceId = useWalletStore((s) => s.selectedDeviceId);
  const diagnosticMethod = useWalletStore((s) => s.diagnosticMethod);

  const device =
    DEVICES.find((d) => d.id === selectedDeviceId) || DEVICES[4];
  const method = diagnosticMethod || "wireless";

  return (
    <PageContainer backHref="/diagnostics" maxWidth="max-w-[800px]" glow>
      <div className="wallet-card rounded-2xl border border-[#292929] bg-[#151515] p-6 sm:p-10 text-center space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-3.5 py-1 text-[11px] font-medium text-amber-200">
          Simulated demonstration result — not a live hardware scan
        </div>

        <div className="space-y-2">
          <h1 className="wallet-heading text-2xl sm:text-3xl text-red-400">
            HARDWARE MALFUNCTION DETECTED
          </h1>
          <p className="wallet-subtitle mx-auto max-w-lg">
            This is a labeled UI demonstration of a warning state. No physical
            device was queried, and this screen does not mean your hardware is
            malfunctioning.
          </p>
        </div>

        <div className="flex justify-center">
          <MalfunctionWarningIllustration />
        </div>

        <div className="flex justify-center">
          <div className="relative flex items-center justify-center rounded-xl border border-[#292929] bg-[#111111] px-8 py-4">
            <Image
              src={device.image}
              alt={device.name}
              width={112}
              height={112}
              unoptimized
              className="h-28 w-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)]"
            />
          </div>
        </div>

        <StatusCard device={device} method={method} />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <PrimaryButton
            variant="outline"
            size="md"
            onClick={() => router.push("/diagnostics")}
            className="w-full sm:w-auto"
          >
            <RotateCcw className="h-4 w-4" />
            Re-run Demo Scan
          </PrimaryButton>
          <PrimaryButton
            variant="purple"
            size="md"
            onClick={() => router.push("/protection")}
            className="w-full sm:w-auto px-7"
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" />
          </PrimaryButton>
        </div>
      </div>
    </PageContainer>
  );
}
