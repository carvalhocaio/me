"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "./container";
import { ThemeToggle } from "./theme-toggle";

const NAV_LINKS = [
  { index: "01", href: "#now", label: "agora" },
  { index: "02", href: "#journey", label: "trajetória" },
  { index: "03", href: "#projects", label: "projetos" },
  { index: "04", href: "#densho", label: "densho" },
  { index: "05", href: "#connect", label: "contato" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const closeAndRefocus = () => {
      setMenuOpen(false);
      triggerRef.current?.focus();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAndRefocus();
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      root.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 border-b border-(--border) bg-(--header-bg) px-[clamp(20px,5vw,64px)] py-3.5 font-mono backdrop-blur-md"
    >
      <Container>
        <div className="flex items-center justify-between gap-4">
          <a
            href="#top"
            className="group inline-flex min-h-11 items-center gap-2 text-xs tracking-tight text-(--text) transition-colors hover:text-(--accent)"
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
                  <span className="tabular text-[10px] text-(--accent)">
                    {link.index}
                  </span>
                  <span>{link.label}</span>
                </a>
              ))}
            </div>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={
                menuOpen
                  ? "Fechar menu de navegação"
                  : "Abrir menu de navegação"
              }
              className="inline-flex min-h-11 min-w-11 items-center justify-center border border-(--border) bg-(--surface) px-3 text-xs text-(--dim) transition-colors hover:border-(--accent-border) hover:text-(--text) md:hidden"
            >
              {menuOpen ? "fechar" : "menu"}
            </button>

            <ThemeToggle />
          </nav>
        </div>

        <div
          id="mobile-nav"
          hidden={!menuOpen}
          className="mt-3 border-t border-(--border) pt-2 md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-11 items-center justify-between border-b border-(--border) py-3 text-xs text-(--dim) transition-colors last:border-b-0 hover:text-(--text)"
            >
              <span>{link.label}</span>
              <span className="tabular text-[10px] text-(--accent)">
                {link.index}
              </span>
            </a>
          ))}
        </div>
      </Container>
    </header>
  );
}
