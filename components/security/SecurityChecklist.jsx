"use client";

import { LockKeyhole, ShieldAlert } from "lucide-react";

const CHECKPOINT_STEPS = [
  {
    number: 1,
    title: "Follow each security awareness step in order",
    description:
      "Review how Wallet App structures hardware companion checks without ever accessing private key material.",
  },
  {
    number: 2,
    title:
      "Never share recovery phrases, PINs, or private keys with websites or support agents",
    description:
      "No legitimate team member, website, or diagnostic tool will ever ask you to type, read, or upload your recovery words, PIN, or private keys.",
    highlight: true,
  },
  {
    number: 3,
    title: "Verify actions only on your official hardware device screen",
    description:
      "Actual wallet setup, firmware updates, and recovery procedures must always occur strictly inside official manufacturer apps and on the device itself.",
  },
];

const CHECK_TOPICS = [
  {
    title: "Configuration hygiene",
    detail:
      "Explains how account structures and derivation paths stay isolated on hardware.",
  },
  {
    title: "Client & firmware awareness",
    detail:
      "Encourages keeping companion software and hardware firmware updated from official sources.",
  },
  {
    title: "Connection & permission review",
    detail:
      "Reminds users to audit connected sessions and revoke unused permissions regularly.",
  },
];

export default function SecurityChecklist() {
  return (
    <div className="max-h-[360px] overflow-y-auto pr-3 wallet-scrollbar space-y-6">
      {/* Numbered timeline matching screenshot 2BCFFF2F */}
      <div className="relative space-y-5">
        <div
          aria-hidden="true"
          className="absolute left-[15px] top-4 bottom-4 w-px bg-white/10"
        />
        {CHECKPOINT_STEPS.map((step) => (
          <div key={step.number} className="relative flex items-start gap-4">
            <div
              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${
                step.highlight
                  ? "border-amber-400/50 bg-amber-500/15 text-amber-300"
                  : "border-white/15 bg-[#1B1927] text-zinc-200"
              }`}
            >
              {step.number}
            </div>
            <div className="space-y-1 pt-0.5">
              <h3 className="text-sm font-semibold text-white leading-snug">
                {step.title}
              </h3>
              <p className="text-xs leading-relaxed text-zinc-400">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Warning box */}
      <div className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-200">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
        <div>
          <strong>Critical Security Rule:</strong> Any website or person asking
          you to enter your 12, 18, or 24-word recovery phrase online is unsafe.
          Keep your phrase offline at all times.
        </div>
      </div>

      {/* What the check looks at (matching screenshot E574850A) */}
      <div className="border-t border-white/10 pt-4 space-y-3">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
          <LockKeyhole className="h-3.5 w-3.5 text-violet-400" />
          What Security Awareness Covers
        </div>
        <ul className="space-y-2.5 text-xs">
          {CHECK_TOPICS.map((topic) => (
            <li key={topic.title} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
              <span className="text-zinc-400">
                <strong className="text-zinc-200">{topic.title}</strong> —{" "}
                {topic.detail}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
