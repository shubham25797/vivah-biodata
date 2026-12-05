import { describe, expect, it } from "vitest";
import { calculateFitMetrics, A4_HEIGHT_PX } from "@/lib/fit-to-page";
import {
  createEmptyBiodata,
  createSampleBiodata,
  DEFAULT_TEMPLATE_STYLE,
} from "@/lib/schema";

describe("calculateFitMetrics (fit-to-one-page logic)", () => {
  it("keeps full scale and comfortable spacing for standard profiles", () => {
    const sample = createSampleBiodata();
    const fit = calculateFitMetrics(sample, DEFAULT_TEMPLATE_STYLE);
    expect(fit.isOverflowing).toBe(false);
    expect(fit.effectiveScale).toBeLessThanOrEqual(1);
    expect(fit.effectiveScale).toBeGreaterThanOrEqual(0.82);
  });

  it("auto-compacts spacing and font scale when many custom fields are added", () => {
    const dense = createSampleBiodata();
    for (let i = 0; i < 12; i++) {
      dense.personal.customFields.push({
        id: `extra-${i}`,
        label: `Custom Attribute ${i + 1}`,
        value: `Detailed value ${i + 1}`,
        visible: true,
      });
    }

    const fit = calculateFitMetrics(dense, {
      ...DEFAULT_TEMPLATE_STYLE,
      fitToOnePage: true,
    });
    expect(fit.isAutoCompacted).toBe(true);
    expect(fit.effectiveScale).toBeLessThan(1);
    expect(fit.effectiveRowGapPx).toBeLessThan(6.5);
  });

  it("raises isOverflowing when measured DOM height exceeds A4 height", () => {
    const empty = createEmptyBiodata();
    const fit = calculateFitMetrics(
      empty,
      DEFAULT_TEMPLATE_STYLE,
      A4_HEIGHT_PX + 80
    );
    expect(fit.isOverflowing).toBe(true);
  });
});
