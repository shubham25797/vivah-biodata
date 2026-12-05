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

function SaffronRows({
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
          <dt className="min-w-0 break-words font-medium text-[#5E4A3E]">{r.label}</dt>
          <span style={{ color: accent }}>:</span>
          <dd className="min-w-0 break-words font-semibold text-[#241811]"><bdi>{r.value}</bdi></dd>
        </div>
      ))}
    </dl>
  );
}

export function AnandSaffronTemplate({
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
      className={`${bodyClass} relative h-full w-full overflow-hidden text-[#241811]`}
      style={{ backgroundColor: style.paperColor }}
    >
      {/* Cusped Heritage Arch SVG Frame */}
      {style.borderStyle !== "none" && (
        <svg
          viewBox="0 0 794 1123"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="18"
            y="18"
            width="758"
            height="1087"
            rx="10"
            stroke={accent}
            strokeWidth="2.4"
          />
          <rect
            x="26"
            y="26"
            width="742"
            height="1071"
            rx="6"
            stroke={gold}
            strokeWidth="1.2"
          />
          {/* Top festive toran scallop */}
          <path
            d="M26 52Q66 72 106 52Q146 72 186 52Q226 72 266 52Q306 72 346 52Q397 78 448 52Q488 72 528 52Q568 72 608 52Q648 72 688 52Q728 72 768 52"
            stroke={gold}
            strokeWidth="1.4"
            strokeOpacity="0.65"
          />
        </svg>
      )}

      <div
        className="relative flex h-full w-full flex-col justify-between"
        style={{ padding: `${Math.max(32, fit.effectivePaddingPx + 8)}px` }}
      >
        <div>
          <header className="flex flex-col items-center text-center pt-2">
            {data.header.symbol !== "none" && (
              <SacredSymbol symbol={data.header.symbol} color={accent} className="h-10 w-10" />
            )}
            {data.header.mantra.visible && data.header.mantra.value.trim() && (
              <p
                className="mt-1 font-semibold"
                style={{ color: accent, fontSize: `${(13.5 * scale).toFixed(1)}px` }}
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
            className="mt-5 flex flex-col"
            style={{ rowGap: `${fit.effectiveSectionGapPx}px` }}
          >
            <div className="flex items-start justify-between gap-6">
              <div className="min-w-0 flex-1">
                {fullName && (
                  <h2
                    className={`${headingClass} mb-3 font-bold leading-tight`}
                    style={{ color: accent, fontSize: `${(30 * scale).toFixed(1)}px` }}
                  >
                    {fullName}
                  </h2>
                )}
                {personalRows.length > 0 && (
                  <section>
                    <div
                      className="mb-2.5 border-l-4 pl-3 py-0.5"
                      style={{
                        borderColor: accent,
                        backgroundColor: `${gold}18`,
                      }}
                    >
                      <h3
                        className={`${headingClass} font-bold uppercase tracking-[0.15em]`}
                        style={{ color: accent, fontSize: `${(13.5 * scale).toFixed(1)}px` }}
                      >
                        {labels.sections.personal}
                      </h3>
                    </div>
                    <SaffronRows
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
                borderColor={accent}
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
                      className="mb-2.5 border-s-4 ps-3 py-0.5"
                      style={{
                        borderColor: accent,
                        backgroundColor: `${gold}18`,
                      }}
                    >
                      <h3
                        className={`${headingClass} font-bold uppercase tracking-[0.15em]`}
                        style={{
                          color: accent,
                          fontSize: `${(13.5 * scale).toFixed(1)}px`,
                        }}
                      >
                        {sec.title}
                      </h3>
                    </div>
                    <SaffronRows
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
                  className="mb-2.5 border-s-4 ps-3 py-0.5"
                  style={{
                    borderColor: accent,
                    backgroundColor: `${gold}18`,
                  }}
                >
                  <h3
                    className={`${headingClass} font-bold uppercase tracking-[0.15em]`}
                    style={{ color: accent, fontSize: `${(13.5 * scale).toFixed(1)}px` }}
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
                  <SaffronRows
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
                  className="mb-2.5 border-s-4 ps-3 py-0.5"
                  style={{
                    borderColor: accent,
                    backgroundColor: `${gold}18`,
                  }}
                >
                  <h3
                    className={`${headingClass} font-bold uppercase tracking-[0.15em]`}
                    style={{ color: accent, fontSize: `${(13.5 * scale).toFixed(1)}px` }}
                  >
                    {labels.sections.contact}
                  </h3>
                </div>
                <SaffronRows
                  rows={contactRows}
                  accent={accent}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </section>
            )}
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 opacity-60">
          <span className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: accent }} />
          <span className="h-px w-20" style={{ backgroundColor: gold }} />
          <span className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: accent }} />
        </div>
      </div>
    </div>
  );
}
