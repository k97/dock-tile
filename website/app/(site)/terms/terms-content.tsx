"use client";

import { LegalDocument } from "@/components/legal-document";
import { useLocale } from "@/components/locale-provider";

// The copy is data (lib/i18n.ts `legal.terms`, and each language's own in lib/locales/<code>.ts).
export function TermsContent() {
  return <LegalDocument page={useLocale().content.legal.terms} />;
}
