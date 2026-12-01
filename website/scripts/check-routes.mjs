// Checks every language's pages against a running site (`next start`, or `next dev`):
//
//   npm run check:routes                         → http://localhost:3010
//   npm run check:routes -- http://localhost:3010
//
// For English plus each routed language, on "/", "/faq", "/dock-lock", "/privacy" and "/terms": the page
// answers 200; a routed page carries its own `lang` wrapper, a canonical on its own URL, and an
// hreflang link to every sibling (and x-default → English); the sitemap lists it; a routed page's JSON-LD
// says `inLanguage`; and `/release-notes` stays English-only. Prints one line per failure and exits 1.
// Layout problems (horizontal scroll, clipped nav) are NOT checked here: they need a browser.
const base = (process.argv[2] ?? "http://localhost:3010").replace(/\/$/, "");
const { ROUTED_LOCALES } = await import(new URL("../lib/locale-codes.ts", import.meta.url));
const { siteConfig } = await import(new URL("../lib/config.ts", import.meta.url));

const PAGES = ["/", "/faq", "/dock-lock", "/privacy", "/terms"];
const prefix = (code, path) => (code === "en" ? path : path === "/" ? `/${code}` : `/${code}${path}`);
const site = siteConfig.siteUrl.replace(/\/$/, "");
const problems = [];
const fail = (url, message) => problems.push(`${url}: ${message}`);

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();

for (const code of ["en", ...ROUTED_LOCALES]) {
  for (const page of PAGES) {
    const path = prefix(code, page);
    const response = await fetch(base + path, { redirect: "manual" });
    if (response.status !== 200) {
      fail(path, `status ${response.status}`);
      continue;
    }
    const html = await response.text();
    if (!sitemap.includes(`${site}${path === "/" ? "" : path}</loc>`) && !sitemap.includes(`${site}${path}</loc>`)) fail(path, "not in the sitemap");

    // The site root is "https://host" or "https://host/": the same URL.
    const same = (a, b) => a?.replace(/\/$/, "") === b.replace(/\/$/, "");
    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];
    if (!same(canonical, `${site}${path}`)) fail(path, `canonical is ${canonical}`);

    const alternates = new Map([...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((m) => [m[1], m[2]]));
    for (const sibling of ["en", ...ROUTED_LOCALES]) {
      const expected = `${site}${prefix(sibling, page)}`;
      if (!same(alternates.get(sibling), expected)) fail(path, `hreflang ${sibling} is ${alternates.get(sibling)}, expected ${expected}`);
    }
    if (!same(alternates.get("x-default"), `${site}${page}`)) fail(path, `hreflang x-default is ${alternates.get("x-default")}`);

    if (code !== "en") {
      if (!html.includes(`<div lang="${code}"`)) fail(path, `no <div lang="${code}"> wrapper`);
      if (page === "/" || page === "/faq" || page === "/dock-lock") {
        const ld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map((m) => m[1]);
        if (!ld.some((block) => block.includes(`"inLanguage":"${code}"`))) fail(path, `no JSON-LD with inLanguage ${code}`);
      }
    }
  }
  if (code !== "en") {
    const notes = await fetch(`${base}${prefix(code, "/release-notes")}`, { redirect: "manual" });
    if (notes.status !== 404) fail(prefix(code, "/release-notes"), `status ${notes.status}, the release notes exist in English only`);
  }
}

const nonsense = await fetch(`${base}/xx`, { redirect: "manual" });
if (nonsense.status !== 404) fail("/xx", `status ${nonsense.status}, an unknown language must 404`);

if (problems.length) {
  console.error(`check:routes — ${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`check:routes — ${(1 + ROUTED_LOCALES.length) * PAGES.length} pages in ${1 + ROUTED_LOCALES.length} languages ok`);
