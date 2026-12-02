# Website languages: fr, ru, es, ko, ja, de beside zh-Hans, plus a footer language picker

Owner request (2026-12-01): after a Search Console / GA4 read, "add language support for other traffic
users", a language picker in the footer under "Happy Machines Company" with a gap, all six languages,
"all the pages".

## Why (GA4 522915118 and Search Console, 28 days to 2026-11-30)

- 206 users (+30% on the prior 28 days). Non-English users: Chinese 29, Spanish 8, Russian 7, French 6,
  Korean 5, Japanese 2, German 1. English 143.
- `download_click` events by language: Chinese 13 (29 users), French 6 (6), Russian 3 (7), Spanish 3 (8),
  Korean 2 (5), English 16 (143). Chinese-language users download at ~45%, near the 47% zh baseline.
- Search Console: 21 clicks / 652 impressions, branded queries only; no non-English queries yet.
- Every non-English count is 5-8 users: this is a bet on direction, not proof. The existing zh keep/drop
  rule (docs/superpowers/plans/2026-11-23-website-zh-hans-test.md) is extended to all seven in step 9.

## Decisions (assumptions the owner can overturn)

1. **Routes**: English stays unprefixed. Each language lives under its own prefix: `/zh-Hans`, `/fr`,
   `/ru`, `/es`, `/ko`, `/ja`, `/de`, for `/`, `/faq`, `/dock-lock`, `/privacy`, `/terms` ("all the
   pages"). **`/release-notes` stays English** (its bodies are GitHub release notes, never translated);
   in every language the footer's "What's new" links to it and the picker maps it to the language's home.
2. **A `[lang]` segment replaces `app/zh-Hans/`** (the zh layout comment already names this upgrade), with
   `generateStaticParams` over the locale codes and `dynamicParams = false`. Static segments (`/faq`) still
   win over the dynamic one, so English URLs do not change.
3. **No browser-language redirect or auto-switch** (existing rule: the route decides, `detectLocale`
   never returns a routed locale). The picker is the only way across.
4. **Code-split the copy.** Today `LocaleProvider` imports every locale's content into the client bundle.
   Seven more locales would add roughly 250 KB raw to every English page. So: route groups, `(site)` for the
   English pages and `[lang]` for the rest, each with its own layout holding provider and `Header`; the root
   layout keeps `<html>`, theme, fonts, analytics and the site JSON-LD. A routed layout loads ONLY its
   locale's content (dynamic import, server side) and hands it to the provider as a prop. Gate: first-load
   JS of `/` in `npm run build` must not grow versus today.
5. **Copy lives in `lib/locales/<code>.ts`** (`zh-Hans` moves out of `lib/i18n.ts`, which keeps English).
   Each file exports `{ marketing, names, downloadButton, faq, meta, legal }`; `marketing` and `names` are
   typed `satisfies` the English shape, so a missing or extra key is a compile error. English remains the
   source of truth and the fallback is a build error, not a silent English string.
6. **Machine-first, every row `needs_review`**, glossary `docs/l10n/GLOSSARY.md` for fr / ru / ja / de /
   zh (the app ships in these, so pages may say the app is translated and mock UI labels reuse the app's
   own strings from `Localizable.xcstrings`). **es and ko are not app languages**: no glossary, the app
   opens in English, and the page says so once (a `appLanguageNote` line on the Download section).
7. **Legal pages are translated too, with a line that the English text prevails.** `privacy-content.tsx` and
   `terms-content.tsx` hold English JSX today; they become a structured copy per locale (headings,
   paragraphs, list items with a tiny `**bold**` / `[text](url)` renderer) with one shared component.
   Privacy must stay honesty-first: every claim re-checked against the English page, none added or dropped.
8. **Picker**: a `<details>` disclosure in the footer's left block, under the subtitle with a 20 px gap: a
   pill (globe icon, current language in its own name, chevron) that opens a list of real `<a>` links to
   the same page in each language (crawlable, no-JS, keyboard-friendly; closes on Escape and outside click
   through a few lines of client code). It replaces the bottom bar's "简体中文 / English" link. Names in
   their own script: English, 简体中文, Français, Русский, Español, 한국어, 日本語, Deutsch.
9. **Keep/drop**: the 2026-12-07 zh review is unchanged. A second review about 3 months after launch
   (2027-03-01) applies one rule to every language: keep when its pages' download rate is at least the
   Chinese baseline, drop when near zero. Needs the owner's OK to schedule.

## Work

**A. Plumbing (English must render identically)**
- `lib/nav.ts`: `ROUTED_LOCALES` map (code to prefix), `localeForPath`, `localePath`, `languagePath(path, to)`,
  `languageAlternates` over all pages in all languages + `x-default`; drop `ZH_PAGES`/`ZH_PREFIX` specifics.
- Route groups and `[lang]` pages (home, faq, dock-lock, privacy, terms); `components/locale-provider.tsx`
  takes `{ locale, content }` for routed layouts; `tileGap` / hero `sp` become `usesWordSpaces(locale)`
  (false for zh-Hans and ja).
- `lib/schema.ts`: per-locale app, FAQ and Dock Lock FAQ nodes through one factory instead of `*Zh` copies.
- `app/sitemap.ts`: every locale page. Metadata per page from `meta` (title, description, og locale).

**B. Copy** (parallel, one agent per language, each writing `lib/locales/<code>.ts` + a review sheet
`docs/l10n/website-<code>.md`): marketing (~230 keys), names, FAQ (19), Dock Lock page FAQ, meta, legal.
Every locale keeps the literal "macOS 15" in its requirements lines (checked by script).

**C. Typography**: Allo ships a Latin subset and Inter `subsets: ["latin"]`. Check by script that the
Allo subset has the Latin-1 / Latin Extended-A glyphs fr / es / de need; add Inter's `cyrillic` subset for ru
(the mocks are Inter); CJK and Hangul use the system fonts as zh does. Each locale's `<div lang>` makes
the browser pick the right Han glyph variants (ja vs zh) and hyphenation (de). Korean takes
`word-break: keep-all`; de needs an overflow check at 320 px.

**D. Picker** (decision 8) plus an event `language_switch` with `to_language` (not `language`, GA4's own
dimension), registered as a custom dimension on 522915118 before it ships. Requires the owner's OK.

**E. Drift check**: `check:zh` becomes `check:locales` (every sheet versus `lib/i18n.ts` English, and every
locale file's keys versus English). The standing cost the owner accepts: **every English copy change now
needs six more translations** (the check fails until they match).

## Amendments after the plan gate (2026-12-01)

`docs/reviews/2026-12-01-plan-2026-12-01-website-languages.md` returned **Needs answers**. Owner answers:
**translate Privacy and Terms, with checks**; **es and ko mocks keep the app's real English labels**
(decision 6 stands: the page text around them is translated). Scope options offered to the owner: home +
FAQ + Dock Lock (like Chinese) or home only; the owner typed "all the pages". This overturns the zh test's
"legal pages stay English" on purpose. Resolved findings:

- **Legal (1, 2, 10)**: copy lives in structured data with an explicit `id` per heading (never a slug of
  non-Latin text); headings stay direct children of `LegalShell` so its contents list works; the English
  Privacy and Terms rendered text is diffed before and after the move to data; `check:locales` also asserts
  per legal page the same block count and the same URLs, paths, numbers and opt-out wording as the English.
  Each language opens with a translated "English prevails" line. Privacy stays re-verified after releases.
- **Picker (3)**: the list expands **in flow** under the pill (no popover), so the footer's `overflow-hidden`
  cannot clip it; tested at 320 px where that block sits above the bottom bar. It replaces the zh test's
  bottom-bar link; the 7 Dec review notes this.
- **Type (4)**: `:lang()` letter-spacing 0 for zh-Hans, ja, ko; Korean `keep-all`; Cyrillic via an Inter
  instance declared in the `[lang]` layout only, so English pages preload nothing new (check the head);
  ru headings fall back from Special Gothic to system-ui (accepted, checked by eye once).
- **Not "same HTML" (5)**: replaced by a diff of each English route's `<main>` text (must be identical) and
  `<head>` (may differ only by hreflang); every `[lang]` page sets its own canonical.
- **Metric (6)**: baseline recorded first from `.next/diagnostics/route-bundle-stats.json` after a clean
  build; also grep `.next/static` for French and Russian marker strings on English routes (expect none).
- **Script (7)**: `scripts/check-routes.mjs` against `next start`, 35 URLs: 200, wrapper `lang`, canonical,
  reciprocal hreflang, sitemap entry, JSON-LD `inLanguage`, no horizontal scroll at 320 / 768 / 1288.
  Only the tilted headings are checked by eye.
- **Floor guard (8)**: `schema.ts` keeps its `operatingSystem: "macOS 15.0 or later"` literal and
  `hero.tsx` its `macOS 15+` literal; each locale's requirements copy keeps "macOS 15" (scripted).
- **Quality (9)**: `check:locales` asserts per locale that "Dock Tile", "macOS 15", "Apple silicon" and
  the numbers / paths survive, plus the glossary terms for fr, ru, ja, de. **Pilot zh + fr end to end
  before the other agents start.**
- **Drift (11)**: `check:locales` is NOT in `next build`, because every English copy tweak would then stop
  the deploy until six translations match. Accepted gap: it runs in verification, like `check:zh` today.
- **Payload (12)**: a routed page carries only its own locale (~35 KB); accepted.
- The root `<html lang>` stays `en` (a wrapper `lang` per locale, as zh does); whether Chrome offers to
  translate these pages is unverified.

## Status (updated as it goes)

- Baseline first-load JS (route-bundle-stats, before any structural change): `/` 669,484 B; `/faq` 644,595;
  `/dock-lock` 654,996; `/privacy` 632,621; `/terms` 627,958; `/release-notes` 624,362; `/_not-found` 557,162.
- A: plumbing built and verified on the dev server (`(site)` + `[lang]` groups, `lib/locales/`, nav,
  schema factories, sitemap, picker, typography, `check:locales`, `check:routes`). English Privacy and Terms
  rendered text diffed identical before and after the move to data.
- B: fr is the pilot (passes `check:locales`); ru, es, ko, ja, de and the zh legal pages were fanned out.
- B done: all seven languages pass `check:locales`; `npm run build` ok (47 static pages); first-load JS of every
  English route shrank ~11 KB (`/` 658,641 B) and no French copy is in any static chunk; `check:routes` ok for
  40 pages in 8 languages; no sideways scroll and a contained nav pill at 320 / 768 / 1288 px on all 40.
- Diff gate (`--dev`) returned Trim first: translated Privacy/Terms were not linked from translated pages,
  the picker's aria-label hid the current language; both fixed, plus the stricter checks it asked for.
- **Deferred (not built): the `language_switch` event with a `to_language` custom dimension (plan D).** It needs
  the GA4 custom dimension registered on property 522915118 first and the owner's OK, so the 2027-03-01 review
  has NO picker-usage data: judge each language by its pages' sessions and `download_click`s only.
- Not run: the app's `MacOSFloorGuardTests` through Xcode (its patterns were checked against the four website
  files directly: each names only macOS 15); a `<head>`/`<main>` diff of the English routes (the English
  Privacy and Terms text diff was done); Safari/WebKit for the picker's `<summary>` marker.
- Pushed as 9095881 on 2026-12-01 (deployed). **Decision 8 and the in-flow amendment above are superseded
  (owner feedback, 2026-12-02): the picker is shadcn's Radix `DropdownMenu`**, portal-rendered and
  collision-aware (it flips above the pill near the fold); the links are also in a `<noscript>` list. The
  in-flow `<details>` was chosen to dodge the footer's `overflow-hidden`; a portal does that without
  ignoring the fold.

## Done means (verify, not write)

- `npx tsc --noEmit`, `npm run lint`, `npm run build`, `npm run check:locales` pass.
- `/` first-load JS unchanged or smaller; English pages render the same HTML as before (diff a few routes).
- Each of 7 languages x 5 pages returns 200, has `<html>`/wrapper `lang`, a canonical, reciprocal hreflang
  to all siblings + `x-default`, and appears in the sitemap.
- Per language, in an isolated Chrome profile at 1288, 768 and 320 px: no horizontal scroll, no clipped
  nav pill, tilted-tile headings read correctly, the picker opens, closes and switches page-to-page.
- `MacOSFloorGuardTests` still green (`-only-testing:DockTileTests/MacOSFloorGuardTests`; print the count).
- Owner reviews on the dev server (`:3010`) before anything is pushed. Push only on "push".

## Out of scope

Release-notes bodies, per-language social cards (the English card is reused, as zh does), zh-Hant,
browser-language redirects, a native review of any language (all rows stay `needs_review`).
