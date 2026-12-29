"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LAB_SETTINGS,
  clearStoredSettings,
  loadStoredSettings,
  mergeLabSettings,
  resolveMode,
  saveStoredSettings,
  type LabSettings,
  type ResolvedMode,
} from "@/lib/lab-settings";

export interface LabContextValue {
  settings: LabSettings;
  resolvedMode: ResolvedMode;
  ready: boolean;
  updateSettings: (patch: Partial<LabSettings>) => void;
  resetSettings: () => void;
}

const LabContext = createContext<LabContextValue | null>(null);

const DARK_QUERY = "(prefers-color-scheme: dark)";

function readPrefersDark(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(DARK_QUERY).matches;
}

export function LabProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<LabSettings>(DEFAULT_LAB_SETTINGS);
  const [ready, setReady] = useState(false);
  const [prefersDark, setPrefersDark] = useState(false);

  useEffect(() => {
    let active = true;

    queueMicrotask(() => {
      if (!active) return;

      const storage = typeof window !== "undefined" ? window.localStorage : null;
      const stored = loadStoredSettings(storage);
      if (stored !== null) {
        setSettings(stored);
      }
      setPrefersDark(readPrefersDark());
      setReady(true);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const query = window.matchMedia(DARK_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      setPrefersDark(event.matches);
    };

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const resolvedMode = resolveMode(settings.mode, prefersDark);

  useEffect(() => {
    if (typeof document === "undefined") return;

    const root = document.documentElement;
    root.dataset.mode = settings.mode;
    root.dataset.theme = resolvedMode;
    root.dataset.accent = settings.accent;
    root.dataset.radius = settings.radius;
    root.dataset.density = settings.density;
    root.dataset.motion = settings.motion ? "on" : "off";
  }, [resolvedMode, settings]);

  useEffect(() => {
    if (!ready || typeof window === "undefined") return;

    const isDefault = JSON.stringify(settings) === JSON.stringify(DEFAULT_LAB_SETTINGS);
    if (isDefault) {
      clearStoredSettings(window.localStorage);
    } else {
      saveStoredSettings(window.localStorage, settings);
    }
  }, [ready, settings]);

  const updateSettings = useCallback((patch: Partial<LabSettings>) => {
    setSettings((current) => mergeLabSettings(current, patch));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_LAB_SETTINGS);
    if (typeof window !== "undefined") {
      clearStoredSettings(window.localStorage);
    }
  }, []);

  const value = useMemo<LabContextValue>(
    () => ({ settings, resolvedMode, ready, updateSettings, resetSettings }),
    [ready, resetSettings, resolvedMode, settings, updateSettings],
  );

  return <LabContext.Provider value={value}>{children}</LabContext.Provider>;
}

export function useLabSettings(): LabContextValue {
  const context = useContext(LabContext);
  if (context === null) {
    throw new Error("useLabSettings debe usarse dentro de LabProvider");
  }
  return context;
}
