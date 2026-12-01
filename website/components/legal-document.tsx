"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { LegalHeading, LegalShell } from "@/components/legal-shell";
import { useLocale } from "@/components/locale-provider";
import { siteConfig } from "@/lib/config";
import type { Locale } from "@/lib/i18n";
import type { LocaleContent } from "@/lib/locale-types";
import { localePath } from "@/lib/nav";

export type LegalPageData = LocaleContent["legal"]["privacy"];

const link =
  "font-medium text-emerald-600 underline decoration-emerald-600/40 underline-offset-4 transition-colors hover:text-emerald-500 hover:decoration-emerald-500 dark:text-emerald-400 dark:decoration-emerald-400/40 dark:hover:text-emerald-300 dark:hover:decoration-emerald-300";
const body = "leading-relaxed text-muted-foreground";
const list = "flex list-disc flex-col gap-2 pl-6 leading-relaxed text-muted-foreground";
const term = "font-semibold text-foreground";
// wrap-anywhere: a long path has no spaces, so on a phone it ran ~85 px off screen.
const path = "rounded bg-muted px-1.5 py-0.5 text-sm text-foreground wrap-anywhere";

const PLACEHOLDERS: Record<string, string> = {
  "{app}": siteConfig.appName,
  "{author}": siteConfig.authorName,
  "{mail}": `mailto:${siteConfig.contactEmail}`,
  "{license}": `${siteConfig.githubUrl}/blob/main/LICENSE`,
};

function fill(text: string): string {
  return text.replace(/\{(app|author|mail|license)\}/g, (match) => PLACEHOLDERS[match]);
}

// **bold**, `code`, [text](url): the only inline markup the legal data uses. The group is capturing, so
// `split` returns plain text at even indices and a markup token at every odd one.
const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/;

function Rich({ text, locale }: { text: string; locale: Locale }) {
  const parts: ReactNode[] = fill(text)
    .split(INLINE)
    .map((part, i) => {
      if (i % 2 === 0) return part;
      if (part.startsWith("**")) return <strong key={i} className={term}>{part.slice(2, -2)}</strong>;
      if (part.startsWith("`")) return <code key={i} className={path}>{part.slice(1, -1)}</code>;
      const [, label, href] = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)!;
      if (href.startsWith("en:")) return <Link key={i} href={href.slice(3)} className={link}>{label}</Link>;
      if (href.startsWith("/")) return <Link key={i} href={localePath(locale, href)} className={link}>{label}</Link>;
      const external = href.startsWith("http");
      return (
        <a
          key={i}
          href={href}
          className={link}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {label}
        </a>
      );
    });
  return <>{parts}</>;
}

/** One legal page (Privacy or Terms) rendered from its data, in the page's language. */
export function LegalDocument({ page }: { page: LegalPageData }) {
  const { locale, content } = useLocale();
  const items = page.blocks.flatMap((block) => ("h" in block ? [{ id: block.id, title: block.h }] : []));

  return (
    <LegalShell
      eyebrow={page.eyebrow}
      title={page.title}
      subtitle={page.subtitle}
      lastUpdated={page.lastUpdated}
      items={items}
      ctaTitle={content.legal.ctaTitle}
      ctaSubtitle={content.legal.ctaSubtitle}
    >
      {page.notice && (
        <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          <Rich text={page.notice} locale={locale} />
        </p>
      )}
      {page.blocks.map((block, i) => {
        if ("h" in block) return <LegalHeading key={i} id={block.id}>{block.h}</LegalHeading>;
        if ("ul" in block) {
          return (
            <ul key={i} className={list}>
              {block.ul.map((item, j) => (
                <li key={j}><Rich text={item} locale={locale} /></li>
              ))}
            </ul>
          );
        }
        return <p key={i} className={body}><Rich text={block.p} locale={locale} /></p>;
      })}
    </LegalShell>
  );
}
