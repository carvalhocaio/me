"use client";

import { useEffect, useState } from "react";
import { Container } from "./container";
import { ThemeToggle } from "./theme-toggle";

const NAV_LINKS = [
  { index: "01", href: "#now", label: "agora" },
  { index: "02", href: "#projects", label: "projetos" },
  { index: "03", href: "#densho", label: "densho" },
  { index: "04", href: "#connect", label: "contato" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-30 border-b border-(--border) bg-(--header-bg) px-[clamp(20px,5vw,64px)] py-3.5 font-mono backdrop-blur-md">
      <Container>
        <div className="flex items-center justify-between gap-4">
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-xs tracking-tight text-(--text) transition-colors hover:text-(--accent)"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-(--accent) transition-transform group-hover:scale-125"
              aria-hidden="true"
            />
            <span>@carvalhocaio</span>
          </a>

          <nav
            aria-label="Navegação entre seções"
            className="flex items-center gap-5"
          >
            <div className="hidden items-center gap-6 md:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group inline-flex items-baseline gap-1.5 text-xs text-(--dim) transition-colors hover:text-(--text)"
                >
                  <span className="tabular text-[10px] text-(--accent) opacity-75 transition-opacity group-hover:opacity-100">
                    {link.index}
                  </span>
                  <span>{link.label}</span>
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={
                menuOpen
                  ? "Fechar menu de navegação"
                  : "Abrir menu de navegação"
              }
              className="border border-(--border) bg-(--surface) px-2.5 py-1.5 text-xs text-(--dim) transition-colors hover:border-(--accent-border) hover:text-(--text) md:hidden"
            >
              {menuOpen ? "fechar" : "menu"}
            </button>

            <ThemeToggle />
          </nav>
        </div>

        {menuOpen && (
          <div
            id="mobile-nav"
            className="mt-3 border-t border-(--border) pt-2 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-(--border) py-3 text-xs text-(--dim) transition-colors last:border-b-0 hover:text-(--text)"
              >
                <span>{link.label}</span>
                <span className="tabular text-[10px] text-(--accent)">
                  {link.index}
                </span>
              </a>
            ))}
          </div>
        )}
      </Container>
    </header>
  );
}
