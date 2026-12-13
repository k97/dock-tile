import type { MarketingKey } from "@/lib/i18n";
import type { LocaleFile } from "@/lib/locale-types";

// Korean (machine-first, to be reviewed by a native speaker). Register: 해요체 (polite, friendly).
// The app has NO Korean strings, so every app label the page quotes stays in the app's own English
// (“Create New Tile”, “Settings → General”, “Share anonymous usage data”, File → Copy Diagnostics, the Dock
// Lock pane, the Smart Add names) and is set in “ ”; `appLanguageNote` says the app's windows are English
// for now. Apple's own terms follow a Korean Mac (read from its loctables, 2026-12-01): 시스템 설정,
// 데스크탑 및 Dock, 각각의 Spaces가 있는 디스플레이, 손쉬운 사용, 메인 디스플레이, 로그인 항목 및 확장
// 프로그램, 앱 전환기, 메뉴 막대, 라이트/다크 모드, 아이콘 및 위젯 스타일 (기본, 다크, 투명, 틴트),
// 휴지통, Apple 실리콘. Apple's Korean keeps "Dock" in Latin letters. "tile" is 타일, the popover is
// "패널" in prose. Particles follow how a name is read (Dock은/을/이/으로, Dock Tile은/을/이/로, Mac은,
// macOS는/를). Korean separates words with spaces (the site sets word-break: keep-all); the one
// non-breaking space (U+00A0) keeps the heading halves from stranding a word. "Dock Tile" is never
// translated. The macOS floor is checked by hand here (MacOSFloorGuardTests reads only English).
const marketingKo = {
  heroHeadlineA: "앱을 묶어요.",
  heroHeadlineB: "Dock은 깔끔하게.",
  heroSub: "여러 앱을 Dock 아이콘 하나에 담아요. 아이콘을 클릭하면 앱이 나타나요. iPhone의 폴더처럼요.",
  tryIt: "직접 해 보세요 — 타일을 클릭해 보세요",
  tilesTitleA: "앱을 고르고, 모양을 고르면", // nbsp: break after the comma, never strand "고르고"
  tilesTitleB: "끝이에요.",
  tilesBody:
    "Dock에서 타일을 열면 나타나는 바로 그 패널에서 타일의 앱을 정리해요. 그다음 아이콘을 골라요. 타일에 담긴 앱, 기호, 이모지 중 하나를 컬러 배경이나 단색 배경 위에 올릴 수 있어요.",
  tilesAlt: "Dock Tile에서 타일을 편집하는 화면: 가운데에는 타일의 패널이, 오른쪽에는 “Customise Tile”이 보여요.",
  // "Take a closer look" hotspots on the screenshot — label + one or two sentences each
  tilesSpotPopover: "In This Tile",
  tilesSpotPopoverBody: "앱을 드래그해 순서를 바꾸거나, 포인터를 올려 제거해요. Dock에서 타일을 열 때 나타나는 패널과 똑같아요.",
  tilesSpotStyle: "Style",
  tilesSpotStyleBody: "“App Grid”는 타일에 담긴 앱을 보여줘요. 기호나 이모지를 고를 수도 있어요.",
  tilesSpotBackground: "Background",
  tilesSpotBackgroundBody: "“Colour”는 타일을 색으로 채워요. “Mono”는 라이트 모드에서는 흰색, 다크 모드에서는 검은색으로 유지해요.",
  tilesSpotTile: "내 타일",
  tilesSpotTileBody: "바꾸는 즉시 모든 변경 사항이 타일에 나타나요.",
  tilesSpotPrevious: "이전",
  tilesSpotNext: "다음",
  tilesSpotClose: "닫기",
  tilesSpotLabelEnd: ".",
  introTitleA: "아이콘은 줄이고,",
  introTitleB: "앱은 그대로.",
  introBefore: "사용 전",
  introAfter: "Dock Tile 사용 후",
  introPoints: [
    { lead: "Finder 폴더가 아니에요", body: "Dock의 폴더에는 파일이 보여요. 타일은 그 자체로 하나의 앱이에요. 다른 앱 사이에 놓이고, 패널에서 앱을 열어요." },
    { lead: "원래 있던 것처럼 어울려요", body: "타일은 각각 고유한 아이콘을 가진 진짜 Mac 앱이라서, Dock의 다른 아이콘과 똑같이 놓이고 똑같이 확대돼요." },
    { lead: "쉽게 뺄 수 있어요", body: "“Show in Dock”을 끄고 “Remove”를 눌러요. 타일은 Dock에서 사라지고, 나중에 쓸 수 있도록 Dock Tile에 남아 있어요." },
  ],
  cardsTitleA: "먼저 준비해 두고,",
  cardsTitleB: "방해하지 않아요.",
  smartAddTitle: "자주 쓰는 앱으로 타일을 추천해요.",
  smartAddBody:
    "+를 클릭하면 Dock Tile이 가장 자주 쓰는 앱을 묶어 바로 쓸 수 있는 타일로 만들어 줘요. 하나를 고르면 바로 다듬을 수 있게 열리고, 직접 추가하기 전에는 아무것도 Dock에 올라가지 않아요.",
  smartAddPrivacy: "내 Mac에서 학습해요. 기기 밖으로 나가지 않아요.",
  ghostTitle: "Command-Tab에서는 빠져요.",
  ghostBody:
    "Ghost mode(고스트 모드)는 타일을 앱 전환기(Command-Tab)에 나타나지 않게 해서, 실제로 쓰고 있는 앱만 목록에 나와요.",
  ghostTip: "타일을 Command-Tab에 나타나게 하고 싶나요? 그 타일에서 켜면 돼요.",
  dockLockTitleA: "Dock은", // split around the heading's tilted tile
  dockLockTitleB: "제자리에 있어요.",
  // The Dock Lock animation's two displays are buttons: these are their accessible names
  dockLockMockLeft: "Dock을 왼쪽 디스플레이에 유지",
  dockLockMockRight: "Dock을 오른쪽 디스플레이에 유지",
  dockLockMockHint: "디스플레이를 클릭하면 Dock이 그곳에 고정돼요.",
  dockLockLead: "Dock Lock은 Dock Tile에 포함돼 있어요.",
  dockLockBody: "Dock이 있을 화면을 고르면, 디스플레이가 몇 대든 Dock이 그 화면에 머물러요.",
  menuBarTitle: "내 타일을 메뉴 막대에서도.",
  menuBarLead: "처음 실행할 때부터 켜져 있어요.",
  menuBarIntro: "Dock Tile에는 메뉴 막대 바로 가기가 포함돼 있어요.",
  menuBarBody:
    "Dock에 있는 타일과 그 앱이 메뉴 막대에 나열돼서, Dock을 가려 두어도 바로 쓸 수 있어요. “Settings”에서 언제든 끌 수 있어요.",
  details: [
    { lead: "키보드로도 편해요", body: "방향키로 타일의 앱 사이를 이동해요. Return 키로 열고 Esc 키로 닫아요." },
    { lead: "다양한 언어 지원", body: "English, 简体中文, 日本語, Deutsch, Русский, Français를 지원해요." },
  ],
  featureRequest: "기능 요청하기",
  featureRequestBody: "Dock Tile이 다음에 무엇을 하면 좋을지 알려 주세요.",
  bugReport: "버그 신고하기",
  bugReportBody: "작동하지 않는 부분이 있나요? 무슨 일이 있었는지, 어떤 macOS에서 그랬는지 알려 주세요.",
  feedbackTitle: "Dock Tile을 함께 만들어 가요",
  feedbackNote: "두 가지 모두 GitHub 이슈가 열려요. GitHub 계정이 없다면 아래의 “지원팀에 문의하기”를 이용해 주세요.",
  ctaButton: "Dock Tile 다운로드",
  ctaMetaOpenSource: "무료 오픈 소스",
  ctaMetaAppleSilicon: "Apple 실리콘",
  ctaMetaMacOS: "macOS 15+",
  proofVersion: "버전",
  proofUpdated: "업데이트",
  proofNotarized: "Apple 공증 완료",
  proofOpenSource: "무료 오픈 소스",
  copyLinkButton: "내 Mac용 링크 복사",
  copyLinkShort: "링크 복사",
  copyLinkDone: "링크를 복사했어요",
  homeFaqTitleA: "궁금한 점,",
  homeFaqTitleB: "바로 답해요.",
  homeFaqMore: "모든 질문 보기",
  faqGroups: ["시작하기", "타일 사용하기", "Dock Lock과 디스플레이", "내 Mac과 삭제하기"],
  privacyTitleA: "내 Mac,",
  privacyTitleB: "내 데이터.",
  privacyPoints: [
    { lead: "누구인지 묻지 않아요", body: "계정도, 가입도, 이메일 주소도 필요 없어요." },
    { lead: "내 Mac에만 있어요", body: "타일과 Smart Add의 추천은 내 Mac에서 계산되고, Mac 밖으로 나가지 않아요." },
    { lead: "끌 수 있는 익명 통계", body: "익명 사용 통계와 충돌 보고서는 버그를 고치는 데 도움이 돼요. 기본으로 켜져 있고, “Settings → General”에서 끌 수 있어요." },
    { lead: "손쉬운 사용은 Dock Lock에만", body: "macOS는 Dock Lock을 켤 때만 손쉬운 사용 권한을 요청해요. Dock을 한 화면에 두려면 이 권한이 필요하기 때문이에요." },
  ],
  privacyPolicyLink: "개인정보 처리방침 읽기",
  downloadTitleA: "오늘,",
  downloadTitleB: "Dock을 정리해요.",
  footerFeatures: "기능",
  footerWhatsNew: "새로운 소식",
  footerFaq: "자주 묻는 질문",
  footerDownload: "다운로드",
  footerResources: "리소스",
  footerGithub: "GitHub",
  footerContact: "문의",
  footerCompany: "회사",
  footerAbout: "소개",
  footerMadeWithA: "macOS를 위해 정성껏", // © YYYY, <A> ♥ <B>
  footerMadeWithB: "만들었어요",
  footerLove: "사랑",
  opensInNewTab: "(새 탭에서 열림)",
  footerLanguage: "언어",
  faqCtaTitle: "아직 해결되지 않았나요?",
  faqCtaSubtitle: "메일을 보내 주세요. 보통 하루 안에 답장드려요.",
  contactSupport: "지원팀에 문의하기",
  downloading: "다운로드 중…",
  downloaded: "다운로드 완료",
  themeLight: "라이트",
  themeSystem: "시스템",
  themeDark: "다크",
  // macOS mocks: the app's own strings, which the app shows in English on a Korean Mac
  mockOpenDockTile: "Open Dock Tile…",
  mockQuitDockTile: "Quit Dock Tile",
  mockConfigureTileItem: "Configure Tile…",
  mockConfigureTile: "Configure Tile",
  mockConfigure: "Configure…",
  mockPopoverLabel: "{tile} 앱",
  mockClock: "월 오전 9:41",
  mockAddTile: "Add a Tile",
  mockBlankTitle: "Create a blank tile",
  mockBlankBody: "Name it, pick an icon and add apps yourself.",
  mockStartFrom: "or start from what you use",
  mockMostUsed: "Most used this week",
  mockFiveApps: "5 apps",
  mockThreeApps: "3 apps",
  dockLockPageLink: "Dock Lock 작동 방식 보기",
  footerDockLock: "Dock Lock",
  dockLockPageEyebrow: "Dock Lock",
  dockLockPageTitle: "Dock을 한 디스플레이에 고정해요.",
  dockLockPageAnswer:
    "디스플레이가 둘 이상인 Mac에서는 포인터를 화면 가장자리에 밀어붙인 쪽으로 Dock이 옮겨 가요. Dock Lock은 Dock을 내가 고른 디스플레이에 머물게 해요.",
  dockLockPageMetaNoAccount: "계정 필요 없음",
  onThisPage: "이 페이지의 내용",
  dockLockPageWhyTitle: "Dock이 움직이는 이유",
  dockLockPageWhyBody:
    "시스템 설정 → 데스크탑 및 Dock에서 “각각의 Spaces가 있는 디스플레이”가 켜져 있으면 디스플레이마다 고유한 Spaces가 있고, macOS는 Dock의 가장자리(아래쪽, 또는 Dock이 왼쪽이나 오른쪽에 있다면 그쪽 옆면)에 포인터를 밀어붙인 디스플레이로 Dock을 옮겨요. 이 옵션이 켜져 있는 동안 macOS에는 어느 디스플레이가 Dock을 유지할지 고르는 설정이 없어요.",
  dockLockPageStepsTitle: "Dock Lock으로 해결하기",
  dockLockPageSteps: [
    "Dock Tile을 열고 “Settings → Dock Lock”으로 이동해서 “Lock Dock to one display”를 켜요.",
    "손쉬운 사용 권한을 허용해요. Dock Tile이 먼저 이유를 설명하고, 그다음 macOS가 시스템 설정에서 Dock Tile을 켜 달라고 요청해요.",
    "“Keep Dock on”에서 디스플레이를 골라요. Dock이 그곳으로 옮겨 가서 머물러요.",
  ],
  dockLockPageStepsNote:
    "Dock Lock은 연결된 디스플레이 조합마다 내 선택을 기억해서, 집 책상과 사무실이 각자의 설정을 유지해요.",
  dockLockPageWithoutTitle: "앱 없이 해결하기",
  dockLockPageWithoutBody:
    "시스템 설정 → 데스크탑 및 Dock에서 “각각의 Spaces가 있는 디스플레이”를 끄고, 로그아웃했다가 다시 로그인해요. 그러면 macOS가 Dock을 메인 디스플레이에 유지해요. 대신 디스플레이마다 따로 쓰던 Spaces가 없어지고, Dock은 메인 디스플레이에만 머물 수 있어요.",
  dockLockPageCompare: {
    builtIn: "기본 제공 방법",
    dockLock: "Dock Lock",
    rows: [
      { label: "Dock을 유지하는 디스플레이", builtIn: "메인 디스플레이만", dockLock: "내가 고른 아무 디스플레이" },
      { label: "디스플레이마다 별도의 Spaces", builtIn: "꺼짐", dockLock: "유지됨" },
      { label: "적용하려면 로그아웃", builtIn: "필요", dockLock: "필요 없음" },
      { label: "집과 사무실 책상", builtIn: "메인 디스플레이를 따라가요", dockLock: "화면 조합마다 디스플레이를 기억해요" },
      {
        label: "감수할 점",
        builtIn: "별도의 Spaces가 없고, Dock은 메인 디스플레이에만 있어요",
        dockLock: "손쉬운 사용 권한이 필요하고, 다른 디스플레이의 Dock 가장자리에 몇 픽셀이 예약돼요",
      },
    ],
  },
  // The Settings → Dock Lock pane replica: the app's own strings (English on a Korean Mac)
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
  dockLockPageFaqTitle: "Dock Lock에 대한 질문",
  dockLockPageFaq: [
    {
      question: "앱 없이 Dock을 한 화면에 유지할 수 있나요?",
      answer:
        "네, 메인 디스플레이에서만 가능해요. 시스템 설정 → 데스크탑 및 Dock에서 “각각의 Spaces가 있는 디스플레이”를 끄고 로그아웃했다가 다시 로그인하면 macOS가 Dock을 메인 디스플레이에 유지해요. 대신 디스플레이마다 따로 쓰던 Spaces는 없어져요. Spaces를 그대로 유지하거나 다른 디스플레이에 Dock을 두려면 Dock Lock을 사용하세요.",
    },
    {
      question: "Dock Lock에 손쉬운 사용 권한이 왜 필요한가요?",
      answer:
        "Dock Lock은 다른 디스플레이에서 Dock 가장자리 근처의 포인터 움직임을 지켜보다가 그곳에서 포인터를 붙잡아, macOS가 Dock을 그 디스플레이로 옮기지 못하게 해요. macOS는 손쉬운 사용 권한이 있는 앱만 이렇게 하도록 허용해요. Dock Lock은 키 입력이 아니라 포인터 움직임만 읽고, 켤 때만 권한을 요청해요.",
    },
    {
      question: "다른 디스플레이를 연결하면 어떻게 되나요?",
      answer:
        "디스플레이가 안정되면 Dock Lock은 그 화면 조합에 대해 내가 고른 디스플레이로 Dock을 옮겨요. 아직 설정하지 않은 화면 조합에서는 “Settings → Dock Lock”에서 디스플레이를 고를 때까지 macOS가 놓은 자리에 Dock을 그대로 둬요.",
    },
    {
      question: "포인터는 여전히 디스플레이 사이를 오갈 수 있나요?",
      answer:
        "네. Dock Lock은 다른 디스플레이의 Dock 가장자리에서 몇 픽셀 깊이의 띠만 막기 때문에, 포인터는 평소처럼 화면 사이를 넘나들어요.",
    },
    {
      question: "Dock이 왼쪽이나 오른쪽에 있어도 작동하나요?",
      answer:
        "네. Dock Lock은 Dock이 화면 아래, 왼쪽, 오른쪽 어디에 있든 작동하고, 어느 쪽이든 내가 고른 디스플레이에 Dock을 유지해요.",
    },
    {
      question: "“각각의 Spaces가 있는 디스플레이”를 끄면 작동하나요?",
      answer:
        "메인 디스플레이에서만 작동해요. 그 옵션이 꺼져 있으면 macOS가 Dock을 메인 디스플레이에 유지하므로 Dock Lock이 다른 디스플레이로 옮길 수 없어요. 메인 디스플레이가 아닌 곳에 Dock을 두려면 시스템 설정 → 데스크탑 및 Dock에서 그 옵션을 켠 다음 로그아웃했다가 다시 로그인하세요.",
    },
    {
      question: "왜 Dock을 내 디스플레이 중 하나로 옮기지 못하나요?",
      answer:
        "다른 디스플레이가 그 디스플레이의 Dock 가장자리 전체를 덮고 있으면(예: 같은 크기의 디스플레이 둘이 위아래로 쌓인 경우) macOS는 그곳에 Dock을 두지 않아요. 시스템 설정 → 디스플레이에서 디스플레이 하나를 옮겨 가장자리 일부를 비우거나, 다른 디스플레이를 고르세요.",
    },
    {
      question: "타일을 꼭 써야 하나요?",
      answer:
        "아니요. Dock Lock은 타일 없이도 단독으로 작동해요. 잠금은 Dock Tile이 실행되는 동안 유지되므로, 창을 닫아도 Dock Tile은 계속 실행돼요. 디스플레이가 하나뿐이면 Dock Lock은 아무것도 하지 않고, Dock은 macOS가 놓은 자리에 그대로 있어요.",
    },
    {
      question: "어떻게 끄나요?",
      answer:
        "Dock Tile에서 “Settings → Dock Lock”으로 가서 “Lock Dock to one display”를 꺼요. 지금의 화면 조합에서만 끄려면 “Keep Dock on”에서 “Default (follow macOS)”를 고르세요.",
    },
    {
      question: "Dock Lock은 무료인가요?",
      answer:
        "네. Dock Lock은 Dock Tile에 포함돼 있고, Dock Tile은 계정이 필요 없는 무료 오픈 소스예요. “Settings → Dock Lock”에서 켜세요.",
    },
  ],
  dockLockPageClosingA: "오늘,", // split around the heading's tilted tile
  dockLockPageClosingB: "Dock을 고정해요.",
  dockLockPageClosingNote: "무료 오픈 소스, 계정 불필요. 언제든 끌 수 있고, 끄면 Dock은 macOS 기본 방식으로 돌아가요.",
  appLanguageNote: "Dock Tile 앱의 창은 지금은 영어로 표시되고, 프랑스어, 러시아어, 일본어, 독일어, 중국어로는 제공돼요.",
} as const satisfies Record<MarketingKey, unknown>;

// Names shown in the mocks, keyed by the English the data arrays use (comparisons stay English).
// Korean takes what a Korean Mac shows for Apple's own apps (Finder and FaceTime stay in Latin letters)
// and translates the demo's own tile names. The three Smart Add identities (Chat, Ship, Watch) stay the
// app's English: the app has no Korean strings.
const namesKo: Readonly<Record<string, string>> = {
  "AI Apps": "AI 앱",
  "Dev Apps": "개발 앱",
  Comms: "소통",
  Media: "미디어",
  // Smart Add identities: the app's smartAdd.identity.* strings (English on a Korean Mac)
  Chat: "Chat",
  Ship: "Ship",
  Watch: "Watch",
  Finder: "Finder",
  "System Settings": "시스템 설정",
  Messages: "메시지",
  Music: "음악",
  Podcasts: "팟캐스트",
  Screenshot: "스크린샷",
  FaceTime: "FaceTime",
};

// The Privacy Policy and Terms of Use as data (same shape and block order as English, see
// `legalBase` in lib/i18n.ts). Every statement is the English one; the page opens with the notice that the
// English version prevails.
const legalKo = {
  ctaTitle: "궁금한 점이 있나요?",
  ctaSubtitle: "메일을 보내 주세요. 보통 하루 안에 답장드려요.",
  privacy: {
    eyebrow: "개인정보",
    title: "개인정보 처리방침",
    subtitle: "한마디로: 내 데이터는 내 것으로 남아요.",
    lastUpdated: "최종 업데이트: 2026년 11월",
    notice:
      "이 문서는 편의를 위한 번역본이에요. 영어 버전과 내용이 다르면 [영어 버전](en:/privacy)이 우선해요.",
    blocks: [
      { p: "{app}은 개인정보 보호를 염두에 두고 설계했어요. 이 페이지는 Mac 앱과 이 웹사이트를 모두 다뤄요. 알아 두실 내용은 다음과 같아요:" },
      { h: "내 Mac에 남는 것", id: "what-stays-on-your-mac" },
      { p: "타일, 설정, 앱 목록은 내 Mac의 다음 위치에 저장돼요:" },
      {
        ul: [
          "**구성 파일**: `~/Library/Preferences/com.docktile.configs.json` - 타일 설정, 앱 목록, 맞춤 설정을 저장해요",
          "**Smart Add 기록**: `~/Library/Preferences/com.docktile.smartadd.json` - 어떤 앱을 언제 여는지(앱 식별자와 시간, 최근 60일)를 기록해서, + 버튼이 자주 쓰는 앱으로 타일을 추천할 수 있게 해요. 추천에는 Spotlight가 이미 앱별로 보관하고 있는 사용 횟수도 활용해요. 이 기록은 “Settings → General”에서 추천을 꺼 두었더라도 {app}이 실행되는 동안 유지돼요.",
          "**타일 앱과 진단 로그**: `~/Library/Application Support/DockTile/` - Dock에 나타나는 타일 앱과, 문제를 해결하는 데 쓰는 최근 활동 로그예요(타일과 그 앱의 이름이 들어 있고, 앱을 시작할 때마다 마지막 한 시간 분량만 남겨요).",
        ],
      },
      { p: "이 중 어떤 것도 어딘가로 전송되지 않아요. Smart Add 기록은 아래의 분석이 켜져 있어도 내 Mac에만 남아요. 진단 로그는 직접 복사(File → Copy Diagnostics)해서 우리에게 보낼 때만 Mac 밖으로 나가요." },
      { h: "권한", id: "permissions" },
      { p: "{app}은 다음 시스템 접근 권한을 사용해요:" },
      {
        ul: [
          "**Dock 환경설정** - 타일을 추가, 제거, 재정렬하기 위해서예요. 변경 사항을 적용하면 Dock이 다시 시작되며, 처음에는 앱이 먼저 물어봐요.",
          "**Application Support 폴더** - 타일 앱을 저장하기 위해서예요.",
          "**로그인 항목** - 로그인할 때 타일을 시작해서 즉시 반응하도록 해요. 기본으로 켜져 있고, “Settings → General”에서 끌 수 있어요.",
          "**손쉬운 사용(선택 사항)** - Dock Lock을 켤 때만 요청해요. {app}이 다른 디스플레이에서 포인터를 Dock 가장자리에서 떨어뜨려 놓아, Dock이 내가 고른 디스플레이에 남도록 해요. 포인터 움직임은 기록하지 않아요.",
        ],
      },
      { h: "분석과 충돌 보고서", id: "analytics-and-crash-reports" },
      { p: "{app}에는 선택 사항인 익명 사용 분석과 충돌 보고 기능이 있어요. 작은 스튜디오인 우리에게 이 기능은 소프트웨어를 개선하는 데 도움이 돼요. 어떤 기능이 중요한지 알려 주고, 그렇지 않으면 알 수 없는 충돌을 잡아 주거든요." },
      { p: "그것이 무슨 뜻인지 솔직하게 알려 드려요:" },
      {
        ul: [
          "사용 분석은 어떤 기능이 쓰이는지(예: 타일 추가, 타일에 담긴 앱 수, 사용하는 레이아웃)를 무작위 설치 식별자, Mac 모델, macOS 버전, 앱 버전, 대략적인 지역과 함께 기록해요.",
          "충돌 보고서에는 오류에 대한 기술적인 세부 정보가 들어 있어요. 가끔 오류에 Mac의 파일 경로가 포함될 수 있고, 그 경로에 계정 이름이 들어 있을 수 있어요.",
          "타일 이름, 앱 목록, 파일 내용은 절대 포함되지 않아요.",
          "이 데이터는 **광고주나 제삼자와 공유하거나 판매하지 않으며**, 소프트웨어를 개선하고 안정적으로 유지하는 데만 쓰여요.",
          "언제든 “Settings → General”의 **“Share anonymous usage data”** 토글로 끌 수 있어요.",
        ],
      },
      { h: "업데이트", id: "updates" },
      { p: "하루에 한 번 {app}은 이 웹사이트에서 새 버전을 확인하고 백그라운드에서 자동으로 설치해요. 확인은 표준 웹 요청(IP 주소와 앱 버전)이며, Mac에 대한 다른 정보는 전송되지 않아요. 다운로드는 GitHub에서 이루어지고, GitHub은 [GitHub 개인정보 처리방침](https://docs.github.com/en/site-policy/privacy-policies)에 설명된 대로 표준 서버 로그를 보관할 수 있어요." },
      { h: "이 웹사이트", id: "this-website" },
      { p: "이 웹사이트는 Google Analytics를 사용해 방문과 다운로드를 집계해요. 조회한 페이지, 유입 사이트, 브라우저와 기기 종류, 대략적인 위치를 집계하며, 이를 위해 분석 쿠키를 설정해요. 브라우저 설정이나 Google의 [옵트아웃 부가 기능](https://tools.google.com/dlpage/gaoptout)으로 차단할 수 있어요. 사이트는 Vercel에서 호스팅되며, Vercel은 표준 서버 로그를 보관해요." },
      { h: "의견과 지원", id: "feedback-and-support" },
      { p: "이메일을 보내 주시면 메시지와 주소는 답장하는 데만 사용해요. GitHub에 올린 기능 요청과 버그 신고는 공개되므로, 진단 정보는 이슈에 붙여 넣지 말고 우리에게 이메일로 보내 주세요." },
      { h: "제삼자 서비스", id: "third-party-services" },
      {
        ul: [
          "**Google Firebase**(Analytics와 Crashlytics) - 앱의 선택 사항인 분석과 충돌 보고서예요.",
          "**Google Analytics** - 이 웹사이트의 방문 집계예요.",
          "**GitHub** - 앱 다운로드, 소스 코드, 공개 이슈예요.",
          "**Vercel** - 이 웹사이트와 업데이트 확인을 호스팅해요.",
        ],
      },
      { p: "광고 SDK는 없고, 데이터를 판매하는 일도 절대 없어요." },
      { h: "문의", id: "contact" },
      { p: "이 개인정보 처리방침에 대해 궁금한 점이 있다면 [문의해 주세요]({mail})." },
    ],
  },
  terms: {
    eyebrow: "약관",
    title: "이용 약관",
    subtitle: "",
    lastUpdated: "최종 업데이트: 2026년 11월",
    notice:
      "이 문서는 편의를 위한 번역본이에요. 영어 버전과 내용이 다르면 [영어 버전](en:/terms)이 우선해요.",
    blocks: [
      { p: "{app}을 다운로드해 사용하는 것은 다음 약관에 동의한다는 뜻이에요:" },
      { h: "라이선스", id: "licence" },
      { p: "{app}은 [MIT 라이선스]({license})에 따른 오픈 소스예요. 저작권 및 허가 고지를 유지한다는 조건을 포함해, 그 조건에 따라 사용, 복사, 수정, 배포할 수 있어요." },
      { h: "보증 부인", id: "disclaimer-of-warranties" },
      { p: "{app}은 명시적이든 묵시적이든 어떠한 종류의 보증도 없이 “있는 그대로” 제공돼요. {author}는 소프트웨어에 오류가 없거나 중단되지 않는다는 점을 보증하지 않아요." },
      { h: "책임의 제한", id: "limitation-of-liability" },
      { p: "{author}는 어떠한 경우에도 직접적, 간접적, 부수적, 결과적 손해를 포함하되 이에 국한되지 않는, {app}을 사용하거나 사용하지 못해서 발생하는 어떠한 손해에 대해서도 책임지지 않아요." },
      { h: "앱이 내 Mac에서 하는 일", id: "what-the-app-does-on-your-mac" },
      { p: "작동하기 위해 {app}은 타일용 작은 보조 앱을 만들고, Dock을 변경하고 그 변경 사항을 적용하려고 Dock을 다시 시작하고, (끄지 않는 한) 로그인할 때 타일을 시작하며, Dock Lock을 켠 경우에만 손쉬운 사용 접근 권한을 사용해요. [개인정보 처리방침](/privacy)에서 각각을 설명해요. 앱을 사용하면 여기에 동의하는 것으로 간주해요." },
      { h: "업데이트", id: "updates" },
      { p: "{app}은 하루에 한 번 새 버전을 확인하고 백그라운드에서 자동으로 설치해요." },
      { h: "변경", id: "changes" },
      { p: "이 약관은 수시로 업데이트될 수 있어요. 변경 후에도 {app}을 계속 사용하면 새 약관을 수락한 것으로 간주해요." },
      { h: "문의", id: "contact" },
      { p: "이 약관에 대해 궁금한 점이 있다면 [문의해 주세요]({mail})." },
    ],
  },
} as const;

const content = {
  marketing: marketingKo,
  legal: legalKo,
  names: namesKo,
  downloadButton: "macOS용 다운로드",

  faq: [
    {
      slug: "what-macos-version-do-i-need",
      question: "필요한 macOS 버전은 무엇인가요?",
      answer: "Dock Tile은 macOS 15(Sequoia) 이상에서 실행되며, Apple 실리콘(M1 이상)을 탑재한 모든 Mac에서 쓸 수 있어요. Intel Mac은 지원하지 않아요. macOS 26(Tahoe) 이상에서는 타일 아이콘이 ‘아이콘 및 위젯 스타일’(기본, 다크, 투명, 틴트)을 자동으로 따라가요.",
    },
    {
      slug: "is-it-available-on-the-app-store",
      question: "App Store에서 받을 수 있나요?",
      answer:
        "아니요, 직접 다운로드해야 해요. Dock Tile은 타일마다 작은 앱을 만들고 Dock을 수정하는데, App Store의 앱은 그렇게 할 수 없어요.",
    },
    {
      slug: "is-dock-tile-free",
      question: "Dock Tile은 무료인가요?",
      answer:
        "네. MIT 라이선스의 무료 오픈 소스이고, 계정도 광고도 앱 내 구입도 없어요.",
    },
    {
      slug: "what-does-dock-tile-change-on-my-mac",
      question: "Dock Tile은 내 Mac에서 무엇을 바꾸나요?",
      answer:
        "타일마다 작은 앱을 만들고, Dock을 수정한 뒤 변경 사항을 적용하려고 Dock을 다시 시작해요(처음에는 먼저 물어봐요). 끄지 않는 한 로그인할 때 타일도 시작해요. Dock Lock은 켤 때만 손쉬운 사용 권한을 요청해요. 개인정보 처리방침에 각 항목이 자세히 나와 있어요.",
    },
    {
      slug: "how-do-i-group-apps-into-folders-in-the-mac-dock",
      question: "Mac의 Dock에서 앱을 폴더로 묶으려면 어떻게 하나요?",
      answer:
        "macOS에서는 iPhone처럼 Dock에서 앱을 폴더에 담을 수 없어요. Dock Tile이 그 기능을 더해 줘요. +를 클릭해 추천 타일이나 “Create New Tile”을 고르고, 함께 둘 앱(과 폴더)을 추가하고, 아이콘을 고른 다음 “Add”를 클릭해요. 타일은 다른 앱처럼 Dock에 놓이고, 클릭하면 앱이 격자나 목록으로 나타나요. 타일은 필요한 만큼 만들 수 있어요.",
    },
    {
      slug: "how-is-a-tile-different-from-a-folder-in-the-dock",
      question: "타일은 Dock의 폴더와 어떻게 다른가요?",
      answer:
        "Dock의 폴더(스택)는 구분선 뒤쪽에 놓이고 Finder 폴더 안의 파일을 보여줘요. 앱을 담으려면 그 폴더를 별칭으로 채워야 하죠. 타일은 다른 앱들 사이에 놓이는 독립된 작은 앱이고, 고유한 아이콘이 있어요. 아이콘은 타일에 담긴 앱의 격자나 기호, 이모지로 정할 수 있어요. 타일은 자신에게 고정된 패널에서 앱을 열어요. macOS 26 이상에서는 타일도 라이트, 다크, 투명, 틴트 아이콘 스타일을 따라가요.",
    },
    {
      slug: "how-do-i-stop-the-dock-moving-to-my-other-display",
      question: "Dock이 다른 디스플레이로 옮겨 가는 걸 어떻게 막나요?",
      answer:
        "디스플레이가 둘 이상이면, macOS는 Dock의 가장자리에서 포인터를 밀어붙인 화면으로 Dock을 옮겨요. Dock Tile에 포함된 Dock Lock은 Dock을 내가 고른 디스플레이에 머물게 해요. “Settings → Dock Lock”을 열어 “Lock Dock to one display”를 켜고, macOS가 물으면 손쉬운 사용 권한을 허용한 다음 “Keep Dock on”에서 디스플레이를 고르세요. 사용하는 화면 조합마다 디스플레이를 하나씩 기억해요.",
    },
    {
      slug: "what-is-a-dock-tile-extension",
      question: "Dock tile 확장 프로그램이란 무엇인가요?",
      answer:
        "macOS의 기능이고, 이 앱과는 상관없어요. 일부 앱은 Dock 아이콘을 최신 상태로 유지하는 Dock tile 플러그인을 포함하고 있고, 플러그인이 추가되면 macOS가 알려 줄 수 있어요. 시스템 설정 → 일반 → 로그인 항목 및 확장 프로그램에서 확인하고 끌 수 있어요. 이 사이트의 앱인 Dock Tile은 그런 플러그인을 설치하지 않아요. 타일은 모두 각각 독립된 작은 앱이에요.",
    },
    {
      slug: "how-do-i-create-a-new-tile",
      question: "새 타일은 어떻게 만드나요?",
      answer:
        "Dock Tile을 열고 사이드바에서 +를 클릭한 다음 추천 타일이나 “Create New Tile”을 골라요. 이름을 정하고, 앱을 추가하고, 아이콘을 고른 다음 “Add”를 클릭하면 Dock에 올라가요.",
    },
    {
      slug: "can-i-change-a-tiles-icon-after-creating-it",
      question: "타일을 만든 뒤에 아이콘을 바꿀 수 있나요?",
      answer:
        "네. 타일을 선택하고 아이콘을 클릭해 “Customise Tile”을 열어요. 타일에 담긴 앱을 격자로 보여 주거나, 기호나 이모지와 그 배경을 고를 수 있어요. 타일이 이미 Dock에 있다면 “Update”를 클릭해 새 모습을 적용해요.",
    },
    {
      slug: "why-doesnt-right-click-show-a-context-menu",
      question: "타일을 오른쪽 클릭해도 왜 메뉴가 나오지 않나요?",
      answer:
        "기본적으로 타일은 Command-Tab에서 숨겨지는 Ghost mode(고스트 모드)로 실행되는데, 이 모드는 단축 메뉴를 지원하지 않아요. 메뉴가 필요하면 그 타일에서 “Show in App Switcher”를 켜세요.",
    },
    {
      slug: "why-does-an-app-i-open-from-a-tile-also-show-in-the-dock",
      question: "타일에서 연 앱이 왜 Dock에도 표시되나요?",
      answer:
        "macOS는 실행 중인 모든 앱에 Dock 아이콘을 표시하고, 이를 끌 수 있는 것은 앱 자신뿐이에요. 그래서 Dock Tile은 아이콘을 숨길 수 없어요. 일부 앱은 자체 설정에 Dock 아이콘을 숨기거나 메뉴 막대에만 표시하는 옵션이 있어요. 앱을 종료할 때 아이콘이 Dock에서 사라지게 하려면 시스템 설정 → 데스크탑 및 Dock에서 “Dock에서 제안된 앱 및 최근 앱 보기”를 끄세요. 무료 타사 도구인 GhostTile은 앱을 수정해서 Dock 아이콘을 숨길 수 있어요. 이때 개발자의 서명이 바뀌기 때문에 앱이 저장된 로그인 정보(키체인)와 iCloud 접근 권한을 잃을 수 있고, macOS가 앱의 권한을 다시 물어볼 수 있어요. 또한 앱이 Command-Tab에서도 사라지고 메뉴 막대도 없어지며, 실행 중인 앱을 다시 열면 아이콘이 다시 나타날 수 있어요.",
    },
    {
      slug: "how-do-i-uninstall-a-tile",
      question: "타일은 어떻게 제거하나요?",
      answer:
        "타일을 선택하고 “Show in Dock”을 끈 다음 “Remove from Dock”을 클릭해요. 타일은 나중에 쓸 수 있도록 Dock Tile에 남아 있어요. 완전히 삭제하려면 휴지통 버튼을 클릭하세요. 다른 앱처럼 타일을 Dock 밖으로 드래그해도 돼요.",
    },
    {
      slug: "how-do-i-uninstall-dock-tile",
      question: "Dock Tile은 어떻게 삭제하나요?",
      answer:
        "Dock Tile을 열고 휴지통 버튼으로 타일을 하나씩 삭제해요. 그러면 Dock에서도 사라져요. “Settings → General”에서 “Start tiles at login”을 끄고, Dock Tile을 종료한 다음 휴지통으로 옮겨요. 깨끗하게 지우려면 ~/Library/Application Support/DockTile/ 폴더와 ~/Library/Preferences/에서 com.docktile로 시작하는 파일도 삭제해요. 앱만 휴지통으로 옮기면 Dock의 타일은 계속 동작해요. 그럴 땐 타일을 Dock 밖으로 드래그한 다음 그 폴더를 삭제해요.",
    },
    {
      slug: "how-many-tiles-can-i-create",
      question: "타일은 몇 개까지 만들 수 있나요?",
      answer:
        "엄격한 제한은 없어요. 앱과 작업 방식을 정리하는 데 필요한 만큼 타일을 만들 수 있어요.",
    },
    {
      slug: "can-i-add-folders-to-a-tile",
      question: "타일에 폴더도 추가할 수 있나요?",
      answer:
        "네. 타일에 항목을 추가할 때 앱뿐 아니라 폴더도 고를 수 있어요. 폴더를 클릭하면 Finder에서 열려요.",
    },
    {
      slug: "do-tiles-sync-across-macs",
      question: "타일이 여러 Mac 사이에서 동기화되나요?",
      answer:
        "아직은 아니에요. 타일 구성은 각 Mac에 로컬로 저장돼요. 이후 업데이트에서 iCloud 동기화를 추가할 수도 있어요.",
    },
    {
      slug: "can-i-reorder-apps-within-a-tile",
      question: "타일 안에서 앱 순서를 바꿀 수 있나요?",
      answer:
        "네. 타일의 “In This Tile” 목록에서 앱을 새 위치로 드래그해요. Dock에서 타일을 열 때 나타나는 바로 그 패널이라서, 보이는 순서가 그대로 적용돼요. 타일이 이미 Dock에 있다면 “Update”를 클릭해 적용해요.",
    },
    {
      slug: "whats-the-difference-between-grid-and-list-layout",
      question: "“Grid”와 “List” 레이아웃은 어떻게 다른가요?",
      answer:
        "Grid 레이아웃은 앱을 아이콘 격자로 보여줘요(iOS 폴더처럼요). List 레이아웃은 앱을 이름과 함께 세로 메뉴로 보여주고, Dock의 폴더 목록 보기와 비슷해요.",
    },
    {
      slug: "how-do-i-back-up-my-tiles",
      question: "타일은 어떻게 백업하나요?",
      answer:
        "타일 구성은 ~/Library/Preferences/com.docktile.configs.json에 저장돼요. 이 파일을 백업하면 타일을 보존할 수 있어요.",
    },
  ],

  // Footer
  privacy: "개인정보",
  terms: "약관",
} as const;

// The Korean pages' <title>, meta description and JSON-LD description.
const meta = {
  homeTitle: "Dock Tile - Mac Dock에 iOS 스타일 앱 폴더를",
  homeDescription:
    "앱 묶음을 Dock 아이콘 하나에 담아요. 클릭하면 iPhone의 폴더처럼 앱이 나타나요. 무료 오픈 소스, macOS 15 이상, Apple 실리콘용.",
  faqTitle: "자주 묻는 질문 - Dock Tile",
  faqDescription:
    "Dock Tile에 대한 자주 묻는 질문: 필요한 macOS 버전, 타일 만들기와 꾸미기, Ghost Mode, 백업, Grid와 List 레이아웃.",
  dockLockTitle: "Mac Dock이 다른 모니터로 옮겨 가지 않게 하세요",
  dockLockDescription:
    "디스플레이가 둘 이상이면 Mac의 Dock이 포인터를 밀어붙인 화면으로 옮겨 가요. Dock Tile에 무료로 포함된 Dock Lock은 Dock을 내가 고른 디스플레이에 유지해요.",
  privacyTitle: "개인정보 처리방침 - Dock Tile",
  privacyDescription:
    "Dock Tile이 데이터를 다루는 방식: 앱에서 끌 수 있는 선택 사항 익명 분석, 내 Mac에서 처리되는 Smart Add 추천, 그리고 내 Mac에 저장되는 내용.",
  termsTitle: "이용 약관 - Dock Tile",
  termsDescription: "Dock Tile macOS 앱의 이용 약관: 라이선스, 직접 다운로드 배포, 자동 업데이트.",
} as const;

const file: LocaleFile = { content, meta };
export default file;
