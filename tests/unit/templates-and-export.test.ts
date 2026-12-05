import { describe, expect, it } from "vitest";
import { TEMPLATES, getTemplateById } from "@/templates/registry";
import { authorizeBiodataExport } from "@/lib/payment-gate";
import { buildSafeFilename } from "@/lib/export";

describe("12-Template Registry & Export Gate", () => {
  it("registers at least 12 distinct original templates including a no-photo option", () => {
    expect(TEMPLATES.length).toBeGreaterThanOrEqual(12);
    const ids = new Set(TEMPLATES.map((t) => t.id));
    expect(ids.size).toBe(TEMPLATES.length);

    const hasNoPhoto = TEMPLATES.some((t) => t.supportsPhoto === false);
    expect(hasNoPhoto).toBe(true);
  });

  it("falls back safely to the default template for unknown IDs", () => {
    const fallback = getTemplateById("non-existent-id");
    expect(fallback.id).toBe("rajwadi-zari");
  });

  it("authorizes free downloads when PAID_DOWNLOADS is false", async () => {
    const gate = await authorizeBiodataExport({
      templateId: "rajwadi-zari",
      format: "pdf",
    });
    expect(gate.authorized).toBe(true);
  });

  it("generates clean, filesystem-safe filenames including Indic characters", () => {
    expect(buildSafeFilename("Aarav Rajesh Sharma", "pdf")).toBe(
      "VivahBiodata-Aarav-Rajesh-Sharma.pdf"
    );
    expect(buildSafeFilename("   ", "png")).toBe("Marriage-Biodata.png");
    expect(buildSafeFilename("आरव शर्मा", "jpg")).toBe(
      "VivahBiodata-आरव-शर्मा.jpg"
    );
  });
});
