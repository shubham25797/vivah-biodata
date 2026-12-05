"use client";

import * as React from "react";
import {
  A4_HEIGHT_PX,
  A4_WIDTH_PX,
  calculateFitMetrics,
} from "@/lib/fit-to-page";
import { EN_LABELS, type BiodataLabels } from "@/lib/labels";
import type { BiodataData, TemplateStyleConfig } from "@/lib/schema";
import { getTemplateById } from "@/templates/registry";
import { cn } from "@/lib/utils";

interface ScaledA4PreviewProps {
  data: BiodataData;
  templateId: string;
  style?: TemplateStyleConfig;
  labels?: BiodataLabels;
  dir?: "ltr" | "rtl";
  className?: string;
}

/**
 * Fluid, zero-overflow scaled A4 preview box (exact 210:297 aspect ratio).
 * Uses `absolute left-0 top-0` on the inner 794x1123 canvas so it contributes
 * 0px intrinsic min-content width to parent CSS Grid or Flex containers on mobile.
 */
export function ScaledA4Preview({
  data,
  templateId,
  style,
  labels = EN_LABELS,
  dir = "ltr",
  className,
}: ScaledA4PreviewProps) {
  const boxRef = React.useRef<HTMLDivElement | null>(null);
  const [boxWidth, setBoxWidth] = React.useState<number>(0);

  React.useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;

    const measure = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setBoxWidth(w);
    };
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const template = getTemplateById(templateId);
  const TemplateComponent = template.Component;
  const resolvedStyle = style ?? template.defaultStyle;
  const fit = React.useMemo(
    () => calculateFitMetrics(data, resolvedStyle),
    [data, resolvedStyle]
  );

  const scale = boxWidth > 0 ? boxWidth / A4_WIDTH_PX : 0.35;

  return (
    <div
      ref={boxRef}
      className={cn(
        "relative aspect-[210/297] w-full min-w-0 select-none overflow-hidden rounded-lg bg-[#FFFDF7] shadow-a4",
        className
      )}
    >
      <div
        style={{
          width: `${A4_WIDTH_PX}px`,
          height: `${A4_HEIGHT_PX}px`,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          opacity: boxWidth > 0 ? 1 : 0,
        }}
        className="pointer-events-none absolute left-0 top-0 transition-opacity duration-150"
        aria-hidden="true"
      >
        <TemplateComponent
          data={data}
          style={resolvedStyle}
          labels={labels}
          dir={dir}
          fit={fit}
        />
      </div>
    </div>
  );
}
