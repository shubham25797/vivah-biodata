"use client";

import * as React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  SampleBiodataMini,
  type SampleVariant,
} from "@/components/home/sample-biodata-mini";

const SAMPLE_TEMPLATES: {
  id: string;
  variant: SampleVariant;
  title: string;
  styleTag: string;
  communityTag: string;
  description: string;
  colors: string[];
}[] = [
  {
    id: "rajwadi-zari",
    variant: "rajwadi",
    title: "Rajwadi Zari",
    styleTag: "Traditional Border",
    communityTag: "Hindu • Jain • General",
    description:
      "Warm ivory canvas framed with double Zari gold lines, corner filigrees, sacred Ganesh/Om header, and clear family hierarchy.",
    colors: ["#7A1C28", "#B88422", "#FFFDF7"],
  },
  {
    id: "ivory-editorial",
    variant: "editorial",
    title: "Ivory Modern Editorial",
    styleTag: "Modern Minimal",
    communityTag: "All Communities",
    description:
      "Clean contemporary two-column typography with sage-charcoal accents and balanced whitespace — ideal for professionals.",
    colors: ["#4C6454", "#1F2421", "#FCFBF8"],
  },
  {
    id: "noor-emerald",
    variant: "emerald",
    title: "Noor-e-Mehfil Emerald",
    styleTag: "Regal Floral Arch",
    communityTag: "Muslim • Nikah • Urdu RTL",
    description:
      "Dignified forest-emerald and antique gold stationery with Crescent motif, Bismillah header, and full Urdu RTL support.",
    colors: ["#14523D", "#B5892E", "#FAFDFB"],
  },
];

export function SampleTemplates() {
  const tHome = useTranslations("home");
  const tUi = useTranslations("ui");

  return (
    <section
      id="samples"
      aria-labelledby="samples-heading"
      className="py-16 sm:py-24"
    >
      <div className="container">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <Badge variant="gold">{tHome("samplesBadge")}</Badge>
          <h2
            id="samples-heading"
            className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            {tHome("samplesTitle")}
          </h2>
          <p className="text-base text-muted-foreground">
            {tHome("samplesSubtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {SAMPLE_TEMPLATES.map((tpl) => (
            <article
              key={tpl.id}
              className="group flex min-w-0 flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-heirloom transition-all duration-200 hover:-translate-y-1 hover:border-gold/50 hover:shadow-heirloom-lg"
            >
              <div>
                <div className="overflow-hidden rounded-xl bg-surface/80 p-3 transition-transform duration-300 group-hover:scale-[1.01]">
                  <SampleBiodataMini variant={tpl.variant} />
                </div>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {tpl.styleTag}
                  </span>
                  <div
                    className="flex items-center gap-1.5"
                    aria-label="Template color palette"
                  >
                    {tpl.colors.map((hex) => (
                      <span
                        key={hex}
                        className="h-3.5 w-3.5 rounded-full border border-stone-400/40"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="mt-1.5 font-serif text-2xl font-bold text-foreground">
                  {tpl.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-gold">
                  {tpl.communityTag}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {tpl.description}
                </p>
              </div>

              <div className="mt-6 pt-2">
                <Button asChild variant="secondary" className="w-full">
                  <Link href={`/create?template=${tpl.id}`}>
                    {tUi("useTemplate")}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/templates">
              {tUi("viewAllTemplates")}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
