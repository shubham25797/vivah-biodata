"use client";

import * as React from "react";
import { ScaledA4Preview } from "@/components/preview/scaled-a4-preview";
import {
  getDirectionForLanguage,
  getLabelsForLanguage,
} from "@/lib/labels";
import {
  getShowcaseBiodata,
  localizeSampleBiodataHeader,
  type ShowcaseVariant,
} from "@/lib/sample-personas";
import { useBiodataStore } from "@/lib/store";

export type SampleVariant = ShowcaseVariant;

interface SampleBiodataMiniProps {
  variant: SampleVariant;
  className?: string;
}

/**
 * Renders the genuine 794x1123 vector A4 template scaled fluidly to its card width,
 * reacting live to the user's selected Indian language (including RTL Urdu).
 */
export function SampleBiodataMini({
  variant,
  className,
}: SampleBiodataMiniProps) {
  const language = useBiodataStore((s) => s.language);
  const showcase = React.useMemo(() => {
    const base = getShowcaseBiodata(variant);
    return {
      ...base,
      data: localizeSampleBiodataHeader(base.data, language),
    };
  }, [variant, language]);
  const labels = React.useMemo(
    () => getLabelsForLanguage(language),
    [language]
  );
  const dir = getDirectionForLanguage(language);

  return (
    <ScaledA4Preview
      templateId={showcase.templateId}
      data={showcase.data}
      labels={labels}
      dir={dir}
      className={className}
    />
  );
}
