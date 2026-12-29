"use client";

import { useEffect } from "react";

const REVEALED_CLASS = "in";

export function RevealController() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const targets = document.querySelectorAll<HTMLElement>(
      `[data-reveal]:not(.${REVEALED_CLASS})`,
    );

    if (!("IntersectionObserver" in window)) {
      for (const el of targets) el.classList.add(REVEALED_CLASS);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add(REVEALED_CLASS);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );

    for (const el of targets) observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return null;
}
