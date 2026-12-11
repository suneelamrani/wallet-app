"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const initialState = {
  hasStarted: false,
  selectedService: null,
  selectedDeviceId: null,
  diagnosticMethod: null,
  diagnosticCompleted: false,
  policyAccepted: false,
  securityAcknowledged: false,
  recoveryWordCount: 24,
  showPassphraseSlot: false,
  verificationCompleted: false,
  lastVisitedRoute: "/",
};

const noopStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

export const useWalletStore = create(
  persist(
    (set) => ({
      ...initialState,

      setHasStarted: (hasStarted) => set({ hasStarted }),
      setSelectedService: (selectedService) => set({ selectedService }),
      setSelectedDeviceId: (selectedDeviceId) => set({ selectedDeviceId }),
      setDiagnosticMethod: (diagnosticMethod) =>
        set({ diagnosticMethod, diagnosticCompleted: false }),
      setDiagnosticCompleted: (diagnosticCompleted) =>
        set({ diagnosticCompleted }),
      setPolicyAccepted: (policyAccepted) => set({ policyAccepted }),
      setSecurityAcknowledged: (securityAcknowledged) =>
        set({ securityAcknowledged }),
      setRecoveryWordCount: (recoveryWordCount) => set({ recoveryWordCount }),
      setShowPassphraseSlot: (showPassphraseSlot) =>
        set({ showPassphraseSlot }),
      setVerificationCompleted: (verificationCompleted) =>
        set({ verificationCompleted }),
      setLastVisitedRoute: (lastVisitedRoute) => set({ lastVisitedRoute }),

      resetDemoProgress: () => set({ ...initialState }),
    }),
    {
      name: "wallet-app-demo-progress",
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? window.localStorage : noopStorage
      ),
      // Only persist non-sensitive UI demo selections
      partialize: (state) => ({
        hasStarted: state.hasStarted,
        selectedService: state.selectedService,
        selectedDeviceId: state.selectedDeviceId,
        diagnosticMethod: state.diagnosticMethod,
        diagnosticCompleted: state.diagnosticCompleted,
        policyAccepted: state.policyAccepted,
        securityAcknowledged: state.securityAcknowledged,
        recoveryWordCount: state.recoveryWordCount,
        showPassphraseSlot: state.showPassphraseSlot,
        verificationCompleted: state.verificationCompleted,
        lastVisitedRoute: state.lastVisitedRoute,
      }),
    }
  )
);
