"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  label: string;
  copiedLabel: string;
  variant?: "primary" | "subtle";
}

export function CopyEmailButton({
  email,
  label,
  copiedLabel,
  variant = "primary",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch (error) {
      console.warn("[clipboard] Clipboard API failed; trying execCommand fallback:", error);
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 2400);
  };

  if (variant === "subtle") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className="interactive-link inline-flex items-center gap-2 text-meta-scale font-medium text-ink-secondary underline decoration-hairline-strong underline-offset-4 hover:text-ink hover:decoration-ink"
      >
        {copied ? (
          <Check className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        )}
        <span>{copied ? copiedLabel : label}</span>
        <span className="sr-only" aria-live="polite">
          {copied ? `${copiedLabel}: ${email}` : ""}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="interactive-link inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-meta-scale font-medium text-accent-ink shadow-xs hover:bg-accent-hover active:scale-[0.98] motion-reduce:active:scale-100"
    >
      {copied ? (
        <Check className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? `${copiedLabel}: ${email}` : ""}
      </span>
    </button>
  );
}
