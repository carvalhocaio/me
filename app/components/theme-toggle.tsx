"use client";

import { useTheme } from "@/app/lib/use-theme";

const THEME_LABELS = { dark: "obsidian", light: "washi" } as const;
const THEME_ACTIONS = {
  dark: "mudar para o tema claro",
  light: "mudar para o tema escuro",
} as const;

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`${THEME_LABELS[theme]}: ${THEME_ACTIONS[theme]}`}
      className="inline-flex items-center gap-2 border border-(--border) bg-(--surface) px-3 py-1.5 font-mono text-xs text-(--text) transition-colors hover:border-(--accent-border) hover:bg-(--surface-interactive) hover:text-(--accent)"
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-(--accent)"
        aria-hidden="true"
      />
      <span>{THEME_LABELS[theme]}</span>
    </button>
  );
}
