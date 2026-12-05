"use client";

import * as React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Sticky mobile primary CTA bar (>= 48px tap target) so phone visitors
 * always have one-tap access to start creating their biodata.
 */
export function MobileStickyCta() {
  const t = useTranslations("ui");

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border/80 bg-background/95 px-4 py-2.5 backdrop-blur-md md:hidden">
      <Button asChild size="lg" className="w-full shadow-heirloom">
        <Link href="/create">
          <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{t("createCta")}</span>
        </Link>
      </Button>
    </div>
  );
}
