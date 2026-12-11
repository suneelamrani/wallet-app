"use client";

import { Toaster } from "react-hot-toast";

export default function AppProviders({ children }) {
  return (
    <>
      {children}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3200,
          style: {
            background: "#171521",
            color: "#ffffff",
            border: "1px solid rgba(139, 92, 246, 0.35)",
            borderRadius: "12px",
            fontSize: "14px",
            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.5)",
          },
          success: {
            iconTheme: {
              primary: "#10b981",
              secondary: "#171521",
            },
          },
          error: {
            iconTheme: {
              primary: "#f43f5e",
              secondary: "#171521",
            },
          },
        }}
      />
    </>
  );
}
