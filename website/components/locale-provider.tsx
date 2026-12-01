"use client";

import * as React from "react";
import { type Locale, defaultLocale, detectLocale, getContent } from "@/lib/i18n";
import type { RoutedLocale } from "@/lib/locale-codes";
import type { LocaleContent } from "@/lib/locale-types";
import { useClientValue } from "@/lib/use-client-value";

type LocaleContextType = {
  locale: Locale;
  content: LocaleContent;
};

const LocaleContext = React.createContext<LocaleContextType | undefined>(
  undefined
);

/**
 * English pages pass nothing: the locale is the browser's English variant after hydration (the default
 * before, so server and client match). A routed language's layout passes `fixed`, its own locale and
 * the content it loaded on the server, so the route decides, with no JS, and the other languages' copy
 * is never in this page's bundle.
 */
export function LocaleProvider({
  children,
  fixed,
}: {
  children: React.ReactNode;
  fixed?: { locale: RoutedLocale; content: LocaleContent };
}) {
  const detected = useClientValue(detectLocale, defaultLocale);
  const locale: Locale = fixed?.locale ?? detected;

  const value = React.useMemo<LocaleContextType>(
    () => ({ locale, content: fixed?.content ?? getContent(detected) }),
    [locale, fixed?.content, detected]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = React.useContext(LocaleContext);
  if (context === undefined) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
}

/** A name as the current language shows it (the data arrays stay English). */
export function useDisplayName() {
  const names: Readonly<Record<string, string>> = useLocale().content.names;
  // Stable per language, so a list built from it can be memoised (MacOSDock resets on a new list).
  return React.useCallback((name: string) => names[name] ?? name, [names]);
}
