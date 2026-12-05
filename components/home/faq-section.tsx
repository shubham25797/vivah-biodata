"use client";

import * as React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { HOME_FAQS } from "@/lib/config";

export function FaqSection() {
  const t = useTranslations("home");

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="border-t border-border/70 bg-surface/40 py-16 sm:py-24"
    >
      <div className="container max-w-4xl">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <Badge variant="gold">{t("faqBadge")}</Badge>
          <h2
            id="faqs-heading"
            className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            {t("faqTitle")}
          </h2>
          <p className="text-base text-muted-foreground">{t("faqSubtitle")}</p>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="mt-10 space-y-3"
        >
          {HOME_FAQS.map((faq, idx) => (
            <AccordionItem key={faq.q} value={`item-${idx}`}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent>{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          <Link
            href="/faqs"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            {t("readAllFaqs")}
          </Link>
        </p>
      </div>
    </section>
  );
}
