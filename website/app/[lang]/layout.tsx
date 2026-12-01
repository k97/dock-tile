import { notFound } from "next/navigation";
import { Inter } from "next/font/google";
import { Header } from "@/components/header";
import { LocaleProvider } from "@/components/locale-provider";
import { ROUTED_LOCALES, isRoutedLocale } from "@/lib/locale-codes";
import { loadLocale } from "@/lib/locales";

// Every language except English: /<code>, /<code>/faq, /<code>/dock-lock, /<code>/privacy, /<code>/terms.
// Only the codes in ROUTED_LOCALES exist (anything else is a 404); static routes of the (site) group,
// like /faq, always win over this segment. This layout loads its own language's copy on the server and
// hands it to the provider, so no other language reaches the page.
// shortcut: <html lang="en"> stays (the root layout can't see the route without making every page
// dynamic), so the wrapper carries `lang` itself; the header is inside it.
export const dynamicParams = false;

// Russian's Cyrillic (see globals.css :lang(ru)). Declared here, not in the root layout, so English pages
// preload nothing new; `preload: false` keeps the other languages from preloading it either (the browser
// fetches it only when Cyrillic text appears, by its unicode-range).
const interCyrillic = Inter({
  variable: "--font-inter-cyrillic",
  subsets: ["cyrillic"],
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return ROUTED_LOCALES.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) notFound();
  const { content } = await loadLocale(lang);
  return (
    <div lang={lang} className={interCyrillic.variable}>
      <LocaleProvider fixed={{ locale: lang, content }}>
        <Header />
        {children}
      </LocaleProvider>
    </div>
  );
}
