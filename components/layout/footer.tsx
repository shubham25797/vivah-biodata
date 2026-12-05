"use client";

import * as React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ShieldCheck, Heart } from "lucide-react";
import { BrandLogo } from "@/components/brand/logo";
import { COMMUNITIES, SITE_CONFIG } from "@/lib/config";

export function Footer() {
  const tUi = useTranslations("ui");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80 bg-surface/60 pb-24 pt-14 lg:pb-12">
      <div className="container">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Privacy Guarantee */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo showTagline />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {SITE_CONFIG.brandName} helps families craft clean, traditional or
              modern one-page marriage biodata in minutes — ready to print on A4
              paper or share respectfully on WhatsApp.
            </p>
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-emerald/25 bg-emerald-soft px-3.5 py-2.5 text-xs font-medium text-emerald">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{tUi("privacyShort")}</span>
            </div>
          </div>

          {/* Product Links */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-serif text-base font-bold text-foreground">
              Explore
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/create"
                  className="inline-flex min-h-[36px] items-center text-muted-foreground hover:text-primary"
                >
                  {tUi("createCta")}
                </Link>
              </li>
              <li>
                <Link
                  href="/templates"
                  className="inline-flex min-h-[36px] items-center text-muted-foreground hover:text-primary"
                >
                  {tUi("templates")}
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="inline-flex min-h-[36px] items-center text-muted-foreground hover:text-primary"
                >
                  {tUi("howItWorks")}
                </Link>
              </li>
              <li>
                <Link
                  href="/faqs"
                  className="inline-flex min-h-[36px] items-center text-muted-foreground hover:text-primary"
                >
                  {tUi("faqs")}
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="inline-flex min-h-[36px] items-center text-muted-foreground hover:text-primary"
                >
                  {tUi("guides")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Community Formats */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-serif text-base font-bold text-foreground">
              {tUi("communityPresetLabel")}
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {COMMUNITIES.map((community) => (
                <li key={community.id}>
                  <Link
                    href={`/${community.slug}`}
                    className="inline-flex min-h-[36px] items-center text-muted-foreground hover:text-primary"
                  >
                    {community.label} Biodata
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-serif text-base font-bold text-foreground">
              Trust &amp; Legal
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/privacy-policy"
                  className="inline-flex min-h-[36px] items-center text-muted-foreground hover:text-primary"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="inline-flex min-h-[36px] items-center text-muted-foreground hover:text-primary"
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[36px] items-center text-muted-foreground hover:text-primary"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {currentYear} {SITE_CONFIG.brandName}. All rights reserved. No
            login, no watermark.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Crafted with{" "}
            <Heart
              className="h-3.5 w-3.5 fill-primary text-primary"
              aria-hidden="true"
            />{" "}
            for Indian families worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
