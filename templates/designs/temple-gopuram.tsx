import * as React from "react";
import { SacredSymbol } from "@/templates/motifs/symbols";
import {
  extractCareerRows,
  extractContactRows,
  extractFamilyRows,
  extractPersonalRows,
  extractPreferencesData,
  getFontClasses,
  TemplatePhotoBlock,
  type BiodataRow,
} from "@/templates/helpers";
import type { TemplateRenderProps } from "@/templates/types";

function SilkRows({
  rows,
  accent,
  rowGap,
  scale,
}: {
  rows: BiodataRow[];
  accent: string;
  rowGap: number;
  scale: number;
}) {
  return (
    <dl className="grid grid-cols-1" style={{ rowGap: `${rowGap}px` }}>
      {rows.map((r) => (
        <div
          key={r.id}
          className="grid grid-cols-[185px_14px_1fr] items-baseline leading-snug"
          style={{ fontSize: `${(13.8 * scale).toFixed(1)}px` }}
        >
          <dt className="min-w-0 break-words font-medium text-[#5A4338]">{r.label}</dt>
          <span style={{ color: accent }}>:</span>
          <dd className="min-w-0 break-words font-semibold text-[#23140E]"><bdi>{r.value}</bdi></dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Dakshin Silk Border: Inspired by Kanchipuram / Kasavu zari temple-rekku triangles.
 */
export function TempleGopuramTemplate({
  data,
  style,
  labels,
  dir = "ltr",
  fit,
}: TemplateRenderProps) {
  const { headingClass, bodyClass } = getFontClasses(style.fontPair);
  const accent = style.accentColor;
  const gold = style.secondaryColor;
  const scale = fit.effectiveScale;

  const fullName =
    data.personal.sectionVisible && data.personal.fullName.visible
      ? data.personal.fullName.value.trim()
      : "";
  const personalRows = extractPersonalRows(data, labels, false);
  const careerRows = extractCareerRows(data, labels);
  const familyRows = extractFamilyRows(data, labels);
  const prefs = extractPreferencesData(data);
  const contactRows = extractContactRows(data, labels);

  return (
    <div
      dir={dir}
      className={`${bodyClass} relative flex h-full w-full flex-col justify-between overflow-hidden text-[#23140E]`}
      style={{ backgroundColor: style.paperColor }}
    >
      {/* Top Kanchipuram Silk Zari Band + Temple Rekku Triangles */}
      <div>
        <div
          className="h-4 w-full"
          style={{ backgroundColor: accent, borderBottom: `3px solid ${gold}` }}
        />
        <svg viewBox="0 0 794 14" className="h-3.5 w-full" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern id="rekku-top" width="24" height="14" patternUnits="userSpaceOnUse">
              <polygon points="0,0 24,0 12,12" fill={gold} fillOpacity="0.65" />
            </pattern>
          </defs>
          <rect width="794" height="14" fill="url(#rekku-top)" />
        </svg>
      </div>

      {/* Main Sheet Content */}
      <div
        className="flex flex-1 flex-col justify-between"
        style={{
          padding: `${Math.max(16, fit.effectivePaddingPx - 12)}px 42px`,
        }}
      >
        <div>
          <header className="flex flex-col items-center text-center">
            {data.header.symbol !== "none" && (
              <SacredSymbol symbol={data.header.symbol} color={accent} className="h-9 w-9" />
            )}
            {data.header.mantra.visible && data.header.mantra.value.trim() && (
              <p
                className="mt-1 font-semibold"
                style={{ color: accent, fontSize: `${(13.2 * scale).toFixed(1)}px` }}
              >
                {data.header.mantra.value}
              </p>
            )}
            {data.header.heading.visible && data.header.heading.value.trim() && (
              <h1
                className={`${headingClass} mt-0.5 font-bold uppercase tracking-[0.25em]`}
                style={{ color: gold, fontSize: `${(20 * scale).toFixed(1)}px` }}
              >
                {data.header.heading.value}
              </h1>
            )}
          </header>

          <div
            className="mt-4 flex flex-col"
            style={{ rowGap: `${fit.effectiveSectionGapPx}px` }}
          >
            <div className="flex items-start justify-between gap-6">
              <div className="min-w-0 flex-1">
                {fullName && (
                  <h2
                    className={`${headingClass} mb-2.5 font-bold leading-tight`}
                    style={{ color: accent, fontSize: `${(30 * scale).toFixed(1)}px` }}
                  >
                    {fullName}
                  </h2>
                )}
                {personalRows.length > 0 && (
                  <section>
                    <div
                      className="mb-2 flex items-center justify-between rounded px-3 py-1"
                      style={{
                        backgroundColor: `${accent}12`,
                        borderInlineStart: `3.5px solid ${gold}`,
                      }}
                    >
                      <h3
                        className={`${headingClass} font-bold uppercase tracking-[0.15em]`}
                        style={{ color: accent, fontSize: `${(13 * scale).toFixed(1)}px` }}
                      >
                        {labels.sections.personal}
                      </h3>
                    </div>
                    <SilkRows
                      rows={personalRows}
                      accent={accent}
                      rowGap={fit.effectiveRowGapPx}
                      scale={scale}
                    />
                  </section>
                )}
              </div>

              <TemplatePhotoBlock
                dataUrl={data.header.photo.dataUrl}
                visible={data.header.photo.visible}
                shape={data.header.photo.shape}
                borderColor={gold}
                accentColor={accent}
                widthPx={Math.round(148 * scale)}
              />
            </div>

            {[
              { title: labels.sections.career, rows: careerRows },
              { title: labels.sections.family, rows: familyRows },
            ].map(
              (sec) =>
                sec.rows.length > 0 && (
                  <section key={sec.title}>
                    <div
                      className="mb-2 flex items-center justify-between rounded px-3 py-1"
                      style={{
                        backgroundColor: `${accent}12`,
                        borderInlineStart: `3.5px solid ${gold}`,
                      }}
                    >
                      <h3
                        className={`${headingClass} font-bold uppercase tracking-[0.15em]`}
                        style={{ color: accent, fontSize: `${(13 * scale).toFixed(1)}px` }}
                      >
                        {sec.title}
                      </h3>
                    </div>
                    <SilkRows
                      rows={sec.rows}
                      accent={accent}
                      rowGap={fit.effectiveRowGapPx}
                      scale={scale}
                    />
                  </section>
                )
            )}

            {prefs.hasContent && (
              <section>
                <div
                  className="mb-2 flex items-center justify-between rounded px-3 py-1"
                  style={{
                    backgroundColor: `${accent}12`,
                    borderInlineStart: `3.5px solid ${gold}`,
                  }}
                >
                  <h3
                    className={`${headingClass} font-bold uppercase tracking-[0.15em]`}
                    style={{ color: accent, fontSize: `${(13 * scale).toFixed(1)}px` }}
                  >
                    {labels.sections.preferences}
                  </h3>
                </div>
                {prefs.summary && (
                  <p
                    className="mb-2 leading-relaxed"
                    style={{ fontSize: `${(13.6 * scale).toFixed(1)}px` }}
                  >
                    {prefs.summary}
                  </p>
                )}
                {prefs.rows.length > 0 && (
                  <SilkRows
                    rows={prefs.rows}
                    accent={accent}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                )}
              </section>
            )}

            {contactRows.length > 0 && (
              <section>
                <div
                  className="mb-2 flex items-center justify-between rounded px-3 py-1"
                  style={{
                    backgroundColor: `${accent}12`,
                    borderInlineStart: `3.5px solid ${gold}`,
                  }}
                >
                  <h3
                    className={`${headingClass} font-bold uppercase tracking-[0.15em]`}
                    style={{ color: accent, fontSize: `${(13 * scale).toFixed(1)}px` }}
                  >
                    {labels.sections.contact}
                  </h3>
                </div>
                <SilkRows
                  rows={contactRows}
                  accent={accent}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </section>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Silk Zari Border */}
      <div>
        <svg viewBox="0 0 794 14" className="h-3.5 w-full" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern id="rekku-bottom" width="24" height="14" patternUnits="userSpaceOnUse">
              <polygon points="12,2 24,14 0,14" fill={gold} fillOpacity="0.65" />
            </pattern>
          </defs>
          <rect width="794" height="14" fill="url(#rekku-bottom)" />
        </svg>
        <div
          className="h-4 w-full"
          style={{ backgroundColor: accent, borderTop: `3px solid ${gold}` }}
        />
      </div>
    </div>
  );
}
