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

function CompactRows({
  rows,
  rowGap,
  scale,
}: {
  rows: BiodataRow[];
  rowGap: number;
  scale: number;
}) {
  return (
    <dl className="space-y-1.5" style={{ rowGap: `${rowGap}px` }}>
      {rows.map((r) => (
        <div
          key={r.id}
          className="flex flex-col border-b border-stone-200/60 pb-1 last:border-none"
          style={{ fontSize: `${(12.8 * scale).toFixed(1)}px` }}
        >
          <dt className="min-w-0 break-words text-[10.5px] font-semibold uppercase tracking-wider text-[#726568]">
            {r.label}
          </dt>
          <dd className="min-w-0 break-words font-semibold text-[#231B1D]"><bdi>{r.value}</bdi></dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Executive Dual-Column: Balanced 2-column grid layout ideal when many fields
 * and custom attributes are filled.
 */
export function CompactTwoColumnTemplate({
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
      className={`${bodyClass} h-full w-full overflow-hidden text-[#231B1D]`}
      style={{
        backgroundColor: style.paperColor,
        padding: `${Math.max(18, fit.effectivePaddingPx - 8)}px`,
      }}
    >
      <div
        className="flex h-full w-full flex-col justify-between rounded-xl"
        style={{
          border:
            style.borderStyle === "none" ? "none" : `1.5px solid ${gold}77`,
          padding: `${Math.max(18, Math.round(fit.effectivePaddingPx * 0.72))}px`,
        }}
      >
        <div>
          {/* Top Compact Header Card */}
          <header
            className="flex items-center justify-between gap-6 rounded-xl p-5"
            style={{
              backgroundColor: `${accent}0D`,
              border: `1px solid ${gold}45`,
            }}
          >
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-2">
                {data.header.symbol !== "none" && (
                  <SacredSymbol
                    symbol={data.header.symbol}
                    color={accent}
                    className="h-5 w-5"
                  />
                )}
                {data.header.mantra.visible && data.header.mantra.value.trim() && (
                  <span
                    className="text-xs font-semibold"
                    style={{ color: accent }}
                  >
                    {data.header.mantra.value}
                  </span>
                )}
              </div>

              {data.header.heading.visible && data.header.heading.value.trim() && (
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.24em]"
                  style={{ color: gold }}
                >
                  {data.header.heading.value}
                </p>
              )}

              <h1
                className={`${headingClass} pt-0.5 font-bold leading-tight`}
                style={{ color: accent, fontSize: `${(29 * scale).toFixed(1)}px` }}
              >
                {fullName || "Candidate Full Name"}
              </h1>

              {data.career.occupation.visible &&
                data.career.occupation.value.trim() && (
                  <p className="text-sm font-medium text-[#5A4D50]">
                    {data.career.occupation.value}
                  </p>
                )}
            </div>

            <TemplatePhotoBlock
              dataUrl={data.header.photo.dataUrl}
              visible={data.header.photo.visible}
              shape={data.header.photo.shape}
              borderColor={gold}
              accentColor={accent}
              widthPx={Math.round(118 * scale)}
            />
          </header>

          {/* Two-Column Balanced Body */}
          <div className="mt-5 grid grid-cols-2 gap-7">
            {/* Left Column: Personal */}
            <div className="space-y-5">
              {personalRows.length > 0 && (
                <section>
                  <h2
                    className={`${headingClass} mb-2.5 border-b-2 pb-1 font-bold uppercase tracking-[0.15em]`}
                    style={{
                      color: accent,
                      borderColor: gold,
                      fontSize: `${(13 * scale).toFixed(1)}px`,
                    }}
                  >
                    {labels.sections.personal}
                  </h2>
                  <CompactRows
                    rows={personalRows}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                </section>
              )}
            </div>

            {/* Right Column: Career + Family + Preferences + Contact */}
            <div className="space-y-5">
              {careerRows.length > 0 && (
                <section>
                  <h2
                    className={`${headingClass} mb-2.5 border-b-2 pb-1 font-bold uppercase tracking-[0.15em]`}
                    style={{
                      color: accent,
                      borderColor: gold,
                      fontSize: `${(13 * scale).toFixed(1)}px`,
                    }}
                  >
                    {labels.sections.career}
                  </h2>
                  <CompactRows
                    rows={careerRows}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                </section>
              )}

              {familyRows.length > 0 && (
                <section>
                  <h2
                    className={`${headingClass} mb-2.5 border-b-2 pb-1 font-bold uppercase tracking-[0.15em]`}
                    style={{
                      color: accent,
                      borderColor: gold,
                      fontSize: `${(13 * scale).toFixed(1)}px`,
                    }}
                  >
                    {labels.sections.family}
                  </h2>
                  <CompactRows
                    rows={familyRows}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                </section>
              )}

              {prefs.hasContent && (
                <section>
                  <h2
                    className={`${headingClass} mb-2 border-b-2 pb-1 font-bold uppercase tracking-[0.15em]`}
                    style={{
                      color: accent,
                      borderColor: gold,
                      fontSize: `${(13 * scale).toFixed(1)}px`,
                    }}
                  >
                    {labels.sections.preferences}
                  </h2>
                  {prefs.summary && (
                    <p
                      className="mb-2 leading-relaxed text-[#382F31]"
                      style={{ fontSize: `${(12.8 * scale).toFixed(1)}px` }}
                    >
                      {prefs.summary}
                    </p>
                  )}
                  {prefs.rows.length > 0 && (
                    <CompactRows
                      rows={prefs.rows}
                      rowGap={fit.effectiveRowGapPx}
                      scale={scale}
                    />
                  )}
                </section>
              )}

              {contactRows.length > 0 && (
                <section>
                  <h2
                    className={`${headingClass} mb-2 border-b-2 pb-1 font-bold uppercase tracking-[0.15em]`}
                    style={{
                      color: accent,
                      borderColor: gold,
                      fontSize: `${(13 * scale).toFixed(1)}px`,
                    }}
                  >
                    {labels.sections.contact}
                  </h2>
                  <CompactRows
                    rows={contactRows}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                </section>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-center pt-2 opacity-50">
          <span className="h-0.5 w-20" style={{ backgroundColor: gold }} />
        </div>
      </div>
    </div>
  );
}
