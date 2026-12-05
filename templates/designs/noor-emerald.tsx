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

function ArchSectionTitle({
  title,
  accent,
  gold,
  headingClass,
  scale,
}: {
  title: string;
  accent: string;
  gold: string;
  headingClass: string;
  scale: number;
}) {
  return (
    <div className="mb-2.5 flex items-center gap-3">
      <div
        className="h-2 w-2 rotate-45 shrink-0"
        style={{ backgroundColor: gold }}
      />
      <h3
        className={`${headingClass} font-bold uppercase tracking-[0.15em]`}
        style={{
          color: accent,
          fontSize: `${(14 * scale).toFixed(1)}px`,
        }}
      >
        {title}
      </h3>
      <div
        className="h-px flex-1"
        style={{ backgroundColor: `${gold}66` }}
      />
    </div>
  );
}

function ArchRows({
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
    <dl
      className="grid grid-cols-1"
      style={{ rowGap: `${rowGap}px` }}
    >
      {rows.map((row) => (
        <div
          key={row.id}
          className="grid grid-cols-[185px_14px_1fr] items-baseline rounded-md px-2 py-0.5 leading-snug odd:bg-black/[0.02]"
          style={{ fontSize: `${(13.8 * scale).toFixed(1)}px` }}
        >
          <dt className="min-w-0 break-words font-medium text-[#4E5D55]">{row.label}</dt>
          <span style={{ color: accent }}>:</span>
          <dd className="min-w-0 break-words font-semibold text-[#15221B]"><bdi>{row.value}</bdi></dd>
        </div>
      ))}
    </dl>
  );
}

export function NoorEmeraldTemplate({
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

  const isEmpty =
    !fullName &&
    personalRows.length === 0 &&
    careerRows.length === 0 &&
    familyRows.length === 0 &&
    !prefs.hasContent &&
    contactRows.length === 0;

  return (
    <div
      dir={dir}
      className={`${bodyClass} relative h-full w-full overflow-hidden text-[#15221B]`}
      style={{ backgroundColor: style.paperColor }}
    >
      {/* Full-bleed Decorative Mughal/Floral Arch SVG Frame */}
      {style.borderStyle !== "none" && (
        <svg
          viewBox="0 0 794 1123"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="20"
            y="20"
            width="754"
            height="1083"
            rx="14"
            stroke={gold}
            strokeWidth="2.2"
          />
          <path
            d="M34 1089V132C34 76 92 48 210 44C305 41 365 28 397 14C429 28 489 41 584 44C702 48 760 76 760 132V1089H34Z"
            stroke={accent}
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
          {/* Subtle botanical corner rosettes */}
          <circle cx="48" cy="48" r="8" stroke={gold} strokeWidth="1.4" />
          <circle cx="746" cy="48" r="8" stroke={gold} strokeWidth="1.4" />
          <circle cx="48" cy="1075" r="8" stroke={gold} strokeWidth="1.4" />
          <circle cx="746" cy="1075" r="8" stroke={gold} strokeWidth="1.4" />
        </svg>
      )}

      <div
        className="relative flex h-full w-full flex-col justify-between"
        style={{
          padding: `${Math.max(32, fit.effectivePaddingPx + 8)}px ${Math.max(
            38,
            fit.effectivePaddingPx + 10
          )}px`,
        }}
      >
        <div>
          {/* Centered Arch Header */}
          <header className="flex flex-col items-center text-center pt-2">
            {data.header.symbol !== "none" && (
              <SacredSymbol
                symbol={data.header.symbol}
                color={accent}
                className="h-9 w-9"
              />
            )}
            {data.header.mantra.visible && data.header.mantra.value.trim() && (
              <p
                className="mt-1 font-semibold tracking-wide"
                style={{
                  color: accent,
                  fontSize: `${(13.5 * scale).toFixed(1)}px`,
                }}
              >
                {data.header.mantra.value}
              </p>
            )}
            {data.header.heading.visible && data.header.heading.value.trim() && (
              <h1
                className={`${headingClass} mt-1 font-bold uppercase tracking-[0.24em]`}
                style={{
                  color: gold,
                  fontSize: `${(19.5 * scale).toFixed(1)}px`,
                }}
              >
                {data.header.heading.value}
              </h1>
            )}
          </header>

          {isEmpty ? (
            <div className="my-20 rounded-xl border border-dashed border-emerald-800/30 bg-white/50 p-10 text-center">
              <p className={`${headingClass} text-2xl font-bold`} style={{ color: accent }}>
                Noor-e-Mehfil Arch Template
              </p>
              <p className="mt-2 text-sm text-[#4E5D55]">
                Add your personal, career, and family details on the left to
                preview your biodata inside this floral arch frame.
              </p>
            </div>
          ) : (
            <div
              className="mt-5 flex flex-col"
              style={{ rowGap: `${fit.effectiveSectionGapPx}px` }}
            >
              {/* Top Candidate Banner + Portrait */}
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0 flex-1">
                  {fullName && (
                    <h2
                      className={`${headingClass} mb-2.5 font-bold leading-tight`}
                      style={{
                        color: accent,
                        fontSize: `${(29 * scale).toFixed(1)}px`,
                      }}
                    >
                      {fullName}
                    </h2>
                  )}

                  {personalRows.length > 0 && (
                    <section>
                      <ArchSectionTitle
                        title={labels.sections.personal}
                        accent={accent}
                        gold={gold}
                        headingClass={headingClass}
                        scale={scale}
                      />
                      <ArchRows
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

              {careerRows.length > 0 && (
                <section>
                  <ArchSectionTitle
                    title={labels.sections.career}
                    accent={accent}
                    gold={gold}
                    headingClass={headingClass}
                    scale={scale}
                  />
                  <ArchRows
                    rows={careerRows}
                    accent={accent}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                </section>
              )}

              {familyRows.length > 0 && (
                <section>
                  <ArchSectionTitle
                    title={labels.sections.family}
                    accent={accent}
                    gold={gold}
                    headingClass={headingClass}
                    scale={scale}
                  />
                  <ArchRows
                    rows={familyRows}
                    accent={accent}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                </section>
              )}

              {prefs.hasContent && (
                <section>
                  <ArchSectionTitle
                    title={labels.sections.preferences}
                    accent={accent}
                    gold={gold}
                    headingClass={headingClass}
                    scale={scale}
                  />
                  {prefs.summary && (
                    <p
                      className="mb-2 px-2 leading-relaxed text-[#24332B]"
                      style={{ fontSize: `${(13.6 * scale).toFixed(1)}px` }}
                    >
                      {prefs.summary}
                    </p>
                  )}
                  {prefs.rows.length > 0 && (
                    <ArchRows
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
                  <ArchSectionTitle
                    title={labels.sections.contact}
                    accent={accent}
                    gold={gold}
                    headingClass={headingClass}
                    scale={scale}
                  />
                  <ArchRows
                    rows={contactRows}
                    accent={accent}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                </section>
              )}
            </div>
          )}
        </div>

        {/* Delicate Geometric Star Divider */}
        <div className="mt-3 flex items-center justify-center gap-2 opacity-60">
          <span className="h-px w-16" style={{ backgroundColor: gold }} />
          <span
            className="inline-block h-2 w-2 rotate-45"
            style={{ backgroundColor: accent }}
          />
          <span className="h-px w-16" style={{ backgroundColor: gold }} />
        </div>
      </div>
    </div>
  );
}
