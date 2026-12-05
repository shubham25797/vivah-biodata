import * as React from "react";
import type { Metadata } from "next";
import { BiodataEditor } from "@/components/editor/biodata-editor";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Create Marriage Biodata Online Free — Live A4 Editor",
  description: `Fill in your personal, education, and family details, crop your photo, and preview your one-page marriage biodata live on ${SITE_CONFIG.brandName}. 100% private in your browser.`,
  alternates: {
    canonical: "/create",
  },
};

export default function CreateBiodataPage() {
  return (
    <React.Suspense
      fallback={
        <div className="container py-12">
          <div className="h-96 animate-pulse rounded-2xl bg-surface" />
        </div>
      }
    >
      <BiodataEditor />
    </React.Suspense>
  );
}
