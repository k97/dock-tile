import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isRoutedLocale } from "@/lib/locale-codes";
import { loadLocale } from "@/lib/locales";
import { routedMetadata } from "@/lib/page-meta";
import { PrivacyContent } from "@/app/(site)/privacy/privacy-content";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) return {};
  const { meta } = await loadLocale(lang);
  return routedMetadata(lang, "/privacy", meta.privacyTitle, meta.privacyDescription);
}

export default async function LangPrivacyPage({ params }: Props) {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) notFound();
  return <PrivacyContent />;
}
