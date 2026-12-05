import type { BiodataData, TemplateStyleConfig } from "@/lib/schema";

export const A4_WIDTH_PX = 794;
export const A4_HEIGHT_PX = 1123;

export interface FitMetrics {
  visibleFieldCount: number;
  activeSectionCount: number;
  effectiveScale: number;
  effectiveRowGapPx: number;
  effectiveSectionGapPx: number;
  effectivePaddingPx: number;
  isAutoCompacted: boolean;
  isOverflowing: boolean;
}

/**
 * Pure calculation for fitting variable-length biodata cleanly onto 1 A4 sheet (794x1123px).
 * When `style.fitToOnePage` is true, progressively tightens padding, row spacing, section gaps,
 * and font scale within legible bounds so even 32+ filled fields stay neatly on 1 page.
 */
export function calculateFitMetrics(
  data: BiodataData,
  style: TemplateStyleConfig,
  measuredContentHeightPx?: number
): FitMetrics {
  const countVisibleNonEmpty = (
    items: { value: string; visible: boolean }[],
    customs: { label: string; value: string; visible: boolean }[]
  ) => {
    let n = 0;
    for (const i of items) {
      if (i.visible && i.value.trim().length > 0) {
        // Account for long values wrapping onto a second line (~52 chars in value column)
        const extraWrap = Math.floor(Math.max(0, i.value.trim().length - 1) / 55);
        n += 1 + extraWrap * 0.65;
      }
    }
    for (const c of customs) {
      if (c.visible && c.label.trim().length > 0 && c.value.trim().length > 0) {
        const extraWrap = Math.floor(Math.max(0, c.value.trim().length - 1) / 55);
        n += 1 + extraWrap * 0.65;
      }
    }
    return n;
  };

  let visibleFieldCount = 0;
  let activeSectionCount = 0;

  if (data.personal.sectionVisible) {
    const p = data.personal;
    const n = countVisibleNonEmpty(
      [
        p.fullName,
        p.dob,
        p.birthTime,
        p.birthPlace,
        p.height,
        p.bloodGroup,
        p.complexion,
        p.maritalStatus,
        p.motherTongue,
        p.religion,
        p.caste,
        p.gotra,
        p.rashi,
        p.nakshatra,
        p.manglik,
      ],
      p.customFields
    );
    if (n > 0) {
      visibleFieldCount += n;
      activeSectionCount += 1;
    }
  }

  if (data.career.sectionVisible) {
    const c = data.career;
    const n = countVisibleNonEmpty(
      [c.education, c.occupation, c.company, c.workLocation, c.income],
      c.customFields
    );
    if (n > 0) {
      visibleFieldCount += n;
      activeSectionCount += 1;
    }
  }

  if (data.family.sectionVisible) {
    const f = data.family;
    const n = countVisibleNonEmpty(
      [
        f.fatherName,
        f.fatherOccupation,
        f.motherName,
        f.motherOccupation,
        f.brothers,
        f.sisters,
        f.nativePlace,
      ],
      f.customFields
    );
    if (n > 0) {
      visibleFieldCount += n;
      activeSectionCount += 1;
    }
  }

  if (data.preferences.sectionVisible) {
    const pr = data.preferences;
    const n = countVisibleNonEmpty([pr.summary], pr.customFields);
    if (n > 0) {
      const extraLines = Math.floor(pr.summary.value.trim().length / 95);
      visibleFieldCount += n + extraLines;
      activeSectionCount += 1;
    }
  }

  if (data.contact.sectionVisible) {
    const ct = data.contact;
    const n = countVisibleNonEmpty(
      [ct.guardianMobile, ct.email, ct.address],
      ct.customFields
    );
    if (n > 0) {
      visibleFieldCount += n;
      activeSectionCount += 1;
    }
  }

  const roundedVisibleCount = Math.round(visibleFieldCount);

  // Base spacing from user selection
  const baseRowGap =
    style.spacing === "comfortable" ? 8.5 : style.spacing === "compact" ? 4 : 6;
  const baseSectionGap =
    style.spacing === "comfortable" ? 20 : style.spacing === "compact" ? 12 : 16;
  const basePadding =
    style.spacing === "comfortable" ? 44 : style.spacing === "compact" ? 30 : 38;

  let effectiveScale = style.fontScale;
  let effectiveRowGapPx = baseRowGap;
  let effectiveSectionGapPx = baseSectionGap;
  let effectivePaddingPx = basePadding;
  let isAutoCompacted = false;

  // Progressive fit-to-one-page compaction starting at >20 row equivalents
  if (style.fitToOnePage && visibleFieldCount > 20) {
    const excess = visibleFieldCount - 20;
    isAutoCompacted = true;
    effectiveRowGapPx = Math.max(2, Number((baseRowGap - excess * 0.42).toFixed(2)));
    effectiveSectionGapPx = Math.max(
      7,
      Number((baseSectionGap - excess * 0.75).toFixed(2))
    );
    effectivePaddingPx = Math.max(
      20,
      Math.round(basePadding - excess * 1.15)
    );
    if (visibleFieldCount > 23) {
      const fontDrop = Math.min(0.24, (visibleFieldCount - 23) * 0.017);
      effectiveScale = Math.max(
        0.74,
        Number((style.fontScale - fontDrop).toFixed(3))
      );
    }
  }

  const estimatedHeight =
    effectivePaddingPx * 2 +
    132 +
    activeSectionCount * (26 * effectiveScale + effectiveSectionGapPx) +
    visibleFieldCount * (19.5 * effectiveScale + effectiveRowGapPx);

  const checkHeight =
    measuredContentHeightPx !== undefined
      ? Math.max(measuredContentHeightPx, estimatedHeight * 0.85)
      : estimatedHeight;
  const isOverflowing = checkHeight > A4_HEIGHT_PX + 6;

  return {
    visibleFieldCount: roundedVisibleCount,
    activeSectionCount,
    effectiveScale,
    effectiveRowGapPx,
    effectiveSectionGapPx,
    effectivePaddingPx,
    isAutoCompacted,
    isOverflowing,
  };
}
