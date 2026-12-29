"use client";

import { useEffect, useRef, useState } from "react";

const EMAIL = "caiocarvalho.py@gmail.com";

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — nothing to do
    }
  };

  return (
    <div
      data-reveal
      className="flex h-full flex-col justify-between gap-5 border border-(--border) bg-(--surface) p-5 font-mono"
    >
      <div className="flex flex-col gap-1.5">
        <span className="text-[11px] tracking-wider text-(--dim) uppercase">
          contato direto
        </span>
        <span className="select-all break-all text-sm font-medium text-(--text)">
          {EMAIL}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleCopy}
          aria-live="polite"
          className={
            copied
              ? "inline-flex min-h-11 items-center border border-(--accent) bg-(--accent-soft) px-4 py-2 text-xs text-(--accent) transition-colors"
              : "inline-flex min-h-11 items-center border border-(--border) bg-(--bg) px-4 py-2 text-xs text-(--text) transition-colors hover:border-(--accent-border) hover:text-(--accent)"
          }
        >
          {copied ? "[ copiado ✓ ]" : "[ copiar email ]"}
        </button>

        <a
          href={`mailto:${EMAIL}`}
          className="inline-flex min-h-11 items-center border border-(--border) px-4 py-2 text-xs text-(--dim) transition-colors hover:border-(--accent-border) hover:text-(--text)"
        >
          [ abrir cliente ]
        </a>
      </div>
    </div>
  );
}
