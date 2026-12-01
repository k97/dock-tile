// Which nav/footer link is "current" — one rule for both, so they never disagree.
//
// Route links are current on their own route (or a sub-route). Section links
// (the homepage's Features) are current on the locale's home while their section is
// on screen; `usePathname()` never includes the #hash, so a "/#features" href can't be
// matched as a route — it needs the section the header's scroll sampling reports.
import type { Locale } from "@/lib/i18n";
import { type RoutedLocale, ROUTED_LOCALES, isRoutedLocale } from "@/lib/locale-codes";

export type NavLink = {
  label: string;
  href: string;
  /** `data-nav-section` value of the homepage section this link scrolls to. */
  section?: string;
};

/** The pages besides "/" that exist in every language (English at the root, the rest under /<code>). */
export const LOCALIZED_PAGES = ["/faq", "/dock-lock", "/privacy", "/terms"] as const;

/** The route's own locale, or null where the browser decides (every English page). */
export function localeForPath(pathname: string): RoutedLocale | null {
  return ROUTED_LOCALES.find((code) => isActiveRoute(pathname, `/${code}`)) ?? null;
}

/** A page's path in a locale: "/faq" → "/fr/faq", "/#features" → "/fr#features". English locales
 *  keep the path. Only "/" and LOCALIZED_PAGES have versions in another language; pass anything
 *  else unchanged. */
export function localePath(locale: Locale, path: string): string {
  if (!isRoutedLocale(locale)) return path;
  const prefix = `/${locale}`;
  return path === "/" ? prefix : prefix + (path.startsWith("/#") ? path.slice(1) : path);
}

/** The same page in another language, for the footer's picker: a page with a version in `to` maps to it,
 *  anything else (the release notes) to that language's home. `to` is "en" or a routed locale. */
export function languagePath(pathname: string, to: "en" | RoutedLocale): string {
  const current = localeForPath(pathname);
  const english = current ? pathname.slice(current.length + 1) || "/" : pathname;
  const page = english === "/" || (LOCALIZED_PAGES as readonly string[]).includes(english) ? english : "/";
  return to === "en" ? page : localePath(to, page);
}

/** hreflang alternates for a page that exists in every language ("/" or one of LOCALIZED_PAGES). */
export function languageAlternates(path: string): Record<string, string> {
  const alternates: Record<string, string> = { en: path, "x-default": path };
  for (const code of ROUTED_LOCALES) alternates[code] = localePath(code, path);
  return alternates;
}

/** The nav pill's links, in the page's language and pointing at its pages. */
export function navLinks(locale: Locale, labels: { features: string; dockLock: string; faq: string }): NavLink[] {
  return [
    { label: labels.features, href: localePath(locale, "/#features"), section: "features" },
    { label: labels.dockLock, href: localePath(locale, "/dock-lock") },
    { label: labels.faq, href: localePath(locale, "/faq") },
  ];
}

/** Exact route, or a sub-route after a "/" — never a lookalike ("/privacy-old"). */
export function isActiveRoute(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** The aria-current value for a link, or undefined when it isn't current. */
export function currentFor(
  link: NavLink,
  pathname: string,
  activeSection: string | null,
): "page" | "location" | undefined {
  if (link.section) {
    const home = localePath(localeForPath(pathname) ?? "en-AU", "/");
    return pathname === home && activeSection === link.section ? "location" : undefined;
  }
  return isActiveRoute(pathname, link.href) ? "page" : undefined;
}
