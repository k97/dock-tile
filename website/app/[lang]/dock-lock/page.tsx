import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DockLockPage } from "@/components/dock-lock-page";
import { isRoutedLocale } from "@/lib/locale-codes";
import { loadLocale } from "@/lib/locales";
import { routedMetadata } from "@/lib/page-meta";
import { dockLockFaqSchemaFor } from "@/lib/schema";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) return {};
  const { meta } = await loadLocale(lang);
  return routedMetadata(lang, "/dock-lock", meta.dockLockTitle, meta.dockLockDescription);
}

export default async function LangDockLock({ params }: Props) {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) notFound();
  const { content } = await loadLocale(lang);
  return <DockLockPage schema={dockLockFaqSchemaFor(lang, content)} />;
}
