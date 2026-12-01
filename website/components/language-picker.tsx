"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { LANGUAGE_NAMES, PICKER_ORDER, isRoutedLocale } from "@/lib/locale-codes";
import { languagePath } from "@/lib/nav";

// The footer's language picker: a pill that opens a list of real links to this page in every language
// (no JS needed to read or follow them, and crawlers see them). The list opens in the flow below the
// pill, never as a popover, so the footer's `overflow-hidden` can't clip it. Escape or a click outside
// closes it. Each language is named in its own script.
export function LanguagePicker({ className }: { className?: string }) {
  const { locale, content } = useLocale();
  const pathname = usePathname();
  const ref = React.useRef<HTMLDetailsElement>(null);
  const current = isRoutedLocale(locale) ? locale : "en";

  React.useEffect(() => {
    function close(event: Event) {
      const el = ref.current;
      if (!el?.open) return;
      if (event instanceof KeyboardEvent) {
        if (event.key !== "Escape") return;
        el.open = false;
        el.querySelector("summary")?.focus();
      } else if (!el.contains(event.target as Node)) {
        el.open = false;
      }
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <details ref={ref} className={`group/picker ${className ?? ""}`}>
      <summary
        // The name keeps the visible text ("Français"), so voice control and screen readers match it.
        aria-label={`${content.marketing.footerLanguage}: ${LANGUAGE_NAMES[current]}`}
        className="inline-flex w-fit cursor-pointer list-none items-center gap-2 rounded-full border border-white/10 bg-white/6 py-1.5 pr-2.5 pl-3 text-[13px] text-white/70 transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
      >
        <Globe aria-hidden className="h-3.5 w-3.5" />
        {LANGUAGE_NAMES[current]}
        <ChevronDown aria-hidden className="h-3.5 w-3.5 opacity-60 transition-transform duration-300 group-open/picker:rotate-180 motion-reduce:transition-none" />
      </summary>
      <ul className="mt-2 flex w-fit min-w-40 flex-col rounded-2xl border border-white/10 bg-white/6 p-1.5">
        {PICKER_ORDER.map((code) => {
          const selected = code === current;
          return (
            <li key={code}>
              <Link
                href={languagePath(pathname, code)}
                hrefLang={code}
                lang={code}
                aria-current={selected ? "true" : undefined}
                onClick={() => {
                  if (ref.current) ref.current.open = false;
                }}
                className="flex items-center justify-between gap-4 rounded-xl px-2.5 py-1.5 text-[13px] text-white/60 transition-colors duration-300 hover:bg-white/10 hover:text-white aria-[current=true]:text-white"
              >
                {LANGUAGE_NAMES[code]}
                {selected && <Check aria-hidden className="h-3.5 w-3.5" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
