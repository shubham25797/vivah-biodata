"use client";

import * as React from "react";
import { Check, Palette, RotateCcw, Sparkles, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import type {
  BorderStyleType,
  FontPairType,
  SpacingDensityType,
  TemplateStyleConfig,
} from "@/lib/schema";
import { getTemplateById, TEMPLATES } from "@/templates/registry";
import type { TemplateCategory } from "@/templates/types";
import { cn } from "@/lib/utils";

interface CustomizationStudioProps {
  selectedTemplateId: string;
  style: TemplateStyleConfig;
  onSelectTemplate: (id: string) => void;
  onUpdateStyle: (patch: Partial<TemplateStyleConfig>) => void;
}

const CATEGORY_FILTERS: { id: "all" | TemplateCategory | "no-photo"; label: string }[] = [
  { id: "all", label: "All (12)" },
  { id: "traditional", label: "Traditional" },
  { id: "modern", label: "Modern" },
  { id: "floral", label: "Floral" },
  { id: "royal", label: "Royal" },
  { id: "no-photo", label: "No Photo" },
];

const CURATED_PALETTES = [
  { name: "Sindoor & Zari", accent: "#7A1C28", secondary: "#B88422" },
  { name: "Noor Emerald", accent: "#14523D", secondary: "#B5892E" },
  { name: "Royal Midnight", accent: "#162340", secondary: "#C8963E" },
  { name: "Lotus Burgundy", accent: "#8E2949", secondary: "#C4933F" },
  { name: "Kesari Heritage", accent: "#9E3B16", secondary: "#C58F24" },
  { name: "Peacock Teal", accent: "#174C4F", secondary: "#B87A44" },
  { name: "Sage Editorial", accent: "#3E5648", secondary: "#9C8456" },
  { name: "Sandalwood", accent: "#8A5A2B", secondary: "#C9A46A" },
];

const PAPER_TINTS = [
  { name: "Warm Ivory", hex: "#FFFDF7" },
  { name: "Crisp White", hex: "#FFFFFF" },
  { name: "Heirloom Parchment", hex: "#FDF9EE" },
  { name: "Silk Cream", hex: "#FFFBF0" },
  { name: "Soft Blush", hex: "#FFFBFD" },
  { name: "Mint Pearl", hex: "#FAFDFB" },
];

const FONT_PAIRS: { id: FontPairType; label: string; sample: string }[] = [
  { id: "classic", label: "Classic Heirloom", sample: "Cormorant + Jakarta" },
  { id: "editorial", label: "Editorial Luxury", sample: "Playfair + Jakarta" },
  { id: "modern", label: "Modern Clean", sample: "Clean Sans Geometric" },
];

const BORDER_STYLES: { id: BorderStyleType; label: string }[] = [
  { id: "ornate", label: "Ornate Filigree" },
  { id: "double", label: "Double Zari" },
  { id: "arch", label: "Regal Arch" },
  { id: "minimal", label: "Minimal Hairline" },
  { id: "none", label: "Borderless" },
];

const SPACING_OPTIONS: { id: SpacingDensityType; label: string }[] = [
  { id: "comfortable", label: "Comfortable" },
  { id: "balanced", label: "Balanced" },
  { id: "compact", label: "Compact" },
];

export function CustomizationStudio({
  selectedTemplateId,
  style,
  onSelectTemplate,
  onUpdateStyle,
}: CustomizationStudioProps) {
  const [filter, setFilter] = React.useState<
    "all" | TemplateCategory | "no-photo"
  >("all");

  const filteredTemplates = React.useMemo(() => {
    if (filter === "all") return TEMPLATES;
    if (filter === "no-photo") return TEMPLATES.filter((t) => !t.supportsPhoto);
    return TEMPLATES.filter((t) => t.category === filter);
  }, [filter]);

  const handleResetToTemplateDefaults = () => {
    const currentTpl = getTemplateById(selectedTemplateId);
    onUpdateStyle({ ...currentTpl.defaultStyle });
  };

  return (
    <div className="space-y-6">
      {/* 1. 12-Template Picker */}
      <section className="rounded-2xl border border-border/80 bg-card p-5 shadow-heirloom space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-xl font-bold text-foreground">
              12 Original A4 Templates
            </h2>
            <p className="text-xs text-muted-foreground">
              Crisp React + SVG designs — switch freely without losing any typed
              details.
            </p>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter templates by style">
          {CATEGORY_FILTERS.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat.id)}
                className={cn(
                  "min-h-[38px] rounded-xl px-3.5 text-xs font-semibold transition-colors",
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-surface text-muted-foreground hover:text-foreground"
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Template Grid */}
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filteredTemplates.map((tpl) => {
            const active = tpl.id === selectedTemplateId;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => onSelectTemplate(tpl.id)}
                aria-pressed={active}
                className={cn(
                  "flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all",
                  active
                    ? "border-primary bg-primary/[0.06] ring-2 ring-primary/25"
                    : "border-border/80 bg-background hover:border-gold/60 hover:bg-surface/50"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {tpl.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="h-3.5 w-3.5 rounded-full border border-stone-400/40"
                        style={{ backgroundColor: hex }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  {active ? (
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                  ) : !tpl.supportsPhoto ? (
                    <span className="rounded bg-surface px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
                      No Photo
                    </span>
                  ) : null}
                </div>

                <div className="mt-2.5">
                  <p className="font-serif text-base font-bold leading-snug text-foreground">
                    {tpl.name}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                    {tpl.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Colors & Paper Background */}
      <section className="rounded-2xl border border-border/80 bg-card p-5 shadow-heirloom space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="font-serif text-xl font-bold text-foreground">
              Colors &amp; Paper Surface
            </h3>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleResetToTemplateDefaults}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Template Style
          </Button>
        </div>

        {/* Curated Color Pairs */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Curated Palette Presets
          </Label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {CURATED_PALETTES.map((p) => {
              const selected =
                style.accentColor.toLowerCase() === p.accent.toLowerCase();
              return (
                <button
                  key={p.name}
                  type="button"
                  onClick={() =>
                    onUpdateStyle({
                      accentColor: p.accent,
                      secondaryColor: p.secondary,
                    })
                  }
                  className={cn(
                    "flex min-h-[44px] items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-all",
                    selected
                      ? "border-primary bg-primary/5 font-semibold text-foreground ring-1 ring-primary/30"
                      : "border-border/80 bg-background text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span className="flex shrink-0 -space-x-1">
                    <span
                      className="h-4 w-4 rounded-full border border-white/60"
                      style={{ backgroundColor: p.accent }}
                    />
                    <span
                      className="h-4 w-4 rounded-full border border-white/60"
                      style={{ backgroundColor: p.secondary }}
                    />
                  </span>
                  <span className="truncate">{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Fine-Grained Color Pickers */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background px-3.5 py-2.5">
            <Label htmlFor="studio-accent-color" className="text-xs font-semibold">
              Primary Accent Color
            </Label>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted-foreground uppercase">
                {style.accentColor}
              </span>
              <input
                id="studio-accent-color"
                type="color"
                value={style.accentColor}
                onChange={(e) => onUpdateStyle({ accentColor: e.target.value })}
                className="h-8 w-10 cursor-pointer rounded border border-border bg-transparent"
              />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background px-3.5 py-2.5">
            <Label
              htmlFor="studio-secondary-color"
              className="text-xs font-semibold"
            >
              Border / Zari Color
            </Label>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted-foreground uppercase">
                {style.secondaryColor}
              </span>
              <input
                id="studio-secondary-color"
                type="color"
                value={style.secondaryColor}
                onChange={(e) =>
                  onUpdateStyle({ secondaryColor: e.target.value })
                }
                className="h-8 w-10 cursor-pointer rounded border border-border bg-transparent"
              />
            </div>
          </div>
        </div>

        {/* Paper Background Swatches */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Paper Background Tint
          </Label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {PAPER_TINTS.map((tint) => {
              const active =
                style.paperColor.toLowerCase() === tint.hex.toLowerCase();
              return (
                <button
                  key={tint.name}
                  type="button"
                  onClick={() => onUpdateStyle({ paperColor: tint.hex })}
                  className={cn(
                    "flex min-h-[42px] items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-medium transition-all",
                    active
                      ? "border-primary bg-primary/5 font-semibold text-foreground ring-1 ring-primary/30"
                      : "border-border/80 bg-background text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span
                    className="h-5 w-5 shrink-0 rounded-full border border-stone-300"
                    style={{ backgroundColor: tint.hex }}
                  />
                  <span>{tint.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Typography, Frame & Spacing */}
      <section className="rounded-2xl border border-border/80 bg-card p-5 shadow-heirloom space-y-5">
        <div className="flex items-center gap-2">
          <Type className="h-5 w-5 text-primary" aria-hidden="true" />
          <h3 className="font-serif text-xl font-bold text-foreground">
            Typography, Frame &amp; Page Fit
          </h3>
        </div>

        {/* Font Pair */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Font Pairing
          </Label>
          <div className="grid gap-2 sm:grid-cols-3">
            {FONT_PAIRS.map((fp) => {
              const active = style.fontPair === fp.id;
              return (
                <button
                  key={fp.id}
                  type="button"
                  onClick={() => onUpdateStyle({ fontPair: fp.id })}
                  className={cn(
                    "flex min-h-[56px] flex-col justify-center rounded-xl border px-3.5 py-2 text-left transition-all",
                    active
                      ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                      : "border-border/80 bg-background hover:bg-surface/50"
                  )}
                >
                  <span className="text-sm font-semibold text-foreground">
                    {fp.label}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {fp.sample}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Border / Frame Style */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Border / Frame Style
          </Label>
          <div className="flex flex-wrap gap-2">
            {BORDER_STYLES.map((b) => {
              const active = style.borderStyle === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => onUpdateStyle({ borderStyle: b.id })}
                  className={cn(
                    "min-h-[40px] rounded-xl border px-3.5 text-xs font-semibold transition-colors",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  )}
                >
                  {b.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spacing Density */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Row &amp; Section Spacing
          </Label>
          <div className="grid grid-cols-3 gap-2">
            {SPACING_OPTIONS.map((sp) => {
              const active = style.spacing === sp.id;
              return (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => onUpdateStyle({ spacing: sp.id })}
                  className={cn(
                    "min-h-[42px] rounded-xl border text-xs font-semibold transition-colors",
                    active
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  )}
                >
                  {sp.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Text Scale Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="studio-font-scale" className="text-xs font-semibold">
              Text Size Scale
            </Label>
            <span className="font-mono text-xs font-semibold text-primary">
              {Math.round(style.fontScale * 100)}%
            </span>
          </div>
          <Slider
            id="studio-font-scale"
            min={0.85}
            max={1.12}
            step={0.01}
            value={[style.fontScale]}
            onValueChange={(vals) =>
              onUpdateStyle({ fontScale: vals[0] ?? 1 })
            }
            aria-label="Text size scale"
          />
        </div>

        {/* Fit to One Page Switch */}
        <div className="flex items-center justify-between rounded-xl border border-gold/35 bg-gold-soft/50 px-4 py-3">
          <div className="space-y-0.5 pr-4">
            <Label
              htmlFor="studio-fit-switch"
              className="flex items-center gap-1.5 text-sm font-semibold text-foreground"
            >
              <Sparkles className="h-4 w-4 text-gold" aria-hidden="true" />
              Smart Fit-to-One-Page
            </Label>
            <p className="text-xs text-muted-foreground">
              Automatically tightens spacing when you add extra rows so your
              biodata stays cleanly on a single A4 sheet.
            </p>
          </div>
          <Switch
            id="studio-fit-switch"
            checked={style.fitToOnePage}
            onCheckedChange={(checked) =>
              onUpdateStyle({ fitToOnePage: checked })
            }
          />
        </div>
      </section>
    </div>
  );
}
