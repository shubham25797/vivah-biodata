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

function PearlCardSection({
  title,
  accent,
  gold,
  headingClass,
  scale,
  children,
}: {
  title: string;
  accent: string;
  gold: string;
  headingClass: string;
  scale: number;
  children: React.ReactNode;
}) {
  return (
    <section
      className="rounded-xl border bg-white/65 px-5 py-3.5"
      style={{ borderColor: `${gold}45` }}
    >
      <h3
        className={`${headingClass} mb-2 font-bold uppercase tracking-[0.16em]`}
        style={{ color: accent, fontSize: `${(12.8 * scale).toFixed(1)}px` }}
      >
        {title}
      </h3>
      {children}
    </section>
  );
}

function PearlRows({
  rows,
  rowGap,
  scale,
}: {
  rows: BiodataRow[];
  rowGap: number;
  scale: number;
}) {
  return (
    <dl className="grid grid-cols-1" style={{ rowGap: `${rowGap}px` }}>
      {rows.map((r) => (
        <div
          key={r.id}
          className="grid grid-cols-[175px_12px_1fr] items-baseline leading-snug"
          style={{ fontSize: `${(13.5 * scale).toFixed(1)}px` }}
        >
          <dt className="min-w-0 break-words text-[#6E5E4F]">{r.label}</dt>
          <span className="text-[#9E8B76]">:</span>
          <dd className="min-w-0 break-words font-semibold text-[#261F19]"><bdi>{r.value}</bdi></dd>
        </div>
      ))}
    </dl>
  );
}

export function JainSwastiMinimalTemplate({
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
      className={`${bodyClass} h-full w-full overflow-hidden text-[#261F19]`}
      style={{
        backgroundColor: style.paperColor,
        padding: `${Math.max(20, fit.effectivePaddingPx)}px`,
      }}
    >
      <div className="flex h-full w-full flex-col justify-between">
        <div>
          {/* Serene Centered Header */}
          <header className="flex flex-col items-center text-center pb-4">
            {data.header.symbol !== "none" && (
              <SacredSymbol symbol={data.header.symbol} color={accent} className="h-8 w-8" />
            )}
            {data.header.mantra.visible && data.header.mantra.value.trim() && (
              <p
                className="mt-1 font-medium tracking-wide"
                style={{ color: accent, fontSize: `${(12.5 * scale).toFixed(1)}px` }}
              >
                {data.header.mantra.value}
              </p>
            )}
            {data.header.heading.visible && data.header.heading.value.trim() && (
              <p
                className="mt-0.5 font-bold uppercase tracking-[0.28em]"
                style={{ color: gold, fontSize: `${(12 * scale).toFixed(1)}px` }}
              >
                {data.header.heading.value}
              </p>
            )}
            {fullName && (
              <h1
                className={`${headingClass} mt-1.5 font-bold tracking-tight`}
                style={{ color: accent, fontSize: `${(31 * scale).toFixed(1)}px` }}
              >
                {fullName}
              </h1>
            )}
          </header>

          <div
            className="flex flex-col"
            style={{ rowGap: `${Math.max(10, fit.effectiveSectionGapPx - 4)}px` }}
          >
            {(personalRows.length > 0 || data.header.photo.visible) && (
              <PearlCardSection
                title={labels.sections.personal}
                accent={accent}
                gold={gold}
                headingClass={headingClass}
                scale={scale}
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="min-w-0 flex-1">
                    <PearlRows
                      rows={personalRows}
                      rowGap={fit.effectiveRowGapPx}
                      scale={scale}
                    />
                  </div>
                  <TemplatePhotoBlock
                    dataUrl={data.header.photo.dataUrl}
                    visible={data.header.photo.visible}
                    shape={data.header.photo.shape}
                    borderColor={gold}
                    accentColor={accent}
                    widthPx={Math.round(134 * scale)}
                  />
                </div>
              </PearlCardSection>
            )}

            {careerRows.length > 0 && (
              <PearlCardSection
                title={labels.sections.career}
                accent={accent}
                gold={gold}
                headingClass={headingClass}
                scale={scale}
              >
                <PearlRows
                  rows={careerRows}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </PearlCardSection>
            )}

            {familyRows.length > 0 && (
              <PearlCardSection
                title={labels.sections.family}
                accent={accent}
                gold={gold}
                headingClass={headingClass}
                scale={scale}
              >
                <PearlRows
                  rows={familyRows}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </PearlCardSection>
            )}

            {prefs.hasContent && (
              <PearlCardSection
                title={labels.sections.preferences}
                accent={accent}
                gold={gold}
                headingClass={headingClass}
                scale={scale}
              >
                {prefs.summary && (
                  <p
                    className="mb-2 leading-relaxed text-[#382F26]"
                    style={{ fontSize: `${(13.4 * scale).toFixed(1)}px` }}
                  >
                    {prefs.summary}
                  </p>
                )}
                {prefs.rows.length > 0 && (
                  <PearlRows
                    rows={prefs.rows}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                )}
              </PearlCardSection>
            )}

            {contactRows.length > 0 && (
              <PearlCardSection
                title={labels.sections.contact}
                accent={accent}
                gold={gold}
                headingClass={headingClass}
                scale={scale}
              >
                <PearlRows
                  rows={contactRows}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </PearlCardSection>
            )}
          </div>
        </div>

        <div className="flex justify-center pt-2 opacity-45">
          <span className="h-1 w-12 rounded-full" style={{ backgroundColor: gold }} />
        </div>
      </div>
    </div>
  );
}
