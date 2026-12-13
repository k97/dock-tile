// Localisation for US, UK and AU English (the unprefixed routes, picked by the browser).
// Every other language lives in lib/locales/<code>.ts, is served under /<code> (lib/locale-codes.ts)
// and is loaded only by its own routes, so English pages never ship it.
// Default fallback: AU English
import type { EnglishLocale, RoutedLocale } from "@/lib/locale-codes";

export type Locale = EnglishLocale | RoutedLocale;

export const defaultLocale: EnglishLocale = "en-AU";

/** Every key a language's `marketing` copy must have (a locale file `satisfies` Record<MarketingKey, …>). */
export type MarketingKey = keyof typeof marketingBase;

// v2 marketing copy — only spelling-sensitive strings vary by locale
const marketingBase = {
  heroHeadlineA: "Group your apps.",
  heroHeadlineB: "Declutter your Dock.",
  heroSub:
    "Put a group of apps behind one Dock icon. Click it and they pop up, like a folder on your iPhone.",
  tryIt: "Try it — click a tile",
  tilesTitleA: "Pick your apps. Pick a look.", // nbsp: break after "apps.", never strand "Pick"
  tilesTitleB: "Done.",
  tilesBody:
    "Arrange a tile's apps in the same panel it opens from the Dock. Then pick its icon: its own apps, a symbol or an emoji, on colour or a plain background.",
  tilesAlt: "Dock Tile editing a tile: its popover in the middle, Customise Tile on the right.",
  // "Take a closer look" hotspots on the screenshot — label + one or two sentences each
  tilesSpotPopover: "In This Tile",
  tilesSpotPopoverBody: "Drag apps into order, or hover to remove one. It's the same popover your tile opens.",
  tilesSpotStyle: "Style",
  tilesSpotStyleBody: "App Grid shows the tile's own apps. Or pick a symbol or an emoji.",
  tilesSpotBackground: "Background",
  tilesSpotBackgroundBody: "Colour fills the tile. Mono keeps it white in Light Mode and black in Dark Mode.",
  tilesSpotTile: "Your tile",
  tilesSpotTileBody: "Every change shows on the tile as you make it.",
  tilesSpotPrevious: "Previous",
  tilesSpotNext: "Next",
  tilesSpotClose: "Close",
  tilesSpotLabelEnd: ".", // after the hotspot's bold label, before its sentence
  // What Dock Tile is (first section after the hero), split around the heading's tile
  introTitleA: "Fewer icons.",
  introTitleB: "Same apps.",
  introBefore: "Before",
  introAfter: "With Dock Tile",
  introPoints: [
    { lead: "Not a Finder folder", body: "A Dock folder shows files. A tile is its own app: it sits among your apps and opens them in a panel." },
    { lead: "Looks like it belongs", body: "Each tile is a real Mac app with its own icon, so it sits and magnifies like everything else in your Dock." },
    // The Show in Dock switch alone never touches the Dock; Remove (the action button) does
    { lead: "Easy to take out", body: "Switch off Show in Dock and press Remove. The tile leaves your Dock and stays in Dock Tile for later." },
  ],
  // The card section's heading (Smart Add sets up; menu bar + Ghost stay out of the way)
  cardsTitleA: "Set up for you.",
  cardsTitleB: "Out of your way.",
  smartAddTitle: "Tiles suggested from what you use.",
  smartAddBody:
    "Click +, and Dock Tile groups the apps you use most into ready-made tiles. Pick one and it opens ready to tweak; nothing reaches your Dock until you add it.",
  smartAddPrivacy: "Learned on your Mac. Never leaves your device.",
  ghostTitle: "Out of Command-Tab.",
  ghostBody:
    "Ghost mode keeps tiles out of the app switcher (Command-Tab), so it lists only the apps you're actually using.",
  ghostTip: "Want one in Command-Tab? Switch it on for that tile.",
  dockLockTitleA: "The Dock", // split around the heading's tilted tile
  dockLockTitleB: "stays put.",
  // The Dock Lock animation's two displays are buttons: these are their accessible names
  dockLockMockLeft: "Keep the Dock on the left display",
  dockLockMockRight: "Keep the Dock on the right display",
  dockLockMockHint: "Click a display to lock the Dock there.",
  // Dock Lock is its own tool that ships with Dock Tile, not a tile feature: the lead says so.
  dockLockLead: "Dock Lock comes with Dock Tile.",
  // A teaser: the how and why live on /dock-lock, which the band links to
  dockLockBody: "Pick a screen for the Dock and it stays there, however many displays you use.",
  menuBarTitle: "Your tiles, in the menu bar.",
  menuBarLead: "On from the first launch.",
  menuBarIntro: "A menu bar shortcut comes with Dock Tile.", // bold lead-in, like Dock Lock's
  menuBarBody:
    "The tiles in your Dock and their apps, listed in the menu bar, ready even when the Dock is hidden. Turn it off in Settings any time.",
  // The row of small features: a plain name, then one calm sentence.
  details: [
    { lead: "Keyboard friendly", body: "Arrow keys move through a tile's apps. Return opens, Esc closes." },
    { lead: "In your language", body: "English, 简体中文, 日本語, Deutsch, Русский and Français." },
  ],
  // Feature requests and bug reports (footer + FAQ), both open a GitHub issue
  featureRequest: "Request a feature",
  featureRequestBody: "Tell us what Dock Tile should do next.",
  bugReport: "Report a bug",
  bugReportBody: "Something not working? Tell us what happened and on which macOS.",
  feedbackTitle: "Help shape Dock Tile",
  feedbackNote: "Both open a GitHub issue. No GitHub account? Use Contact support below.",
  ctaButton: "Download Dock Tile",
  ctaMetaOpenSource: "Free & open source",
  ctaMetaAppleSilicon: "Apple silicon",
  ctaMetaMacOS: "macOS 15+", // the floor; MacOSFloorGuardTests reads this file
  // The homepage's line under Download: shows the app is maintained (version, release date from the
  // appcast, notarized), then "Free and open source" → GitHub. No star or download counts.
  proofVersion: "Version",
  proofUpdated: "Updated",
  proofNotarized: "Notarized by Apple",
  proofOpenSource: "Free and open source",
  // Download buttons on a device that can't run the app (Windows, iPhone, Android, Linux)
  copyLinkButton: "Copy link for your Mac",
  copyLinkShort: "Copy link", // the nav pill: its width is a WebKit landmine (design-system.md)
  copyLinkDone: "Link copied",
  // /faq's heading (the homepage FAQ section was replaced by the privacy section, 2026-11-24)
  homeFaqTitleA: "Questions,",
  homeFaqTitleB: "answered.",
  homeFaqMore: "See all questions",
  // /faq's group headings, in page order (app/(site)/faq/faq-content.tsx maps each question to one)
  faqGroups: ["Getting started", "Using tiles", "Dock Lock and displays", "Your Mac and removing it"],
  // Homepage privacy section (where the FAQ section was). Analytics is ON by default in the app
  // (opt-out, General → Share anonymous usage data): say so, never imply opt-in.
  privacyTitleA: "Your Mac.", // split around the heading's tilted tile
  privacyTitleB: "Your data.",
  privacyPoints: [
    { lead: "Never asks who you are", body: "No account, no sign-up, no email address." },
    { lead: "Stays on your Mac", body: "Your tiles and Smart Add's suggestions are worked out on your Mac and never leave it." },
    { lead: "Anonymous stats you can switch off", body: "Anonymous usage stats and crash reports help fix bugs. They're on by default; turn them off in Settings → General." },
    { lead: "Accessibility only for Dock Lock", body: "macOS asks for Accessibility only if you turn on Dock Lock, which needs it to keep the Dock on one screen." },
  ],
  privacyPolicyLink: "Read the privacy policy",
  // Download section (above the footer), split around the heading's tilted tile
  downloadTitleA: "Tidy your", // split around the heading's tilted tile
  downloadTitleB: "Dock today.",
  // Footer columns
  footerFeatures: "Features",
  footerWhatsNew: "What's new",
  footerFaq: "FAQ",
  footerDownload: "Download",
  footerResources: "Resources",
  footerGithub: "GitHub",
  footerContact: "Contact",
  footerCompany: "Company",
  footerAbout: "About",
  footerMadeWithA: "Made with", // © YYYY, Made with ♥ for macOS
  footerMadeWithB: "for macOS",
  footerLove: "love", // the heart's accessible name
  opensInNewTab: "(opens in a new tab)",
  // The footer language picker's name (read aloud); the languages in it are named in their own script
  footerLanguage: "Language",
  // /faq's closing ask, and the Contact button on every ContactCta
  faqCtaTitle: "Still stuck?",
  faqCtaSubtitle: "Send a note and you'll usually hear back within a day.",
  contactSupport: "Contact support",
  // Download button states
  downloading: "Downloading…",
  downloaded: "Downloaded",
  // Footer theme switcher (accessible names)
  themeLight: "Light",
  themeSystem: "System",
  themeDark: "Dark",
  // macOS mocks: the app's own strings (re-check after an app release)
  mockOpenDockTile: "Open Dock Tile…",
  mockQuitDockTile: "Quit Dock Tile",
  mockConfigureTileItem: "Configure Tile…", // menu row
  mockConfigureTile: "Configure Tile", // the grid popover's gear (tooltip + accessible name)
  mockConfigure: "Configure…", // the list popover's last row
  mockPopoverLabel: "{tile} apps", // the hero popover's accessible name; {tile} = the tile's name
  mockClock: "Mon 9:41",
  mockAddTile: "Add a Tile",
  mockBlankTitle: "Create a blank tile",
  mockBlankBody: "Name it, pick an icon and add apps yourself.",
  mockStartFrom: "or start from what you use",
  mockMostUsed: "Most used this week",
  mockFiveApps: "5 apps",
  mockThreeApps: "3 apps",
  // The homepage Dock Lock band's link to /dock-lock, and the footer's
  dockLockPageLink: "How Dock Lock works",
  footerDockLock: "Dock Lock",
  // /dock-lock: answers "the Dock keeps moving to my other monitor". Every claim is the app's own
  // (AppStrings settings.dockLock.*, .claude/rules/dock-lock.md); macOS behaviour only as the app states it.
  dockLockPageEyebrow: "Dock Lock",
  dockLockPageTitle: "Keep the Dock on one display.",
  dockLockPageAnswer:
    "On a Mac with more than one display, the Dock jumps to whichever screen you push the pointer against. Dock Lock keeps it on the display you choose.",
  dockLockPageMetaNoAccount: "No account", // the proof line under the hero's Download: Free & open source · No account · macOS 15+ · Apple silicon
  onThisPage: "On this page", // GuideLayout's sticky contents list (subpages)
  dockLockPageWhyTitle: "Why the Dock moves",
  dockLockPageWhyBody:
    "When “Displays have separate Spaces” is on in System Settings → Desktop & Dock, each display has its own Spaces, and macOS moves the Dock to whichever display you push the pointer against at the Dock's edge: the bottom, or the side for a Dock on the left or right. While that option is on, macOS has no setting to choose which display keeps the Dock.",
  dockLockPageStepsTitle: "Fix it with Dock Lock",
  dockLockPageSteps: [
    "Open Dock Tile, go to Settings → Dock Lock and turn on Lock Dock to one display.",
    "Allow Accessibility access. Dock Tile explains why first, then macOS asks you to turn Dock Tile on in System Settings.",
    "Pick a display under Keep Dock on. The Dock moves there and stays.",
  ],
  dockLockPageStepsNote:
    "Dock Lock remembers your choice for each set of connected displays, so your home desk and your office each keep their own.",
  dockLockPageWithoutTitle: "Without an app",
  dockLockPageWithoutBody:
    "Turn off “Displays have separate Spaces” in System Settings → Desktop & Dock, then log out and back in. macOS then keeps the Dock on the main display. The cost: your displays no longer have separate Spaces, and the Dock can only stay on the main display.",
  // "Without an app": the built-in workaround beside Dock Lock (took the old four benefits' points)
  dockLockPageCompare: {
    builtIn: "Built-in workaround",
    dockLock: "Dock Lock",
    rows: [
      { label: "Which display keeps the Dock", builtIn: "The main display only", dockLock: "Any display you pick" },
      { label: "Separate Spaces on each display", builtIn: "Turned off", dockLock: "Kept" },
      { label: "Log out to apply", builtIn: "Yes", dockLock: "No" },
      { label: "Home and office desks", builtIn: "Follows the main display", dockLock: "Remembers a display for each set of screens" },
      {
        label: "The cost",
        builtIn: "No separate Spaces, and the Dock only on the main display",
        dockLock: "Accessibility access, and a few pixels reserved at the Dock's edge on your other displays",
      },
    ],
  },
  // The Settings → Dock Lock pane replica beside the steps: the app's own strings (settings.dockLock.*)
  dockLockPane: {
    title: "Dock Lock",
    toggle: "Lock Dock to one display",
    anchor: "Keep Dock on",
    display: "Studio Display",
    lockedTo: "Dock is locked to Studio Display",
    note: "Each set of connected displays remembers its own choice.",
    primerTitle: "Allow Accessibility Access",
    notNow: "Not Now",
    continue: "Continue",
  },
  dockLockPageFaqTitle: "Questions about Dock Lock",
  // This page's own questions (and FAQPage markup), worded apart from /faq's "stop the Dock moving"
  dockLockPageFaq: [
    {
      question: "Can I keep the Dock on one screen without an app?",
      answer:
        "Yes, on the main display only. Turn off “Displays have separate Spaces” in System Settings → Desktop & Dock, then log out and back in, and macOS keeps the Dock on the main display. Your displays then lose their separate Spaces. To keep them, or to keep the Dock on another display, use Dock Lock.",
    },
    {
      question: "Why does Dock Lock need Accessibility access?",
      answer:
        "Dock Lock watches pointer movement near the Dock's edge on your other displays and holds the pointer back there, so macOS never moves the Dock to them. macOS lets an app do that only with Accessibility access. Dock Lock reads only pointer movement, not keystrokes, and asks for access only when you turn it on.",
    },
    {
      question: "What happens when I plug in another display?",
      answer:
        "Once the displays settle, Dock Lock moves the Dock to the display you chose for that set of screens. For a set of screens you haven't set up yet, it leaves the Dock where macOS puts it until you pick a display in Settings → Dock Lock.",
    },
    {
      question: "Can my pointer still move between displays?",
      answer:
        "Yes. Dock Lock holds back only a strip a few pixels deep at the Dock's edge on your other displays, so the pointer crosses between screens as usual.",
    },
    {
      question: "Does it work with a Dock on the left or right?",
      answer:
        "Yes. Dock Lock works with the Dock at the bottom, left or right of the screen, and keeps it on the display you choose either way.",
    },
    {
      question: "Does it work with “Displays have separate Spaces” off?",
      answer:
        "Only for the main display. With that option off, macOS keeps the Dock on the main display, so Dock Lock can't move it to another one. To keep the Dock on a display that isn't the main one, turn the option on in System Settings → Desktop & Dock, then log out and back in.",
    },
    {
      question: "Why can't it move the Dock to one of my displays?",
      answer:
        "When another display covers that display's whole Dock edge, such as two equal displays stacked, macOS won't put the Dock there. Shift one display in System Settings → Displays so part of the edge is free, or pick another display.",
    },
    {
      question: "Do I need to use tiles?",
      answer:
        "No. Dock Lock works on its own, without any tiles. The lock holds while Dock Tile is running, so Dock Tile keeps running when you close its window. With a single display, Dock Lock does nothing: the Dock stays where macOS puts it.",
    },
    {
      question: "How do I turn it off?",
      answer:
        "In Dock Tile, go to Settings → Dock Lock and turn off Lock Dock to one display. To turn it off for just the current set of screens, pick Default (follow macOS) under Keep Dock on.",
    },
    {
      question: "Is Dock Lock free?",
      answer:
        "Yes. Dock Lock comes with Dock Tile, which is free and open source, with no account. Turn it on in Settings → Dock Lock.",
    },
  ],
  dockLockPageClosingA: "Pin your", // split around the heading's tilted tile
  dockLockPageClosingB: "Dock today.",
  dockLockPageClosingNote: "Free, open source, no account. Turn it off any time and the Dock goes back to how macOS does it.",
  // Shown under the Download button only when not empty: Spanish and Korean say the app's own windows are still English (the app ships in fr, ru, ja, de and zh-Hans).
  appLanguageNote: "",
} as const;

const marketingUS = {
  ...marketingBase,
  tilesBody:
    "Arrange a tile's apps in the same panel it opens from the Dock. Then pick its icon: its own apps, a symbol or an emoji, on color or a plain background.",
  tilesAlt: "Dock Tile editing a tile: its popover in the middle, Customize Tile on the right.",
  tilesSpotBackgroundBody: "Color fills the tile. Mono keeps it white in Light Mode and black in Dark Mode.",
} as const;


// The legal pages (Privacy, Terms) as data, rendered by components/legal-document.tsx; every routed
// language has its own copy of exactly this shape (lib/locales/<code>.ts). A block is a paragraph `p`,
// a bulleted list `ul` or a heading `h` with an explicit `id` (the anchor and the "On this page" entry:
// never a slug of the text, which is empty for non-Latin headings). Inline markup inside the strings:
// **bold**, `code`, [link text](url) and the placeholders {app}, {author}, {mail} and {license}. An
// internal link ("/privacy") follows the page's language; "en:/privacy" is always the English page.
// `notice` is the translation line a non-English page opens with ("" in English).
// Every statement was checked against the app source (DockTile/) on 2026-11-09. Re-check after a
// release that touches analytics, Smart Add, diagnostics, permissions or updates.
const legalBase = {
  ctaTitle: "Questions?",
  ctaSubtitle: "Send a note and you'll usually hear back within a day.",
  privacy: {
    eyebrow: "Privacy",
    title: "Privacy Policy",
    subtitle: "The short version: your data stays yours.",
    lastUpdated: "Last updated: November 2026",
    notice: "",
    blocks: [
      { p: "{app} is designed with your privacy in mind. This page covers the Mac app and this website. Here's what you need to know:" },
      { h: "What stays on your Mac", id: "what-stays-on-your-mac" },
      { p: "Your tiles, settings and app lists live on your Mac, in these places:" },
      {
        ul: [
          "**Configuration file**: `~/Library/Preferences/com.docktile.configs.json` - stores your tile settings, app lists, and customisations",
          "**Smart Add history**: `~/Library/Preferences/com.docktile.smartadd.json` - which apps you open and when (app identifiers and times, the last 60 days), so the + button can suggest tiles from the apps you use. Suggestions also read the use counts Spotlight already keeps for your apps. This history is kept while {app} runs, even with suggestions switched off in Settings → General.",
          "**Tile apps and a diagnostics log**: `~/Library/Application Support/DockTile/` - the tile apps that appear in your Dock, and a log of recent activity (it names your tiles and their apps; trimmed to the last hour each time the app starts), used to troubleshoot problems.",
        ],
      },
      { p: "None of this is sent anywhere. Smart Add history stays on your Mac even when the analytics below are on. The diagnostics log leaves your Mac only if you copy it yourself (File → Copy Diagnostics) and send it to us." },
      { h: "Permissions", id: "permissions" },
      { p: "{app} uses the following system access:" },
      {
        ul: [
          "**Dock preferences** - to add, remove and reorder tiles. Applying a change restarts the Dock; the app asks you the first time.",
          "**Application Support folder** - to store the tile apps.",
          "**Login items** - to start your tiles when you log in so they respond instantly. On by default; switch it off in Settings → General.",
          "**Accessibility (optional)** - asked for only when you turn on Dock Lock. It lets {app} keep the pointer away from the Dock's edge on your other displays, so the Dock stays on the one you chose. Pointer movement is not recorded.",
        ],
      },
      { h: "Analytics and crash reports", id: "analytics-and-crash-reports" },
      { p: "{app} includes optional, anonymous usage analytics and crash reporting. As a small studio, this is what helps us improve the software: it shows us which features matter and catches crashes we'd otherwise never hear about." },
      { p: "To be upfront about what that means:" },
      {
        ul: [
          "Usage analytics record which features are used (for example, a tile being added, how many apps it has, or which layout it uses) along with a random install identifier, your Mac model, macOS version, app version and approximate region.",
          "Crash reports contain technical details of the error. Occasionally an error includes a file path on your Mac, which can contain your account name.",
          "They never include your tile names, your app lists, or the contents of your files.",
          "This data is **never shared with, or sold to, advertisers or third parties**, and is used only to improve the software and keep it stable.",
          "You can switch it off at any time with the **\"Share anonymous usage data\"** toggle in Settings → General.",
        ],
      },
      { h: "Updates", id: "updates" },
      { p: "Once a day, {app} checks this website for a new version and installs it automatically in the background. The check is a standard web request (your IP address and the app's version); no other information about your Mac is sent. Downloads come from GitHub, which may keep standard server logs as described in [GitHub's Privacy Policy](https://docs.github.com/en/site-policy/privacy-policies)." },
      { h: "This website", id: "this-website" },
      { p: "This website uses Google Analytics to count visits and downloads: the pages you view, the site that sent you, your browser and device type, and your approximate location. It sets analytics cookies to do this. You can block them with your browser's settings or Google's [opt-out add-on](https://tools.google.com/dlpage/gaoptout). The site is hosted on Vercel, which keeps standard server logs." },
      { h: "Feedback and support", id: "feedback-and-support" },
      { p: "If you email us, we use your message and address only to reply. Feature requests and bug reports filed on GitHub are public, so please email diagnostics to us rather than pasting them into an issue." },
      { h: "Third-party services", id: "third-party-services" },
      {
        ul: [
          "**Google Firebase** (Analytics and Crashlytics) - the app's optional analytics and crash reports.",
          "**Google Analytics** - this website's visit counts.",
          "**GitHub** - app downloads, the source code, and public issues.",
          "**Vercel** - hosts this website and the update check.",
        ],
      },
      { p: "There are no advertising SDKs, and we never sell data." },
      { h: "Contact", id: "contact" },
      { p: "If you have questions about this privacy policy, please [get in touch]({mail})." },
    ],
  },
  // The licence section defers to the repo's LICENSE (MIT). Until 2026-11-09 it said the app could not
  // be redistributed, modified or sold, which the MIT License itself permits.
  terms: {
    eyebrow: "Terms",
    title: "Terms of Use",
    subtitle: "",
    lastUpdated: "Last updated: November 2026",
    notice: "",
    blocks: [
      { p: "By downloading and using {app}, you agree to the following terms:" },
      { h: "Licence", id: "licence" },
      { p: "{app} is open source under the [MIT License]({license}). You may use, copy, modify and distribute it under its terms, which include keeping its copyright and permission notice." },
      { h: "Disclaimer of Warranties", id: "disclaimer-of-warranties" },
      { p: "{app} is provided \"as is\" without warranty of any kind, express or implied. {author} does not warrant that the software will be error-free or uninterrupted." },
      { h: "Limitation of Liability", id: "limitation-of-liability" },
      { p: "In no event shall {author} be liable for any damages arising out of the use or inability to use {app}, including but not limited to direct, indirect, incidental, or consequential damages." },
      { h: "What the app does on your Mac", id: "what-the-app-does-on-your-mac" },
      { p: "To work, {app} creates small helper apps for your tiles, changes your Dock and restarts it to apply those changes, starts your tiles at login (unless you switch that off), and, only if you turn on Dock Lock, uses Accessibility access. The [Privacy Policy](/privacy) explains each of these. By using the app, you consent to them." },
      { h: "Updates", id: "updates" },
      { p: "{app} checks for new versions once a day and installs them automatically in the background." },
      { h: "Changes", id: "changes" },
      { p: "These terms may be updated from time to time. Continued use of {app} after changes constitutes acceptance of the new terms." },
      { h: "Contact", id: "contact" },
      { p: "If you have questions about these terms, please [get in touch]({mail})." },
    ],
  },
} as const;

// US spelling for the two words the legal data spells the UK/AU way (the anchor ids stay as they are).
function mapStrings<T>(value: T, fn: (text: string) => string): T {
  if (typeof value === "string") return fn(value) as T;
  if (Array.isArray(value)) return value.map((v) => mapStrings(v, fn)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, k === "id" ? v : mapStrings(v, fn)])
    ) as T;
  }
  return value;
}

export { legalBase as legalEnglish };

const legalUS = mapStrings(legalBase, (text) =>
  text.replace(/\bLicence\b/g, "License").replace(/customisations/g, "customizations")
);

// UK/AU → US spelling for copy rendered from shared data (e.g. release notes),
// where duplicating the whole dataset per locale isn't worth it. Curated word
// map only — word-boundary matched, preserves a leading capital.
const usSpellings: Record<string, string> = {
  behaviour: "behavior",
  behaviours: "behaviors",
  centre: "center",
  centred: "centered",
  colour: "color",
  coloured: "colored",
  colours: "colors",
  customisation: "customization",
  customisations: "customizations",
  customise: "customize",
  customised: "customized",
  customiser: "customizer",
  customising: "customizing",
  favourite: "favorite",
  favourites: "favorites",
  grey: "gray",
  licence: "license",
  licences: "licenses",
  maximise: "maximize",
  maximised: "maximized",
  minimise: "minimize",
  minimised: "minimized",
  optimise: "optimize",
  optimised: "optimized",
  organise: "organize",
  organised: "organized",
  organising: "organizing",
  personalise: "personalize",
  personalised: "personalized",
  recognise: "recognize",
  recognised: "recognized",
  stabilise: "stabilize",
  stabilised: "stabilized",
  synchronise: "synchronize",
  synchronised: "synchronized",
};

const ukSpellingPattern = new RegExp(
  `\\b(${Object.keys(usSpellings).join("|")})\\b`,
  "gi"
);

export function localiseText(text: string, locale: Locale): string {
  if (locale !== "en-US") return text;
  return text.replace(ukSpellingPattern, (match) => {
    const us = usSpellings[match.toLowerCase()];
    if (!us) return match;
    return match[0] === match[0].toUpperCase()
      ? us[0].toUpperCase() + us.slice(1)
      : us;
  });
}

// Names shown in the mocks, keyed by the English the data arrays use (comparisons stay English).
// English shows every name as-is; each routed language maps the ones it translates (lib/locales/<code>.ts).
const noNames: Readonly<Record<string, string>> = {};

// The English content (the unprefixed routes); the other languages are lib/locales/<code>.ts
export const localisedContent = {
  "en-AU": {
    marketing: marketingBase,
    legal: legalBase,
    names: noNames,
    // Hero
    downloadButton: "Download for macOS",

    // FAQ
    faq: [
      {
        slug: "what-macos-version-do-i-need",
        question: "What macOS version do I need?",
        answer: "Dock Tile runs on macOS 15 (Sequoia) and later, on any Mac with Apple silicon (M1 or newer). Intel Macs aren't supported. On macOS 26 (Tahoe) and later, tile icons follow your Icon and widget style (Default, Dark, Clear or Tinted) automatically.",
      },
      {
        slug: "is-it-available-on-the-app-store",
        question: "Is it available on the App Store?",
        answer:
          "No, it's a direct download. Dock Tile builds a small app for each tile and edits your Dock, which apps from the App Store aren't allowed to do.",
      },
      {
        slug: "is-dock-tile-free",
        question: "Is Dock Tile free?",
        answer:
          "Yes. It's free and open source under the MIT licence, with no account, ads or in-app purchases.",
      },
      {
        slug: "what-does-dock-tile-change-on-my-mac",
        question: "What does Dock Tile change on my Mac?",
        answer:
          "It builds a small app for each tile, edits your Dock and restarts it to apply changes (it asks the first time), and starts your tiles at login unless you switch that off. Dock Lock asks for Accessibility access, only if you turn it on. The Privacy Policy covers each of these.",
      },
      {
        slug: "how-do-i-group-apps-into-folders-in-the-mac-dock",
        question: "How do I group apps into folders in the Mac Dock?",
        answer:
          "macOS can't put apps in a folder in the Dock the way an iPhone can. Dock Tile adds that: click + and pick a suggested tile or Create New Tile, add the apps (and folders) that belong together, choose an icon, then click Add. The tile sits in your Dock like any app, and clicking it pops its apps up in a grid or a list. Make as many tiles as you need.",
      },
      {
        slug: "how-is-a-tile-different-from-a-folder-in-the-dock",
        question: "How is a tile different from a folder in the Dock?",
        answer:
          "A folder in the Dock (a stack) sits past the divider and shows the files inside a Finder folder; to hold apps, you'd fill that folder with aliases. A tile sits among your apps and is a small app of its own, with its own icon: a grid of its apps, a symbol or an emoji. It opens its apps in a panel anchored to it. On macOS 26 and later, tiles also follow the Light, Dark, Clear and Tinted icon styles.",
      },
      {
        slug: "how-do-i-stop-the-dock-moving-to-my-other-display",
        question: "How do I stop the Dock moving to my other display?",
        answer:
          "With more than one display, macOS moves the Dock to whichever screen you push the pointer against at the Dock's edge. Dock Lock, which comes with Dock Tile, keeps it on the display you choose: open Settings → Dock Lock, turn on Lock Dock to one display, allow Accessibility access when macOS asks, then pick a display under Keep Dock on. It remembers a display for each set of screens you use.",
      },
      {
        slug: "what-is-a-dock-tile-extension",
        question: "What is a Dock tile extension?",
        answer:
          "It's a macOS feature, not this app. Some apps include a Dock tile plug-in that keeps their Dock icon up to date, and macOS may tell you when one is added. You can see them, and switch them off, in System Settings → General → Login Items & Extensions. Dock Tile, the app on this site, doesn't install one: each of its tiles is a small app of its own.",
      },
      {
        slug: "how-do-i-create-a-new-tile",
        question: "How do I create a new tile?",
        answer:
          'Open Dock Tile, click + in the sidebar and choose a suggested tile or Create New Tile. Name it, add apps, pick its icon, then click Add to put it in your Dock.',
      },
      {
        slug: "can-i-change-a-tiles-icon-after-creating-it",
        question: "Can I change a tile's icon after creating it?",
        answer:
          "Yes. Select the tile and click its icon to open Customise Tile. Show the tile's own apps as a grid, or choose a symbol or an emoji and its background. If the tile is already in your Dock, click Update to apply the new look.",
      },
      {
        slug: "why-doesnt-right-click-show-a-context-menu",
        question: "Why doesn't right-clicking a tile show a menu?",
        answer:
          "By default, tiles run in Ghost mode (hidden from Command-Tab), which doesn't support context menus. Turn on Show in App Switcher for the tile to get one.",
      },
      {
        slug: "why-does-an-app-i-open-from-a-tile-also-show-in-the-dock",
        question: "Why does an app I open from a tile also show in the Dock?",
        answer:
          "macOS gives every running app its own Dock icon, and only the app itself can turn that off, so Dock Tile can't hide it. Some apps have a Hide Dock icon or menu bar only option in their own settings. To make the icon leave the Dock when you quit the app, turn off Show suggested and recent apps in Dock in System Settings → Desktop & Dock. GhostTile, a free third-party tool, can hide an app's Dock icon by modifying the app. That replaces the developer's signature, so the app can lose its saved logins (keychain) and iCloud access, and macOS may ask for its permissions again. The app also leaves Command-Tab and loses its menu bar, and the icon can come back when you open the running app again.",
      },
      {
        slug: "how-do-i-uninstall-a-tile",
        question: "How do I uninstall a tile?",
        answer:
          "Select the tile, turn off Show in Dock, then click Remove from Dock. The tile stays in Dock Tile for later. To delete it for good, click the trash button. You can also drag the tile out of the Dock like any app.",
      },
      {
        slug: "how-do-i-uninstall-dock-tile",
        question: "How do I uninstall Dock Tile?",
        answer:
          "Open Dock Tile and delete each tile with the trash button, which also takes it out of your Dock. Turn off Start tiles at login in Settings → General, quit Dock Tile, then move it to the Bin. For a clean slate, also delete ~/Library/Application Support/DockTile/ and the files starting with com.docktile in ~/Library/Preferences/. If you only move the app to the Bin, the tiles in your Dock keep working: drag them out, then delete that folder.",
      },
      {
        slug: "how-many-tiles-can-i-create",
        question: "How many tiles can I create?",
        answer:
          "There's no hard limit. You can create as many tiles as you need to organise your apps and workflows.",
      },
      {
        slug: "can-i-add-folders-to-a-tile",
        question: "Can I add folders to a tile?",
        answer:
          "Yes. When you add items to a tile, you can pick folders as well as apps. Click one and it opens in Finder.",
      },
      {
        slug: "do-tiles-sync-across-macs",
        question: "Do tiles sync across Macs?",
        answer:
          "Not currently. Tile configurations are stored locally on each Mac. We may add iCloud sync in a future update.",
      },
      {
        slug: "can-i-reorder-apps-within-a-tile",
        question: "Can I reorder apps within a tile?",
        answer:
          "Yes. In the tile's In This Tile list, drag an app to a new spot. It's the same panel your tile opens from the Dock, so the order you see is the order you get. If the tile is already in your Dock, click Update to apply it.",
      },
      {
        slug: "whats-the-difference-between-grid-and-list-layout",
        question: "What's the difference between Grid and List layout?",
        answer:
          "Grid layout shows apps as icons in a grid (like iOS folders). List layout shows apps in a vertical menu with names, similar to the Dock's folder view.",
      },
      {
        slug: "how-do-i-back-up-my-tiles",
        question: "How do I back up my tiles?",
        answer:
          "Your tile configurations are stored in ~/Library/Preferences/com.docktile.configs.json. Back up this file to preserve your tiles.",
      },
    ],

    // Footer
    privacy: "Privacy",
    terms: "Terms",
  },

  "en-GB": {
    marketing: marketingBase,
    legal: legalBase,
    names: noNames,
    // Hero
    downloadButton: "Download for macOS",

    // FAQ
    faq: [
      {
        slug: "what-macos-version-do-i-need",
        question: "What macOS version do I need?",
        answer: "Dock Tile runs on macOS 15 (Sequoia) and later, on any Mac with Apple silicon (M1 or newer). Intel Macs aren't supported. On macOS 26 (Tahoe) and later, tile icons follow your Icon and widget style (Default, Dark, Clear or Tinted) automatically.",
      },
      {
        slug: "is-it-available-on-the-app-store",
        question: "Is it available on the App Store?",
        answer:
          "No, it's a direct download. Dock Tile builds a small app for each tile and edits your Dock, which apps from the App Store aren't allowed to do.",
      },
      {
        slug: "is-dock-tile-free",
        question: "Is Dock Tile free?",
        answer:
          "Yes. It's free and open source under the MIT licence, with no account, ads or in-app purchases.",
      },
      {
        slug: "what-does-dock-tile-change-on-my-mac",
        question: "What does Dock Tile change on my Mac?",
        answer:
          "It builds a small app for each tile, edits your Dock and restarts it to apply changes (it asks the first time), and starts your tiles at login unless you switch that off. Dock Lock asks for Accessibility access, only if you turn it on. The Privacy Policy covers each of these.",
      },
      {
        slug: "how-do-i-group-apps-into-folders-in-the-mac-dock",
        question: "How do I group apps into folders in the Mac Dock?",
        answer:
          "macOS can't put apps in a folder in the Dock the way an iPhone can. Dock Tile adds that: click + and pick a suggested tile or Create New Tile, add the apps (and folders) that belong together, choose an icon, then click Add. The tile sits in your Dock like any app, and clicking it pops its apps up in a grid or a list. Make as many tiles as you need.",
      },
      {
        slug: "how-is-a-tile-different-from-a-folder-in-the-dock",
        question: "How is a tile different from a folder in the Dock?",
        answer:
          "A folder in the Dock (a stack) sits past the divider and shows the files inside a Finder folder; to hold apps, you'd fill that folder with aliases. A tile sits among your apps and is a small app of its own, with its own icon: a grid of its apps, a symbol or an emoji. It opens its apps in a panel anchored to it. On macOS 26 and later, tiles also follow the Light, Dark, Clear and Tinted icon styles.",
      },
      {
        slug: "how-do-i-stop-the-dock-moving-to-my-other-display",
        question: "How do I stop the Dock moving to my other display?",
        answer:
          "With more than one display, macOS moves the Dock to whichever screen you push the pointer against at the Dock's edge. Dock Lock, which comes with Dock Tile, keeps it on the display you choose: open Settings → Dock Lock, turn on Lock Dock to one display, allow Accessibility access when macOS asks, then pick a display under Keep Dock on. It remembers a display for each set of screens you use.",
      },
      {
        slug: "what-is-a-dock-tile-extension",
        question: "What is a Dock tile extension?",
        answer:
          "It's a macOS feature, not this app. Some apps include a Dock tile plug-in that keeps their Dock icon up to date, and macOS may tell you when one is added. You can see them, and switch them off, in System Settings → General → Login Items & Extensions. Dock Tile, the app on this site, doesn't install one: each of its tiles is a small app of its own.",
      },
      {
        slug: "how-do-i-create-a-new-tile",
        question: "How do I create a new tile?",
        answer:
          'Open Dock Tile, click + in the sidebar and choose a suggested tile or Create New Tile. Name it, add apps, pick its icon, then click Add to put it in your Dock.',
      },
      {
        slug: "can-i-change-a-tiles-icon-after-creating-it",
        question: "Can I change a tile's icon after creating it?",
        answer:
          "Yes. Select the tile and click its icon to open Customise Tile. Show the tile's own apps as a grid, or choose a symbol or an emoji and its background. If the tile is already in your Dock, click Update to apply the new look.",
      },
      {
        slug: "why-doesnt-right-click-show-a-context-menu",
        question: "Why doesn't right-clicking a tile show a menu?",
        answer:
          "By default, tiles run in Ghost mode (hidden from Command-Tab), which doesn't support context menus. Turn on Show in App Switcher for the tile to get one.",
      },
      {
        slug: "why-does-an-app-i-open-from-a-tile-also-show-in-the-dock",
        question: "Why does an app I open from a tile also show in the Dock?",
        answer:
          "macOS gives every running app its own Dock icon, and only the app itself can turn that off, so Dock Tile can't hide it. Some apps have a Hide Dock icon or menu bar only option in their own settings. To make the icon leave the Dock when you quit the app, turn off Show suggested and recent apps in Dock in System Settings → Desktop & Dock. GhostTile, a free third-party tool, can hide an app's Dock icon by modifying the app. That replaces the developer's signature, so the app can lose its saved logins (keychain) and iCloud access, and macOS may ask for its permissions again. The app also leaves Command-Tab and loses its menu bar, and the icon can come back when you open the running app again.",
      },
      {
        slug: "how-do-i-uninstall-a-tile",
        question: "How do I uninstall a tile?",
        answer:
          "Select the tile, turn off Show in Dock, then click Remove from Dock. The tile stays in Dock Tile for later. To delete it for good, click the trash button. You can also drag the tile out of the Dock like any app.",
      },
      {
        slug: "how-do-i-uninstall-dock-tile",
        question: "How do I uninstall Dock Tile?",
        answer:
          "Open Dock Tile and delete each tile with the trash button, which also takes it out of your Dock. Turn off Start tiles at login in Settings → General, quit Dock Tile, then move it to the Bin. For a clean slate, also delete ~/Library/Application Support/DockTile/ and the files starting with com.docktile in ~/Library/Preferences/. If you only move the app to the Bin, the tiles in your Dock keep working: drag them out, then delete that folder.",
      },
      {
        slug: "how-many-tiles-can-i-create",
        question: "How many tiles can I create?",
        answer:
          "There's no hard limit. You can create as many tiles as you need to organise your apps and workflows.",
      },
      {
        slug: "can-i-add-folders-to-a-tile",
        question: "Can I add folders to a tile?",
        answer:
          "Yes. When you add items to a tile, you can pick folders as well as apps. Click one and it opens in Finder.",
      },
      {
        slug: "do-tiles-sync-across-macs",
        question: "Do tiles sync across Macs?",
        answer:
          "Not currently. Tile configurations are stored locally on each Mac. We may add iCloud sync in a future update.",
      },
      {
        slug: "can-i-reorder-apps-within-a-tile",
        question: "Can I reorder apps within a tile?",
        answer:
          "Yes. In the tile's In This Tile list, drag an app to a new spot. It's the same panel your tile opens from the Dock, so the order you see is the order you get. If the tile is already in your Dock, click Update to apply it.",
      },
      {
        slug: "whats-the-difference-between-grid-and-list-layout",
        question: "What's the difference between Grid and List layout?",
        answer:
          "Grid layout shows apps as icons in a grid (like iOS folders). List layout shows apps in a vertical menu with names, similar to the Dock's folder view.",
      },
      {
        slug: "how-do-i-back-up-my-tiles",
        question: "How do I back up my tiles?",
        answer:
          "Your tile configurations are stored in ~/Library/Preferences/com.docktile.configs.json. Back up this file to preserve your tiles.",
      },
    ],

    // Footer
    privacy: "Privacy",
    terms: "Terms",
  },

  "en-US": {
    marketing: marketingUS,
    legal: legalUS,
    names: noNames,
    // Hero
    downloadButton: "Download for macOS",

    // FAQ
    faq: [
      {
        slug: "what-macos-version-do-i-need",
        question: "What macOS version do I need?",
        answer: "Dock Tile runs on macOS 15 (Sequoia) and later, on any Mac with Apple silicon (M1 or newer). Intel Macs aren't supported. On macOS 26 (Tahoe) and later, tile icons follow your Icon and widget style (Default, Dark, Clear or Tinted) automatically.",
      },
      {
        slug: "is-it-available-on-the-app-store",
        question: "Is it available on the App Store?",
        answer:
          "No, it's a direct download. Dock Tile builds a small app for each tile and edits your Dock, which apps from the App Store aren't allowed to do.",
      },
      {
        slug: "is-dock-tile-free",
        question: "Is Dock Tile free?",
        answer:
          "Yes. It's free and open source under the MIT license, with no account, ads or in-app purchases.",
      },
      {
        slug: "what-does-dock-tile-change-on-my-mac",
        question: "What does Dock Tile change on my Mac?",
        answer:
          "It builds a small app for each tile, edits your Dock and restarts it to apply changes (it asks the first time), and starts your tiles at login unless you switch that off. Dock Lock asks for Accessibility access, only if you turn it on. The Privacy Policy covers each of these.",
      },
      {
        slug: "how-do-i-group-apps-into-folders-in-the-mac-dock",
        question: "How do I group apps into folders in the Mac Dock?",
        answer:
          "macOS can't put apps in a folder in the Dock the way an iPhone can. Dock Tile adds that: click + and pick a suggested tile or Create New Tile, add the apps (and folders) that belong together, choose an icon, then click Add. The tile sits in your Dock like any app, and clicking it pops its apps up in a grid or a list. Make as many tiles as you need.",
      },
      {
        slug: "how-is-a-tile-different-from-a-folder-in-the-dock",
        question: "How is a tile different from a folder in the Dock?",
        answer:
          "A folder in the Dock (a stack) sits past the divider and shows the files inside a Finder folder; to hold apps, you'd fill that folder with aliases. A tile sits among your apps and is a small app of its own, with its own icon: a grid of its apps, a symbol or an emoji. It opens its apps in a panel anchored to it. On macOS 26 and later, tiles also follow the Light, Dark, Clear and Tinted icon styles.",
      },
      {
        slug: "how-do-i-stop-the-dock-moving-to-my-other-display",
        question: "How do I stop the Dock moving to my other display?",
        answer:
          "With more than one display, macOS moves the Dock to whichever screen you push the pointer against at the Dock's edge. Dock Lock, which comes with Dock Tile, keeps it on the display you choose: open Settings → Dock Lock, turn on Lock Dock to one display, allow Accessibility access when macOS asks, then pick a display under Keep Dock on. It remembers a display for each set of screens you use.",
      },
      {
        slug: "what-is-a-dock-tile-extension",
        question: "What is a Dock tile extension?",
        answer:
          "It's a macOS feature, not this app. Some apps include a Dock tile plug-in that keeps their Dock icon up to date, and macOS may tell you when one is added. You can see them, and switch them off, in System Settings → General → Login Items & Extensions. Dock Tile, the app on this site, doesn't install one: each of its tiles is a small app of its own.",
      },
      {
        slug: "how-do-i-create-a-new-tile",
        question: "How do I create a new tile?",
        answer:
          'Open Dock Tile, click + in the sidebar and choose a suggested tile or Create New Tile. Name it, add apps, pick its icon, then click Add to put it in your Dock.',
      },
      {
        slug: "can-i-change-a-tiles-icon-after-creating-it",
        question: "Can I change a tile's icon after creating it?",
        answer:
          "Yes. Select the tile and click its icon to open Customize Tile. Show the tile's own apps as a grid, or choose a symbol or an emoji and its background. If the tile is already in your Dock, click Update to apply the new look.",
      },
      {
        slug: "why-doesnt-right-click-show-a-context-menu",
        question: "Why doesn't right-clicking a tile show a menu?",
        answer:
          "By default, tiles run in Ghost mode (hidden from Command-Tab), which doesn't support context menus. Turn on Show in App Switcher for the tile to get one.",
      },
      {
        slug: "why-does-an-app-i-open-from-a-tile-also-show-in-the-dock",
        question: "Why does an app I open from a tile also show in the Dock?",
        answer:
          "macOS gives every running app its own Dock icon, and only the app itself can turn that off, so Dock Tile can't hide it. Some apps have a Hide Dock icon or menu bar only option in their own settings. To make the icon leave the Dock when you quit the app, turn off Show suggested and recent apps in Dock in System Settings → Desktop & Dock. GhostTile, a free third-party tool, can hide an app's Dock icon by modifying the app. That replaces the developer's signature, so the app can lose its saved logins (keychain) and iCloud access, and macOS may ask for its permissions again. The app also leaves Command-Tab and loses its menu bar, and the icon can come back when you open the running app again.",
      },
      {
        slug: "how-do-i-uninstall-a-tile",
        question: "How do I uninstall a tile?",
        answer:
          "Select the tile, turn off Show in Dock, then click Remove from Dock. The tile stays in Dock Tile for later. To delete it for good, click the trash button. You can also drag the tile out of the Dock like any app.",
      },
      {
        slug: "how-do-i-uninstall-dock-tile",
        question: "How do I uninstall Dock Tile?",
        answer:
          "Open Dock Tile and delete each tile with the trash button, which also takes it out of your Dock. Turn off Start tiles at login in Settings → General, quit Dock Tile, then move it to the Trash. For a clean slate, also delete ~/Library/Application Support/DockTile/ and the files starting with com.docktile in ~/Library/Preferences/. If you only move the app to the Trash, the tiles in your Dock keep working: drag them out, then delete that folder.",
      },
      {
        slug: "how-many-tiles-can-i-create",
        question: "How many tiles can I create?",
        answer:
          "There's no hard limit. You can create as many tiles as you need to organize your apps and workflows.",
      },
      {
        slug: "can-i-add-folders-to-a-tile",
        question: "Can I add folders to a tile?",
        answer:
          "Yes. When you add items to a tile, you can pick folders as well as apps. Click one and it opens in Finder.",
      },
      {
        slug: "do-tiles-sync-across-macs",
        question: "Do tiles sync across Macs?",
        answer:
          "Not currently. Tile configurations are stored locally on each Mac. We may add iCloud sync in a future update.",
      },
      {
        slug: "can-i-reorder-apps-within-a-tile",
        question: "Can I reorder apps within a tile?",
        answer:
          "Yes. In the tile's In This Tile list, drag an app to a new spot. It's the same panel your tile opens from the Dock, so the order you see is the order you get. If the tile is already in your Dock, click Update to apply it.",
      },
      {
        slug: "whats-the-difference-between-grid-and-list-layout",
        question: "What's the difference between Grid and List layout?",
        answer:
          "Grid layout shows apps as icons in a grid (like iOS folders). List layout shows apps in a vertical menu with names, similar to the Dock's folder view.",
      },
      {
        slug: "how-do-i-back-up-my-tiles",
        question: "How do I back up my tiles?",
        answer:
          "Your tile configurations are stored in ~/Library/Preferences/com.docktile.configs.json. Back up this file to preserve your tiles.",
      },
    ],

    // Footer
    privacy: "Privacy",
    terms: "Terms",
  },

} as const;


// Helper to get content for a locale with fallback to AU
export function getContent(locale: EnglishLocale = defaultLocale) {
  return localisedContent[locale] || localisedContent[defaultLocale];
}

// Detect the English variant from the browser (client-side only)
export function detectLocale(): EnglishLocale {
  if (typeof window === "undefined") {
    return defaultLocale;
  }

  const browserLocale = navigator.language;

  if (browserLocale.startsWith("en-US")) {
    return "en-US";
  }
  if (browserLocale.startsWith("en-GB")) {
    return "en-GB";
  }
  // Default to AU for all other English variants
  return "en-AU";
}
