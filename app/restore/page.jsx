"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldAlert } from "lucide-react";
import PageContainer from "@/components/layout/PageContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { RecoveryVaultIllustration } from "@/components/illustrations/WalletIllustrations";

export default function RestoreWalletPage() {
  const router = useRouter();

  return (
    <PageContainer backHref="/services" maxWidth="max-w-[1000px]" glow>
      <div className="wallet-card rounded-2xl border border-[#292929] bg-[#151515] p-6 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 flex flex-col items-center rounded-2xl border border-[#292929] bg-[#111111] p-6 text-center space-y-4">
            <RecoveryVaultIllustration className="h-44 w-44" />
            <p className="text-xs text-[#999999] leading-relaxed">
              Restoration happens on official hardware or in the
              manufacturer&apos;s verified application — never in a browser form.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <h1 className="wallet-heading text-2xl sm:text-3xl text-white">
                RESTORE{" "}
                <span className="wallet-purple-gradient-text">YOUR LEDGER</span>
              </h1>
              <p className="wallet-subtitle">
                This page explains how restoration is supposed to work. It does
                not collect a recovery phrase or restore any wallet.
              </p>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-100">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <p>
                Never type, paste, photograph, or upload your recovery phrase on
                this website or any other site. Anyone asking you to do so is
                unsafe.
              </p>
            </div>

            <ul className="space-y-3 text-sm text-zinc-300">
              <li className="rounded-xl border border-[#292929] bg-[#111111] px-4 py-3">
                Use only the official wallet application published by the
                hardware manufacturer.
              </li>
              <li className="rounded-xl border border-[#292929] bg-[#111111] px-4 py-3">
                Enter recovery words only on the device itself, following the
                vendor&apos;s on-device prompts.
              </li>
              <li className="rounded-xl border border-[#292929] bg-[#111111] px-4 py-3">
                Verify every receive address on the hardware screen before
                transferring funds.
              </li>
            </ul>

            <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 pt-2">
              <PrimaryButton
                variant="outline"
                size="md"
                onClick={() => router.push("/services")}
                className="w-full sm:w-auto"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </PrimaryButton>
              <PrimaryButton
                variant="purple"
                size="md"
                onClick={() => router.push("/help")}
                className="w-full sm:w-auto"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
