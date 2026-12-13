import type { MarketingKey } from "@/lib/i18n";
import type { LocaleFile } from "@/lib/locale-types";

// French (machine-first, to be reviewed by a native speaker). Register: vous. Terms follow
// docs/l10n/GLOSSARY.md and the app's own French strings (Localizable.xcstrings): tuile, fenêtre
// surgissante (the popover; the site says "panneau" for plain prose), Réglages, Verrouillage du Dock,
// Ajout intelligent, Retirer, Afficher dans le Dock. Apple's own names follow a French Mac (Réglages
// Système, Bureau et Dock, Moniteurs, Ouverture et extensions). Typography: no-break space (U+00A0)
// before : ; ! ? and inside « ». "Dock Tile" is never translated. The macOS floor is checked by hand
// here (MacOSFloorGuardTests reads only English).
const marketingFr = {
  heroHeadlineA: "Regroupez vos apps.",
  heroHeadlineB: "Désencombrez votre Dock.",
  heroSub:
    "Regroupez des apps derrière une seule icône du Dock. Cliquez dessus : elles apparaissent, comme un dossier sur votre iPhone.",
  tryIt: "Essayez — cliquez sur une tuile",
  tilesTitleA: "Choisissez vos apps. Choisissez un style.", // nbsp: break after "apps.", never strand "Choisissez"
  tilesTitleB: "C’est fait.",
  tilesBody:
    "Disposez les apps d’une tuile dans le panneau même qui s’ouvre depuis le Dock. Choisissez ensuite son icône : ses propres apps, un symbole ou un emoji, sur un fond en couleur ou uni.",
  tilesAlt: "Dock Tile en train de modifier une tuile : sa fenêtre surgissante au milieu, « Personnaliser la tuile » à droite.",
  tilesSpotPopover: "Dans cette tuile",
  tilesSpotPopoverBody: "Faites glisser les apps pour les ordonner, ou survolez-en une pour la retirer. C’est la même fenêtre surgissante que celle qu’ouvre votre tuile.",
  tilesSpotStyle: "Style",
  tilesSpotStyleBody: "« Grille d’apps » affiche les apps de la tuile. Ou choisissez un symbole ou un emoji.",
  tilesSpotBackground: "Arrière-plan",
  tilesSpotBackgroundBody: "« Couleur » remplit la tuile. « Mono » la garde blanche en mode clair et noire en mode sombre.",
  tilesSpotTile: "Votre tuile",
  tilesSpotTileBody: "Chaque modification s’affiche sur la tuile au fur et à mesure.",
  tilesSpotPrevious: "Précédent",
  tilesSpotNext: "Suivant",
  tilesSpotClose: "Fermer",
  tilesSpotLabelEnd: ".",
  introTitleA: "Moins d’icônes.",
  introTitleB: "Les mêmes apps.",
  introBefore: "Avant",
  introAfter: "Avec Dock Tile",
  introPoints: [
    { lead: "Pas un dossier du Finder", body: "Un dossier du Dock affiche des fichiers. Une tuile est une app à part entière : elle se place parmi vos apps et les ouvre dans un panneau." },
    { lead: "S’intègre naturellement", body: "Chaque tuile est une vraie app Mac avec sa propre icône : elle se place et s’agrandit comme tout le reste de votre Dock." },
    { lead: "Facile à retirer", body: "Désactivez « Afficher dans le Dock », puis cliquez sur « Retirer ». La tuile quitte votre Dock et reste dans Dock Tile pour plus tard." },
  ],
  cardsTitleA: "Configuré pour vous.",
  cardsTitleB: "Sans vous gêner.",
  smartAddTitle: "Des tuiles suggérées d’après ce que vous utilisez.",
  smartAddBody:
    "Cliquez sur +, et Dock Tile regroupe les apps que vous utilisez le plus en tuiles toutes prêtes. Choisissez-en une : elle s’ouvre prête à être ajustée ; rien n’arrive dans votre Dock tant que vous ne l’ajoutez pas.",
  smartAddPrivacy: "Appris sur votre Mac. Rien ne quitte votre appareil.",
  ghostTitle: "Hors de Commande + Tab.",
  ghostBody:
    "Le mode Ghost garde les tuiles hors du sélecteur d’app (Commande + Tab), qui ne liste donc que les apps que vous utilisez vraiment.",
  ghostTip: "Une tuile dans Commande + Tab ? Activez l’option pour cette tuile.",
  dockLockTitleA: "Le Dock",
  dockLockTitleB: "reste en place.",
  dockLockMockLeft: "Garder le Dock sur l’écran de gauche",
  dockLockMockRight: "Garder le Dock sur l’écran de droite",
  dockLockMockHint: "Cliquez sur un écran pour y verrouiller le Dock.",
  dockLockLead: "Le verrouillage du Dock est inclus avec Dock Tile.",
  dockLockBody: "Choisissez un écran pour le Dock : il y reste, quel que soit le nombre d’écrans que vous utilisez.",
  menuBarTitle: "Vos tuiles, dans la barre des menus.",
  menuBarLead: "Activé dès le premier lancement.",
  menuBarIntro: "Un raccourci dans la barre des menus est inclus avec Dock Tile.",
  menuBarBody:
    "Les tuiles de votre Dock et leurs apps, listées dans la barre des menus, prêtes même quand le Dock est masqué. Désactivez-le à tout moment dans Réglages.",
  details: [
    { lead: "Pensé pour le clavier", body: "Les flèches parcourent les apps d’une tuile. Retour ouvre, Échap ferme." },
    { lead: "Dans votre langue", body: "English, 简体中文, 日本語, Deutsch, Русский et Français." },
  ],
  featureRequest: "Suggérer une fonctionnalité",
  featureRequestBody: "Dites-nous ce que Dock Tile devrait faire ensuite.",
  bugReport: "Signaler un bug",
  bugReportBody: "Quelque chose ne fonctionne pas ? Dites-nous ce qui s’est passé et sur quelle version de macOS.",
  feedbackTitle: "Aidez à façonner Dock Tile",
  feedbackNote: "Les deux ouvrent un ticket GitHub. Pas de compte GitHub ? Utilisez « Contacter l’assistance » ci-dessous.",
  ctaButton: "Télécharger Dock Tile",
  ctaMetaOpenSource: "Gratuit et open source",
  ctaMetaAppleSilicon: "Apple silicon",
  ctaMetaMacOS: "macOS 15+",
  proofVersion: "Version",
  proofUpdated: "Mis à jour le",
  proofNotarized: "Notarisée par Apple",
  proofOpenSource: "Gratuit et open source",
  copyLinkButton: "Copier le lien pour votre Mac",
  copyLinkShort: "Copier le lien",
  copyLinkDone: "Lien copié",
  homeFaqTitleA: "Vos questions,",
  homeFaqTitleB: "nos réponses.",
  homeFaqMore: "Voir toutes les questions",
  faqGroups: ["Premiers pas", "Utiliser les tuiles", "Verrouillage du Dock et écrans", "Votre Mac et la désinstallation"],
  privacyTitleA: "Votre Mac.",
  privacyTitleB: "Vos données.",
  privacyPoints: [
    { lead: "Ne demande jamais qui vous êtes", body: "Aucun compte, aucune inscription, aucune adresse e-mail." },
    { lead: "Reste sur votre Mac", body: "Vos tuiles et les suggestions d’Ajout intelligent sont calculées sur votre Mac et ne le quittent jamais." },
    { lead: "Des statistiques anonymes que vous pouvez désactiver", body: "Des statistiques d’utilisation anonymes et des rapports de plantage aident à corriger les bugs. Elles sont activées par défaut ; désactivez-les dans Réglages → Général." },
    { lead: "Accessibilité uniquement pour le verrouillage du Dock", body: "macOS ne demande l’accès Accessibilité que si vous activez le verrouillage du Dock, qui en a besoin pour garder le Dock sur un seul écran." },
  ],
  privacyPolicyLink: "Lire la politique de confidentialité",
  downloadTitleA: "Rangez votre",
  downloadTitleB: "Dock dès aujourd’hui.",
  footerFeatures: "Fonctionnalités",
  footerWhatsNew: "Nouveautés",
  footerFaq: "FAQ",
  footerDownload: "Télécharger",
  footerResources: "Ressources",
  footerGithub: "GitHub",
  footerContact: "Contact",
  footerCompany: "Société",
  footerAbout: "À propos",
  footerMadeWithA: "Fait avec",
  footerMadeWithB: "pour macOS",
  footerLove: "amour",
  opensInNewTab: "(s’ouvre dans un nouvel onglet)",
  footerLanguage: "Langue",
  faqCtaTitle: "Toujours coincé ?",
  faqCtaSubtitle: "Écrivez-nous : vous recevrez en général une réponse dans un délai d’une journée.",
  contactSupport: "Contacter l’assistance",
  downloading: "Téléchargement…",
  downloaded: "Téléchargé",
  themeLight: "Clair",
  themeSystem: "Système",
  themeDark: "Sombre",
  mockOpenDockTile: "Ouvrir Dock Tile…",
  mockQuitDockTile: "Quitter Dock Tile",
  mockConfigureTileItem: "Configurer la tuile…",
  mockConfigureTile: "Configurer la tuile",
  mockConfigure: "Configurer…",
  mockPopoverLabel: "Apps de la tuile {tile}",
  mockClock: "lun. 9:41",
  mockAddTile: "Ajouter une tuile",
  mockBlankTitle: "Créer une tuile vide",
  mockBlankBody: "Nommez-la, choisissez une icône et ajoutez vous-même des apps.",
  mockStartFrom: "ou partez de ce que vous utilisez",
  mockMostUsed: "Les plus utilisées cette semaine",
  mockFiveApps: "5 apps",
  mockThreeApps: "3 apps",
  dockLockPageLink: "Comment fonctionne le verrouillage du Dock",
  footerDockLock: "Verrouillage du Dock",
  dockLockPageEyebrow: "Verrouillage du Dock",
  dockLockPageTitle: "Gardez le Dock sur un seul écran.",
  dockLockPageAnswer:
    "Sur un Mac doté de plusieurs écrans, le Dock saute vers l’écran contre lequel vous poussez le pointeur. Le verrouillage du Dock le garde sur l’écran que vous choisissez.",
  dockLockPageMetaNoAccount: "Sans compte",
  onThisPage: "Sur cette page",
  dockLockPageWhyTitle: "Pourquoi le Dock se déplace",
  dockLockPageWhyBody:
    "Lorsque « Les écrans disposent de Spaces distincts » est activé dans Réglages Système → Bureau et Dock, chaque écran a ses propres Spaces, et macOS déplace le Dock vers l’écran contre lequel vous poussez le pointeur au bord du Dock : en bas, ou sur le côté pour un Dock à gauche ou à droite. Tant que cette option est activée, macOS n’offre aucun réglage pour choisir l’écran qui garde le Dock.",
  dockLockPageStepsTitle: "Réglez le problème avec le verrouillage du Dock",
  dockLockPageSteps: [
    "Ouvrez Dock Tile, allez dans Réglages → Verrouillage du Dock et activez « Verrouiller le Dock sur un écran ».",
    "Autorisez l’accès Accessibilité. Dock Tile explique d’abord pourquoi, puis macOS vous demande d’activer Dock Tile dans Réglages Système.",
    "Choisissez un écran sous « Garder le Dock sur ». Le Dock s’y déplace et y reste.",
  ],
  dockLockPageStepsNote:
    "Le verrouillage du Dock mémorise votre choix pour chaque ensemble d’écrans connectés : votre bureau à la maison et celui du travail gardent chacun le leur.",
  dockLockPageWithoutTitle: "Sans app",
  dockLockPageWithoutBody:
    "Désactivez « Les écrans disposent de Spaces distincts » dans Réglages Système → Bureau et Dock, puis fermez votre session et rouvrez-la. macOS garde alors le Dock sur l’écran principal. Le prix à payer : vos écrans n’ont plus de Spaces distincts, et le Dock ne peut rester que sur l’écran principal.",
  dockLockPageCompare: {
    builtIn: "Solution intégrée",
    dockLock: "Verrouillage du Dock",
    rows: [
      { label: "Écran qui garde le Dock", builtIn: "L’écran principal uniquement", dockLock: "Celui que vous choisissez" },
      { label: "Spaces distincts sur chaque écran", builtIn: "Désactivés", dockLock: "Conservés" },
      { label: "Fermer la session pour appliquer", builtIn: "Oui", dockLock: "Non" },
      { label: "Bureau à la maison et au travail", builtIn: "Suit l’écran principal", dockLock: "Mémorise un écran pour chaque ensemble d’écrans" },
      {
        label: "Le prix à payer",
        builtIn: "Pas de Spaces distincts, et le Dock uniquement sur l’écran principal",
        dockLock: "L’accès Accessibilité, et quelques pixels réservés au bord du Dock sur vos autres écrans",
      },
    ],
  },
  dockLockPane: {
    title: "Verrouillage du Dock",
    toggle: "Verrouiller le Dock sur un écran",
    anchor: "Garder le Dock sur",
    display: "Studio Display",
    lockedTo: "Le Dock est verrouillé sur Studio Display",
    note: "Chaque ensemble d’écrans connectés mémorise son propre choix.",
    primerTitle: "Autoriser l’accès Accessibilité",
    notNow: "Plus tard",
    continue: "Continuer",
  },
  dockLockPageFaqTitle: "Questions sur le verrouillage du Dock",
  dockLockPageFaq: [
    {
      question: "Puis-je garder le Dock sur un seul écran sans app ?",
      answer:
        "Oui, mais uniquement sur l’écran principal. Désactivez « Les écrans disposent de Spaces distincts » dans Réglages Système → Bureau et Dock, puis fermez votre session et rouvrez-la : macOS garde alors le Dock sur l’écran principal. Vos écrans perdent alors leurs Spaces distincts. Pour les conserver, ou pour garder le Dock sur un autre écran, utilisez le verrouillage du Dock.",
    },
    {
      question: "Pourquoi le verrouillage du Dock a-t-il besoin de l’accès Accessibilité ?",
      answer:
        "Le verrouillage du Dock surveille les mouvements du pointeur près du bord du Dock sur vos autres écrans et y retient le pointeur, de sorte que macOS ne déplace jamais le Dock vers eux. macOS ne permet cela à une app qu’avec l’accès Accessibilité. Le verrouillage du Dock ne lit que les mouvements du pointeur, pas les frappes au clavier, et ne demande l’accès que lorsque vous l’activez.",
    },
    {
      question: "Que se passe-t-il quand je branche un autre écran ?",
      answer:
        "Une fois les écrans stabilisés, le verrouillage du Dock déplace le Dock vers l’écran que vous avez choisi pour cet ensemble d’écrans. Pour un ensemble d’écrans que vous n’avez pas encore configuré, il laisse le Dock là où macOS le place, jusqu’à ce que vous choisissiez un écran dans Réglages → Verrouillage du Dock.",
    },
    {
      question: "Mon pointeur peut-il toujours passer d’un écran à l’autre ?",
      answer:
        "Oui. Le verrouillage du Dock ne retient qu’une bande de quelques pixels de profondeur au bord du Dock sur vos autres écrans : le pointeur passe donc d’un écran à l’autre comme d’habitude.",
    },
    {
      question: "Fonctionne-t-il avec un Dock à gauche ou à droite ?",
      answer:
        "Oui. Le verrouillage du Dock fonctionne avec le Dock en bas, à gauche ou à droite de l’écran, et le garde dans tous les cas sur l’écran que vous choisissez.",
    },
    {
      question: "Fonctionne-t-il quand « Les écrans disposent de Spaces distincts » est désactivé ?",
      answer:
        "Seulement pour l’écran principal. Lorsque cette option est désactivée, macOS garde le Dock sur l’écran principal : le verrouillage du Dock ne peut donc pas le déplacer vers un autre. Pour garder le Dock sur un écran qui n’est pas l’écran principal, activez l’option dans Réglages Système → Bureau et Dock, puis fermez votre session et rouvrez-la.",
    },
    {
      question: "Pourquoi ne peut-il pas déplacer le Dock vers l’un de mes écrans ?",
      answer:
        "Quand un autre écran borde tout le côté du Dock de cet écran, par exemple deux écrans identiques empilés, macOS n’y place pas le Dock. Décalez un écran dans Réglages Système → Moniteurs pour libérer une partie du bord, ou choisissez un autre écran.",
    },
    {
      question: "Dois-je utiliser des tuiles ?",
      answer:
        "Non. Le verrouillage du Dock fonctionne seul, sans aucune tuile. Le verrouillage opère tant que Dock Tile est ouvert ; Dock Tile reste donc ouvert quand vous fermez sa fenêtre. Avec un seul écran, le verrouillage du Dock ne fait rien : le Dock reste là où macOS le place.",
    },
    {
      question: "Comment le désactiver ?",
      answer:
        "Dans Dock Tile, allez dans Réglages → Verrouillage du Dock et désactivez « Verrouiller le Dock sur un écran ». Pour le désactiver uniquement pour l’ensemble d’écrans actuel, choisissez « Par défaut (selon macOS) » sous « Garder le Dock sur ».",
    },
    {
      question: "Le verrouillage du Dock est-il gratuit ?",
      answer:
        "Oui. Le verrouillage du Dock est inclus avec Dock Tile, qui est gratuit et open source, sans compte. Activez-le dans Réglages → Verrouillage du Dock.",
    },
  ],
  dockLockPageClosingA: "Fixez votre",
  dockLockPageClosingB: "Dock dès aujourd’hui.",
  dockLockPageClosingNote: "Gratuit, open source, sans compte. Désactivez-le à tout moment et le Dock retrouve le fonctionnement habituel de macOS.",
  appLanguageNote: "",
} as const satisfies Record<MarketingKey, unknown>;

// Names shown in the mocks, keyed by the English the data arrays use (comparisons stay English).
// French takes what a French Mac shows for Apple's own apps (Finder, Messages, Podcasts and FaceTime
// are the same; kept so the key set matches the other languages) and translates the demo's tile names.
const namesFr: Readonly<Record<string, string>> = {
  "AI Apps": "Apps IA",
  "Dev Apps": "Apps dev",
  Comms: "Communication",
  Media: "Médias",
  // Smart Add identities: the app's smartAdd.identity.* strings
  Chat: "Discuter",
  Ship: "Coder",
  Watch: "Regarder",
  Finder: "Finder",
  "System Settings": "Réglages Système",
  Messages: "Messages",
  Music: "Musique",
  Podcasts: "Podcasts",
  Screenshot: "Capture d’écran",
  FaceTime: "FaceTime",
};

const legalFr = {
  ctaTitle: "Des questions ?",
  ctaSubtitle: "Écrivez-nous : vous recevrez en général une réponse dans un délai d’une journée.",
  privacy: {
    eyebrow: "Confidentialité",
    title: "Politique de confidentialité",
    subtitle: "En bref : vos données restent les vôtres.",
    lastUpdated: "Dernière mise à jour : novembre 2026",
    notice:
      "Cette traduction est fournie pour votre confort. En cas de différence avec la version anglaise, [la version anglaise](en:/privacy) prévaut.",
    blocks: [
      { p: "Dans {app}, le respect de votre vie privée est une priorité. Cette page concerne l’app Mac et ce site web. Voici ce qu’il faut savoir :" },
      { h: "Ce qui reste sur votre Mac", id: "what-stays-on-your-mac" },
      { p: "Vos tuiles, réglages et listes d’apps se trouvent sur votre Mac, aux emplacements suivants :" },
      {
        ul: [
          "**Fichier de configuration** : `~/Library/Preferences/com.docktile.configs.json` - il enregistre les réglages de vos tuiles, vos listes d’apps et vos personnalisations",
          "**Historique d’Ajout intelligent** : `~/Library/Preferences/com.docktile.smartadd.json` - les apps que vous ouvrez et quand (identifiants d’apps et heures, sur les 60 derniers jours), afin que le bouton + puisse suggérer des tuiles d’après les apps que vous utilisez. Les suggestions s’appuient aussi sur les compteurs d’utilisation que Spotlight tient déjà pour vos apps. Cet historique est conservé tant que {app} fonctionne, même si les suggestions sont désactivées dans Réglages → Général.",
          "**Apps de tuile et journal de diagnostic** : `~/Library/Application Support/DockTile/` - les apps de tuile qui apparaissent dans votre Dock, et un journal des activités récentes (il nomme vos tuiles et leurs apps ; il est réduit à la dernière heure à chaque démarrage de l’app), utilisé pour résoudre les problèmes.",
        ],
      },
      { p: "Rien de tout cela n’est envoyé nulle part. L’historique d’Ajout intelligent reste sur votre Mac, même lorsque les statistiques ci-dessous sont activées. Le journal de diagnostic ne quitte votre Mac que si vous le copiez vous-même (Fichier → Copier les diagnostics) et nous l’envoyez." },
      { h: "Autorisations", id: "permissions" },
      { p: "{app} utilise les accès système suivants :" },
      {
        ul: [
          "**Préférences du Dock** - pour ajouter, retirer et réorganiser les tuiles. L’application d’une modification redémarre le Dock ; l’app vous le demande la première fois.",
          "**Dossier Application Support** - pour stocker les apps de tuile.",
          "**Éléments d’ouverture** - pour lancer vos tuiles à l’ouverture de votre session afin qu’elles répondent instantanément. Activé par défaut ; désactivez-le dans Réglages → Général.",
          "**Accessibilité (facultatif)** - demandée uniquement lorsque vous activez le verrouillage du Dock. Elle permet à {app} d’éloigner le pointeur du bord du Dock sur vos autres écrans, pour que le Dock reste sur celui que vous avez choisi. Les mouvements du pointeur ne sont pas enregistrés.",
        ],
      },
      { h: "Statistiques et rapports de plantage", id: "analytics-and-crash-reports" },
      { p: "{app} comprend des statistiques d’utilisation anonymes et des rapports de plantage, facultatifs. Pour un petit studio, c’est ce qui nous aide à améliorer le logiciel : cela nous montre quelles fonctionnalités comptent et nous signale des plantages dont nous n’entendrions sinon jamais parler." },
      { p: "Soyons clairs sur ce que cela signifie :" },
      {
        ul: [
          "Les statistiques d’utilisation enregistrent les fonctionnalités utilisées (par exemple, l’ajout d’une tuile, le nombre d’apps qu’elle contient ou la disposition qu’elle utilise), avec un identifiant d’installation aléatoire, le modèle de votre Mac, la version de macOS, la version de l’app et votre région approximative.",
          "Les rapports de plantage contiennent des détails techniques sur l’erreur. Il arrive qu’une erreur comprenne un chemin de fichier sur votre Mac, lequel peut contenir le nom de votre compte.",
          "Ils n’incluent jamais le nom de vos tuiles, vos listes d’apps ni le contenu de vos fichiers.",
          "Ces données ne sont **jamais partagées avec des annonceurs ou des tiers, ni vendues à ceux-ci**, et sont utilisées uniquement pour améliorer le logiciel et le garder stable.",
          "Vous pouvez les désactiver à tout moment avec le réglage **« Partager des données d’utilisation anonymes »** dans Réglages → Général.",
        ],
      },
      { h: "Mises à jour", id: "updates" },
      { p: "Une fois par jour, {app} vérifie sur ce site web si une nouvelle version existe et l’installe automatiquement en arrière-plan. La vérification est une requête web standard (votre adresse IP et la version de l’app) ; aucune autre information sur votre Mac n’est envoyée. Les téléchargements proviennent de GitHub, qui peut conserver des journaux de serveur standard, comme décrit dans [la politique de confidentialité de GitHub](https://docs.github.com/en/site-policy/privacy-policies)." },
      { h: "Ce site web", id: "this-website" },
      { p: "Ce site web utilise Google Analytics pour compter les visites et les téléchargements : les pages que vous consultez, le site qui vous a envoyé, votre navigateur et votre type d’appareil, ainsi que votre position approximative. Il dépose pour cela des cookies de mesure d’audience. Vous pouvez les bloquer dans les réglages de votre navigateur ou avec le [module de désactivation](https://tools.google.com/dlpage/gaoptout) de Google. Le site est hébergé par Vercel, qui conserve des journaux de serveur standard." },
      { h: "Commentaires et assistance", id: "feedback-and-support" },
      { p: "Si vous nous écrivez, nous n’utilisons votre message et votre adresse que pour vous répondre. Les demandes de fonctionnalité et les rapports de bug déposés sur GitHub sont publics ; envoyez-nous donc les diagnostics par e-mail plutôt que de les coller dans un ticket." },
      { h: "Services tiers", id: "third-party-services" },
      {
        ul: [
          "**Google Firebase** (Analytics et Crashlytics) - les statistiques et rapports de plantage facultatifs de l’app.",
          "**Google Analytics** - les statistiques de visites de ce site web.",
          "**GitHub** - les téléchargements de l’app, le code source et les tickets publics.",
          "**Vercel** - héberge ce site web et la vérification des mises à jour.",
        ],
      },
      { p: "Il n’y a aucun SDK publicitaire, et nous ne vendons jamais de données." },
      { h: "Contact", id: "contact" },
      { p: "Si vous avez des questions sur cette politique de confidentialité, n’hésitez pas à [nous contacter]({mail})." },
    ],
  },
  terms: {
    eyebrow: "Conditions",
    title: "Conditions d’utilisation",
    subtitle: "",
    lastUpdated: "Dernière mise à jour : novembre 2026",
    notice:
      "Cette traduction est fournie pour votre confort. En cas de différence avec la version anglaise, [la version anglaise](en:/terms) prévaut.",
    blocks: [
      { p: "En téléchargeant et en utilisant {app}, vous acceptez les conditions suivantes :" },
      { h: "Licence", id: "licence" },
      { p: "{app} est open source sous [licence MIT]({license}). Vous pouvez l’utiliser, le copier, le modifier et le distribuer selon ses termes, qui incluent la conservation de son avis de copyright et de permission." },
      { h: "Exclusion de garanties", id: "disclaimer-of-warranties" },
      { p: "{app} est fourni « en l’état », sans garantie d’aucune sorte, expresse ou implicite. {author} ne garantit pas que le logiciel sera exempt d’erreurs ou ininterrompu." },
      { h: "Limitation de responsabilité", id: "limitation-of-liability" },
      { p: "En aucun cas {author} ne pourra être tenu responsable de dommages découlant de l’utilisation ou de l’impossibilité d’utiliser {app}, y compris, sans s’y limiter, les dommages directs, indirects, accessoires ou consécutifs." },
      { h: "Ce que l’app fait sur votre Mac", id: "what-the-app-does-on-your-mac" },
      { p: "Pour fonctionner, {app} crée de petites apps auxiliaires pour vos tuiles, modifie votre Dock et le redémarre pour appliquer ces modifications, lance vos tuiles à l’ouverture de session (sauf si vous le désactivez) et, uniquement si vous activez le verrouillage du Dock, utilise l’accès Accessibilité. La [politique de confidentialité](/privacy) explique chacun de ces points. En utilisant l’app, vous y consentez." },
      { h: "Mises à jour", id: "updates" },
      { p: "{app} recherche les nouvelles versions une fois par jour et les installe automatiquement en arrière-plan." },
      { h: "Modifications", id: "changes" },
      { p: "Ces conditions peuvent être mises à jour de temps à autre. Continuer à utiliser {app} après une modification vaut acceptation des nouvelles conditions." },
      { h: "Contact", id: "contact" },
      { p: "Si vous avez des questions sur ces conditions, n’hésitez pas à [nous contacter]({mail})." },
    ],
  },
} as const;

const content = {
  marketing: marketingFr,
  legal: legalFr,
  names: namesFr,
  downloadButton: "Télécharger pour macOS",

  faq: [
    {
      slug: "what-macos-version-do-i-need",
      question: "Quelle version de macOS me faut-il ?",
      answer: "Dock Tile fonctionne sous macOS 15 (Sequoia) et ultérieur, sur tout Mac avec Apple silicon (M1 ou plus récent). Les Mac Intel ne sont pas pris en charge. Sous macOS 26 (Tahoe) et ultérieur, les icônes des tuiles suivent automatiquement votre « Style des icônes et des widgets » (Par défaut, Sombre, Transparent ou Teinté).",
    },
    {
      slug: "is-it-available-on-the-app-store",
      question: "Est-il disponible sur l’App Store ?",
      answer:
        "Non, il se télécharge directement. Dock Tile crée une petite app pour chaque tuile et modifie votre Dock, ce que les apps de l’App Store n’ont pas le droit de faire.",
    },
    {
      slug: "is-dock-tile-free",
      question: "Dock Tile est-il gratuit ?",
      answer:
        "Oui. Il est gratuit et open source sous licence MIT, sans compte, sans publicité et sans achat intégré.",
    },
    {
      slug: "what-does-dock-tile-change-on-my-mac",
      question: "Que modifie Dock Tile sur mon Mac ?",
      answer:
        "Il crée une petite app pour chaque tuile, modifie votre Dock et le redémarre pour appliquer les changements (il vous le demande la première fois), et lance vos tuiles à l’ouverture de session, sauf si vous le désactivez. Le verrouillage du Dock demande l’accès Accessibilité, uniquement si vous l’activez. La politique de confidentialité détaille chacun de ces points.",
    },
    {
      slug: "how-do-i-group-apps-into-folders-in-the-mac-dock",
      question: "Comment regrouper des apps dans des dossiers dans le Dock du Mac ?",
      answer:
        "macOS ne permet pas de ranger des apps dans un dossier du Dock comme le fait un iPhone. Dock Tile l’ajoute : cliquez sur + et choisissez une tuile suggérée ou « Créer une tuile », ajoutez les apps (et dossiers) qui vont ensemble, choisissez une icône, puis cliquez sur « Ajouter ». La tuile se place dans votre Dock comme n’importe quelle app ; en cliquant dessus, ses apps apparaissent en grille ou en liste. Créez autant de tuiles que nécessaire.",
    },
    {
      slug: "how-is-a-tile-different-from-a-folder-in-the-dock",
      question: "En quoi une tuile diffère-t-elle d’un dossier du Dock ?",
      answer:
        "Un dossier du Dock (une pile) se trouve après le séparateur et affiche les fichiers d’un dossier du Finder ; pour y mettre des apps, il faudrait le remplir d’alias. Une tuile se place parmi vos apps et constitue une petite app à part entière, avec sa propre icône : une grille de ses apps, un symbole ou un emoji. Elle ouvre ses apps dans un panneau ancré à elle. Sous macOS 26 et ultérieur, les tuiles suivent aussi les styles d’icônes Clair, Sombre, Transparent et Teinté.",
    },
    {
      slug: "how-do-i-stop-the-dock-moving-to-my-other-display",
      question: "Comment empêcher le Dock de passer sur mon autre écran ?",
      answer:
        "Avec plusieurs écrans, macOS déplace le Dock vers l’écran contre lequel vous poussez le pointeur au bord du Dock. Le verrouillage du Dock, inclus avec Dock Tile, le garde sur l’écran de votre choix : ouvrez Réglages → Verrouillage du Dock, activez « Verrouiller le Dock sur un écran », autorisez l’accès Accessibilité quand macOS le demande, puis choisissez un écran sous « Garder le Dock sur ». Il mémorise un écran pour chaque ensemble d’écrans que vous utilisez.",
    },
    {
      slug: "what-is-a-dock-tile-extension",
      question: "Qu’est-ce qu’une extension Dock tile ?",
      answer:
        "C’est une fonctionnalité de macOS, pas de cette app. Certaines apps incluent un module Dock tile qui maintient à jour l’icône de leur Dock, et macOS peut vous prévenir lorsqu’un module est ajouté. Vous pouvez les voir, et les désactiver, dans Réglages Système → Général → Ouverture et extensions. Dock Tile, l’app de ce site, n’en installe pas : chacune de ses tuiles est une petite app à part entière.",
    },
    {
      slug: "how-do-i-create-a-new-tile",
      question: "Comment créer une tuile ?",
      answer:
        "Ouvrez Dock Tile, cliquez sur + dans la barre latérale et choisissez une tuile suggérée ou « Créer une tuile ». Nommez-la, ajoutez des apps, choisissez son icône, puis cliquez sur « Ajouter » pour la placer dans votre Dock.",
    },
    {
      slug: "can-i-change-a-tiles-icon-after-creating-it",
      question: "Puis-je changer l’icône d’une tuile après l’avoir créée ?",
      answer:
        "Oui. Sélectionnez la tuile et cliquez sur son icône pour ouvrir « Personnaliser la tuile ». Affichez les apps de la tuile sous forme de grille, ou choisissez un symbole ou un emoji et son arrière-plan. Si la tuile est déjà dans votre Dock, cliquez sur « Mettre à jour » pour appliquer le nouvel aspect.",
    },
    {
      slug: "why-doesnt-right-click-show-a-context-menu",
      question: "Pourquoi le clic droit sur une tuile n’affiche-t-il pas de menu ?",
      answer:
        "Par défaut, les tuiles fonctionnent en mode Ghost (masquées de Commande + Tab), qui ne prend pas en charge les menus contextuels. Activez « Afficher dans le sélecteur d’app » pour la tuile afin d’en obtenir un.",
    },
    {
      slug: "why-does-an-app-i-open-from-a-tile-also-show-in-the-dock",
      question: "Pourquoi une app ouverte depuis une tuile apparaît-elle aussi dans le Dock ?",
      answer:
        "macOS donne à chaque app en cours d’exécution sa propre icône dans le Dock, et seule l’app elle-même peut la désactiver : Dock Tile ne peut donc pas la masquer. Certaines apps proposent, dans leurs propres réglages, une option pour masquer l’icône du Dock ou n’apparaître que dans la barre des menus. Pour que l’icône quitte le Dock lorsque vous quittez l’app, désactivez « Afficher les apps suggérées et récentes dans le Dock » dans Réglages Système → Bureau et Dock. GhostTile, un outil tiers gratuit, peut masquer l’icône du Dock d’une app en modifiant l’app. Cela remplace la signature du développeur : l’app peut perdre ses identifiants enregistrés (trousseau) et son accès à iCloud, et macOS peut redemander ses autorisations. Elle disparaît aussi de Commande + Tab et perd sa barre des menus, et l’icône peut revenir lorsque vous rouvrez l’app déjà en cours d’exécution.",
    },
    {
      slug: "how-do-i-uninstall-a-tile",
      question: "Comment désinstaller une tuile ?",
      answer:
        "Sélectionnez la tuile, désactivez « Afficher dans le Dock », puis cliquez sur « Retirer du Dock ». La tuile reste dans Dock Tile pour plus tard. Pour la supprimer définitivement, cliquez sur le bouton de la corbeille. Vous pouvez aussi faire glisser la tuile hors du Dock comme n’importe quelle app.",
    },
    {
      slug: "how-do-i-uninstall-dock-tile",
      question: "Comment désinstaller Dock Tile ?",
      answer:
        "Ouvrez Dock Tile et supprimez chaque tuile avec le bouton de la corbeille, ce qui la retire aussi de votre Dock. Désactivez « Lancer les tuiles avec la session » dans Réglages → Général, quittez Dock Tile, puis placez-le dans la Corbeille. Pour repartir de zéro, supprimez aussi ~/Library/Application Support/DockTile/ et les fichiers commençant par com.docktile dans ~/Library/Preferences/. Si vous placez seulement l’app dans la Corbeille, les tuiles de votre Dock continuent de fonctionner : faites-les glisser hors du Dock, puis supprimez ce dossier.",
    },
    {
      slug: "how-many-tiles-can-i-create",
      question: "Combien de tuiles puis-je créer ?",
      answer:
        "Il n’y a pas de limite stricte. Vous pouvez créer autant de tuiles que nécessaire pour organiser vos apps et vos flux de travail.",
    },
    {
      slug: "can-i-add-folders-to-a-tile",
      question: "Puis-je ajouter des dossiers à une tuile ?",
      answer:
        "Oui. Quand vous ajoutez des éléments à une tuile, vous pouvez choisir des dossiers aussi bien que des apps. Cliquez sur l’un d’eux et il s’ouvre dans le Finder.",
    },
    {
      slug: "do-tiles-sync-across-macs",
      question: "Les tuiles se synchronisent-elles entre plusieurs Mac ?",
      answer:
        "Pas pour le moment. Les configurations des tuiles sont stockées localement sur chaque Mac. Nous pourrions ajouter la synchronisation iCloud dans une future mise à jour.",
    },
    {
      slug: "can-i-reorder-apps-within-a-tile",
      question: "Puis-je réordonner les apps d’une tuile ?",
      answer:
        "Oui. Dans la liste « Dans cette tuile », faites glisser une app vers un nouvel emplacement. C’est le même panneau que votre tuile ouvre depuis le Dock : l’ordre que vous voyez est donc celui que vous obtenez. Si la tuile est déjà dans votre Dock, cliquez sur « Mettre à jour » pour l’appliquer.",
    },
    {
      slug: "whats-the-difference-between-grid-and-list-layout",
      question: "Quelle est la différence entre les dispositions Grille et Liste ?",
      answer:
        "La disposition Grille affiche les apps sous forme d’icônes dans une grille (comme les dossiers iOS). La disposition Liste affiche les apps dans un menu vertical avec leurs noms, comme l’affichage en dossier du Dock.",
    },
    {
      slug: "how-do-i-back-up-my-tiles",
      question: "Comment sauvegarder mes tuiles ?",
      answer:
        "La configuration de vos tuiles est stockée dans ~/Library/Preferences/com.docktile.configs.json. Sauvegardez ce fichier pour conserver vos tuiles.",
    },
  ],

  // Footer
  privacy: "Confidentialité",
  terms: "Conditions",
} as const;

// The French pages' <title>, meta description and JSON-LD description.
const meta = {
  homeTitle: "Dock Tile - Dossiers d’apps façon iOS pour le Dock du Mac",
  homeDescription:
    "Regroupez des apps derrière une icône du Dock. Cliquez dessus : elles apparaissent, comme un dossier sur iPhone. Gratuit et open source, macOS 15+, Apple silicon.",
  faqTitle: "Questions fréquentes - Dock Tile",
  faqDescription:
    "Réponses sur Dock Tile : version de macOS requise, création et personnalisation des tuiles, mode Ghost, sauvegardes, dispositions Grille et Liste.",
  dockLockTitle: "Empêchez le Dock du Mac de sauter sur un autre écran",
  dockLockDescription:
    "Avec plusieurs écrans, le Dock saute vers l’écran où vous poussez le pointeur. Le verrouillage du Dock, gratuit avec Dock Tile, le garde où vous voulez.",
  privacyTitle: "Politique de confidentialité - Dock Tile",
  privacyDescription:
    "Comment Dock Tile traite vos données : statistiques anonymes facultatives et désactivables, suggestions calculées sur votre Mac, et ce qui y reste stocké.",
  termsTitle: "Conditions d’utilisation - Dock Tile",
  termsDescription:
    "Conditions d’utilisation de l’app macOS Dock Tile : licence, distribution par téléchargement direct et mises à jour automatiques.",
} as const;

const file: LocaleFile = { content, meta };
export default file;
