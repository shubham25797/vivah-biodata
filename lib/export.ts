"use client";

import { A4_HEIGHT_PX, A4_WIDTH_PX } from "@/lib/fit-to-page";
import { authorizeBiodataExport, type ExportFormat } from "@/lib/payment-gate";

export function buildSafeFilename(
  candidateName: string,
  extension: ExportFormat
): string {
  const cleaned = candidateName
    .trim()
    .replace(/[^a-zA-Z0-9\u0900-\u0DFF\s-]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 42);

  const base = cleaned ? `VivahBiodata-${cleaned}` : "Marriage-Biodata";
  return `${base}.${extension}`;
}

async function waitForFontsAndPaint(): Promise<void> {
  if (typeof document !== "undefined" && "fonts" in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness API rejects
    }
  }
  await new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  );
}

function triggerBrowserDownload(url: string, filename: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export interface ExportResult {
  filename: string;
  format: ExportFormat;
}

/**
 * Captures the unscaled 794x1123px A4 DOM surface at 3x pixelRatio (~300 DPI)
 * with zero watermarks and zero server communication.
 * Dynamically imports html-to-image & jsPDF on demand to keep initial page load fast.
 */
export async function exportBiodataFile({
  element,
  format,
  templateId,
  candidateName,
  paperColor = "#FFFDF7",
}: {
  element: HTMLElement;
  format: ExportFormat;
  templateId: string;
  candidateName: string;
  paperColor?: string;
}): Promise<ExportResult> {
  const gate = await authorizeBiodataExport({ templateId, format });
  if (!gate.authorized) {
    throw new Error(gate.reason || "Export authorization declined.");
  }

  const { toJpeg, toPng } = await import("html-to-image");
  await waitForFontsAndPaint();

  const filename = buildSafeFilename(candidateName, format);
  const captureOptions = {
    width: A4_WIDTH_PX,
    height: A4_HEIGHT_PX,
    canvasWidth: A4_WIDTH_PX * 3,
    canvasHeight: A4_HEIGHT_PX * 3,
    pixelRatio: 3,
    backgroundColor: paperColor,
    cacheBust: true,
    style: {
      transform: "none",
      transformOrigin: "top left",
    },
  };

  if (format === "png") {
    const pngDataUrl = await toPng(element, captureOptions);
    triggerBrowserDownload(pngDataUrl, filename);
    return { filename, format };
  }

  if (format === "jpg") {
    const jpgDataUrl = await toJpeg(element, {
      ...captureOptions,
      quality: 0.95,
    });
    triggerBrowserDownload(jpgDataUrl, filename);
    return { filename, format };
  }

  // High-DPI A4 PDF (210mm x 297mm)
  const [{ jsPDF }, highResJpeg] = await Promise.all([
    import("jspdf"),
    toJpeg(element, {
      ...captureOptions,
      quality: 0.96,
    }),
  ]);

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  pdf.addImage(highResJpeg, "JPEG", 0, 0, 210, 297, undefined, "FAST");
  pdf.save(filename);

  return { filename, format: "pdf" };
}

/**
 * Shares the generated high-DPI biodata image via mobile Web Share API (WhatsApp, etc.),
 * or falls back cleanly to downloading the PNG and opening WhatsApp share link.
 */
export async function shareBiodataOnWhatsApp({
  element,
  templateId,
  candidateName,
  paperColor = "#FFFDF7",
}: {
  element: HTMLElement;
  templateId: string;
  candidateName: string;
  paperColor?: string;
}): Promise<{ mode: "native-share" | "whatsapp-fallback"; filename: string }> {
  const gate = await authorizeBiodataExport({ templateId, format: "png" });
  if (!gate.authorized) {
    throw new Error(gate.reason || "Share authorization declined.");
  }

  const { toPng } = await import("html-to-image");
  await waitForFontsAndPaint();

  const filename = buildSafeFilename(candidateName, "png");
  const pngDataUrl = await toPng(element, {
    width: A4_WIDTH_PX,
    height: A4_HEIGHT_PX,
    canvasWidth: A4_WIDTH_PX * 2.5,
    canvasHeight: A4_HEIGHT_PX * 2.5,
    pixelRatio: 2.5,
    backgroundColor: paperColor,
    cacheBust: true,
    style: {
      transform: "none",
      transformOrigin: "top left",
    },
  });

  const res = await fetch(pngDataUrl);
  const blob = await res.blob();
  const file = new File([blob], filename, { type: "image/png" });

  const shareTitle = candidateName.trim()
    ? `Marriage Biodata — ${candidateName.trim()}`
    : "Marriage Biodata";

  if (
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    typeof navigator.canShare === "function" &&
    navigator.canShare({ files: [file] })
  ) {
    await navigator.share({
      title: shareTitle,
      text: shareTitle,
      files: [file],
    });
    return { mode: "native-share", filename };
  }

  // Fallback: download crisp PNG & open WhatsApp composer
  triggerBrowserDownload(pngDataUrl, filename);
  const msg = encodeURIComponent(
    `${shareTitle} (Biodata file downloaded — please attach ${filename})`
  );
  window.open(`https://wa.me/?text=${msg}`, "_blank", "noopener,noreferrer");
  return { mode: "whatsapp-fallback", filename };
}
