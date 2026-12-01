# --plan review: website languages

Artifact: `docs/superpowers/plans/2026-12-01-website-languages.md` (repo state at 63b3611 + c45725a).
Reviewer: independent subagent.

# Plan review: website languages

**Artifact gated:** `/Users/karthik/Work/Products/Docktile/dock-tile/docs/superpowers/plans/2026-12-01-website-languages.md`, re-read from disk. Checked against `website/` and `MacOSFloorGuardTests.swift`.

## Per-step table

| Step | Traceable to request? | Verifiable? | Notes |
|---|---|---|---|
| D1 Routes: 7 prefixes × `/`, `/faq`, `/dock-lock`, `/privacy`, `/terms`; `/release-notes` stays English | Yes ("all the pages") | Partly | Excluding release notes is stated and reasonable. Including legal is the risky part (finding 1). |
| D2/D4 `[lang]` + `(site)` route groups, `dynamicParams=false`, per-locale dynamic import | Yes (needed for 7 locales) | Partly | Design is sound. The gate metric is wrong as written (finding 6). |
| D3 No auto-redirect | Yes (matches zh rule) | n/a | Fine. `language_switch` is the right leading metric. |
| D5/D6 `lib/locales/<code>.ts`, `satisfies` English, machine-first `needs_review` | Yes | Partly | Key parity is checkable. Nothing checks translation fidelity (finding 9). es/ko mock labels unspecified (question 2). |
| D7 Translate Privacy and Terms | Arguable | Weak | Departs from the zh precedent ("legal pages stay English"). Findings 1, 2 and 10. |
| D8/D Picker `<details>` + `language_switch` | Yes (the explicit ask) | Weak | Dropdown vs the footer's `overflow-hidden` is unaddressed (finding 3). GA4 registration is correctly gated on the owner. |
| A Plumbing: `nav.ts`, `schema.ts` factory, sitemap, metadata | Yes | Partly | Canonical inheritance trap (finding 5). `MacOSFloorGuardTests` constraint is unstated (finding 8). |
| B Copy: one agent per language | Yes | Weak | Only key parity is checked. No glossary or protected-term check, and no pilot (finding 9). |
| C Typography | Yes | Weak | "Check by script" has no named script. `:lang(zh-Hans)` CSS and the preload side effect are missing (finding 4). |
| E `check:locales` | Yes | Yes, but unenforced | Not wired into build or CI. Legal copy is not covered (findings 2 and 7). |
| Done: tsc, lint, build, check, floor guard | Yes | Yes | Run the guard with `-only-testing:DockTileTests/MacOSFloorGuardTests` and print the count. |
| Done: "English pages render the same HTML" | n/a | No | It cannot hold (finding 5). |
| Done: 7×5×3 viewport checks | Yes | Weak | "Tilted-tile headings read correctly" is by eye; script it (finding 7). |
| 2027-03-01 keep/drop review | Extension of the request | Yes | Needs the owner's OK to schedule. |

## Checks of the concerns raised

**(a) "all the pages".** Read sensibly and the exclusion is stated. Gaps: the plan doesn't record what scope options the owner was offered; it silently overturns the zh test's "legal stays English"; the legal risk is named only as "honesty-first".

**(b) Route design.** Holds. Static `(site)` routes beat the `[lang]` segment, so English URLs are unchanged. `dynamicParams=false` 404s junk. Moving files into `(site)` changes no URL; `app/zh-Hans` must be deleted in the same change. `content` can be passed to the client provider as a prop. The root `<html lang="en">` stays for all languages with only a wrapper `lang` (state this limitation; Chrome's translate prompt unverified). English metadata changes additively (finding 5).

**(c) Claims about current code.** `LocaleProvider` ships every locale to the client: true (`release-timeline.tsx` also imports `lib/i18n`, so that module must end up English-only). Header and footer read locale from the pathname: mostly true. Allo subset is Latin-only: true by file name; glyph coverage unchecked. `--font-sans` is allo → inter → system-ui, so Inter Cyrillic covers ru body text; `--font-display` (Special Gothic) has no Cyrillic. "~250 KB raw" plausible.

**(d) `MacOSFloorGuardTests`.** Stays green if: English stays in `lib/i18n.ts` with at least one match; `schema.ts` keeps its `operatingSystem: "macOS 15.0 or later"` literal; `hero.tsx` keeps its `macOS 15+` literal. The plan never states the last two as constraints. The Swift guard reads only five English files, so it cannot protect the six new locales (finding 8).

## Findings

1. **Legal translation is under-justified (blocking).** Machine text, unreviewed, goes live in fr/de/es, where GDPR applies, plus ru, ja, ko and zh. A mistranslation such as opt-out becoming opt-in would be a false privacy statement; an "English prevails" line doesn't undo that. "Every claim re-checked" has no named checker, and it multiplies the rule that Privacy is re-verified after releases by seven.
2. **Legal drift is unguarded.** English legal copy is JSX, not in `i18n.ts`, so `check:locales` can't see it.
3. **Picker dropdown vs the footer.** The footer is `overflow-hidden rounded-[2.5rem]`; an 8-item popover from the top-left block can be clipped, and on phones that block is `order-last` above the bottom bar. Specify inline expansion or an open direction, test at 320 px. The picker also replaces the bottom-bar link, the zh test's one-click entry: say so before the 2026-12-07 review.
4. **Typography gaps.** `globals.css` has `:lang(zh-Hans)` letter-spacing 0: needs ja and ko, likely ru. Adding Inter `cyrillic` to the root layout preloads it on every English page: put it in the `[lang]` layout or set `preload: false`. Korean needs `keep-all`.
5. **"Same HTML" is false.** The footer changes on every page; hreflang is extended on `/`, `/faq`, `/dock-lock` and added to `/privacy`, `/terms`; the root layout's `canonical: "/"` is inherited by any `[lang]` page that forgets its own. Replace the claim with a diff of `<main>` text and of `<head>` (head may differ only by hreflang).
6. **Gate metric.** First-load JS isn't printed by `next build`; use `.next/diagnostics/route-bundle-stats.json` (`/` was 669,484 B from a possibly stale build). Re-record the baseline before any edit; also grep `.next/static` for a French and a Russian marker string on English routes.
7. **Verification partly by eye.** Add a script run against `next start` over the 35 URLs: status 200, wrapper `lang`, canonical, reciprocal hreflang, sitemap entry, JSON-LD `inLanguage`, `scrollWidth <= innerWidth` at 320, 768 and 1288. Eyeball only the tilted headings.
8. **Floor guard constraints** (see (d)).
9. **No translation quality gate beyond key parity.** Add a check that these survive in every locale: "Dock Tile", "macOS 15", "Apple silicon", numbers and paths, the glossary terms for fr, ru, ja, de. Pilot one language (zh plus fr) end to end before fanning out six agents.
10. **Legal rendering defects.** `slugify` is `[^a-z0-9]+` → "-": Cyrillic, Han, Kana and Hangul headings give empty or duplicate ids (use explicit slugs, as the zh FAQ did). `LegalShell` builds its contents list by inspecting `LegalHeading` children: headings must be direct children. Moving English Privacy and Terms to data touches the most honesty-critical English page: diff its rendered text before and after.
11. **Drift check unenforced.** `check:zh` is not in `next build`; website pushes skip app CI and Vercel only builds. Wire the check into `prebuild` or accept the gap explicitly.
12. **RSC payload.** Passing `content` as a prop puts the full locale data in each routed page's HTML payload; minor, but it moves the bytes the plan claims to save.

## Verdict: **Needs answers**

Blocking questions, in the order they block:

1. **Legal pages:** translate Privacy and Terms in all six languages, unreviewed, with "English prevails"? Or keep them English as in the zh test, with a localised one-line note and link? If translate, accept a mechanical equivalence check: same block count, and the same paths, URLs, numbers and opt-out markers as the English.
2. **es and ko mock UI labels:** the app has no es or ko strings. Keep English labels in the mocks, to match what the user will install, or show invented translations? This blocks step B.

Amend the plan for findings 3 to 12 before building; none needs an owner answer.
