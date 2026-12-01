"use client";

import { LegalDocument } from "@/components/legal-document";
import { useLocale } from "@/components/locale-provider";

// The copy is data (lib/i18n.ts `legal.privacy`, and each language's own in lib/locales/<code>.ts).
export function PrivacyContent() {
  return <LegalDocument page={useLocale().content.legal.privacy} />;
}
