// The languages that have their own routes (/<code>, /<code>/faq, /<code>/dock-lock, /<code>/privacy,
// /<code>/terms) and the little each one needs that its code cannot derive. English is not here: it
// lives at the unprefixed routes and follows the browser (en-AU / en-GB / en-US).
export const ROUTED_LOCALES = ["zh-Hans", "fr", "ru", "es", "ko", "ja", "de"] as const;
export type RoutedLocale = (typeof ROUTED_LOCALES)[number];
export type EnglishLocale = "en-AU" | "en-GB" | "en-US";

export function isRoutedLocale(value: string): value is RoutedLocale {
  return (ROUTED_LOCALES as readonly string[]).includes(value);
}

/** Each language in its own script, for the footer's language picker (English first). */
export const LANGUAGE_NAMES = {
  en: "English",
  "zh-Hans": "简体中文",
  fr: "Français",
  ru: "Русский",
  es: "Español",
  ko: "한국어",
  ja: "日本語",
  de: "Deutsch",
} as const satisfies Record<"en" | RoutedLocale, string>;

export const PICKER_ORDER = ["en", ...ROUTED_LOCALES] as const;

/** Open Graph `og:locale` of each routed language. */
export const OG_LOCALES = {
  "zh-Hans": "zh_CN",
  fr: "fr_FR",
  ru: "ru_RU",
  es: "es_ES",
  ko: "ko_KR",
  ja: "ja_JP",
  de: "de_DE",
} as const satisfies Record<RoutedLocale, string>;

/** Chinese and Japanese put no spaces between words, so a string joined from parts (a heading around its
 *  tilted tile) takes no space there. Korean, like the Latin and Cyrillic languages, does. */
export function usesWordSpaces(locale: string): boolean {
  return locale !== "zh-Hans" && locale !== "ja";
}
