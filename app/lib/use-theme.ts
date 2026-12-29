"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { THEME_EVENT, THEME_STORAGE_KEY } from "./theme";

export type Theme = "dark" | "light";
export type ThemePreference = "system" | Theme;


const LIGHT_QUERY = "(prefers-color-scheme: light)";
const NEXT_PREFERENCE: Record<ThemePreference, ThemePreference> = {
  system: "dark",
  dark: "light",
  light: "system",
};

function systemTheme(): Theme {
  return window.matchMedia(LIGHT_QUERY).matches ? "light" : "dark";
}

function readSnapshot(): string {
  const root = document.documentElement;
  const theme = root.getAttribute("data-theme") === "light" ? "light" : "dark";
  const preference = root.getAttribute("data-theme-preference") ?? "system";
  return `${preference}:${theme}`;
}

function getServerSnapshot(): string {
  return "system:dark";
}

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
}

function applyPreference(preference: ThemePreference) {
  const theme = preference === "system" ? systemTheme() : preference;
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-theme-preference", preference);
  window.dispatchEvent(new Event(THEME_EVENT));
}

function persistPreference(preference: ThemePreference) {
  try {
    if (preference === "system") {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      localStorage.setItem(THEME_STORAGE_KEY, preference);
    }
  } catch {
    // localStorage unavailable — preference just won't persist
  }
}

export function useTheme() {
  const snapshot = useSyncExternalStore(
    subscribe,
    readSnapshot,
    getServerSnapshot,
  );
  const [preference, theme] = snapshot.split(":") as [ThemePreference, Theme];

  useEffect(() => {
    if (preference !== "system") return;
    const media = window.matchMedia(LIGHT_QUERY);
    const handleChange = () => applyPreference("system");
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, [preference]);

  const cyclePreference = useCallback(() => {
    const current = readSnapshot().split(":")[0] as ThemePreference;
    const next = NEXT_PREFERENCE[current];
    persistPreference(next);
    applyPreference(next);
  }, []);

  return {
    preference,
    theme,
    nextPreference: NEXT_PREFERENCE[preference],
    cyclePreference,
  };
}
