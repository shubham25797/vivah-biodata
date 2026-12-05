import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for creating and downloading personal marriage biodata documents on ${SITE_CONFIG.brandName}.`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="container max-w-3xl space-y-8">
        <header className="space-y-3 border-b border-border/80 pb-6">
          <Badge variant="gold">Legal</Badge>
          <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl">
            Terms of Use
          </h1>
          <p className="text-sm text-muted-foreground">
            Last updated: December 2026
          </p>
        </header>

        <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              1. Personal &amp; Family Use License
            </h2>
            <p>
              {SITE_CONFIG.brandName} grants you a free, non-exclusive license
              to create, download, print, and share marriage biodata documents
              (PDF, PNG, and JPG) for personal and family matrimonial purposes.
              Template source code and original vector artwork may not be
              scraped, resold, or redistributed as a competing template product.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              2. Accuracy &amp; Respectful Use
            </h2>
            <p>
              You are solely responsible for the accuracy and truthfulness of
              all information and photographs you enter into your biodata, and
              you confirm that you have permission from the individual or family
              before creating or sharing their biodata.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              3. Local Browser Responsibility
            </h2>
            <p>
              Because {SITE_CONFIG.brandName} stores drafts solely in your own
              browser&apos;s local storage and keeps zero server backups, we
              cannot recover lost drafts if you clear your browser data or
              switch devices. If you use a shared public computer, please click
              &ldquo;Clear All Data&rdquo; after downloading your file.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              4. Disclaimer of Warranties
            </h2>
            <p>
              {SITE_CONFIG.brandName} is provided &ldquo;as is&rdquo; as a
              document formatting tool. We are not a matrimonial matchmaking
              agency, broker, or verification service.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
