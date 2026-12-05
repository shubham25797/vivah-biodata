"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Menu, Sparkles, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const t = useTranslations("ui");
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navItems = [
    { href: "/templates", label: t("templates") },
    { href: "/how-it-works", label: t("howItWorks") },
    { href: "/faqs", label: t("faqs") },
    { href: "/blog", label: t("guides") },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-primary focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="container flex min-h-[72px] items-center justify-between gap-2">
          <Link
            href="/"
            className="min-w-0 shrink rounded-xl py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="VivahBiodata Home"
          >
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex lg:items-center lg:gap-1"
          >
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-surface text-primary font-semibold"
                      : "text-muted-foreground hover:bg-surface/70 hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex md:items-center md:gap-2">
            <LanguageSwitcher compact />
            <ThemeToggle />
            <Button asChild size="default">
              <Link href="/create">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {t("createCta")}
              </Link>
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-1.5 md:hidden">
            <LanguageSwitcher compact />
            <ThemeToggle />
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {mobileOpen && (
          <div
            id="mobile-nav-panel"
            className="border-t border-border/70 bg-background px-4 pb-5 pt-3 shadow-lg md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium transition-colors",
                      active
                        ? "bg-surface text-primary font-semibold"
                        : "text-foreground hover:bg-surface"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-3 border-t border-border/70 pt-3">
                <Button asChild size="lg" className="w-full">
                  <Link href="/create">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    {t("createCta")}
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
