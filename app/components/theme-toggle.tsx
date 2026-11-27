"use client";

import { useTheme } from "@/app/lib/use-theme";

const THEME_LABELS = { dark: "obsidian", light: "washi" } as const;

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "dark" ? "Mudar para o tema claro" : "Mudar para o tema escuro"
      }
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
