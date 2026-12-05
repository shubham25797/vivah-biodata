import * as React from "react";
import type {
  BiodataData,
  CustomField,
  FieldValue,
  PhotoShapeType,
  FontPairType,
} from "@/lib/schema";
import type { BiodataLabels } from "@/lib/labels";

export interface BiodataRow {
  id: string;
  label: string;
  value: string;
}

function pushIfVisible(
  rows: BiodataRow[],
  id: string,
  label: string,
  field: FieldValue
) {
  if (field.visible && field.value.trim().length > 0) {
    rows.push({ id, label, value: field.value.trim() });
  }
}

function pushCustomFields(rows: BiodataRow[], customs: CustomField[]) {
  for (const cf of customs) {
    if (cf.visible && cf.label.trim().length > 0 && cf.value.trim().length > 0) {
      rows.push({
        id: cf.id,
        label: cf.label.trim(),
        value: cf.value.trim(),
      });
    }
  }
}

export function extractPersonalRows(
  data: BiodataData,
  labels: BiodataLabels,
  includeFullName = false
): BiodataRow[] {
  if (!data.personal.sectionVisible) return [];
  const p = data.personal;
  const f = labels.fields;
  const rows: BiodataRow[] = [];

  if (includeFullName) {
    pushIfVisible(rows, "fullName", f.fullName, p.fullName);
  }
  pushIfVisible(rows, "dob", f.dob, p.dob);
  pushIfVisible(rows, "birthTime", f.birthTime, p.birthTime);
  pushIfVisible(rows, "birthPlace", f.birthPlace, p.birthPlace);
  pushIfVisible(rows, "height", f.height, p.height);
  pushIfVisible(rows, "maritalStatus", f.maritalStatus, p.maritalStatus);
  pushIfVisible(rows, "motherTongue", f.motherTongue, p.motherTongue);
  pushIfVisible(rows, "religion", f.religion, p.religion);
  pushIfVisible(rows, "caste", f.caste, p.caste);
  pushIfVisible(rows, "gotra", f.gotra, p.gotra);
  pushIfVisible(rows, "rashi", f.rashi, p.rashi);
  pushIfVisible(rows, "nakshatra", f.nakshatra, p.nakshatra);
  pushIfVisible(rows, "manglik", f.manglik, p.manglik);
  pushIfVisible(rows, "bloodGroup", f.bloodGroup, p.bloodGroup);
  pushIfVisible(rows, "complexion", f.complexion, p.complexion);
  pushCustomFields(rows, p.customFields);

  return rows;
}

export function extractCareerRows(
  data: BiodataData,
  labels: BiodataLabels
): BiodataRow[] {
  if (!data.career.sectionVisible) return [];
  const c = data.career;
  const f = labels.fields;
  const rows: BiodataRow[] = [];

  pushIfVisible(rows, "education", f.education, c.education);
  pushIfVisible(rows, "occupation", f.occupation, c.occupation);
  pushIfVisible(rows, "company", f.company, c.company);
  pushIfVisible(rows, "workLocation", f.workLocation, c.workLocation);
  pushIfVisible(rows, "income", f.income, c.income);
  pushCustomFields(rows, c.customFields);

  return rows;
}

export function extractFamilyRows(
  data: BiodataData,
  labels: BiodataLabels
): BiodataRow[] {
  if (!data.family.sectionVisible) return [];
  const fam = data.family;
  const f = labels.fields;
  const rows: BiodataRow[] = [];

  pushIfVisible(rows, "fatherName", f.fatherName, fam.fatherName);
  pushIfVisible(rows, "fatherOccupation", f.fatherOccupation, fam.fatherOccupation);
  pushIfVisible(rows, "motherName", f.motherName, fam.motherName);
  pushIfVisible(rows, "motherOccupation", f.motherOccupation, fam.motherOccupation);
  pushIfVisible(rows, "brothers", f.brothers, fam.brothers);
  pushIfVisible(rows, "sisters", f.sisters, fam.sisters);
  pushIfVisible(rows, "nativePlace", f.nativePlace, fam.nativePlace);
  pushCustomFields(rows, fam.customFields);

  return rows;
}

export function extractPreferencesData(data: BiodataData): {
  summary: string;
  rows: BiodataRow[];
  hasContent: boolean;
} {
  if (!data.preferences.sectionVisible) {
    return { summary: "", rows: [], hasContent: false };
  }
  const summary = data.preferences.summary.visible
    ? data.preferences.summary.value.trim()
    : "";
  const rows: BiodataRow[] = [];
  pushCustomFields(rows, data.preferences.customFields);

  return {
    summary,
    rows,
    hasContent: summary.length > 0 || rows.length > 0,
  };
}

export function extractContactRows(
  data: BiodataData,
  labels: BiodataLabels
): BiodataRow[] {
  if (!data.contact.sectionVisible) return [];
  const ct = data.contact;
  const f = labels.fields;
  const rows: BiodataRow[] = [];

  pushIfVisible(rows, "guardianMobile", f.guardianMobile, ct.guardianMobile);
  pushIfVisible(rows, "email", f.email, ct.email);
  pushIfVisible(rows, "address", f.address, ct.address);
  pushCustomFields(rows, ct.customFields);

  return rows;
}

export function getFontClasses(fontPair: FontPairType): {
  headingClass: string;
  bodyClass: string;
} {
  switch (fontPair) {
    case "editorial":
      return {
        headingClass: "font-editorial",
        bodyClass: "font-sans",
      };
    case "modern":
      return {
        headingClass: "font-sans",
        bodyClass: "font-sans",
      };
    case "classic":
    default:
      return {
        headingClass: "font-serif",
        bodyClass: "font-sans",
      };
  }
}

export function getShapeClasses(shape: PhotoShapeType): string {
  switch (shape) {
    case "arch":
      return "rounded-t-[999px] rounded-b-xl";
    case "circle":
      return "rounded-full aspect-square";
    case "square":
      return "rounded-none";
    case "rounded":
    default:
      return "rounded-2xl";
  }
}

export function TemplatePhotoBlock({
  dataUrl,
  visible,
  shape,
  borderColor,
  accentColor,
  widthPx = 148,
}: {
  dataUrl: string;
  visible: boolean;
  shape: PhotoShapeType;
  borderColor: string;
  accentColor: string;
  widthPx?: number;
}) {
  if (!visible) return null;

  const isCircle = shape === "circle";
  const heightPx = isCircle ? widthPx : Math.round(widthPx * 1.3);
  const shapeClass = getShapeClasses(shape);

  return (
    <div
      className="shrink-0 p-1.5"
      style={{
        border: `1.5px solid ${borderColor}`,
        borderRadius:
          shape === "arch"
            ? "999px 999px 14px 14px"
            : shape === "circle"
              ? "999px"
              : shape === "square"
                ? "4px"
                : "18px",
        backgroundColor: "rgba(255,255,255,0.65)",
      }}
    >
      <div
        className={`relative overflow-hidden flex items-center justify-center ${shapeClass}`}
        style={{
          width: `${widthPx}px`,
          height: `${heightPx}px`,
          backgroundColor: `${accentColor}0D`,
        }}
      >
        {dataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={dataUrl}
            alt="Biodata profile portrait"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center justify-center px-3 text-center">
            <svg
              viewBox="0 0 64 64"
              className="h-12 w-12 opacity-45"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="32" cy="24" r="11" stroke={accentColor} strokeWidth="2.2" />
              <path
                d="M14 54C16.5 43 23 38 32 38C41 38 47.5 43 50 54"
                stroke={accentColor}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <span
              className="mt-1.5 text-[10px] font-medium leading-tight opacity-65"
              style={{ color: accentColor }}
            >
              Portrait Photo
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
