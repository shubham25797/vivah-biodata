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

function RoyalSectionHeading({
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
    <div
      className="mb-2.5 flex items-center justify-between border-b-2 pb-1"
      style={{ borderColor: `${gold}88` }}
    >
      <h3
        className={`${headingClass} font-bold uppercase tracking-[0.18em]`}
        style={{ color: accent, fontSize: `${(13.5 * scale).toFixed(1)}px` }}
      >
        {title}
      </h3>
      <span
        className="inline-block h-2 w-2 rotate-45"
        style={{ backgroundColor: gold }}
      />
    </div>
  );
}

function RoyalRows({
  rows,
  gold,
  rowGap,
  scale,
}: {
  rows: BiodataRow[];
  gold: string;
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
          <dt className="min-w-0 break-words font-medium text-[#4D5363]">{r.label}</dt>
          <span style={{ color: gold }}>:</span>
          <dd className="min-w-0 break-words font-semibold text-[#161B29]"><bdi>{r.value}</bdi></dd>
        </div>
      ))}
    </dl>
  );
}

export function MidnightMaharajaTemplate({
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
      className={`${bodyClass} relative flex h-full w-full flex-col overflow-hidden text-[#161B29]`}
      style={{ backgroundColor: style.paperColor }}
    >
      {/* Royal Colored Masthead Banner */}
      <header
        className="relative flex items-center justify-between gap-6 px-11 py-7 text-white"
        style={{
          backgroundColor: accent,
          borderBottom: `4px solid ${gold}`,
        }}
      >
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center gap-2">
            {data.header.symbol !== "none" && (
              <SacredSymbol
                symbol={data.header.symbol}
                color="#F5D58B"
                className="h-6 w-6"
              />
            )}
            {data.header.mantra.visible && data.header.mantra.value.trim() && (
              <span
                className="font-medium tracking-wide text-amber-200"
                style={{ fontSize: `${(12.5 * scale).toFixed(1)}px` }}
              >
                {data.header.mantra.value}
              </span>
            )}
          </div>

          {data.header.heading.visible && data.header.heading.value.trim() && (
            <p
              className="font-bold uppercase tracking-[0.26em] text-amber-300/90"
              style={{ fontSize: `${(11.5 * scale).toFixed(1)}px` }}
            >
              {data.header.heading.value}
            </p>
          )}

          <h1
            className={`${headingClass} pt-1 font-bold leading-tight text-white`}
            style={{ fontSize: `${(32 * scale).toFixed(1)}px` }}
          >
            {fullName || "Candidate Full Name"}
          </h1>

          {data.career.occupation.visible && data.career.occupation.value.trim() && (
            <p
              className="font-medium text-amber-100/90"
              style={{ fontSize: `${(14 * scale).toFixed(1)}px` }}
            >
              {data.career.occupation.value}
              {data.career.workLocation.visible &&
              data.career.workLocation.value.trim()
                ? ` • ${data.career.workLocation.value}`
                : ""}
            </p>
          )}
        </div>

        <TemplatePhotoBlock
          dataUrl={data.header.photo.dataUrl}
          visible={data.header.photo.visible}
          shape={data.header.photo.shape}
          borderColor="#F5D58B"
          accentColor={gold}
          widthPx={Math.round(132 * scale)}
        />
      </header>

      {/* Body Content */}
      <div
        className="flex flex-1 flex-col justify-between"
        style={{
          padding: `${Math.max(18, fit.effectivePaddingPx - 8)}px 40px`,
          border:
            style.borderStyle === "none"
              ? "none"
              : `1.5px solid ${gold}55`,
          margin: style.borderStyle === "none" ? "0" : "14px",
          borderRadius: "10px",
        }}
      >
        <div
          className="flex flex-col"
          style={{ rowGap: `${fit.effectiveSectionGapPx}px` }}
        >
          {personalRows.length > 0 && (
            <section>
              <RoyalSectionHeading
                title={labels.sections.personal}
                accent={accent}
                gold={gold}
                headingClass={headingClass}
                scale={scale}
              />
              <RoyalRows
                rows={personalRows}
                gold={gold}
                rowGap={fit.effectiveRowGapPx}
                scale={scale}
              />
            </section>
          )}

          {careerRows.length > 0 && (
            <section>
              <RoyalSectionHeading
                title={labels.sections.career}
                accent={accent}
                gold={gold}
                headingClass={headingClass}
                scale={scale}
              />
              <RoyalRows
                rows={careerRows}
                gold={gold}
                rowGap={fit.effectiveRowGapPx}
                scale={scale}
              />
            </section>
          )}

          {familyRows.length > 0 && (
            <section>
              <RoyalSectionHeading
                title={labels.sections.family}
                accent={accent}
                gold={gold}
                headingClass={headingClass}
                scale={scale}
              />
              <RoyalRows
                rows={familyRows}
                gold={gold}
                rowGap={fit.effectiveRowGapPx}
                scale={scale}
              />
            </section>
          )}

          {prefs.hasContent && (
            <section>
              <RoyalSectionHeading
                title={labels.sections.preferences}
                accent={accent}
                gold={gold}
                headingClass={headingClass}
                scale={scale}
              />
              {prefs.summary && (
                <p
                  className="mb-2 leading-relaxed text-[#252C3D]"
                  style={{ fontSize: `${(13.5 * scale).toFixed(1)}px` }}
                >
                  {prefs.summary}
                </p>
              )}
              {prefs.rows.length > 0 && (
                <RoyalRows
                  rows={prefs.rows}
                  gold={gold}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              )}
            </section>
          )}

          {contactRows.length > 0 && (
            <section>
              <RoyalSectionHeading
                title={labels.sections.contact}
                accent={accent}
                gold={gold}
                headingClass={headingClass}
                scale={scale}
              />
              <RoyalRows
                rows={contactRows}
                gold={gold}
                rowGap={fit.effectiveRowGapPx}
                scale={scale}
              />
            </section>
          )}
        </div>

        <div className="flex items-center justify-center pt-2">
          <div className="h-0.5 w-24 rounded-full" style={{ backgroundColor: gold }} />
        </div>
      </div>
    </div>
  );
}
