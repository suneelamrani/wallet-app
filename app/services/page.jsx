"use client";

import { useRouter } from "next/navigation";
import { LifeBuoy } from "lucide-react";
import PageContainer from "@/components/layout/PageContainer";
import ServiceCard from "@/components/wallet/ServiceCard";
import {
  ServiceDiagnosticIllustration,
  ServiceManageIllustration,
  ServiceRecoveryIllustration,
  ServiceSecurityIllustration,
  ServiceSetupIllustration,
} from "@/components/illustrations/WalletIllustrations";
import { WALLET_SERVICES } from "@/lib/constants";
import { useWalletStore } from "@/lib/store";

const ILLUSTRATIONS = {
  manage: <ServiceManageIllustration />,
  diagnostic: <ServiceDiagnosticIllustration />,
  restore: <ServiceRecoveryIllustration />,
  setup: <ServiceSetupIllustration />,
  security: <ServiceSecurityIllustration />,
};

export default function ServicesPage() {
  const router = useRouter();
  const selectedService = useWalletStore((s) => s.selectedService);
  const setSelectedService = useWalletStore((s) => s.setSelectedService);

  const handleSelectService = (service) => {
    setSelectedService(service.id);
    router.push(service.href);
  };

  return (
    <PageContainer backHref="/security-check" maxWidth="max-w-6xl" glow>
      <div className="wallet-card rounded-2xl border border-[#292929] bg-[#151515] p-6 sm:p-10 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="wallet-heading text-2xl sm:text-3xl text-white">
            SELECT A{" "}
            <span className="wallet-purple-gradient-text">WALLET SERVICE</span>
          </h1>
          <p className="wallet-subtitle mx-auto max-w-lg">
            Choose a companion service. Each path is a frontend demonstration
            tied to your selected device profile.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {WALLET_SERVICES.map((service, index) => (
            <div
              key={service.id}
              className={index < 3 ? "lg:col-span-2" : "lg:col-span-3"}
            >
              <ServiceCard
                title={service.title}
                description={service.description}
                illustration={ILLUSTRATIONS[service.id]}
                buttonLabel={service.buttonLabel}
                isSelected={selectedService === service.id}
                onSelect={() => handleSelectService(service)}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => router.push("/help")}
            className="inline-flex items-center gap-2 text-sm text-[#999999] transition hover:text-white cursor-pointer"
          >
            <LifeBuoy className="h-4 w-4 text-[#A34DFF]" />
            Help &amp; Support Center
          </button>
        </div>
      </div>
    </PageContainer>
  );
}
