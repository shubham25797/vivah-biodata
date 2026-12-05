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

function MainRows({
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
          className="grid grid-cols-[155px_12px_1fr] items-baseline leading-snug"
          style={{ fontSize: `${(13.5 * scale).toFixed(1)}px` }}
        >
          <dt className="min-w-0 break-words font-medium text-[#5A6568]">{r.label}</dt>
          <span style={{ color: accent }}>:</span>
          <dd className="min-w-0 break-words font-semibold text-[#172124]"><bdi>{r.value}</bdi></dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Metro Split Accent: Contemporary sidebar layout — left 34% column holds photo,
 * candidate identity, and contact block; right 66% holds structured sections.
 */
export function ModernSidebarTemplate({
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
      className={`${bodyClass} grid h-full w-full grid-cols-[265px_1fr] overflow-hidden`}
      style={{ backgroundColor: style.paperColor }}
    >
      {/* Left Accent Column */}
      <aside
        className="flex h-full flex-col justify-between p-8 text-white"
        style={{ backgroundColor: accent }}
      >
        <div className="flex flex-col items-center text-center">
          {data.header.symbol !== "none" && (
            <SacredSymbol
              symbol={data.header.symbol}
              color="#F5D58B"
              className="h-8 w-8"
            />
          )}
          {data.header.mantra.visible && data.header.mantra.value.trim() && (
            <p
              className="mt-1.5 font-medium text-white/85"
              style={{ fontSize: `${(11.5 * scale).toFixed(1)}px` }}
            >
              {data.header.mantra.value}
            </p>
          )}

          <div className="mt-5">
            <TemplatePhotoBlock
              dataUrl={data.header.photo.dataUrl}
              visible={data.header.photo.visible}
              shape={data.header.photo.shape}
              borderColor="#F5D58B"
              accentColor="#F5D58B"
              widthPx={Math.round(156 * scale)}
            />
          </div>

          <h1
            className={`${headingClass} mt-5 font-bold leading-tight text-white`}
            style={{ fontSize: `${(25 * scale).toFixed(1)}px` }}
          >
            {fullName || "Candidate Name"}
          </h1>

          {data.career.occupation.visible &&
            data.career.occupation.value.trim() && (
              <p
                className="mt-1.5 font-medium text-amber-200"
                style={{ fontSize: `${(13 * scale).toFixed(1)}px` }}
              >
                {data.career.occupation.value}
              </p>
            )}
        </div>

        {/* Contact Details anchored neatly in sidebar */}
        {contactRows.length > 0 && (
          <div className="mt-6 border-t border-white/20 pt-5 text-left">
            <h3
              className={`${headingClass} mb-3 font-bold uppercase tracking-[0.16em] text-amber-200`}
              style={{ fontSize: `${(12 * scale).toFixed(1)}px` }}
            >
              {labels.sections.contact}
            </h3>
            <dl className="space-y-2.5">
              {contactRows.map((r) => (
                <div
                  key={r.id}
                  style={{ fontSize: `${(12.2 * scale).toFixed(1)}px` }}
                >
                  <dt className="text-[11px] uppercase tracking-wider text-white/65">
                    {r.label}
                  </dt>
                  <dd className="mt-0.5 font-medium leading-snug text-white">
                    <bdi>{r.value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </aside>

      {/* Right Main Column */}
      <div
        className="flex h-full flex-col justify-between text-[#172124]"
        style={{ padding: `${Math.max(22, fit.effectivePaddingPx)}px 34px` }}
      >
        <div>
          {data.header.heading.visible && data.header.heading.value.trim() && (
            <div
              className="mb-5 flex items-center justify-between border-b pb-2.5"
              style={{ borderColor: `${gold}66` }}
            >
              <span
                className={`${headingClass} font-bold uppercase tracking-[0.26em]`}
                style={{ color: gold, fontSize: `${(14 * scale).toFixed(1)}px` }}
              >
                {data.header.heading.value}
              </span>
              <span
                className="h-2 w-8 rounded-full"
                style={{ backgroundColor: accent }}
              />
            </div>
          )}

          <div
            className="flex flex-col"
            style={{ rowGap: `${fit.effectiveSectionGapPx + 2}px` }}
          >
            {personalRows.length > 0 && (
              <section>
                <h2
                  className={`${headingClass} mb-2.5 font-bold uppercase tracking-[0.15em]`}
                  style={{ color: accent, fontSize: `${(13.5 * scale).toFixed(1)}px` }}
                >
                  {labels.sections.personal}
                </h2>
                <MainRows
                  rows={personalRows}
                  accent={gold}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </section>
            )}

            {careerRows.length > 0 && (
              <section>
                <h2
                  className={`${headingClass} mb-2.5 font-bold uppercase tracking-[0.15em]`}
                  style={{ color: accent, fontSize: `${(13.5 * scale).toFixed(1)}px` }}
                >
                  {labels.sections.career}
                </h2>
                <MainRows
                  rows={careerRows}
                  accent={gold}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </section>
            )}

            {familyRows.length > 0 && (
              <section>
                <h2
                  className={`${headingClass} mb-2.5 font-bold uppercase tracking-[0.15em]`}
                  style={{ color: accent, fontSize: `${(13.5 * scale).toFixed(1)}px` }}
                >
                  {labels.sections.family}
                </h2>
                <MainRows
                  rows={familyRows}
                  accent={gold}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </section>
            )}

            {prefs.hasContent && (
              <section>
                <h2
                  className={`${headingClass} mb-2.5 font-bold uppercase tracking-[0.15em]`}
                  style={{ color: accent, fontSize: `${(13.5 * scale).toFixed(1)}px` }}
                >
                  {labels.sections.preferences}
                </h2>
                {prefs.summary && (
                  <p
                    className="mb-2 leading-relaxed text-[#2A373B]"
                    style={{ fontSize: `${(13.4 * scale).toFixed(1)}px` }}
                  >
                    {prefs.summary}
                  </p>
                )}
                {prefs.rows.length > 0 && (
                  <MainRows
                    rows={prefs.rows}
                    accent={gold}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                )}
              </section>
            )}
          </div>
        </div>

        <div className="h-0.5 w-16 rounded-full" style={{ backgroundColor: gold }} />
      </div>
    </div>
  );
}
