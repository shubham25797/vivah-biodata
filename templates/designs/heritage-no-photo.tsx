import * as React from "react";
import { CornerFiligree, SacredSymbol } from "@/templates/motifs/symbols";
import {
  extractCareerRows,
  extractContactRows,
  extractFamilyRows,
  extractPersonalRows,
  extractPreferencesData,
  getFontClasses,
  type BiodataRow,
} from "@/templates/helpers";
import type { TemplateRenderProps } from "@/templates/types";

function CenteredSectionDivider({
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
    <div className="mb-3 flex items-center justify-center gap-3">
      <span className="h-px flex-1" style={{ backgroundColor: `${gold}66` }} />
      <h3
        className={`${headingClass} font-bold uppercase tracking-[0.2em]`}
        style={{ color: accent, fontSize: `${(13.5 * scale).toFixed(1)}px` }}
      >
        {title}
      </h3>
      <span className="h-px flex-1" style={{ backgroundColor: `${gold}66` }} />
    </div>
  );
}

function NoPhotoRows({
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
    <dl
      className="mx-auto grid max-w-[580px] grid-cols-1"
      style={{ rowGap: `${rowGap}px` }}
    >
      {rows.map((r) => (
        <div
          key={r.id}
          className="grid grid-cols-[210px_20px_1fr] items-baseline leading-snug"
          style={{ fontSize: `${(14 * scale).toFixed(1)}px` }}
        >
          <dt className="min-w-0 break-words font-medium text-[#5F4B42]">{r.label}</dt>
          <span className="text-center" style={{ color: gold }}>
            :
          </span>
          <dd className="min-w-0 break-words font-semibold text-[#211612]"><bdi>{r.value}</bdi></dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Shubhlekha Classic (No-Photo Edition): Purpose-built symmetrical typography
 * layout for families who prefer a formal text-only marriage biodata.
 */
export function HeritageNoPhotoTemplate({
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
      className={`${bodyClass} h-full w-full overflow-hidden text-[#211612]`}
      style={{
        backgroundColor: style.paperColor,
        padding: `${Math.max(14, Math.round(fit.effectivePaddingPx * 0.55))}px`,
      }}
    >
      <div
        className="relative flex h-full w-full flex-col justify-between rounded-lg"
        style={{
          border:
            style.borderStyle === "none" ? "none" : `2px solid ${gold}`,
          padding: `${Math.max(22, Math.round(fit.effectivePaddingPx * 0.9))}px`,
          boxShadow:
            style.borderStyle === "none"
              ? undefined
              : `inset 0 0 0 5px ${style.paperColor}, inset 0 0 0 6px ${accent}55`,
        }}
      >
        {style.borderStyle !== "none" && (
          <>
            <CornerFiligree
              color={accent}
              className="pointer-events-none absolute left-2.5 top-2.5 h-9 w-9"
            />
            <CornerFiligree
              color={accent}
              className="pointer-events-none absolute right-2.5 top-2.5 h-9 w-9 rotate-90"
            />
            <CornerFiligree
              color={accent}
              className="pointer-events-none absolute bottom-2.5 left-2.5 h-9 w-9 -rotate-90"
            />
            <CornerFiligree
              color={accent}
              className="pointer-events-none absolute bottom-2.5 right-2.5 h-9 w-9 rotate-180"
            />
          </>
        )}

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
              <p
                className="mt-0.5 font-bold uppercase tracking-[0.28em]"
                style={{ color: gold, fontSize: `${(13 * scale).toFixed(1)}px` }}
              >
                {data.header.heading.value}
              </p>
            )}
            {fullName && (
              <h1
                className={`${headingClass} mt-2 font-bold`}
                style={{ color: accent, fontSize: `${(32 * scale).toFixed(1)}px` }}
              >
                {fullName}
              </h1>
            )}
          </header>

          <div
            className="mt-6 flex flex-col"
            style={{ rowGap: `${fit.effectiveSectionGapPx}px` }}
          >
            {personalRows.length > 0 && (
              <section>
                <CenteredSectionDivider
                  title={labels.sections.personal}
                  accent={accent}
                  gold={gold}
                  headingClass={headingClass}
                  scale={scale}
                />
                <NoPhotoRows
                  rows={personalRows}
                  gold={gold}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </section>
            )}

            {careerRows.length > 0 && (
              <section>
                <CenteredSectionDivider
                  title={labels.sections.career}
                  accent={accent}
                  gold={gold}
                  headingClass={headingClass}
                  scale={scale}
                />
                <NoPhotoRows
                  rows={careerRows}
                  gold={gold}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </section>
            )}

            {familyRows.length > 0 && (
              <section>
                <CenteredSectionDivider
                  title={labels.sections.family}
                  accent={accent}
                  gold={gold}
                  headingClass={headingClass}
                  scale={scale}
                />
                <NoPhotoRows
                  rows={familyRows}
                  gold={gold}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </section>
            )}

            {prefs.hasContent && (
              <section>
                <CenteredSectionDivider
                  title={labels.sections.preferences}
                  accent={accent}
                  gold={gold}
                  headingClass={headingClass}
                  scale={scale}
                />
                {prefs.summary && (
                  <p
                    className="mx-auto mb-2 max-w-[580px] text-center leading-relaxed text-[#33241E]"
                    style={{ fontSize: `${(13.8 * scale).toFixed(1)}px` }}
                  >
                    {prefs.summary}
                  </p>
                )}
                {prefs.rows.length > 0 && (
                  <NoPhotoRows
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
                <CenteredSectionDivider
                  title={labels.sections.contact}
                  accent={accent}
                  gold={gold}
                  headingClass={headingClass}
                  scale={scale}
                />
                <NoPhotoRows
                  rows={contactRows}
                  gold={gold}
                  rowGap={fit.effectiveRowGapPx}
                  scale={scale}
                />
              </section>
            )}
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 opacity-60">
          <span className="h-px w-16" style={{ backgroundColor: gold }} />
          <span className="h-2 w-2 rotate-45" style={{ backgroundColor: accent }} />
          <span className="h-px w-16" style={{ backgroundColor: gold }} />
        </div>
      </div>
    </div>
  );
}
