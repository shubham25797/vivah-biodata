import { z } from "zod";

export const SacredSymbolEnum = z.enum([
  "ganesh",
  "om",
  "crescent",
  "cross",
  "khanda",
  "jain",
  "dharma",
  "kalash",
  "none",
]);

export type SacredSymbolType = z.infer<typeof SacredSymbolEnum>;

export const PhotoShapeEnum = z.enum(["arch", "rounded", "circle", "square"]);
export type PhotoShapeType = z.infer<typeof PhotoShapeEnum>;

export const FieldValueSchema = z.object({
  value: z.string().max(300, "Keep under 300 characters for clean alignment"),
  visible: z.boolean(),
});

export type FieldValue = z.infer<typeof FieldValueSchema>;

export const LongTextFieldSchema = z.object({
  value: z.string().max(700, "Keep partner preferences concise (under 700 characters) so your biodata fits on one page"),
  visible: z.boolean(),
});

export const EmailFieldSchema = z
  .object({
    value: z.string().max(160),
    visible: z.boolean(),
  })
  .superRefine((val, ctx) => {
    const trimmed = val.value.trim();
    if (val.visible && trimmed.length > 0) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmed)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["value"],
          message: "Please enter a valid email address (e.g. family@example.com) or leave blank",
        });
      }
    }
  });

export const PhoneFieldSchema = z
  .object({
    value: z.string().max(80),
    visible: z.boolean(),
  })
  .superRefine((val, ctx) => {
    const trimmed = val.value.trim();
    if (val.visible && trimmed.length > 0) {
      const digits = trimmed.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["value"],
          message: "Enter a valid 10-digit mobile number (with optional +91 country code)",
        });
      }
    }
  });

export const CustomFieldSchema = z.object({
  id: z.string().min(1),
  label: z.string().max(80, "Label must be 80 characters or fewer"),
  value: z.string().max(240, "Value must be 240 characters or fewer"),
  visible: z.boolean(),
});

export type CustomField = z.infer<typeof CustomFieldSchema>;

export const HeaderSectionSchema = z.object({
  symbol: SacredSymbolEnum,
  mantra: FieldValueSchema,
  heading: FieldValueSchema,
  photo: z.object({
    dataUrl: z.string(),
    visible: z.boolean(),
    shape: PhotoShapeEnum,
  }),
});

export const PersonalSectionSchema = z.object({
  sectionVisible: z.boolean(),
  fullName: z
    .object({
      value: z.string().max(120, "Name should be under 120 characters"),
      visible: z.boolean(),
    }),
  dob: FieldValueSchema,
  birthTime: FieldValueSchema,
  birthPlace: FieldValueSchema,
  height: FieldValueSchema,
  bloodGroup: FieldValueSchema,
  complexion: FieldValueSchema,
  maritalStatus: FieldValueSchema,
  motherTongue: FieldValueSchema,
  religion: FieldValueSchema,
  caste: FieldValueSchema,
  gotra: FieldValueSchema,
  rashi: FieldValueSchema,
  nakshatra: FieldValueSchema,
  manglik: FieldValueSchema,
  customFields: z.array(CustomFieldSchema),
});

export const CareerSectionSchema = z.object({
  sectionVisible: z.boolean(),
  education: FieldValueSchema,
  occupation: FieldValueSchema,
  company: FieldValueSchema,
  workLocation: FieldValueSchema,
  income: FieldValueSchema,
  customFields: z.array(CustomFieldSchema),
});

export const FamilySectionSchema = z.object({
  sectionVisible: z.boolean(),
  fatherName: FieldValueSchema,
  fatherOccupation: FieldValueSchema,
  motherName: FieldValueSchema,
  motherOccupation: FieldValueSchema,
  brothers: FieldValueSchema,
  sisters: FieldValueSchema,
  nativePlace: FieldValueSchema,
  customFields: z.array(CustomFieldSchema),
});

export const PreferencesSectionSchema = z.object({
  sectionVisible: z.boolean(),
  summary: LongTextFieldSchema,
  customFields: z.array(CustomFieldSchema),
});

export const ContactSectionSchema = z.object({
  sectionVisible: z.boolean(),
  guardianMobile: PhoneFieldSchema,
  email: EmailFieldSchema,
  address: FieldValueSchema,
  customFields: z.array(CustomFieldSchema),
});

export const BiodataDataSchema = z.object({
  header: HeaderSectionSchema,
  personal: PersonalSectionSchema,
  career: CareerSectionSchema,
  family: FamilySectionSchema,
  preferences: PreferencesSectionSchema,
  contact: ContactSectionSchema,
});

export type BiodataData = z.infer<typeof BiodataDataSchema>;

export const FontPairEnum = z.enum(["classic", "editorial", "modern"]);
export type FontPairType = z.infer<typeof FontPairEnum>;

export const BorderStyleEnum = z.enum(["ornate", "double", "minimal", "arch", "none"]);
export type BorderStyleType = z.infer<typeof BorderStyleEnum>;

export const SpacingDensityEnum = z.enum(["comfortable", "balanced", "compact"]);
export type SpacingDensityType = z.infer<typeof SpacingDensityEnum>;

export const TemplateStyleSchema = z.object({
  accentColor: z.string(),
  secondaryColor: z.string(),
  paperColor: z.string(),
  fontPair: FontPairEnum,
  borderStyle: BorderStyleEnum,
  spacing: SpacingDensityEnum,
  fontScale: z.number().min(0.82).max(1.15),
  fitToOnePage: z.boolean(),
});

export type TemplateStyleConfig = z.infer<typeof TemplateStyleSchema>;

export const DEFAULT_TEMPLATE_STYLE: TemplateStyleConfig = {
  accentColor: "#7A1C28",
  secondaryColor: "#B88422",
  paperColor: "#FFFDF7",
  fontPair: "classic",
  borderStyle: "ornate",
  spacing: "balanced",
  fontScale: 1,
  fitToOnePage: true,
};

function f(value = "", visible = true): FieldValue {
  return { value, visible };
}

/**
 * Clean blank starting state with sensible defaults so a user can type from scratch.
 */
export function createEmptyBiodata(): BiodataData {
  return {
    header: {
      symbol: "ganesh",
      mantra: f("|| Shree Ganeshay Namah ||", true),
      heading: f("BIODATA", true),
      photo: {
        dataUrl: "",
        visible: true,
        shape: "arch",
      },
    },
    personal: {
      sectionVisible: true,
      fullName: f("", true),
      dob: f("", true),
      birthTime: f("", true),
      birthPlace: f("", true),
      height: f("", true),
      bloodGroup: f("", true),
      complexion: f("", false),
      maritalStatus: f("Never Married", true),
      motherTongue: f("", true),
      religion: f("", true),
      caste: f("", true),
      gotra: f("", true),
      rashi: f("", true),
      nakshatra: f("", true),
      manglik: f("", true),
      customFields: [],
    },
    career: {
      sectionVisible: true,
      education: f("", true),
      occupation: f("", true),
      company: f("", true),
      workLocation: f("", true),
      income: f("", true),
      customFields: [],
    },
    family: {
      sectionVisible: true,
      fatherName: f("", true),
      fatherOccupation: f("", true),
      motherName: f("", true),
      motherOccupation: f("", true),
      brothers: f("", true),
      sisters: f("", true),
      nativePlace: f("", true),
      customFields: [],
    },
    preferences: {
      sectionVisible: true,
      summary: f("", true),
      customFields: [],
    },
    contact: {
      sectionVisible: true,
      guardianMobile: f("", true),
      email: f("", true),
      address: f("", true),
      customFields: [],
    },
  };
}

/**
 * Realistic Indian family sample profile so users can preview or edit immediately.
 */
export function createSampleBiodata(): BiodataData {
  return {
    header: {
      symbol: "ganesh",
      mantra: f("|| Shree Ganeshay Namah ||", true),
      heading: f("MARRIAGE BIODATA", true),
      photo: {
        dataUrl: "",
        visible: true,
        shape: "arch",
      },
    },
    personal: {
      sectionVisible: true,
      fullName: f("Aarav Rajesh Sharma", true),
      dob: f("14 August 1998", true),
      birthTime: f("09:35 AM", true),
      birthPlace: f("Jaipur, Rajasthan", true),
      height: f("5' 10\" (178 cm)", true),
      bloodGroup: f("B+", true),
      complexion: f("Fair / Wheatish", false),
      maritalStatus: f("Never Married", true),
      motherTongue: f("Hindi", true),
      religion: f("Hindu", true),
      caste: f("Brahmin", true),
      gotra: f("Bharadwaj", true),
      rashi: f("Mesh (Aries)", true),
      nakshatra: f("Ashwini", true),
      manglik: f("Non-Manglik", true),
      customFields: [
        {
          id: "sample-diet",
          label: "Lifestyle / Diet",
          value: "Vegetarian, Non-Smoker",
          visible: true,
        },
      ],
    },
    career: {
      sectionVisible: true,
      education: f("M.Tech in Computer Science, IIT Bombay", true),
      occupation: f("Senior Product Manager", true),
      company: f("FinStack Technologies Pvt. Ltd.", true),
      workLocation: f("Bengaluru, Karnataka", true),
      income: f("As per discussion", true),
      customFields: [],
    },
    family: {
      sectionVisible: true,
      fatherName: f("Shri Rajesh Kumar Sharma", true),
      fatherOccupation: f("Retired Assistant General Manager, SBI", true),
      motherName: f("Smt. Sunita Sharma", true),
      motherOccupation: f("Homemaker", true),
      brothers: f("None", false),
      sisters: f("1 Younger Sister (Unmarried, pursuing MBA)", true),
      nativePlace: f("Jaipur, Rajasthan", true),
      customFields: [],
    },
    preferences: {
      sectionVisible: true,
      summary: f(
        "Looking for a warm-hearted, educated, and career-oriented partner who values mutual respect, family traditions, and open communication.",
        true
      ),
      customFields: [],
    },
    contact: {
      sectionVisible: true,
      guardianMobile: f("+91 98290 12345 (Father)", true),
      email: f("sharma.family@example.com", true),
      address: f("Vaishali Nagar, Jaipur, Rajasthan — 302021", true),
      customFields: [],
    },
  };
}

export type SectionKey =
  | "header"
  | "personal"
  | "career"
  | "family"
  | "preferences"
  | "contact";

export interface SectionProgress {
  filled: number;
  total: number;
}

function countFieldList(fields: FieldValue[], customs: CustomField[] = []): SectionProgress {
  let filled = 0;
  let total = 0;
  for (const item of fields) {
    if (item.visible) {
      total += 1;
      if (item.value.trim().length > 0) {
        filled += 1;
      }
    }
  }
  for (const cf of customs) {
    if (cf.visible) {
      total += 1;
      if (cf.label.trim().length > 0 && cf.value.trim().length > 0) {
        filled += 1;
      }
    }
  }
  return { filled, total };
}

export function getSectionProgress(
  data: BiodataData,
  section: SectionKey
): SectionProgress {
  switch (section) {
    case "header": {
      let filled = 0;
      let total = 0;
      if (data.header.mantra.visible) {
        total += 1;
        if (data.header.mantra.value.trim()) filled += 1;
      }
      if (data.header.heading.visible) {
        total += 1;
        if (data.header.heading.value.trim()) filled += 1;
      }
      if (data.header.photo.visible) {
        total += 1;
        if (data.header.photo.dataUrl) filled += 1;
      }
      return { filled, total };
    }
    case "personal": {
      if (!data.personal.sectionVisible) return { filled: 0, total: 0 };
      const p = data.personal;
      return countFieldList(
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
    }
    case "career": {
      if (!data.career.sectionVisible) return { filled: 0, total: 0 };
      const c = data.career;
      return countFieldList(
        [c.education, c.occupation, c.company, c.workLocation, c.income],
        c.customFields
      );
    }
    case "family": {
      if (!data.family.sectionVisible) return { filled: 0, total: 0 };
      const fam = data.family;
      return countFieldList(
        [
          fam.fatherName,
          fam.fatherOccupation,
          fam.motherName,
          fam.motherOccupation,
          fam.brothers,
          fam.sisters,
          fam.nativePlace,
        ],
        fam.customFields
      );
    }
    case "preferences": {
      if (!data.preferences.sectionVisible) return { filled: 0, total: 0 };
      return countFieldList(
        [data.preferences.summary],
        data.preferences.customFields
      );
    }
    case "contact": {
      if (!data.contact.sectionVisible) return { filled: 0, total: 0 };
      const ct = data.contact;
      return countFieldList(
        [ct.guardianMobile, ct.email, ct.address],
        ct.customFields
      );
    }
  }
}

export function getOverallProgress(data: BiodataData): SectionProgress {
  const keys: SectionKey[] = [
    "header",
    "personal",
    "career",
    "family",
    "preferences",
    "contact",
  ];
  return keys.reduce(
    (acc, key) => {
      const res = getSectionProgress(data, key);
      return {
        filled: acc.filled + res.filled,
        total: acc.total + res.total,
      };
    },
    { filled: 0, total: 0 }
  );
}
