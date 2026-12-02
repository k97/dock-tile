"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Globe } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import { useLocale } from "@/components/locale-provider";
import { LANGUAGE_NAMES, PICKER_ORDER, isRoutedLocale } from "@/lib/locale-codes";
import { languagePath } from "@/lib/nav";

// The footer's language picker: shadcn's dropdown (Radix), so it renders in a portal outside the footer's
// `overflow-hidden`, opens below the pill and flips above it when the page has no room below (the fold),
// and brings arrow-key and type-ahead navigation, Escape, and focus back on close. Each item is a real
// link to this page in that language. Radix mounts the menu only once opened, so the same links also
// sit in a <noscript> list: no-JS visitors can switch, and the server HTML still links every language.
export function LanguagePicker({ className }: { className?: string }) {
  const { locale, content } = useLocale();
  const pathname = usePathname();
  const current = isRoutedLocale(locale) ? locale : "en";
  const links = PICKER_ORDER.map((code) => ({ code, name: LANGUAGE_NAMES[code], href: languagePath(pathname, code) }));

  return (
    <div className={className}>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger
          // The name keeps the visible text ("Français"), so voice control and screen readers match it.
          aria-label={`${content.marketing.footerLanguage}: ${LANGUAGE_NAMES[current]}`}
          className="group/picker inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/6 py-1.5 pr-2.5 pl-3 text-[13px] text-white/70 transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 data-[state=open]:text-white"
        >
          <Globe aria-hidden className="h-3.5 w-3.5" />
          {LANGUAGE_NAMES[current]}
          <ChevronDown aria-hidden className="h-3.5 w-3.5 opacity-60 transition-transform duration-300 group-data-[state=open]/picker:rotate-180 motion-reduce:transition-none" />
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            side="bottom"
            align="start"
            sideOffset={8}
            collisionPadding={16}
            className="z-50 min-w-40 origin-(--radix-dropdown-menu-content-transform-origin) rounded-2xl border border-white/10 bg-zinc-900/95 p-1.5 text-white shadow-xl backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2 motion-reduce:animate-none!"
          >
            {links.map(({ code, name, href }) => {
              const selected = code === current;
              return (
                <DropdownMenu.Item key={code} asChild>
                  <Link
                    href={href}
                    hrefLang={code}
                    lang={code}
                    aria-current={selected ? "true" : undefined}
                    className="flex cursor-pointer items-center justify-between gap-4 rounded-xl px-2.5 py-1.5 text-[13px] text-white/60 outline-none transition-colors duration-200 data-highlighted:bg-white/10 data-highlighted:text-white aria-[current=true]:text-white"
                  >
                    {name}
                    {selected && <Check aria-hidden className="h-3.5 w-3.5" />}
                  </Link>
                </DropdownMenu.Item>
              );
            })}
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
      <noscript>
        <ul className="mt-3 flex flex-col gap-1.5 text-[13px] text-white/60">
          {links.map(({ code, name, href }) => (
            <li key={code}>
              <Link href={href} hrefLang={code} lang={code} className="hover:text-white">
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </noscript>
    </div>
  );
}
