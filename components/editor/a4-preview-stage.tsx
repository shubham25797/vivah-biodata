"use client";

import * as React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  A4_HEIGHT_PX,
  A4_WIDTH_PX,
  calculateFitMetrics,
} from "@/lib/fit-to-page";
import { EN_LABELS, type BiodataLabels } from "@/lib/labels";
import type { BiodataData, TemplateStyleConfig } from "@/lib/schema";
import { getTemplateById } from "@/templates/registry";
import { cn } from "@/lib/utils";

interface A4PreviewStageProps {
  data: BiodataData;
  templateId: string;
  style: TemplateStyleConfig;
  labels?: BiodataLabels;
  dir?: "ltr" | "rtl";
  /** Optional height cap (e.g. inside mobile/tablet Dialog) so "Fit" shows the full page + download CTA cleanly */
  maxFitHeightPx?: number;
  className?: string;
  exportRef?: React.MutableRefObject<HTMLDivElement | null>;
}

export function A4PreviewStage({
  data,
  templateId,
  style,
  labels = EN_LABELS,
  dir = "ltr",
  maxFitHeightPx,
  className,
  exportRef,
}: A4PreviewStageProps) {
  const rulerRef = React.useRef<HTMLDivElement | null>(null);
  const measureRef = React.useRef<HTMLDivElement | null>(null);
  const [availableWidth, setAvailableWidth] = React.useState<number>(0);
  const [zoomMode, setZoomMode] = React.useState<"fit" | number>("fit");
  const [domOverflowsA4, setDomOverflowsA4] = React.useState<boolean>(false);

  React.useLayoutEffect(() => {
    const el = rulerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const rawWidth = el.getBoundingClientRect().width;
      if (rawWidth > 0) {
        setAvailableWidth(Math.max(200, rawWidth - 24));
      }
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const template = getTemplateById(templateId);
  const TemplateComponent = template.Component;

  const baseFit = calculateFitMetrics(data, style);
  const activePersonalHeading = labels.sections.personal;

  React.useEffect(() => {
    const node = measureRef.current;
    if (!node) return;
    const rootTemplateEl = node.firstElementChild as HTMLElement | null;
    if (!rootTemplateEl) return;

    const innerEl = rootTemplateEl.firstElementChild as HTMLElement | null;
    const rootOverflow =
      rootTemplateEl.scrollHeight > rootTemplateEl.clientHeight + 4;
    const innerOverflow = innerEl
      ? innerEl.scrollHeight > innerEl.clientHeight + 4
      : false;

    setDomOverflowsA4(rootOverflow || innerOverflow);
  }, [data, templateId, style, baseFit.effectiveScale, activePersonalHeading]);

  const isTrulyOverflowing = domOverflowsA4 || baseFit.isOverflowing;

  const effectiveAvailWidth = availableWidth > 0 ? availableWidth : 320;
  const widthScale = Math.min(1, effectiveAvailWidth / A4_WIDTH_PX);
  const heightScale = maxFitHeightPx
    ? Math.min(1, maxFitHeightPx / A4_HEIGHT_PX)
    : 1;
  const autoScale = Number(Math.min(widthScale, heightScale).toFixed(4));

  const displayScale = zoomMode === "fit" ? autoScale : zoomMode;
  const scaledWidth = Math.round(A4_WIDTH_PX * displayScale);
  const scaledHeight = Math.round(A4_HEIGHT_PX * displayScale);
  const isReady = availableWidth > 0;

  return (
    <div className={cn("flex min-w-0 w-full flex-col", className)}>
      {/* Zero-height width ruler unaffected by inner A4 dimensions */}
      <div ref={rulerRef} className="h-0 w-full min-w-0" aria-hidden="true" />

      {/* Preview Status & Zoom Controls */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/80 bg-card px-3.5 py-2 shadow-sm">
        <div className="flex min-w-0 items-center gap-2 text-xs">
          {isTrulyOverflowing ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-400">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Slightly long for 1 page — hide optional rows</span>
            </span>
          ) : baseFit.isAutoCompacted ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-gold-foreground dark:text-gold">
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Auto-fitted neatly to 1 A4 page</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Fits cleanly on 1 A4 page</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() =>
              setZoomMode((z) => {
                const current = z === "fit" ? autoScale : z;
                return Math.max(0.28, Number((current - 0.1).toFixed(2)));
              })
            }
            aria-label="Zoom out preview"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface hover:text-foreground"
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setZoomMode("fit")}
            className={cn(
              "min-h-[32px] rounded-lg px-2 text-xs font-semibold transition-colors",
              zoomMode === "fit"
                ? "bg-surface text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {zoomMode === "fit"
              ? `Fit (${Math.round(displayScale * 100)}%)`
              : `${Math.round(displayScale * 100)}%`}
          </button>
          <button
            type="button"
            onClick={() =>
              setZoomMode((z) => {
                const current = z === "fit" ? autoScale : z;
                return Math.min(1, Number((current + 0.1).toFixed(2)));
              })
            }
            aria-label="Zoom in preview"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface hover:text-foreground"
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Responsive Scaled A4 Viewport */}
      <div
        className={cn(
          "flex w-full min-w-0 rounded-2xl border border-border/80 bg-stone-200/55 p-3 dark:bg-stone-900/70",
          zoomMode === "fit" || scaledWidth <= effectiveAvailWidth
            ? "justify-center overflow-hidden"
            : "justify-start overflow-x-auto"
        )}
      >
        <div
          style={{
            width: `${scaledWidth}px`,
            height: `${scaledHeight}px`,
            opacity: isReady ? 1 : 0,
          }}
          className="relative shrink-0 overflow-hidden rounded-sm shadow-a4 transition-opacity duration-150"
        >
          <div
            ref={(node) => {
              measureRef.current = node;
              if (exportRef) {
                exportRef.current = node;
              }
            }}
            style={{
              width: `${A4_WIDTH_PX}px`,
              height: `${A4_HEIGHT_PX}px`,
              transform: `scale(${displayScale})`,
              transformOrigin: "top left",
            }}
            className="absolute left-0 top-0 overflow-hidden bg-white"
          >
            <TemplateComponent
              data={data}
              style={style}
              labels={labels}
              dir={dir}
              fit={baseFit}
            />
          </div>
        </div>
      </div>

      {/* Privacy Assurance Note */}
      <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
        <ShieldCheck
          className="h-3.5 w-3.5 shrink-0 text-emerald"
          aria-hidden="true"
        />
        <span>
          Private by design: Your details autosave only on this browser and are
          never sent to any server.
        </span>
      </p>
    </div>
  );
}

