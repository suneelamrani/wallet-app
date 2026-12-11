"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import PageContainer from "@/components/layout/PageContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { ServiceSetupIllustration } from "@/components/illustrations/WalletIllustrations";
import { DEVICES } from "@/lib/constants";
import { useWalletStore } from "@/lib/store";

const STEPS = [
  "Unbox hardware purchased from an official manufacturer channel.",
  "Install only the vendor's signed companion application.",
  "Initialize the device on-screen and write the recovery phrase on paper, offline.",
  "Confirm that this website never creates wallets or stores keys.",
];

export default function SetupWalletPage() {
  const router = useRouter();
  const selectedDeviceId = useWalletStore((s) => s.selectedDeviceId);
  const device = DEVICES.find((d) => d.id === selectedDeviceId);

  return (
    <PageContainer backHref="/services" maxWidth="max-w-[1600px]" glow>
      <div className="wallet-card rounded-2xl border border-[#292929] bg-[#151515] p-6 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="wallet-heading text-2xl sm:text-3xl text-white">
            SETUP{" "}
            <span className="wallet-purple-gradient-text">NEW LEDGER</span>
          </h1>
          <p className="wallet-subtitle mx-auto max-w-lg">
            Actual wallet creation must be performed through verified
            manufacturer software or on the hardware device
            {device ? ` (${device.name})` : ""}.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="rounded-xl border border-[#292929] bg-[#111111] px-10 py-6">
            <ServiceSetupIllustration className="h-32 w-40" />
          </div>
        </div>

        <ol className="space-y-3">
          {STEPS.map((step, index) => (
            <li
              key={step}
              className="flex items-start gap-3 rounded-xl border border-[#292929] bg-[#111111] px-4 py-3 text-sm text-zinc-300"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#292929] text-xs font-bold text-[#A34DFF]">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>

        <div className="flex items-start gap-2 rounded-xl border border-[#292929] bg-[#111111] px-4 py-3 text-xs text-[#999999]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          Security guidance: keep recovery words offline, verify firmware from
          official sources, and confirm every transaction on the device display.
        </div>

        <div className="flex justify-center">
          <PrimaryButton
            variant="purple"
            size="md"
            onClick={() => router.push("/services")}
            className="min-w-[180px]"
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" />
          </PrimaryButton>
        </div>
      </div>
    </PageContainer>
  );
}
