"use client";

const SECTIONS = [
  {
    title: "Introductory notice",
    body: "This page demonstrates how a Wallet Protection Policy screen can be presented in the companion UI. It is sample interface copy for layout and navigation only.",
  },
  {
    title: "Coverage information (demonstration)",
    body: "No insurance, replacement, or reimbursement coverage is active through this website. Any coverage a user may have must be confirmed with the hardware manufacturer or a licensed provider through official channels. This screen does not create, verify, or activate a policy.",
  },
  {
    title: "Safeguard concepts shown here",
    body: "The sections below illustrate typical awareness topics: phishing resistance, on-device transaction review, and keeping recovery material offline. They are educational placeholders, not contractual benefits.",
  },
  {
    title: "Technical support information",
    body: "Real technical support is provided only by the official manufacturer. Support agents will never ask for a recovery phrase, PIN, or private key. This app does not open live support tickets or collect device secrets.",
  },
  {
    title: "What this preview does not include",
    body: "This frontend does not custody assets, issue claims, guarantee hardware, or connect to blockchain networks. Local demo progress is limited to non-sensitive UI selections stored in the browser.",
  },
];

export default function PolicySection() {
  return (
    <div className="max-h-[340px] overflow-y-auto pr-3 wallet-scrollbar space-y-5 text-sm leading-relaxed text-zinc-300">
      <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
        <strong>Demonstration content:</strong> The following policy text is
        unlabeled sample UI. It is not an active protection plan and does not
        describe verified insurance coverage.
      </div>

      {SECTIONS.map((section) => (
        <section key={section.title} className="space-y-2">
          <h3 className="text-base font-semibold text-white">{section.title}</h3>
          <p className="text-zinc-300/90 text-xs sm:text-sm">{section.body}</p>
        </section>
      ))}
    </div>
  );
}
