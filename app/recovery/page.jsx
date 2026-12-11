"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import PageContainer from "@/components/layout/PageContainer";
import RecoveryDemo from "@/components/security/RecoveryDemo";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { RecoveryVaultIllustration } from "@/components/illustrations/WalletIllustrations";
import { useWalletStore } from "@/lib/store";

export default function RecoveryPage() {
  const router = useRouter();
  const setVerificationCompleted = useWalletStore(
    (s) => s.setVerificationCompleted
  );

  const handleContinue = () => {
    setVerificationCompleted(true);
    router.push("/verification");
  };

  return (
    <PageContainer backHref="/security" maxWidth="max-w-[1600px]" glow>
      <div className="wallet-card rounded-2xl p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Panel: Vault Illustration & Official Hardware Guidance matching 0BD205D8 / A8327EFE */}
          <div className="lg:col-span-4 flex flex-col items-center justify-between rounded-2xl border border-white/8 bg-[#0D0C14]/90 p-6 text-center space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/35 bg-violet-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet-200">
              <ShieldCheck className="h-3.5 w-3.5 text-violet-400" />
              Demo Layout Preview
            </span>

            <RecoveryVaultIllustration className="h-48 w-48 sm:h-52 sm:w-52" />

            <div className="space-y-2 text-left rounded-xl border border-white/10 bg-[#14131E] p-4 text-xs leading-relaxed text-zinc-400">
              <div className="font-semibold text-white">
                How Official Recovery Works
              </div>
              <p>
                Genuine wallet restoration must only be performed inside the
                manufacturer&apos;s official application or directly on a
                verified hardware device.
              </p>
              <p className="text-zinc-500">
                Actual recovery functionality remains disabled in this frontend
                preview until authorized hardware integrations are connected.
              </p>
            </div>
          </div>

          {/* Right Panel: Recovery Phrase Format Selector & Sample Grid */}
          <div className="lg:col-span-8 space-y-5">
            <div className="space-y-2">
              <h1 className="wallet-heading text-2xl sm:text-3xl text-white">
                WALLET RECOVERY{" "}
                <span className="wallet-purple-gradient-text">
                  STRUCTURE DEMO
                </span>
              </h1>
              <p className="wallet-subtitle leading-relaxed">
                Explore how 12, 18, and 24-word recovery phrase grids are
                organized. No input fields are active and no words are
                collected, validated, or stored.
              </p>
            </div>

            <RecoveryDemo />

            <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 pt-2 border-t border-white/10">
              <PrimaryButton
                variant="outline"
                size="md"
                onClick={() => router.push("/security")}
                className="w-full sm:w-auto"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Security
              </PrimaryButton>
              <PrimaryButton
                variant="purple"
                size="md"
                onClick={handleContinue}
                className="w-full sm:w-auto px-7"
              >
                <span>Complete Demo</span>
                <ArrowRight className="h-4 w-4" />
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
