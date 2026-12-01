import type { CSSProperties, ReactNode } from "react";
import { ContactCta } from "@/components/contact-cta";
import { Footer } from "@/components/footer";
import { GuideLayout } from "@/components/guide-layout";

/**
 * Shared treatment for legal pages (Privacy, Terms), mirroring the FAQ page:
 * a centered dark hero band (eyebrow + big headline + optional subtitle), the prose in
 * GuideLayout (its "On this page" list is `items`, built from the document's headings by
 * LegalDocument), then the shared contact CTA and footer.
 */
export function LegalShell({
  eyebrow = "Legal",
  title,
  subtitle,
  lastUpdated,
  items,
  ctaTitle,
  ctaSubtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  lastUpdated: string;
  items: { id: string; title: string }[];
  ctaTitle: string;
  ctaSubtitle: string;
  children: ReactNode;
}) {
  return (
    <main className="bg-background">
      {/* Dark hero band — same treatment as the FAQ page header */}
      <section
        data-nav-tone="dark"
        className="relative mx-3 mt-3 overflow-hidden rounded-[2.5rem] border border-white/10 bg-black px-6 pb-16 pt-28 text-center md:mx-4 md:mt-4 md:pb-20 md:pt-36"
      >
        <div className="grain" />
        <div className="absolute inset-0 bg-linear-to-b from-transparent to-zinc-900/60" />
        <div className="relative z-10">
          <span
            className="reveal mb-3 block text-[14px] font-semibold tracking-[0.01em] text-white/75"
            style={{ "--reveal-delay": "0ms" } as CSSProperties}
          >
            {eyebrow}
          </span>
          <h1
            className="reveal text-3xl heading-display text-white md:text-5xl"
            style={{ "--reveal-delay": "80ms" } as CSSProperties}
          >
            {title}
            {subtitle && (
              <>
                <br />
                <span className="tracking-[-0.04em] text-3xl text-white/40">{subtitle}</span>
              </>
            )}
          </h1>
          <p
            className="reveal mt-4 text-sm text-white/40"
            style={{ "--reveal-delay": "160ms" } as CSSProperties}
          >
            {lastUpdated}
          </p>
        </div>
      </section>

      {/* Prose never fades in (owner, 2026-11-24) */}
      <GuideLayout items={items}>
        <div className="flex max-w-[65ch] flex-col gap-6 text-left">{children}</div>
      </GuideLayout>

      <ContactCta title={ctaTitle} subtitle={ctaSubtitle} />

      <Footer />
    </main>
  );
}

/** Section heading inside the legal prose. `id` is its anchor and its "On this page" entry. */
export function LegalHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mt-4 scroll-mt-28 text-xl font-bold tracking-tight text-foreground">
      {children}
    </h2>
  );
}
