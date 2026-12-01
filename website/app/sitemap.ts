import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { ROUTED_LOCALES } from "@/lib/locale-codes";
import { LOCALIZED_PAGES, localePath } from "@/lib/nav";

export default function sitemap(): MetadataRoute.Sitemap {
  // English routes, then each routed language's home and pages. The release notes exist in English only.
  const english = ["/", ...LOCALIZED_PAGES, "/release-notes"];
  const translated = ROUTED_LOCALES.flatMap((code) => ["/", ...LOCALIZED_PAGES].map((path) => localePath(code, path)));
  return [...english, ...translated].map((path) => ({
    url: new URL(path, siteConfig.siteUrl).toString(),
  }));
}
