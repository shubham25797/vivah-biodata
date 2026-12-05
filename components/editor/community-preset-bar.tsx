"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { SacredSymbol } from "@/templates/motifs/symbols";
import {
  COMMUNITY_PRESETS,
  type CommunityPresetId,
} from "@/lib/presets";
import { cn } from "@/lib/utils";

interface CommunityPresetBarProps {
  activePreset: CommunityPresetId | null;
  onSelectPreset: (presetId: CommunityPresetId) => void;
}

const PRESET_ORDER: CommunityPresetId[] = [
  "hindu",
  "muslim",
  "christian",
  "jain",
  "sikh",
  "buddhist",
];

export function CommunityPresetBar({
  activePreset,
  onSelectPreset,
}: CommunityPresetBarProps) {
  const t = useTranslations("ui");

  return (
    <section
      aria-label="Community presets and biodata language"
      className="rounded-2xl border border-border/80 bg-card p-3.5 sm:p-4 shadow-sm"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Community Preset Pills */}
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t("communityPresetLabel")} (Preloads Relevant Fields &amp; Motif)
          </p>
          <div className="flex flex-wrap gap-1.5">
            {PRESET_ORDER.map((id) => {
              const preset = COMMUNITY_PRESETS[id];
              const selected = activePreset === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectPreset(id)}
                  aria-pressed={selected}
                  className={cn(
                    "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all",
                    selected
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border/80 bg-background text-foreground hover:border-gold/60 hover:bg-surface"
                  )}
                >
                  <SacredSymbol
                    symbol={preset.symbol}
                    color="currentColor"
                    className="h-3.5 w-3.5"
                  />
                  <span>{preset.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Language Selector (10 Languages + RTL Urdu) */}
        <div className="space-y-1.5 lg:text-right">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t("languageLabel")} (10 Scripts)
          </p>
          <LanguageSwitcher className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
