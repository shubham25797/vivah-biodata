import type { Metadata } from "next";
import { TemplateGallery } from "@/components/templates/template-gallery";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "12 Free Marriage Biodata Templates (PDF, PNG, JPG — No Watermark)",
  description: `Browse 12 original traditional, floral, royal, and minimalist marriage biodata templates on ${SITE_CONFIG.brandName}. Filter by community, color, or photo layout and customize free.`,
  alternates: {
    canonical: "/templates",
  },
};

export default function TemplatesPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="container">
        <TemplateGallery showPageHeader />
      </div>
    </div>
  );
}

