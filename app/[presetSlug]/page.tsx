import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { ScaledA4Preview } from "@/components/preview/scaled-a4-preview";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_CONFIG } from "@/lib/config";
import {
  getDirectionForLanguage,
  getLabelsForLanguage,
} from "@/lib/labels";
import {
  getSeoRouteBySlug,
  SEO_LANDING_ROUTES,
} from "@/lib/presets";
import { getCommunitySampleBiodata } from "@/lib/sample-personas";
import { getTemplateById } from "@/templates/registry";

export async function generateStaticParams() {
  return SEO_LANDING_ROUTES.map((route) => ({
    presetSlug: route.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ presetSlug: string }>;
}): Promise<Metadata> {
  const { presetSlug } = await params;
  const route = getSeoRouteBySlug(presetSlug);
  if (!route) return {};

  return {
    title: route.title,
    description: route.subtitle,
    alternates: {
      canonical: `/${route.slug}`,
    },
    openGraph: {
      title: route.title,
      description: route.subtitle,
      url: `${SITE_CONFIG.url}/${route.slug}`,
    },
  };
}

export default async function SeoPresetLandingPage({
  params,
}: {
  params: Promise<{ presetSlug: string }>;
}) {
  const { presetSlug } = await params;
  const route = getSeoRouteBySlug(presetSlug);
  if (!route) {
    notFound();
  }

  const tpl = getTemplateById(route.templateId);
  const previewData = getCommunitySampleBiodata(
    route.presetId,
    tpl.defaultStyle.accentColor,
    tpl.defaultStyle.secondaryColor
  );
  if (!tpl.supportsPhoto) {
    previewData.header.photo.visible = false;
  }
  const langCode = route.langCode || "en";
  const labels = getLabelsForLanguage(langCode);
  const dir = getDirectionForLanguage(langCode);

  const editorQuery = new URLSearchParams();
  editorQuery.set("template", tpl.id);
  if (route.presetId) editorQuery.set("preset", route.presetId);
  if (route.langCode) editorQuery.set("lang", route.langCode);
  const createUrl = `/create?${editorQuery.toString()}`;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: `${route.h1} — ${SITE_CONFIG.brandName}`,
      url: `${SITE_CONFIG.url}/${route.slug}`,
      applicationCategory: "DesignApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
      },
      description: route.subtitle,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: route.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ];

  return (
    <div className="pb-20">
      <JsonLd data={schemas} />

      <section className="border-b border-border/70 bg-gradient-to-b from-background to-surface/60 py-12 sm:py-20">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="min-w-0 space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="gold">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Free A4 PDF, PNG &amp; JPG</span>
                </Badge>
                <Badge variant="trust">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>No Login • Zero Watermark</span>
                </Badge>
              </div>

              <h1 className="font-serif text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                {route.h1}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {route.subtitle}
              </p>

              <ul className="space-y-2.5 text-sm text-foreground">
                {route.highlights.map((hl) => (
                  <li key={hl} className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald"
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Button asChild size="lg" className="shadow-heirloom">
                  <Link href={createUrl}>
                    Start Creating Free
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/templates">Explore All 12 Templates</Link>
                </Button>
              </div>
            </div>

            {/* Responsive Live Rendered Sample A4 Sheet */}
            <div className="flex justify-center lg:col-span-5">
              <div className="w-full max-w-[380px] rounded-2xl border border-border/80 bg-card p-4 shadow-heirloom">
                <ScaledA4Preview
                  templateId={tpl.id}
                  data={previewData}
                  style={tpl.defaultStyle}
                  labels={labels}
                  dir={dir}
                />
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Shown in <strong>{tpl.name}</strong> — customizable in 1 click
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Route-Specific FAQs & Internal Links */}
      <section className="py-16">
        <div className="container max-w-3xl space-y-10">
          <div className="space-y-4">
            <h2 className="font-serif text-3xl font-bold text-center text-foreground">
              Common Questions
            </h2>
            <Accordion type="single" collapsible className="space-y-3">
              {route.faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`seo-faq-${i}`}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
                  <AccordionContent>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="border-t border-border/70 pt-8">
            <h3 className="font-serif text-lg font-bold text-foreground mb-3">
              Explore More Community &amp; Regional Formats
            </h3>
            <div className="flex flex-wrap gap-2">
              {SEO_LANDING_ROUTES.filter((r) => r.slug !== route.slug).map(
                (other) => (
                  <Link
                    key={other.slug}
                    href={`/${other.slug}`}
                    className="rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {other.h1.replace(/^Free\s+/, "")}
                  </Link>
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
