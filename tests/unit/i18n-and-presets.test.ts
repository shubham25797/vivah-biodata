import { describe, expect, it } from "vitest";
import { SUPPORTED_LANGUAGES } from "@/lib/config";
import {
  getDirectionForLanguage,
  getLabelsForLanguage,
  getMessagesForLanguage,
} from "@/lib/labels";
import {
  applyCommunityPresetToBiodata,
  COMMUNITY_PRESETS,
  SEO_LANDING_ROUTES,
} from "@/lib/presets";
import { createSampleBiodata } from "@/lib/schema";

describe("10-Language Support & Community Presets", () => {
  it("provides complete non-empty section & field labels for all 10 languages", () => {
    expect(SUPPORTED_LANGUAGES).toHaveLength(10);

    for (const lang of SUPPORTED_LANGUAGES) {
      const labels = getLabelsForLanguage(lang.code);
      expect(labels.sections.personal.length).toBeGreaterThan(0);
      expect(labels.sections.family.length).toBeGreaterThan(0);
      expect(labels.fields.fullName.length).toBeGreaterThan(0);
      expect(labels.fields.dob.length).toBeGreaterThan(0);
      expect(labels.fields.fatherName.length).toBeGreaterThan(0);
    }
  });

  it("sets RTL direction strictly for Urdu and LTR for all other scripts", () => {
    expect(getDirectionForLanguage("ur")).toBe("rtl");
    expect(getDirectionForLanguage("hi")).toBe("ltr");
    expect(getDirectionForLanguage("ta")).toBe("ltr");
    expect(getDirectionForLanguage("en")).toBe("ltr");
  });

  it("maintains 100% UI and Home translation key parity across all 10 languages", () => {
    const enMessages = getMessagesForLanguage("en") as {
      ui: Record<string, string>;
      home: Record<string, string>;
    };
    const expectedUiKeys = Object.keys(enMessages.ui).sort();
    const expectedHomeKeys = Object.keys(enMessages.home).sort();

    for (const lang of SUPPORTED_LANGUAGES) {
      const msg = getMessagesForLanguage(lang.code) as {
        ui: Record<string, string>;
        home: Record<string, string>;
      };
      expect(Object.keys(msg.ui).sort()).toEqual(expectedUiKeys);
      expect(Object.keys(msg.home).sort()).toEqual(expectedHomeKeys);
    }
  });

  it("applies community presets while preserving user-entered candidate data", () => {
    const sample = createSampleBiodata();
    sample.personal.fullName.value = "Zayd Farooq Siddiqui";

    const muslimData = applyCommunityPresetToBiodata(sample, "muslim");
    expect(muslimData.personal.fullName.value).toBe("Zayd Farooq Siddiqui");
    expect(muslimData.header.symbol).toBe("crescent");
    expect(muslimData.personal.gotra.visible).toBe(false);
    expect(muslimData.personal.manglik.visible).toBe(false);
    expect(
      muslimData.personal.customFields.some((c) =>
        c.label.includes("Sect / Maslak")
      )
    ).toBe(true);

    expect(Object.keys(COMMUNITY_PRESETS)).toHaveLength(6);
    expect(SEO_LANDING_ROUTES.length).toBeGreaterThanOrEqual(15);
  });
});
