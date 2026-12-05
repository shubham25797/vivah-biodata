"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import {
  CheckCircle2,
  Download,
  FileImage,
  FileText,
  Loader2,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  exportBiodataFile,
  shareBiodataOnWhatsApp,
} from "@/lib/export";
import type { ExportFormat } from "@/lib/payment-gate";

interface ExportPanelProps {
  getExportElement: () => HTMLElement | null;
  templateId: string;
  candidateName: string;
  paperColor: string;
}

export function ExportPanel({
  getExportElement,
  templateId,
  candidateName,
  paperColor,
}: ExportPanelProps) {
  const tUi = useTranslations("ui");
  const [busyAction, setBusyAction] = React.useState<
    null | ExportFormat | "whatsapp"
  >(null);
  const [statusMessage, setStatusMessage] = React.useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleDownload = async (format: ExportFormat) => {
    const el = getExportElement();
    if (!el) {
      setStatusMessage({
        type: "error",
        text: "Preview canvas is still preparing — please try again in a moment.",
      });
      return;
    }

    setBusyAction(format);
    setStatusMessage(null);
    try {
      const res = await exportBiodataFile({
        element: el,
        format,
        templateId,
        candidateName,
        paperColor,
      });
      setStatusMessage({
        type: "success",
        text: `Downloaded ${res.filename} (300 DPI, zero watermark)`,
      });
    } catch (err) {
      setStatusMessage({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Export failed. Please try again.",
      });
    } finally {
      setBusyAction(null);
    }
  };

  const handleWhatsAppShare = async () => {
    const el = getExportElement();
    if (!el) return;

    setBusyAction("whatsapp");
    setStatusMessage(null);
    try {
      const res = await shareBiodataOnWhatsApp({
        element: el,
        templateId,
        candidateName,
        paperColor,
      });
      setStatusMessage({
        type: "success",
        text:
          res.mode === "native-share"
            ? "Shared high-resolution biodata!"
            : `Saved ${res.filename} & opened WhatsApp — attach the downloaded image.`,
      });
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        setBusyAction(null);
        return;
      }
      setStatusMessage({
        type: "error",
        text: "Could not share right now — please download PDF or PNG directly.",
      });
    } finally {
      setBusyAction(null);
    }
  };

  const isBusy = busyAction !== null;

  return (
    <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-heirloom space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-serif text-lg font-bold text-foreground">
          {tUi("exportHeading")}
        </h2>
        <span className="rounded-full bg-emerald-soft px-2.5 py-0.5 text-[11px] font-semibold text-emerald">
          300 DPI A4
        </span>
      </div>

      {/* Primary Download PDF + Secondary PNG/JPG + WhatsApp */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <Button
          type="button"
          size="default"
          disabled={isBusy}
          onClick={() => handleDownload("pdf")}
          className="sm:col-span-2"
        >
          {busyAction === "pdf" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Preparing Print-Ready A4 PDF...</span>
            </>
          ) : (
            <>
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{tUi("downloadPdf")}</span>
            </>
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isBusy}
          onClick={() => handleDownload("png")}
        >
          {busyAction === "png" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <FileImage className="h-4 w-4 text-primary" aria-hidden="true" />
          )}
          <span>{tUi("downloadPng")}</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isBusy}
          onClick={() => handleDownload("jpg")}
        >
          {busyAction === "jpg" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Download className="h-4 w-4 text-gold" aria-hidden="true" />
          )}
          <span>{tUi("downloadJpg")}</span>
        </Button>

        <Button
          type="button"
          variant="emerald"
          size="default"
          disabled={isBusy}
          onClick={handleWhatsAppShare}
          className="sm:col-span-2"
        >
          {busyAction === "whatsapp" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Preparing Image for WhatsApp...</span>
            </>
          ) : (
            <>
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>{tUi("shareWhatsapp")}</span>
            </>
          )}
        </Button>
      </div>

      {/* Status Feedback */}
      {statusMessage && (
        <div
          role={statusMessage.type === "error" ? "alert" : "status"}
          className={
            statusMessage.type === "success"
              ? "flex items-center gap-2 rounded-xl border border-emerald/30 bg-emerald-soft px-3 py-2 text-xs font-semibold text-emerald"
              : "rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-semibold text-destructive"
          }
        >
          {statusMessage.type === "success" && (
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Privacy Note Near Download Button */}
      <p className="flex items-start gap-1.5 pt-0.5 text-[11.5px] leading-snug text-muted-foreground">
        <ShieldCheck
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald"
          aria-hidden="true"
        />
        <span>{tUi("privacyShort")}</span>
      </p>
    </div>
  );
}
