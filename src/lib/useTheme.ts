import { useEffect, useState, useCallback } from "react";

export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "fitveyra-color-scheme";

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredOverride(): ResolvedTheme | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function applyThemeToDocument(override: ResolvedTheme | null, resolved: ResolvedTheme) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", override ?? "light dark");
  }
  document.documentElement.dataset.theme = resolved;
}

/**
 * Two-state color-scheme toggle backed by system preference + localStorage override.
 * Reverts to system default (removes stored override) when toggling back to match system.
 */
export function useTheme() {
  const [override, setOverride] = useState<ResolvedTheme | null>(() => getStoredOverride());
  const [system, setSystem] = useState<ResolvedTheme>(() => getSystemTheme());

  const theme: ResolvedTheme = override ?? system;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (e: MediaQueryListEvent) => {
      setSystem(e.matches ? "dark" : "light");
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const next = e.newValue === "light" || e.newValue === "dark" ? e.newValue : null;
        setOverride(next);
      }
    };
    mq.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    applyThemeToDocument(override, theme);
  }, [override, theme]);

  const toggleTheme = useCallback(() => {
    const currentSystem = getSystemTheme();
    const target: ResolvedTheme = theme === "dark" ? "light" : "dark";
    const nextOverride = target === currentSystem ? null : target;
    setOverride(nextOverride);
    try {
      if (nextOverride) {
        localStorage.setItem(STORAGE_KEY, nextOverride);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors (private mode / blocked storage)
    }
  }, [theme]);

  return { theme, isDark: theme === "dark", toggleTheme };
}
