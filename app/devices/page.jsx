"use client";

import { useRouter } from "next/navigation";
import PageContainer from "@/components/layout/PageContainer";
import DeviceCard from "@/components/wallet/DeviceCard";
import { DEVICES } from "@/lib/constants";
import { useWalletStore } from "@/lib/store";

export default function DevicesPage() {
  const router = useRouter();
  const selectedDeviceId = useWalletStore((s) => s.selectedDeviceId);
  const setSelectedDeviceId = useWalletStore((s) => s.setSelectedDeviceId);

  const handleSelectDevice = (deviceId) => {
    setSelectedDeviceId(deviceId);
    router.push("/connecting");
  };

  return (
    <PageContainer backHref="/" maxWidth="max-w-[1600px]" className="px-2 sm:px-6 lg:px-10">
      <div className="w-full space-y-6 py-2">
        <h1 className="wallet-heading text-center text-2xl sm:text-3xl text-white">
          WHAT&apos;S YOUR LEDGER?
        </h1>

        <div className="grid w-full grid-cols-2 gap-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 items-stretch">
          {DEVICES.map((device) => (
            <DeviceCard
              key={device.id}
              device={device}
              isSelected={selectedDeviceId === device.id}
              onSelect={handleSelectDevice}
            />
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
