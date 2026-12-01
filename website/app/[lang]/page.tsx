import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/home-page";
import { isRoutedLocale } from "@/lib/locale-codes";
import { loadLocale } from "@/lib/locales";
import { routedMetadata } from "@/lib/page-meta";
import { softwareApplicationSchemaFor } from "@/lib/schema";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) return {};
  const { meta } = await loadLocale(lang);
  return routedMetadata(lang, "/", meta.homeTitle, meta.homeDescription);
}

export default async function LangHome({ params }: Props) {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) notFound();
  const { content, meta } = await loadLocale(lang);
  return <HomePage schema={softwareApplicationSchemaFor(lang, content, meta.homeDescription)} />;
}
