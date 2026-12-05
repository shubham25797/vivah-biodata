"use client";

import { create } from "zustand";
import {
  applyCommunityPresetToBiodata,
  COMMUNITY_PRESETS,
  type CommunityPresetId,
} from "@/lib/presets";
import { getCommunitySampleBiodata } from "@/lib/sample-personas";
import {
  BiodataDataSchema,
  createEmptyBiodata,
  DEFAULT_TEMPLATE_STYLE,
  TemplateStyleSchema,
  type BiodataData,
  type TemplateStyleConfig,
} from "@/lib/schema";
import { getTemplateById } from "@/templates/registry";

export const STORAGE_KEY = "vivahbiodata:draft:v1";
const MAX_HISTORY = 40;

interface HistorySnapshot {
  data: BiodataData;
  templateId: string;
  style: TemplateStyleConfig;
}

interface PersistedPayload {
  data: BiodataData;
  templateId: string;
  style: TemplateStyleConfig;
  language: string;
  communityPreset: CommunityPresetId | null;
  updatedAt: number;
}

interface HydrateParams {
  templateParam?: string | null;
  presetParam?: string | null;
  langParam?: string | null;
}

interface BiodataStoreState {
  hydrated: boolean;
  data: BiodataData;
  templateId: string;
  style: TemplateStyleConfig;
  language: string;
  communityPreset: CommunityPresetId | null;
  lastSavedAt: number | null;
  showResumeBanner: boolean;
  past: HistorySnapshot[];
  future: HistorySnapshot[];
  lastHistoryPushAt: number;

  // Lifecycle
  hydrateFromStorage: (params?: HydrateParams) => void;
  dismissResumeBanner: () => void;

  // Mutations
  setData: (next: BiodataData, options?: { discrete?: boolean }) => void;
  selectTemplate: (templateId: string, applyDefaultStyle?: boolean) => void;
  updateStyle: (partial: Partial<TemplateStyleConfig>) => void;
  setLanguage: (lang: string) => void;
  applyCommunityPreset: (presetId: CommunityPresetId) => void;
  loadSampleData: () => void;
  resetForm: () => void;
  clearAllData: () => void;

  // History
  undo: () => void;
  redo: () => void;
}

function saveToLocalStorage(payload: PersistedPayload) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function removeFromLocalStorage() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

function isValidPreset(val?: string | null): val is CommunityPresetId {
  return Boolean(val && val in COMMUNITY_PRESETS);
}

function hasMeaningfulContent(data: BiodataData): boolean {
  return Boolean(
    data.personal.fullName.value.trim() ||
      data.personal.dob.value.trim() ||
      data.career.education.value.trim() ||
      data.career.occupation.value.trim() ||
      data.family.fatherName.value.trim() ||
      data.contact.guardianMobile.value.trim() ||
      data.header.photo.dataUrl
  );
}

export const useBiodataStore = create<BiodataStoreState>((set, get) => ({
  hydrated: false,
  data: createEmptyBiodata(),
  templateId: "rajwadi-zari",
  style: DEFAULT_TEMPLATE_STYLE,
  language: "en",
  communityPreset: null,
  lastSavedAt: null,
  showResumeBanner: false,
  past: [],
  future: [],
  lastHistoryPushAt: 0,

  hydrateFromStorage: (params) => {
    if (typeof window === "undefined") return;

    let restored: PersistedPayload | null = null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const validData = BiodataDataSchema.safeParse(parsed?.data);
        const validStyle = TemplateStyleSchema.safeParse(parsed?.style);
        if (validData.success) {
          restored = {
            data: validData.data,
            templateId:
              typeof parsed.templateId === "string"
                ? parsed.templateId
                : "rajwadi-zari",
            style: validStyle.success
              ? validStyle.data
              : getTemplateById(parsed.templateId || "rajwadi-zari")
                  .defaultStyle,
            language:
              typeof parsed.language === "string" ? parsed.language : "en",
            communityPreset: isValidPreset(parsed.communityPreset)
              ? parsed.communityPreset
              : null,
            updatedAt:
              typeof parsed.updatedAt === "number"
                ? parsed.updatedAt
                : Date.now(),
          };
        }
      }
    } catch {
      restored = null;
    }

    const templateParam = params?.templateParam;
    const presetParam = isValidPreset(params?.presetParam)
      ? params?.presetParam
      : null;
    const langParam = params?.langParam || null;

    if (restored) {
      let nextData = restored.data;
      let nextTemplateId = restored.templateId;
      let nextStyle = restored.style;
      let nextPreset = restored.communityPreset;
      const nextLang = langParam || restored.language;

      if (presetParam) {
        nextPreset = presetParam;
        nextData = applyCommunityPresetToBiodata(nextData, presetParam);
        const presetTpl = getTemplateById(
          templateParam || COMMUNITY_PRESETS[presetParam].recommendedTemplateId
        );
        nextTemplateId = presetTpl.id;
        nextStyle = { ...presetTpl.defaultStyle };
      } else if (templateParam) {
        const requestedTpl = getTemplateById(templateParam);
        nextTemplateId = requestedTpl.id;
        nextStyle = { ...requestedTpl.defaultStyle };
      }

      set({
        hydrated: true,
        data: nextData,
        templateId: nextTemplateId,
        style: nextStyle,
        language: nextLang,
        communityPreset: nextPreset,
        lastSavedAt: restored.updatedAt,
        showResumeBanner: !presetParam && hasMeaningfulContent(restored.data),
      });
    } else {
      let baseData = createEmptyBiodata();
      let initialTplId = templateParam || "rajwadi-zari";
      let initialPreset: CommunityPresetId | null = null;

      if (presetParam) {
        initialPreset = presetParam;
        baseData = applyCommunityPresetToBiodata(baseData, presetParam);
        if (!templateParam) {
          initialTplId = COMMUNITY_PRESETS[presetParam].recommendedTemplateId;
        }
      }

      const tpl = getTemplateById(initialTplId);
      set({
        hydrated: true,
        data: baseData,
        templateId: tpl.id,
        style: { ...tpl.defaultStyle },
        language: langParam || "en",
        communityPreset: initialPreset,
      });
    }
  },

  dismissResumeBanner: () => set({ showResumeBanner: false }),

  setData: (next, options) => {
    const state = get();
    const now = Date.now();
    const shouldPushSnapshot =
      options?.discrete || now - state.lastHistoryPushAt > 950;

    const currentSnapshot: HistorySnapshot = {
      data: state.data,
      templateId: state.templateId,
      style: state.style,
    };

    const nextPast = shouldPushSnapshot
      ? [...state.past.slice(-(MAX_HISTORY - 1)), currentSnapshot]
      : state.past;

    saveToLocalStorage({
      data: next,
      templateId: state.templateId,
      style: state.style,
      language: state.language,
      communityPreset: state.communityPreset,
      updatedAt: now,
    });

    set({
      data: next,
      past: nextPast,
      future: [],
      lastSavedAt: now,
      lastHistoryPushAt: shouldPushSnapshot ? now : state.lastHistoryPushAt,
    });
  },

  selectTemplate: (templateId, applyDefaultStyle = true) => {
    const state = get();
    const tpl = getTemplateById(templateId);
    const now = Date.now();
    const nextStyle = applyDefaultStyle
      ? {
          ...tpl.defaultStyle,
          fitToOnePage: state.style.fitToOnePage,
        }
      : state.style;

    const snapshot: HistorySnapshot = {
      data: state.data,
      templateId: state.templateId,
      style: state.style,
    };

    saveToLocalStorage({
      data: state.data,
      templateId: tpl.id,
      style: nextStyle,
      language: state.language,
      communityPreset: state.communityPreset,
      updatedAt: now,
    });

    set({
      templateId: tpl.id,
      style: nextStyle,
      past: [...state.past.slice(-(MAX_HISTORY - 1)), snapshot],
      future: [],
      lastSavedAt: now,
      lastHistoryPushAt: now,
    });
  },

  updateStyle: (partial) => {
    const state = get();
    const now = Date.now();
    const nextStyle = { ...state.style, ...partial };
    const snapshot: HistorySnapshot = {
      data: state.data,
      templateId: state.templateId,
      style: state.style,
    };

    saveToLocalStorage({
      data: state.data,
      templateId: state.templateId,
      style: nextStyle,
      language: state.language,
      communityPreset: state.communityPreset,
      updatedAt: now,
    });

    set({
      style: nextStyle,
      past: [...state.past.slice(-(MAX_HISTORY - 1)), snapshot],
      future: [],
      lastSavedAt: now,
      lastHistoryPushAt: now,
    });
  },

  setLanguage: (lang) => {
    const state = get();
    const now = Date.now();
    if (!state.hydrated && typeof window !== "undefined") {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          window.localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ ...parsed, language: lang, updatedAt: now })
          );
          set({ language: lang, lastSavedAt: now });
          return;
        }
      } catch {
        // Fall through to standard save
      }
    }
    saveToLocalStorage({
      data: state.data,
      templateId: state.templateId,
      style: state.style,
      language: lang,
      communityPreset: state.communityPreset,
      updatedAt: now,
    });
    set({ language: lang, lastSavedAt: now });
  },

  applyCommunityPreset: (presetId) => {
    const state = get();
    const now = Date.now();
    const nextData = applyCommunityPresetToBiodata(state.data, presetId);
    const recommendedTpl = getTemplateById(
      COMMUNITY_PRESETS[presetId].recommendedTemplateId
    );
    const nextStyle = {
      ...recommendedTpl.defaultStyle,
      fitToOnePage: state.style.fitToOnePage,
    };

    const snapshot: HistorySnapshot = {
      data: state.data,
      templateId: state.templateId,
      style: state.style,
    };

    saveToLocalStorage({
      data: nextData,
      templateId: recommendedTpl.id,
      style: nextStyle,
      language: state.language,
      communityPreset: presetId,
      updatedAt: now,
    });

    set({
      data: nextData,
      templateId: recommendedTpl.id,
      style: nextStyle,
      communityPreset: presetId,
      past: [...state.past.slice(-(MAX_HISTORY - 1)), snapshot],
      future: [],
      lastSavedAt: now,
      lastHistoryPushAt: now,
    });
  },

  loadSampleData: () => {
    const state = get();
    const now = Date.now();
    const sample = getCommunitySampleBiodata(
      state.communityPreset,
      state.style.accentColor,
      state.style.secondaryColor
    );
    if (state.data.header.photo.dataUrl) {
      sample.header.photo.dataUrl = state.data.header.photo.dataUrl;
    }

    const snapshot: HistorySnapshot = {
      data: state.data,
      templateId: state.templateId,
      style: state.style,
    };

    saveToLocalStorage({
      data: sample,
      templateId: state.templateId,
      style: state.style,
      language: state.language,
      communityPreset: state.communityPreset,
      updatedAt: now,
    });

    set({
      data: sample,
      past: [...state.past.slice(-(MAX_HISTORY - 1)), snapshot],
      future: [],
      lastSavedAt: now,
      lastHistoryPushAt: now,
      showResumeBanner: false,
    });
  },

  resetForm: () => {
    const state = get();
    const now = Date.now();
    const empty = createEmptyBiodata();
    const snapshot: HistorySnapshot = {
      data: state.data,
      templateId: state.templateId,
      style: state.style,
    };

    saveToLocalStorage({
      data: empty,
      templateId: state.templateId,
      style: state.style,
      language: state.language,
      communityPreset: null,
      updatedAt: now,
    });

    set({
      data: empty,
      communityPreset: null,
      past: [...state.past.slice(-(MAX_HISTORY - 1)), snapshot],
      future: [],
      lastSavedAt: now,
      lastHistoryPushAt: now,
      showResumeBanner: false,
    });
  },

  clearAllData: () => {
    removeFromLocalStorage();
    const tpl = getTemplateById("rajwadi-zari");
    set({
      data: createEmptyBiodata(),
      templateId: tpl.id,
      style: { ...tpl.defaultStyle },
      language: "en",
      communityPreset: null,
      lastSavedAt: null,
      showResumeBanner: false,
      past: [],
      future: [],
      lastHistoryPushAt: 0,
    });
  },

  undo: () => {
    const state = get();
    if (state.past.length === 0) return;
    const previous = state.past[state.past.length - 1];
    const nextPast = state.past.slice(0, -1);
    const currentSnapshot: HistorySnapshot = {
      data: state.data,
      templateId: state.templateId,
      style: state.style,
    };
    const now = Date.now();

    saveToLocalStorage({
      data: previous.data,
      templateId: previous.templateId,
      style: previous.style,
      language: state.language,
      communityPreset: state.communityPreset,
      updatedAt: now,
    });

    set({
      data: previous.data,
      templateId: previous.templateId,
      style: previous.style,
      past: nextPast,
      future: [currentSnapshot, ...state.future].slice(0, MAX_HISTORY),
      lastSavedAt: now,
    });
  },

  redo: () => {
    const state = get();
    if (state.future.length === 0) return;
    const next = state.future[0];
    const nextFuture = state.future.slice(1);
    const currentSnapshot: HistorySnapshot = {
      data: state.data,
      templateId: state.templateId,
      style: state.style,
    };
    const now = Date.now();

    saveToLocalStorage({
      data: next.data,
      templateId: next.templateId,
      style: next.style,
      language: state.language,
      communityPreset: state.communityPreset,
      updatedAt: now,
    });

    set({
      data: next.data,
      templateId: next.templateId,
      style: next.style,
      past: [...state.past, currentSnapshot].slice(-MAX_HISTORY),
      future: nextFuture,
      lastSavedAt: now,
    });
  },
}));
