"use client";

import { AlertTriangle, Cpu, Info } from "lucide-react";

export default function StatusCard({ device, method }) {
  const findings = [
    {
      label: "Simulated connection handshake",
      detail:
        method === "wireless"
          ? "Demo Bluetooth profile returned a placeholder interrupt."
          : "Demo USB bridge returned a placeholder interrupt.",
    },
    {
      label: "Display / secure element preview",
      detail: `${device.screenType} layout could not be confirmed in this demonstration.`,
    },
    {
      label: "Firmware metadata (sample)",
      detail: `${device.firmwareDemo} is sample UI data, not a live firmware read.`,
    },
  ];

  return (
    <div className="space-y-5 text-left">
      <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-500/40 bg-red-500/15 text-red-300">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-red-300">
                Device status card (simulated)
              </div>
              <div className="text-base font-bold text-white">{device.name}</div>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/40 bg-red-500/15 px-3 py-1 text-xs font-semibold text-red-200">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
            Demo fault flag
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-xs">
          <div className="rounded-lg border border-[#292929] bg-[#111111] px-3 py-2">
            <div className="text-[#999999]">Sample firmware</div>
            <div className="font-medium text-zinc-200">{device.firmwareDemo}</div>
          </div>
          <div className="rounded-lg border border-[#292929] bg-[#111111] px-3 py-2">
            <div className="text-[#999999]">Display profile</div>
            <div className="font-medium text-zinc-200">{device.screenType}</div>
          </div>
          <div className="rounded-lg border border-[#292929] bg-[#111111] px-3 py-2">
            <div className="text-[#999999]">Mode</div>
            <div className="font-medium text-zinc-200 capitalize">
              {method} (simulated)
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#292929] bg-[#151515] p-4 sm:p-5">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-300">
          <AlertTriangle className="h-4 w-4 text-red-400" />
          Simulated diagnostic summary
        </div>
        <ul className="space-y-2.5">
          {findings.map((item) => (
            <li
              key={item.label}
              className="flex items-start gap-2.5 text-xs sm:text-sm"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <div>
                <span className="font-medium text-white">{item.label}:</span>{" "}
                <span className="text-[#999999]">{item.detail}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-[#292929] bg-[#151515] p-4 text-xs leading-relaxed text-zinc-300">
        <div className="mb-1.5 flex items-center gap-1.5 font-semibold text-white">
          <Info className="h-4 w-4 text-[#A34DFF]" />
          Recommended next steps (demonstration)
        </div>
        <ul className="list-disc space-y-1 pl-4 text-[#999999]">
          <li>Treat this screen as UI only — it does not prove hardware is damaged.</li>
          <li>
            If a real device misbehaves, use official manufacturer diagnostics and
            support channels.
          </li>
          <li>Never send recovery phrases, PINs, or private keys to a website.</li>
        </ul>
      </div>
    </div>
  );
}
