"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, m } from "motion/react";
import { Check, Share2 } from "lucide-react";
import { SPRING_POP } from "@/lib/motion";

interface AnimatedCopyButtonProps {
  getText: () => string;
  label: string;
  copiedLabel: string;
  icon?: ReactNode;
  onCopied?: () => void;
  onFallback?: (text: string) => void;
  className?: string;
  disabled?: boolean;
}

export function AnimatedCopyButton({
  getText,
  label,
  copiedLabel,
  icon,
  onCopied,
  onFallback,
  className = "",
  disabled = false,
}: AnimatedCopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = async () => {
    if (disabled || typeof window === "undefined") return;
    const text = getText();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onCopied?.();
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      onFallback?.(text);
    }
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      aria-live="polite"
      className={`inline-flex items-center justify-center gap-1.5 transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] disabled:opacity-50 ${className}`}
    >
      <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <m.span
              key="check"
              initial={{ opacity: 0, scale: 0.55, filter: "blur(3px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.55, filter: "blur(3px)" }}
              transition={SPRING_POP}
              className="inline-flex items-center justify-center text-emerald-500"
            >
              <Check className="h-3.5 w-3.5" aria-hidden />
            </m.span>
          ) : (
            <m.span
              key="idle"
              initial={{ opacity: 0, scale: 0.55, filter: "blur(3px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.55, filter: "blur(3px)" }}
              transition={SPRING_POP}
              className="inline-flex items-center justify-center"
            >
              {icon ?? <Share2 className="h-3.5 w-3.5" aria-hidden />}
            </m.span>
          )}
        </AnimatePresence>
      </span>
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
