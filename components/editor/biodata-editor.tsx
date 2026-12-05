"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FilePenLine,
  HeartHandshake,
  Phone,
  SlidersHorizontal,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { A4PreviewStage } from "@/components/editor/a4-preview-stage";
import { CommunityPresetBar } from "@/components/editor/community-preset-bar";
import { CustomFieldsManager } from "@/components/editor/custom-fields-manager";
import { CustomizationStudio } from "@/components/editor/customization-studio";
import { EditorToolbar } from "@/components/editor/editor-toolbar";
import { ExportPanel } from "@/components/editor/export-panel";
import { ToggleFieldRow } from "@/components/editor/field-row";
import { PhotoManager } from "@/components/editor/photo-cropper-dialog";
import { TemplateQuickPicker } from "@/components/editor/template-quick-picker";
import { SacredSymbol, type SacredSymbolId } from "@/templates/motifs/symbols";
import { getTemplateById } from "@/templates/registry";
import {
  A4_HEIGHT_PX,
  A4_WIDTH_PX,
  calculateFitMetrics,
} from "@/lib/fit-to-page";
import {
  getDirectionForLanguage,
  getLabelsForLanguage,
} from "@/lib/labels";
import {
  BiodataDataSchema,
  getOverallProgress,
  getSectionProgress,
  type BiodataData,
  type CustomField,
  type FieldValue,
  type SectionKey,
} from "@/lib/schema";
import { useBiodataStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const SYMBOL_OPTIONS: { id: SacredSymbolId; label: string }[] = [
  { id: "ganesh", label: "Ganesh" },
  { id: "om", label: "Om" },
  { id: "kalash", label: "Lotus" },
  { id: "crescent", label: "Crescent" },
  { id: "cross", label: "Cross" },
  { id: "khanda", label: "Ik Onkar" },
  { id: "jain", label: "Jain" },
  { id: "dharma", label: "Dharma" },
  { id: "none", label: "None" },
];

const MANTRA_SUGGESTIONS = [
  "|| Shree Ganeshay Namah ||",
  "|| Om Namah Shivaya ||",
  "Bismillahir Rahmanir Rahim",
  "Praise Be to God",
  "|| Jai Jinendra ||",
  "Ik Onkar Satnam Waheguru",
  "Namo Buddhaya",
];

const HEIGHT_SUGGESTIONS = [
  "4' 11\" (150 cm)",
  "5' 0\" (152 cm)",
  "5' 1\" (155 cm)",
  "5' 2\" (157 cm)",
  "5' 3\" (160 cm)",
  "5' 4\" (163 cm)",
  "5' 5\" (165 cm)",
  "5' 6\" (168 cm)",
  "5' 7\" (170 cm)",
  "5' 8\" (173 cm)",
  "5' 9\" (175 cm)",
  "5' 10\" (178 cm)",
  "5' 11\" (180 cm)",
  "6' 0\" (183 cm)",
  "6' 1\" (185 cm)",
  "6' 2\" (188 cm)",
];

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const RASHI_OPTIONS = [
  "Mesh (Aries)",
  "Vrishabh (Taurus)",
  "Mithun (Gemini)",
  "Karka (Cancer)",
  "Simha (Leo)",
  "Kanya (Virgo)",
  "Tula (Libra)",
  "Vrishchik (Scorpio)",
  "Dhanu (Sagittarius)",
  "Makar (Capricorn)",
  "Kumbh (Aquarius)",
  "Meen (Pisces)",
];
const MANGLIK_OPTIONS = [
  "Non-Manglik",
  "Manglik",
  "Anshik (Partial) Manglik",
  "Doesn't Matter",
];
const MARITAL_OPTIONS = [
  "Never Married",
  "Divorced",
  "Widowed",
  "Awaiting Divorce",
];
const LANGUAGES_SPOKEN = [
  "Hindi",
  "Marathi",
  "Tamil",
  "Telugu",
  "Kannada",
  "Bengali",
  "Gujarati",
  "Punjabi",
  "Malayalam",
  "Urdu",
  "Odia",
  "Assamese",
  "English",
];

const SECTION_KEYS: SectionKey[] = [
  "header",
  "personal",
  "career",
  "family",
  "preferences",
  "contact",
];

export function BiodataEditor() {
  const searchParams = useSearchParams();
  const templateParam = searchParams.get("template");
  const presetParam = searchParams.get("preset");
  const langParam = searchParams.get("lang");

  const tUi = useTranslations("ui");
  const tSec = useTranslations("biodata.sections");
  const tField = useTranslations("biodata.fields");

  const {
    hydrated,
    data,
    templateId,
    style,
    language,
    communityPreset,
    lastSavedAt,
    showResumeBanner,
    past,
    future,
    hydrateFromStorage,
    dismissResumeBanner,
    setData,
    selectTemplate,
    updateStyle,
    applyCommunityPreset,
    loadSampleData,
    resetForm,
    clearAllData,
    undo,
    redo,
  } = useBiodataStore();

  const [editorTab, setEditorTab] = React.useState<"form" | "studio">("form");
  const [openSections, setOpenSections] = React.useState<string[]>([
    "header",
    "personal",
  ]);
  const [mobileStepIndex, setMobileStepIndex] = React.useState(0);
  const [mobilePreviewOpen, setMobilePreviewOpen] = React.useState(false);

  const unscaledExportRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    hydrateFromStorage({
      templateParam,
      presetParam,
      langParam,
    });
  }, [hydrateFromStorage, templateParam, presetParam, langParam]);

  const {
    reset: syncFormWithStore,
    trigger,
    formState: { errors },
  } = useForm<BiodataData>({
    resolver: zodResolver(BiodataDataSchema),
    defaultValues: data,
    mode: "onChange",
  });

  React.useEffect(() => {
    syncFormWithStore(data);
    void trigger();
  }, [data, syncFormWithStore, trigger]);

  const updateField = <
    S extends Exclude<SectionKey, "header">,
    K extends keyof BiodataData[S],
  >(
    section: S,
    fieldKey: K,
    patch: Partial<FieldValue>,
    discrete = false
  ) => {
    const currentField = data[section][fieldKey] as unknown as FieldValue;
    const nextData: BiodataData = {
      ...data,
      [section]: {
        ...data[section],
        [fieldKey]: {
          ...currentField,
          ...patch,
        },
      },
    };
    setData(nextData, { discrete });
  };

  const updateCustomFields = (
    section: Exclude<SectionKey, "header">,
    customFields: CustomField[]
  ) => {
    const nextData: BiodataData = {
      ...data,
      [section]: {
        ...data[section],
        customFields,
      },
    };
    setData(nextData, { discrete: true });
  };

  const toggleSectionVisibility = (
    section: Exclude<SectionKey, "header">,
    sectionVisible: boolean
  ) => {
    setData(
      {
        ...data,
        [section]: {
          ...data[section],
          sectionVisible,
        },
      },
      { discrete: true }
    );
  };

  const handleMobileStepSelect = (idx: number) => {
    const clamped = Math.max(0, Math.min(SECTION_KEYS.length - 1, idx));
    setMobileStepIndex(clamped);
    setEditorTab("form");
    const key = SECTION_KEYS[clamped];
    setOpenSections((prev) => (prev.includes(key) ? prev : [...prev, key]));
    const el = document.getElementById(`editor-section-${key}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const overallProgress = getOverallProgress(data);
  const activeTemplate = getTemplateById(templateId);
  const ActiveTemplateComponent = activeTemplate.Component;
  const activeLabels = getLabelsForLanguage(language);
  const activeDir = getDirectionForLanguage(language);
  const exportFit = calculateFitMetrics(data, style);
  const candidateName = data.personal.fullName.value;

  const stepLabels: Record<SectionKey, string> = {
    header: tUi("headerSection"),
    personal: tSec("personal"),
    career: tSec("career"),
    family: tSec("family"),
    preferences: tSec("preferences"),
    contact: tSec("contact"),
  };

  if (!hydrated) {
    return (
      <div className="container py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-20 animate-pulse rounded-2xl bg-surface" />
            <div className="h-44 animate-pulse rounded-2xl bg-surface" />
            <div className="h-96 animate-pulse rounded-2xl bg-surface" />
          </div>
          <div className="hidden lg:col-span-5 lg:block">
            <div className="aspect-[210/297] animate-pulse rounded-2xl bg-surface" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-28 pt-6 lg:pb-16">
      {/* Off-screen exact 794x1123px unscaled A4 render surface for 300-DPI export */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: "-10000px",
          top: 0,
          width: `${A4_WIDTH_PX}px`,
          height: `${A4_HEIGHT_PX}px`,
          pointerEvents: "none",
          zIndex: -10,
          overflow: "hidden",
        }}
      >
        <div
          ref={unscaledExportRef}
          data-testid="biodata-export-canvas"
          style={{
            width: `${A4_WIDTH_PX}px`,
            height: `${A4_HEIGHT_PX}px`,
            backgroundColor: style.paperColor,
          }}
        >
          <ActiveTemplateComponent
            data={data}
            style={style}
            labels={activeLabels}
            dir={activeDir}
            fit={exportFit}
          />
        </div>
      </div>

      <div className="container space-y-5">
        {/* Top Toolbar */}
        <EditorToolbar
          overallProgress={overallProgress}
          canUndo={past.length > 0}
          canRedo={future.length > 0}
          lastSavedAt={lastSavedAt}
          showResumeBanner={showResumeBanner}
          onUndo={undo}
          onRedo={redo}
          onLoadSample={loadSampleData}
          onResetForm={resetForm}
          onClearAllData={clearAllData}
          onDismissResumeBanner={dismissResumeBanner}
        />

        {/* Community Presets + 10-Language Selector */}
        <CommunityPresetBar
          activePreset={communityPreset}
          onSelectPreset={applyCommunityPreset}
        />

        {/* Main Split Layout */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* LEFT PANE */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <Tabs
              value={editorTab}
              onValueChange={(v) => setEditorTab(v as "form" | "studio")}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="form" className="gap-2">
                  <FilePenLine className="h-4 w-4" aria-hidden="true" />
                  <span>{tUi("tabForm")}</span>
                </TabsTrigger>
                <TabsTrigger value="studio" className="gap-2">
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  <span>{tUi("tabStudio")}</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="form" className="space-y-5 pt-2">
                {/* Mobile Horizontal Section Stepper */}
                <nav
                  aria-label="Form sections stepper"
                  className="flex items-center gap-2 overflow-x-auto pb-1 lg:hidden"
                >
                  {SECTION_KEYS.map((key, idx) => {
                    const prog = getSectionProgress(data, key);
                    const active = mobileStepIndex === idx;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleMobileStepSelect(idx)}
                        className={cn(
                          "flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors",
                          active
                            ? "border-primary bg-primary text-primary-foreground shadow-sm"
                            : "border-border bg-card text-foreground"
                        )}
                      >
                        <span>
                          {idx + 1}. {stepLabels[key]}
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-1.5 py-0.5 text-[10px]",
                            active
                              ? "bg-white/20 text-white"
                              : "bg-surface text-muted-foreground"
                          )}
                        >
                          {prog.filled}/{prog.total}
                        </span>
                      </button>
                    );
                  })}
                </nav>

                <TemplateQuickPicker
                  selectedTemplateId={templateId}
                  style={style}
                  onSelectTemplate={(id) => selectTemplate(id, true)}
                  onUpdateStyle={updateStyle}
                  onOpenStudio={() => setEditorTab("studio")}
                />

                <Accordion
                  type="multiple"
                  value={openSections}
                  onValueChange={setOpenSections}
                  className="space-y-4"
                >
                  {/* 1. HEADER, MANTRA & PHOTO */}
                  <AccordionItem
                    id="editor-section-header"
                    value="header"
                    className="scroll-mt-24"
                  >
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex flex-1 flex-wrap items-center justify-between gap-2 pr-2">
                        <span className="flex items-center gap-2.5 font-serif text-xl font-bold">
                          <Sparkles
                            className="h-5 w-5 text-gold"
                            aria-hidden="true"
                          />
                          1. {tUi("headerSection")}
                        </span>
                        <Badge variant="surface">
                          {getSectionProgress(data, "header").filled} of{" "}
                          {getSectionProgress(data, "header").total} filled
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-5 pt-2">
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold">
                          {tUi("symbolLabel")}
                        </Label>
                        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                          {SYMBOL_OPTIONS.map((opt) => {
                            const selected = data.header.symbol === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() =>
                                  setData(
                                    {
                                      ...data,
                                      header: { ...data.header, symbol: opt.id },
                                    },
                                    { discrete: true }
                                  )
                                }
                                aria-pressed={selected}
                                className={cn(
                                  "flex min-h-[58px] flex-col items-center justify-center gap-1 rounded-xl border p-2 text-xs font-medium transition-all",
                                  selected
                                    ? "border-primary bg-primary/10 text-primary font-semibold ring-1 ring-primary/30"
                                    : "border-border/80 bg-background text-muted-foreground hover:border-gold/50 hover:text-foreground"
                                )}
                              >
                                {opt.id === "none" ? (
                                  <span className="text-xs font-semibold">
                                    None
                                  </span>
                                ) : (
                                  <>
                                    <SacredSymbol
                                      symbol={opt.id}
                                      className="h-5 w-5"
                                    />
                                    <span>{opt.label}</span>
                                  </>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <ToggleFieldRow
                          id="header-mantra"
                          label={tUi("mantraLabel")}
                          value={data.header.mantra.value}
                          visible={data.header.mantra.visible}
                          placeholder="e.g. || Shree Ganeshay Namah ||"
                          suggestions={MANTRA_SUGGESTIONS}
                          error={errors.header?.mantra?.value?.message}
                          onValueChange={(val) =>
                            setData({
                              ...data,
                              header: {
                                ...data.header,
                                mantra: { ...data.header.mantra, value: val },
                              },
                            })
                          }
                          onVisibilityChange={(vis) =>
                            setData(
                              {
                                ...data,
                                header: {
                                  ...data.header,
                                  mantra: {
                                    ...data.header.mantra,
                                    visible: vis,
                                  },
                                },
                              },
                              { discrete: true }
                            )
                          }
                        />

                        <ToggleFieldRow
                          id="header-heading"
                          label={tUi("headingLabel")}
                          value={data.header.heading.value}
                          visible={data.header.heading.visible}
                          placeholder="e.g. BIODATA"
                          suggestions={[
                            "BIODATA",
                            "MARRIAGE BIODATA",
                            "NIKAH BIODATA",
                            "बायोडाटा",
                            "परिचय पत्र",
                          ]}
                          error={errors.header?.heading?.value?.message}
                          onValueChange={(val) =>
                            setData({
                              ...data,
                              header: {
                                ...data.header,
                                heading: { ...data.header.heading, value: val },
                              },
                            })
                          }
                          onVisibilityChange={(vis) =>
                            setData(
                              {
                                ...data,
                                header: {
                                  ...data.header,
                                  heading: {
                                    ...data.header.heading,
                                    visible: vis,
                                  },
                                },
                              },
                              { discrete: true }
                            )
                          }
                        />
                      </div>

                      {activeTemplate.supportsPhoto ? (
                        <PhotoManager
                          dataUrl={data.header.photo.dataUrl}
                          visible={data.header.photo.visible}
                          shape={data.header.photo.shape}
                          onChange={(nextPhoto) =>
                            setData(
                              {
                                ...data,
                                header: {
                                  ...data.header,
                                  photo: nextPhoto,
                                },
                              },
                              { discrete: true }
                            )
                          }
                        />
                      ) : (
                        <div className="rounded-xl border border-gold/40 bg-gold-soft/50 p-3.5 text-xs text-muted-foreground">
                          <strong>{activeTemplate.name}</strong> is a formal
                          text-only layout crafted without a portrait photo.
                        </div>
                      )}
                    </AccordionContent>
                  </AccordionItem>

                  {/* 2. PERSONAL DETAILS */}
                  <AccordionItem
                    id="editor-section-personal"
                    value="personal"
                    className="scroll-mt-24"
                  >
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex flex-1 flex-wrap items-center justify-between gap-2 pr-2">
                        <span className="flex items-center gap-2.5 font-serif text-xl font-bold">
                          <User
                            className="h-5 w-5 text-primary"
                            aria-hidden="true"
                          />
                          2. {tSec("personal")}
                        </span>
                        <Badge variant="surface">
                          {getSectionProgress(data, "personal").filled} of{" "}
                          {getSectionProgress(data, "personal").total} filled
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-2">
                      <div className="flex items-center justify-between rounded-xl bg-surface/60 px-3.5 py-2">
                        <span className="text-xs text-muted-foreground">
                          Toggle any individual field off if your family prefers
                          not to include it.
                        </span>
                        <div className="flex items-center gap-2">
                          <Label
                            htmlFor="personal-sec-switch"
                            className="text-xs font-semibold"
                          >
                            Show Section
                          </Label>
                          <Switch
                            id="personal-sec-switch"
                            checked={data.personal.sectionVisible}
                            onCheckedChange={(c) =>
                              toggleSectionVisibility("personal", c)
                            }
                          />
                        </div>
                      </div>

                      {data.personal.sectionVisible && (
                        <>
                          <div className="grid gap-3 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                              <ToggleFieldRow
                                id="personal-fullName"
                                label={tField("fullName")}
                                value={data.personal.fullName.value}
                                visible={data.personal.fullName.visible}
                                placeholder="e.g. Aarav Rajesh Sharma"
                                error={errors.personal?.fullName?.value?.message}
                                onValueChange={(v) =>
                                  updateField("personal", "fullName", {
                                    value: v,
                                  })
                                }
                                onVisibilityChange={(vis) =>
                                  updateField(
                                    "personal",
                                    "fullName",
                                    { visible: vis },
                                    true
                                  )
                                }
                              />
                            </div>

                            <ToggleFieldRow
                              id="personal-dob"
                              label={tField("dob")}
                              value={data.personal.dob.value}
                              visible={data.personal.dob.visible}
                              placeholder="e.g. 14 August 1998"
                              onValueChange={(v) =>
                                updateField("personal", "dob", { value: v })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "personal",
                                  "dob",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="personal-birthTime"
                              label={tField("birthTime")}
                              value={data.personal.birthTime.value}
                              visible={data.personal.birthTime.visible}
                              placeholder="e.g. 09:35 AM"
                              onValueChange={(v) =>
                                updateField("personal", "birthTime", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "personal",
                                  "birthTime",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="personal-birthPlace"
                              label={tField("birthPlace")}
                              value={data.personal.birthPlace.value}
                              visible={data.personal.birthPlace.visible}
                              placeholder="e.g. Jaipur, Rajasthan"
                              onValueChange={(v) =>
                                updateField("personal", "birthPlace", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "personal",
                                  "birthPlace",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="personal-height"
                              label={tField("height")}
                              value={data.personal.height.value}
                              visible={data.personal.height.visible}
                              placeholder="e.g. 5' 10&quot; (178 cm)"
                              suggestions={HEIGHT_SUGGESTIONS}
                              onValueChange={(v) =>
                                updateField("personal", "height", { value: v })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "personal",
                                  "height",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="personal-maritalStatus"
                              label={tField("maritalStatus")}
                              value={data.personal.maritalStatus.value}
                              visible={data.personal.maritalStatus.visible}
                              placeholder="e.g. Never Married"
                              suggestions={MARITAL_OPTIONS}
                              onValueChange={(v) =>
                                updateField("personal", "maritalStatus", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "personal",
                                  "maritalStatus",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="personal-motherTongue"
                              label={tField("motherTongue")}
                              value={data.personal.motherTongue.value}
                              visible={data.personal.motherTongue.visible}
                              placeholder="e.g. Hindi / Marathi / Tamil"
                              suggestions={LANGUAGES_SPOKEN}
                              onValueChange={(v) =>
                                updateField("personal", "motherTongue", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "personal",
                                  "motherTongue",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="personal-religion"
                              label={tField("religion")}
                              value={data.personal.religion.value}
                              visible={data.personal.religion.visible}
                              placeholder="e.g. Hindu / Islam / Christian / Sikh / Jain"
                              onValueChange={(v) =>
                                updateField("personal", "religion", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "personal",
                                  "religion",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="personal-caste"
                              label={tField("caste")}
                              value={data.personal.caste.value}
                              visible={data.personal.caste.visible}
                              placeholder="Optional — e.g. Brahmin / Sunni / Catholic"
                              onValueChange={(v) =>
                                updateField("personal", "caste", { value: v })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "personal",
                                  "caste",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="personal-gotra"
                              label={tField("gotra")}
                              value={data.personal.gotra.value}
                              visible={data.personal.gotra.visible}
                              placeholder="Optional — e.g. Bharadwaj / Kashyap"
                              onValueChange={(v) =>
                                updateField("personal", "gotra", { value: v })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "personal",
                                  "gotra",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="personal-rashi"
                              label={tField("rashi")}
                              value={data.personal.rashi.value}
                              visible={data.personal.rashi.visible}
                              placeholder="e.g. Mesh (Aries)"
                              suggestions={RASHI_OPTIONS}
                              onValueChange={(v) =>
                                updateField("personal", "rashi", { value: v })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "personal",
                                  "rashi",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="personal-nakshatra"
                              label={tField("nakshatra")}
                              value={data.personal.nakshatra.value}
                              visible={data.personal.nakshatra.visible}
                              placeholder="e.g. Ashwini / Rohini"
                              onValueChange={(v) =>
                                updateField("personal", "nakshatra", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "personal",
                                  "nakshatra",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="personal-manglik"
                              label={tField("manglik")}
                              value={data.personal.manglik.value}
                              visible={data.personal.manglik.visible}
                              placeholder="e.g. Non-Manglik"
                              suggestions={MANGLIK_OPTIONS}
                              onValueChange={(v) =>
                                updateField("personal", "manglik", { value: v })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "personal",
                                  "manglik",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="personal-bloodGroup"
                              label={tField("bloodGroup")}
                              value={data.personal.bloodGroup.value}
                              visible={data.personal.bloodGroup.visible}
                              placeholder="e.g. B+ / O+"
                              suggestions={BLOOD_GROUPS}
                              onValueChange={(v) =>
                                updateField("personal", "bloodGroup", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "personal",
                                  "bloodGroup",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="personal-complexion"
                              label={tField("complexion")}
                              value={data.personal.complexion.value}
                              visible={data.personal.complexion.visible}
                              placeholder="Optional"
                              hint="Hidden by default — toggle Shown only if desired."
                              onValueChange={(v) =>
                                updateField("personal", "complexion", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "personal",
                                  "complexion",
                                  { visible: vis },
                                  true
                                )
                              }
                            />
                          </div>

                          <CustomFieldsManager
                            sectionTitle={tSec("personal")}
                            fields={data.personal.customFields}
                            onChange={(cf) =>
                              updateCustomFields("personal", cf)
                            }
                          />
                        </>
                      )}
                    </AccordionContent>
                  </AccordionItem>

                  {/* 3. EDUCATION & CAREER */}
                  <AccordionItem
                    id="editor-section-career"
                    value="career"
                    className="scroll-mt-24"
                  >
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex flex-1 flex-wrap items-center justify-between gap-2 pr-2">
                        <span className="flex items-center gap-2.5 font-serif text-xl font-bold">
                          <Briefcase
                            className="h-5 w-5 text-primary"
                            aria-hidden="true"
                          />
                          3. {tSec("career")}
                        </span>
                        <Badge variant="surface">
                          {getSectionProgress(data, "career").filled} of{" "}
                          {getSectionProgress(data, "career").total} filled
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-2">
                      <div className="flex items-center justify-between rounded-xl bg-surface/60 px-3.5 py-2">
                        <span className="text-xs text-muted-foreground">
                          Highlight qualifications, profession, and workplace.
                        </span>
                        <div className="flex items-center gap-2">
                          <Label
                            htmlFor="career-sec-switch"
                            className="text-xs font-semibold"
                          >
                            Show Section
                          </Label>
                          <Switch
                            id="career-sec-switch"
                            checked={data.career.sectionVisible}
                            onCheckedChange={(c) =>
                              toggleSectionVisibility("career", c)
                            }
                          />
                        </div>
                      </div>

                      {data.career.sectionVisible && (
                        <>
                          <div className="grid gap-3 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                              <ToggleFieldRow
                                id="career-education"
                                label={tField("education")}
                                value={data.career.education.value}
                                visible={data.career.education.visible}
                                placeholder="e.g. MBA (Finance), IIM Ahmedabad / B.Tech"
                                onValueChange={(v) =>
                                  updateField("career", "education", {
                                    value: v,
                                  })
                                }
                                onVisibilityChange={(vis) =>
                                  updateField(
                                    "career",
                                    "education",
                                    { visible: vis },
                                    true
                                  )
                                }
                              />
                            </div>

                            <ToggleFieldRow
                              id="career-occupation"
                              label={tField("occupation")}
                              value={data.career.occupation.value}
                              visible={data.career.occupation.visible}
                              placeholder="e.g. Senior Software Engineer / Doctor"
                              onValueChange={(v) =>
                                updateField("career", "occupation", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "career",
                                  "occupation",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="career-company"
                              label={tField("company")}
                              value={data.career.company.value}
                              visible={data.career.company.visible}
                              placeholder="e.g. Tata Consultancy Services"
                              onValueChange={(v) =>
                                updateField("career", "company", { value: v })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "career",
                                  "company",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="career-workLocation"
                              label={tField("workLocation")}
                              value={data.career.workLocation.value}
                              visible={data.career.workLocation.visible}
                              placeholder="e.g. Bengaluru, Karnataka"
                              onValueChange={(v) =>
                                updateField("career", "workLocation", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "career",
                                  "workLocation",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="career-income"
                              label={tField("income")}
                              value={data.career.income.value}
                              visible={data.career.income.visible}
                              placeholder="e.g. ₹24 LPA or As per discussion"
                              quickChip={{
                                label: "As per discussion",
                                value: "As per discussion",
                              }}
                              onValueChange={(v) =>
                                updateField("career", "income", { value: v })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "career",
                                  "income",
                                  { visible: vis },
                                  true
                                )
                              }
                            />
                          </div>

                          <CustomFieldsManager
                            sectionTitle={tSec("career")}
                            fields={data.career.customFields}
                            onChange={(cf) => updateCustomFields("career", cf)}
                          />
                        </>
                      )}
                    </AccordionContent>
                  </AccordionItem>

                  {/* 4. FAMILY DETAILS */}
                  <AccordionItem
                    id="editor-section-family"
                    value="family"
                    className="scroll-mt-24"
                  >
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex flex-1 flex-wrap items-center justify-between gap-2 pr-2">
                        <span className="flex items-center gap-2.5 font-serif text-xl font-bold">
                          <Users
                            className="h-5 w-5 text-primary"
                            aria-hidden="true"
                          />
                          4. {tSec("family")}
                        </span>
                        <Badge variant="surface">
                          {getSectionProgress(data, "family").filled} of{" "}
                          {getSectionProgress(data, "family").total} filled
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-2">
                      <div className="flex items-center justify-between rounded-xl bg-surface/60 px-3.5 py-2">
                        <span className="text-xs text-muted-foreground">
                          Share parents&apos; names, occupations, siblings, and
                          family roots.
                        </span>
                        <div className="flex items-center gap-2">
                          <Label
                            htmlFor="family-sec-switch"
                            className="text-xs font-semibold"
                          >
                            Show Section
                          </Label>
                          <Switch
                            id="family-sec-switch"
                            checked={data.family.sectionVisible}
                            onCheckedChange={(c) =>
                              toggleSectionVisibility("family", c)
                            }
                          />
                        </div>
                      </div>

                      {data.family.sectionVisible && (
                        <>
                          <div className="grid gap-3 sm:grid-cols-2">
                            <ToggleFieldRow
                              id="family-fatherName"
                              label={tField("fatherName")}
                              value={data.family.fatherName.value}
                              visible={data.family.fatherName.visible}
                              placeholder="e.g. Shri Rajesh Sharma"
                              onValueChange={(v) =>
                                updateField("family", "fatherName", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "family",
                                  "fatherName",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="family-fatherOccupation"
                              label={tField("fatherOccupation")}
                              value={data.family.fatherOccupation.value}
                              visible={data.family.fatherOccupation.visible}
                              placeholder="e.g. Business / Retd. Govt. Officer"
                              onValueChange={(v) =>
                                updateField("family", "fatherOccupation", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "family",
                                  "fatherOccupation",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="family-motherName"
                              label={tField("motherName")}
                              value={data.family.motherName.value}
                              visible={data.family.motherName.visible}
                              placeholder="e.g. Smt. Sunita Sharma"
                              onValueChange={(v) =>
                                updateField("family", "motherName", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "family",
                                  "motherName",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="family-motherOccupation"
                              label={tField("motherOccupation")}
                              value={data.family.motherOccupation.value}
                              visible={data.family.motherOccupation.visible}
                              placeholder="e.g. Homemaker / Teacher"
                              onValueChange={(v) =>
                                updateField("family", "motherOccupation", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "family",
                                  "motherOccupation",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="family-brothers"
                              label={tField("brothers")}
                              value={data.family.brothers.value}
                              visible={data.family.brothers.visible}
                              placeholder="e.g. 1 Elder Brother (Married) / None"
                              hint="Mention count & marital status, or hide if none."
                              onValueChange={(v) =>
                                updateField("family", "brothers", { value: v })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "family",
                                  "brothers",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="family-sisters"
                              label={tField("sisters")}
                              value={data.family.sisters.value}
                              visible={data.family.sisters.visible}
                              placeholder="e.g. 1 Younger Sister (Unmarried)"
                              hint="Mention count & marital status, or hide if none."
                              onValueChange={(v) =>
                                updateField("family", "sisters", { value: v })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "family",
                                  "sisters",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <div className="sm:col-span-2">
                              <ToggleFieldRow
                                id="family-nativePlace"
                                label={tField("nativePlace")}
                                value={data.family.nativePlace.value}
                                visible={data.family.nativePlace.visible}
                                placeholder="e.g. Jaipur, Rajasthan"
                                onValueChange={(v) =>
                                  updateField("family", "nativePlace", {
                                    value: v,
                                  })
                                }
                                onVisibilityChange={(vis) =>
                                  updateField(
                                    "family",
                                    "nativePlace",
                                    { visible: vis },
                                    true
                                  )
                                }
                              />
                            </div>
                          </div>

                          <CustomFieldsManager
                            sectionTitle={tSec("family")}
                            fields={data.family.customFields}
                            onChange={(cf) => updateCustomFields("family", cf)}
                          />
                        </>
                      )}
                    </AccordionContent>
                  </AccordionItem>

                  {/* 5. PARTNER PREFERENCES */}
                  <AccordionItem
                    id="editor-section-preferences"
                    value="preferences"
                    className="scroll-mt-24"
                  >
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex flex-1 flex-wrap items-center justify-between gap-2 pr-2">
                        <span className="flex items-center gap-2.5 font-serif text-xl font-bold">
                          <HeartHandshake
                            className="h-5 w-5 text-primary"
                            aria-hidden="true"
                          />
                          5. {tSec("preferences")}
                        </span>
                        <Badge variant="surface">
                          {getSectionProgress(data, "preferences").filled} of{" "}
                          {getSectionProgress(data, "preferences").total} filled
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-2">
                      <div className="flex items-center justify-between rounded-xl bg-surface/60 px-3.5 py-2">
                        <span className="text-xs text-muted-foreground">
                          Keep expectations warm, positive, and 2–3 lines long.
                        </span>
                        <div className="flex items-center gap-2">
                          <Label
                            htmlFor="prefs-sec-switch"
                            className="text-xs font-semibold"
                          >
                            Show Section
                          </Label>
                          <Switch
                            id="prefs-sec-switch"
                            checked={data.preferences.sectionVisible}
                            onCheckedChange={(c) =>
                              toggleSectionVisibility("preferences", c)
                            }
                          />
                        </div>
                      </div>

                      {data.preferences.sectionVisible && (
                        <>
                          <ToggleFieldRow
                            id="preferences-summary"
                            label={tField("preferencesSummary")}
                            multiline
                            value={data.preferences.summary.value}
                            visible={data.preferences.summary.visible}
                            placeholder="e.g. Seeking a well-educated, kind-hearted partner who values both career growth and family warmth."
                            quickChip={{
                              label: "Warm & balanced note",
                              value:
                                "Looking for an educated, kind-hearted, and family-oriented partner who values mutual respect and companionship.",
                            }}
                            error={errors.preferences?.summary?.value?.message}
                            onValueChange={(v) =>
                              updateField("preferences", "summary", {
                                value: v,
                              })
                            }
                            onVisibilityChange={(vis) =>
                              updateField(
                                "preferences",
                                "summary",
                                { visible: vis },
                                true
                              )
                            }
                          />

                          <CustomFieldsManager
                            sectionTitle={tSec("preferences")}
                            fields={data.preferences.customFields}
                            onChange={(cf) =>
                              updateCustomFields("preferences", cf)
                            }
                          />
                        </>
                      )}
                    </AccordionContent>
                  </AccordionItem>

                  {/* 6. CONTACT DETAILS */}
                  <AccordionItem
                    id="editor-section-contact"
                    value="contact"
                    className="scroll-mt-24"
                  >
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex flex-1 flex-wrap items-center justify-between gap-2 pr-2">
                        <span className="flex items-center gap-2.5 font-serif text-xl font-bold">
                          <Phone
                            className="h-5 w-5 text-primary"
                            aria-hidden="true"
                          />
                          6. {tSec("contact")}
                        </span>
                        <Badge variant="surface">
                          {getSectionProgress(data, "contact").filled} of{" "}
                          {getSectionProgress(data, "contact").total} filled
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-2">
                      <div className="flex items-center justify-between rounded-xl bg-surface/60 px-3.5 py-2">
                        <span className="text-xs text-muted-foreground">
                          All contact fields are optional — hide phone/address
                          if sharing broadly.
                        </span>
                        <div className="flex items-center gap-2">
                          <Label
                            htmlFor="contact-sec-switch"
                            className="text-xs font-semibold"
                          >
                            Show Section
                          </Label>
                          <Switch
                            id="contact-sec-switch"
                            checked={data.contact.sectionVisible}
                            onCheckedChange={(c) =>
                              toggleSectionVisibility("contact", c)
                            }
                          />
                        </div>
                      </div>

                      {data.contact.sectionVisible && (
                        <>
                          <div className="grid gap-3 sm:grid-cols-2">
                            <ToggleFieldRow
                              id="contact-guardianMobile"
                              label={tField("guardianMobile")}
                              value={data.contact.guardianMobile.value}
                              visible={data.contact.guardianMobile.visible}
                              placeholder="e.g. +91 98290 12345 (Father)"
                              error={
                                errors.contact?.guardianMobile?.value?.message
                              }
                              onValueChange={(v) =>
                                updateField("contact", "guardianMobile", {
                                  value: v,
                                })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "contact",
                                  "guardianMobile",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <ToggleFieldRow
                              id="contact-email"
                              label={tField("email")}
                              value={data.contact.email.value}
                              visible={data.contact.email.visible}
                              placeholder="e.g. family@example.com"
                              error={errors.contact?.email?.value?.message}
                              onValueChange={(v) =>
                                updateField("contact", "email", { value: v })
                              }
                              onVisibilityChange={(vis) =>
                                updateField(
                                  "contact",
                                  "email",
                                  { visible: vis },
                                  true
                                )
                              }
                            />

                            <div className="sm:col-span-2">
                              <ToggleFieldRow
                                id="contact-address"
                                label={tField("address")}
                                value={data.contact.address.value}
                                visible={data.contact.address.visible}
                                placeholder="e.g. Vaishali Nagar, Jaipur, Rajasthan"
                                onValueChange={(v) =>
                                  updateField("contact", "address", {
                                    value: v,
                                  })
                                }
                                onVisibilityChange={(vis) =>
                                  updateField(
                                    "contact",
                                    "address",
                                    { visible: vis },
                                    true
                                  )
                                }
                              />
                            </div>
                          </div>

                          <CustomFieldsManager
                            sectionTitle={tSec("contact")}
                            fields={data.contact.customFields}
                            onChange={(cf) => updateCustomFields("contact", cf)}
                          />
                        </>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                {/* Mobile Prev / Next Section Stepper Controls */}
                <div className="flex items-center justify-between gap-3 pt-2 lg:hidden">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={mobileStepIndex === 0}
                    onClick={() => handleMobileStepSelect(mobileStepIndex - 1)}
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={mobileStepIndex === SECTION_KEYS.length - 1}
                    onClick={() => handleMobileStepSelect(mobileStepIndex + 1)}
                  >
                    Next
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>

                <div className="pt-2 lg:hidden">
                  <ExportPanel
                    getExportElement={() => unscaledExportRef.current}
                    templateId={templateId}
                    candidateName={candidateName}
                    paperColor={style.paperColor}
                  />
                </div>
              </TabsContent>

              <TabsContent value="studio" className="pt-2">
                <CustomizationStudio
                  selectedTemplateId={templateId}
                  style={style}
                  onSelectTemplate={(id) => selectTemplate(id, true)}
                  onUpdateStyle={updateStyle}
                />
              </TabsContent>
            </Tabs>
          </div>

          {/* RIGHT PANE (Desktop): Sticky Live A4 Preview + High-DPI Export */}
          <aside
            aria-label="Live A4 biodata preview and export"
            className="hidden space-y-4 lg:col-span-5 lg:block lg:sticky lg:top-24"
          >
            <ExportPanel
              getExportElement={() => unscaledExportRef.current}
              templateId={templateId}
              candidateName={candidateName}
              paperColor={style.paperColor}
            />
            <A4PreviewStage
              data={data}
              templateId={templateId}
              style={style}
              labels={activeLabels}
              dir={activeDir}
            />
          </aside>
        </div>
      </div>

      {/* MOBILE STICKY PREVIEW & EXPORT BAR */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border/80 bg-background/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="default"
            onClick={() => setMobilePreviewOpen(true)}
          >
            <Eye className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>
              Preview ({overallProgress.filled}/{overallProgress.total})
            </span>
          </Button>
          <Button
            type="button"
            size="default"
            className="shadow-heirloom"
            onClick={() => setMobilePreviewOpen(true)}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download / Share</span>
          </Button>
        </div>
      </div>

      {/* MOBILE PREVIEW & EXPORT SHEET */}
      <Dialog open={mobilePreviewOpen} onOpenChange={setMobilePreviewOpen}>
        <DialogContent className="max-h-[92vh] max-w-2xl overflow-y-auto p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle>Preview &amp; Download Biodata</DialogTitle>
            <DialogDescription>
              Print-ready A4 sheet — zero watermark, 100% private.
            </DialogDescription>
          </DialogHeader>
          <div className="min-w-0 space-y-4">
            <A4PreviewStage
              data={data}
              templateId={templateId}
              style={style}
              labels={activeLabels}
              dir={activeDir}
              maxFitHeightPx={380}
            />
            <ExportPanel
              getExportElement={() => unscaledExportRef.current}
              templateId={templateId}
              candidateName={candidateName}
              paperColor={style.paperColor}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
