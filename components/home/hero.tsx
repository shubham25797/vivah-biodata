"use client";

import * as React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FileDown,
  Languages,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  SampleBiodataMini,
  type SampleVariant,
} from "@/components/home/sample-biodata-mini";
import { cn } from "@/lib/utils";

const PREVIEW_TABS: {
  id: SampleVariant;
  label: string;
  swatch: string;
}[] = [
  { id: "rajwadi", label: "Rajwadi Maroon", swatch: "#7A1C28" },
  { id: "editorial", label: "Modern Ivory", swatch: "#4C6454" },
  { id: "emerald", label: "Noor Emerald", swatch: "#14523D" },
];

export function Hero() {
  const tHome = useTranslations("home");
  const tUi = useTranslations("ui");
  const [activeVariant, setActiveVariant] =
    React.useState<SampleVariant>("rajwadi");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-background via-background to-surface/60 pb-16 pt-10 sm:pb-24 sm:pt-16">
      <div
        className="pointer-events-none absolute inset-0 bg-jali-subtle opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Clear Value Proposition & Single Primary CTA */}
          <div className="min-w-0 space-y-6 text-start lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="gold" className="px-3.5 py-1.5 text-xs">
                <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{tHome("heroBadgeFree")}</span>
              </Badge>
              <Badge variant="trust" className="px-3 py-1.5 text-xs">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tHome("heroBadgePrivate")}</span>
              </Badge>
            </div>

            <h1 className="font-serif text-4xl font-bold leading-[1.18] tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem]">
              {tHome("heroTitlePrefix")}
              <span className="text-primary">{tHome("heroTitleHighlight")}</span>
              {tHome("heroTitleSuffix")}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {tHome("heroSubtitle")}
            </p>

            {/* Primary CTA Row */}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="shadow-heirloom">
                <Link href="/create">
                  {tUi("createCta")}
                  <ArrowRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/templates">{tUi("exploreTemplates")}</Link>
              </Button>
            </div>

            {/* Trust & Capability Highlights */}
            <ul
              className="grid grid-cols-1 gap-2.5 pt-3 text-sm text-muted-foreground sm:grid-cols-3"
              aria-label="Key highlights"
            >
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-emerald"
                  aria-hidden="true"
                />
                <span>{tHome("highlightNoWatermark")}</span>
              </li>
              <li className="flex items-center gap-2">
                <Languages
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>{tHome("highlightLanguages")}</span>
              </li>
              <li className="flex items-center gap-2">
                <FileDown
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{tHome("highlightFormats")}</span>
              </li>
            </ul>
          </div>

          {/* Right Column: Interactive Live Mini-A4 Stage */}
          <div className="min-w-0 lg:col-span-5">
            <div className="mx-auto max-w-[420px]">
              <div
                className="mb-3 flex items-center justify-center gap-1.5 rounded-2xl border border-border/80 bg-card/90 p-1.5 shadow-sm"
                role="tablist"
                aria-label="Preview sample biodata styles"
              >
                {PREVIEW_TABS.map((tab) => {
                  const selected = activeVariant === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveVariant(tab.id)}
                      className={cn(
                        "flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-2.5 text-xs font-semibold transition-all",
                        selected
                          ? "bg-surface text-foreground shadow-sm ring-1 ring-gold/40"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: tab.swatch }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={activeVariant}
                initial={
                  prefersReducedMotion ? false : { opacity: 0.65, y: 8, scale: 0.99 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
              >
                <SampleBiodataMini variant={activeVariant} />
              </motion.div>

              <p className="mt-3 text-center text-xs text-muted-foreground">
                {tHome("previewCaption")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
