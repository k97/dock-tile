# --dev review: website languages (seven languages and a footer language picker)

Artifact: staged changes on `fda3ae0` (main), 63 files, +6745/-1016; the code diff excluding the seven translation data files and the derived sheets.
Reviewer: independent subagent. Verdict: **Trim first** (findings 1 and 2 blocking). All seven findings were fixed afterwards, see the end.

## Findings

1. **Translated Privacy and Terms are never linked from translated pages (blocking).** `website/components/footer.tsx` and `website/components/home-sections.tsx` hard-coded `/privacy` and `/terms`, so a visitor on `/fr` landed on the English legal pages; the translated ones were reachable only through the picker, the sitemap or hreflang. A comment still said the policy is English-only and the zh strings `privacyPolicyLink` and a zh FAQ answer still said "(英文)". `check:routes` cannot catch it (it checks responses, not link targets).
2. **The picker's accessible name hid the current language (blocking).** `aria-label="Language"` replaced the visible "Français": a label-in-name failure (WCAG 2.5.3) for voice control and screen readers.
3. **`check:locales` could pass a left-untranslated string.** `es.marketing.smartAddPrivacy` was identical to the English; nothing compared a translation to its English. Suggested: fail on any string identical to its English over about 25 characters, with an allowlist for the es/ko app labels.
4. **Sheet rewrite dropped the stale-translation signal.** `sheetFor` kept `old.status` even when the English cell had changed, so `--write` turned the check green and left a `translated` row on a stale translation; the "out of date, run --write" message could also overwrite a reviewer's edit made in the sheet.
5. **Stale comments naming the old routes**: `home-page.tsx:16`, `dock-lock-page.tsx:130`, `header.tsx:18`, and the preserved zh sheet notes ("English: app/faq/page.tsx"). Repeat offender: the stale-comment grep after a rename.
6. **Plan item D (the `language_switch` analytics event) was neither built nor recorded as deferred**, so the 2027-03-01 keep/drop review could assume data that does not exist.
7. **`Rich` (legal markup parser) decided a token's kind by `startsWith`** rather than by split-index parity; malformed data could lose a character. (nit)

## Verified OK (no finding)

Layout split (the root layout kept theme, JSON-LD, analytics; provider and Header live in both groups; no consumer left without a provider; no custom not-found/error page). No leftover references to removed symbols in code or live rules. `languagePath`/`localeForPath` handle trailing slashes and `/release-notes`. `LocaleProvider` memo dependencies and SSR/client agreement. CSS: `div[lang]` matches only the wrapper, `overflow-x: clip` leaves sticky alone, `:lang()` rules are scoped, no hand-written `-webkit-` prefixes. Sitemap, metadata and schema: each routed page sets its own canonical, hreflang reciprocal.

## Not evidenced at review time

Picker open/close/switch behaviour; the tilted-tile headings reading correctly per language after the `whitespace-nowrap` → `inline-block` rule; a `<head>`/`<main>` diff of the English routes; that English pages preload no Cyrillic font; `MacOSFloorGuardTests` itself (Xcode, not run); Safari for the `<summary class="list-none">` marker; `check:routes` checks wiring, not content.

| # | Finding | Lens | Blocks push? |
|---|---|---|---|
| 1 | Footer and homepage link to English `/privacy` and `/terms`; translated legal pages orphaned | Verification | Yes |
| 2 | Picker `aria-label` hides the current language | Verification | Yes |
| 3 | `check:locales` passes untranslated strings | Verification | No |
| 4 | Sheet rewrite keeps a `translated` status on a stale translation | Verification | No |
| 5 | Stale `/zh-Hans` comments and sheet notes | Surgical | No |
| 6 | `language_switch` event neither built nor recorded as deferred | Verification | No |
| 7 | `Rich` parser decides token type by `startsWith` | Simplicity | No |

## Resolution (author, after the review)

1: footer and homepage pill use `localePath`; "(英文)" dropped from the two zh strings; comment updated. 2: `aria-label` is now "Language: <current>" (verified in the built HTML as "Langue: Français"). 3: the check now fails on an identical string over 25 characters outside the es/ko app-label allowlist; a negative control with an English `heroSub` in a temporary French copy failed as it should. 4: a row whose English changed goes back to `needs_review` with a note; the message says to change the code first. 5: comments and sheet notes fixed. 6: recorded as deferred in the plan's Status. 7: odd-index parity. Re-verified: tsc, lint, `check:locales` (7 languages), `npm run build`, `check:routes` (40 pages in 8 languages), English Privacy/Terms text identical to the pre-change baseline.
