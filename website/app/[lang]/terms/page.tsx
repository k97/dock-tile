import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isRoutedLocale } from "@/lib/locale-codes";
import { loadLocale } from "@/lib/locales";
import { routedMetadata } from "@/lib/page-meta";
import { TermsContent } from "@/app/(site)/terms/terms-content";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) return {};
  const { meta } = await loadLocale(lang);
  return routedMetadata(lang, "/terms", meta.termsTitle, meta.termsDescription);
}

export default async function LangTermsPage({ params }: Props) {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) notFound();
  return <TermsContent />;
}
