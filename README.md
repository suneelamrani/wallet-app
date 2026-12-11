# Wallet App — Frontend Companion UI

**Wallet App** is a Next.js App Router frontend demonstration recreating a dark-themed hardware wallet companion workflow with purple/violet accents, isometric vector illustrations, smooth Framer Motion transitions, and non-sensitive local demo state persistence.

> **Important Security & Demo Notice:**  
> This repository is a **frontend UI demonstration only**.  
> - All diagnostics, device profiles, protection policies, and verification steps are simulated demonstrations.  
> - The recovery structure preview (`/recovery`) is strictly **non-functional** and read-only—no recovery words, PINs, or private keys are accepted, collected, validated, or stored.  
> - Never enter real recovery phrases or private keys on any website.

## Tech Stack

- **Next.js** (App Router) & **React 19** (JavaScript / JSX)
- **Tailwind CSS v4**
- **Framer Motion** (page and micro-interaction animations)
- **Lucide React** (UI icons)
- **React Hot Toast** (validation & status notifications)
- **Zustand** with `localStorage` persistence for non-sensitive UI selections

## Screens & Routes

1. `/` and `/welcome` — Welcome / Hero Screen
2. `/services` — Main Service Selection
3. `/devices` — Select Your Device (6 hardware wallet profiles)
4. `/diagnostics` — Diagnostic Method Selection (Wireless vs Wired demo)
5. `/diagnostics/loading` — Simulated Diagnostic Loading Sequence
6. `/results` — Simulated Diagnostic Results
7. `/protection` — Sample Wallet Protection Policy
8. `/security` — Security Checkpoint & Best Practices
9. `/recovery` — Non-Functional Recovery Phrase Structure Demo (12 / 18 / 24 words)
10. `/verification` — Verification Complete Summary

## Project Structure

```text
app/
  globals.css
  layout.jsx
  page.jsx
  welcome/page.jsx
  services/page.jsx
  devices/page.jsx
  diagnostics/page.jsx
  diagnostics/loading/page.jsx
  results/page.jsx
  protection/page.jsx
  security/page.jsx
  recovery/page.jsx
  verification/page.jsx
components/
  diagnostics/
  illustrations/
  layout/
  providers/
  security/
  ui/
  wallet/
lib/
  constants.js
  store.js
```

## Getting Started

1. **Install dependencies**

```bash
npm install
```

2. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Run lint & production build**

```bash
npm run lint
npm run build
```
