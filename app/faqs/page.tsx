import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { HOME_FAQS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — Privacy, Languages & Printing",
  description:
    "Answers to common questions about creating, customizing, translating, and downloading your free one-page marriage biodata on VivahBiodata.",
  alternates: {
    canonical: "/faqs",
  },
};

const EXTRA_FAQS = [
  {
    q: "Can I come back tomorrow and edit my biodata again?",
    a: "Yes! As long as you open VivahBiodata on the same phone or computer browser (and haven't cleared your browser storage), your draft is automatically saved locally. You will see a 'Resume Draft' banner when you visit /create.",
  },
  {
    q: "How does Urdu (RTL) mode work?",
    a: "When you choose Urdu (اردو) from the language selector, all section and field headings translate into idiomatic Urdu matrimonial terminology, the layout flips cleanly to right-to-left (RTL), and Noto Nastaliq Urdu typography is applied.",
  },
  {
    q: "What happens if I add many custom fields and the text becomes too long?",
    a: "When 'Smart Fit-to-One-Page' is enabled (default), our layout engine gently tightens row padding and font scale within readable bounds so your biodata fits neatly on a single A4 page. If it still overflows, a clear inline indicator lets you know which optional rows to trim.",
  },
  {
    q: "Which communities have ready-made presets?",
    a: "We include thoughtful 1-tap presets for Hindu, Muslim (Nikah), Christian, Jain, Sikh, and Buddhist families — each preloading appropriate symbols, blessings, and custom fields while letting you edit or hide anything.",
  },
  {
    q: "Which format should I download: PDF, PNG, or JPG?",
    a: "Download A4 PDF for physical printing or sharing as a crisp WhatsApp Document. Download PNG or JPG when you want an image that previews inline inside WhatsApp chats.",
  },
];

const ALL_FAQS = [...HOME_FAQS, ...EXTRA_FAQS];

export default function FaqsPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ALL_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="py-14 sm:py-20">
      <JsonLd data={faqSchema} />
      <div className="container max-w-3xl space-y-10">
        <header className="text-center space-y-3">
          <Badge variant="gold">Help Center</Badge>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-muted-foreground">
            Everything you need to know about privacy, languages, community
            presets, and high-resolution downloads.
          </p>
        </header>

        <Accordion type="single" collapsible className="space-y-3">
          {ALL_FAQS.map((item, idx) => (
            <AccordionItem key={item.q} value={`faq-full-${idx}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="rounded-2xl border border-border/80 bg-surface/60 p-6 text-center space-y-3">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Ready to create your biodata?
          </h2>
          <p className="text-sm text-muted-foreground">
            Takes under 5 minutes — free, watermark-free, and 100% private.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <Button asChild>
              <Link href="/create">
                Create Biodata Free
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Still have a question? Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
