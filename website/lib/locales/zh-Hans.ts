import type { MarketingKey } from "@/lib/i18n";
import type { LocaleFile } from "@/lib/locale-types";

// Simplified Chinese (machine-first, every row needs_review in docs/l10n/website-zh-Hans.md;
// `npm run check:locales` keeps the sheet and the checks in step). Terms follow
// docs/l10n/GLOSSARY.md and the app's own zh-Hans strings (Localizable.xcstrings): 磁贴, 程序坞,
// 弹出面板, 访达, App切换器, 你; full-width punctuation, no space between Chinese and Latin
// words (the app's style); "Dock Tile" is never translated. The macOS floor is checked by hand
// here (MacOSFloorGuardTests reads only English).
const marketingZh = {
  heroHeadlineA: "将App分组。",
  heroHeadlineB: "让程序坞井井有条。",
  heroSub: "将一组App放进一个程序坞图标。点一下，它们就会弹出来，就像iPhone上的文件夹。",
  tryIt: "试试看——点一个磁贴",
  tilesTitleA: "挑选App，选个外观。",
  tilesTitleB: "完成。",
  tilesBody:
    "在磁贴从程序坞弹出的同一个面板里排列它的App。然后为它选择图标：它自己的App、一个符号或一个表情符号，配上彩色或纯色背景。",
  tilesAlt: "Dock Tile正在编辑一个磁贴：中间是它的弹出面板，右侧是“自定义磁贴”。",
  tilesSpotPopover: "此磁贴中的项目",
  tilesSpotPopoverBody: "拖动App调整顺序，或将指针悬停在App上将其移除。这就是你的磁贴打开的那个弹出面板。",
  tilesSpotStyle: "样式",
  tilesSpotStyleBody: "“App网格”显示磁贴自己的App。也可以选择一个符号或表情符号。",
  tilesSpotBackground: "背景",
  tilesSpotBackgroundBody: "“颜色”会填满整个磁贴。“单色”在浅色模式下为白色，在深色模式下为黑色。",
  tilesSpotTile: "你的磁贴",
  tilesSpotTileBody: "你做的每处更改都会立即显示在磁贴上。",
  tilesSpotPrevious: "上一个",
  tilesSpotNext: "下一个",
  tilesSpotClose: "关闭",
  tilesSpotLabelEnd: "：",
  introTitleA: "图标更少。",
  introTitleB: "App一个不少。",
  introBefore: "之前",
  introAfter: "使用Dock Tile后",
  introPoints: [
    { lead: "不是访达文件夹", body: "程序坞中的文件夹显示的是文件。磁贴本身就是一个App：它和你的App放在一起，并在一个面板中打开它们。" },
    { lead: "就像原生的一样", body: "每个磁贴都是一个真正的Mac App，有自己的图标，所以它在程序坞中的样子和放大效果都与其他图标一致。" },
    { lead: "随时可以移除", body: "关闭“在程序坞中显示”，然后点按“移除”。磁贴会离开程序坞，并保留在Dock Tile中供以后使用。" },
  ],
  cardsTitleA: "为你设置好。",
  cardsTitleB: "绝不碍事。",
  smartAddTitle: "根据你的使用习惯推荐磁贴。",
  smartAddBody:
    "点按+，Dock Tile会把你最常用的App分组成现成的磁贴。选一个，它会打开供你调整；在你添加之前，任何东西都不会进入程序坞。",
  smartAddPrivacy: "在你的Mac上学习得出，数据绝不离开你的设备。",
  ghostTitle: "不出现在Command-Tab中。",
  ghostBody: "Ghost mode（幽灵模式）让磁贴不出现在App切换器（Command-Tab）中，因此那里只列出你真正在使用的App。",
  ghostTip: "想让某个磁贴出现在Command-Tab中？为该磁贴打开此选项即可。",
  dockLockTitleA: "程序坞",
  dockLockTitleB: "不再乱跑。",
  dockLockMockLeft: "把程序坞固定在左侧显示器上",
  dockLockMockRight: "把程序坞固定在右侧显示器上",
  dockLockMockHint: "点按一台显示器，把程序坞锁定在那里。",
  dockLockLead: "Dock Tile附带“程序坞锁定”。",
  dockLockBody: "为程序坞选一台显示器，无论你连接几台显示器，它都会留在那里。",
  menuBarTitle: "你的磁贴，就在菜单栏中。",
  menuBarLead: "首次启动即开启。",
  menuBarIntro: "Dock Tile附带菜单栏快捷方式。",
  menuBarBody: "程序坞中的磁贴及其App会列在菜单栏中，即使程序坞隐藏也能随时使用。你可以随时在“设置”中关闭它。",
  details: [
    { lead: "支持键盘操作", body: "用方向键在磁贴的App之间移动。按Return打开，按Esc关闭。" },
    { lead: "支持你的语言", body: "English、简体中文、日本語、Deutsch、Русский和Français。" },
  ],
  featureRequest: "建议新功能",
  featureRequestBody: "告诉我们Dock Tile接下来应该做什么。",
  bugReport: "报告错误",
  bugReportBody: "有东西不正常？告诉我们发生了什么，以及你使用的是哪个版本的macOS。",
  feedbackTitle: "帮助完善Dock Tile",
  feedbackNote: "两者都会在GitHub上新建一个议题（英文）。没有GitHub账户？请使用下方的“联系支持”。",
  ctaButton: "下载Dock Tile",
  ctaMetaOpenSource: "免费且开源",
  ctaMetaAppleSilicon: "Apple芯片",
  ctaMetaMacOS: "macOS 15+",
  proofVersion: "版本",
  proofUpdated: "更新于",
  proofNotarized: "已通过Apple公证",
  proofOpenSource: "免费且开源",
  copyLinkButton: "为你的Mac拷贝链接",
  copyLinkShort: "拷贝链接",
  copyLinkDone: "链接已拷贝",
  homeFaqTitleA: "常见问题，",
  homeFaqTitleB: "一一解答。",
  homeFaqMore: "查看所有问题",
  faqGroups: ["入门", "使用磁贴", "程序坞锁定与显示器", "你的Mac与移除"],
  privacyTitleA: "你的Mac，",
  privacyTitleB: "你的数据。",
  privacyPoints: [
    { lead: "从不问你是谁", body: "无需账户、无需注册、无需电子邮件地址。" },
    { lead: "留在你的Mac上", body: "你的磁贴，以及根据你常用的App生成的建议，都在你的Mac上完成，绝不会离开它。" },
    { lead: "可以关闭的匿名统计", body: "匿名使用统计和崩溃报告帮助我们修复错误。它们默认开启；你可以在“设置”→“通用”中关闭。" },
    { lead: "仅“程序坞锁定”需要无障碍访问权限", body: "只有在你打开“程序坞锁定”时，macOS才会请求无障碍访问权限，它需要该权限才能让程序坞停留在一个屏幕上。" },
  ],
  privacyPolicyLink: "阅读隐私政策",
  downloadTitleA: "今天就整理",
  downloadTitleB: "你的程序坞。",
  footerFeatures: "功能",
  footerWhatsNew: "更新内容",
  footerFaq: "常见问题",
  footerDownload: "下载",
  footerResources: "资源",
  footerGithub: "GitHub",
  footerContact: "联系我们",
  footerCompany: "公司",
  footerAbout: "关于",
  footerMadeWithA: "用",
  footerMadeWithB: "为macOS打造",
  footerLove: "爱",
  opensInNewTab: "（在新标签页中打开）",
  footerLanguage: "语言",
  faqCtaTitle: "还有问题？",
  faqCtaSubtitle: "给我们发封邮件，通常一天内就会收到回复。",
  contactSupport: "联系支持",
  downloading: "正在下载…",
  downloaded: "已下载",
  themeLight: "浅色",
  themeSystem: "跟随系统",
  themeDark: "深色",
  mockOpenDockTile: "打开Dock Tile…",
  mockQuitDockTile: "退出Dock Tile",
  mockConfigureTileItem: "配置磁贴…",
  mockConfigureTile: "配置磁贴",
  mockConfigure: "配置…",
  mockPopoverLabel: "{tile}中的App",
  mockClock: "周一 9:41",
  mockAddTile: "添加磁贴",
  mockBlankTitle: "创建空白磁贴",
  mockBlankBody: "自行命名、选择图标并添加App。",
  mockStartFrom: "或从你常用的App开始",
  mockMostUsed: "本周最常用",
  mockFiveApps: "5个App",
  mockThreeApps: "3个App",
  dockLockPageLink: "了解“程序坞锁定”如何工作",
  footerDockLock: "程序坞锁定",
  dockLockPageEyebrow: "程序坞锁定",
  dockLockPageTitle: "让程序坞固定在一台显示器上。",
  dockLockPageAnswer:
    "在连接了多台显示器的Mac上，你把指针推向哪个屏幕，程序坞就会跳到哪个屏幕。“程序坞锁定”会让它停留在你选择的显示器上。",
  dockLockPageMetaNoAccount: "无需账户",
  onThisPage: "本页内容",
  dockLockPageWhyTitle: "程序坞为什么会移动",
  dockLockPageWhyBody:
    "在“系统设置”→“桌面与程序坞”中打开“显示器具有单独空间”时，每台显示器都有自己的空间。你把指针推向哪台显示器的程序坞边缘（底部；程序坞在左侧或右侧时则是侧边），macOS就会把程序坞移到那台显示器上。此选项打开时，macOS没有可以选择由哪台显示器保留程序坞的设置。",
  dockLockPageStepsTitle: "用“程序坞锁定”解决",
  dockLockPageSteps: [
    "打开Dock Tile，前往“设置”→“程序坞锁定”，然后打开“将程序坞锁定到一台显示器”。",
    "允许无障碍访问。Dock Tile会先说明原因，然后macOS会请你在“系统设置”中打开Dock Tile。",
    "在“将程序坞固定在”中选择一台显示器。程序坞会移到那里并停留在那里。",
  ],
  dockLockPageStepsNote:
    "“程序坞锁定”会为每组已连接的显示器记住你的选择，因此家里和办公室会各自保留自己的设置。",
  dockLockPageWithoutTitle: "不用App的办法",
  dockLockPageWithoutBody:
    "在“系统设置”→“桌面与程序坞”中关闭“显示器具有单独空间”，然后退出登录并重新登录。之后macOS会将程序坞保留在主显示器上。代价是：各台显示器不再有单独的空间，而且程序坞只能停留在主显示器上。",
  dockLockPageCompare: {
    builtIn: "系统自带的办法",
    dockLock: "程序坞锁定",
    rows: [
      { label: "哪台显示器保留程序坞", builtIn: "只能是主显示器", dockLock: "你选择的任意一台" },
      { label: "每台显示器单独的空间", builtIn: "关闭", dockLock: "保留" },
      { label: "需要退出登录才生效", builtIn: "需要", dockLock: "不需要" },
      { label: "家里和办公室的桌子", builtIn: "跟随主显示器", dockLock: "为每组屏幕记住一台显示器" },
      {
        label: "代价",
        builtIn: "失去单独的空间，程序坞只能在主显示器上",
        dockLock: "需要无障碍访问权限，并在其他显示器的程序坞边缘保留几个像素",
      },
    ],
  },
  dockLockPane: {
    title: "程序坞锁定",
    toggle: "将程序坞锁定到一台显示器",
    anchor: "将程序坞固定在",
    display: "Studio Display",
    lockedTo: "程序坞已锁定到Studio Display",
    note: "每组已连接的显示器都会记住各自的选择。",
    primerTitle: "允许无障碍访问",
    notNow: "以后",
    continue: "继续",
  },
  dockLockPageFaqTitle: "关于“程序坞锁定”的问题",
  dockLockPageFaq: [
    {
      question: "不用App能让程序坞停留在一个屏幕上吗？",
      answer:
        "可以，但只能是主显示器。在“系统设置”→“桌面与程序坞”中关闭“显示器具有单独空间”，然后退出登录并重新登录，macOS就会把程序坞保留在主显示器上。之后各台显示器将不再有单独的空间。若想保留单独的空间，或让程序坞停留在其他显示器上，请使用“程序坞锁定”。",
    },
    {
      question: "为什么“程序坞锁定”需要无障碍访问权限？",
      answer:
        "“程序坞锁定”会留意指针在其他显示器程序坞边缘附近的移动，并在那里挡住指针，这样macOS就不会把程序坞移到那些显示器上。macOS只允许拥有无障碍访问权限的App这样做。“程序坞锁定”只读取指针移动，不读取按键，并且只在你打开它时才请求此权限。",
    },
    {
      question: "接上另一台显示器时会怎样？",
      answer:
        "显示器稳定下来后，“程序坞锁定”会把程序坞移到你为这组屏幕选择的显示器上。对于还没设置过的一组屏幕，它会让程序坞留在macOS放置的位置，直到你在“设置”→“程序坞锁定”中选择一台显示器。",
    },
    {
      question: "指针还能在显示器之间移动吗？",
      answer:
        "可以。“程序坞锁定”只会挡住其他显示器程序坞边缘几个像素宽的一条区域，指针仍能照常在屏幕之间移动。",
    },
    {
      question: "程序坞在左侧或右侧时也能用吗？",
      answer:
        "可以。无论程序坞位于屏幕底部、左侧还是右侧，“程序坞锁定”都能使用，并会让它停留在你选择的显示器上。",
    },
    {
      question: "关闭“显示器具有单独空间”时还能用吗？",
      answer:
        "只能用于主显示器。关闭此选项时，macOS会将程序坞保留在主显示器上，因此“程序坞锁定”无法把它移到其他显示器。若要让程序坞停留在非主显示器上，请在“系统设置”→“桌面与程序坞”中打开此选项，然后退出登录并重新登录。",
    },
    {
      question: "为什么它无法把程序坞移到我的某台显示器上？",
      answer:
        "如果另一台显示器贴住了那台显示器放置程序坞的整条边（例如两台尺寸相同的显示器上下叠放），macOS就不会把程序坞放到那里。请在“系统设置”→“显示器”中移动一台显示器，让这条边空出一部分，或选择其他显示器。",
    },
    {
      question: "必须使用磁贴吗？",
      answer:
        "不需要。“程序坞锁定”可以单独使用，无需任何磁贴。锁定在Dock Tile运行时有效，因此关闭Dock Tile的窗口后它会继续运行。只有一台显示器时，“程序坞锁定”不起作用：程序坞会停留在macOS放置的位置。",
    },
    {
      question: "如何关闭它？",
      answer:
        "在Dock Tile中前往“设置”→“程序坞锁定”，然后关闭“将程序坞锁定到一台显示器”。若只想对当前这组屏幕关闭，请在“将程序坞固定在”中选择“默认（跟随macOS）”。",
    },
    {
      question: "“程序坞锁定”免费吗？",
      answer:
        "是的。“程序坞锁定”随Dock Tile附带，而Dock Tile免费且开源，无需账户。在“设置”→“程序坞锁定”中打开它即可。",
    },
  ],
  dockLockPageClosingA: "今天就固定",
  dockLockPageClosingB: "你的程序坞。",
  dockLockPageClosingNote: "免费、开源，无需账户。随时可以关闭，关闭后程序坞会恢复macOS原本的行为。",
  appLanguageNote: "",
} as const satisfies Record<MarketingKey, unknown>;

// Names shown in the mocks, keyed by the English the data arrays use (comparisons stay English).
// Chinese takes the names a Chinese Mac shows for Apple's own apps (third-party brands unchanged) and
// translates the demo's tile names.
const namesZh: Readonly<Record<string, string>> = {
  "AI Apps": "AI助手",
  "Dev Apps": "开发工具",
  Comms: "沟通",
  Media: "影音",
  // Smart Add identities: the app's smartAdd.identity.* strings
  Chat: "聊天",
  Ship: "开发",
  Watch: "观看",
  Finder: "访达",
  "System Settings": "系统设置",
  Messages: "信息",
  Music: "音乐",
  Podcasts: "播客",
  Screenshot: "截屏",
  FaceTime: "FaceTime通话",
};

const content = {
    marketing: marketingZh,
    legal: {
      ctaTitle: "有问题？",
      ctaSubtitle: "给我们发一条消息，通常一天之内就会收到回复。",
      privacy: {
        eyebrow: "隐私",
        title: "隐私政策",
        subtitle: "简而言之：你的数据始终归你所有。",
        lastUpdated: "最后更新：2026年11月",
        notice: "本页为方便阅读而提供的译文。如与英文版有出入，以[英文版](en:/privacy)为准。",
        blocks: [
          { p: "{app}在设计时就考虑了你的隐私。本页涵盖这款Mac App和本网站。你需要了解的内容如下：" },
          { h: "保留在你Mac上的内容", id: "what-stays-on-your-mac" },
          { p: "你的磁贴、设置和App列表都保存在你的Mac上，位置如下：" },
          {
            ul: [
              "**配置文件**：`~/Library/Preferences/com.docktile.configs.json`——存储你的磁贴设置、App列表和自定义内容",
              "**智能添加历史记录**：`~/Library/Preferences/com.docktile.smartadd.json`——记录你打开过哪些App以及打开的时间（App标识符和时间，保留最近60天），以便+按钮根据你使用的App推荐磁贴。推荐还会读取聚焦已为你的App保存的使用次数。{app}运行期间会一直保留此历史记录，即使你在“设置”→“通用”中关闭了推荐。",
              "**磁贴App和诊断日志**：`~/Library/Application Support/DockTile/`——出现在你程序坞中的磁贴App，以及最近活动的日志（其中会出现你的磁贴及其App的名称；每次启动App时只保留最近一小时的内容），用于排查问题。",
            ],
          },
          { p: "以上内容都不会发送到任何地方。即使开启了下方的统计功能，智能添加历史记录也会留在你的Mac上。只有当你自己拷贝诊断日志（“文件”→“拷贝诊断信息”）并发送给我们时，它才会离开你的Mac。" },
          { h: "权限", id: "permissions" },
          { p: "{app}会使用以下系统权限：" },
          {
            ul: [
              "**程序坞偏好设置**——用于添加、移除磁贴和调整磁贴顺序。应用更改会重新启动程序坞；第一次时App会先询问你。",
              "**Application Support文件夹**——用于存放磁贴App。",
              "**登录项**——在你登录时启动你的磁贴，让它们能立即响应。默认开启；可在“设置”→“通用”中关闭。",
              "**无障碍（可选）**——只有在你打开“程序坞锁定”时才会请求。它让{app}能在你的其他显示器上让指针远离程序坞所在的边缘，这样程序坞就会停留在你选择的那一台上。不会记录指针的移动。",
            ],
          },
          { h: "统计与崩溃报告", id: "analytics-and-crash-reports" },
          { p: "{app}包含可选的匿名使用统计和崩溃报告。作为一家小型工作室，这能帮助我们改进软件：它让我们了解哪些功能重要，也让我们发现原本永远不会知道的崩溃。" },
          { p: "为了坦率起见，这意味着：" },
          {
            ul: [
              "使用统计会记录用到了哪些功能（例如添加了一个磁贴、它有多少个App，或它使用哪种布局），以及一个随机的安装标识符、你的Mac型号、macOS版本、App版本和大致所在地区。",
              "崩溃报告包含错误的技术细节。偶尔，错误中会带有你Mac上的文件路径，其中可能包含你的账户名称。",
              "它们绝不包含你的磁贴名称、你的App列表或你的文件内容。",
              "这些数据**绝不会与广告商或第三方共享，也绝不会出售给他们**，仅用于改进软件并保持其稳定。",
              "你可以随时通过“设置”→“通用”中的**“共享匿名使用数据”**开关将其关闭。",
            ],
          },
          { h: "更新", id: "updates" },
          { p: "{app}每天会检查一次本网站是否有新版本，并在后台自动安装。这项检查是一次标准的网络请求（你的IP地址和App的版本）；不会发送关于你Mac的其他任何信息。下载来自GitHub，它可能会按照[GitHub的隐私政策](https://docs.github.com/en/site-policy/privacy-policies)所述保留标准的服务器日志。" },
          { h: "本网站", id: "this-website" },
          { p: "本网站使用Google Analytics统计访问量和下载量：你浏览的页面、把你带到这里的网站、你的浏览器和设备类型，以及你的大致位置。为此它会设置统计用的Cookie。你可以通过浏览器设置或Google的[停用插件](https://tools.google.com/dlpage/gaoptout)阻止它们。本网站托管在Vercel上，它会保留标准的服务器日志。" },
          { h: "反馈与支持", id: "feedback-and-support" },
          { p: "如果你给我们发送电子邮件，我们只会用你的邮件内容和地址来回复你。在GitHub上提交的功能请求和错误报告是公开的，因此请把诊断信息通过电子邮件发给我们，而不要粘贴到议题（issue）中。" },
          { h: "第三方服务", id: "third-party-services" },
          {
            ul: [
              "**Google Firebase**（Analytics和Crashlytics）——App中可选的统计和崩溃报告。",
              "**Google Analytics**——本网站的访问量统计。",
              "**GitHub**——App下载、源代码和公开的议题。",
              "**Vercel**——托管本网站和更新检查。",
            ],
          },
          { p: "没有任何广告SDK，我们也绝不出售数据。" },
          { h: "联系我们", id: "contact" },
          { p: "如果你对本隐私政策有疑问，请[联系我们]({mail})。" },
        ],
      },
      terms: {
        eyebrow: "条款",
        title: "使用条款",
        subtitle: "",
        lastUpdated: "最后更新：2026年11月",
        notice: "本页为方便阅读而提供的译文。如与英文版有出入，以[英文版](en:/terms)为准。",
        blocks: [
          { p: "下载并使用{app}，即表示你同意以下条款：" },
          { h: "许可", id: "licence" },
          { p: "{app}是开源软件，采用[MIT许可证]({license})。你可以按照其条款使用、复制、修改和分发它，这些条款包括保留其版权和许可声明。" },
          { h: "免责声明", id: "disclaimer-of-warranties" },
          { p: "{app}按“现状”提供，不附带任何形式的明示或暗示的保证。{author}不保证软件没有错误或不会中断。" },
          { h: "责任限制", id: "limitation-of-liability" },
          { p: "对于因使用或无法使用{app}而产生的任何损害，包括但不限于直接、间接、附带或后果性损害，{author}在任何情况下均不承担责任。" },
          { h: "App在你Mac上做什么", id: "what-the-app-does-on-your-mac" },
          { p: "为了正常工作，{app}会为你的磁贴创建小型辅助App，更改你的程序坞并重新启动它以应用这些更改，在登录时启动你的磁贴（除非你将其关闭），并且只有在你打开“程序坞锁定”时才会使用无障碍访问权限。[隐私政策](/privacy)对每一项都有说明。使用本App，即表示你同意这些操作。" },
          { h: "更新", id: "updates" },
          { p: "{app}每天检查一次新版本，并在后台自动安装。" },
          { h: "变更", id: "changes" },
          { p: "这些条款可能会不时更新。在条款变更后继续使用{app}，即视为接受新的条款。" },
          { h: "联系我们", id: "contact" },
          { p: "如果你对这些条款有疑问，请[联系我们]({mail})。" },
        ],
      },
    },
    names: namesZh,
    downloadButton: "下载macOS版",

    faq: [
      {
        slug: "what-macos-version-do-i-need",
        question: "需要什么版本的macOS？",
        answer: "Dock Tile可在macOS 15（Sequoia）及更高版本上运行，适用于任何搭载Apple芯片（M1或更新）的Mac，不支持Intel芯片的Mac。在macOS 26（Tahoe）及更高版本上，磁贴图标会自动跟随你的“图标和小组件样式”（默认、深色、透明或着色）。",
      },
      {
        slug: "is-it-available-on-the-app-store",
        question: "可以在App Store下载吗？",
        answer:
          "不可以，它需要直接下载。Dock Tile会为每个磁贴构建一个小App并修改你的程序坞，而App Store中的App不允许这样做。",
      },
      {
        slug: "is-dock-tile-free",
        question: "Dock Tile免费吗？",
        answer:
          "是的。它免费且开源，采用MIT许可证，没有账户、广告或App内购买项目。",
      },
      {
        slug: "what-does-dock-tile-change-on-my-mac",
        question: "Dock Tile会对我的Mac做哪些更改？",
        answer:
          "它会为每个磁贴构建一个小App，修改你的程序坞并重新启动程序坞以应用更改（第一次会先询问你），还会在登录时启动你的磁贴，除非你关闭此功能。只有在你打开“程序坞锁定”时，它才会请求无障碍访问权限。隐私政策对每一项都有说明。",
      },
      {
        slug: "how-do-i-group-apps-into-folders-in-the-mac-dock",
        question: "如何在Mac的程序坞中将App分组放进文件夹？",
        answer:
          "macOS不能像iPhone那样把App放进程序坞中的文件夹。Dock Tile补上了这一点：点按+，选择一个推荐的磁贴或“新建磁贴”，添加属于同一组的App（以及文件夹），选择一个图标，然后点按“添加”。磁贴会像任何App一样待在程序坞中，点按它，它的App就会以网格或列表的形式弹出。需要多少磁贴就创建多少。",
      },
      {
        slug: "how-is-a-tile-different-from-a-folder-in-the-dock",
        question: "磁贴和程序坞中的文件夹有什么不同？",
        answer:
          "程序坞中的文件夹（叠放）位于分隔线之后，显示访达文件夹中的文件；要用它放App，你得在那个文件夹里放满替身。磁贴则和你的App放在一起，本身就是一个小App，有自己的图标：由它的App组成的网格、一个符号或一个表情符号。它会在锚定于自身的面板中打开它的App。在macOS 26及更高版本上，磁贴还会跟随浅色、深色、透明和着色图标样式。",
      },
      {
        slug: "how-do-i-stop-the-dock-moving-to-my-other-display",
        question: "如何阻止程序坞跑到另一台显示器上？",
        answer:
          "连接多台显示器时，你在哪块屏幕上把指针推向程序坞所在的边缘，macOS就会把程序坞移到那块屏幕上。Dock Tile附带的“程序坞锁定”可以让它停留在你选择的显示器上：打开“设置”→“程序坞锁定”，打开“将程序坞锁定到一台显示器”，在macOS询问时允许无障碍访问，然后在“将程序坞固定在”下选择一台显示器。它会为你使用的每组屏幕记住一台显示器。",
      },
      {
        slug: "what-is-a-dock-tile-extension",
        question: "什么是“Dock tile”扩展？",
        answer:
          "这是macOS的一项功能，而不是本App。有些App带有Dock tile插件，用来让它们的程序坞图标保持最新，添加插件时macOS可能会通知你。你可以在“系统设置”→“通用”→“登录项与扩展”中查看并关闭它们。本网站介绍的Dock Tile不会安装这种插件：它的每个磁贴都是一个独立的小App。",
      },
      {
        slug: "how-do-i-create-a-new-tile",
        question: "如何创建新磁贴？",
        answer:
          "打开Dock Tile，点按边栏中的+，然后选择一个推荐的磁贴或“新建磁贴”。为它命名、添加App、选择图标，然后点按“添加”将它放进程序坞。",
      },
      {
        slug: "can-i-change-a-tiles-icon-after-creating-it",
        question: "创建磁贴后还能更改它的图标吗？",
        answer:
          "可以。选择该磁贴，然后点按它的图标打开“自定义磁贴”。可以将磁贴自己的App显示为网格，也可以选择一个符号或表情符号及其背景。如果磁贴已经在程序坞中，点按“更新”以应用新外观。",
      },
      {
        slug: "why-doesnt-right-click-show-a-context-menu",
        question: "为什么右键点按磁贴不显示菜单？",
        answer:
          "默认情况下，磁贴以Ghost mode（幽灵模式，不出现在Command-Tab中）运行，这种模式不支持快捷菜单。为该磁贴打开“在App切换器中显示”即可使用快捷菜单。",
      },
      {
        slug: "why-does-an-app-i-open-from-a-tile-also-show-in-the-dock",
        question: "为什么从磁贴打开的App也会出现在程序坞中？",
        answer:
          "macOS会为每个正在运行的App显示自己的程序坞图标，而且只有App自身才能关闭它，所以Dock Tile无法将其隐藏。有些App在自己的设置中提供隐藏程序坞图标或仅显示在菜单栏的选项。要让图标在退出App后离开程序坞，请在“系统设置”→“桌面与程序坞”中关闭“在程序坞中显示建议App和最近使用的App”。免费的第三方工具GhostTile可以通过修改App来隐藏其程序坞图标。这会替换开发者的签名，因此App可能失去已存储的登录信息（钥匙串）和iCloud访问权限，macOS也可能再次请求其权限。App还会从Command-Tab中消失并失去菜单栏，而且再次打开正在运行的App时，图标可能会重新出现。",
      },
      {
        slug: "how-do-i-uninstall-a-tile",
        question: "如何卸载一个磁贴？",
        answer:
          "选择该磁贴，关闭“在程序坞中显示”，然后点按“移除”。磁贴仍会保留在Dock Tile中，供以后使用。要永久删除它，请点按废纸篓按钮。你也可以像拖移任何App一样，把磁贴拖出程序坞。",
      },
      {
        slug: "how-do-i-uninstall-dock-tile",
        question: "如何卸载Dock Tile？",
        answer:
          "打开Dock Tile，用废纸篓按钮删除每个磁贴，这也会把它从程序坞中移除。在“设置”→“通用”中关闭“登录时启动磁贴”，退出Dock Tile，然后将它移到废纸篓。若要彻底清除，还要删除~/Library/Application Support/DockTile/以及~/Library/Preferences/中以com.docktile开头的文件。如果你只把App移到废纸篓，程序坞中的磁贴仍可继续使用：把它们拖出程序坞，然后删除那个文件夹。",
      },
      {
        slug: "how-many-tiles-can-i-create",
        question: "可以创建多少个磁贴？",
        answer:
          "没有硬性限制。你可以根据整理App和工作流程的需要，创建任意数量的磁贴。",
      },
      {
        slug: "can-i-add-folders-to-a-tile",
        question: "可以在磁贴中添加文件夹吗？",
        answer:
          "可以。向磁贴添加项目时，除了App，你还可以选择文件夹。点按文件夹，它就会在访达中打开。",
      },
      {
        slug: "do-tiles-sync-across-macs",
        question: "磁贴会在多台Mac之间同步吗？",
        answer:
          "目前不会。磁贴配置存储在每台Mac本地。我们可能会在将来的更新中加入iCloud同步。",
      },
      {
        slug: "can-i-reorder-apps-within-a-tile",
        question: "可以调整磁贴中App的顺序吗？",
        answer:
          "可以。在磁贴的“此磁贴中的项目”列表中，将App拖到新位置。这就是磁贴在程序坞中打开的那个面板，所以你看到的顺序就是最终的顺序。如果磁贴已经在程序坞中，点按“更新”以应用更改。",
      },
      {
        slug: "whats-the-difference-between-grid-and-list-layout",
        question: "“网格”和“列表”布局有什么区别？",
        answer:
          "网格布局以网格形式显示App图标（类似iOS文件夹）。列表布局以竖向菜单显示App及其名称，类似程序坞的文件夹视图。",
      },
      {
        slug: "how-do-i-back-up-my-tiles",
        question: "如何备份我的磁贴？",
        answer:
          "你的磁贴配置存储在~/Library/Preferences/com.docktile.configs.json中。备份此文件即可保留你的磁贴。",
      },
    ],

    // Footer
    privacy: "隐私",
    terms: "条款",
  } as const;

// The Chinese pages' <title>, meta description and JSON-LD description.
const meta = {
  homeTitle: "Dock Tile - 为Mac程序坞带来iOS风格的App文件夹",
  homeDescription:
    "将一组App放进一个程序坞图标。点一下，它们就会弹出来，就像iPhone上的文件夹。免费且开源，适用于macOS 15及更高版本，需搭载Apple芯片。",
  faqTitle: "常见问题 - Dock Tile",
  faqDescription:
    "Dock Tile常见问题解答：macOS版本要求、创建和自定义磁贴、Ghost mode、备份，以及网格与列表布局。",
  dockLockTitle: "让Mac程序坞不再跳到另一台显示器上",
  dockLockDescription:
    "在连接了多台显示器的Mac上，程序坞会跳到你用指针推向的那个屏幕。“程序坞锁定”随免费的Dock Tile附带，会让程序坞停留在你选择的显示器上。",
  privacyTitle: "隐私政策 - Dock Tile",
  privacyDescription:
    "Dock Tile如何处理你的数据：可选的匿名统计（可在App内关闭）、在本机上运行的“智能添加”建议，以及存储在你的Mac上的内容。",
  termsTitle: "使用条款 - Dock Tile",
  termsDescription: "Dock Tile macOS App的使用条款，涵盖许可、直接下载分发和自动更新。",
} as const;

const file: LocaleFile = { content, meta };
export default file;
