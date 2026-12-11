"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import PageContainer from "@/components/layout/PageContainer";
import PolicySection from "@/components/security/PolicySection";
import AcknowledgeToggle from "@/components/security/AcknowledgeToggle";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { useWalletStore } from "@/lib/store";

export default function ProtectionPage() {
  const router = useRouter();
  const policyAccepted = useWalletStore((s) => s.policyAccepted);
  const setPolicyAccepted = useWalletStore((s) => s.setPolicyAccepted);
  const selectedService = useWalletStore((s) => s.selectedService);

  const backHref =
    selectedService === "manage"
      ? "/manage"
      : selectedService === "diagnostic"
        ? "/results"
        : "/services";

  const handleNext = () => {
    if (!policyAccepted) {
      toast.error(
        "Please acknowledge the demonstration Ledger Protection Policy before continuing."
      );
      return;
    }
    router.push("/security");
  };

  return (
    <PageContainer backHref={backHref} maxWidth="max-w-[700px]" glow>
      <div className="wallet-card rounded-2xl border border-[#292929] bg-[#151515] p-6 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center rounded-full border border-[#292929] bg-[#111111] px-3 py-0.5 text-[11px] font-medium text-[#A34DFF]">
            Demonstration policy
          </span>
          <h1 className="wallet-heading text-2xl sm:text-3xl text-white">
            LEDGER{" "}
            <span className="wallet-purple-gradient-text">
              PROTECTION POLICY
            </span>
          </h1>
          <p className="wallet-subtitle mx-auto max-w-lg">
            Review this sample protection framework. It does not activate
            coverage or confirm that a policy exists.
          </p>
        </div>

        <PolicySection />

        <AcknowledgeToggle
          checked={policyAccepted}
          onChange={setPolicyAccepted}
          label="I understand this is demonstration policy text, not an active insurance or coverage contract"
        />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <PrimaryButton
            variant="purple"
            size="md"
            onClick={handleNext}
            className="w-full sm:w-auto min-w-[180px]"
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" />
          </PrimaryButton>
        </div>
      </div>
    </PageContainer>
  );
}
