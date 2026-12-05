"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import {
  EyeOff,
  Languages,
  Maximize2,
  Palette,
  ShieldCheck,
  Share2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function FeaturesSection() {
  const t = useTranslations("home");

  const features = [
    {
      icon: ShieldCheck,
      title: t("feat1Title"),
      description: t("feat1Desc"),
    },
    {
      icon: Languages,
      title: t("feat2Title"),
      description: t("feat2Desc"),
    },
    {
      icon: EyeOff,
      title: t("feat3Title"),
      description: t("feat3Desc"),
    },
    {
      icon: Maximize2,
      title: t("feat4Title"),
      description: t("feat4Desc"),
    },
    {
      icon: Palette,
      title: t("feat5Title"),
      description: t("feat5Desc"),
    },
    {
      icon: Share2,
      title: t("feat6Title"),
      description: t("feat6Desc"),
    },
  ];

  return (
    <section aria-labelledby="features-heading" className="py-16 sm:py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <Badge variant="trust">{t("featuresBadge")}</Badge>
          <h2
            id="features-heading"
            className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            {t("featuresTitle")}
          </h2>
          <p className="text-base text-muted-foreground">
            {t("featuresSubtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-border/80 bg-card p-6 shadow-heirloom transition-colors hover:border-gold/45"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gold/30 bg-gold-soft text-gold-foreground">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
