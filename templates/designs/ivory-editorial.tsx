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

function EditorialSectionHeader({
  index,
  title,
  accent,
  headingClass,
  scale,
}: {
  index: string;
  title: string;
  accent: string;
  headingClass: string;
  scale: number;
}) {
  return (
    <div className="mb-3 flex items-center gap-2.5 border-b border-stone-300/80 pb-1.5">
      <span
        className="font-mono text-xs font-bold"
        style={{ color: accent, fontSize: `${(11.5 * scale).toFixed(1)}px` }}
      >
        {index}
      </span>
      <h3
        className={`${headingClass} font-bold uppercase tracking-[0.16em] text-[#1A211D]`}
        style={{ fontSize: `${(13 * scale).toFixed(1)}px` }}
      >
        {title}
      </h3>
    </div>
  );
}

function EditorialGridList({
  rows,
  twoCol = false,
  rowGap,
  scale,
}: {
  rows: BiodataRow[];
  twoCol?: boolean;
  rowGap: number;
  scale: number;
}) {
  return (
    <dl
      className={twoCol ? "grid grid-cols-2 gap-x-8" : "grid grid-cols-1"}
      style={{ rowGap: `${rowGap + 2}px` }}
    >
      {rows.map((r) => (
        <div
          key={r.id}
          className="grid grid-cols-[135px_1fr] items-baseline gap-2 leading-snug"
          style={{ fontSize: `${(13.5 * scale).toFixed(1)}px` }}
        >
          <dt className="min-w-0 break-words text-[#667069]">{r.label}</dt>
          <dd className="min-w-0 break-words font-semibold text-[#1B211E]"><bdi>{r.value}</bdi></dd>
        </div>
      ))}
    </dl>
  );
}

export function IvoryEditorialTemplate({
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

  const quickHighlights = [
    data.personal.dob.visible ? data.personal.dob.value.trim() : "",
    data.personal.height.visible ? data.personal.height.value.trim() : "",
    data.career.workLocation.visible ? data.career.workLocation.value.trim() : "",
  ].filter(Boolean);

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

  let sectionNum = 0;
  const nextIndex = () => {
    sectionNum += 1;
    return String(sectionNum).padStart(2, "0");
  };

  return (
    <div
      dir={dir}
      className={`${bodyClass} h-full w-full overflow-hidden text-[#1B211E]`}
      style={{
        backgroundColor: style.paperColor,
        padding: `${Math.max(18, Math.round(fit.effectivePaddingPx * 0.65))}px`,
      }}
    >
      <div
        className="flex h-full w-full flex-col justify-between"
        style={{
          border:
            style.borderStyle === "none" ? "none" : `1px solid ${gold}66`,
          padding:
            style.borderStyle === "none"
              ? "0px"
              : `${Math.max(16, Math.round(fit.effectivePaddingPx * 0.65))}px`,
        }}
      >
        <div>
          {/* Editorial Top Masthead */}
          <header
            className="flex items-start justify-between gap-6 border-b-2 pb-5"
            style={{ borderColor: accent }}
          >
            <div className="min-w-0 flex-1 space-y-1.5">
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
                    className="text-xs font-semibold uppercase tracking-[0.18em]"
                    style={{ color: accent }}
                  >
                    {data.header.mantra.value}
                  </span>
                )}
              </div>

              {data.header.heading.visible && data.header.heading.value.trim() && (
                <p
                  className="text-xs font-bold uppercase tracking-[0.28em] text-[#667069]"
                  style={{ fontSize: `${(11 * scale).toFixed(1)}px` }}
                >
                  {data.header.heading.value}
                </p>
              )}

              <h1
                className={`${headingClass} pt-1 font-bold tracking-tight text-[#141A17]`}
                style={{ fontSize: `${(34 * scale).toFixed(1)}px` }}
              >
                {fullName || "Your Full Name"}
              </h1>

              {quickHighlights.length > 0 && (
                <p
                  className="font-medium text-[#525D56]"
                  style={{ fontSize: `${(13.5 * scale).toFixed(1)}px` }}
                >
                  {quickHighlights.join("  •  ")}
                </p>
              )}

              {data.career.occupation.visible &&
                data.career.occupation.value.trim() && (
                  <p
                    className="font-semibold"
                    style={{
                      color: accent,
                      fontSize: `${(14.5 * scale).toFixed(1)}px`,
                    }}
                  >
                    {data.career.occupation.value}
                  </p>
                )}
            </div>

            <TemplatePhotoBlock
              dataUrl={data.header.photo.dataUrl}
              visible={data.header.photo.visible}
              shape={data.header.photo.shape}
              borderColor={accent}
              accentColor={accent}
              widthPx={Math.round(138 * scale)}
            />
          </header>

          {isEmpty ? (
            <div className="my-20 rounded-xl border border-dashed border-stone-300 p-10 text-center">
              <p className={`${headingClass} text-2xl font-bold`} style={{ color: accent }}>
                Minimalist Editorial Canvas Ready
              </p>
              <p className="mt-2 text-sm text-stone-500">
                Enter your details in the editor or load sample data to see this
                two-column layout populate live.
              </p>
            </div>
          ) : (
            <div
              className="mt-6 flex flex-col"
              style={{ rowGap: `${fit.effectiveSectionGapPx + 2}px` }}
            >
              {personalRows.length > 0 && (
                <section>
                  <EditorialSectionHeader
                    index={nextIndex()}
                    title={labels.sections.personal}
                    accent={accent}
                    headingClass={headingClass}
                    scale={scale}
                  />
                  <EditorialGridList
                    rows={personalRows}
                    twoCol={personalRows.length >= 4}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                </section>
              )}

              {careerRows.length > 0 && (
                <section>
                  <EditorialSectionHeader
                    index={nextIndex()}
                    title={labels.sections.career}
                    accent={accent}
                    headingClass={headingClass}
                    scale={scale}
                  />
                  <EditorialGridList
                    rows={careerRows}
                    twoCol={false}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                </section>
              )}

              {familyRows.length > 0 && (
                <section>
                  <EditorialSectionHeader
                    index={nextIndex()}
                    title={labels.sections.family}
                    accent={accent}
                    headingClass={headingClass}
                    scale={scale}
                  />
                  <EditorialGridList
                    rows={familyRows}
                    twoCol={false}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                </section>
              )}

              {prefs.hasContent && (
                <section>
                  <EditorialSectionHeader
                    index={nextIndex()}
                    title={labels.sections.preferences}
                    accent={accent}
                    headingClass={headingClass}
                    scale={scale}
                  />
                  {prefs.summary && (
                    <p
                      className="mb-2 leading-relaxed text-[#2D3530]"
                      style={{ fontSize: `${(13.5 * scale).toFixed(1)}px` }}
                    >
                      {prefs.summary}
                    </p>
                  )}
                  {prefs.rows.length > 0 && (
                    <EditorialGridList
                      rows={prefs.rows}
                      twoCol
                      rowGap={fit.effectiveRowGapPx}
                      scale={scale}
                    />
                  )}
                </section>
              )}

              {contactRows.length > 0 && (
                <section>
                  <EditorialSectionHeader
                    index={nextIndex()}
                    title={labels.sections.contact}
                    accent={accent}
                    headingClass={headingClass}
                    scale={scale}
                  />
                  <EditorialGridList
                    rows={contactRows}
                    twoCol={false}
                    rowGap={fit.effectiveRowGapPx}
                    scale={scale}
                  />
                </section>
              )}
            </div>
          )}
        </div>

        {/* Minimal hairline footer rule */}
        <div
          className="mt-4 h-1 w-16 rounded-full"
          style={{ backgroundColor: accent }}
        />
      </div>
    </div>
  );
}
