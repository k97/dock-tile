import type { MarketingKey } from "@/lib/i18n";
import type { LocaleFile } from "@/lib/locale-types";

// Japanese (machine-first, every row needs_review in docs/l10n/website-ja.md). Terms follow
// docs/l10n/GLOSSARY.md and the app's own ja strings (Localizable.xcstrings): タイル, Dock, アプリスイッチャー,
// Dockロック, スマート追加; です/ます, full-width punctuation, no space between Japanese and Latin words
// (the app's style); "Dock Tile" is never translated. Quoted UI labels are the app's own Japanese
// (「」), Apple's own system terms are Apple's (“ディスプレイごとに個別の操作スペース”, デスクトップとDock).
// The macOS floor is checked by hand here (MacOSFloorGuardTests reads only English).
const marketingJa = {
  heroHeadlineA: "アプリをまとめる。",
  heroHeadlineB: "Dockをすっきり。",
  heroSub: "複数のアプリを1つのDockアイコンにまとめます。クリックするとアプリがポップアップ表示され、iPhoneのフォルダのように使えます。",
  tryIt: "試してみましょう — タイルをクリック",
  tilesTitleA: "アプリを選んで、外観を選ぶ。",
  tilesTitleB: "完了。",
  tilesBody:
    "タイルのアプリを、Dockから開くのと同じパネルで並べます。続いて、タイルのアイコンを選びます。タイル自身のアプリ、シンボル、絵文字から選べ、背景はカラーか無地です。",
  tilesAlt: "Dock Tileでタイルを編集しているところ。中央にそのタイルのポップオーバー、右側に「タイルをカスタマイズ」が表示されています。",
  tilesSpotPopover: "このタイルの内容",
  tilesSpotPopoverBody: "アプリをドラッグして並べ替えたり、ポインタを重ねて取り除いたりできます。タイルを開いたときに表示されるのと同じポップオーバーです。",
  tilesSpotStyle: "スタイル",
  tilesSpotStyleBody: "「アプリグリッド」にはタイル自身のアプリが表示されます。シンボルや絵文字を選ぶこともできます。",
  tilesSpotBackground: "背景",
  tilesSpotBackgroundBody: "「カラー」はタイル全体を色で塗りつぶします。「モノクロ」は、ライトモードでは白、ダークモードでは黒のままです。",
  tilesSpotTile: "あなたのタイル",
  tilesSpotTileBody: "変更はすぐにタイルに反映されます。",
  tilesSpotPrevious: "前へ",
  tilesSpotNext: "次へ",
  tilesSpotClose: "閉じる",
  tilesSpotLabelEnd: "：",
  introTitleA: "アイコンは少なく。",
  introTitleB: "アプリはそのまま。",
  introBefore: "使う前",
  introAfter: "Dock Tileを使うと",
  introPoints: [
    { lead: "Finderのフォルダではありません", body: "Dockのフォルダにはファイルが表示されます。タイルはそれ自体がアプリです。ほかのアプリと並び、パネルでアプリを開きます。" },
    { lead: "自然になじみます", body: "各タイルは独自のアイコンを持つ本物のMacアプリなので、Dock内のほかのアイコンと同じように並び、拡大表示されます。" },
    { lead: "簡単に取り除けます", body: "「Dockに表示」をオフにして「取り除く」を押します。タイルはDockから消えますが、Dock Tileには残り、あとで使えます。" },
  ],
  cardsTitleA: "あなたに合わせて設定。",
  cardsTitleB: "邪魔はしません。",
  smartAddTitle: "使っているアプリからタイルを提案。",
  smartAddBody:
    "「+」をクリックすると、Dock Tileがよく使うアプリをまとめて、すぐ使えるタイルを作ります。1つ選ぶと調整できる状態で開き、追加するまでDockには何も入りません。",
  smartAddPrivacy: "このMac上で学習します。データがデバイスの外に出ることはありません。",
  ghostTitle: "Command+Tabには出ません。",
  ghostBody: "Ghost mode（ゴーストモード）では、タイルがアプリスイッチャー（Command+Tab）に表示されません。そのため、実際に使っているアプリだけが並びます。",
  ghostTip: "Command+Tabに表示したいタイルは、そのタイルでオンにします。",
  dockLockTitleA: "Dockは",
  dockLockTitleB: "定位置のまま。",
  dockLockMockLeft: "Dockを左のディスプレイに固定",
  dockLockMockRight: "Dockを右のディスプレイに固定",
  dockLockMockHint: "ディスプレイをクリックすると、そこにDockが固定されます。",
  dockLockLead: "DockロックはDock Tileに付属しています。",
  dockLockBody: "Dockを表示する画面を選べば、ディスプレイが何台あっても、Dockはそこに留まります。",
  menuBarTitle: "タイルを、メニューバーに。",
  menuBarLead: "初回起動からオンです。",
  menuBarIntro: "メニューバーのショートカットがDock Tileに付属しています。",
  menuBarBody: "Dockにあるタイルとそのアプリがメニューバーに一覧表示され、Dockを隠していてもすぐ使えます。「設定」からいつでもオフにできます。",
  details: [
    { lead: "キーボードに対応", body: "矢印キーでタイルのアプリ間を移動します。Returnで開き、Escで閉じます。" },
    { lead: "日本語に対応", body: "English、简体中文、日本語、Deutsch、Русский、Françaisで使えます。" },
  ],
  featureRequest: "機能をリクエスト",
  featureRequestBody: "Dock Tileに次に必要な機能をお知らせください。",
  bugReport: "不具合を報告",
  bugReportBody: "うまく動かない点はありますか？何が起きたか、お使いのmacOSとあわせてお知らせください。",
  feedbackTitle: "Dock Tileをいっしょに育てましょう",
  feedbackNote: "どちらもGitHubのissueが開きます。GitHubアカウントがない場合は、下の「サポートに連絡」をご利用ください。",
  ctaButton: "Dock Tileをダウンロード",
  ctaMetaOpenSource: "無料・オープンソース",
  ctaMetaAppleSilicon: "Appleシリコン",
  ctaMetaMacOS: "macOS 15以降",
  proofVersion: "バージョン",
  proofUpdated: "更新日",
  proofNotarized: "Appleによる公証済み",
  proofOpenSource: "無料・オープンソース",
  copyLinkButton: "Mac用のリンクをコピー",
  copyLinkShort: "リンクをコピー",
  copyLinkDone: "リンクをコピーしました",
  homeFaqTitleA: "よくある質問に、",
  homeFaqTitleB: "お答えします。",
  homeFaqMore: "すべての質問を見る",
  faqGroups: ["はじめに", "タイルの使い方", "Dockロックとディスプレイ", "お使いのMacと削除"],
  privacyTitleA: "あなたのMac。",
  privacyTitleB: "あなたのデータ。",
  privacyPoints: [
    { lead: "あなたが誰かは尋ねません", body: "アカウントも、登録も、メールアドレスも不要です。" },
    { lead: "Macの中にとどまります", body: "タイルとスマート追加の提案は、お使いのMac上で作られ、Macの外には出ません。" },
    { lead: "オフにできる匿名の統計", body: "匿名の使用状況の統計とクラッシュレポートは、不具合の修正に役立ちます。デフォルトではオンで、「設定」→「一般」でオフにできます。" },
    { lead: "アクセシビリティはDockロックのためだけ", body: "macOSがアクセシビリティを求めるのは、Dockロックをオンにしたときだけです。Dockを1つの画面に留めるために必要なためです。" },
  ],
  privacyPolicyLink: "プライバシーポリシーを読む",
  downloadTitleA: "今日、",
  downloadTitleB: "Dockを整えましょう。",
  footerFeatures: "機能",
  footerWhatsNew: "新機能",
  footerFaq: "よくある質問",
  footerDownload: "ダウンロード",
  footerResources: "リソース",
  footerGithub: "GitHub",
  footerContact: "お問い合わせ",
  footerCompany: "会社",
  footerAbout: "概要",
  footerMadeWithA: "macOSのために、",
  footerMadeWithB: "を込めて。",
  footerLove: "愛",
  opensInNewTab: "（新しいタブで開きます）",
  footerLanguage: "言語",
  faqCtaTitle: "解決しませんか？",
  faqCtaSubtitle: "メッセージをお送りください。通常は1日以内に返信します。",
  contactSupport: "サポートに連絡",
  downloading: "ダウンロード中…",
  downloaded: "ダウンロード済み",
  themeLight: "ライト",
  themeSystem: "システム",
  themeDark: "ダーク",
  mockOpenDockTile: "Dock Tileを開く…",
  mockQuitDockTile: "Dock Tileを終了",
  mockConfigureTileItem: "タイルを設定…",
  mockConfigureTile: "タイルを設定",
  mockConfigure: "タイルを設定…",
  mockPopoverLabel: "{tile}のアプリ",
  mockClock: "月 9:41",
  mockAddTile: "タイルを追加",
  mockBlankTitle: "空のタイルを作成",
  mockBlankBody: "名前を付け、アイコンを選び、アプリを自分で追加します。",
  mockStartFrom: "または、使っているアプリから始める",
  mockMostUsed: "今週よく使用",
  mockFiveApps: "5個のアプリ",
  mockThreeApps: "3個のアプリ",
  dockLockPageLink: "Dockロックのしくみ",
  footerDockLock: "Dockロック",
  dockLockPageEyebrow: "Dockロック",
  dockLockPageTitle: "Dockを1つのディスプレイに留める。",
  dockLockPageAnswer:
    "ディスプレイが複数あるMacでは、Dockはポインタを押し当てた画面へ移動します。Dockロックは、選んだディスプレイにDockを留めておきます。",
  dockLockPageMetaNoAccount: "アカウント不要",
  onThisPage: "このページの内容",
  dockLockPageWhyTitle: "Dockが移動する理由",
  dockLockPageWhyBody:
    "「システム設定」→「デスクトップとDock」で“ディスプレイごとに個別の操作スペース”がオンのとき、各ディスプレイが独自の操作スペースを持ち、macOSは、Dockの端（下、またはDockが左右にある場合は側面）でポインタを押し当てたディスプレイにDockを移動します。このオプションがオンのあいだ、macOSにはDockを表示するディスプレイを選ぶ設定がありません。",
  dockLockPageStepsTitle: "Dockロックで解決する",
  dockLockPageSteps: [
    "Dock Tileを開き、「設定」→「Dockロック」で「Dockを1つのディスプレイに固定」をオンにします。",
    "アクセシビリティへのアクセスを許可します。Dock Tileが先に理由を説明し、そのあとmacOSが、システム設定でDock Tileをオンにするよう求めます。",
    "「Dockを表示する画面」でディスプレイを選びます。Dockがそこに移動し、留まります。",
  ],
  dockLockPageStepsNote:
    "Dockロックは、接続しているディスプレイの組み合わせごとに選択を記憶するので、自宅のデスクと職場のデスクで、それぞれの設定が保たれます。",
  dockLockPageWithoutTitle: "アプリを使わない方法",
  dockLockPageWithoutBody:
    "「システム設定」→「デスクトップとDock」で“ディスプレイごとに個別の操作スペース”をオフにし、ログアウトしてからもう一度ログインします。するとmacOSは、Dockをメインディスプレイに留めます。代償として、ディスプレイごとの個別の操作スペースがなくなり、Dockはメインディスプレイにしか留められません。",
  dockLockPageCompare: {
    builtIn: "macOS標準の方法",
    dockLock: "Dockロック",
    rows: [
      { label: "Dockを表示するディスプレイ", builtIn: "メインディスプレイのみ", dockLock: "選んだ任意のディスプレイ" },
      { label: "各ディスプレイの個別の操作スペース", builtIn: "オフになる", dockLock: "そのまま" },
      { label: "反映にログアウトが必要", builtIn: "必要", dockLock: "不要" },
      { label: "自宅と職場のデスク", builtIn: "メインディスプレイに従う", dockLock: "画面の組み合わせごとにディスプレイを記憶" },
      {
        label: "代償",
        builtIn: "個別の操作スペースがなくなり、Dockはメインディスプレイのみ",
        dockLock: "アクセシビリティへのアクセスが必要で、ほかのディスプレイのDockの端で数ピクセルが確保される",
      },
    ],
  },
  dockLockPane: {
    title: "Dockロック",
    toggle: "Dockを1つのディスプレイに固定",
    anchor: "Dockを表示する画面",
    display: "Studio Display",
    lockedTo: "DockはStudio Displayに固定されています",
    note: "接続しているディスプレイの組み合わせごとに、選択が記憶されます。",
    primerTitle: "アクセシビリティへのアクセスを許可",
    notNow: "今はしない",
    continue: "続ける",
  },
  dockLockPageFaqTitle: "Dockロックについての質問",
  dockLockPageFaq: [
    {
      question: "アプリを使わずに、Dockを1つの画面に留められますか？",
      answer:
        "はい、ただしメインディスプレイだけです。「システム設定」→「デスクトップとDock」で“ディスプレイごとに個別の操作スペース”をオフにし、ログアウトしてからもう一度ログインすると、macOSはDockをメインディスプレイに留めます。その場合、ディスプレイごとの個別の操作スペースはなくなります。個別の操作スペースを保ったまま使いたい場合や、別のディスプレイにDockを留めたい場合は、Dockロックを使います。",
    },
    {
      question: "Dockロックにアクセシビリティへのアクセスが必要なのはなぜですか？",
      answer:
        "Dockロックは、ほかのディスプレイのDockの端付近でのポインタの動きを監視し、そこでポインタを押し戻して、macOSがDockをそれらのディスプレイに移動しないようにします。macOSでは、アクセシビリティへのアクセスがあるアプリだけがこれを行えます。Dockロックが読み取るのはポインタの動きだけでキー入力は読み取らず、アクセスを求めるのもオンにしたときだけです。",
    },
    {
      question: "別のディスプレイを接続するとどうなりますか？",
      answer:
        "ディスプレイが落ち着くと、Dockロックは、その画面の組み合わせに対して選んだディスプレイにDockを移動します。まだ設定していない組み合わせの場合は、「設定」→「Dockロック」でディスプレイを選ぶまで、DockはmacOSが配置した場所のままです。",
    },
    {
      question: "ポインタはディスプレイ間を移動できますか？",
      answer:
        "はい。Dockロックが押し戻すのは、ほかのディスプレイのDockの端にある、数ピクセルの幅の帯だけなので、ポインタはこれまでどおり画面間を行き来できます。",
    },
    {
      question: "Dockが左または右にある場合も使えますか？",
      answer:
        "はい。Dockが画面の下、左、右のどこにあっても、Dockロックは機能し、選んだディスプレイにDockを留めます。",
    },
    {
      question: "“ディスプレイごとに個別の操作スペース”がオフでも使えますか？",
      answer:
        "メインディスプレイに対してだけです。このオプションがオフのあいだ、macOSはDockをメインディスプレイに留めるため、Dockロックはほかのディスプレイに移動できません。メインではないディスプレイにDockを留めるには、「システム設定」→「デスクトップとDock」でこのオプションをオンにしてから、ログアウトしてもう一度ログインしてください。",
    },
    {
      question: "Dockをいずれかのディスプレイに移動できないのはなぜですか？",
      answer:
        "別のディスプレイが、そのディスプレイのDock側の辺全体に接している場合（同じ大きさの2台のディスプレイを上下に重ねたときなど）、macOSはそこにDockを置きません。「システム設定」→「ディスプレイ」でディスプレイを1台ずらして辺の一部を空けるか、別のディスプレイを選んでください。",
    },
    {
      question: "タイルを使う必要はありますか？",
      answer:
        "いいえ。Dockロックは、タイルがなくても単独で機能します。ロックはDock Tileが実行されているあいだ有効なので、ウインドウを閉じてもDock Tileは動作し続けます。ディスプレイが1台だけの場合、Dockロックは何もしません。DockはmacOSが配置した場所のままです。",
    },
    {
      question: "オフにするには？",
      answer:
        "Dock Tileで「設定」→「Dockロック」を開き、「Dockを1つのディスプレイに固定」をオフにします。現在の画面の組み合わせだけオフにするには、「Dockを表示する画面」で「デフォルト（macOSに従う）」を選びます。",
    },
    {
      question: "Dockロックは無料ですか？",
      answer:
        "はい。Dockロックは、無料のオープンソースで、アカウントも不要なDock Tileに付属しています。「設定」→「Dockロック」でオンにします。",
    },
  ],
  dockLockPageClosingA: "今日、",
  dockLockPageClosingB: "Dockを固定しましょう。",
  dockLockPageClosingNote: "無料、オープンソース、アカウント不要。いつでもオフにでき、DockはmacOS本来の動作に戻ります。",
  appLanguageNote: "",
} as const satisfies Record<MarketingKey, unknown>;

// Names shown in the mocks, keyed by the English the data arrays use (comparisons stay English).
// Japanese takes the names a Japanese Mac shows for Apple's own apps (third-party brands unchanged) and
// translates the demo's tile names (Chat, Ship and Watch are the app's smartAdd.identity.* strings).
const namesJa: Readonly<Record<string, string>> = {
  "AI Apps": "AIアプリ",
  "Dev Apps": "開発アプリ",
  Comms: "連絡",
  Media: "メディア",
  Chat: "チャット",
  Ship: "開発",
  Watch: "視聴",
  Finder: "Finder",
  "System Settings": "システム設定",
  Messages: "メッセージ",
  Music: "ミュージック",
  Podcasts: "Podcast",
  Screenshot: "スクリーンショット",
  FaceTime: "FaceTime",
};

// The Privacy and Terms pages: a translation for convenience; the English pages prevail. Every digit,
// code span, placeholder and link target matches the English (no "within a day" with a digit).
const legalJa = {
  ctaTitle: "ご質問はありますか？",
  ctaSubtitle: "メッセージをお送りください。通常は一日以内に返信します。",
  privacy: {
    eyebrow: "プライバシー",
    title: "プライバシーポリシー",
    subtitle: "要点：あなたのデータは、あなたのものです。",
    lastUpdated: "最終更新：2026年11月",
    notice: "これは便宜のための翻訳です。英語版と異なる場合は、[英語版](en:/privacy)が優先されます。",
    blocks: [
      { p: "{app}は、プライバシーに配慮して設計されています。このページでは、Macアプリとこのウェブサイトについて説明します。知っておいていただきたいことは、次のとおりです。" },
      { h: "Macの中にとどまるもの", id: "what-stays-on-your-mac" },
      { p: "タイル、設定、アプリのリストは、Mac上の次の場所に保存されます。" },
      {
        ul: [
          "**設定ファイル**：`~/Library/Preferences/com.docktile.configs.json` - タイルの設定、アプリのリスト、カスタマイズの内容を保存します",
          "**スマート追加の履歴**：`~/Library/Preferences/com.docktile.smartadd.json` - どのアプリをいつ開いたか（アプリの識別子と時刻、過去60日分）を記録し、+ボタンが、使っているアプリからタイルを提案できるようにします。提案には、Spotlightがすでに保持しているアプリの使用回数も使われます。この履歴は、「設定」→「一般」で提案をオフにしていても、{app}が動作しているあいだは保持されます。",
          "**タイルのアプリと診断ログ**：`~/Library/Application Support/DockTile/` - Dockに表示されるタイルのアプリと、最近のアクティビティのログ（タイルとそのアプリの名前が含まれ、アプリを起動するたびに直近の一時間分に整理されます）です。問題の解決に使われます。",
        ],
      },
      { p: "これらはどこにも送信されません。以下の分析がオンの場合でも、スマート追加の履歴はMacの中にとどまります。診断ログがMacの外に出るのは、ご自身でコピー（「ファイル」→「診断情報をコピー」）して私たちに送った場合だけです。" },
      { h: "権限", id: "permissions" },
      { p: "{app}は、次のシステムアクセスを使用します。" },
      {
        ul: [
          "**Dockの環境設定** - タイルの追加、取り除き、並べ替えのため。変更を適用するとDockが再起動します。初回は、アプリが確認します。",
          "**Application Supportフォルダ** - タイルのアプリを保存するため。",
          "**ログイン項目** - ログイン時にタイルを起動し、すぐに反応できるようにするため。デフォルトではオンです。「設定」→「一般」でオフにできます。",
          "**アクセシビリティ（任意）** - Dockロックをオンにしたときにだけ求められます。{app}が、ほかのディスプレイのDockの端からポインタを遠ざけることで、選んだディスプレイにDockが留まるようにします。ポインタの動きは記録されません。",
        ],
      },
      { h: "分析とクラッシュレポート", id: "analytics-and-crash-reports" },
      { p: "{app}には、任意で使える匿名の使用状況分析とクラッシュレポートの機能があります。小さなスタジオにとって、これはソフトウェアを改善するための手がかりです。どの機能が重要かがわかり、そうでなければ知ることのできないクラッシュを見つけられます。" },
      { p: "それが何を意味するのか、率直にお伝えします。" },
      {
        ul: [
          "使用状況分析には、どの機能が使われたか（たとえば、タイルが追加されたこと、そのアプリの数、使われているレイアウト）が、ランダムなインストール識別子、Macのモデル、macOSのバージョン、アプリのバージョン、おおよその地域とともに記録されます。",
          "クラッシュレポートには、エラーの技術的な詳細が含まれます。まれに、エラーにMac上のファイルパスが含まれることがあり、そこにアカウント名が含まれる場合があります。",
          "タイル名、アプリのリスト、ファイルの内容が含まれることは決してありません。",
          "このデータは、**広告主や第三者と共有されたり、販売されたりすることは決してなく**、ソフトウェアの改善と安定性の維持のためだけに使われます。",
          "「設定」→「一般」の**「匿名の使用状況データを共有」**スイッチで、いつでもオフにできます。",
        ],
      },
      { h: "アップデート", id: "updates" },
      { p: "{app}は一日に一度、このウェブサイトで新しいバージョンを確認し、バックグラウンドで自動的にインストールします。確認は標準的なウェブリクエスト（IPアドレスとアプリのバージョン）であり、Macに関するそれ以外の情報は送信されません。ダウンロードはGitHubから行われ、GitHubは、[GitHubのプライバシーに関する声明](https://docs.github.com/en/site-policy/privacy-policies)に記載されているとおり、標準的なサーバログを保持することがあります。" },
      { h: "このウェブサイト", id: "this-website" },
      { p: "このウェブサイトでは、訪問数とダウンロード数を数えるためにGoogle Analyticsを使用しています。対象は、閲覧したページ、遷移元のサイト、ブラウザとデバイスの種類、おおよその所在地です。そのために分析用のCookieを設定します。ブラウザの設定、またはGoogleの[オプトアウトアドオン](https://tools.google.com/dlpage/gaoptout)でブロックできます。サイトはVercelでホストされており、Vercelは標準的なサーバログを保持します。" },
      { h: "フィードバックとサポート", id: "feedback-and-support" },
      { p: "メールをお送りいただいた場合、そのメッセージとアドレスは、返信のためだけに使用します。GitHubで提出された機能リクエストと不具合報告は公開されるため、診断情報はissueに貼り付けず、メールでお送りください。" },
      { h: "第三者サービス", id: "third-party-services" },
      {
        ul: [
          "**Google Firebase**（AnalyticsとCrashlytics） - アプリの任意の分析とクラッシュレポート。",
          "**Google Analytics** - このウェブサイトの訪問数。",
          "**GitHub** - アプリのダウンロード、ソースコード、公開issue。",
          "**Vercel** - このウェブサイトとアップデートの確認をホストします。",
        ],
      },
      { p: "広告SDKは一切使用しておらず、データを販売することもありません。" },
      { h: "お問い合わせ", id: "contact" },
      { p: "このプライバシーポリシーについてご質問があれば、[お問い合わせください]({mail})。" },
    ],
  },
  terms: {
    eyebrow: "規約",
    title: "利用規約",
    subtitle: "",
    lastUpdated: "最終更新：2026年11月",
    notice: "これは便宜のための翻訳です。英語版と異なる場合は、[英語版](en:/terms)が優先されます。",
    blocks: [
      { p: "{app}をダウンロードして使用することで、次の条件に同意したものとみなされます。" },
      { h: "ライセンス", id: "licence" },
      { p: "{app}は、[MITライセンス]({license})に基づくオープンソースです。その条項に従って、使用、コピー、変更、配布ができます。条項には、著作権表示と許諾表示を保持することが含まれます。" },
      { h: "保証の免責", id: "disclaimer-of-warranties" },
      { p: "{app}は「現状のまま」提供され、明示か黙示かを問わず、いかなる種類の保証もありません。{author}は、本ソフトウェアにエラーがないこと、または中断なく動作することを保証しません。" },
      { h: "責任の制限", id: "limitation-of-liability" },
      { p: "{author}は、{app}の使用または使用不能から生じるいかなる損害（直接損害、間接損害、付随的損害、結果的損害を含みますが、これらに限りません）についても、一切責任を負いません。" },
      { h: "アプリがMac上で行うこと", id: "what-the-app-does-on-your-mac" },
      { p: "動作のために、{app}は、タイル用の小さなヘルパーアプリを作成し、Dockを変更して再起動することで変更を反映し、ログイン時にタイルを起動し（オフにした場合を除く）、Dockロックをオンにした場合にのみ、アクセシビリティへのアクセスを使用します。それぞれについては、[プライバシーポリシー](/privacy)で説明しています。アプリを使用することで、これらに同意したものとみなされます。" },
      { h: "アップデート", id: "updates" },
      { p: "{app}は、一日に一度、新しいバージョンを確認し、バックグラウンドで自動的にインストールします。" },
      { h: "変更", id: "changes" },
      { p: "これらの条件は、随時更新されることがあります。変更後も{app}を使い続けた場合、新しい条件に同意したものとみなされます。" },
      { h: "お問い合わせ", id: "contact" },
      { p: "これらの条件についてご質問があれば、[お問い合わせください]({mail})。" },
    ],
  },
} as const;

const content = {
  marketing: marketingJa,
  legal: legalJa,
  names: namesJa,
  downloadButton: "macOS版をダウンロード",

  faq: [
    {
      slug: "what-macos-version-do-i-need",
      question: "必要なmacOSのバージョンは？",
      answer: "Dock Tileは、macOS 15（Sequoia）以降で、Appleシリコン（M1以降）を搭載したすべてのMacで動作します。IntelベースのMacには対応していません。macOS 26（Tahoe）以降では、タイルのアイコンが「アイコンとウィジェットのスタイル」（デフォルト、ダーク、クリア、色合い調整）に自動的に従います。",
    },
    {
      slug: "is-it-available-on-the-app-store",
      question: "App Storeで入手できますか？",
      answer:
        "いいえ、直接ダウンロードして使います。Dock Tileはタイルごとに小さなアプリを作り、Dockを編集しますが、App Storeのアプリにはそれが許可されていません。",
    },
    {
      slug: "is-dock-tile-free",
      question: "Dock Tileは無料ですか？",
      answer:
        "はい。MITライセンスの無料のオープンソースで、アカウント、広告、アプリ内課金はありません。",
    },
    {
      slug: "what-does-dock-tile-change-on-my-mac",
      question: "Dock TileはMacの何を変更しますか？",
      answer:
        "タイルごとに小さなアプリを作り、Dockを編集して、変更を反映するためにDockを再起動し（初回は確認します）、オフにしない限り、ログイン時にタイルを起動します。Dockロックは、オンにした場合にのみ、アクセシビリティへのアクセスを求めます。プライバシーポリシーで、それぞれについて説明しています。",
    },
    {
      slug: "how-do-i-group-apps-into-folders-in-the-mac-dock",
      question: "MacのDockでアプリをフォルダにまとめるには？",
      answer:
        "macOSでは、iPhoneのようにDock内でアプリをフォルダにまとめることはできません。Dock Tileがそれを実現します。「+」をクリックして、提案されたタイルか「新規タイルを作成」を選び、まとめたいアプリ（とフォルダ）を追加し、アイコンを選んで「追加」をクリックします。タイルはほかのアプリと同じようにDockに並び、クリックするとアプリがグリッドまたはリストでポップアップ表示されます。必要な数だけタイルを作れます。",
    },
    {
      slug: "how-is-a-tile-different-from-a-folder-in-the-dock",
      question: "タイルとDockのフォルダはどう違いますか？",
      answer:
        "Dockのフォルダ（スタック）は仕切り線の先にあり、Finderのフォルダ内のファイルを表示します。アプリを入れるには、そのフォルダにエイリアスを入れておく必要があります。タイルはほかのアプリと並び、それ自体が独自のアイコンを持つ小さなアプリです。アイコンは、そのタイルのアプリのグリッド、シンボル、絵文字のいずれかです。タイルに固定されたパネルでアプリを開きます。macOS 26以降では、タイルはライト、ダーク、クリア、色合い調整のアイコンスタイルにも従います。",
    },
    {
      slug: "how-do-i-stop-the-dock-moving-to-my-other-display",
      question: "Dockが別のディスプレイに移動しないようにするには？",
      answer:
        "ディスプレイが複数あると、macOSは、Dockの端でポインタを押し当てた画面にDockを移動します。Dock Tileに付属するDockロックを使うと、選んだディスプレイにDockを留められます。「設定」→「Dockロック」を開き、「Dockを1つのディスプレイに固定」をオンにして、macOSから求められたらアクセシビリティへのアクセスを許可し、「Dockを表示する画面」でディスプレイを選びます。使っている画面の組み合わせごとに、ディスプレイが記憶されます。",
    },
    {
      slug: "what-is-a-dock-tile-extension",
      question: "「Dock tile機能拡張」とは何ですか？",
      answer:
        "これはmacOSの機能で、このアプリのものではありません。一部のアプリには、Dockアイコンを最新の状態に保つDock tileプラグインが含まれていて、追加されるとmacOSが通知することがあります。「システム設定」→「一般」→「ログイン項目と機能拡張」で確認したり、オフにしたりできます。このサイトのアプリであるDock Tileは、そのようなものをインストールしません。各タイルは、それ自体が小さなアプリです。",
    },
    {
      slug: "how-do-i-create-a-new-tile",
      question: "新しいタイルを作るには？",
      answer:
        "Dock Tileを開き、サイドバーの「+」をクリックして、提案されたタイルか「新規タイルを作成」を選びます。名前を付け、アプリを追加し、アイコンを選んでから、「追加」をクリックしてDockに入れます。",
    },
    {
      slug: "can-i-change-a-tiles-icon-after-creating-it",
      question: "作成したあとでタイルのアイコンを変更できますか？",
      answer:
        "はい。タイルを選んでそのアイコンをクリックすると、「タイルをカスタマイズ」が開きます。タイル自身のアプリをグリッドで表示するか、シンボルや絵文字とその背景を選べます。タイルがすでにDockにある場合は、「更新」をクリックして新しい外観を適用します。",
    },
    {
      slug: "why-doesnt-right-click-show-a-context-menu",
      question: "タイルを右クリックしてもメニューが表示されないのはなぜですか？",
      answer:
        "デフォルトでは、タイルはGhost mode（ゴーストモード、Command+Tabに表示されないモード）で動作し、このモードはコンテキストメニューに対応していません。メニューを使うには、そのタイルで「アプリスイッチャーに表示」をオンにします。",
    },
    {
      slug: "why-does-an-app-i-open-from-a-tile-also-show-in-the-dock",
      question: "タイルから開いたアプリがDockにも表示されるのはなぜですか？",
      answer:
        "macOSは実行中のすべてのアプリにDockアイコンを表示し、それをオフにできるのはアプリ自身だけです。そのため、Dock Tileでは非表示にできません。アプリによっては、自身の設定に、Dockアイコンを隠す、またはメニューバーにのみ表示するオプションがあります。アプリを終了したときにアイコンがDockから消えるようにするには、「システム設定」→「デスクトップとDock」で「アプリの提案と最近使用したアプリをDockに表示」をオフにします。無料の他社製ツールGhostTileは、アプリに変更を加えることでDockアイコンを隠せます。この変更でデベロッパの署名が置き換わるため、アプリは保存済みのログイン情報（キーチェーン）やiCloudへのアクセスを失うことがあり、macOSがアクセス許可をもう一度求めることがあります。さらに、アプリはCommand+Tabにも表示されなくなり、メニューバーも失われます。また、実行中のアプリをもう一度開くと、アイコンが再び表示されることがあります。",
    },
    {
      slug: "how-do-i-uninstall-a-tile",
      question: "タイルをアンインストールするには？",
      answer:
        "タイルを選び、「Dockに表示」をオフにして、「Dockから取り除く」をクリックします。タイルはあとで使えるよう、Dock Tileに残ります。完全に削除するには、ゴミ箱ボタンをクリックします。ほかのアプリと同じように、タイルをDockからドラッグして出すこともできます。",
    },
    {
      slug: "how-do-i-uninstall-dock-tile",
      question: "Dock Tileをアンインストールするには？",
      answer:
        "Dock Tileを開き、ゴミ箱ボタンで各タイルを削除します。これでタイルはDockからも取り除かれます。「設定」→「一般」で「ログイン時にタイルを起動」をオフにし、Dock Tileを終了してから、ゴミ箱に移動します。完全にきれいにするには、~/Library/Application Support/DockTile/と、~/Library/Preferences/にあるcom.docktileで始まるファイルも削除します。アプリだけをゴミ箱に移動した場合でも、Dockのタイルはそのまま使えます。タイルをDockからドラッグして出してから、そのフォルダを削除してください。",
    },
    {
      slug: "how-many-tiles-can-i-create",
      question: "いくつのタイルを作れますか？",
      answer:
        "厳密な上限はありません。アプリやワークフローを整理するのに必要なだけ、タイルを作れます。",
    },
    {
      slug: "can-i-add-folders-to-a-tile",
      question: "タイルにフォルダを追加できますか？",
      answer:
        "はい。タイルに項目を追加するとき、アプリだけでなくフォルダも選べます。クリックすると、Finderで開きます。",
    },
    {
      slug: "do-tiles-sync-across-macs",
      question: "タイルはMac間で同期されますか？",
      answer:
        "現時点では同期されません。タイルの設定は、各Macにローカルに保存されます。将来のアップデートで、iCloud同期を追加するかもしれません。",
    },
    {
      slug: "can-i-reorder-apps-within-a-tile",
      question: "タイル内のアプリを並べ替えられますか？",
      answer:
        "はい。タイルの「このタイルの内容」リストで、アプリを新しい位置にドラッグします。Dockからタイルを開いたときに表示されるのと同じパネルなので、見えている順序がそのまま反映されます。タイルがすでにDockにある場合は、「更新」をクリックして適用します。",
    },
    {
      slug: "whats-the-difference-between-grid-and-list-layout",
      question: "グリッドレイアウトとリストレイアウトの違いは？",
      answer:
        "グリッドレイアウトでは、アプリがアイコンとしてグリッド状に表示されます（iOSのフォルダのように）。リストレイアウトでは、アプリが名前付きで縦のメニューに表示されます。Dockのフォルダ表示に似ています。",
    },
    {
      slug: "how-do-i-back-up-my-tiles",
      question: "タイルをバックアップするには？",
      answer:
        "タイルの設定は、~/Library/Preferences/com.docktile.configs.jsonに保存されています。このファイルをバックアップすれば、タイルを保持できます。",
    },
  ],

  // Footer
  privacy: "プライバシー",
  terms: "規約",
} as const;

// The Japanese pages' <title>, meta description and JSON-LD description.
const meta = {
  homeTitle: "Dock Tile - MacのDockにiOS風のアプリフォルダを",
  homeDescription:
    "複数のアプリを1つのDockアイコンにまとめます。クリックするとポップアップ表示され、iPhoneのフォルダのように使えます。無料のオープンソースで、macOS 15以降、Appleシリコンに対応しています。",
  faqTitle: "よくある質問 - Dock Tile",
  faqDescription:
    "Dock Tileのよくある質問：必要なmacOSのバージョン、タイルの作成とカスタマイズ、Ghost mode、バックアップ、グリッドとリストのレイアウト。",
  dockLockTitle: "MacのDockが別のディスプレイに移動するのを止める",
  dockLockDescription:
    "ディスプレイが複数あると、MacのDockはポインタを押し当てた画面に移動します。Dock Tileに無料で付属するDockロックは、選んだディスプレイにDockを留めます。",
  privacyTitle: "プライバシーポリシー - Dock Tile",
  privacyDescription:
    "Dock Tileがデータをどう扱うか：アプリ内でオフにできる任意の匿名分析、Mac上で行われるスマート追加の提案、Macに保存される内容。",
  termsTitle: "利用規約 - Dock Tile",
  termsDescription: "Dock Tile macOSアプリの利用規約。ライセンス、直接ダウンロードでの配布、自動アップデートについて。",
} as const;

const file: LocaleFile = { content, meta };
export default file;
