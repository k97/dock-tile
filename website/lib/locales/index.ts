import type { RoutedLocale } from "@/lib/locale-codes";
import type { LocaleFile } from "@/lib/locale-types";

// One dynamic import per language, so a routed layout or page pulls in only its own copy and the
// English pages pull in none (a static import of all of them would ship every language everywhere).
// The switch is exhaustive: a language added to ROUTED_LOCALES without a case here is a compile error,
// so it cannot ship half-added.
export async function loadLocale(code: RoutedLocale): Promise<LocaleFile> {
  switch (code) {
    case "zh-Hans":
      return (await import("./zh-Hans")).default;
    case "fr":
      return (await import("./fr")).default;
    case "ru":
      return (await import("./ru")).default;
    case "de":
      return (await import("./de")).default;
    case "ja":
      return (await import("./ja")).default;
    case "es":
      return (await import("./es")).default;
    case "ko":
      return (await import("./ko")).default;
  }
}
