"use client";

import { EyeOff, Lock, ShieldAlert } from "lucide-react";
import { SAMPLE_WORD_LABELS } from "@/lib/constants";
import { useWalletStore } from "@/lib/store";

const WORD_COUNTS = [12, 18, 24];

export default function RecoveryDemo() {
  const recoveryWordCount = useWalletStore((s) => s.recoveryWordCount);
  const setRecoveryWordCount = useWalletStore((s) => s.setRecoveryWordCount);
  const showPassphraseSlot = useWalletStore((s) => s.showPassphraseSlot);
  const setShowPassphraseSlot = useWalletStore((s) => s.setShowPassphraseSlot);

  const slots = Array.from({ length: recoveryWordCount }, (_, index) => ({
    index: index + 1,
    sampleLabel: SAMPLE_WORD_LABELS[index % SAMPLE_WORD_LABELS.length],
  }));

  return (
    <div className="space-y-5">
      {/* Mandatory non-functional security notice */}
      <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-100">
        <div className="mb-1 flex items-center gap-2 font-semibold text-amber-300">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          Non-Functional Visual Demonstration Only
        </div>
        This interface previews standard 12, 18, and 24-word recovery phrase
        layouts for UI education only. <strong>Input fields are disabled</strong>{" "}
        — never type, paste, or transmit your actual recovery phrase, PIN, or
        private keys on a website. Genuine recovery must only happen inside your
        manufacturer&apos;s official app or directly on a verified hardware
        device.
      </div>

      {/* 12 / 18 / 24 word format selector matching screenshot 0BD205D8 */}
      <div className="grid grid-cols-3 gap-2.5">
        {WORD_COUNTS.map((count) => {
          const isActive = recoveryWordCount === count;
          return (
            <button
              key={count}
              type="button"
              onClick={() => setRecoveryWordCount(count)}
              className={`rounded-lg border px-3 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? "wallet-purple-btn border-violet-400/50 text-white"
                  : "border-white/15 bg-[#111019] text-zinc-300 hover:border-violet-400/35 hover:text-white"
              }`}
            >
              {count} Words
            </button>
          );
        })}
      </div>

      {/* Read-only sample numbered phrase grid (NO <input> elements) */}
      <div
        aria-label="Read-only sample recovery phrase structure grid"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
      >
        {slots.map((slot) => (
          <div
            key={slot.index}
            className="flex items-center justify-between rounded-lg border border-white/12 bg-[#0D0C14] px-3 py-2 text-xs text-zinc-400 select-none"
          >
            <span>
              <span className="font-mono text-zinc-500 mr-1.5">
                {slot.index}.
              </span>
              <span className="text-zinc-300/80">{slot.sampleLabel}</span>
            </span>
            <Lock className="h-3 w-3 text-zinc-600" />
          </div>
        ))}
      </div>

      {/* Optional sample passphrase layout toggle (non-functional visual indicator) */}
      <div className="rounded-xl border border-white/10 bg-[#111019]/90 p-3.5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-xs sm:text-sm font-medium text-white">
              Show optional passphrase position (demo preview)
            </div>
            <div className="text-[11px] text-zinc-400">
              Visualizes where a 25th BIP39 passphrase sits in official device
              setup.
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={showPassphraseSlot}
            onClick={() => setShowPassphraseSlot(!showPassphraseSlot)}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
              showPassphraseSlot ? "bg-violet-600" : "bg-zinc-700"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                showPassphraseSlot ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {showPassphraseSlot && (
          <div className="mt-3 flex items-center justify-between rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-2 text-xs text-violet-200">
            <span className="flex items-center gap-2">
              <EyeOff className="h-3.5 w-3.5 text-violet-300" />
              25th Word Slot (Sample Layout Placeholder — Read-Only)
            </span>
            <span className="rounded bg-violet-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase">
              Disabled
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
