"use client";

export default function DeviceHardwareSVG({ deviceId, className = "h-44 w-28" }) {
  switch (deviceId) {
    case "wallet-stax":
      return (
        <svg viewBox="0 0 120 190" fill="none" className={className}>
          <rect x="18" y="12" width="84" height="164" rx="14" fill="#1C1B24" stroke="#52525B" strokeWidth="2.5" />
          <rect x="24" y="18" width="72" height="152" rx="10" fill="#E4E4E7" />
          {/* E-ink tiles */}
          <rect x="31" y="28" width="27" height="30" rx="4" fill="#F4F4F5" stroke="#D4D4D8" />
          <rect x="62" y="28" width="27" height="30" rx="4" fill="#F4F4F5" stroke="#D4D4D8" />
          <rect x="31" y="63" width="27" height="30" rx="4" fill="#F4F4F5" stroke="#D4D4D8" />
          <rect x="62" y="63" width="27" height="30" rx="4" fill="#F4F4F5" stroke="#D4D4D8" />
          <rect x="31" y="98" width="27" height="30" rx="4" fill="#F4F4F5" stroke="#D4D4D8" />
          <rect x="62" y="98" width="27" height="30" rx="4" fill="#F4F4F5" stroke="#D4D4D8" />
          <circle cx="44.5" cy="40" r="5" fill="#18181B" />
          <circle cx="75.5" cy="40" r="5" fill="#52525B" />
          <rect x="40" y="74" width="9" height="9" rx="1.5" fill="#27272A" />
          <path d="M72 74 L79 81 M79 74 L72 81" stroke="#27272A" strokeWidth="2" />
          <circle cx="60" cy="152" r="5" stroke="#71717A" strokeWidth="1.5" />
        </svg>
      );

    case "wallet-flex":
      return (
        <svg viewBox="0 0 120 190" fill="none" className={className}>
          <rect x="16" y="26" width="88" height="142" rx="14" fill="#27272A" stroke="#71717A" strokeWidth="2.5" />
          <rect x="23" y="34" width="74" height="94" rx="8" fill="#E4E4E7" />
          <rect x="23" y="132" width="74" height="28" rx="6" fill="#A1A1AA" />
          {/* 4-tile grid */}
          <rect x="29" y="42" width="29" height="34" rx="4" fill="#F4F4F5" stroke="#D4D4D8" />
          <rect x="62" y="42" width="29" height="34" rx="4" fill="#F4F4F5" stroke="#D4D4D8" />
          <rect x="29" y="81" width="29" height="34" rx="4" fill="#F4F4F5" stroke="#D4D4D8" />
          <rect x="62" y="81" width="29" height="34" rx="4" fill="#F4F4F5" stroke="#D4D4D8" />
          <circle cx="43.5" cy="55" r="4.5" fill="#18181B" />
          <circle cx="76.5" cy="55" r="4.5" fill="#52525B" />
          <circle cx="60" cy="146" r="4.5" stroke="#27272A" strokeWidth="1.5" />
        </svg>
      );

    case "wallet-core-gen5":
      return (
        <svg viewBox="0 0 120 190" fill="none" className={className}>
          <rect x="16" y="24" width="88" height="146" rx="16" fill="#09090B" stroke="#3F3F46" strokeWidth="2.5" />
          <rect x="24" y="34" width="72" height="100" rx="8" fill="#E4E4E7" />
          <rect x="30" y="42" width="28" height="34" rx="4" fill="#F4F4F5" stroke="#D4D4D8" />
          <rect x="62" y="42" width="28" height="34" rx="4" fill="#F4F4F5" stroke="#D4D4D8" />
          <rect x="30" y="81" width="28" height="34" rx="4" fill="#F4F4F5" stroke="#D4D4D8" />
          <rect x="62" y="81" width="28" height="34" rx="4" fill="#F4F4F5" stroke="#D4D4D8" />
          <circle cx="44" cy="55" r="4.5" fill="#18181B" />
          <path d="M72 51 L80 59 M80 51 L72 59" stroke="#18181B" strokeWidth="2" />
          <circle cx="88" cy="154" r="5" fill="#27272A" stroke="#52525B" />
        </svg>
      );

    case "wallet-pocket-s":
      return (
        <svg viewBox="0 0 120 190" fill="none" className={className}>
          {/* Main matte body */}
          <rect x="54" y="22" width="34" height="136" rx="6" fill="#18181B" stroke="#52525B" strokeWidth="2" />
          {/* OLED screen strip */}
          <rect x="62" y="48" width="18" height="58" rx="3" fill="#09090B" stroke="#38BDF8" strokeWidth="1.4" />
          <circle cx="71" cy="64" r="3" fill="#38BDF8" />
          <rect x="67" y="76" width="8" height="16" rx="1.5" fill="#E4E4E7" opacity="0.7" />
          {/* Swivel brushed metal arm */}
          <g transform="rotate(-24 71 138)">
            <rect x="52" y="46" width="38" height="114" rx="12" fill="url(#metalSilver)" stroke="#A1A1AA" strokeWidth="1.8" />
            <circle cx="71" cy="140" r="10" fill="#09090B" stroke="#D4D4D8" strokeWidth="2.5" />
            <text x="71" y="95" textAnchor="middle" fill="#3F3F46" fontSize="8" fontWeight="800" transform="rotate(-90 71 95)">
              LEDGER
            </text>
          </g>
          <defs>
            <linearGradient id="metalSilver" x1="52" y1="46" x2="90" y2="160" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D4D4D8" />
              <stop offset="0.5" stopColor="#A1A1AA" />
              <stop offset="1" stopColor="#71717A" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "wallet-pocket-plus":
      return (
        <svg viewBox="0 0 120 190" fill="none" className={className}>
          {/* Matte graphite body */}
          <rect x="52" y="20" width="38" height="140" rx="8" fill="#09090B" stroke="#52525B" strokeWidth="2" />
          <rect x="60" y="42" width="22" height="68" rx="4" fill="#111019" stroke="#A78BFA" strokeWidth="1.4" />
          <circle cx="71" cy="62" r="4" fill="#A78BFA" />
          <path d="M66 78 H76 M66 86 H76" stroke="#E4E4E7" strokeWidth="1.6" strokeLinecap="round" />
          {/* Swivel gunmetal arm */}
          <g transform="rotate(-26 71 138)">
            <rect x="50" y="48" width="40" height="114" rx="14" fill="url(#metalGun)" stroke="#71717A" strokeWidth="1.8" />
            <circle cx="70" cy="142" r="9.5" fill="#18181B" stroke="#A1A1AA" strokeWidth="2.5" />
            <text x="70" y="96" textAnchor="middle" fill="#D4D4D8" fontSize="8" fontWeight="700" transform="rotate(-90 70 96)">
              LEDGER
            </text>
          </g>
          <defs>
            <linearGradient id="metalGun" x1="50" y1="48" x2="90" y2="162" gradientUnits="userSpaceOnUse">
              <stop stopColor="#52525B" />
              <stop offset="0.5" stopColor="#3F3F46" />
              <stop offset="1" stopColor="#27272A" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "wallet-pocket-x":
    default:
      return (
        <svg viewBox="0 0 120 190" fill="none" className={className}>
          {/* Matte black wireless body */}
          <rect x="52" y="22" width="38" height="140" rx="9" fill="#09090B" stroke="#3F3F46" strokeWidth="2" />
          <rect x="60" y="44" width="22" height="68" rx="4" fill="#111019" stroke="#38BDF8" strokeWidth="1.4" />
          <path d="M67 60 L75 68 L71 72 V56 L75 60 L67 68" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Swivel titanium arm */}
          <g transform="rotate(-28 71 140)">
            <rect x="50" y="48" width="40" height="114" rx="14" fill="url(#metalTit)" stroke="#A1A1AA" strokeWidth="1.8" />
            <circle cx="70" cy="142" r="10" fill="#18181B" stroke="#E4E4E7" strokeWidth="2.5" />
            <text x="70" y="96" textAnchor="middle" fill="#27272A" fontSize="8" fontWeight="800" transform="rotate(-90 70 96)">
              LEDGER
            </text>
          </g>
          <defs>
            <linearGradient id="metalTit" x1="50" y1="48" x2="90" y2="162" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A1A1AA" />
              <stop offset="0.5" stopColor="#71717A" />
              <stop offset="1" stopColor="#52525B" />
            </linearGradient>
          </defs>
        </svg>
      );
  }
}
