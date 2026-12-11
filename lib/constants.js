export const DEVICES = [
  {
    id: "wallet-atom",
    name: "Wallet Atom™",
    image: "/assets/atom.webp",
    tagline: "Next-Gen Mobile Hardware Key",
    description:
      "Ultra-slim luminous display hardware key built for everyday mobile signing.",
    connectivity: ["Bluetooth 5.3", "NFC", "USB-C"],
    firmwareDemo: "Demo OS v4.0.0",
    screenType: "Luminous OLED Touch",
  },
  {
    id: "wallet-stax",
    name: "Wallet Stax",
    image: "/assets/stax.svg",
    tagline: "Curved E-Ink Touch Vault",
    description:
      "Wrap-around curved touchscreen with wireless charging and magnetic stackable shell.",
    connectivity: ["Bluetooth 5.2", "USB-C", "NFC"],
    firmwareDemo: "Demo OS v3.2.0",
    screenType: "3.7\" Curved E-Ink",
  },
  {
    id: "wallet-flex",
    name: "Wallet Flex",
    image: "/assets/flex.svg",
    tagline: "Compact E-Ink Touch Vault",
    description:
      "Pocket-sized secure touchscreen designed for clear transaction review on the go.",
    connectivity: ["Bluetooth 5.2", "USB-C", "NFC"],
    firmwareDemo: "Demo OS v3.1.4",
    screenType: "2.8\" E-Ink Touch",
  },
  {
    id: "wallet-gen5",
    name: "Wallet Apex Gen5",
    image: "/assets/apex.png",
    tagline: "Stealth Touch Hardware Vault",
    description:
      "Anodized matte-black chassis with high-contrast display and multi-app isolation.",
    connectivity: ["Bluetooth 5.3", "USB-C"],
    firmwareDemo: "Demo OS v5.0.2",
    screenType: "2.8\" Monochrome Touch",
  },
  {
    id: "wallet-pocket-s",
    name: "Wallet Pocket S",
    image: "/assets/nano_s.svg",
    tagline: "Classic Compact USB Key",
    description:
      "Swivel stainless-steel guard protecting a durable hardware security module.",
    connectivity: ["USB-C"],
    firmwareDemo: "Demo OS v2.1.0",
    screenType: "OLED Dual-Button",
  },
  {
    id: "wallet-pocket-plus",
    name: "Wallet Pocket S Plus",
    image: "/assets/nano-s-plus.svg",
    tagline: "Expanded Storage USB Vault",
    description:
      "Larger app memory with crisp OLED display for multi-network portfolio management.",
    connectivity: ["USB-C"],
    firmwareDemo: "Demo OS v2.4.1",
    screenType: "Wide OLED Display",
  },
  {
    id: "wallet-pocket-x",
    name: "Wallet Pocket X",
    image: "/assets/nano-x.svg",
    tagline: "Wireless Mobile-Ready Key",
    description:
      "Built-in battery and Bluetooth pairing for seamless desktop and mobile workflows.",
    connectivity: ["Bluetooth 5.0", "USB-C"],
    firmwareDemo: "Demo OS v2.5.0",
    screenType: "Wide OLED + BLE",
  },
];

export const DIAGNOSTIC_METHODS = [
  {
    id: "wireless",
    title: "Wireless Check",
    subtitle: "Simulated Bluetooth Mode",
    description:
      "Run a simulated diagnostic check wirelessly via Bluetooth demonstration mode. Quick and convenient.",
    buttonLabel: "Select",
    steps: [
      "Ensure simulated wireless pairing mode is enabled in the demo.",
      "Keep your selected device profile active during the preview.",
      "Wait for the simulated diagnostic sequence to complete.",
    ],
  },
  {
    id: "wired",
    title: "Wired Check",
    subtitle: "Simulated USB Mode",
    description:
      "Run a simulated diagnostic check via USB cable demonstration mode. Stable and detailed.",
    buttonLabel: "Select",
    steps: [
      "Verify the selected USB cable demonstration profile is active.",
      "Confirm simulated device bridge readiness on screen.",
      "Wait for the simulated diagnostic sequence to complete.",
    ],
  },
];

export const SAMPLE_WORD_LABELS = [
  "••••••",
  "••••••",
  "••••••",
  "••••••",
  "••••••",
  "••••••",
  "••••••",
  "••••••",
  "••••••",
  "••••••",
  "••••••",
  "••••••",
];

export const WALLET_SERVICES = [
  {
    id: "manage",
    title: "Manage Your Wallet",
    description:
      "Review the selected device profile, companion tools, and demonstration safeguards.",
    href: "/manage",
    buttonLabel: "Open",
  },
  {
    id: "diagnostic",
    title: "Run a Diagnostic Check",
    description:
      "Preview a simulated wireless or USB diagnostic sequence for the selected device.",
    href: "/diagnostics",
    buttonLabel: "Start",
  },
  {
    id: "restore",
    title: "Restore Your Wallet",
    description:
      "Read official restoration guidance. Recovery phrases are never collected here.",
    href: "/restore",
    buttonLabel: "View",
  },
  {
    id: "setup",
    title: "Setup New Wallet",
    description:
      "Follow hardware setup guidance that must be completed in official manufacturer software.",
    href: "/setup",
    buttonLabel: "View",
  },
  {
    id: "security",
    title: "Run a Security Check",
    description:
      "Walk through numbered security instructions and anti-phishing checkpoints.",
    href: "/security",
    buttonLabel: "Start",
  },
];

export const HELP_TRENDING = [
  "Never share a recovery phrase",
  "How simulated diagnostics work",
  "Official vs unofficial wallet apps",
];

export const HELP_ARTICLES = [
  {
    id: "recovery-safety",
    category: "Security",
    title: "Keep recovery phrases offline",
    description:
      "Genuine support never asks for 12, 18, or 24-word phrases, PINs, or private keys.",
  },
  {
    id: "official-software",
    category: "Getting started",
    title: "Use official manufacturer software",
    description:
      "Wallet creation, firmware updates, and restoration belong in verified vendor apps or on-device.",
  },
  {
    id: "demo-diagnostics",
    category: "Diagnostics",
    title: "What this diagnostic preview shows",
    description:
      "Results in this companion UI are labeled demonstrations until live hardware telemetry is connected.",
  },
  {
    id: "phishing",
    category: "Security",
    title: "Spot phishing and fake support",
    description:
      "Bookmark official domains, ignore unsolicited pop-ups, and never enter secrets on a website.",
  },
  {
    id: "device-care",
    category: "Hardware",
    title: "Handle hardware wallets safely",
    description:
      "Buy from official channels, inspect packaging, and verify addresses on the device screen.",
  },
  {
    id: "policy-demo",
    category: "Support",
    title: "Wallet protection policy preview",
    description:
      "Policy copy in this app is sample interface text, not an active insurance or coverage contract.",
  },
  {
    id: "bluetooth",
    category: "Diagnostics",
    title: "Wireless demonstration mode",
    description:
      "The wireless option previews a Bluetooth-style flow. It does not scan nearby hardware.",
  },
  {
    id: "usb",
    category: "Diagnostics",
    title: "Wired USB demonstration mode",
    description:
      "The USB option previews a cable-connected layout. No USB device data is read.",
  },
  {
    id: "contact",
    category: "Support",
    title: "Where to get real help",
    description:
      "Contact the hardware manufacturer through their official site. This UI does not open live tickets.",
  },
];

export const JOURNEY_STEPS = [
  { key: "welcome", label: "Welcome", path: "/welcome" },
  { key: "devices", label: "Device", path: "/devices" },
  { key: "services", label: "Services", path: "/services" },
  { key: "diagnostics", label: "Method", path: "/diagnostics" },
  { key: "loading", label: "Scan", path: "/diagnostics/loading" },
  { key: "results", label: "Results", path: "/results" },
  { key: "protection", label: "Policy", path: "/protection" },
  { key: "security", label: "Security", path: "/security" },
  { key: "restore", label: "Restore", path: "/restore" },
  { key: "setup", label: "Setup", path: "/setup" },
  { key: "help", label: "Help", path: "/help" },
];

