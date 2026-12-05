"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import {
  Download,
  FilePenLine,
  LayoutTemplate,
  SlidersHorizontal,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function HowItWorksSection() {
  const t = useTranslations("home");

  const steps = [
    {
      step: "01",
      icon: LayoutTemplate,
      title: t("step1Title"),
      description: t("step1Desc"),
    },
    {
      step: "02",
      icon: FilePenLine,
      title: t("step2Title"),
      description: t("step2Desc"),
    },
    {
      step: "03",
      icon: SlidersHorizontal,
      title: t("step3Title"),
      description: t("step3Desc"),
    },
    {
      step: "04",
      icon: Download,
      title: t("step4Title"),
      description: t("step4Desc"),
    },
  ];

  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="border-y border-border/70 bg-surface/50 py-16 sm:py-24"
    >
      <div className="container">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <Badge variant="gold">{t("stepsBadge")}</Badge>
          <h2
            id="how-it-works-heading"
            className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            {t("stepsTitle")}
          </h2>
          <p className="text-base text-muted-foreground">{t("stepsSubtitle")}</p>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-border/80 bg-card p-6 shadow-heirloom"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="font-serif text-3xl font-bold text-gold/55">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
