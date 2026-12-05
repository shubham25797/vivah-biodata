import * as React from "react";
import { Hero } from "@/components/home/hero";
import { SampleTemplates } from "@/components/home/sample-templates";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { FeaturesSection } from "@/components/home/features-section";
import { FaqSection } from "@/components/home/faq-section";
import { CtaBanner } from "@/components/home/cta-banner";
import { MobileStickyCta } from "@/components/home/mobile-sticky-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { HOME_FAQS, SITE_CONFIG } from "@/lib/config";

export default function HomePage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.url,
    applicationCategory: "DesignApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    description: SITE_CONFIG.description,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={[webAppSchema, faqSchema]} />
      <Hero />
      <SampleTemplates />
      <HowItWorksSection />
      <FeaturesSection />
      <FaqSection />
      <CtaBanner />
      <MobileStickyCta />
    </>
  );
}
