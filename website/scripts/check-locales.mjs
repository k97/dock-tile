// Checks every routed language's copy (lib/locales/<code>.ts) against the English in lib/i18n.ts, and keeps
// each language's review sheet (docs/l10n/website-<code>.md) in step with the code.
//
//   npm run check:locales            check every language (exit 1 on any problem)
//   npm run check:locales -- fr ja   check these only
//   npm run check:locales -- --write rewrite the sheets from the code, then check
//
// The locale file is the runtime source; the sheet (English | translation | status | note) is derived from it
// for native reviewers, as the app's catalogue is. It is NOT part of `next build`: every English copy edit
// would then stop a deploy until six translations match. Run it with lint before pushing copy changes.
//
// What it checks, per language: the same shape as English (keys, array lengths, FAQ slugs, legal block
// kinds and heading ids); the strings that must survive translation (the literal "macOS 15", "Dock Tile",
// and in the legal pages every digit, URL, `code span`, placeholder and **bold** count); a few glossary terms
// (docs/l10n/GLOSSARY.md) for the languages the app ships in; and that the sheet equals the code.
//
// Node 22.18+ runs the .ts files directly (type stripping), so a locale file may only `import type`
// from the app and must otherwise be plain data. No dependencies.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const root = new URL("..", import.meta.url);
const { localisedContent } = await import(new URL("lib/i18n.ts", root));
const { ROUTED_LOCALES } = await import(new URL("lib/locale-codes.ts", root));

const args = process.argv.slice(2);
const write = args.includes("--write");
const wanted = args.filter((a) => !a.startsWith("--"));
const codes = wanted.length ? wanted : [...ROUTED_LOCALES];

const english = localisedContent["en-AU"];
const problems = [];
const problem = (code, message) => problems.push(`${code}: ${message}`);

// ---- flatten a locale into key → string rows --------------------------------------------------------------

/** Every string a language shows, by a stable key (legal ids are structure, compared separately). */
function flatten(content) {
  const out = new Map();
  const walk = (prefix, value) => {
    if (typeof value === "string") out.set(prefix, value);
    else if (Array.isArray(value)) value.forEach((v, i) => walk(`${prefix}.${i}`, v));
    else if (value && typeof value === "object") {
      for (const [k, v] of Object.entries(value)) if (k !== "id" && k !== "slug") walk(prefix ? `${prefix}.${k}` : k, v);
    }
  };
  const { faq, names, ...rest } = content;
  walk("", rest);
  for (const item of faq) {
    out.set(`faq.${item.slug}.question`, item.question);
    out.set(`faq.${item.slug}.answer`, item.answer);
  }
  for (const [name, value] of Object.entries(names)) out.set(`names.${name}`, value);
  return out;
}

// ---- shape ------------------------------------------------------------------------------------------------

const at = (path, key) => (path ? `${path}.${key}` : String(key));

function sameShape(code, path, en, tr) {
  if (typeof en === "string") {
    if (typeof tr !== "string" || (tr === "" && en !== "" && !OPTIONAL.has(path))) problem(code, `${path}: missing or empty`);
  } else if (Array.isArray(en)) {
    if (!Array.isArray(tr)) return problem(code, `${path}: not an array`);
    if (tr.length !== en.length) problem(code, `${path}: ${tr.length} items, English has ${en.length}`);
    en.forEach((v, i) => i < tr.length && sameShape(code, at(path, i), v, tr[i]));
  } else if (en && typeof en === "object") {
    if (!tr || typeof tr !== "object") return problem(code, `${path}: not an object`);
    for (const k of Object.keys(en)) {
      if (!(k in tr)) problem(code, `${at(path, k)}: missing`);
      else if (k === "id" || k === "slug") {
        if (tr[k] !== en[k]) problem(code, `${at(path, k)}: "${tr[k]}" must equal the English "${en[k]}"`);
      } else sameShape(code, at(path, k), en[k], tr[k]);
    }
    for (const k of Object.keys(tr)) if (!(k in en)) problem(code, `${at(path, k)}: not in the English`);
  }
}

// Strings that are empty in English on purpose, or empty in some languages on purpose.
const OPTIONAL = new Set([
  "legal.privacy.notice", "legal.terms.notice", "legal.privacy.subtitle", "legal.terms.subtitle", "marketing.appLanguageNote",
]);

// ---- tokens that must survive translation ------------------------------------------------------------------

const digits = (s) => (s.match(/\d+/g) ?? []).sort().join(",");
const urls = (s) => [...s.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]).join(" ");
const codeSpans = (s) => [...s.matchAll(/`([^`]+)`/g)].map((m) => m[1]).join(" ");
const placeholders = (s) => (s.match(/\{[a-z]+\}/g) ?? []).sort().join(",");
const boldCount = (s) => (s.match(/\*\*/g) ?? []).length;

function checkTokens(code, key, en, tr) {
  if (en.includes("macOS 15") && !tr.includes("macOS 15")) problem(code, `${key}: the English says "macOS 15", this does not`);
  if (en.includes("Dock Tile") && !tr.includes("Dock Tile") && !key.startsWith("names.")) problem(code, `${key}: "Dock Tile" is missing`);
  // The notice exists only in translations (English has none), so there is nothing to compare it with.
  if (!key.startsWith("legal.") || en === "") return;
  // A date is written the language's way ("2026年11月", "novembre 2026"): only the year must survive.
  if (key.endsWith(".lastUpdated")) {
    if (!tr.includes("2026")) problem(code, `${key}: the year 2026 is missing`);
    return;
  }
  if (digits(en) !== digits(tr)) problem(code, `${key}: digits differ (English ${digits(en)} / ${digits(tr)})`);
  if (urls(en) !== urls(tr)) problem(code, `${key}: link targets differ`);
  if (codeSpans(en) !== codeSpans(tr)) problem(code, `${key}: \`code\` spans differ`);
  if (placeholders(en) !== placeholders(tr)) problem(code, `${key}: placeholders differ`);
  if (boldCount(en) !== boldCount(tr)) problem(code, `${key}: **bold** markers differ`);
}

// Keys whose English is the app's own label: Spanish and Korean keep it (the app has no translation there).
const APP_LABEL_KEYS = /^marketing\.(mock|dockLockPane|smartAddPrivacy|tilesSpot(Popover|Style|Background|Tile)$)/;
const keptEnglish = (code, key) => (code === "es" || code === "ko") && APP_LABEL_KEYS.test(key);

// Glossary terms (docs/l10n/GLOSSARY.md) the app's own translation uses; each must appear in the marketing copy.
const GLOSSARY = {
  "zh-Hans": ["磁贴", "程序坞", "弹出面板"],
  fr: ["tuile", "fenêtre surgissante"],
  ru: ["плитк", "всплывающ"],
  ja: ["タイル", "ポップオーバー"],
  de: ["Kachel", "Popover"],
};

// ---- sheets ----------------------------------------------------------------------------------------------

const cell = (s) => s.replaceAll("|", "\\|");

function sheetFor(code, enRows, trRows, previous) {
  const kept = previous?.header ?? [
    `# Website copy: ${code}`,
    "",
    `Review sheet for \`lib/locales/${code}.ts\`, written by \`npm run check:locales -- --write\` (never by hand: edit the`,
    "code, or have a reviewer's change copied into it, then rewrite). English | translation | status | note.",
    "Machine-first: every row is `needs_review` until a native reviewer has passed it.",
    "",
    "| Key | English | Translation | Status | Note |",
    "|---|---|---|---|---|",
  ];
  const rows = [...enRows.keys()].map((key) => {
    const old = previous?.rows.get(key);
    // A reviewer's status holds only while the English it reviewed is unchanged; after an English edit the
    // row goes back to needs_review, so a stale translation can never keep a "translated" mark.
    const stale = old && old.english !== cell(enRows.get(key)) && !key.startsWith("meta.");
    const status = !old || stale ? "needs_review" : old.status;
    const note = stale ? "English changed since the last review" : (old?.note ?? "");
    return `| \`${key}\` | ${cell(enRows.get(key))} | ${cell(trRows.get(key) ?? "")} | ${status} | ${note} |`;
  });
  return [...kept, ...rows, ""].join("\n");
}

function readSheet(path) {
  if (!existsSync(path)) return null;
  const header = [];
  const rows = new Map();
  for (const line of readFileSync(path, "utf8").split("\n")) {
    if (!line.startsWith("| `")) {
      if (!rows.size) header.push(line);
      continue;
    }
    const cells = line.slice(1, -1).split(/(?<!\\)\|/).map((c) => c.trim().replaceAll("\\|", "|"));
    rows.set(cells[0].replaceAll("`", ""), { english: cells[1], translation: cells[2], status: cells[3], note: cells[4] ?? "" });
  }
  return { header, rows };
}

// ---- run -------------------------------------------------------------------------------------------------

const enRows = flatten(english);
// The names the site's mocks show (the keys of every language's `names`; English shows them as they are).
const KNOWN_NAMES = [
  "AI Apps", "Dev Apps", "Comms", "Media", "Chat", "Ship", "Watch",
  "Finder", "System Settings", "Messages", "Music", "Podcasts", "Screenshot", "FaceTime",
];

for (const code of codes) {
  const path = new URL(`lib/locales/${code}.ts`, root);
  if (!existsSync(path)) {
    problem(code, "no lib/locales file");
    continue;
  }
  let file;
  try {
    file = (await import(path)).default;
  } catch (error) {
    problem(code, `cannot load: ${error.message}`);
    continue;
  }
  const { content, meta } = file;

  // shape (the names map is checked below: English shows every name as is)
  const enRest = { ...english };
  const rest = { ...content };
  delete enRest.names;
  delete rest.names;
  sameShape(code, "", enRest, rest);
  const names = content.names;
  for (const name of Object.keys(names)) if (!KNOWN_NAMES.includes(name)) problem(code, `names.${name}: not a name the site shows`);
  for (const key of ["homeTitle", "homeDescription", "faqTitle", "faqDescription", "dockLockTitle", "dockLockDescription", "privacyTitle", "privacyDescription", "termsTitle", "termsDescription"]) {
    const value = meta?.[key];
    if (typeof value !== "string" || !value) problem(code, `meta.${key}: missing`);
    else if (key.endsWith("Title") && value.length > 75) problem(code, `meta.${key}: ${value.length} characters, keep a title near 60`);
    else if (key.endsWith("Description") && value.length > 200) problem(code, `meta.${key}: ${value.length} characters, keep a description near 160`);
  }
  for (const page of ["privacy", "terms"]) {
    if (!content.legal[page]?.notice) problem(code, `legal.${page}.notice: a translated page must open with the translation notice`);
  }

  // tokens and glossary
  const trRows = flatten(content);
  for (const [key, tr] of trRows) {
    const en = enRows.get(key);
    if (en === undefined) continue;
    checkTokens(code, key, en, tr);
    // A sentence left in English is a missed translation, unless it is an app label the visitor will see in
    // English (the app has no es or ko strings: its mock screens and Dock Lock pane stay as the app shows them).
    if (tr === en && en.length > 25 && !keptEnglish(code, key)) problem(code, `${key}: identical to the English (untranslated?)`);
  }
  for (const key of enRows.keys()) if (!trRows.has(key)) problem(code, `${key}: no translation`);
  const marketingText = [...trRows].filter(([k]) => k.startsWith("marketing.")).map(([, v]) => v).join("\n");
  for (const term of GLOSSARY[code] ?? []) {
    if (!marketingText.includes(term)) problem(code, `glossary term "${term}" never appears in the marketing copy`);
  }

  // sheet
  const sheetPath = new URL(`../docs/l10n/website-${code}.md`, root);
  const metaRows = new Map(Object.entries(meta ?? {}).map(([k, v]) => [`meta.${k}`, v]));
  const allTr = new Map([...trRows, ...metaRows]);
  const allEn = new Map([...enRows, ...[...metaRows.keys()].map((k) => [k, "(page title or description)"])]);
  for (const name of Object.keys(names)) allEn.set(`names.${name}`, name);
  const previous = readSheet(sheetPath);
  const next = sheetFor(code, allEn, allTr, previous);
  if (write) writeFileSync(sheetPath, next);
  else if (!previous) problem(code, `docs/l10n/website-${code}.md is missing (run with --write)`);
  else if (readFileSync(sheetPath, "utf8") !== next) {
    problem(code, `docs/l10n/website-${code}.md is out of date: the code is the source, so change lib/locales/${code}.ts first, then run with --write (a change made only in the sheet is overwritten)`);
  }
}

if (problems.length) {
  console.error(`check:locales — ${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`check:locales — ${codes.length} language(s) match the English${write ? " (sheets rewritten)" : ""}`);
