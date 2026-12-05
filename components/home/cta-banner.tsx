"use client";

import * as React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  const tHome = useTranslations("home");
  const tUi = useTranslations("ui");

  return (
    <section className="py-16 sm:py-20">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-br from-primary via-[#61151F] to-[#421017] px-6 py-12 text-center text-white shadow-heirloom-lg sm:px-14 sm:py-16">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-gold/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-amber-100">
              <Sparkles
                className="h-3.5 w-3.5 text-amber-300"
                aria-hidden="true"
              />
              <span>{tHome("ctaBadge")}</span>
            </div>

            <h2 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
              {tHome("ctaTitle")}
            </h2>
            <p className="text-sm leading-relaxed text-amber-50/85 sm:text-base">
              {tHome("ctaSubtitle")}
            </p>

            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-amber-50 text-[#5C131C] hover:bg-white"
              >
                <Link href="/create">
                  {tUi("createCta")}
                  <ArrowRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/35 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/templates">{tUi("browseTemplates")}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
