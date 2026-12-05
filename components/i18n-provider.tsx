"use client";

import * as React from "react";
import { NextIntlClientProvider } from "next-intl";
import {
  getDirectionForLanguage,
  getMessagesForLanguage,
} from "@/lib/labels";
import { STORAGE_KEY, useBiodataStore } from "@/lib/store";

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const language = useBiodataStore((s) => s.language);
  const hydrated = useBiodataStore((s) => s.hydrated);
  const setLanguage = useBiodataStore((s) => s.setLanguage);

  // Restore user's chosen language on non-editor routes as well
  React.useEffect(() => {
    if (hydrated || typeof window === "undefined") return;
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    if (urlLang) {
      setLanguage(urlLang);
      return;
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed?.language === "string" && parsed.language !== language) {
          setLanguage(parsed.language);
        }
      }
    } catch {
      // Ignore storage errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep <html lang="..."> and <html dir="..."> synchronized with active language
  React.useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = language;
    document.documentElement.dir = getDirectionForLanguage(language);
  }, [language]);

  const messages = React.useMemo(
    () => getMessagesForLanguage(language),
    [language]
  );

  return (
    <NextIntlClientProvider
      locale={language}
      messages={messages}
      timeZone="Asia/Kolkata"
    >
      {children}
    </NextIntlClientProvider>
  );
}
