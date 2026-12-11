"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import PageContainer from "@/components/layout/PageContainer";
import SecurityChecklist from "@/components/security/SecurityChecklist";
import AcknowledgeToggle from "@/components/security/AcknowledgeToggle";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { useWalletStore } from "@/lib/store";

export default function SecurityPage() {
  const router = useRouter();
  const securityAcknowledged = useWalletStore((s) => s.securityAcknowledged);
  const setSecurityAcknowledged = useWalletStore(
    (s) => s.setSecurityAcknowledged
  );
  const selectedService = useWalletStore((s) => s.selectedService);

  const backHref =
    selectedService === "security" ? "/services" : "/protection";

  const handleNext = () => {
    if (!securityAcknowledged) {
      toast.error(
        "Please confirm that you have read the security checkpoint guidelines."
      );
      return;
    }
    router.push("/services");
  };

  return (
    <PageContainer backHref={backHref} maxWidth="max-w-[800px]" glow>
      <div className="wallet-card rounded-2xl border border-[#292929] bg-[#151515] p-6 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="wallet-heading text-2xl sm:text-3xl text-white">
            SECURITY{" "}
            <span className="wallet-purple-gradient-text">CHECKPOINT</span>
          </h1>
          <p className="wallet-subtitle mx-auto max-w-lg">
            Review these instructions. This page never asks for passwords, PINs,
            recovery phrases, or private keys.
          </p>
        </div>

        <SecurityChecklist />

        <AcknowledgeToggle
          checked={securityAcknowledged}
          onChange={setSecurityAcknowledged}
          label="I have read and understood the security checkpoint guidelines"
        />

        <div className="flex justify-center pt-1">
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
