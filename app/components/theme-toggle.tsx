"use client";

import { type ThemePreference, useTheme } from "@/app/lib/use-theme";

const PREFERENCE_LABELS: Record<ThemePreference, string> = {
  system: "auto",
  dark: "obsidian",
  light: "washi",
};

const PREFERENCE_DESCRIPTIONS: Record<ThemePreference, string> = {
  system: "tema automático, segue o sistema",
  dark: "tema escuro",
  light: "tema claro",
};

export function ThemeToggle() {
  const { preference, nextPreference, cyclePreference } = useTheme();
  const label = PREFERENCE_LABELS[preference];

  return (
    <button
      type="button"
      onClick={cyclePreference}
      aria-label={`${label}: ${PREFERENCE_DESCRIPTIONS[preference]}. Mudar para ${PREFERENCE_LABELS[nextPreference]}`}
      className="inline-flex min-h-11 items-center gap-2 border border-(--border) bg-(--surface) px-3 py-1.5 font-mono text-xs text-(--text) transition-colors hover:border-(--accent-border) hover:bg-(--surface-interactive) hover:text-(--accent)"
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-(--accent)"
        aria-hidden="true"
      />
      <span>{label}</span>
    </button>
  );
}
