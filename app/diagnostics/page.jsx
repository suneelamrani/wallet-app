"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import PageContainer from "@/components/layout/PageContainer";
import DiagnosticCard from "@/components/diagnostics/DiagnosticCard";
import {
  WiredCheckIllustration,
  WirelessCheckIllustration,
} from "@/components/illustrations/WalletIllustrations";
import { DEVICES, DIAGNOSTIC_METHODS } from "@/lib/constants";
import { useWalletStore } from "@/lib/store";

export default function DiagnosticsPage() {
  const router = useRouter();
  const selectedDeviceId = useWalletStore((s) => s.selectedDeviceId);
  const diagnosticMethod = useWalletStore((s) => s.diagnosticMethod);
  const setDiagnosticMethod = useWalletStore((s) => s.setDiagnosticMethod);

  const selectedDevice = DEVICES.find((d) => d.id === selectedDeviceId);

  const handleChooseMethod = (methodId) => {
    if (!selectedDeviceId) {
      toast.error("Please select a hardware device first.");
      router.push("/devices");
      return;
    }
    setDiagnosticMethod(methodId);
    router.push("/diagnostics/loading");
  };

  return (
    <PageContainer backHref="/services" maxWidth="max-w-4xl" glow>
      <div className="wallet-card rounded-2xl border border-[#292929] bg-[#151515] p-6 sm:p-10 space-y-7 text-center">
        <div className="space-y-2.5">
          <h1 className="wallet-heading text-2xl sm:text-3xl text-white">
            RUN A DEVICE{" "}
            <span className="wallet-purple-gradient-text">
              DIAGNOSTIC CHECK
            </span>
          </h1>
          <p className="wallet-subtitle mx-auto max-w-lg">
            Choose wireless or wired demonstration mode
            {selectedDevice ? ` for ${selectedDevice.name}` : ""}.
          </p>
        </div>

        {!selectedDevice ? (
          <div className="mx-auto flex max-w-md items-center justify-between gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
            <span className="flex items-center gap-2 text-left">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
              No device profile selected yet.
            </span>
            <Link
              href="/devices"
              className="shrink-0 rounded-lg wallet-purple-btn px-3 py-1.5 font-semibold text-white"
            >
              Select Device
            </Link>
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-full border border-[#292929] bg-[#111111] px-4 py-1.5 text-xs text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Selected profile:{" "}
            <strong className="text-white">{selectedDevice.name}</strong>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {DIAGNOSTIC_METHODS.map((method) => (
            <DiagnosticCard
              key={method.id}
              method={method}
              isSelected={diagnosticMethod === method.id}
              illustration={
                method.id === "wireless" ? (
                  <WirelessCheckIllustration />
                ) : (
                  <WiredCheckIllustration />
                )
              }
              onSelect={(id) => setDiagnosticMethod(id)}
              onContinue={(id) => handleChooseMethod(id)}
            />
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
