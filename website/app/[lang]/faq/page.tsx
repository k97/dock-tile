import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { isRoutedLocale } from "@/lib/locale-codes";
import { loadLocale } from "@/lib/locales";
import { routedMetadata } from "@/lib/page-meta";
import { faqPageSchemaFor } from "@/lib/schema";
import { FaqContent } from "@/app/(site)/faq/faq-content";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) return {};
  const { meta } = await loadLocale(lang);
  return routedMetadata(lang, "/faq", meta.faqTitle, meta.faqDescription);
}

export default async function LangFaqPage({ params }: Props) {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) notFound();
  const { content } = await loadLocale(lang);
  return (
    <>
      <JsonLd data={faqPageSchemaFor(lang, content)} />
      <FaqContent />
    </>
  );
}
