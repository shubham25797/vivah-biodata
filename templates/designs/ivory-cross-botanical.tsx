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

function BotanicalCorner({
  color,
  className,
}: {
  color: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 58C8 34 22 14 56 8"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M16 38C12 31 15 24 22 24C22 31 19 36 16 38Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1.2"
      />
      <path
        d="M30 22C28 15 33 10 40 12C38 18 34 21 30 22Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1.2"
      />
      <path
        d="M25 32C32 30 37 34 36 40C30 40 26 36 25 32Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="1.2"
      />
    </svg>
  );
}

function BotanicalRows({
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
          <dt className="min-w-0 break-words font-medium text-[#536270]">{r.label}</dt>
          <span style={{ color: accent }}>•</span>
          <dd className="min-w-0 break-words font-semibold text-[#1B2834]"><bdi>{r.value}</bdi></dd>
        </div>
      ))}
    </dl>
  );
}

export function IvoryCrossBotanicalTemplate({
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
      className={`${bodyClass} relative h-full w-full overflow-hidden text-[#1B2834]`}
      style={{
        backgroundColor: style.paperColor,
        padding: `${Math.max(14, Math.round(fit.effectivePaddingPx * 0.55))}px`,
      }}
    >
      <div
        className="relative flex h-full w-full flex-col justify-between rounded-2xl"
        style={{
          border:
            style.borderStyle === "none" ? "none" : `1.5px solid ${gold}77`,
          padding: `${Math.max(20, Math.round(fit.effectivePaddingPx * 0.85))}px`,
        }}
      >
        {style.borderStyle !== "none" && (
          <>
            <BotanicalCorner
              color={gold}
              className="pointer-events-none absolute left-2 top-2 h-14 w-14"
            />
            <BotanicalCorner
              color={gold}
              className="pointer-events-none absolute right-2 top-2 h-14 w-14 scale-x-[-1]"
            />
            <BotanicalCorner
              color={gold}
              className="pointer-events-none absolute bottom-2 left-2 h-14 w-14 scale-y-[-1]"
            />
            <BotanicalCorner
              color={gold}
              className="pointer-events-none absolute bottom-2 right-2 h-14 w-14 scale-[-1]"
            />
          </>
        )}

        <div>
          <header className="flex flex-col items-center text-center">
            {data.header.symbol !== "none" && (
              <SacredSymbol symbol={data.header.symbol} color={accent} className="h-8 w-8" />
            )}
            {data.header.mantra.visible && data.header.mantra.value.trim() && (
              <p
                className="mt-1 italic font-medium"
                style={{ color: accent, fontSize: `${(13 * scale).toFixed(1)}px` }}
              >
                {data.header.mantra.value}
              </p>
            )}
            {data.header.heading.visible && data.header.heading.value.trim() && (
              <h1
                className={`${headingClass} mt-1 font-bold uppercase tracking-[0.26em]`}
                style={{ color: gold, fontSize: `${(19 * scale).toFixed(1)}px` }}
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
                    <h3
                      className={`${headingClass} mb-2 border-b pb-1 font-bold uppercase tracking-[0.16em]`}
                      style={{
                        color: accent,
                        borderColor: `${gold}55`,
                        fontSize: `${(13.5 * scale).toFixed(1)}px`,
                      }}
                    >
                      {labels.sections.personal}
                    </h3>
                    <BotanicalRows
                      rows={personalRows}
                      accent={gold}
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
                widthPx={Math.round(146 * scale)}
              />
            </div>

            {[
              { title: labels.sections.career, rows: careerRows },
              { title: labels.sections.family, rows: familyRows },
            ].map(
              (sec) =>
                sec.rows.length > 0 && (
                  <section key={sec.title}>
                    <h3
                      className={`${headingClass} mb-2 border-b pb-1 font-bold uppercase tracking-[0.16em]`}
                      style={{
                        color: accent,
                        borderColor: `${gold}55`,
                        fontSize: `${(13.5 * scale).toFixed(1)}px`,
                      }}
                    >
                      {sec.title}
                    </h3>
                    <BotanicalRows
                      rows={sec.rows}
                      accent={gold}
                      rowGap={fit.effectiveRowGapPx}
                      scale={scale}
                    />
                  </section>
                )
            )}

            {prefs.hasContent && (
              <section>
                <h3
                  className={`${headingClass} mb-2 border-b pb-1 font-bold uppercase tracking-[0.16em]`}
                  style={{
                    color: accent,
                    borderColor: `${gold}55`,
                    fontSize: `${(13.5 * scale).toFixed(1)}px`,
                  }}
                >
                  {labels.sections.preferences}
                </h3>
                {prefs.summary && (
                  <p
                    className="mb-2 leading-relaxed text-[#293845]"
                    style={{ fontSize: `${(13.6 * scale).toFixed(1)}px` }}
                  >
                    {prefs.summary}
                  </p>
                )}
                {prefs.rows.length > 0 && (
                  <BotanicalRows
                    rows={prefs.rows}
                    accent={gold}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                )}
              </section>
            )}

            {contactRows.length > 0 && (
              <section>
                <h3
                  className={`${headingClass} mb-2 border-b pb-1 font-bold uppercase tracking-[0.16em]`}
                  style={{
                    color: accent,
                    borderColor: `${gold}55`,
                    fontSize: `${(13.5 * scale).toFixed(1)}px`,
                  }}
                >
                  {labels.sections.contact}
                </h3>
                <BotanicalRows
                  rows={contactRows}
                  accent={gold}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </section>
            )}
          </div>
        </div>

        <div className="text-center opacity-50">
          <span className="inline-block h-px w-24" style={{ backgroundColor: gold }} />
        </div>
      </div>
    </div>
  );
}
