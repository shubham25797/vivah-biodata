import en from "@/messages/en.json";
import hi from "@/messages/hi.json";
import mr from "@/messages/mr.json";
import ta from "@/messages/ta.json";
import te from "@/messages/te.json";
import kn from "@/messages/kn.json";
import bn from "@/messages/bn.json";
import gu from "@/messages/gu.json";
import pa from "@/messages/pa.json";
import ur from "@/messages/ur.json";
import { SUPPORTED_LANGUAGES } from "@/lib/config";

export type SupportedLanguageCode =
  (typeof SUPPORTED_LANGUAGES)[number]["code"];

export interface BiodataLabels {
  sections: {
    personal: string;
    career: string;
    family: string;
    preferences: string;
    contact: string;
  };
  fields: {
    fullName: string;
    dob: string;
    birthTime: string;
    birthPlace: string;
    height: string;
    bloodGroup: string;
    complexion: string;
    maritalStatus: string;
    motherTongue: string;
    religion: string;
    caste: string;
    gotra: string;
    rashi: string;
    nakshatra: string;
    manglik: string;
    education: string;
    occupation: string;
    company: string;
    workLocation: string;
    income: string;
    fatherName: string;
    fatherOccupation: string;
    motherName: string;
    motherOccupation: string;
    brothers: string;
    sisters: string;
    nativePlace: string;
    preferencesSummary: string;
    guardianMobile: string;
    email: string;
    address: string;
  };
}

export const MESSAGES_BY_LOCALE = {
  en,
  hi,
  mr,
  ta,
  te,
  kn,
  bn,
  gu,
  pa,
  ur,
} as const;

export const EN_LABELS: BiodataLabels = en.biodata;

export function getMessagesForLanguage(code: string) {
  if (code in MESSAGES_BY_LOCALE) {
    return MESSAGES_BY_LOCALE[code as SupportedLanguageCode];
  }
  return MESSAGES_BY_LOCALE.en;
}

export function getLabelsForLanguage(code: string): BiodataLabels {
  return getMessagesForLanguage(code).biodata;
}

export function getDirectionForLanguage(code: string): "ltr" | "rtl" {
  return code === "ur" ? "rtl" : "ltr";
}
