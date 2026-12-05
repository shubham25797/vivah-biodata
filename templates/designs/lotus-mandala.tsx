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

function LotusPillHeading({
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
      <span
        className={`${headingClass} inline-flex items-center gap-2 rounded-full border px-3.5 py-0.5 font-bold uppercase tracking-[0.14em]`}
        style={{
          borderColor: `${gold}88`,
          backgroundColor: `${accent}12`,
          color: accent,
          fontSize: `${(12.5 * scale).toFixed(1)}px`,
        }}
      >
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: accent }}
        />
        {title}
      </span>
      <div
        className="h-px flex-1"
        style={{ backgroundColor: `${gold}55` }}
      />
    </div>
  );
}

function LotusRows({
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
          className="grid grid-cols-[180px_14px_1fr] items-baseline leading-snug"
          style={{ fontSize: `${(13.8 * scale).toFixed(1)}px` }}
        >
          <dt className="min-w-0 break-words font-medium text-[#644B53]">{r.label}</dt>
          <span style={{ color: accent }}>:</span>
          <dd className="min-w-0 break-words font-semibold text-[#24161B]"><bdi>{r.value}</bdi></dd>
        </div>
      ))}
    </dl>
  );
}

export function LotusMandalaTemplate({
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
      className={`${bodyClass} relative h-full w-full overflow-hidden text-[#24161B]`}
      style={{ backgroundColor: style.paperColor }}
    >
      {/* Original Top & Bottom Half-Mandala Vector Watermarks */}
      <svg
        viewBox="0 0 794 1123"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {/* Top Mandala Crown */}
        <circle cx="397" cy="0" r="145" stroke={gold} strokeOpacity="0.2" strokeWidth="1.2" />
        <circle cx="397" cy="0" r="112" stroke={accent} strokeOpacity="0.16" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="397" cy="0" r="78" stroke={gold} strokeOpacity="0.25" strokeWidth="1" />
        {/* Bottom Corner Mandalas */}
        <circle cx="0" cy="1123" r="120" stroke={gold} strokeOpacity="0.22" strokeWidth="1.2" />
        <circle cx="794" cy="1123" r="120" stroke={gold} strokeOpacity="0.22" strokeWidth="1.2" />
        {style.borderStyle !== "none" && (
          <rect
            x="24"
            y="24"
            width="746"
            height="1075"
            rx="18"
            stroke={gold}
            strokeWidth="1.8"
            strokeOpacity="0.8"
          />
        )}
      </svg>

      <div
        className="relative flex h-full w-full flex-col justify-between"
        style={{ padding: `${Math.max(38, fit.effectivePaddingPx + 8)}px` }}
      >
        <div>
          <header className="flex flex-col items-center text-center">
            {data.header.symbol !== "none" && (
              <SacredSymbol symbol={data.header.symbol} color={accent} className="h-9 w-9" />
            )}
            {data.header.mantra.visible && data.header.mantra.value.trim() && (
              <p
                className="mt-1 font-semibold"
                style={{ color: accent, fontSize: `${(13 * scale).toFixed(1)}px` }}
              >
                {data.header.mantra.value}
              </p>
            )}
            {data.header.heading.visible && data.header.heading.value.trim() && (
              <h1
                className={`${headingClass} mt-0.5 font-bold uppercase tracking-[0.24em]`}
                style={{ color: gold, fontSize: `${(20 * scale).toFixed(1)}px` }}
              >
                {data.header.heading.value}
              </h1>
            )}
          </header>

          <div
            className="mt-5 flex flex-col"
            style={{ rowGap: `${fit.effectiveSectionGapPx}px` }}
          >
            <div className="flex items-start justify-between gap-6">
              <div className="min-w-0 flex-1">
                {fullName && (
                  <h2
                    className={`${headingClass} mb-3 font-bold leading-tight`}
                    style={{ color: accent, fontSize: `${(29 * scale).toFixed(1)}px` }}
                  >
                    {fullName}
                  </h2>
                )}
                {personalRows.length > 0 && (
                  <section>
                    <LotusPillHeading
                      title={labels.sections.personal}
                      accent={accent}
                      gold={gold}
                      headingClass={headingClass}
                      scale={scale}
                    />
                    <LotusRows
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
                <LotusPillHeading
                  title={labels.sections.career}
                  accent={accent}
                  gold={gold}
                  headingClass={headingClass}
                  scale={scale}
                />
                <LotusRows
                  rows={careerRows}
                  accent={accent}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </section>
            )}

            {familyRows.length > 0 && (
              <section>
                <LotusPillHeading
                  title={labels.sections.family}
                  accent={accent}
                  gold={gold}
                  headingClass={headingClass}
                  scale={scale}
                />
                <LotusRows
                  rows={familyRows}
                  accent={accent}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </section>
            )}

            {prefs.hasContent && (
              <section>
                <LotusPillHeading
                  title={labels.sections.preferences}
                  accent={accent}
                  gold={gold}
                  headingClass={headingClass}
                  scale={scale}
                />
                {prefs.summary && (
                  <p
                    className="mb-2 leading-relaxed text-[#332027]"
                    style={{ fontSize: `${(13.6 * scale).toFixed(1)}px` }}
                  >
                    {prefs.summary}
                  </p>
                )}
                {prefs.rows.length > 0 && (
                  <LotusRows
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
                <LotusPillHeading
                  title={labels.sections.contact}
                  accent={accent}
                  gold={gold}
                  headingClass={headingClass}
                  scale={scale}
                />
                <LotusRows
                  rows={contactRows}
                  accent={accent}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </section>
            )}
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 pt-2 opacity-60">
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: gold }} />
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: gold }} />
        </div>
      </div>
    </div>
  );
}
