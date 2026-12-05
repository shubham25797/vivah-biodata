"use client";

import * as React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight, Filter, RotateCcw } from "lucide-react";
import { ScaledA4Preview } from "@/components/preview/scaled-a4-preview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getDirectionForLanguage,
  getLabelsForLanguage,
} from "@/lib/labels";
import {
  createPortraitSvgDataUri,
  localizeSampleBiodataHeader,
} from "@/lib/sample-personas";
import { createSampleBiodata } from "@/lib/schema";
import { useBiodataStore } from "@/lib/store";
import { TEMPLATES } from "@/templates/registry";
import type { TemplateCategory, TemplateMeta } from "@/templates/types";
import { cn } from "@/lib/utils";

type ColorGroup = "all" | "maroon" | "emerald" | "navy" | "gold";
type PhotoFilter = "all" | "with-photo" | "no-photo";

const COLOR_MAP: Record<string, Exclude<ColorGroup, "all">> = {
  "rajwadi-zari": "maroon",
  "lotus-mandala": "maroon",
  "temple-gopuram": "maroon",
  "heritage-no-photo": "maroon",
  "noor-emerald": "emerald",
  "ivory-editorial": "emerald",
  "midnight-maharaja": "navy",
  "ivory-cross-botanical": "navy",
  "modern-sidebar": "navy",
  "anand-saffron": "gold",
  "jain-swasti-minimal": "gold",
  "compact-two-column": "gold",
};

function GalleryTemplateThumb({ template }: { template: TemplateMeta }) {
  const language = useBiodataStore((s) => s.language);
  const labels = React.useMemo(
    () => getLabelsForLanguage(language),
    [language]
  );
  const dir = getDirectionForLanguage(language);

  const sampleData = React.useMemo(() => {
    const base = createSampleBiodata();
    if (template.supportsPhoto) {
      base.header.photo.dataUrl = createPortraitSvgDataUri({
        skin: "#ECC8AE",
        attire: template.defaultStyle.accentColor,
        accent: template.defaultStyle.secondaryColor,
      });
    }
    return localizeSampleBiodataHeader(base, language);
  }, [template, language]);

  return (
    <div className="rounded-xl bg-stone-200/60 p-3 dark:bg-stone-900/70">
      <ScaledA4Preview
        templateId={template.id}
        data={sampleData}
        style={template.defaultStyle}
        labels={labels}
        dir={dir}
      />
    </div>
  );
}

export function TemplateGallery({
  showPageHeader = false,
}: {
  showPageHeader?: boolean;
}) {
  const tUi = useTranslations("ui");
  const tHome = useTranslations("home");
  const [community, setCommunity] = React.useState<string>("all");
  const [category, setCategory] = React.useState<"all" | TemplateCategory>("all");
  const [colorGroup, setColorGroup] = React.useState<ColorGroup>("all");
  const [photoFilter, setPhotoFilter] = React.useState<PhotoFilter>("all");

  const filtered = React.useMemo(() => {
    return TEMPLATES.filter((t) => {
      if (community !== "all" && !t.communities.includes(community)) {
        return false;
      }
      if (category !== "all" && t.category !== category) {
        return false;
      }
      if (colorGroup !== "all" && COLOR_MAP[t.id] !== colorGroup) {
        return false;
      }
      if (photoFilter === "with-photo" && !t.supportsPhoto) {
        return false;
      }
      if (photoFilter === "no-photo" && t.supportsPhoto) {
        return false;
      }
      return true;
    });
  }, [community, category, colorGroup, photoFilter]);

  const hasActiveFilters =
    community !== "all" ||
    category !== "all" ||
    colorGroup !== "all" ||
    photoFilter !== "all";

  const resetFilters = () => {
    setCommunity("all");
    setCategory("all");
    setColorGroup("all");
    setPhotoFilter("all");
  };

  return (
    <div className="space-y-10">
      {showPageHeader && (
        <header className="mx-auto max-w-2xl text-center space-y-3">
          <Badge variant="gold">{tHome("samplesBadge")}</Badge>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {tHome("samplesTitle")}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            {tHome("samplesSubtitle")}
          </p>
        </header>
      )}

      {/* Filter Bar */}
      <section
        aria-label="Filter marriage biodata templates"
        className="rounded-2xl border border-border/80 bg-card p-5 shadow-heirloom space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Filter className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>
              {filtered.length} / {TEMPLATES.length} {tUi("templates")}
            </span>
          </div>
          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={resetFilters}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {tUi("resetFilters")}
            </Button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Community Filter */}
          <div className="space-y-1.5">
            <label
              htmlFor="filter-community"
              className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
            >
              {tUi("filterCommunity")}
            </label>
            <select
              id="filter-community"
              value={community}
              onChange={(e) => setCommunity(e.target.value)}
              className="flex min-h-[44px] w-full rounded-xl border border-input bg-background px-3 text-sm font-medium text-foreground"
            >
              <option value="all">{tUi("allCommunities")}</option>
              <option value="hindu">Hindu</option>
              <option value="muslim">Muslim (Nikah)</option>
              <option value="christian">Christian</option>
              <option value="jain">Jain</option>
              <option value="sikh">Sikh</option>
              <option value="buddhist">Buddhist</option>
            </select>
          </div>

          {/* Style Filter */}
          <div className="space-y-1.5">
            <label
              htmlFor="filter-style"
              className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
            >
              {tUi("filterStyle")}
            </label>
            <select
              id="filter-style"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as "all" | TemplateCategory)
              }
              className="flex min-h-[44px] w-full rounded-xl border border-input bg-background px-3 text-sm font-medium text-foreground"
            >
              <option value="all">{tUi("allStyles")}</option>
              <option value="traditional">Traditional Border</option>
              <option value="modern">Modern Minimal</option>
              <option value="floral">Botanical &amp; Floral</option>
              <option value="royal">Royal &amp; Regal</option>
            </select>
          </div>

          {/* Color Filter */}
          <div className="space-y-1.5">
            <label
              htmlFor="filter-color"
              className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
            >
              {tUi("filterColor")}
            </label>
            <select
              id="filter-color"
              value={colorGroup}
              onChange={(e) => setColorGroup(e.target.value as ColorGroup)}
              className="flex min-h-[44px] w-full rounded-xl border border-input bg-background px-3 text-sm font-medium text-foreground"
            >
              <option value="all">{tUi("allColors")}</option>
              <option value="maroon">Maroon, Crimson &amp; Rose</option>
              <option value="emerald">Emerald &amp; Sage</option>
              <option value="navy">Midnight Navy &amp; Teal</option>
              <option value="gold">Kesari, Gold &amp; Sandalwood</option>
            </select>
          </div>

          {/* Photo Filter */}
          <div className="space-y-1.5">
            <label
              htmlFor="filter-photo"
              className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
            >
              {tUi("filterPhoto")}
            </label>
            <select
              id="filter-photo"
              value={photoFilter}
              onChange={(e) => setPhotoFilter(e.target.value as PhotoFilter)}
              className="flex min-h-[44px] w-full rounded-xl border border-input bg-background px-3 text-sm font-medium text-foreground"
            >
              <option value="all">{tUi("allPhotos")}</option>
              <option value="with-photo">With Portrait Photo</option>
              <option value="no-photo">No-Photo Dedicated Layout</option>
            </select>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center space-y-3">
          <h3 className="font-serif text-2xl font-bold text-foreground">
            No templates match that exact filter combination
          </h3>
          <p className="text-sm text-muted-foreground">
            Remember: every template also lets you hide the photo or customize
            any accent color inside our Design Studio!
          </p>
          <Button type="button" variant="outline" onClick={resetFilters}>
            {tUi("resetFilters")}
          </Button>
        </div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tpl) => {
            const createHref =
              community !== "all"
                ? `/create?template=${tpl.id}&preset=${community}`
                : `/create?template=${tpl.id}`;

            return (
              <article
                key={tpl.id}
                className="group flex min-w-0 flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-heirloom transition-all duration-200 hover:-translate-y-1 hover:border-gold/50 hover:shadow-heirloom-lg"
              >
                <div>
                  <GalleryTemplateThumb template={tpl} />

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <Badge
                      variant="surface"
                      className="capitalize text-[11px]"
                    >
                      {tpl.category}
                    </Badge>
                    <div className="flex items-center gap-1.5">
                      {!tpl.supportsPhoto && (
                        <Badge variant="gold" className="text-[10px]">
                          No Photo
                        </Badge>
                      )}
                      {tpl.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="h-3.5 w-3.5 rounded-full border border-stone-400/40"
                          style={{ backgroundColor: hex }}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <h2 className="mt-2.5 font-serif text-2xl font-bold text-foreground">
                    {tpl.name}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {tpl.tagline}
                  </p>
                </div>

                <div className="mt-5 pt-2">
                  <Button asChild className={cn("w-full")}>
                    <Link href={createHref}>
                      {tUi("customizeFree")}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
