"use client";

import { useEffect, useRef, useState } from "react";

const EMAIL = "caiocarvalho.py@gmail.com";

type CopyStatus = "idle" | "copied" | "failed";

const STATUS_MESSAGES: Record<CopyStatus, string> = {
  idle: "",
  copied: "Email copiado para a área de transferência.",
  failed:
    "Não foi possível copiar. Selecione o email acima e copie manualmente.",
};

export function CopyEmailButton() {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const copied = status === "copied";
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
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setStatus("idle"), 4000);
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

      <p
        role="status"
        className={status === "failed" ? "text-xs text-(--text)" : "sr-only"}
      >
        {STATUS_MESSAGES[status]}
      </p>
    </div>
  );
}
