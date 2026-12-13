import type { MarketingKey } from "@/lib/i18n";
import type { LocaleFile } from "@/lib/locale-types";

// Spanish (machine-first, to be reviewed by a native speaker). Register: tú. The Mac app has no Spanish
// strings, so wherever the English quotes an app label (menu items, Settings → General, "Share anonymous
// usage data", File → Copy Diagnostics, the Dock Lock pane, Smart Add) the label stays in the app's own
// English: that is what the visitor sees after installing. "tile" stays the app's word (Create New Tile,
// Configure Tile…), plural "tiles"; the popover is "panel" in prose. macOS terms follow Apple's own
// Spanish (`es`, Spain, read from its loctables on macOS 27): Ajustes del Sistema, Escritorio y Dock,
// "Pantallas con Spaces separados", Ítems de inicio y extensiones, Estilo de los iconos y widgets
// (Por omisión / Oscuro / Traslúcido / Tintado), Comando + Tab. Latin America's own set differs
// (Configuración del Sistema, "Las pantallas tienen Spaces separados", Predeterminado / Obscuro /
// Transparente / Teñido): see the report to the owner. Typography: ¡ ¿, “ ”. "Dock Tile" is never
// translated. The macOS floor is checked by hand here (MacOSFloorGuardTests reads only English).
const marketingEs = {
  heroHeadlineA: "Agrupa tus apps.",
  heroHeadlineB: "Ordena tu Dock.",
  heroSub:
    "Reúne un grupo de apps detrás de un solo icono del Dock. Haz clic en él y aparecen, como una carpeta en tu iPhone.",
  tryIt: "Pruébalo: haz clic en un tile",
  tilesTitleA: "Elige tus apps. Elige un estilo.", // nbsp: break after "apps.", never strand "Elige"
  tilesTitleB: "Listo.",
  tilesBody:
    "Ordena las apps de un tile en el mismo panel que se abre desde el Dock. Después elige su icono: sus propias apps, un símbolo o un emoji, sobre un fondo de color o liso.",
  tilesAlt: "Dock Tile editando un tile: su panel en el centro y Customise Tile a la derecha.",
  // "Take a closer look" hotspots on the screenshot: the labels are the app's own (English)
  tilesSpotPopover: "In This Tile",
  tilesSpotPopoverBody: "Arrastra las apps para ordenarlas, o pasa el puntero por encima de una para quitarla. Es el mismo panel que abre tu tile.",
  tilesSpotStyle: "Style",
  tilesSpotStyleBody: "“App Grid” muestra las apps del propio tile. O elige un símbolo o un emoji.",
  tilesSpotBackground: "Background",
  tilesSpotBackgroundBody: "“Colour” rellena el tile. “Mono” lo mantiene blanco en el modo Claro y negro en el modo Oscuro.",
  tilesSpotTile: "Tu tile",
  tilesSpotTileBody: "Cada cambio se ve en el tile mientras lo haces.",
  tilesSpotPrevious: "Anterior",
  tilesSpotNext: "Siguiente",
  tilesSpotClose: "Cerrar",
  tilesSpotLabelEnd: ".",
  introTitleA: "Menos iconos.",
  introTitleB: "Las mismas apps.",
  introBefore: "Antes",
  introAfter: "Con Dock Tile",
  introPoints: [
    { lead: "No es una carpeta del Finder", body: "Una carpeta del Dock muestra archivos. Un tile es una app en sí misma: se coloca entre tus apps y las abre en un panel." },
    { lead: "Parece parte del sistema", body: "Cada tile es una app de Mac de verdad con su propio icono, así que se coloca y se amplía como todo lo demás en tu Dock." },
    { lead: "Fácil de quitar", body: "Desactiva “Show in Dock” y haz clic en “Remove”. El tile sale de tu Dock y se queda en Dock Tile para más adelante." },
  ],
  cardsTitleA: "Preparado para ti.",
  cardsTitleB: "Sin estorbar.",
  smartAddTitle: "Tiles sugeridos según lo que usas.",
  smartAddBody:
    "Haz clic en + y Dock Tile agrupa las apps que más usas en tiles ya preparados. Elige uno y se abre listo para retocar; nada llega a tu Dock hasta que lo añadas.",
  smartAddPrivacy: "Learned on your Mac. Never leaves your device.", // the app's own footnote, English
  ghostTitle: "Fuera de Comando + Tab.",
  ghostBody:
    "El Ghost mode mantiene los tiles fuera del selector de apps (Comando + Tab), que así solo muestra las apps que estás usando de verdad.",
  ghostTip: "¿Quieres uno en Comando + Tab? Actívalo para ese tile.",
  dockLockTitleA: "El Dock",
  dockLockTitleB: "se queda donde está.",
  dockLockMockLeft: "Mantener el Dock en la pantalla izquierda",
  dockLockMockRight: "Mantener el Dock en la pantalla derecha",
  dockLockMockHint: "Haz clic en una pantalla para bloquear el Dock allí.",
  dockLockLead: "Dock Lock viene incluido con Dock Tile.",
  dockLockBody: "Elige una pantalla para el Dock y se queda allí, sin importar cuántas pantallas uses.",
  menuBarTitle: "Tus tiles, en la barra de menús.",
  menuBarLead: "Activado desde el primer inicio.",
  menuBarIntro: "Un acceso directo en la barra de menús viene incluido con Dock Tile.",
  menuBarBody:
    "Los tiles de tu Dock y sus apps, en una lista en la barra de menús, listos incluso con el Dock oculto. Desactívalo cuando quieras en Settings.",
  details: [
    { lead: "Cómodo con el teclado", body: "Las teclas de flecha recorren las apps de un tile. Return abre y Esc cierra." },
    { lead: "Disponible en varios idiomas", body: "English, 简体中文, 日本語, Deutsch, Русский y Français." },
  ],
  featureRequest: "Sugerir una función",
  featureRequestBody: "Cuéntanos qué debería hacer Dock Tile a continuación.",
  bugReport: "Informar de un error",
  bugReportBody: "¿Algo no funciona? Cuéntanos qué pasó y en qué versión de macOS.",
  feedbackTitle: "Ayuda a dar forma a Dock Tile",
  feedbackNote: "Los dos abren un issue en GitHub. ¿No tienes cuenta de GitHub? Usa “Contactar con soporte” más abajo.",
  ctaButton: "Descargar Dock Tile",
  ctaMetaOpenSource: "Gratis y de código abierto",
  ctaMetaAppleSilicon: "Apple silicon",
  ctaMetaMacOS: "macOS 15+",
  proofVersion: "Versión",
  proofUpdated: "Actualizado",
  proofNotarized: "Notarizado por Apple",
  proofOpenSource: "Gratis y de código abierto",
  copyLinkButton: "Copiar enlace para tu Mac",
  copyLinkShort: "Copiar enlace",
  copyLinkDone: "Enlace copiado",
  homeFaqTitleA: "Preguntas,",
  homeFaqTitleB: "respondidas.",
  homeFaqMore: "Ver todas las preguntas",
  faqGroups: ["Primeros pasos", "Usar los tiles", "Dock Lock y pantallas", "Tu Mac y cómo quitarlo"],
  privacyTitleA: "Tu Mac.",
  privacyTitleB: "Tus datos.",
  privacyPoints: [
    { lead: "Nunca pregunta quién eres", body: "Sin cuenta, sin registro, sin dirección de correo." },
    { lead: "Se queda en tu Mac", body: "Tus tiles y las sugerencias de Smart Add se calculan en tu Mac y nunca salen de ella." },
    { lead: "Estadísticas anónimas que puedes desactivar", body: "Las estadísticas de uso anónimas y los informes de fallos ayudan a corregir errores. Están activadas de forma predeterminada; desactívalas en Settings → General." },
    { lead: "Accesibilidad solo para Dock Lock", body: "macOS pide acceso de Accesibilidad solo si activas Dock Lock, que lo necesita para mantener el Dock en una sola pantalla." },
  ],
  privacyPolicyLink: "Lee la política de privacidad",
  downloadTitleA: "Ordena tu",
  downloadTitleB: "Dock hoy.",
  footerFeatures: "Funciones",
  footerWhatsNew: "Novedades",
  footerFaq: "FAQ",
  footerDownload: "Descargar",
  footerResources: "Recursos",
  footerGithub: "GitHub",
  footerContact: "Contacto",
  footerCompany: "Empresa",
  footerAbout: "Acerca de",
  footerMadeWithA: "Hecho con",
  footerMadeWithB: "para macOS",
  footerLove: "amor",
  opensInNewTab: "(se abre en una pestaña nueva)",
  footerLanguage: "Idioma",
  faqCtaTitle: "¿Sigues con dudas?",
  faqCtaSubtitle: "Escríbenos y normalmente recibirás respuesta en un día.",
  contactSupport: "Contactar con soporte",
  downloading: "Descargando…",
  downloaded: "Descargado",
  themeLight: "Claro",
  themeSystem: "Sistema",
  themeDark: "Oscuro",
  // macOS mocks: the app's own strings, which the app shows in English
  mockOpenDockTile: "Open Dock Tile…",
  mockQuitDockTile: "Quit Dock Tile",
  mockConfigureTileItem: "Configure Tile…",
  mockConfigureTile: "Configure Tile",
  mockConfigure: "Configure…",
  mockPopoverLabel: "Apps de {tile}",
  mockClock: "lun 9:41",
  mockAddTile: "Add a Tile",
  mockBlankTitle: "Create a blank tile",
  mockBlankBody: "Name it, pick an icon and add apps yourself.",
  mockStartFrom: "or start from what you use",
  mockMostUsed: "Most used this week",
  mockFiveApps: "5 apps",
  mockThreeApps: "3 apps",
  dockLockPageLink: "Cómo funciona Dock Lock",
  footerDockLock: "Dock Lock",
  dockLockPageEyebrow: "Dock Lock",
  dockLockPageTitle: "Mantén el Dock en una sola pantalla.",
  dockLockPageAnswer:
    "En un Mac con más de una pantalla, el Dock salta a la pantalla contra la que empujas el puntero. Dock Lock lo mantiene en la pantalla que elijas.",
  dockLockPageMetaNoAccount: "Sin cuenta",
  onThisPage: "En esta página",
  dockLockPageWhyTitle: "Por qué se mueve el Dock",
  dockLockPageWhyBody:
    "Cuando “Pantallas con Spaces separados” está activado en Ajustes del Sistema → Escritorio y Dock, cada pantalla tiene sus propios Spaces, y macOS mueve el Dock a la pantalla contra cuyo borde del Dock empujas el puntero: el inferior, o el lateral si el Dock está a la izquierda o a la derecha. Mientras esa opción esté activada, macOS no tiene ningún ajuste para elegir qué pantalla conserva el Dock.",
  dockLockPageStepsTitle: "Arréglalo con Dock Lock",
  dockLockPageSteps: [
    "Abre Dock Tile, ve a Settings → Dock Lock y activa Lock Dock to one display.",
    "Permite el acceso de Accesibilidad. Dock Tile primero explica el motivo y después macOS te pide activar Dock Tile en Ajustes del Sistema.",
    "Elige una pantalla en Keep Dock on. El Dock se mueve allí y se queda.",
  ],
  dockLockPageStepsNote:
    "Dock Lock recuerda tu elección para cada conjunto de pantallas conectadas, así que tu mesa en casa y la de la oficina conservan cada una la suya.",
  dockLockPageWithoutTitle: "Sin una app",
  dockLockPageWithoutBody:
    "Desactiva “Pantallas con Spaces separados” en Ajustes del Sistema → Escritorio y Dock y luego cierra sesión y vuelve a iniciarla. Así macOS mantiene el Dock en la pantalla principal. El inconveniente: tus pantallas dejan de tener Spaces separados y el Dock solo puede quedarse en la pantalla principal.",
  dockLockPageCompare: {
    builtIn: "Solución del propio macOS",
    dockLock: "Dock Lock",
    rows: [
      { label: "Qué pantalla conserva el Dock", builtIn: "Solo la pantalla principal", dockLock: "Cualquier pantalla que elijas" },
      { label: "Spaces separados en cada pantalla", builtIn: "Desactivados", dockLock: "Se conservan" },
      { label: "Cerrar sesión para aplicarlo", builtIn: "Sí", dockLock: "No" },
      { label: "Tu mesa en casa y en la oficina", builtIn: "Sigue a la pantalla principal", dockLock: "Recuerda una pantalla para cada conjunto de pantallas" },
      {
        label: "El inconveniente",
        builtIn: "Sin Spaces separados, y el Dock solo en la pantalla principal",
        dockLock: "Acceso de Accesibilidad y unos pocos píxeles reservados en el borde del Dock de tus otras pantallas",
      },
    ],
  },
  // The Settings → Dock Lock pane replica: the app's own strings, which the app shows in English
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
  dockLockPageFaqTitle: "Preguntas sobre Dock Lock",
  dockLockPageFaq: [
    {
      question: "¿Puedo mantener el Dock en una sola pantalla sin una app?",
      answer:
        "Sí, pero solo en la pantalla principal. Desactiva “Pantallas con Spaces separados” en Ajustes del Sistema → Escritorio y Dock y luego cierra sesión y vuelve a iniciarla, y macOS mantiene el Dock en la pantalla principal. Tus pantallas pierden entonces sus Spaces separados. Para conservarlos, o para mantener el Dock en otra pantalla, usa Dock Lock.",
    },
    {
      question: "¿Por qué Dock Lock necesita acceso de Accesibilidad?",
      answer:
        "Dock Lock vigila el movimiento del puntero cerca del borde del Dock en tus otras pantallas y lo frena allí, de modo que macOS nunca mueve el Dock a ellas. macOS solo permite que una app haga eso con acceso de Accesibilidad. Dock Lock lee únicamente el movimiento del puntero, no las pulsaciones de teclas, y solo pide el acceso cuando lo activas.",
    },
    {
      question: "¿Qué pasa cuando conecto otra pantalla?",
      answer:
        "Cuando las pantallas se estabilizan, Dock Lock mueve el Dock a la pantalla que elegiste para ese conjunto de pantallas. Si es un conjunto que aún no has configurado, deja el Dock donde lo pone macOS hasta que elijas una pantalla en Settings → Dock Lock.",
    },
    {
      question: "¿Mi puntero puede seguir moviéndose entre pantallas?",
      answer:
        "Sí. Dock Lock solo retiene una franja de unos pocos píxeles de profundidad en el borde del Dock de tus otras pantallas, así que el puntero pasa de una pantalla a otra como siempre.",
    },
    {
      question: "¿Funciona con el Dock a la izquierda o a la derecha?",
      answer:
        "Sí. Dock Lock funciona con el Dock en la parte inferior, izquierda o derecha de la pantalla, y en cualquier caso lo mantiene en la pantalla que elijas.",
    },
    {
      question: "¿Funciona con “Pantallas con Spaces separados” desactivado?",
      answer:
        "Solo para la pantalla principal. Con esa opción desactivada, macOS mantiene el Dock en la pantalla principal, así que Dock Lock no puede moverlo a otra. Para mantener el Dock en una pantalla que no sea la principal, activa la opción en Ajustes del Sistema → Escritorio y Dock y luego cierra sesión y vuelve a iniciarla.",
    },
    {
      question: "¿Por qué no puede mover el Dock a una de mis pantallas?",
      answer:
        "Cuando otra pantalla cubre todo el borde del Dock de esa pantalla, como dos pantallas iguales apiladas, macOS no coloca el Dock allí. Desplaza una pantalla en Ajustes del Sistema → Pantallas para que parte del borde quede libre, o elige otra pantalla.",
    },
    {
      question: "¿Tengo que usar tiles?",
      answer:
        "No. Dock Lock funciona por sí solo, sin ningún tile. El bloqueo se mantiene mientras Dock Tile está en ejecución, por eso Dock Tile sigue funcionando al cerrar su ventana. Con una sola pantalla, Dock Lock no hace nada: el Dock se queda donde lo pone macOS.",
    },
    {
      question: "¿Cómo lo desactivo?",
      answer:
        "En Dock Tile, ve a Settings → Dock Lock y desactiva Lock Dock to one display. Para desactivarlo solo en el conjunto de pantallas actual, elige Default (follow macOS) en Keep Dock on.",
    },
    {
      question: "¿Dock Lock es gratis?",
      answer:
        "Sí. Dock Lock viene incluido con Dock Tile, que es gratis y de código abierto, sin cuenta. Actívalo en Settings → Dock Lock.",
    },
  ],
  dockLockPageClosingA: "Fija tu",
  dockLockPageClosingB: "Dock hoy.",
  dockLockPageClosingNote: "Gratis, de código abierto y sin cuenta. Desactívalo cuando quieras y el Dock vuelve a funcionar como lo hace macOS.",
  appLanguageNote: "De momento, las ventanas de Dock Tile están en inglés; la app ya está disponible en francés, ruso, japonés, alemán y chino.",
} as const satisfies Record<MarketingKey, unknown>;

// Names shown in the mocks, keyed by the English the data arrays use (comparisons stay English).
// Spanish takes what a Spanish Mac shows for Apple's own apps (Finder, Podcasts and FaceTime are the same;
// kept so the key set matches the other languages) and translates the demo's own tile names. The Smart Add
// identities (Chat, Ship, Watch) stay as the app shows them, in English.
const namesEs: Readonly<Record<string, string>> = {
  "AI Apps": "Apps de IA",
  "Dev Apps": "Desarrollo",
  Comms: "Comunicación",
  Media: "Multimedia",
  Chat: "Chat",
  Ship: "Ship",
  Watch: "Watch",
  Finder: "Finder",
  "System Settings": "Ajustes del Sistema",
  Messages: "Mensajes",
  Music: "Música",
  Podcasts: "Podcasts",
  Screenshot: "Captura de Pantalla",
  FaceTime: "FaceTime",
};

const legalEs = {
  ctaTitle: "¿Tienes preguntas?",
  ctaSubtitle: "Escríbenos y normalmente recibirás respuesta en un día.",
  privacy: {
    eyebrow: "Privacidad",
    title: "Política de privacidad",
    subtitle: "En pocas palabras: tus datos siguen siendo tuyos.",
    lastUpdated: "Última actualización: noviembre de 2026",
    notice:
      "Esta traducción se ofrece por comodidad. Si difiere de la versión en inglés, prevalece [la versión en inglés](en:/privacy).",
    blocks: [
      { p: "{app} está diseñado pensando en tu privacidad. Esta página cubre la app para Mac y este sitio web. Esto es lo que debes saber:" },
      { h: "Lo que se queda en tu Mac", id: "what-stays-on-your-mac" },
      { p: "Tus tiles, ajustes y listas de apps están en tu Mac, en estos lugares:" },
      {
        ul: [
          "**Archivo de configuración**: `~/Library/Preferences/com.docktile.configs.json` - guarda los ajustes de tus tiles, las listas de apps y tus personalizaciones",
          "**Historial de Smart Add**: `~/Library/Preferences/com.docktile.smartadd.json` - qué apps abres y cuándo (identificadores de apps y horas, de los últimos 60 días), para que el botón + pueda sugerir tiles a partir de las apps que usas. Las sugerencias también leen los contadores de uso que Spotlight ya guarda de tus apps. Este historial se conserva mientras {app} está en ejecución, incluso con las sugerencias desactivadas en Settings → General.",
          "**Apps de los tiles y un registro de diagnóstico**: `~/Library/Application Support/DockTile/` - las apps de los tiles que aparecen en tu Dock, y un registro de la actividad reciente (nombra tus tiles y sus apps; se reduce a la última hora cada vez que se inicia la app), que se usa para resolver problemas.",
        ],
      },
      { p: "Nada de esto se envía a ningún sitio. El historial de Smart Add se queda en tu Mac incluso cuando las analíticas de abajo están activadas. El registro de diagnóstico solo sale de tu Mac si lo copias tú mismo (File → Copy Diagnostics) y nos lo envías." },
      { h: "Permisos", id: "permissions" },
      { p: "{app} usa los siguientes accesos del sistema:" },
      {
        ul: [
          "**Preferencias del Dock** - para añadir, quitar y reordenar tiles. Aplicar un cambio reinicia el Dock; la app te lo pregunta la primera vez.",
          "**Carpeta Application Support** - para guardar las apps de los tiles.",
          "**Ítems de inicio** - para abrir tus tiles cuando inicias sesión y que respondan al instante. Activado de forma predeterminada; desactívalo en Settings → General.",
          "**Accesibilidad (opcional)** - se pide solo cuando activas Dock Lock. Permite a {app} mantener el puntero alejado del borde del Dock en tus otras pantallas, para que el Dock se quede en la que elegiste. El movimiento del puntero no se registra.",
        ],
      },
      { h: "Analíticas e informes de fallos", id: "analytics-and-crash-reports" },
      { p: "{app} incluye analíticas de uso anónimas e informes de fallos, ambos opcionales. Como estudio pequeño, esto es lo que nos ayuda a mejorar el software: nos muestra qué funciones importan y detecta fallos de los que de otro modo nunca nos enteraríamos." },
      { p: "Para ser claros sobre lo que esto significa:" },
      {
        ul: [
          "Las analíticas de uso registran qué funciones se usan (por ejemplo, que se añade un tile, cuántas apps tiene o qué diseño usa) junto con un identificador de instalación aleatorio, el modelo de tu Mac, la versión de macOS, la versión de la app y la región aproximada.",
          "Los informes de fallos contienen detalles técnicos del error. En ocasiones un error incluye la ruta de un archivo de tu Mac, que puede contener el nombre de tu cuenta.",
          "Nunca incluyen los nombres de tus tiles, tus listas de apps ni el contenido de tus archivos.",
          "Estos datos **nunca se comparten ni se venden a anunciantes ni a terceros**, y se usan solo para mejorar el software y mantenerlo estable.",
          "Puedes desactivarlos en cualquier momento con el interruptor **“Share anonymous usage data”** de Settings → General.",
        ],
      },
      { h: "Actualizaciones", id: "updates" },
      { p: "Una vez al día, {app} consulta en este sitio web si hay una versión nueva y la instala automáticamente en segundo plano. La consulta es una petición web estándar (tu dirección IP y la versión de la app); no se envía ninguna otra información sobre tu Mac. Las descargas provienen de GitHub, que puede conservar registros estándar del servidor, como se describe en la [Política de privacidad de GitHub](https://docs.github.com/en/site-policy/privacy-policies)." },
      { h: "Este sitio web", id: "this-website" },
      { p: "Este sitio web usa Google Analytics para contar visitas y descargas: las páginas que ves, el sitio desde el que llegas, el tipo de navegador y de dispositivo, y tu ubicación aproximada. Para ello coloca cookies de analíticas. Puedes bloquearlas con los ajustes de tu navegador o con el [complemento de inhabilitación](https://tools.google.com/dlpage/gaoptout) de Google. El sitio está alojado en Vercel, que conserva registros estándar del servidor." },
      { h: "Comentarios y soporte", id: "feedback-and-support" },
      { p: "Si nos escribes un correo, usamos tu mensaje y tu dirección solo para responderte. Las solicitudes de funciones y los informes de errores enviados en GitHub son públicos, así que envíanos los diagnósticos por correo en lugar de pegarlos en un issue." },
      { h: "Servicios de terceros", id: "third-party-services" },
      {
        ul: [
          "**Google Firebase** (Analytics y Crashlytics) - las analíticas y los informes de fallos opcionales de la app.",
          "**Google Analytics** - el recuento de visitas de este sitio web.",
          "**GitHub** - las descargas de la app, el código fuente y los issues públicos.",
          "**Vercel** - aloja este sitio web y la consulta de actualizaciones.",
        ],
      },
      { p: "No hay SDK de publicidad y nunca vendemos datos." },
      { h: "Contacto", id: "contact" },
      { p: "Si tienes preguntas sobre esta política de privacidad, [ponte en contacto con nosotros]({mail})." },
    ],
  },
  terms: {
    eyebrow: "Términos",
    title: "Términos de uso",
    subtitle: "",
    lastUpdated: "Última actualización: noviembre de 2026",
    notice:
      "Esta traducción se ofrece por comodidad. Si difiere de la versión en inglés, prevalece [la versión en inglés](en:/terms).",
    blocks: [
      { p: "Al descargar y usar {app}, aceptas los siguientes términos:" },
      { h: "Licencia", id: "licence" },
      { p: "{app} es de código abierto bajo la [licencia MIT]({license}). Puedes usarlo, copiarlo, modificarlo y distribuirlo conforme a sus términos, que incluyen conservar su aviso de copyright y de permiso." },
      { h: "Exención de garantías", id: "disclaimer-of-warranties" },
      { p: "{app} se proporciona “tal cual”, sin garantía de ningún tipo, expresa o implícita. {author} no garantiza que el software esté libre de errores ni que funcione sin interrupciones." },
      { h: "Limitación de responsabilidad", id: "limitation-of-liability" },
      { p: "En ningún caso {author} será responsable de ningún daño derivado del uso o de la imposibilidad de usar {app}, incluidos, entre otros, los daños directos, indirectos, incidentales o consecuentes." },
      { h: "Qué hace la app en tu Mac", id: "what-the-app-does-on-your-mac" },
      { p: "Para funcionar, {app} crea pequeñas apps auxiliares para tus tiles, modifica tu Dock y lo reinicia para aplicar esos cambios, abre tus tiles al iniciar sesión (salvo que lo desactives) y, solo si activas Dock Lock, usa el acceso de Accesibilidad. La [Política de privacidad](/privacy) explica cada uno de estos puntos. Al usar la app, das tu consentimiento a todos ellos." },
      { h: "Actualizaciones", id: "updates" },
      { p: "{app} busca versiones nuevas una vez al día y las instala automáticamente en segundo plano." },
      { h: "Cambios", id: "changes" },
      { p: "Estos términos pueden actualizarse de vez en cuando. Seguir usando {app} después de los cambios supone aceptar los nuevos términos." },
      { h: "Contacto", id: "contact" },
      { p: "Si tienes preguntas sobre estos términos, [ponte en contacto con nosotros]({mail})." },
    ],
  },
} as const;

const content = {
  marketing: marketingEs,
  legal: legalEs,
  names: namesEs,
  downloadButton: "Descargar para macOS",

  faq: [
    {
      slug: "what-macos-version-do-i-need",
      question: "¿Qué versión de macOS necesito?",
      answer: "Dock Tile funciona con macOS 15 (Sequoia) y posteriores, en cualquier Mac con Apple silicon (M1 o posterior). Los Mac con Intel no son compatibles. En macOS 26 (Tahoe) y posteriores, los iconos de los tiles siguen automáticamente tu “Estilo de los iconos y widgets” (Por omisión, Oscuro, Traslúcido o Tintado).",
    },
    {
      slug: "is-it-available-on-the-app-store",
      question: "¿Está disponible en la App Store?",
      answer:
        "No, es una descarga directa. Dock Tile crea una pequeña app para cada tile y modifica tu Dock, algo que las apps de la App Store no tienen permitido hacer.",
    },
    {
      slug: "is-dock-tile-free",
      question: "¿Es gratis Dock Tile?",
      answer:
        "Sí. Es gratis y de código abierto bajo la licencia MIT, sin cuenta, anuncios ni compras dentro de la app.",
    },
    {
      slug: "what-does-dock-tile-change-on-my-mac",
      question: "¿Qué cambia Dock Tile en mi Mac?",
      answer:
        "Crea una pequeña app para cada tile, modifica tu Dock y lo reinicia para aplicar los cambios (te lo pregunta la primera vez), y abre tus tiles al iniciar sesión, salvo que lo desactives. Dock Lock pide acceso de Accesibilidad solo si lo activas. La Política de privacidad explica cada uno de estos puntos.",
    },
    {
      slug: "how-do-i-group-apps-into-folders-in-the-mac-dock",
      question: "¿Cómo agrupo apps en carpetas en el Dock del Mac?",
      answer:
        "macOS no permite poner apps en una carpeta del Dock como hace un iPhone. Dock Tile lo añade: haz clic en + y elige un tile sugerido o Create New Tile, añade las apps (y carpetas) que van juntas, elige un icono y haz clic en Add. El tile se queda en tu Dock como cualquier app y, al hacer clic en él, sus apps aparecen en una cuadrícula o en una lista. Crea todos los tiles que necesites.",
    },
    {
      slug: "how-is-a-tile-different-from-a-folder-in-the-dock",
      question: "¿En qué se diferencia un tile de una carpeta del Dock?",
      answer:
        "Una carpeta del Dock (una pila) queda después del separador y muestra los archivos de una carpeta del Finder; para que contenga apps, tendrías que llenarla de alias. Un tile se coloca entre tus apps y es una pequeña app en sí misma, con su propio icono: una cuadrícula de sus apps, un símbolo o un emoji. Abre sus apps en un panel anclado a él. En macOS 26 y posteriores, los tiles también siguen los estilos de icono Claro, Oscuro, Traslúcido y Tintado.",
    },
    {
      slug: "how-do-i-stop-the-dock-moving-to-my-other-display",
      question: "¿Cómo evito que el Dock se mueva a mi otra pantalla?",
      answer:
        "Con más de una pantalla, macOS mueve el Dock a la pantalla contra la que empujas el puntero en el borde del Dock. Dock Lock, que viene incluido con Dock Tile, lo mantiene en la pantalla que elijas: abre Settings → Dock Lock, activa Lock Dock to one display, permite el acceso de Accesibilidad cuando macOS te lo pida y elige una pantalla en Keep Dock on. Recuerda una pantalla para cada conjunto de pantallas que uses.",
    },
    {
      slug: "what-is-a-dock-tile-extension",
      question: "¿Qué es una extensión Dock tile?",
      answer:
        "Es una función de macOS, no de esta app. Algunas apps incluyen un complemento Dock tile que mantiene actualizado su icono del Dock, y macOS puede avisarte cuando se añade uno. Puedes verlos, y desactivarlos, en Ajustes del Sistema → General → Ítems de inicio y extensiones. Dock Tile, la app de este sitio, no instala ninguno: cada uno de sus tiles es una pequeña app independiente.",
    },
    {
      slug: "how-do-i-create-a-new-tile",
      question: "¿Cómo creo un tile nuevo?",
      answer:
        "Abre Dock Tile, haz clic en + en la barra lateral y elige un tile sugerido o Create New Tile. Ponle nombre, añade apps, elige su icono y haz clic en Add para colocarlo en tu Dock.",
    },
    {
      slug: "can-i-change-a-tiles-icon-after-creating-it",
      question: "¿Puedo cambiar el icono de un tile después de crearlo?",
      answer:
        "Sí. Selecciona el tile y haz clic en su icono para abrir Customise Tile. Muestra las propias apps del tile como una cuadrícula, o elige un símbolo o un emoji y su fondo. Si el tile ya está en tu Dock, haz clic en Update para aplicar el nuevo aspecto.",
    },
    {
      slug: "why-doesnt-right-click-show-a-context-menu",
      question: "¿Por qué no aparece un menú al hacer clic derecho en un tile?",
      answer:
        "De forma predeterminada, los tiles se ejecutan en Ghost mode (ocultos de Comando + Tab), que no admite menús contextuales. Activa Show in App Switcher para el tile y tendrás uno.",
    },
    {
      slug: "why-does-an-app-i-open-from-a-tile-also-show-in-the-dock",
      question: "¿Por qué una app que abro desde un tile aparece también en el Dock?",
      answer:
        "macOS da a cada app en ejecución su propio icono en el Dock, y solo la propia app puede desactivarlo, así que Dock Tile no puede ocultarlo. Algunas apps tienen en sus propios ajustes una opción para ocultar el icono del Dock o mostrarse solo en la barra de menús. Para que el icono salga del Dock al cerrar la app, desactiva “Mostrar las apps recientes y sugeridas en el Dock” en Ajustes del Sistema → Escritorio y Dock. GhostTile, una herramienta gratuita de terceros, puede ocultar el icono del Dock de una app modificando la app. Eso sustituye la firma del desarrollador, por lo que la app puede perder sus inicios de sesión guardados (llavero) y el acceso a iCloud, y macOS puede volver a pedir sus permisos. La app también desaparece de Comando + Tab y pierde su barra de menús, y el icono puede volver cuando abres de nuevo la app que ya está en ejecución.",
    },
    {
      slug: "how-do-i-uninstall-a-tile",
      question: "¿Cómo desinstalo un tile?",
      answer:
        "Selecciona el tile, desactiva Show in Dock y haz clic en Remove from Dock. El tile se queda en Dock Tile para más adelante. Para eliminarlo definitivamente, haz clic en el botón de la papelera. También puedes arrastrar el tile fuera del Dock como cualquier app.",
    },
    {
      slug: "how-do-i-uninstall-dock-tile",
      question: "¿Cómo desinstalo Dock Tile?",
      answer:
        "Abre Dock Tile y elimina cada tile con el botón de la papelera, que también lo quita de tu Dock. Desactiva Start tiles at login en Settings → General, cierra Dock Tile y muévelo a la Papelera. Para empezar de cero, elimina también ~/Library/Application Support/DockTile/ y los archivos que empiezan por com.docktile en ~/Library/Preferences/. Si solo mueves la app a la Papelera, los tiles de tu Dock siguen funcionando: arrástralos fuera y luego elimina esa carpeta.",
    },
    {
      slug: "how-many-tiles-can-i-create",
      question: "¿Cuántos tiles puedo crear?",
      answer:
        "No hay un límite estricto. Puedes crear tantos tiles como necesites para organizar tus apps y tus flujos de trabajo.",
    },
    {
      slug: "can-i-add-folders-to-a-tile",
      question: "¿Puedo añadir carpetas a un tile?",
      answer:
        "Sí. Al añadir elementos a un tile, puedes elegir carpetas además de apps. Haz clic en una y se abre en el Finder.",
    },
    {
      slug: "do-tiles-sync-across-macs",
      question: "¿Se sincronizan los tiles entre Macs?",
      answer:
        "Por ahora no. Las configuraciones de los tiles se guardan localmente en cada Mac. Es posible que añadamos sincronización con iCloud en una actualización futura.",
    },
    {
      slug: "can-i-reorder-apps-within-a-tile",
      question: "¿Puedo reordenar las apps dentro de un tile?",
      answer:
        "Sí. En la lista In This Tile del tile, arrastra una app a otro lugar. Es el mismo panel que tu tile abre desde el Dock, así que el orden que ves es el orden que obtienes. Si el tile ya está en tu Dock, haz clic en Update para aplicarlo.",
    },
    {
      slug: "whats-the-difference-between-grid-and-list-layout",
      question: "¿Qué diferencia hay entre los diseños Grid y List?",
      answer:
        "El diseño Grid muestra las apps como iconos en una cuadrícula (como las carpetas de iOS). El diseño List muestra las apps en un menú vertical con sus nombres, parecido a la vista de carpeta del Dock.",
    },
    {
      slug: "how-do-i-back-up-my-tiles",
      question: "¿Cómo hago una copia de seguridad de mis tiles?",
      answer:
        "Las configuraciones de tus tiles se guardan en ~/Library/Preferences/com.docktile.configs.json. Haz una copia de este archivo para conservar tus tiles.",
    },
  ],

  // Footer
  privacy: "Privacidad",
  terms: "Términos",
} as const;

// The Spanish pages' <title>, meta description and JSON-LD description.
const meta = {
  homeTitle: "Dock Tile - Carpetas de apps estilo iOS para el Dock del Mac",
  homeDescription:
    "Reúne un grupo de apps detrás de un solo icono del Dock. Haz clic en él y aparecen, como una carpeta en tu iPhone. Gratis y de código abierto, para macOS 15+ con Apple silicon.",
  faqTitle: "Preguntas frecuentes - Dock Tile",
  faqDescription:
    "Respuestas sobre Dock Tile: versión de macOS necesaria, crear y personalizar tiles, Ghost mode, copias de seguridad y diseños Grid y List.",
  dockLockTitle: "Evita que el Dock del Mac salte a otra pantalla",
  dockLockDescription:
    "Con varias pantallas, el Dock salta a la pantalla contra la que empujas el puntero. Dock Lock, incluido gratis con Dock Tile, lo mantiene donde tú elijas.",
  privacyTitle: "Política de privacidad - Dock Tile",
  privacyDescription:
    "Cómo trata Dock Tile tus datos: analíticas anónimas opcionales que puedes desactivar en la app, sugerencias de Smart Add en tu Mac y lo que se guarda en ella.",
  termsTitle: "Términos de uso - Dock Tile",
  termsDescription:
    "Términos de uso de la app Dock Tile para macOS: licencia, distribución por descarga directa y actualizaciones automáticas.",
} as const;

const file: LocaleFile = { content, meta };
export default file;
