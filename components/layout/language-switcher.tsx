"use client";

import * as React from "react";
import { Languages } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "@/lib/config";
import { useBiodataStore } from "@/lib/store";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  compact?: boolean;
  className?: string;
}

export function LanguageSwitcher({
  compact = false,
  className,
}: LanguageSwitcherProps) {
  const language = useBiodataStore((s) => s.language);
  const setLanguage = useBiodataStore((s) => s.setLanguage);

  return (
    <div
      className={cn(
        "inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-border/80 bg-surface/70 px-2 sm:gap-1.5 sm:px-2.5",
        className
      )}
    >
      <Languages className="h-3.5 w-3.5 shrink-0 text-gold sm:h-4 sm:w-4" aria-hidden="true" />
      <label
        htmlFor={compact ? "nav-lang-select" : "editor-lang-select"}
        className="sr-only"
      >
        Select biodata language
      </label>
      <select
        id={compact ? "nav-lang-select" : "editor-lang-select"}
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        aria-label="Select biodata language"
        className={cn(
          "min-h-[40px] cursor-pointer bg-transparent text-xs font-semibold text-foreground focus:outline-none",
          compact ? "max-w-[68px] truncate sm:max-w-[110px]" : "pr-1"
        )}
      >
        {SUPPORTED_LANGUAGES.map((lang) => (
          <option
            key={lang.code}
            value={lang.code}
            className="bg-background text-foreground"
          >
            {compact
              ? `${lang.nativeName}`
              : `${lang.nativeName} (${lang.name})${lang.dir === "rtl" ? " • RTL" : ""}`}
          </option>
        ))}
      </select>
    </div>
  );
}
