"use client";

import { useEffect } from "react";

export function RevealController() {
  useEffect(() => {
    const getTargets = () =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    const revealAll = () => {
      for (const el of getTargets()) el.classList.add("in");
    };

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      requestAnimationFrame(revealAll);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, io) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );

    const observePending = () => {
      for (const el of getTargets()) {
        if (!el.classList.contains("in")) observer.observe(el);
      }
    };

    const revealVisible = () => {
      const viewportHeight = window.innerHeight || 800;
      for (const el of getTargets()) {
        if (
          !el.classList.contains("in") &&
          el.getBoundingClientRect().top < viewportHeight * 0.94
        ) {
          el.classList.add("in");
          observer.unobserve(el);
        }
      }
    };

    const raf1 = requestAnimationFrame(observePending);
    const raf2 = requestAnimationFrame(revealVisible);
    const t1 = setTimeout(observePending, 200);
    const t2 = setTimeout(revealVisible, 250);
    const t3 = setTimeout(revealAll, 1400);

    window.addEventListener("scroll", revealVisible, { passive: true });
    window.addEventListener("resize", revealVisible);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener("scroll", revealVisible);
      window.removeEventListener("resize", revealVisible);
    };
  }, []);

  return null;
}
