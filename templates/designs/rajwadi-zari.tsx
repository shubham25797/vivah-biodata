import * as React from "react";
import { CornerFiligree, SacredSymbol } from "@/templates/motifs/symbols";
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

function SectionRibbon({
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
        className={`${headingClass} inline-flex items-center gap-2 rounded-md px-3 py-1 font-bold uppercase tracking-[0.14em] text-white`}
        style={{
          backgroundColor: accent,
          fontSize: `${Math.round(12.5 * scale)}px`,
        }}
      >
        <span
          className="inline-block h-1.5 w-1.5 rotate-45"
          style={{ backgroundColor: "#F6D992" }}
        />
        {title}
      </span>
      <div
        className="h-[1.5px] flex-1 opacity-45"
        style={{
          backgroundImage: `linear-gradient(to right, ${gold}, transparent)`,
        }}
      />
    </div>
  );
}

function KeyValueList({
  rows,
  rowGap,
  scale,
}: {
  rows: BiodataRow[];
  rowGap: number;
  scale: number;
}) {
  const fontSize = `${(14 * scale).toFixed(1)}px`;
  return (
    <dl
      className="grid grid-cols-1"
      style={{ rowGap: `${rowGap}px` }}
    >
      {rows.map((row) => (
        <div
          key={row.id}
          className="grid grid-cols-[185px_14px_1fr] items-baseline leading-snug"
          style={{ fontSize }}
        >
          <dt className="min-w-0 break-words font-medium text-[#5A4649]">{row.label}</dt>
          <span className="text-[#8A7275]">:</span>
          <dd className="min-w-0 break-words font-semibold text-[#1E1416]"><bdi>{row.value}</bdi></dd>
        </div>
      ))}
    </dl>
  );
}

export function RajwadiZariTemplate({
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

  const isCompletelyEmpty =
    !fullName &&
    personalRows.length === 0 &&
    careerRows.length === 0 &&
    familyRows.length === 0 &&
    !prefs.hasContent &&
    contactRows.length === 0;

  return (
    <div
      dir={dir}
      className={`${bodyClass} relative h-full w-full overflow-hidden text-[#1E1416]`}
      style={{
        backgroundColor: style.paperColor,
        padding: `${Math.max(14, Math.round(fit.effectivePaddingPx * 0.52))}px`,
      }}
    >
      {/* Outer & Inner Zari Frame */}
      <div
        className="relative flex h-full w-full flex-col justify-between"
        style={{
          border:
            style.borderStyle === "none"
              ? "none"
              : `2.5px solid ${gold}`,
          borderRadius: "12px",
          padding: `${Math.max(18, Math.round(fit.effectivePaddingPx * 0.72))}px`,
          boxShadow:
            style.borderStyle === "ornate" || style.borderStyle === "double"
              ? `inset 0 0 0 6px ${style.paperColor}, inset 0 0 0 7.2px ${accent}55`
              : undefined,
        }}
      >
        {style.borderStyle !== "none" && style.borderStyle !== "minimal" && (
          <>
            <CornerFiligree
              color={accent}
              className="pointer-events-none absolute left-2.5 top-2.5 h-10 w-10"
            />
            <CornerFiligree
              color={accent}
              className="pointer-events-none absolute right-2.5 top-2.5 h-10 w-10 rotate-90"
            />
            <CornerFiligree
              color={accent}
              className="pointer-events-none absolute bottom-2.5 left-2.5 h-10 w-10 -rotate-90"
            />
            <CornerFiligree
              color={accent}
              className="pointer-events-none absolute bottom-2.5 right-2.5 h-10 w-10 rotate-180"
            />
          </>
        )}

        <div>
          {/* Ceremonial Centered Header */}
          <header className="flex flex-col items-center text-center">
            {data.header.symbol !== "none" && (
              <SacredSymbol
                symbol={data.header.symbol}
                color={accent}
                className="h-10 w-10"
              />
            )}
            {data.header.mantra.visible && data.header.mantra.value.trim() && (
              <p
                className="mt-1 font-semibold tracking-wide"
                style={{
                  color: accent,
                  fontSize: `${(13 * scale).toFixed(1)}px`,
                }}
              >
                {data.header.mantra.value}
              </p>
            )}
            {data.header.heading.visible && data.header.heading.value.trim() && (
              <h1
                className={`${headingClass} mt-1 font-bold uppercase tracking-[0.26em]`}
                style={{
                  color: gold,
                  fontSize: `${(21 * scale).toFixed(1)}px`,
                }}
              >
                {data.header.heading.value}
              </h1>
            )}

            {/* Subtle Lotus Ornamental Rule */}
            <svg
              viewBox="0 0 320 14"
              className="mt-2 h-3.5 w-64"
              fill="none"
              aria-hidden="true"
            >
              <line x1="10" y1="7" x2="142" y2="7" stroke={gold} strokeWidth="1" strokeOpacity="0.6" />
              <path d="M160 2L166 7L160 12L154 7L160 2Z" fill={accent} />
              <line x1="178" y1="7" x2="310" y2="7" stroke={gold} strokeWidth="1" strokeOpacity="0.6" />
            </svg>
          </header>

          {/* Empty State Helper inside Preview */}
          {isCompletelyEmpty ? (
            <div className="my-20 rounded-xl border border-dashed border-[#C7B299] bg-white/50 p-10 text-center">
              <p
                className={`${headingClass} text-2xl font-bold`}
                style={{ color: accent }}
              >
                Start Typing Your Details on the Left
              </p>
              <p className="mt-2 text-sm text-[#665356]">
                Every field you enter will appear here live on your A4 sheet — or
                click &ldquo;Fill Sample Data&rdquo; above to preview a complete biodata.
              </p>
            </div>
          ) : (
            <div
              className="mt-5 flex flex-col"
              style={{ rowGap: `${fit.effectiveSectionGapPx}px` }}
            >
              {/* Top Row: Candidate Name + Personal Details + Portrait Photo */}
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0 flex-1">
                  {fullName && (
                    <div className="mb-3">
                      <h2
                        className={`${headingClass} font-bold leading-tight`}
                        style={{
                          color: accent,
                          fontSize: `${(30 * scale).toFixed(1)}px`,
                        }}
                      >
                        {fullName}
                      </h2>
                    </div>
                  )}

                  {personalRows.length > 0 && (
                    <section>
                      <SectionRibbon
                        title={labels.sections.personal}
                        accent={accent}
                        gold={gold}
                        headingClass={headingClass}
                        scale={scale}
                      />
                      <KeyValueList
                        rows={personalRows}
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
                  widthPx={Math.round(154 * scale)}
                />
              </div>

              {/* Education & Career */}
              {careerRows.length > 0 && (
                <section>
                  <SectionRibbon
                    title={labels.sections.career}
                    accent={accent}
                    gold={gold}
                    headingClass={headingClass}
                    scale={scale}
                  />
                  <KeyValueList
                    rows={careerRows}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                </section>
              )}

              {/* Family Background */}
              {familyRows.length > 0 && (
                <section>
                  <SectionRibbon
                    title={labels.sections.family}
                    accent={accent}
                    gold={gold}
                    headingClass={headingClass}
                    scale={scale}
                  />
                  <KeyValueList
                    rows={familyRows}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                </section>
              )}

              {/* Partner Preferences */}
              {prefs.hasContent && (
                <section>
                  <SectionRibbon
                    title={labels.sections.preferences}
                    accent={accent}
                    gold={gold}
                    headingClass={headingClass}
                    scale={scale}
                  />
                  {prefs.summary && (
                    <p
                      className="mb-2 leading-relaxed text-[#2C1F21]"
                      style={{ fontSize: `${(13.8 * scale).toFixed(1)}px` }}
                    >
                      {prefs.summary}
                    </p>
                  )}
                  {prefs.rows.length > 0 && (
                    <KeyValueList
                      rows={prefs.rows}
                      rowGap={fit.effectiveRowGapPx}
                      scale={scale}
                    />
                  )}
                </section>
              )}

              {/* Contact Details */}
              {contactRows.length > 0 && (
                <section>
                  <SectionRibbon
                    title={labels.sections.contact}
                    accent={accent}
                    gold={gold}
                    headingClass={headingClass}
                    scale={scale}
                  />
                  <KeyValueList
                    rows={contactRows}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                </section>
              )}
            </div>
          )}
        </div>

        {/* Subtle Bottom Ornamental Flourish (No Watermark!) */}
        <div className="mt-4 flex items-center justify-center pt-2 opacity-65">
          <svg viewBox="0 0 200 10" className="h-2.5 w-40" fill="none" aria-hidden="true">
            <line x1="0" y1="5" x2="88" y2="5" stroke={gold} strokeWidth="1" />
            <circle cx="100" cy="5" r="3" fill={accent} />
            <line x1="112" y1="5" x2="200" y2="5" stroke={gold} strokeWidth="1" />
          </svg>
        </div>
      </div>
    </div>
  );
}
