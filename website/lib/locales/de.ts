import type { MarketingKey } from "@/lib/i18n";
import type { LocaleFile } from "@/lib/locale-types";

// German (machine-first, to be reviewed by a native speaker). Register: du (as Apple's German and the app
// do). Terms follow docs/l10n/GLOSSARY.md and the app's own German strings (Localizable.xcstrings): Kachel,
// Popover, Dock-Sperre, Smart Add, Entfernen, Im Dock anzeigen, Im App-Umschalter zeigen, Einstellungen →
// Allgemein, Bedienungshilfen, Anmeldeobjekte. Apple's own names follow a German Mac (Systemeinstellungen,
// Schreibtisch & Dock, Monitore, Papierkorb; Befehlstaste-Tabulatortaste). Quotes are „…“. The site hyphenates
// German itself (hyphens: auto), so no soft hyphens. "Dock Tile" is never translated. The macOS floor is
// checked by hand here (MacOSFloorGuardTests reads only English).
const marketingDe = {
  heroHeadlineA: "Gruppiere deine Apps.",
  heroHeadlineB: "Räum dein Dock auf.",
  heroSub:
    "Packe eine Gruppe von Apps hinter ein einziges Dock-Symbol. Klicke darauf, und sie erscheinen – wie ein Ordner auf deinem iPhone.",
  tryIt: "Probier es aus – klicke auf eine Kachel",
  tilesTitleA: "Wähle deine Apps. Wähle deinen Look.", // nbsp: break after "Apps.", never strand "Wähle"
  tilesTitleB: "Fertig.",
  tilesBody:
    "Ordne die Apps einer Kachel in demselben Fenster an, das sich auch aus dem Dock öffnet. Wähle dann das Kachelsymbol: die eigenen Apps der Kachel, ein Symbol oder ein Emoji, auf Farbe oder einem schlichten Hintergrund.",
  tilesAlt: "Dock Tile beim Bearbeiten einer Kachel: in der Mitte ihr Popover, rechts „Kachel anpassen“.",
  tilesSpotPopover: "In dieser Kachel",
  tilesSpotPopoverBody: "Ziehe Apps in die gewünschte Reihenfolge oder fahre darüber, um eine zu entfernen. Es ist dasselbe Popover, das sich bei deiner Kachel öffnet.",
  tilesSpotStyle: "Stil",
  tilesSpotStyleBody: "„App-Raster“ zeigt die eigenen Apps der Kachel. Oder wähle ein Symbol oder ein Emoji.",
  tilesSpotBackground: "Hintergrund",
  tilesSpotBackgroundBody: "„Farbe“ füllt die Kachel. „Mono“ ist bei „Hell“ weiß und bei „Dunkel“ schwarz.",
  tilesSpotTile: "Deine Kachel",
  tilesSpotTileBody: "Jede Änderung siehst du sofort auf der Kachel.",
  tilesSpotPrevious: "Zurück",
  tilesSpotNext: "Weiter",
  tilesSpotClose: "Schließen",
  tilesSpotLabelEnd: ".",
  introTitleA: "Weniger Symbole.",
  introTitleB: "Dieselben Apps.",
  introBefore: "Vorher",
  introAfter: "Mit Dock Tile",
  introPoints: [
    { lead: "Kein Finder-Ordner", body: "Ein Ordner im Dock zeigt Dateien. Eine Kachel ist eine eigene App: Sie steht zwischen deinen Apps und öffnet sie in einem Fenster." },
    { lead: "Fügt sich nahtlos ein", body: "Jede Kachel ist eine echte Mac-App mit eigenem Symbol, sitzt also im Dock und vergrößert sich wie alles andere dort." },
    { lead: "Schnell wieder entfernt", body: "Deaktiviere „Im Dock anzeigen“ und klicke auf „Entfernen“. Die Kachel verlässt dein Dock und bleibt für später in Dock Tile." },
  ],
  cardsTitleA: "Für dich eingerichtet.",
  cardsTitleB: "Nie im Weg.",
  smartAddTitle: "Kachelvorschläge aus dem, was du nutzt.",
  smartAddBody:
    "Klicke auf +, und Dock Tile gruppiert die Apps, die du am häufigsten nutzt, zu fertigen Kacheln. Wähle eine aus, dann öffnet sie sich zum Anpassen; in dein Dock gelangt nichts, bevor du es hinzufügst.",
  smartAddPrivacy: "Auf deinem Mac ermittelt. Verlässt nie dein Gerät.",
  ghostTitle: "Nicht im App-Umschalter.",
  ghostBody:
    "Der Ghost-Modus hält Kacheln aus dem App-Umschalter (Befehlstaste-Tabulatortaste) heraus, sodass dort nur die Apps stehen, die du wirklich nutzt.",
  ghostTip: "Soll eine Kachel im App-Umschalter erscheinen? Aktiviere dafür „Im App-Umschalter zeigen“.",
  dockLockTitleA: "Das Dock",
  dockLockTitleB: "bleibt, wo es ist.",
  dockLockMockLeft: "Dock auf dem linken Bildschirm halten",
  dockLockMockRight: "Dock auf dem rechten Bildschirm halten",
  dockLockMockHint: "Klicke auf einen Bildschirm, um das Dock dort zu fixieren.",
  dockLockLead: "Die Dock-Sperre ist in Dock Tile enthalten.",
  dockLockBody: "Wähle einen Bildschirm für das Dock, und es bleibt dort – egal, wie viele Bildschirme du nutzt.",
  menuBarTitle: "Deine Kacheln in der Menüleiste.",
  menuBarLead: "Ab dem ersten Start aktiv.",
  menuBarIntro: "Ein Schnellzugriff in der Menüleiste ist in Dock Tile enthalten.",
  menuBarBody:
    "Die Kacheln in deinem Dock und ihre Apps, in der Menüleiste aufgelistet – auch bei ausgeblendetem Dock sofort bereit. Du kannst das jederzeit in den Einstellungen deaktivieren.",
  details: [
    { lead: "Tastaturfreundlich", body: "Mit den Pfeiltasten bewegst du dich durch die Apps einer Kachel. Return öffnet, Esc schließt." },
    { lead: "In deiner Sprache", body: "English, 简体中文, 日本語, Deutsch, Русский und Français." },
  ],
  featureRequest: "Funktion vorschlagen",
  featureRequestBody: "Sag uns, was Dock Tile als Nächstes können soll.",
  bugReport: "Fehler melden",
  bugReportBody: "Etwas funktioniert nicht? Sag uns, was passiert ist und unter welchem macOS.",
  feedbackTitle: "Gestalte Dock Tile mit",
  feedbackNote: "Beides öffnet ein GitHub-Issue. Kein GitHub-Konto? Nutze unten „Support kontaktieren“.",
  ctaButton: "Dock Tile laden",
  ctaMetaOpenSource: "Kostenlos & Open Source",
  ctaMetaAppleSilicon: "Apple Silicon",
  ctaMetaMacOS: "macOS 15+",
  proofVersion: "Version",
  proofUpdated: "Aktualisiert",
  proofNotarized: "Von Apple notarisiert",
  proofOpenSource: "Kostenlos und Open Source",
  copyLinkButton: "Link für deinen Mac kopieren",
  copyLinkShort: "Link kopieren",
  copyLinkDone: "Link kopiert",
  homeFaqTitleA: "Fragen,",
  homeFaqTitleB: "beantwortet.",
  homeFaqMore: "Alle Fragen ansehen",
  faqGroups: ["Erste Schritte", "Kacheln nutzen", "Dock-Sperre und Bildschirme", "Dein Mac und das Entfernen"],
  privacyTitleA: "Dein Mac.",
  privacyTitleB: "Deine Daten.",
  privacyPoints: [
    { lead: "Fragt nie, wer du bist", body: "Kein Konto, keine Registrierung, keine E-Mail-Adresse." },
    { lead: "Bleibt auf deinem Mac", body: "Deine Kacheln und die Vorschläge von Smart Add werden auf deinem Mac berechnet und verlassen ihn nie." },
    { lead: "Anonyme Statistiken zum Abschalten", body: "Anonyme Nutzungsstatistiken und Absturzberichte helfen, Fehler zu beheben. Sie sind standardmäßig aktiviert; deaktiviere sie unter Einstellungen → Allgemein." },
    { lead: "Bedienungshilfen nur für die Dock-Sperre", body: "macOS fragt nur dann nach dem Zugriff auf Bedienungshilfen, wenn du die Dock-Sperre aktivierst, die ihn braucht, um das Dock auf einem Bildschirm zu halten." },
  ],
  privacyPolicyLink: "Datenschutzerklärung lesen",
  downloadTitleA: "Räum dein",
  downloadTitleB: "Dock noch heute auf.",
  footerFeatures: "Funktionen",
  footerWhatsNew: "Neuigkeiten",
  footerFaq: "FAQ",
  footerDownload: "Download",
  footerResources: "Ressourcen",
  footerGithub: "GitHub",
  footerContact: "Kontakt",
  footerCompany: "Unternehmen",
  footerAbout: "Über uns",
  footerMadeWithA: "Mit",
  footerMadeWithB: "für macOS gemacht",
  footerLove: "Liebe",
  opensInNewTab: "(öffnet in einem neuen Tab)",
  footerLanguage: "Sprache",
  faqCtaTitle: "Noch Fragen?",
  faqCtaSubtitle: "Schreib uns – meist antworten wir innerhalb eines Tages.",
  contactSupport: "Support kontaktieren",
  downloading: "Wird geladen …",
  downloaded: "Geladen",
  themeLight: "Hell",
  themeSystem: "System",
  themeDark: "Dunkel",
  mockOpenDockTile: "Dock Tile öffnen …",
  mockQuitDockTile: "Dock Tile beenden",
  mockConfigureTileItem: "Kachel konfigurieren …",
  mockConfigureTile: "Kachel konfigurieren",
  mockConfigure: "Konfigurieren …",
  mockPopoverLabel: "Apps in {tile}",
  mockClock: "Mo. 9:41",
  mockAddTile: "Kachel hinzufügen",
  mockBlankTitle: "Leere Kachel erstellen",
  mockBlankBody: "Gib ihr einen Namen, wähle ein Symbol und füge selbst Apps hinzu.",
  mockStartFrom: "oder starte mit dem, was du nutzt",
  mockMostUsed: "Meistgenutzt diese Woche",
  mockFiveApps: "5 Apps",
  mockThreeApps: "3 Apps",
  dockLockPageLink: "So funktioniert die Dock-Sperre",
  footerDockLock: "Dock-Sperre",
  dockLockPageEyebrow: "Dock-Sperre",
  dockLockPageTitle: "Das Dock auf einem Bildschirm halten.",
  dockLockPageAnswer:
    "Auf einem Mac mit mehr als einem Bildschirm springt das Dock auf den Bildschirm, gegen dessen Rand du den Zeiger drückst. Die Dock-Sperre hält es auf dem Bildschirm deiner Wahl.",
  dockLockPageMetaNoAccount: "Kein Konto",
  onThisPage: "Auf dieser Seite",
  dockLockPageWhyTitle: "Warum das Dock wandert",
  dockLockPageWhyBody:
    "Ist in Systemeinstellungen → Schreibtisch & Dock die Option „Monitore verwenden verschiedene Spaces“ aktiviert, hat jeder Bildschirm eigene Spaces, und macOS bewegt das Dock auf den Bildschirm, gegen dessen Dock-Rand du den Zeiger drückst: unten oder, bei einem Dock links oder rechts, an der Seite. Solange diese Option aktiviert ist, bietet macOS keine Einstellung, um zu wählen, welcher Bildschirm das Dock behält.",
  dockLockPageStepsTitle: "Mit der Dock-Sperre beheben",
  dockLockPageSteps: [
    "Öffne Dock Tile, gehe zu Einstellungen → Dock-Sperre und aktiviere „Dock auf einem Bildschirm fixieren“.",
    "Erlaube den Zugriff auf Bedienungshilfen. Dock Tile erklärt zuerst, warum; dann bittet dich macOS, Dock Tile in den Systemeinstellungen zu aktivieren.",
    "Wähle unter „Dock fixieren auf“ einen Bildschirm. Das Dock wechselt dorthin und bleibt dort.",
  ],
  dockLockPageStepsNote:
    "Die Dock-Sperre merkt sich deine Wahl für jede Kombination angeschlossener Bildschirme, sodass dein Schreibtisch zu Hause und dein Büro jeweils ihre eigene behalten.",
  dockLockPageWithoutTitle: "Ohne App",
  dockLockPageWithoutBody:
    "Deaktiviere in Systemeinstellungen → Schreibtisch & Dock die Option „Monitore verwenden verschiedene Spaces“ und melde dich ab und wieder an. Danach hält macOS das Dock auf dem Hauptbildschirm. Der Preis: Deine Bildschirme haben keine getrennten Spaces mehr, und das Dock kann nur auf dem Hauptbildschirm bleiben.",
  dockLockPageCompare: {
    builtIn: "Integrierter Workaround",
    dockLock: "Dock-Sperre",
    rows: [
      { label: "Welcher Bildschirm das Dock behält", builtIn: "Nur der Hauptbildschirm", dockLock: "Jeder Bildschirm deiner Wahl" },
      { label: "Getrennte Spaces auf jedem Bildschirm", builtIn: "Deaktiviert", dockLock: "Bleiben erhalten" },
      { label: "Zum Anwenden abmelden", builtIn: "Ja", dockLock: "Nein" },
      { label: "Schreibtische zu Hause und im Büro", builtIn: "Folgt dem Hauptbildschirm", dockLock: "Merkt sich einen Bildschirm für jede Bildschirmkombination" },
      {
        label: "Der Preis",
        builtIn: "Keine getrennten Spaces, und das Dock nur auf dem Hauptbildschirm",
        dockLock: "Zugriff auf Bedienungshilfen und ein paar reservierte Pixel am Dock-Rand deiner anderen Bildschirme",
      },
    ],
  },
  dockLockPane: {
    title: "Dock-Sperre",
    toggle: "Dock auf einem Bildschirm fixieren",
    anchor: "Dock fixieren auf",
    display: "Studio Display",
    lockedTo: "Dock ist auf Studio Display fixiert",
    note: "Jede Kombination angeschlossener Bildschirme merkt sich ihre eigene Auswahl.",
    primerTitle: "Zugriff auf Bedienungshilfen erlauben",
    notNow: "Später",
    continue: "Fortfahren",
  },
  dockLockPageFaqTitle: "Fragen zur Dock-Sperre",
  dockLockPageFaq: [
    {
      question: "Kann ich das Dock ohne App auf einem Bildschirm halten?",
      answer:
        "Ja, aber nur auf dem Hauptbildschirm. Deaktiviere in Systemeinstellungen → Schreibtisch & Dock die Option „Monitore verwenden verschiedene Spaces“ und melde dich ab und wieder an, dann hält macOS das Dock auf dem Hauptbildschirm. Deine Bildschirme verlieren dann ihre getrennten Spaces. Um sie zu behalten oder das Dock auf einem anderen Bildschirm zu halten, nutze die Dock-Sperre.",
    },
    {
      question: "Warum braucht die Dock-Sperre Zugriff auf Bedienungshilfen?",
      answer:
        "Die Dock-Sperre beobachtet die Zeigerbewegung am Dock-Rand deiner anderen Bildschirme und hält den Zeiger dort zurück, damit macOS das Dock nie auf sie verschiebt. macOS erlaubt einer App das nur mit Zugriff auf Bedienungshilfen. Die Dock-Sperre liest nur die Zeigerbewegung, keine Tastenanschläge, und fragt den Zugriff nur ab, wenn du sie aktivierst.",
    },
    {
      question: "Was passiert, wenn ich einen weiteren Bildschirm anschließe?",
      answer:
        "Sobald sich die Bildschirme eingependelt haben, verschiebt die Dock-Sperre das Dock auf den Bildschirm, den du für diese Bildschirmkombination gewählt hast. Bei einer Kombination, die du noch nicht eingerichtet hast, lässt sie das Dock dort, wo macOS es platziert, bis du unter Einstellungen → Dock-Sperre einen Bildschirm wählst.",
    },
    {
      question: "Kann sich mein Zeiger weiterhin zwischen Bildschirmen bewegen?",
      answer:
        "Ja. Die Dock-Sperre hält nur einen wenige Pixel tiefen Streifen am Dock-Rand deiner anderen Bildschirme zurück, sodass der Zeiger wie gewohnt zwischen den Bildschirmen wechselt.",
    },
    {
      question: "Funktioniert es mit einem Dock links oder rechts?",
      answer:
        "Ja. Die Dock-Sperre funktioniert mit dem Dock unten, links oder rechts auf dem Bildschirm und hält es in jedem Fall auf dem Bildschirm deiner Wahl.",
    },
    {
      question: "Funktioniert es, wenn „Monitore verwenden verschiedene Spaces“ deaktiviert ist?",
      answer:
        "Nur für den Hauptbildschirm. Ist die Option deaktiviert, hält macOS das Dock auf dem Hauptbildschirm, deshalb kann die Dock-Sperre es nicht auf einen anderen verschieben. Um das Dock auf einem Bildschirm zu halten, der nicht der Hauptbildschirm ist, aktiviere die Option in Systemeinstellungen → Schreibtisch & Dock und melde dich dann ab und wieder an.",
    },
    {
      question: "Warum kann es das Dock nicht auf einen meiner Bildschirme verschieben?",
      answer:
        "Wenn ein anderer Bildschirm den ganzen Dock-Rand dieses Bildschirms berührt, etwa bei zwei gleich großen, übereinandergestapelten Bildschirmen, setzt macOS das Dock dort nicht ab. Verschiebe in Systemeinstellungen → Monitore einen Bildschirm, damit ein Teil des Rands frei ist, oder wähle einen anderen Bildschirm.",
    },
    {
      question: "Muss ich Kacheln verwenden?",
      answer:
        "Nein. Die Dock-Sperre funktioniert für sich allein, ganz ohne Kacheln. Die Sperre gilt, solange Dock Tile läuft; deshalb läuft Dock Tile weiter, wenn du sein Fenster schließt. Mit nur einem Bildschirm tut die Dock-Sperre nichts: Das Dock bleibt dort, wo macOS es platziert.",
    },
    {
      question: "Wie deaktiviere ich sie?",
      answer:
        "Gehe in Dock Tile zu Einstellungen → Dock-Sperre und deaktiviere „Dock auf einem Bildschirm fixieren“. Um sie nur für die aktuelle Bildschirmkombination zu deaktivieren, wähle unter „Dock fixieren auf“ die Option „Standard (macOS-Verhalten)“.",
    },
    {
      question: "Ist die Dock-Sperre kostenlos?",
      answer:
        "Ja. Die Dock-Sperre ist in Dock Tile enthalten, das kostenlos und Open Source ist und kein Konto braucht. Aktiviere sie unter Einstellungen → Dock-Sperre.",
    },
  ],
  dockLockPageClosingA: "Fixiere dein",
  dockLockPageClosingB: "Dock noch heute.",
  dockLockPageClosingNote: "Kostenlos, Open Source, ohne Konto. Du kannst sie jederzeit deaktivieren, und das Dock verhält sich wieder so, wie macOS es vorsieht.",
  appLanguageNote: "",
} as const satisfies Record<MarketingKey, unknown>;

// Names shown in the mocks, keyed by the English the data arrays use (comparisons stay English).
// German takes what a German Mac shows for Apple's own apps (Finder, Podcasts and FaceTime are the same;
// kept so the key set matches the other languages) and translates the demo's tile names the way the app's
// smartAdd.identity.* strings do where it has them.
const namesDe: Readonly<Record<string, string>> = {
  "AI Apps": "KI-Apps",
  "Dev Apps": "Dev-Apps",
  Comms: "Kommunikation",
  Media: "Medien",
  // Smart Add identities: the app's smartAdd.identity.* strings
  Chat: "Chatten",
  Ship: "Entwickeln",
  Watch: "Schauen",
  Finder: "Finder",
  "System Settings": "Systemeinstellungen",
  Messages: "Nachrichten",
  Music: "Musik",
  Podcasts: "Podcasts",
  Screenshot: "Bildschirmfoto",
  FaceTime: "FaceTime",
};

const legalDe = {
  ctaTitle: "Fragen?",
  ctaSubtitle: "Schreib uns – meist antworten wir innerhalb eines Tages.",
  privacy: {
    eyebrow: "Datenschutz",
    title: "Datenschutzerklärung",
    subtitle: "Kurz gesagt: Deine Daten gehören dir.",
    lastUpdated: "Zuletzt aktualisiert: November 2026",
    notice:
      "Diese Übersetzung ist eine Serviceleistung. Weicht sie von der englischen Fassung ab, hat [die englische Fassung](en:/privacy) Vorrang.",
    blocks: [
      { p: "{app} wurde mit Blick auf deine Privatsphäre entwickelt. Diese Seite betrifft die Mac-App und diese Website. Das solltest du wissen:" },
      { h: "Was auf deinem Mac bleibt", id: "what-stays-on-your-mac" },
      { p: "Deine Kacheln, Einstellungen und App-Listen liegen auf deinem Mac, und zwar an diesen Orten:" },
      {
        ul: [
          "**Konfigurationsdatei**: `~/Library/Preferences/com.docktile.configs.json` - speichert deine Kacheleinstellungen, App-Listen und Anpassungen",
          "**Smart-Add-Verlauf**: `~/Library/Preferences/com.docktile.smartadd.json` - welche Apps du öffnest und wann (App-Kennungen und Zeiten, die letzten 60 Tage), damit die Taste + Kacheln aus den von dir genutzten Apps vorschlagen kann. Die Vorschläge berücksichtigen außerdem die Nutzungszähler, die Spotlight bereits für deine Apps führt. Dieser Verlauf wird geführt, solange {app} läuft, auch wenn die Vorschläge unter Einstellungen → Allgemein deaktiviert sind.",
          "**Kachel-Apps und ein Diagnoseprotokoll**: `~/Library/Application Support/DockTile/` - die Kachel-Apps, die in deinem Dock erscheinen, und ein Protokoll der letzten Aktivitäten (es nennt deine Kacheln und deren Apps; bei jedem Start der App auf die letzte Stunde gekürzt), das zur Fehlersuche dient.",
        ],
      },
      { p: "Nichts davon wird irgendwohin gesendet. Der Smart-Add-Verlauf bleibt auch dann auf deinem Mac, wenn die unten beschriebene Analyse aktiviert ist. Das Diagnoseprotokoll verlässt deinen Mac nur, wenn du es selbst kopierst (Ablage → Diagnose kopieren) und an uns sendest." },
      { h: "Berechtigungen", id: "permissions" },
      { p: "{app} nutzt die folgenden Systemzugriffe:" },
      {
        ul: [
          "**Dock-Einstellungen** - um Kacheln hinzuzufügen, zu entfernen und neu anzuordnen. Beim Anwenden einer Änderung wird das Dock neu gestartet; die App fragt dich beim ersten Mal.",
          "**Ordner „Application Support“** - um die Kachel-Apps zu speichern.",
          "**Anmeldeobjekte** - um deine Kacheln bei der Anmeldung zu starten, damit sie sofort reagieren. Standardmäßig aktiviert; unter Einstellungen → Allgemein kannst du es deaktivieren.",
          "**Bedienungshilfen (optional)** - wird nur abgefragt, wenn du die Dock-Sperre aktivierst. Damit kann {app} den Zeiger vom Dock-Rand deiner anderen Bildschirme fernhalten, sodass das Dock auf dem von dir gewählten bleibt. Zeigerbewegungen werden nicht aufgezeichnet.",
        ],
      },
      { h: "Analyse und Absturzberichte", id: "analytics-and-crash-reports" },
      { p: "{app} enthält optionale, anonyme Nutzungsanalysen und Absturzberichte. Als kleines Studio hilft uns das, die Software zu verbessern: Es zeigt uns, welche Funktionen wichtig sind, und fängt Abstürze auf, von denen wir sonst nie erführen." },
      { p: "Damit klar ist, was das bedeutet:" },
      {
        ul: [
          "Die Nutzungsanalyse erfasst, welche Funktionen genutzt werden (zum Beispiel, dass eine Kachel hinzugefügt wurde, wie viele Apps sie enthält oder welches Layout sie nutzt), zusammen mit einer zufälligen Installationskennung, deinem Mac-Modell, der macOS-Version, der App-Version und der ungefähren Region.",
          "Absturzberichte enthalten technische Details zum Fehler. Gelegentlich enthält ein Fehler einen Dateipfad auf deinem Mac, der deinen Kontonamen enthalten kann.",
          "Sie enthalten niemals deine Kachelnamen, deine App-Listen oder den Inhalt deiner Dateien.",
          "Diese Daten werden **niemals an Werbetreibende oder Dritte weitergegeben oder an sie verkauft** und dienen nur dazu, die Software zu verbessern und stabil zu halten.",
          "Du kannst sie jederzeit mit dem Schalter **„Anonyme Nutzungsdaten teilen“** unter Einstellungen → Allgemein deaktivieren.",
        ],
      },
      { h: "Updates", id: "updates" },
      { p: "Einmal am Tag prüft {app} auf dieser Website, ob es eine neue Version gibt, und installiert sie automatisch im Hintergrund. Die Prüfung ist eine normale Webanfrage (deine IP-Adresse und die Version der App); weitere Informationen über deinen Mac werden nicht gesendet. Downloads kommen von GitHub, das gewöhnliche Server-Logs speichern kann, wie in der [Datenschutzerklärung von GitHub](https://docs.github.com/en/site-policy/privacy-policies) beschrieben." },
      { h: "Diese Website", id: "this-website" },
      { p: "Diese Website nutzt Google Analytics, um Besuche und Downloads zu zählen: die Seiten, die du aufrufst, die Website, von der du kommst, deinen Browser und Gerätetyp sowie deinen ungefähren Standort. Dafür setzt sie Analyse-Cookies. Du kannst sie in den Einstellungen deines Browsers oder mit dem [Deaktivierungs-Add-on](https://tools.google.com/dlpage/gaoptout) von Google blockieren. Die Website wird von Vercel gehostet, das gewöhnliche Server-Logs speichert." },
      { h: "Feedback und Support", id: "feedback-and-support" },
      { p: "Wenn du uns eine E-Mail schreibst, verwenden wir deine Nachricht und Adresse nur, um dir zu antworten. Funktionswünsche und Fehlermeldungen auf GitHub sind öffentlich; schicke uns Diagnosedaten daher bitte per E-Mail, statt sie in ein Issue einzufügen." },
      { h: "Dienste von Drittanbietern", id: "third-party-services" },
      {
        ul: [
          "**Google Firebase** (Analytics und Crashlytics) - die optionale Analyse und die Absturzberichte der App.",
          "**Google Analytics** - die Besuchszahlen dieser Website.",
          "**GitHub** - App-Downloads, der Quellcode und öffentliche Issues.",
          "**Vercel** - hostet diese Website und die Update-Prüfung.",
        ],
      },
      { p: "Es gibt keine Werbe-SDKs, und wir verkaufen niemals Daten." },
      { h: "Kontakt", id: "contact" },
      { p: "Wenn du Fragen zu dieser Datenschutzerklärung hast, [melde dich gern bei uns]({mail})." },
    ],
  },
  terms: {
    eyebrow: "Bedingungen",
    title: "Nutzungsbedingungen",
    subtitle: "",
    lastUpdated: "Zuletzt aktualisiert: November 2026",
    notice:
      "Diese Übersetzung ist eine Serviceleistung. Weicht sie von der englischen Fassung ab, hat [die englische Fassung](en:/terms) Vorrang.",
    blocks: [
      { p: "Mit dem Herunterladen und der Nutzung von {app} stimmst du den folgenden Bedingungen zu:" },
      { h: "Lizenz", id: "licence" },
      { p: "{app} ist Open Source unter der [MIT-Lizenz]({license}). Du darfst es nach deren Bedingungen verwenden, kopieren, ändern und verteilen; dazu gehört, den Copyright- und Erlaubnishinweis beizubehalten." },
      { h: "Gewährleistungsausschluss", id: "disclaimer-of-warranties" },
      { p: "{app} wird „wie besehen“ ohne jegliche ausdrückliche oder stillschweigende Gewährleistung bereitgestellt. {author} gewährleistet nicht, dass die Software fehlerfrei oder unterbrechungsfrei läuft." },
      { h: "Haftungsbeschränkung", id: "limitation-of-liability" },
      { p: "{author} haftet in keinem Fall für Schäden, die aus der Nutzung oder der Unmöglichkeit der Nutzung von {app} entstehen, einschließlich, aber nicht beschränkt auf direkte, indirekte, zufällige oder Folgeschäden." },
      { h: "Was die App auf deinem Mac tut", id: "what-the-app-does-on-your-mac" },
      { p: "Um zu funktionieren, erstellt {app} kleine Hilfs-Apps für deine Kacheln, ändert dein Dock und startet es neu, um diese Änderungen anzuwenden, startet deine Kacheln bei der Anmeldung (sofern du das nicht deaktivierst) und nutzt, nur wenn du die Dock-Sperre aktivierst, den Zugriff auf Bedienungshilfen. Die [Datenschutzerklärung](/privacy) erklärt jeden dieser Punkte. Mit der Nutzung der App willigst du darin ein." },
      { h: "Updates", id: "updates" },
      { p: "{app} prüft einmal am Tag auf neue Versionen und installiert sie automatisch im Hintergrund." },
      { h: "Änderungen", id: "changes" },
      { p: "Diese Bedingungen können von Zeit zu Zeit aktualisiert werden. Wenn du {app} nach Änderungen weiter nutzt, gilt das als Zustimmung zu den neuen Bedingungen." },
      { h: "Kontakt", id: "contact" },
      { p: "Wenn du Fragen zu diesen Bedingungen hast, [melde dich gern bei uns]({mail})." },
    ],
  },
} as const;

const content = {
  marketing: marketingDe,
  legal: legalDe,
  names: namesDe,
  downloadButton: "Für macOS laden",

  faq: [
    {
      slug: "what-macos-version-do-i-need",
      question: "Welche macOS-Version brauche ich?",
      answer: "Dock Tile läuft ab macOS 15 (Sequoia) auf jedem Mac mit Apple Silicon (M1 oder neuer). Intel-Macs werden nicht unterstützt. Ab macOS 26 (Tahoe) folgen die Kachelsymbole automatisch deinem Symbol- und Widget-Stil (Standard, Dunkel, Transparent oder Getönt).",
    },
    {
      slug: "is-it-available-on-the-app-store",
      question: "Gibt es sie im App Store?",
      answer:
        "Nein, sie wird direkt geladen. Dock Tile erstellt für jede Kachel eine kleine App und ändert dein Dock, was Apps aus dem App Store nicht dürfen.",
    },
    {
      slug: "is-dock-tile-free",
      question: "Ist Dock Tile kostenlos?",
      answer:
        "Ja. Es ist kostenlos und Open Source unter der MIT-Lizenz, ohne Konto, Werbung oder In-App-Käufe.",
    },
    {
      slug: "what-does-dock-tile-change-on-my-mac",
      question: "Was ändert Dock Tile auf meinem Mac?",
      answer:
        "Es erstellt für jede Kachel eine kleine App, ändert dein Dock und startet es neu, um Änderungen anzuwenden (beim ersten Mal fragt es nach), und startet deine Kacheln bei der Anmeldung, sofern du das nicht deaktivierst. Die Dock-Sperre fragt nach dem Zugriff auf Bedienungshilfen, aber nur, wenn du sie aktivierst. Die Datenschutzerklärung geht auf jeden dieser Punkte ein.",
    },
    {
      slug: "how-do-i-group-apps-into-folders-in-the-mac-dock",
      question: "Wie gruppiere ich Apps in Ordnern im Mac-Dock?",
      answer:
        "macOS kann Apps im Dock nicht in einem Ordner bündeln, wie es ein iPhone kann. Dock Tile ergänzt das: Klicke auf + und wähle eine vorgeschlagene Kachel oder „Neue Kachel erstellen“, füge die Apps (und Ordner) hinzu, die zusammengehören, wähle ein Symbol und klicke dann auf „Hinzufügen“. Die Kachel sitzt in deinem Dock wie jede App, und ein Klick darauf lässt ihre Apps als Raster oder Liste erscheinen. Erstelle so viele Kacheln, wie du brauchst.",
    },
    {
      slug: "how-is-a-tile-different-from-a-folder-in-the-dock",
      question: "Wie unterscheidet sich eine Kachel von einem Ordner im Dock?",
      answer:
        "Ein Ordner im Dock (ein Stapel) steht hinter dem Trenner und zeigt die Dateien eines Finder-Ordners; um darin Apps zu halten, müsstest du ihn mit Aliassen füllen. Eine Kachel steht zwischen deinen Apps und ist eine eigene kleine App mit eigenem Symbol: einem Raster ihrer Apps, einem Symbol oder einem Emoji. Sie öffnet ihre Apps in einem Fenster, das an ihr verankert ist. Ab macOS 26 folgen Kacheln außerdem den Symbolstilen Hell, Dunkel, Transparent und Getönt.",
    },
    {
      slug: "how-do-i-stop-the-dock-moving-to-my-other-display",
      question: "Wie verhindere ich, dass das Dock auf meinen anderen Bildschirm wandert?",
      answer:
        "Bei mehr als einem Bildschirm verschiebt macOS das Dock auf den Bildschirm, gegen dessen Dock-Rand du den Zeiger drückst. Die Dock-Sperre, die in Dock Tile enthalten ist, hält es auf dem Bildschirm deiner Wahl: Öffne Einstellungen → Dock-Sperre, aktiviere „Dock auf einem Bildschirm fixieren“, erlaube den Zugriff auf Bedienungshilfen, wenn macOS fragt, und wähle dann unter „Dock fixieren auf“ einen Bildschirm. Sie merkt sich einen Bildschirm für jede Bildschirmkombination, die du nutzt.",
    },
    {
      slug: "what-is-a-dock-tile-extension",
      question: "Was ist eine Dock-Tile-Erweiterung?",
      answer:
        "Das ist eine Funktion von macOS, nicht dieser App. Manche Apps enthalten ein Dock-Tile-Plug-in, das ihr Dock-Symbol aktuell hält, und macOS informiert dich möglicherweise, wenn eines hinzugefügt wird. Du siehst sie, und kannst sie deaktivieren, unter Systemeinstellungen → Allgemein → Anmeldeobjekte & Erweiterungen. Dock Tile, die App auf dieser Website, installiert keines: Jede ihrer Kacheln ist eine eigene kleine App.",
    },
    {
      slug: "how-do-i-create-a-new-tile",
      question: "Wie erstelle ich eine neue Kachel?",
      answer:
        "Öffne Dock Tile, klicke in der Seitenleiste auf + und wähle eine vorgeschlagene Kachel oder „Neue Kachel erstellen“. Gib ihr einen Namen, füge Apps hinzu, wähle ihr Symbol und klicke dann auf „Hinzufügen“, um sie in dein Dock zu legen.",
    },
    {
      slug: "can-i-change-a-tiles-icon-after-creating-it",
      question: "Kann ich das Symbol einer Kachel nach dem Erstellen ändern?",
      answer:
        "Ja. Wähle die Kachel aus und klicke auf ihr Symbol, um „Kachel anpassen“ zu öffnen. Zeige die eigenen Apps der Kachel als Raster oder wähle ein Symbol oder ein Emoji und den Hintergrund. Ist die Kachel schon in deinem Dock, klicke auf „Aktualisieren“, um das neue Aussehen anzuwenden.",
    },
    {
      slug: "why-doesnt-right-click-show-a-context-menu",
      question: "Warum zeigt ein Rechtsklick auf eine Kachel kein Menü?",
      answer:
        "Standardmäßig laufen Kacheln im Ghost-Modus (nicht im App-Umschalter, Befehlstaste-Tabulatortaste), der keine Kontextmenüs unterstützt. Aktiviere für die Kachel „Im App-Umschalter zeigen“, um eines zu erhalten.",
    },
    {
      slug: "why-does-an-app-i-open-from-a-tile-also-show-in-the-dock",
      question: "Warum erscheint eine App, die ich über eine Kachel öffne, auch im Dock?",
      answer:
        "macOS gibt jeder laufenden App ein eigenes Dock-Symbol, und nur die App selbst kann das abschalten. Dock Tile kann es deshalb nicht ausblenden. Manche Apps bieten in ihren eigenen Einstellungen eine Option, das Dock-Symbol auszublenden oder nur in der Menüleiste zu erscheinen. Damit das Symbol das Dock verlässt, sobald du die App beendest, deaktiviere „Vorgeschlagene und letzte Apps im Dock anzeigen“ unter Systemeinstellungen → Schreibtisch & Dock. GhostTile, ein kostenloses Tool eines Drittanbieters, kann das Dock-Symbol einer App ausblenden, indem es die App verändert. Dabei wird die Signatur des Entwicklers ersetzt: Die App kann gespeicherte Anmeldedaten (Schlüsselbund) und den iCloud-Zugriff verlieren, und macOS fragt ihre Berechtigungen möglicherweise erneut ab. Die App verschwindet außerdem aus dem App-Umschalter (Befehlstaste-Tabulatortaste) und verliert ihre Menüleiste, und das Symbol kann zurückkehren, wenn du die laufende App erneut öffnest.",
    },
    {
      slug: "how-do-i-uninstall-a-tile",
      question: "Wie deinstalliere ich eine Kachel?",
      answer:
        "Wähle die Kachel aus, deaktiviere „Im Dock anzeigen“ und klicke dann auf „Aus dem Dock entfernen“. Die Kachel bleibt für später in Dock Tile. Um sie endgültig zu löschen, klicke auf die Papierkorb-Taste. Du kannst die Kachel auch wie jede App aus dem Dock ziehen.",
    },
    {
      slug: "how-do-i-uninstall-dock-tile",
      question: "Wie deinstalliere ich Dock Tile?",
      answer:
        "Öffne Dock Tile und lösche jede Kachel mit der Papierkorb-Taste, wodurch sie auch aus deinem Dock verschwindet. Deaktiviere unter Einstellungen → Allgemein „Kacheln bei der Anmeldung starten“, beende Dock Tile und lege es dann in den Papierkorb. Für einen sauberen Neustart lösche außerdem ~/Library/Application Support/DockTile/ und die Dateien, die mit com.docktile beginnen, in ~/Library/Preferences/. Legst du die App nur in den Papierkorb, funktionieren die Kacheln in deinem Dock weiter: Ziehe sie heraus und lösche dann diesen Ordner.",
    },
    {
      slug: "how-many-tiles-can-i-create",
      question: "Wie viele Kacheln kann ich erstellen?",
      answer:
        "Es gibt keine feste Grenze. Du kannst so viele Kacheln erstellen, wie du brauchst, um deine Apps und Arbeitsabläufe zu ordnen.",
    },
    {
      slug: "can-i-add-folders-to-a-tile",
      question: "Kann ich einer Kachel Ordner hinzufügen?",
      answer:
        "Ja. Wenn du einer Kachel Objekte hinzufügst, kannst du neben Apps auch Ordner wählen. Ein Klick darauf öffnet den Ordner im Finder.",
    },
    {
      slug: "do-tiles-sync-across-macs",
      question: "Werden Kacheln zwischen Macs synchronisiert?",
      answer:
        "Derzeit nicht. Die Kachelkonfigurationen werden lokal auf jedem Mac gespeichert. In einem künftigen Update fügen wir vielleicht die iCloud-Synchronisierung hinzu.",
    },
    {
      slug: "can-i-reorder-apps-within-a-tile",
      question: "Kann ich die Apps in einer Kachel neu anordnen?",
      answer:
        "Ja. Ziehe in der Liste „In dieser Kachel“ eine App an eine neue Stelle. Es ist dasselbe Fenster, das sich bei deiner Kachel aus dem Dock öffnet, also entspricht die Reihenfolge, die du siehst, der, die du bekommst. Ist die Kachel schon in deinem Dock, klicke auf „Aktualisieren“, um sie anzuwenden.",
    },
    {
      slug: "whats-the-difference-between-grid-and-list-layout",
      question: "Was ist der Unterschied zwischen Raster- und Listenlayout?",
      answer:
        "Das Rasterlayout zeigt Apps als Symbole in einem Raster (wie iOS-Ordner). Das Listenlayout zeigt Apps mit Namen in einem vertikalen Menü, ähnlich der Ordneransicht des Docks.",
    },
    {
      slug: "how-do-i-back-up-my-tiles",
      question: "Wie sichere ich meine Kacheln?",
      answer:
        "Deine Kachelkonfigurationen liegen in ~/Library/Preferences/com.docktile.configs.json. Sichere diese Datei, um deine Kacheln zu behalten.",
    },
  ],

  // Footer
  privacy: "Datenschutz",
  terms: "Bedingungen",
} as const;

// The German pages' <title>, meta description and JSON-LD description.
const meta = {
  homeTitle: "Dock Tile - App-Ordner im iOS-Stil für das Mac-Dock",
  homeDescription:
    "Packe eine Gruppe von Apps hinter ein Dock-Symbol. Klicke darauf, und sie erscheinen wie ein Ordner auf dem iPhone. Kostenlos und Open Source, macOS 15+, Apple Silicon.",
  faqTitle: "Häufige Fragen - Dock Tile",
  faqDescription:
    "Antworten zu Dock Tile: macOS-Version, Kacheln erstellen und anpassen, Ghost-Modus, Sicherung sowie Raster- und Listenlayout.",
  dockLockTitle: "Das Mac-Dock soll nicht auf den anderen Bildschirm springen",
  dockLockDescription:
    "Bei mehreren Bildschirmen springt das Mac-Dock dorthin, wo du den Zeiger an den Rand drückst. Die Dock-Sperre, kostenlos mit Dock Tile, hält es auf deinem Bildschirm.",
  privacyTitle: "Datenschutzerklärung - Dock Tile",
  privacyDescription:
    "Wie Dock Tile mit deinen Daten umgeht: optionale anonyme Analyse mit Abschalter in der App, Smart-Add-Vorschläge auf deinem Mac und was dort gespeichert wird.",
  termsTitle: "Nutzungsbedingungen - Dock Tile",
  termsDescription:
    "Nutzungsbedingungen für die macOS-App Dock Tile: Lizenz, Direktdownload und automatische Updates.",
} as const;

const file: LocaleFile = { content, meta };
export default file;
