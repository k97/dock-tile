import type { localisedContent } from "@/lib/i18n";

// What a routed language's content file must provide. It is the English content's shape with every
// literal widened to string, so a locale file that misses or misspells a key (or leaves out a FAQ field)
// fails to compile; English stays the source of truth.
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : T extends object
      ? { readonly [K in keyof T]: Widen<T[K]> }
      : T;

export type LocaleContent = Widen<(typeof localisedContent)["en-AU"]>;

/** A routed page's <title>, meta description and JSON-LD description. The English ones are siteConfig,
 *  app/(site)/faq/page.tsx and app/(site)/dock-lock/page.tsx. */
export type PageMeta = {
  homeTitle: string;
  homeDescription: string;
  faqTitle: string;
  faqDescription: string;
  dockLockTitle: string;
  dockLockDescription: string;
  privacyTitle: string;
  privacyDescription: string;
  termsTitle: string;
  termsDescription: string;
};

/** The default export of every `lib/locales/<code>.ts`. */
export type LocaleFile = { content: LocaleContent; meta: PageMeta };
