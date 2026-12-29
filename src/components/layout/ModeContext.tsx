"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { AppMode } from "@/types";

const STORAGE_KEY = "pakfix-app-mode";
const MODE_EVENT = "pakfix-mode-change";

interface ModeContextValue {
  mode: AppMode;
  setMode: (nextMode: AppMode) => void;
}

const ModeContext = createContext<ModeContextValue | undefined>(undefined);

function subscribe(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.addEventListener("storage", callback);
  window.addEventListener(MODE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(MODE_EVENT, callback);
  };
}

function getSnapshot(): AppMode {
  if (typeof window === "undefined") {
    return "customer";
  }
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "pro" ? "pro" : "customer";
}

function getServerSnapshot(): AppMode {
  return "customer";
}

export function ModeProvider({ children }: { children: ReactNode }) {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setMode = useCallback((nextMode: AppMode) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, nextMode);
      window.dispatchEvent(new Event(MODE_EVENT));
    }
  }, []);

  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useAppMode(): ModeContextValue {
  const context = useContext(ModeContext);
  if (!context) {
    throw new Error("useAppMode must be used within a ModeProvider.");
  }
  return context;
}
