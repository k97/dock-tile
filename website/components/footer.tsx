"use client";

import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { usePathname } from "next/navigation";
import { useLocale } from "@/components/locale-provider";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { OwnerMark } from "@/components/owner-mark";
import { siteConfig } from "@/lib/config";
import { trackContactClick, trackDownloadClick, trackExternalLinkClick } from "@/lib/analytics";
import { withReferral } from "@/lib/referral";
import { isActiveRoute, localeForPath, localePath, otherLanguagePath } from "@/lib/nav";
import { bugReportUrl, featureRequestUrl } from "@/lib/feedback";

const STUDIO_URL = withReferral(siteConfig.authorUrl);
const OWNER_URL = withReferral(siteConfig.ownerUrl);

type FooterLink = {
  label: string;
  href: string;
  /** Opens in a new tab with a ↗ (a mailto link gets the ↗ too, without the new tab). */
  external?: boolean;
  onClick?: () => void;
};

const linkClass =
  "inline-flex w-fit items-center gap-1 text-[14px] transition-colors duration-300 hover:text-white";

// The footer under every page: a signature-dark inset band, like the Dock Lock band
// (owner, 2026-11-22) — the owner's site and studio, three link columns, then
// "© YYYY, Made with ♥ for macOS" and the theme switcher.
export function Footer() {
  const { locale, content } = useLocale();
  const m = content.marketing;
  const pathname = usePathname();
  // The other language's version of this page (its FAQ for an FAQ, …), else its home.
  const zh = localeForPath(pathname) === "zh-Hans";
  const languageHref = otherLanguagePath(pathname);
  const currentYear = new Date().getFullYear();

  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: siteConfig.appName,
      links: [
        { label: m.footerFeatures, href: localePath(locale, "/#features") },
        { label: m.footerDockLock, href: localePath(locale, "/dock-lock") },
        { label: m.footerWhatsNew, href: "/release-notes" },
        { label: m.footerFaq, href: localePath(locale, "/faq") },
        { label: m.footerDownload, href: siteConfig.downloadUrl, onClick: () => trackDownloadClick("footer") },
      ],
    },
    {
      title: m.footerResources,
      links: [
        { label: m.footerGithub, href: siteConfig.githubUrl, external: true },
        { label: m.featureRequest, href: featureRequestUrl, external: true },
        { label: m.bugReport, href: bugReportUrl, external: true },
        { label: m.footerContact, href: `mailto:${siteConfig.contactEmail}`, onClick: trackContactClick },
      ],
    },
    {
      title: m.footerCompany,
      links: [
        { label: m.footerAbout, href: STUDIO_URL, external: true },
        { label: siteConfig.spadesAudioName, href: withReferral(siteConfig.spadesAudioUrl), external: true },
        { label: content.privacy, href: "/privacy" },
        { label: content.terms, href: "/terms" },
      ],
    },
  ];

  return (
    <footer data-nav-tone="dark" className="relative mx-3 mb-3 overflow-hidden rounded-[2.5rem] border border-white/10 bg-zinc-900 text-white md:mx-4 md:mb-4">
      <div className="grain" />
      <div className="absolute inset-0 bg-linear-to-b from-transparent to-zinc-950/40" />
      <div className="relative mx-auto grid max-w-270 grid-cols-2 gap-x-8 gap-y-10 px-6 pt-16 pb-12 lg:grid-cols-4">
        {/* The owner's site, the studio as its subtitle: last on phones, first column from lg up. */}
        <div className="order-last col-span-2 lg:order-first lg:col-span-1">
          <a
            href={OWNER_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackExternalLinkClick(OWNER_URL, "footer")}
            className="group flex w-fit flex-col gap-6"
          >
            {/* Lights up like an LED on hover, and dims the same way on leave: a grey, dimmed badge at rest;
                the coloured one comes up slowly through a full-height soft mask (its gradient climbs from
                the bottom, no hard edge) while the grey fades out and an orange glow warms up. The glow
                sits on the wrapper: a filter on the masked layer would be cut by its mask. */}
            <span
              aria-hidden
              className="relative block h-11 w-11 drop-shadow-[0_0_0_rgb(250_73_27/0)] transition-[filter] duration-[800ms] ease-in-out group-hover:drop-shadow-[0_0_14px_rgb(250_73_27/0.5)] group-focus-visible:drop-shadow-[0_0_14px_rgb(250_73_27/0.5)] motion-reduce:transition-none"
            >
              <OwnerMark className="absolute inset-0 h-full w-full opacity-60 grayscale transition-opacity duration-[800ms] ease-in-out group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none" />
              <OwnerMark className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent_33.3%,#000_66.6%)] [mask-size:100%_300%] [mask-position:0_0] [mask-repeat:no-repeat] transition-[mask-position] duration-[800ms] ease-in-out group-hover:[mask-position:0_100%] group-focus-visible:[mask-position:0_100%] motion-reduce:transition-none" />
            </span>
            <span className="flex flex-col gap-1">
              <span className="flex items-center gap-1 text-[14px] font-medium text-white/70 transition-colors duration-300 group-hover:text-white">
                {siteConfig.ownerName}
                {/* ↗ appears on hover/focus only: the link leaves the site */}
                <ArrowUpRight
                  aria-hidden
                  className="h-3.5 w-3.5 -translate-x-1 translate-y-1 opacity-0 transition-[opacity,translate] duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
                />
              </span>
              <span className="text-[13px] text-white/50">{siteConfig.authorName}</span>
            </span>
            <span className="sr-only"> {m.opensInNewTab}</span>
          </a>
        </div>

        {columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-4">
            <h2 className="text-[14px] font-semibold text-white">{col.title}</h2>
            <nav aria-label={col.title} className="flex flex-col gap-2.5">
              {col.links.map((link) => {
                const internal = link.href.startsWith("/");
                const current = internal && isActiveRoute(pathname, link.href);
                const tone = current ? "text-white" : "text-white/60";
                const inner = (
                  <>
                    {link.label}
                    {/* ↗ = leaves the site: a new tab, or (mailto) the mail app */}
                    {(link.external || link.href.startsWith("mailto:")) && (
                      <ArrowUpRight aria-hidden className="h-3 w-3 opacity-60" />
                    )}
                    {link.external && <span className="sr-only"> {m.opensInNewTab}</span>}
                  </>
                );
                if (internal) {
                  return (
                    <Link key={link.label} href={link.href} aria-current={current ? "page" : undefined} className={`${linkClass} ${tone}`}>
                      {inner}
                    </Link>
                  );
                }
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    onClick={() => (link.onClick ? link.onClick() : trackExternalLinkClick(link.href, "footer"))}
                    className={`${linkClass} ${tone}`}
                  >
                    {inner}
                  </a>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-270 border-t border-white/10 px-6">
        <div className="flex items-center justify-between py-6">
          <p className="flex items-center gap-1 text-[13px] text-white/60">
            © {currentYear}, {m.footerMadeWithA}
            <Heart role="img" aria-label={m.footerLove} className="h-3.5 w-3.5 fill-orange-500 text-orange-500" />
            {m.footerMadeWithB}
          </p>
          <div className="flex items-center gap-4">
            <Link
              href={languageHref}
              hrefLang={zh ? "en" : "zh-Hans"}
              lang={zh ? "en" : "zh-Hans"}
              className="text-[13px] text-white/60 transition-colors duration-300 hover:text-white"
            >
              {m.languageLink}
            </Link>
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </footer>
  );
}
