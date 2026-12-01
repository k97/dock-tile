import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { OG_LOCALES, type RoutedLocale } from "@/lib/locale-codes";
import { languageAlternates, localePath } from "@/lib/nav";

/** A routed language's page metadata: its own canonical, reciprocal hreflang to every sibling, and
 *  its own title and description. `path` is the English path of the page ("/" or one of LOCALIZED_PAGES). */
export function routedMetadata(locale: RoutedLocale, path: string, title: string, description: string): Metadata {
  const url = localePath(locale, path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.appName,
      type: "website",
      locale: OG_LOCALES[locale],
      // Defining openGraph here drops the root file-convention image, so re-add it (English card).
      images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }],
    },
  };
}
