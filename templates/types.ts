import type * as React from "react";
import type { BiodataData, TemplateStyleConfig } from "@/lib/schema";
import type { BiodataLabels } from "@/lib/labels";
import type { FitMetrics } from "@/lib/fit-to-page";

export interface TemplateRenderProps {
  data: BiodataData;
  style: TemplateStyleConfig;
  labels: BiodataLabels;
  dir?: "ltr" | "rtl";
  fit: FitMetrics;
}

export type TemplateCategory = "traditional" | "modern" | "floral" | "royal";

export interface TemplateMeta {
  id: string;
  name: string;
  tagline: string;
  category: TemplateCategory;
  communities: string[];
  supportsPhoto: boolean;
  swatches: [string, string, string];
  defaultStyle: TemplateStyleConfig;
  Component: React.ComponentType<TemplateRenderProps>;
}
