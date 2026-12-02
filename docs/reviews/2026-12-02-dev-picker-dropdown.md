# --dev review: footer language picker as a Radix dropdown

Artifact: uncommitted changes on `9095881` (main), 3 files: `website/components/language-picker.tsx` (rewrite), `website/.claude/rules/content-i18n.md`, `docs/superpowers/plans/2026-12-01-website-languages.md`.
Reviewer: independent subagent. Verdict: **Ship** (no blocking findings).

Why: the in-flow `<details>` picker could not open upward near the fold (owner feedback, 2026-12-02). It is now shadcn's `DropdownMenu` (Radix): portal outside the footer's `overflow-hidden`, flips above the pill when there is no room below, arrow-key and type-ahead navigation, Escape, focus return. Items are real `Link`s; the same links also sit in a `<noscript>` list.

## Findings (all non-blocking)

1. `motion-reduce:animate-none` could lose to the `data-[state=…]:animate-in` utilities. Checked in the built CSS: both `.motion-reduce\:animate-none` and the `!important` form exist. Fixed with `motion-reduce:animate-none!`.
2. Click-to-switch, keyboard navigation, a downward open on a tall viewport and the light theme were not exercised. Only the upward flip was (`data-side="top"` at 884x775, scrolled to the bottom).
3. The portal sits outside `div[lang="ru"]`, so the menu does not take the Russian font stack (cosmetic).
4. Radix's modal scroll lock can shift the fixed nav where scrollbars take layout space.
5. The `<noscript>` links are weaker for crawlers than the old in-body links; the sitemap and hreflang still list every language.

## Verified

`npm run lint`, `npx tsc --noEmit`, `npm run build` (47 pages), `npm run check:locales` (7 languages), `npm run check:routes` (40 pages in 8 languages). Not run: Safari, Xcode `MacOSFloorGuardTests`.
