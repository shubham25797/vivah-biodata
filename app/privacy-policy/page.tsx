import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy — 100% Client-Side, Zero Server Data Collection",
  description: `Read ${SITE_CONFIG.brandName}'s strict privacy policy: your marriage biodata details and photographs stay 100% inside your browser and are never uploaded to any server.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="container max-w-3xl space-y-8">
        <header className="space-y-3 border-b border-border/80 pb-6">
          <Badge variant="trust">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zero Server Storage Architecture</span>
          </Badge>
          <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground">
            Last updated: December 2026
          </p>
        </header>

        <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              1. Our Core Privacy Promise
            </h2>
            <p>
              <strong>{SITE_CONFIG.brandName}</strong> is architected from the
              ground up so that your personal matrimonial details — including
              names, birth dates, horoscope information, career details, family
              names, contact phone numbers, and uploaded portrait photographs —{" "}
              <strong className="text-foreground">
                never leave your device
              </strong>
              . We do not operate a user database, require account registration,
              or upload your biodata to any cloud server.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              2. How Autosave Works (Browser Local Storage)
            </h2>
            <p>
              To prevent accidental loss if you close a tab or receive a phone
              call while editing, your draft is saved locally inside your own
              web browser&apos;s <code>localStorage</code> under the key{" "}
              <code>vivahbiodata:draft:v1</code>. Only someone with access to
              your physical browser profile can see this draft.
            </p>
            <p>
              At any moment, you can click the{" "}
              <strong className="text-foreground">
                &ldquo;Clear All Data&rdquo;
              </strong>{" "}
              button inside the editor to permanently erase all saved fields and
              photos from your browser.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              3. Client-Side Photo Cropping &amp; PDF/Image Generation
            </h2>
            <p>
              Portrait cropping uses your browser&apos;s native HTML5 Canvas API,
              and PDF/PNG/JPG downloads are generated locally in memory on your
              phone or computer. No image or PDF is ever transmitted over the
              network to {SITE_CONFIG.brandName}.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              4. Anonymous Aggregate Analytics
            </h2>
            <p>
              We may use privacy-friendly, cookie-free aggregate page-view
              analytics (such as Vercel Web Analytics) solely to measure overall
              website speed and page traffic. Form inputs and biodata contents
              are never tracked or logged.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              5. Questions
            </h2>
            <p>
              If you have any questions about our privacy practices, please
              reach out at{" "}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="font-semibold text-primary hover:underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
