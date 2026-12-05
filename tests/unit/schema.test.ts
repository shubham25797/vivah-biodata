import { describe, expect, it } from "vitest";
import {
  BiodataDataSchema,
  createEmptyBiodata,
  createSampleBiodata,
  getOverallProgress,
  getSectionProgress,
} from "@/lib/schema";

describe("BiodataDataSchema & Progress Helpers", () => {
  it("validates a clean empty biodata object", () => {
    const empty = createEmptyBiodata();
    const parsed = BiodataDataSchema.safeParse(empty);
    expect(parsed.success).toBe(true);
  });

  it("validates the sample biodata profile and counts filled visible fields", () => {
    const sample = createSampleBiodata();
    const parsed = BiodataDataSchema.safeParse(sample);
    expect(parsed.success).toBe(true);

    const personalProg = getSectionProgress(sample, "personal");
    // Sample has complexion hidden, 14 standard visible + 1 custom visible = 15
    expect(personalProg.total).toBe(15);
    expect(personalProg.filled).toBe(15);

    const overall = getOverallProgress(sample);
    expect(overall.filled).toBeGreaterThan(20);
  });

  it("flags invalid email only when visible and non-empty", () => {
    const data = createEmptyBiodata();
    data.contact.email = { value: "not-an-email", visible: true };
    const invalidRes = BiodataDataSchema.safeParse(data);
    expect(invalidRes.success).toBe(false);

    // When hidden, invalid draft text does not block
    data.contact.email = { value: "not-an-email", visible: false };
    const hiddenRes = BiodataDataSchema.safeParse(data);
    expect(hiddenRes.success).toBe(true);
  });

  it("flags invalid guardian mobile number when visible and too short", () => {
    const data = createEmptyBiodata();
    data.contact.guardianMobile = { value: "123", visible: true };
    const res = BiodataDataSchema.safeParse(data);
    expect(res.success).toBe(false);
  });
});
