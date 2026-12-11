"use client";

import { motion } from "framer-motion";

export function HeroHexGridBackground() {
  // Isometric staggered dark hex tiles + glowing central pillars matching screenshot C5B0E16F
  const tileSymbols = [
    "₿", "Ξ", "₮", "◎", "✕", "Ł", "Ð", "◈", "⬡", "✦", "₿", "Ξ",
    "₮", "◎", "✕", "Ł", "Ð", "◈", "⬡", "✦", "₿", "Ξ", "₮", "◎",
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle tilted hex mosaic background */}
      <div className="absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black_40%,transparent_100%)]">
        <div
          className="grid grid-cols-8 sm:grid-cols-12 gap-3 -rotate-12 scale-125 translate-y-[-6%]"
        >
          {Array.from({ length: 72 }).map((_, idx) => {
            const symbol = tileSymbols[idx % tileSymbols.length];
            const isLit = idx % 7 === 0 || idx % 11 === 0;
            return (
              <div
                key={idx}
                className={`aspect-square rounded-2xl border flex items-center justify-center text-lg sm:text-2xl font-bold transition-colors ${
                  isLit
                    ? "border-violet-500/20 bg-[#141220]/90 text-zinc-500/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                    : "border-white/[0.04] bg-[#0e0d15]/90 text-zinc-700/45"
                }`}
              >
                {symbol}
              </div>
            );
          })}
        </div>
      </div>

      {/* Central multi-color ambient underglow behind pillars */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[45%] flex items-center justify-center">
        <div className="h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-gradient-to-tr from-cyan-500/15 via-violet-600/20 to-amber-500/15 blur-[90px]" />
      </div>
    </div>
  );
}

export function HeroCentralPillarsIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative mx-auto flex h-56 w-72 sm:h-64 sm:w-88 items-center justify-center"
    >
      {/* Ambient radial halos */}
      <div className="absolute inset-6 rounded-full bg-violet-600/20 blur-3xl" />
      <svg
        viewBox="0 0 360 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.8)]"
      >
        <defs>
          <linearGradient id="btcGrad" x1="150" y1="30" x2="210" y2="170" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FB923C" />
            <stop offset="0.55" stopColor="#EA580C" />
            <stop offset="1" stopColor="#1C1917" />
          </linearGradient>
          <linearGradient id="ethGrad" x1="90" y1="55" x2="150" y2="185" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="0.55" stopColor="#2563EB" />
            <stop offset="1" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="solGrad" x1="155" y1="110" x2="215" y2="230" gradientUnits="userSpaceOnUse">
            <stop stopColor="#C084FC" />
            <stop offset="0.55" stopColor="#7C3AED" />
            <stop offset="1" stopColor="#1E1B4B" />
          </linearGradient>
          <linearGradient id="usdtGrad" x1="95" y1="125" x2="145" y2="225" gradientUnits="userSpaceOnUse">
            <stop stopColor="#34D399" />
            <stop offset="0.6" stopColor="#059669" />
            <stop offset="1" stopColor="#064E3B" />
          </linearGradient>
          <linearGradient id="vaultDark" x1="215" y1="85" x2="275" y2="205" gradientUnits="userSpaceOnUse">
            <stop stopColor="#52525B" />
            <stop offset="0.5" stopColor="#27272A" />
            <stop offset="1" stopColor="#09090B" />
          </linearGradient>
        </defs>

        {/* Back Center Tall Pillar (Bitcoin Amber) */}
        <g>
          <polygon points="180,26 222,48 180,70 138,48" fill="#FDBA74" fillOpacity="0.95" />
          <polygon points="138,48 180,70 180,152 138,130" fill="url(#btcGrad)" />
          <polygon points="180,70 222,48 222,130 180,152" fill="#9A3412" />
          <text x="180" y="55" textAnchor="middle" fill="#FFF7ED" fontSize="20" fontWeight="800" opacity="0.9">
            ₿
          </text>
        </g>

        {/* Left Mid Pillar (Ethereum Cyan/Blue) */}
        <g>
          <polygon points="120,62 162,84 120,106 78,84" fill="#7DD3FC" fillOpacity="0.9" />
          <polygon points="78,84 120,106 120,180 78,158" fill="url(#ethGrad)" />
          <polygon points="120,106 162,84 162,158 120,180" fill="#1E3A8A" />
          <polygon points="120,73 130,84 120,95 110,84" fill="#E0F2FE" opacity="0.9" />
        </g>

        {/* Right Mid Pillar (Obsidian Slate) */}
        <g>
          <polygon points="242,76 284,98 242,120 200,98" fill="#71717A" />
          <polygon points="200,98 242,120 242,190 200,168" fill="url(#vaultDark)" />
          <polygon points="242,120 284,98 284,168 242,190" fill="#18181B" />
          <path d="M232 91 L252 105 M252 91 L232 105" stroke="#E4E4E7" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* Front Left Pillar (Emerald) */}
        <g>
          <polygon points="124,132 162,152 124,172 86,152" fill="#6EE7B7" />
          <polygon points="86,152 124,172 124,218 86,198" fill="url(#usdtGrad)" />
          <polygon points="124,172 162,152 162,198 124,218" fill="#065F46" />
          <text x="124" y="158" textAnchor="middle" fill="#ECFDF5" fontSize="15" fontWeight="700">
            ₮
          </text>
        </g>

        {/* Front Center Pillar (Violet) */}
        <g>
          <polygon points="186,110 228,132 186,154 144,132" fill="#DDD6FE" />
          <polygon points="144,132 186,154 186,222 144,200" fill="url(#solGrad)" />
          <polygon points="186,154 228,132 228,200 186,222" fill="#4C1D95" />
          <path d="M174 127 H198 M171 133 H195 M174 139 H198" stroke="#F5F3FF" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </svg>
    </motion.div>
  );
}

export function ServiceManageIllustration({ className = "w-32 h-28" }) {
  return (
    <svg viewBox="0 0 180 140" fill="none" className={className}>
      {/* Open isometric box */}
      <polygon points="42,72 90,48 138,72 90,96" stroke="#E4E4E7" strokeWidth="1.8" fill="#1E1B2E" />
      <polygon points="42,72 90,96 90,126 42,102" stroke="#E4E4E7" strokeWidth="1.8" fill="#111019" />
      <polygon points="90,96 138,72 138,102 90,126" stroke="#E4E4E7" strokeWidth="1.8" fill="#171521" />
      {/* Box flaps */}
      <polygon points="42,72 24,56 72,32 90,48" stroke="#A1A1AA" strokeWidth="1.5" fill="#111019" />
      <polygon points="138,72 156,56 108,32 90,48" stroke="#A1A1AA" strokeWidth="1.5" fill="#171521" />
      {/* Hardware device inside box */}
      <rect x="76" y="28" width="28" height="46" rx="4" transform="rotate(-12 76 28)" fill="#272538" stroke="#FFFFFF" strokeWidth="1.8" />
      <rect x="83" y="36" width="14" height="22" rx="2" transform="rotate(-12 83 36)" stroke="#A78BFA" strokeWidth="1.4" />
      {/* NEW / Shield badge */}
      <g transform="translate(118, 22)">
        <rect x="0" y="0" width="34" height="18" rx="9" fill="#FFFFFF" />
        <text x="17" y="12.5" textAnchor="middle" fill="#08070D" fontSize="8.5" fontWeight="800">
          SHIELD
        </text>
      </g>
    </svg>
  );
}

export function ServiceDiagnosticIllustration({ className = "w-32 h-28" }) {
  return (
    <svg viewBox="0 0 180 140" fill="none" className={className}>
      {/* Isometric laptop */}
      <polygon points="40,42 96,18 96,68 40,92" fill="#171521" stroke="#FFFFFF" strokeWidth="1.8" />
      <polygon points="48,47 88,29 88,62 48,80" fill="#232036" stroke="#A78BFA" strokeWidth="1.2" />
      <polygon points="40,92 96,68 134,88 78,112" fill="#1E1B2E" stroke="#FFFFFF" strokeWidth="1.8" />
      {/* Dotted connection line */}
      <path d="M98 48 H126 V72" stroke="#A78BFA" strokeWidth="1.6" strokeDasharray="3 3" />
      {/* Check gauge circle */}
      <circle cx="132" cy="54" r="14" fill="#111019" stroke="#FFFFFF" strokeWidth="1.8" />
      <path d="M126 54 L130 58 L139 49" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Hardware stick */}
      <rect x="108" y="92" width="44" height="16" rx="4" transform="rotate(-18 108 92)" fill="#272538" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="116" cy="96" r="3" fill="#A78BFA" />
    </svg>
  );
}

export function ServiceRecoveryIllustration({ className = "w-32 h-28" }) {
  return (
    <svg viewBox="0 0 180 140" fill="none" className={className}>
      {/* Numbered sheet cards */}
      <rect x="44" y="24" width="52" height="66" rx="4" fill="#171521" stroke="#FFFFFF" strokeWidth="1.7" />
      <path d="M54 38 H84 M54 48 H84 M54 58 H76 M54 68 H80" stroke="#A1A1AA" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="74" y="34" width="52" height="66" rx="4" fill="#1E1B2E" stroke="#FFFFFF" strokeWidth="1.7" />
      <path d="M84 48 H114 M84 58 H114 M84 68 H106 M84 78 H110" stroke="#C4B5FD" strokeWidth="1.6" strokeLinecap="round" />
      {/* Circular arrows */}
      <path
        d="M36 68 C36 42, 62 20, 90 20 C118 20, 144 42, 144 68"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <path
        d="M144 74 C144 100, 118 120, 90 120 C62 120, 36 100, 36 74"
        stroke="#A78BFA"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <polygon points="32,76 41,72 38,82" fill="#A78BFA" />
      {/* Small device overlay */}
      <rect x="64" y="92" width="52" height="18" rx="5" fill="#111019" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="74" cy="101" r="3.5" stroke="#FFFFFF" strokeWidth="1.4" />
    </svg>
  );
}

export function ServiceDeviceInfoIllustration({ className = "w-32 h-28" }) {
  return (
    <svg viewBox="0 0 180 140" fill="none" className={className}>
      {/* Open manual / guide book */}
      <polygon points="34,62 90,38 90,94 34,118" fill="#171521" stroke="#FFFFFF" strokeWidth="1.8" />
      <polygon points="90,38 146,62 146,118 90,94" fill="#1E1B2E" stroke="#FFFFFF" strokeWidth="1.8" />
      <path d="M46 68 L78 54 M46 79 L78 65 M46 90 L72 79" stroke="#A1A1AA" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M102 54 L134 68 M102 65 L134 79 M102 76 L128 87" stroke="#C4B5FD" strokeWidth="1.6" strokeLinecap="round" />
      {/* Floating shield */}
      <path
        d="M90 14 L106 20 V33 C106 43 98 50 90 53 C82 50 74 43 74 33 V20 L90 14Z"
        fill="#111019"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <path d="M84 32 L88 36 L96 27" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ServiceSecurityIllustration({ className = "w-32 h-28" }) {
  return (
    <svg viewBox="0 0 180 140" fill="none" className={className}>
      {/* Dotted circular platform */}
      <ellipse cx="90" cy="96" rx="56" ry="24" fill="#111019" stroke="#71717A" strokeWidth="1.4" strokeDasharray="3 3" />
      {/* Hardware stick on platform */}
      <rect x="64" y="84" width="54" height="16" rx="4" transform="rotate(-14 64 84)" fill="#272538" stroke="#FFFFFF" strokeWidth="1.8" />
      {/* Padlock */}
      <rect x="46" y="54" width="22" height="20" rx="3" fill="#171521" stroke="#FFFFFF" strokeWidth="1.7" />
      <path d="M51 54 V48 C51 44 63 44 63 48 V54" stroke="#FFFFFF" strokeWidth="1.7" />
      {/* Magnifying glass */}
      <ellipse cx="92" cy="36" rx="28" ry="14" fill="#1E1B2E" fillOpacity="0.8" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M114 44 L140 58" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="92" cy="36" r="6" stroke="#A78BFA" strokeWidth="1.8" />
    </svg>
  );
}

export function WirelessCheckIllustration({ className = "w-36 h-32" }) {
  return (
    <svg viewBox="0 0 180 150" fill="none" className={className}>
      {/* Wireless emitter base */}
      <polygon points="36,88 90,62 144,88 90,114" fill="#1E1B2E" stroke="#FFFFFF" strokeWidth="1.8" />
      <polygon points="36,88 90,114 90,126 36,100" fill="#111019" stroke="#A1A1AA" strokeWidth="1.5" />
      <polygon points="90,114 144,88 144,100 90,126" fill="#171521" stroke="#A1A1AA" strokeWidth="1.5" />
      {/* Hardware device */}
      <rect x="68" y="64" width="44" height="18" rx="4" transform="rotate(-18 68 64)" fill="#272538" stroke="#FFFFFF" strokeWidth="1.8" />
      {/* Wireless arcs */}
      <path d="M74 44 C84 36, 98 36, 108 44" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
      <path d="M80 51 C86 46, 96 46, 102 51" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" />
      {/* Floating check */}
      <circle cx="132" cy="38" r="12" fill="#111019" stroke="#FFFFFF" strokeWidth="1.6" />
      <path d="M127 38 L130 41 L137 34" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function WiredCheckIllustration({ className = "w-36 h-32" }) {
  return (
    <svg viewBox="0 0 180 150" fill="none" className={className}>
      {/* Laptop */}
      <polygon points="56,28 134,54 114,98 36,72" fill="#1E1B2E" stroke="#FFFFFF" strokeWidth="1.8" />
      <polygon points="62,36 125,58 110,90 47,68" fill="#38BDF8" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="1.2" />
      <polygon points="36,72 114,98 142,120 64,94" fill="#171521" stroke="#FFFFFF" strokeWidth="1.8" />
      {/* USB Cable & Device */}
      <path d="M64 94 C44 102, 42 120, 68 124" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" />
      <rect x="68" y="114" width="46" height="14" rx="4" fill="#272538" stroke="#FFFFFF" strokeWidth="1.8" />
      <rect x="114" y="117" width="8" height="8" rx="1" fill="#E4E4E7" />
    </svg>
  );
}

export function ServiceSetupIllustration({ className = "w-32 h-28" }) {
  return (
    <svg viewBox="0 0 180 140" fill="none" className={className}>
      <polygon points="48,78 90,56 132,78 90,100" stroke="#FFFFFF" strokeWidth="1.8" fill="#151515" />
      <polygon points="48,78 90,100 90,124 48,102" stroke="#FFFFFF" strokeWidth="1.8" fill="#111111" />
      <polygon points="90,100 132,78 132,102 90,124" stroke="#FFFFFF" strokeWidth="1.8" fill="#1a1a1a" />
      <rect x="78" y="40" width="24" height="40" rx="4" fill="#151515" stroke="#FFFFFF" strokeWidth="1.8" />
      <rect x="84" y="48" width="12" height="18" rx="1.5" stroke="#A34DFF" strokeWidth="1.4" />
      <circle cx="132" cy="40" r="14" fill="#151515" stroke="#FFFFFF" strokeWidth="1.6" />
      <path d="M126 40 H138 M132 34 V46" stroke="#A34DFF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MalfunctionWarningIllustration({ className = "w-40 h-36" }) {
  return (
    <svg viewBox="0 0 200 160" fill="none" className={className}>
      <path
        d="M100 18 L178 150 H22 L100 18Z"
        fill="#1a0d0d"
        stroke="#F87171"
        strokeWidth="2.2"
      />
      <path d="M100 58 V104" stroke="#FECACA" strokeWidth="8" strokeLinecap="round" />
      <circle cx="100" cy="122" r="5.5" fill="#FECACA" />
      <rect x="78" y="118" width="44" height="14" rx="3" fill="#151515" stroke="#FFFFFF" strokeWidth="1.4" />
    </svg>
  );
}

export function RecoveryVaultIllustration({ className = "w-56 h-56" }) {
  return (
    <svg viewBox="0 0 240 240" fill="none" className={className}>
      {/* Central open cube vault */}
      <polygon points="70,92 120,66 170,92 120,118" fill="#1E1B2E" stroke="#FFFFFF" strokeWidth="2" />
      <polygon points="70,92 120,118 120,168 70,142" fill="#111019" stroke="#FFFFFF" strokeWidth="2" />
      <polygon points="120,118 170,92 170,142 120,168" fill="#171521" stroke="#FFFFFF" strokeWidth="2" />
      {/* Vault dial */}
      <circle cx="145" cy="130" r="13" fill="#08070D" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="145" cy="130" r="5" stroke="#A78BFA" strokeWidth="1.8" />
      {/* Open lid */}
      <polygon points="70,92 48,66 98,40 120,66" fill="#272538" stroke="#FFFFFF" strokeWidth="1.8" />
      {/* Coin emerging */}
      <ellipse cx="122" cy="74" rx="18" ry="21" fill="#171521" stroke="#FFFFFF" strokeWidth="2" />
      <text x="122" y="81" textAnchor="middle" fill="#A78BFA" fontSize="20" fontWeight="800">
        ◈
      </text>
      {/* Connected network cubes */}
      <path d="M70 142 L44 162 M170 142 L196 162 M120 168 L120 194" stroke="#71717A" strokeWidth="1.6" strokeDasharray="4 4" />
      {/* Small left cube */}
      <polygon points="24,162 44,152 64,162 44,172" fill="#171521" stroke="#E4E4E7" strokeWidth="1.5" />
      <polygon points="24,162 44,172 44,192 24,182" fill="#111019" stroke="#E4E4E7" strokeWidth="1.5" />
      <polygon points="44,172 64,162 64,182 44,192" fill="#1E1B2E" stroke="#E4E4E7" strokeWidth="1.5" />
      {/* Small right cube */}
      <polygon points="176,162 196,152 216,162 196,172" fill="#171521" stroke="#E4E4E7" strokeWidth="1.5" />
      <polygon points="176,162 196,172 196,192 176,182" fill="#111019" stroke="#E4E4E7" strokeWidth="1.5" />
      <polygon points="196,172 216,162 216,182 196,192" fill="#1E1B2E" stroke="#E4E4E7" strokeWidth="1.5" />
      {/* Bottom core node */}
      <rect x="106" y="194" width="28" height="28" rx="6" fill="#111019" stroke="#A78BFA" strokeWidth="1.8" />
      <path d="M115 204 L118 213 L120 207 L122 213 L125 204" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
