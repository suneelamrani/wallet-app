"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import PageContainer from "@/components/layout/PageContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { DEVICES } from "@/lib/constants";
import { useWalletStore } from "@/lib/store";

export default function ManageWalletPage() {
  const router = useRouter();
  const selectedDeviceId = useWalletStore((s) => s.selectedDeviceId);
  const device = DEVICES.find((d) => d.id === selectedDeviceId);

  return (
    <PageContainer backHref="/services" maxWidth="max-w-[700px]" glow>
      <div className="wallet-card rounded-2xl border border-[#292929] bg-[#151515] p-6 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="wallet-heading text-2xl sm:text-3xl text-white">
            MANAGE{" "}
            <span className="wallet-purple-gradient-text">YOUR WALLET</span>
          </h1>
          <p className="wallet-subtitle mx-auto max-w-lg">
            Companion overview for the selected device profile. Live balances,
            transfers, and key operations stay on official hardware and vendor
            software.
          </p>
        </div>

        {device ? (
          <div className="rounded-xl border border-[#292929] bg-[#111111] p-5">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-xl border border-[#292929] bg-[#080808]">
                <Image
                  src={device.image}
                  alt={device.name}
                  width={96}
                  height={96}
                  unoptimized
                  className="h-24 w-auto object-contain"
                />
              </div>
              <div className="flex-1 text-center sm:text-left space-y-1">
                <div className="text-lg font-semibold text-white">
                  {device.name}
                </div>
                <p className="text-xs text-[#999999]">{device.tagline}</p>
                <p className="text-xs text-zinc-400">{device.description}</p>
                <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-2 text-[11px] text-zinc-300">
                  {device.connectivity.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#292929] px-2.5 py-1"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 text-center">
            No device selected. Choose a wallet profile first.
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-left text-xs text-zinc-400">
          <div className="rounded-xl border border-[#292929] bg-[#111111] p-4">
            <div className="mb-1 flex items-center gap-1.5 font-semibold text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-[#A34DFF]" />
              Sample firmware label
            </div>
            {device ? device.firmwareDemo : "Unavailable"}
          </div>
          <div className="rounded-xl border border-[#292929] bg-[#111111] p-4">
            <div className="mb-1 font-semibold text-white">Display profile</div>
            {device ? device.screenType : "Unavailable"}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          {!device ? (
            <PrimaryButton
              variant="purple"
              size="md"
              onClick={() => router.push("/devices")}
            >
              Select Device
            </PrimaryButton>
          ) : (
            <>
              <PrimaryButton
                variant="outline"
                size="md"
                onClick={() => router.push("/protection")}
                className="w-full sm:w-auto"
              >
                Protection Policy
              </PrimaryButton>
              <PrimaryButton
                variant="purple"
                size="md"
                onClick={() => router.push("/diagnostics")}
                className="w-full sm:w-auto"
              >
                <span>Run Diagnostic</span>
                <ArrowRight className="h-4 w-4" />
              </PrimaryButton>
            </>
          )}
        </div>
      </div>
    </PageContainer>
  );
}
