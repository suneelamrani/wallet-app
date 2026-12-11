import { Inter, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import AppProviders from "@/components/providers/AppProviders";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const hmAlphaMono = localFont({
  src: "../public/assets/fonts/HMAlphaMono-Medium.woff2",
  weight: "500",
  style: "normal",
  variable: "--font-heading",
  display: "swap",
});

export const metadata = {
  title: "Wallet App — Hardware Companion UI",
  description:
    "Wallet App interactive frontend companion interface for hardware wallet management, simulated diagnostics, security education, and structure previews.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} ${hmAlphaMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white selection:bg-violet-600/40 selection:text-white">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
