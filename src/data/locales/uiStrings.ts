import { Language, NewsCategoryKey, SiteId } from '../../types/arg';

export const LANGUAGE_OPTIONS: { id: Language; label: string; nativeShort: string }[] = [
  { id: 'zh-Hant', label: '繁體中文', nativeShort: '繁中' },
  { id: 'zh-Hans', label: '简体中文', nativeShort: '简中' },
  { id: 'en', label: 'English', nativeShort: 'EN' },
];

export interface UiStrings {
  gameTitle: string;
  languageLabel: string;
  devicePrompt: {
    kicker: string;
    heading: string;
    subtext: string;
    recommendedBadge: string;
    mobileTitle: string;
    mobileDesc: string;
    mobileCtaNew: string;
    mobileCtaContinue: string;
    desktopTitle: string;
    desktopDesc: string;
    desktopCtaNew: string;
    desktopCtaContinue: string;
    footerTitle: string;
    footerHint: string;
  };
  titleBriefing: {
    imageAlt: string;
    imageFallback: string;
    metaShop: string;
    metaYears: string;
    metaDays: string;
    photoCaption: string;
    kickerLeft: string;
    kickerRight: string;
    intro: string;
    bullet1: string;
    bullet2: string;
    bullet3: string;
    continueBtn: (day: number, solved: number, total: number) => string;
    restartBtn: string;
    startBtn: string;
    switchToDesktop: string;
    switchToMobile: string;
    hashNote: string;
  };
  shell: {
    siteTabs: Record<SiteId, { label: string; shortLabel: string }>;
    navAria: string;
    mobileNavAria: string;
    goEnding: string;
    mobileAnswersBtn: (day: number) => string;
    desktopDrawerBtn: (day: number) => string;
    todayGoalLabel: string;
    enterDayAnswerBtn: (day: number) => string;
  };
  drawer: {
    dialogAria: string;
    subtitle: (solved: number, total: number) => string;
    title: string;
    switchToDesktop: string;
    switchToMobile: string;
    muteAria: string;
    unmuteAria: string;
    closeAria: string;
    selectDayLabel: string;
    daySolved: string;
    answerError: string;
    verifyBtn: string;
    nextDayBtn: (nextDay: number) => string;
    goEndingBtn: string;
    hintsTitle: (used: number) => string;
    viewHintBtn: (shown: number, total: number) => string;
    hintPrefix: (idx: number) => string;
    allSolvedBanner: string;
    cluesHeading: string;
    cluesEmpty: string;
    notesLabel: string;
    notesPlaceholder: string;
    resetBtn: string;
    resetConfirmPrompt: string;
    resetConfirmBtn: string;
    cancelBtn: string;
    autosaveNote: string;
  };
  ending: {
    imageAlt: string;
    kicker: string;
    title: string;
    paragraphs: string[];
    statSolved: string;
    statElapsed: string;
    statHints: string;
    statEndings: string;
    elapsedFmt: (min: number, sec: number) => string;
    hintsFmt: (n: number) => string;
    endingsFmt: (unlocked: number, total: number) => string;
    retryFinalNightBtn: string;
    archiveHeading: string;
    lockedSlotDesc: string;
    reviewBtn: string;
    restartBtn: string;
  };
  forum: {
    headerSubtitle: string;
    headerTitle: string;
    statusUnlocked: string;
    statusGuest: string;
    sidebarTitle: string;
    sections: {
      public_2026: { name: string; shortName: string; desc: string };
      club_2026: { name: string; shortName: string; desc: string };
      archive_search: { name: string; shortName: string; desc: string };
    };
    archiveHeading: string;
    archiveSubheading: string;
    quickOpenSecretBtn: string;
    quickSecretQuery: string;
    searchPlaceholder: string;
    yearSelectAria: string;
    yearOptions: {
      all: string;
      y2025: string;
      y2024: string;
      y2023: string;
      y2022: string;
      y2021: string;
      y2020: string;
      y2019: string;
      y2018: string;
    };
    searchBtn: string;
    errEmptySearch: string;
    errShortQuery: string;
    gateTitle: string;
    gateDesc: string;
    gatePlaceholder: string;
    gateBtn: string;
    gateError: string;
    emptyPrompt: string;
    noResults: (q: string) => string;
    listHeaderArchive: string;
    listHeaderBoard: string;
    threadCount: (n: number) => string;
    floorUnit: (n: number) => string;
    backToList: string;
    authorPrefix: string;
    collapsedNotice: string;
    revealCacheBtn: string;
    copiedToken: (t: string) => string;
    copyToken: (t: string) => string;
    navAria: string;
  };
  news: {
    mastheadSub: string;
    mastheadTitle: string;
    modeLive: string;
    modeArchive: string;
    categoryAria: string;
    categories: { key: 'all' | NewsCategoryKey; label: string }[];
    liveSearchPlaceholder: string;
    archiveSearchPlaceholder: string;
    archiveYearAria: string;
    yearOptions: {
      all: string;
      y2025: string;
      y2024: string;
      y2023: string;
      y2022: string;
      y2021: string;
      y2020: string;
      y2019: string;
      y2018: string;
    };
    archiveSearchBtn: string;
    errEmpty: string;
    errShort: string;
    archiveIntroTitle: string;
    archiveIntroDesc: string;
    archiveNoResults: (q: string) => string;
    listHeaderLive: string;
    listHeaderArchive: string;
    articleCount: (n: number) => string;
    liveEmpty: string;
    backToList: string;
    publishedPrefix: string;
    sourcePrefix: string;
    hideSourceBtn: string;
    viewSourceBtn: string;
    redactedBanner: string;
    copiedHexBtn: string;
    copyHexBtn: string;
    closeSourceAria: string;
  };
  email: {
    clientTitle: string;
    loginSubtitle: string;
    vaultUnlockedStatus: string;
    loggedInStatus: string;
    logoutSwitchBtn: string;
    backToStudioBtn: string;
    loginHeading: string;
    loginDesc: string;
    accountLabel: string;
    accountPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    loginSubmitBtn: string;
    loginError: string;
    savedSessionsLabel: string;
    studioSublabel: string;
    verifiedSessionSublabel: string;
    loginShortBtn: string;
    folders: {
      inbox: string;
      sent: string;
      drafts: string;
      spam: string;
      vault: string;
    };
    vaultTitle: string;
    vaultDesc: string;
    vaultPlaceholder: string;
    vaultError: string;
    vaultUnlockBtn: string;
    mailListHeading: string;
    backToList: string;
    hideHeadersBtn: string;
    showHeadersBtn: string;
    senderPrefix: string;
    recipientPrefix: string;
    timePrefix: string;
    timelineHeading: string;
    colCam: string;
    colHostTime: string;
    colLocation: string;
    colSummary: string;
  };
  mis: {
    portalSub: string;
    portalTitle: string;
    navAria: string;
    tabs: {
      student: { mobile: string; desktop: string };
      access_log: { mobile: string; desktop: string };
      audit: { mobile: string; desktop: string };
    };
    loginHeading: string;
    loginDesc: string;
    studentIdLabel: string;
    studentIdPlaceholder: string;
    pinLabel: string;
    pinPlaceholder: string;
    loginError: string;
    loginBtn: string;
    recordHeaderMeta: string;
    recordName: (newName: string, oldName: string) => string;
    recordStatus: string;
    nameChangeTitle: string;
    nameChangeBody: (oldName: string, newName: string) => string;
    teamInfoTitle: string;
    teamInfoBody: (newName: string, leadName: string) => string;
    oldEmailNoteTitle: string;
    oldEmailNoteBody: string;
    scoreSectionTitle: string;
    mobileStudentRowMeta: string;
    mobileScoreBadge: string;
    frozenNote: string;
    withdrawnNote: string;
    class203Label: string;
    colId: string;
    colName: string;
    colClass: string;
    colRawScore: string;
    colSystemNote: string;
    accessLogTitle: string;
    accessLogHint: string;
    colTime: string;
    colIp: string;
    colAccount: string;
    colAction: string;
    colStatus: string;
    logRows: {
      time: string;
      ip: string;
      account: string;
      action: string;
      status: string;
      highlight?: boolean;
      ok?: boolean;
    }[];
    auditLockedTitle: string;
    auditLockedDesc: string;
    auditPlaceholder: string;
    auditError: string;
    auditUnlockBtn: string;
    auditUnlockedTitle: string;
    auditVerifiedBadge: string;
    auditParagraphs: (lead: string, protag: string) => string[];
    emergencyLabel: string;
    copiedBtn: string;
    copyHexBtn: string;
  };
  dreamShell: {
    dreamTabLabel: (count: number) => string;
    terminalTabLabel: string;
    journalTitle: string;
    journalDesc: string;
    unlockedCount: (count: number) => string;
    nightBtn: (day: number) => string;
    terminalWelcome1: string;
    terminalWelcome2: string;
    quickPromptHint: string;
    cmdPlaceholder: string;
    runBtn: string;
    copiedResult: string;
    copyResultPrefix: (val: string) => string;
    resultPrefixes: {
      hex: string;
      b64: string;
      rev: string;
      caesar: (shift: number) => string;
    };
    cli: {
      helpLines: string[];
      lsText: string;
      cacheHtml: string[];
      repairLog: string;
      notesTxt: string;
      accountLockedErr: string;
      fileNotFound: (name: string) => string;
      hexUsage: string;
      hexInvalidErr: string;
      hexFailErr: string;
      b64Usage: string;
      b64InvalidErr: string;
      revUsage: string;
      caesarUsage: string;
      unlockUsage: string;
      unlockSuccess: (oldName: string, newName: string, misId: string, misPin: string) => string[];
      unlockErr: string;
      unknownCmd: (cmd: string) => string;
    };
  };
}

export const UI_STRINGS: Record<Language, UiStrings> = {
  'zh-Hant': {
    gameTitle: '真相',
    languageLabel: '語言',
    devicePrompt: {
      kicker: '真相 · 遊玩介面設定',
      heading: '你目前使用哪一種裝置遊玩？',
      subtext: '我們會依照你的裝置自動調整版面結構與操作手感；進入遊戲後仍可於案件面板或首頁隨時切換。',
      recommendedBadge: '目前螢幕推薦',
      mobileTitle: '手機版介面',
      mobileDesc:
        '專為單手觸控與小螢幕打造：底部固定分頁列、列表與內文分層切換、大觸控按鈕、表格改為卡片檢視，並提供終端機一鍵指令。',
      mobileCtaNew: '使用手機版進入',
      mobileCtaContinue: '以手機版繼續調查',
      desktopTitle: '電腦版介面',
      desktopDesc:
        '完整寬螢幕模擬瀏覽器視角：多欄並排對照、右側滑出案件筆記面板，以及完整桌面表格與終端機同屏檢視。',
      desktopCtaNew: '使用電腦版進入',
      desktopCtaContinue: '以電腦版繼續調查',
      footerTitle: '《真相》七天互動解謎遊戲',
      footerHint: '設定會保存於本機，隨時可於遊戲內切換',
    },
    titleBriefing: {
      imageAlt: '雨夜中的青嵐鎮與潮濕舊街景',
      imageFallback: '青嵐鎮 · 雨夜檔案紀錄',
      metaShop: '阿回電腦工作室',
      metaYears: '2023—2026',
      metaDays: '一共七天',
      photoCaption:
        '2023 年那晚你在路邊重傷失憶被陳伯救起，連自己原本的姓名與確切年齡都無從得知；學藝三年後你在 2026 年開了這間工作室。昨夜你修好客人送修的 2023 年舊筆電後，在還原出的殘留快取中看見「青嵐高中 203 班」與一段提及自己失憶當晚的備註，決定主動查出真相。',
      kickerLeft: '七日實境解謎檔案',
      kickerRight: '阿回的三年空白記憶',
      intro:
        '從終端機檢視送修筆電的殘留快取（laptop_cache.html）後，先潛入「青嵐高中校園論壇」歷史存檔查出 2023 年高二三班發生的事，再到「青嵐地方電子報」舊報資料庫與 QMail、校務系統交叉比對——隨著白天越挖越深，夜裡斷續浮現的夢境也跟著補齊遺失的拼圖。',
      bullet1: '先從學校 BBS 歷史存檔檢索與加密看板入手，再到地方電子報舊報庫交叉驗證。',
      bullet2: '結合 QMail 時區換算、校務系統矩陣鎖、資料救援終端與夢境手札。',
      bullet3: '七天章節循序解鎖，提供逐步提示、草稿筆記與本機自動存檔。',
      continueBtn: (day, solved, total) => `繼續調查（第 ${day} 天 · ${solved}/${total}）`,
      restartBtn: '重新開始',
      startBtn: '開始第一天',
      switchToDesktop: '目前：手機版 · 點此切換為電腦版',
      switchToMobile: '目前：電腦版 · 點此切換為手機版',
      hashNote: '所有密碼驗證採單向雜湊比對',
    },
    shell: {
      siteTabs: {
        forum: { label: '學校論壇', shortLabel: '論壇' },
        news: { label: '地方電子報', shortLabel: '新聞' },
        email: { label: '個人信箱', shortLabel: '信箱' },
        mis: { label: '校務系統', shortLabel: '校務' },
        dream_shell: { label: '夢境與終端', shortLabel: '終端' },
      },
      navAria: '調查網站分頁',
      mobileNavAria: '手機版調查網站切換列',
      goEnding: '前往最後一夜',
      mobileAnswersBtn: (day) => `答案與筆記 · 第 ${day} 天`,
      desktopDrawerBtn: (day) => `案件進度 · 第 ${day} 天`,
      todayGoalLabel: '本日目標：',
      enterDayAnswerBtn: (day) => `輸入第 ${day} 天答案`,
    },
    drawer: {
      dialogAria: '案件進度與答案驗證',
      subtitle: (solved, total) => `真相調查筆記 · ${solved} / ${total} 天`,
      title: '案件進度與線索驗證',
      switchToDesktop: '電腦版',
      switchToMobile: '手機版',
      muteAria: '靜音音效',
      unmuteAria: '開啟音效',
      closeAria: '關閉案件面板',
      selectDayLabel: '選擇調查天數',
      daySolved: '本日已解開',
      answerError: '答案尚未吻合，請再交叉比對網頁、論壇、個人信箱或夢境線索。',
      verifyBtn: '驗證本日答案',
      nextDayBtn: (nextDay) => `進入第 ${nextDay} 天並開啟新夢境`,
      goEndingBtn: '進入最後一夜抉擇',
      hintsTitle: (used) => `分階段線索提示（已使用 ${used} 次）`,
      viewHintBtn: (shown, total) => `查看提示（${shown}/${total}）`,
      hintPrefix: (idx) => `提示 ${idx}：`,
      allSolvedBanner: '七天全數完成 · 進入最後一夜',
      cluesHeading: '已收錄線索紀錄',
      cluesEmpty: '解開每天的謎題後，關鍵證據摘要會自動歸檔於此。',
      notesLabel: '個人調查草稿本（自動儲存）',
      notesPlaceholder: '可在這裡暫存十六進位字串、4×4 矩陣座標或推算的時間……',
      resetBtn: '重設全部進度',
      resetConfirmPrompt: '確定清除七日存檔？',
      resetConfirmBtn: '確認重設',
      cancelBtn: '取消',
      autosaveNote: '本機自動存檔',
    },
    ending: {
      imageAlt: '三年後重見光線的月台與舊日記憶',
      kicker: '第七天完成 · 全章節解鎖',
      title: '結局',
      paragraphs: [
        '螢幕跳出「身分確認：謝宇辰／林宇辰」與「宋小雨」雙人檔案解鎖的同時，電腦店門口的風鈴突然輕輕響了一聲。',
      ],
      statSolved: '已解開天數',
      statElapsed: '通關耗時',
      statHints: '使用提示',
      statEndings: '已收錄結局',
      elapsedFmt: (min, sec) => `${min}分 ${String(sec).padStart(2, '0')}秒`,
      hintsFmt: (n) => `${n} 次`,
      endingsFmt: (unlocked, total) => `${unlocked} / ${total}`,
      retryFinalNightBtn: '重返最後一夜抉擇',
      archiveHeading: '七重結局收錄圖鑑（5 壞結局 · 1 好結局 · 1 真結局）',
      lockedSlotDesc: '尚未解鎖',
      reviewBtn: '回顧七天檔案',
      restartBtn: '重新開始遊戲',
    },
    forum: {
      headerSubtitle: 'QLHS-BBS · 青嵐高中匿名論壇（115 學年度版）',
      headerTitle: '青嵐高中校園匿名論壇',
      statusUnlocked: '2026 現行 · 秘密存檔已解鎖',
      statusGuest: '2026 現行 · 訪客瀏覽模式',
      sidebarTitle: '看板與檢索',
      sections: {
        public_2026: { name: '校園討論版', shortName: '校園版', desc: '2026 學年度現行公告與匿名交流' },
        club_2026: { name: '社團交流版', shortName: '社團版', desc: '115 學年度社團動態與招生資訊' },
        archive_search: { name: '歷史存檔檢索', shortName: '歷史檢索', desc: '查詢 2025 年以前已下架看板與舊文' },
      },
      archiveHeading: '歷史看板與舊文資料庫檢索（2018–2025 封存）',
      archiveSubheading: '歷屆已封存之班級版與舊討論串已自首頁下架，可輸入關鍵字檢索或直接選擇特定年份瀏覽存檔。',
      quickOpenSecretBtn: '檢視已解鎖的 2023 資訊社秘密版',
      quickSecretQuery: '資訊社',
      searchPlaceholder: '輸入討論串標題、關鍵字、班級或作者…',
      yearSelectAria: '存檔年份',
      yearOptions: {
        all: '全部年份',
        y2025: '2025 年',
        y2024: '2024 年',
        y2023: '2023 年',
        y2022: '2022 年',
        y2021: '2021 年',
        y2020: '2020 年',
        y2019: '2019 年',
        y2018: '2018 年',
      },
      searchBtn: '查詢存檔',
      errEmptySearch: '請輸入欲查詢的關鍵字，或選擇特定年份瀏覽舊討論串。',
      errShortQuery: '英數字關鍵字請至少輸入 2 個字元。',
      gateTitle: '[加密封存看板] 資訊社 2023 秘密版（權限受限）',
      gateDesc:
        '系統偵測到符合條件的加密歷史看板。本看板保留當年社團幹部設下之四碼密碼鎖，通過驗證後方可調閱其中文章。',
      gatePlaceholder: '輸入四碼看板密碼',
      gateBtn: '驗證解鎖加密存檔',
      gateError: '看板密碼不正確，請再核對相關線索。',
      emptyPrompt: '請於上方輸入查詢關鍵字，或選擇特定年份（2018–2025）瀏覽歷史討論串。',
      noResults: (q) => `查無符合「${q}」的公開歷史存檔討論串，請更換其他關鍵字或年份條件再試。`,
      listHeaderArchive: '存檔檢索結果',
      listHeaderBoard: '文章列表',
      threadCount: (n) => `${n} 則討論串`,
      floorUnit: (n) => `${n} 樓`,
      backToList: '返回文章列表',
      authorPrefix: '發起人：',
      collapsedNotice: '[系統提示：本樓層於 2023/10/16 遭管理員折疊封存，僅保留論壇快取備份。]',
      revealCacheBtn: '調閱備份快取',
      copiedToken: (t) => `已複製：${t}`,
      copyToken: (t) => `複製字串：${t}`,
      navAria: '論壇看板選單',
    },
    news: {
      mastheadSub: 'QINGLAN MUNICIPAL DIGITAL PRESS · 2026 EDITION',
      mastheadTitle: '青嵐地方電子報',
      modeLive: '2026 現行新聞',
      modeArchive: '歷史舊報檢索',
      categoryAria: '新聞分類',
      categories: [
        { key: 'all', label: '全部' },
        { key: 'crime', label: '地方治安' },
        { key: 'education', label: '校園文教' },
        { key: 'civic', label: '鎮務公告' },
        { key: 'people', label: '地方人物' },
      ],
      liveSearchPlaceholder: '篩選 2026 年即時新聞…',
      archiveSearchPlaceholder: '輸入新聞標題、人名、機構或事件關鍵字…',
      archiveYearAria: '舊報出版年份',
      yearOptions: {
        all: '全部舊報年份',
        y2025: '2025 年',
        y2024: '2024 年',
        y2023: '2023 年',
        y2022: '2022 年',
        y2021: '2021 年',
        y2020: '2020 年',
        y2019: '2019 年',
        y2018: '2018 年',
      },
      archiveSearchBtn: '查詢舊報存檔',
      errEmpty: '請輸入欲查詢的新聞關鍵字，或選擇特定年份瀏覽舊報。',
      errShort: '英數字關鍵字請至少輸入 2 個字元。',
      archiveIntroTitle: '青嵐鎮數位報業資料庫（2018–2025 舊報封存）',
      archiveIntroDesc:
        '2025 年（含）以前之地方報導與鎮公所舊版公告均已封存於歷史資料庫，可於上方輸入新聞關鍵字或直接選擇特定年份進行瀏覽。',
      archiveNoResults: (q) => `查無符合「${q}」的歷史報導存檔，請嘗試改用人名、事件關鍵字或年份查詢。`,
      listHeaderLive: '2026 焦點報導目錄',
      listHeaderArchive: '歷史舊報檢索結果',
      articleCount: (n) => `${n} 篇`,
      liveEmpty: '找不到符合條件的 2026 年新聞，若要查詢過往舊聞請切換至「歷史舊報檢索」。',
      backToList: '返回報導列表',
      publishedPrefix: '發布：',
      sourcePrefix: '來源：',
      hideSourceBtn: '關閉網頁原始碼',
      viewSourceBtn: '檢視網頁原始碼',
      redactedBanner: '本頁含 2023 年公所個資去識別化遮蔽欄位；如需核對原始轉檔標記，可點擊「檢視網頁原始碼」。',
      copiedHexBtn: '已複製十六進位碼',
      copyHexBtn: '複製 student-ref-hex',
      closeSourceAria: '關閉原始碼',
    },
    email: {
      clientTitle: 'QMail 個人信箱',
      loginSubtitle: '帳號登入',
      vaultUnlockedStatus: '加密備份匣：已解鎖',
      loggedInStatus: '已登入',
      logoutSwitchBtn: '登出切換帳號',
      backToStudioBtn: '返回工作室信箱',
      loginHeading: '登入 QMail 帳號',
      loginDesc: '請輸入完整信箱帳號與密碼以存取郵件資料',
      accountLabel: '電子郵件帳號',
      accountPlaceholder: 'example@qmail.tw',
      passwordLabel: '密碼',
      passwordPlaceholder: '輸入帳號密碼',
      loginSubmitBtn: '登入',
      loginError: '帳號或密碼不正確，請確認信箱地址與登入密碼。',
      savedSessionsLabel: '本機已儲存的登入工作階段',
      studioSublabel: '阿回電腦工作室',
      verifiedSessionSublabel: '已驗證的工作階段',
      loginShortBtn: '登入',
      folders: {
        inbox: '收件匣',
        sent: '寄件備份',
        drafts: '草稿匣',
        spam: '垃圾郵件',
        vault: '加密備份匣',
      },
      vaultTitle: '陳伯代管加密備份匣',
      vaultDesc:
        '此信件夾由陳伯設下四位數密碼封存，需核對相關記憶與紀錄方能解鎖。',
      vaultPlaceholder: '輸入四位數密碼',
      vaultError: '四碼鎖密碼錯誤，請再核對相關數字線索。',
      vaultUnlockBtn: '解密備份匣',
      mailListHeading: '郵件列表',
      backToList: '返回郵件列表',
      hideHeadersBtn: '隱藏郵件原始檔',
      showHeadersBtn: '檢視郵件原始檔 (Show Original)',
      senderPrefix: '寄件者：',
      recipientPrefix: '收件者：',
      timePrefix: '時間：',
      timelineHeading: '附件表格：2023/10/14 路口監視原始時間戳記',
      colCam: '攝影機',
      colHostTime: '主機時間',
      colLocation: '地點',
      colSummary: '影像摘要',
    },
    mis: {
      portalSub: 'QINGLAN SENIOR HIGH SCHOOL · MIS PORTAL v3.4',
      portalTitle: '國立青嵐高級中學 · 校務行政資訊系統',
      navAria: '校務系統分頁',
      tabs: {
        student: { mobile: '學籍成績', desktop: '學籍與成績查詢' },
        access_log: { mobile: '機房日誌', desktop: '機房存取日誌' },
        audit: { mobile: '稽核報告', desktop: '機房稽核報告' },
      },
      loginHeading: '個人學籍資料登入',
      loginDesc: '請輸入 2023 學年度在校學號與 4 碼個人驗證碼。',
      studentIdLabel: '學號 (Student ID)',
      studentIdPlaceholder: '請輸入學號',
      pinLabel: '個人驗證碼 (PIN)',
      pinPlaceholder: '輸入四碼驗證碼',
      loginError: '學號或個人驗證碼不正確，請確認備份資料後再試。',
      loginBtn: '登入查詢學籍',
      recordHeaderMeta: '學號 105200 · 2023 學年度二年三班個人學籍檔',
      recordName: (newName, oldName) => `${newName}（原註冊姓名：${oldName}）`,
      recordStatus: '狀態：2023/10/14 失憶後長期休學未復學',
      nameChangeTitle: '姓名更正異動紀錄',
      nameChangeBody: (oldName, newName) =>
        `本生入學原登記姓氏為「謝」（原名：${oldName}），高二下學期因家庭監護權異動，經戶政核對後於系統申請改從母姓「林」，更名為 ${newName}。`,
      teamInfoTitle: '同班代表隊配對資料與導師評語',
      teamInfoBody: (newName, leadName) =>
        `2023 北區資訊能力競賽「隊伍編號 08」成員：${newName}（105200，第 5 排第 2 座位）與 ${leadName}（105204，第 5 排第 4 座位）。導師備註：${newName} 曾多次表明厭惡排名與競賽制度、上課常伏案睡覺，惟資質敏銳，偶爾認真應試仍大幅超前眾人，任課教師多譽為天才；成績優異之 ${leadName} 對此既忌妒又好勝，長期主動找其比拼分數，兩人亦敵亦友。`,
      oldEmailNoteTitle: '2023 在學期間個人 QMail 信箱登記備註',
      oldEmailNoteBody:
        '本生高二使用之個人 QMail 帳號格式為「原註冊姓氏與名字拼音全小寫（底線連接）＋ 學號末三碼 ＋ @qmail.tw」（例：105204 為 song_xiaoyu204@qmail.tw）；預設七碼密碼則依序為「高二班級三碼（203）＋ 203教室個人排數與座位數兩碼 ＋ 競賽隊伍編號兩碼」。',
      scoreSectionTitle: '2023 北區資訊能力競賽校內初審積分紀錄',
      mobileStudentRowMeta: '高二三班',
      mobileScoreBadge: '原始總分 100.0',
      frozenNote: '2023/10/14 遭管理帳號覆寫為「未達標準（凍結）」',
      withdrawnNote: '2023/10/14 遭管理帳號覆寫為「棄權」',
      class203Label: '高二三班',
      colId: '學號',
      colName: '姓名',
      colClass: '班級',
      colRawScore: '10/08 原始總分',
      colSystemNote: '保送系統鎖定註記',
      accessLogTitle: '資訊樓主機房系統存取日誌（2023/10/14 存檔節錄）',
      accessLogHint: '2023/10/14 網段異動稽核節錄',
      colTime: '時間',
      colIp: '來源 IP',
      colAccount: '帳號',
      colAction: '操作項目',
      colStatus: '稽核狀態',
      logRows: [
        {
          time: '2023/10/14 16:10',
          ip: '192.168.1.44',
          account: 'sys_backup',
          action: '排程備份成績資料庫',
          status: '正常',
          ok: true,
        },
        {
          time: '2023/10/14 17:45',
          ip: '192.168.3.1',
          account: 'director_adm',
          action: '手動覆寫全國賽保送積分表',
          status: '異常竄改警示',
          highlight: true,
        },
        {
          time: '2023/10/14 17:52',
          ip: '192.168.3.28',
          account: 'user_105204',
          action: '匯出機房稽核報告至外接隨身碟',
          status: '已封存備份',
        },
      ],
      auditLockedTitle: '2023 機房稽核密封報告',
      auditLockedDesc:
        '本機密報告由 203 教室雙人組於 2023/10/14 傍晚共同設鎖，僅限掌握雙方座位矩陣與機房驗證規則者解鎖。',
      auditPlaceholder: '輸入四位數稽核密碼',
      auditError: '稽核存取碼錯誤，請再核對座位矩陣與相關紀錄。',
      auditUnlockBtn: '解鎖機房稽核報告',
      auditUnlockedTitle: '2023/10/14 資訊樓機房異常稽核完整報告（已解密）',
      auditVerifiedBadge: '驗證碼 7649 通過',
      auditParagraphs: (lead, protag) => [
        `一、敵友交織的背景：${lead} 在校成績向來名列前茅，卻眼見同班的 ${protag}（原姓謝）明明厭惡一切分數競賽、平常上課總在睡覺，只要偶爾認真就能打敗眾人，且身邊師長也屢次誇他是天才，使她心生忌妒與好勝心，不斷在分數與程式排名上找他較勁。然而在嘴上嫌競賽無聊卻仍陪她並肩解題的日常裡，她逐漸意識到這個世界並不只有分數，彼此也悄悄成了最信任的朋友。`,
        `二、為好友追查黑箱而惹禍：${lead} 之所以執意追究分數與推薦制度，全因去年與她最要好的朋友明明憑實力取得資格，卻遭校方高層私下竄改積分、暗箱頂替保送名額，甚至反被誣陷成績造假而被迫退學離校。2023 年 10 月 8 日預賽雙雙滿分後，${lead} 便趁機暗中調閱校務資料庫，追查去年好友遭頂替名額與前幾屆違法竄改的原始紀錄，想替好友洗刷冤屈。正因為她查得太深，教務處管理帳號（IP: 192.168.3.1）遂於 10 月 14 日 17:45 緊急凍結兩人成績並封鎖存取權限，更讓她陷入遭到追堵與孤立的處境。`,
        `三、雨夜約定與落河真相（2023/10/14 事後現場勘查補充）：${lead} 把查到的稽核證據拷貝進白色隨身碟，發訊給 ${protag} 約在 18:30 於舊車站月台會合。然而她為了避開追查而改走五號橋旁濕滑河堤時，暴漲溪水掏空路基，${lead} 不慎失足掉進湍急的河裡。`,
        `四、拼死拖上岸與兩人失散原因：緊跟在後趕來的 ${protag} 儘管平時和她針鋒相對，當下卻毫不猶豫把單車和裝著筆電的書包往橋頭護欄旁一甩，隨即翻過護欄衝下河救人。他在冰冷濁流與強烈窒息感中死死抓住 ${lead}，拼盡全力把兩個人拖回安全處的河堤草坡；當時 ${lead} 仍因嗆水昏迷未醒，力竭的他為了求救而獨自掙扎著爬上防風林馬路，卻在路邊失足重摔撞傷頭部昏迷，被隨後經過的陳伯背走救治並因此失憶。等 ${lead} 在河岸獨自咳水醒來時，四下早已空無一人——她爬上五號橋只見他的單車與書包，遠處路口又有不明車輛逼近，擔心是追查黑箱的人找上門，只好倉促帶走書包裡的進水筆電連夜離鎮避風頭，直到三年後查明他在鎮上開了電腦工作室卻忘了自己，才把這台筆電送回去讓他親手查出真相。`,
      ],
      emergencyLabel: '備份檔案結尾緊急十六進位代號（請至終端機以 hex2ascii 還原）',
      copiedBtn: '已複製',
      copyHexBtn: '複製十六進位碼',
    },
    dreamShell: {
      dreamTabLabel: (count) => `夢境手札 (${count}/7)`,
      terminalTabLabel: '資料救援終端機',
      journalTitle: '阿回的睡眠與夢境手札',
      journalDesc: '隨著白天調查舊筆電與各站線索，夜裡被觸發的記憶夢境會逐夜記錄於此',
      unlockedCount: (count) => `已解鎖 ${count} / 7 夜`,
      nightBtn: (day) => `第 ${day} 夜`,
      terminalWelcome1: '阿回電腦工作室 · 資料救援終端機 [AhHui-PC v2.4]',
      terminalWelcome2:
        '輸入 help 查看可用指令（或輸入 ls 與 cat laptop_cache.html 檢視送修筆電還原出的 2023 殘留快取）。',
      quickPromptHint: '點擊帶入常用指令（免手打長字）：',
      cmdPlaceholder: '輸入指令（例如 hex2ascii ... / b64decode ... / reverse ...）',
      runBtn: '執行',
      copiedResult: '已複製結果',
      copyResultPrefix: (val) => `複製：${val}`,
      resultPrefixes: {
        hex: '轉換結果：',
        b64: '解碼結果：',
        rev: '反轉結果：',
        caesar: (shift) => `位移結果 (${shift})：`,
      },
      cli: {
        helpLines: [
          '可用指令列表：',
          '  ls                       列出工作室救援目錄檔案',
          '  cat <檔名>               檢視檔案內容（laptop_cache.html / repair.log / notes.txt）',
          '  hex2ascii <十六進位>     將 Hex 十六進位字串轉回文字',
          '  b64decode <Base64>       將 Base64 字串解碼為文字',
          '  reverse <字串>           將字串左右反轉',
          '  caesar <字串> <位移量>   凱撒密碼位移（如 caesar Abc -3）',
          '  unlock account.bak <金鑰> 解鎖校務系統帳號備份檔',
          '  clear                    清空終端畫面',
        ],
        lsText: 'laptop_cache.html    repair.log    notes.txt    account.bak (encrypted)',
        cacheHtml: [
          '<!doctype html>',
          '<!-- 送修 2023 年進水舊筆電 · 磁區還原離線快取殘檔 -->',
          '<meta name="archive-date" content="2023-10-14" />',
          '<meta name="class-board" content="青嵐高中 203 班" />',
          '<meta name="student-ref-hex" content="553239755a313959615746765758553d" />',
          '<!-- 殘留備註：2023/10/14 夜裡，陳伯在防風林路邊撿回重傷失憶的「阿回」。建議先至「學校論壇」查詢 2023 年 203 班存檔，再到「地方電子報」舊報資料庫追查當日新聞。 -->',
        ],
        repairLog:
          '[2023/10/14] 陳伯於防風林外拾獲重傷失憶少年（姓名與確切年齡不詳）。\n[2026/05/12] 阿回學藝滿 3 年後於鎮上獨立開設「阿回電腦工作室」。',
        notesTxt:
          '委託修復單備註：客人留下一台 2023 年淋雨進水損壞的舊筆電要求資料救援卻未留聯絡方式；修好開機後，在還原出的離線快取 laptop_cache.html 裡看見「青嵐高中 203 班」與寫著「阿回」的留言註記——決定先從學校論壇查起，再查當年新聞。',
        accountLockedErr: 'account.bak 已加密，請使用 unlock account.bak <金鑰> 解鎖。',
        fileNotFound: (name) => `找不到檔案：${name || '(未指定)'}`,
        hexUsage: '用法：hex2ascii <十六進位字串>',
        hexInvalidErr: '無效的十六進位字串（長度需為偶數且只含 0-9 / A-F）。',
        hexFailErr: 'Hex 解析失敗',
        b64Usage: '用法：b64decode <Base64字串>',
        b64InvalidErr: '無效的 Base64 格式，請檢查輸入字串。',
        revUsage: '用法：reverse <字串>',
        caesarUsage: '用法：caesar <字串> <整數位移，例如 -3>',
        unlockUsage: '用法：unlock account.bak <金鑰>',
        unlockSuccess: (oldName, newName, misId, misPin) => [
          'account.bak 解鎖成功！',
          `原始註冊姓名：${oldName}（高二下改姓登記為 ${newName}）`,
          `青嵐高中校務系統 (mis.qlhs.edu.tw) 登入憑證：`,
          `  學號 (Student ID)：${misId}`,
          `  個人驗證碼 (PIN)：${misPin}`,
          `2023 在學期間個人 QMail 帳號查詢規則：`,
          `  帳號：<改姓前拼音全小寫（底線連接）><學號末三碼>@qmail.tw`,
          `  密碼：<高二班級三碼><203教室座位排與座兩碼><競賽隊伍編號兩碼>（共七位數字）`,
        ],
        unlockErr: '金鑰錯誤，請依相反順序解密 qhkFxB_hlA（先 reverse 再 caesar -3）。',
        unknownCmd: (cmd) => `未知指令 '${cmd}'，請輸入 help 查看說明。`,
      },
    },
  },
  'zh-Hans': {
    gameTitle: '真相',
    languageLabel: '语言',
    devicePrompt: {
      kicker: '真相 · 游玩界面设置',
      heading: '你目前使用哪种设备游玩？',
      subtext: '我们会根据你的设备自动调整版面结构与操作手感；进入游戏后仍可在案件面板或首页随时切换。',
      recommendedBadge: '当前屏幕推荐',
      mobileTitle: '手机版界面',
      mobileDesc:
        '专为单手触控与小屏幕打造：底部固定标签栏、列表与正文分层切换、大触控按钮、表格改为卡片视图，并提供终端一键指令。',
      mobileCtaNew: '使用手机版进入',
      mobileCtaContinue: '以手机版继续调查',
      desktopTitle: '电脑版界面',
      desktopDesc:
        '完整宽屏模拟浏览器视角：多栏并排对照、右侧滑出案件笔记面板，以及完整桌面表格与终端同屏查看。',
      desktopCtaNew: '使用电脑版进入',
      desktopCtaContinue: '以电脑版继续调查',
      footerTitle: '《真相》七天互动解谜游戏',
      footerHint: '设置会保存于本地，随时可在游戏内切换',
    },
    titleBriefing: {
      imageAlt: '雨夜中的青岚镇与潮湿旧街景',
      imageFallback: '青岚镇 · 雨夜档案记录',
      metaShop: '阿回电脑工作室',
      metaYears: '2023—2026',
      metaDays: '一共七天',
      photoCaption:
        '2023 年那晚你在路边重伤失忆被陈伯救起，连自己原本的姓名与确切年龄都无从得知；学艺三年后你在 2026 年开了这间工作室。昨夜你修好客人送修的 2023 年旧笔记本电脑后，在还原出的残留缓存中看见「青岚高中 203 班」与一段提及自己失忆当晚的备注，决定主动查出真相。',
      kickerLeft: '七日实境解谜档案',
      kickerRight: '阿回的三年空白记忆',
      intro:
        '从终端查看送修笔记本的残留缓存（laptop_cache.html）后，先潜入「青岚高中校园论坛」历史存档查出 2023 年高二三班发生的事，再到「青岚地方电子报」旧报数据库与 QMail、校务系统交叉比对——随着白天越挖越深，夜里断续浮现的梦境也跟着补齐遗失的拼图。',
      bullet1: '先从学校 BBS 历史存档检索与加密板块入手，再到地方电子报旧报库交叉验证。',
      bullet2: '结合 QMail 时区换算、校务系统矩阵锁、数据救援终端与梦境手札。',
      bullet3: '七天章节循序解锁，提供分步提示、草稿笔记与本地自动存档。',
      continueBtn: (day, solved, total) => `继续调查（第 ${day} 天 · ${solved}/${total}）`,
      restartBtn: '重新开始',
      startBtn: '开始第一天',
      switchToDesktop: '当前：手机版 · 点此切换为电脑版',
      switchToMobile: '当前：电脑版 · 点此切换为手机版',
      hashNote: '所有密码验证采用单向哈希比对',
    },
    shell: {
      siteTabs: {
        forum: { label: '学校论坛', shortLabel: '论坛' },
        news: { label: '地方电子报', shortLabel: '新闻' },
        email: { label: '个人邮箱', shortLabel: '邮箱' },
        mis: { label: '校务系统', shortLabel: '校务' },
        dream_shell: { label: '梦境与终端', shortLabel: '终端' },
      },
      navAria: '调查网站分页',
      mobileNavAria: '手机版调查网站切换栏',
      goEnding: '前往最后一夜',
      mobileAnswersBtn: (day) => `答案与笔记 · 第 ${day} 天`,
      desktopDrawerBtn: (day) => `案件进度 · 第 ${day} 天`,
      todayGoalLabel: '今日目标：',
      enterDayAnswerBtn: (day) => `输入第 ${day} 天答案`,
    },
    drawer: {
      dialogAria: '案件进度与答案验证',
      subtitle: (solved, total) => `真相调查笔记 · ${solved} / ${total} 天`,
      title: '案件进度与线索验证',
      switchToDesktop: '电脑版',
      switchToMobile: '手机版',
      muteAria: '静音音效',
      unmuteAria: '开启音效',
      closeAria: '关闭案件面板',
      selectDayLabel: '选择调查天数',
      daySolved: '今日已解开',
      answerError: '答案尚未吻合，请再交叉比对网页、论坛、个人邮箱或梦境线索。',
      verifyBtn: '验证今日答案',
      nextDayBtn: (nextDay) => `进入第 ${nextDay} 天并开启新梦境`,
      goEndingBtn: '进入最后一夜抉择',
      hintsTitle: (used) => `分阶段线索提示（已使用 ${used} 次）`,
      viewHintBtn: (shown, total) => `查看提示（${shown}/${total}）`,
      hintPrefix: (idx) => `提示 ${idx}：`,
      allSolvedBanner: '七天全部完成 · 进入最后一夜',
      cluesHeading: '已收录线索记录',
      cluesEmpty: '解开每天的谜题后，关键证据摘要会自动归档于此。',
      notesLabel: '个人调查草稿本（自动保存）',
      notesPlaceholder: '可以在这里暂存十六进制字符串、4×4 矩阵坐标或推算的时间……',
      resetBtn: '重置全部进度',
      resetConfirmPrompt: '确定清除七日存档？',
      resetConfirmBtn: '确认重置',
      cancelBtn: '取消',
      autosaveNote: '本地自动存档',
    },
    ending: {
      imageAlt: '三年后重见光线的站台与旧日记忆',
      kicker: '第七天完成 · 全章节解锁',
      title: '结局',
      paragraphs: [
        '屏幕跳出「身份确认：谢宇辰／林宇辰」与「宋小雨」双人档案解锁的同时，电脑店门口的风铃突然轻轻响了一声。',
      ],
      statSolved: '已解开天数',
      statElapsed: '通关耗时',
      statHints: '使用提示',
      statEndings: '已收录结局',
      elapsedFmt: (min, sec) => `${min}分 ${String(sec).padStart(2, '0')}秒`,
      hintsFmt: (n) => `${n} 次`,
      endingsFmt: (unlocked, total) => `${unlocked} / ${total}`,
      retryFinalNightBtn: '重返最后一夜抉择',
      archiveHeading: '七重结局收录图鉴（5 坏结局 · 1 好结局 · 1 真结局）',
      lockedSlotDesc: '尚未解锁',
      reviewBtn: '回顾七天档案',
      restartBtn: '重新开始游戏',
    },
    forum: {
      headerSubtitle: 'QLHS-BBS · 青岚高中匿名论坛（115 学年度版）',
      headerTitle: '青岚高中校园匿名论坛',
      statusUnlocked: '2026 现行 · 秘密存档已解锁',
      statusGuest: '2026 现行 · 访客浏览模式',
      sidebarTitle: '板块与检索',
      sections: {
        public_2026: { name: '校园讨论版', shortName: '校园版', desc: '2026 学年度现行公告与匿名交流' },
        club_2026: { name: '社团交流版', shortName: '社团版', desc: '115 学年度社团动态与招新信息' },
        archive_search: { name: '历史存档检索', shortName: '历史检索', desc: '查询 2025 年以前已下架板块与旧帖' },
      },
      archiveHeading: '历史板块与旧帖数据库检索（2018–2025 封存）',
      archiveSubheading: '历届已封存之班级版与旧帖子已从首页下架，可输入关键词检索或直接选择特定年份浏览存档。',
      quickOpenSecretBtn: '查看已解锁的 2023 信息社秘密版',
      quickSecretQuery: '信息社',
      searchPlaceholder: '输入帖子标题、关键词、班级或作者…',
      yearSelectAria: '存档年份',
      yearOptions: {
        all: '全部年份',
        y2025: '2025 年',
        y2024: '2024 年',
        y2023: '2023 年',
        y2022: '2022 年',
        y2021: '2021 年',
        y2020: '2020 年',
        y2019: '2019 年',
        y2018: '2018 年',
      },
      searchBtn: '查询存档',
      errEmptySearch: '请输入欲查询的关键词，或选择特定年份浏览旧帖子。',
      errShortQuery: '英数字关键词请至少输入 2 个字符。',
      gateTitle: '[加密封存板块] 信息社 2023 秘密版（权限受限）',
      gateDesc:
        '系统检测到符合条件的加密历史板块。本板块保留当年社团干部设下的四位密码锁，通过验证后方可调阅其中文章。',
      gatePlaceholder: '输入四位板块密码',
      gateBtn: '验证解锁加密存档',
      gateError: '板块密码不正确，请再核对相关线索。',
      emptyPrompt: '请在上方输入查询关键词，或选择特定年份（2018–2025）浏览历史帖子。',
      noResults: (q) => `查无符合「${q}」的公开历史存档帖子，请更换其他关键词或年份条件再试。`,
      listHeaderArchive: '存档检索结果',
      listHeaderBoard: '帖子列表',
      threadCount: (n) => `${n} 条帖子`,
      floorUnit: (n) => `${n} 楼`,
      backToList: '返回帖子列表',
      authorPrefix: '发起人：',
      collapsedNotice: '[系统提示：本楼层于 2023/10/16 遭管理员折叠封存，仅保留论坛缓存备份。]',
      revealCacheBtn: '调阅备份缓存',
      copiedToken: (t) => `已复制：${t}`,
      copyToken: (t) => `复制字符串：${t}`,
      navAria: '论坛板块菜单',
    },
    news: {
      mastheadSub: 'QINGLAN MUNICIPAL DIGITAL PRESS · 2026 EDITION',
      mastheadTitle: '青岚地方电子报',
      modeLive: '2026 现行新闻',
      modeArchive: '历史旧报检索',
      categoryAria: '新闻分类',
      categories: [
        { key: 'all', label: '全部' },
        { key: 'crime', label: '地方治安' },
        { key: 'education', label: '校园文教' },
        { key: 'civic', label: '镇务公告' },
        { key: 'people', label: '地方人物' },
      ],
      liveSearchPlaceholder: '筛选 2026 年即时新闻…',
      archiveSearchPlaceholder: '输入新闻标题、人名、机构或事件关键词…',
      archiveYearAria: '旧报出版年份',
      yearOptions: {
        all: '全部旧报年份',
        y2025: '2025 年',
        y2024: '2024 年',
        y2023: '2023 年',
        y2022: '2022 年',
        y2021: '2021 年',
        y2020: '2020 年',
        y2019: '2019 年',
        y2018: '2018 年',
      },
      archiveSearchBtn: '查询旧报存档',
      errEmpty: '请输入欲查询的新闻关键词，或选择特定年份浏览旧报。',
      errShort: '英数字关键词请至少输入 2 个字符。',
      archiveIntroTitle: '青岚镇数字报业数据库（2018–2025 旧报封存）',
      archiveIntroDesc:
        '2025 年（含）以前的地方报道与镇公所旧版公告均已封存于历史数据库，可在上方输入新闻关键词或直接选择特定年份进行浏览。',
      archiveNoResults: (q) => `查无符合「${q}」的历史报道存档，请尝试改用人名、事件关键词或年份查询。`,
      listHeaderLive: '2026 焦点报道目录',
      listHeaderArchive: '历史旧报检索结果',
      articleCount: (n) => `${n} 篇`,
      liveEmpty: '找不到符合条件的 2026 年新闻，若要查询过往旧闻请切换至「历史旧报检索」。',
      backToList: '返回报道列表',
      publishedPrefix: '发布：',
      sourcePrefix: '来源：',
      hideSourceBtn: '关闭网页源码',
      viewSourceBtn: '查看网页源码',
      redactedBanner: '本页含 2023 年公所个人信息脱敏遮蔽字段；如需核对原始转档标记，可点击「查看网页源码」。',
      copiedHexBtn: '已复制十六进制码',
      copyHexBtn: '复制 student-ref-hex',
      closeSourceAria: '关闭源码',
    },
    email: {
      clientTitle: 'QMail 个人邮箱',
      loginSubtitle: '账号登录',
      vaultUnlockedStatus: '加密备份箱：已解锁',
      loggedInStatus: '已登录',
      logoutSwitchBtn: '登出切换账号',
      backToStudioBtn: '返回工作室邮箱',
      loginHeading: '登录 QMail 账号',
      loginDesc: '请输入完整邮箱账号与密码以访问邮件数据',
      accountLabel: '电子邮件账号',
      accountPlaceholder: 'example@qmail.tw',
      passwordLabel: '密码',
      passwordPlaceholder: '输入账号密码',
      loginSubmitBtn: '登录',
      loginError: '账号或密码不正确，请确认邮箱地址与登录密码。',
      savedSessionsLabel: '本地已保存的登录会话',
      studioSublabel: '阿回电脑工作室',
      verifiedSessionSublabel: '已验证的会话',
      loginShortBtn: '登录',
      folders: {
        inbox: '收件箱',
        sent: '已发送',
        drafts: '草稿箱',
        spam: '垃圾邮件',
        vault: '加密备份箱',
      },
      vaultTitle: '陈伯代管加密备份箱',
      vaultDesc:
        '此邮件夹由陈伯设下四位数密码封存，需核对相关记忆与记录方能解锁。',
      vaultPlaceholder: '输入四位数密码',
      vaultError: '四位锁密码错误，请再核对相关数字线索。',
      vaultUnlockBtn: '解密备份箱',
      mailListHeading: '邮件列表',
      backToList: '返回邮件列表',
      hideHeadersBtn: '隐藏邮件源码',
      showHeadersBtn: '查看邮件源码 (Show Original)',
      senderPrefix: '发件人：',
      recipientPrefix: '收件人：',
      timePrefix: '时间：',
      timelineHeading: '附件表格：2023/10/14 路口监控原始时间戳',
      colCam: '摄像头',
      colHostTime: '主机时间',
      colLocation: '地点',
      colSummary: '影像摘要',
    },
    mis: {
      portalSub: 'QINGLAN SENIOR HIGH SCHOOL · MIS PORTAL v3.4',
      portalTitle: '国立青岚高级中学 · 校务行政信息系统',
      navAria: '校务系统分页',
      tabs: {
        student: { mobile: '学籍成绩', desktop: '学籍与成绩查询' },
        access_log: { mobile: '机房日志', desktop: '机房访问日志' },
        audit: { mobile: '审计报告', desktop: '机房审计报告' },
      },
      loginHeading: '个人学籍资料登录',
      loginDesc: '请输入 2023 学年度在校学号与 4 位个人验证码。',
      studentIdLabel: '学号 (Student ID)',
      studentIdPlaceholder: '请输入学号',
      pinLabel: '个人验证码 (PIN)',
      pinPlaceholder: '输入四位验证码',
      loginError: '学号或个人验证码不正确，请确认备份资料后再试。',
      loginBtn: '登录查询学籍',
      recordHeaderMeta: '学号 105200 · 2023 学年度二年三班个人学籍档',
      recordName: (newName, oldName) => `${newName}（原注册姓名：${oldName}）`,
      recordStatus: '状态：2023/10/14 失忆后长期休学未复学',
      nameChangeTitle: '姓名更正异动记录',
      nameChangeBody: (oldName, newName) =>
        `本生入学原登记姓氏为「谢」（原名：${oldName}），高二下学期因家庭监护权异动，经户政核对后于系统申请改从母姓「林」，更名为 ${newName}。`,
      teamInfoTitle: '同班代表队配对资料与导师评语',
      teamInfoBody: (newName, leadName) =>
        `2023 北区信息能力竞赛「队伍编号 08」成员：${newName}（105200，第 5 排第 2 座位）与 ${leadName}（105204，第 5 排第 4 座位）。导师备注：${newName} 曾多次表明厌恶排名与竞赛制度、上课常趴在桌上睡觉，惟资质敏锐，偶尔认真应试仍大幅超前众人，任课教师多誉为天才；成绩优异之 ${leadName} 对此既嫉妒又好胜，长期主动找其比拼分数，两人亦敌亦友。`,
      oldEmailNoteTitle: '2023 在学期间个人 QMail 邮箱登记备注',
      oldEmailNoteBody:
        '本生高二使用之个人 QMail 账号格式为「原注册姓氏与名字拼音全小写（下划线连接）＋ 学号末三位 ＋ @qmail.tw」（例：105204 为 song_xiaoyu204@qmail.tw）；默认七位密码则依次为「高二班级三位（203）＋ 203教室个人排数与座位数两位 ＋ 竞赛队伍编号两位」。',
      scoreSectionTitle: '2023 北区信息能力竞赛校内初审积分记录',
      mobileStudentRowMeta: '高二三班',
      mobileScoreBadge: '原始总分 100.0',
      frozenNote: '2023/10/14 遭管理账号覆写为「未达标准（冻结）」',
      withdrawnNote: '2023/10/14 遭管理账号覆写为「弃权」',
      class203Label: '高二三班',
      colId: '学号',
      colName: '姓名',
      colClass: '班级',
      colRawScore: '10/08 原始总分',
      colSystemNote: '保送系统锁定注释',
      accessLogTitle: '信息楼主机房系统访问日志（2023/10/14 存档节录）',
      accessLogHint: '2023/10/14 网段异动审计节录',
      colTime: '时间',
      colIp: '来源 IP',
      colAccount: '账号',
      colAction: '操作项目',
      colStatus: '审计状态',
      logRows: [
        {
          time: '2023/10/14 16:10',
          ip: '192.168.1.44',
          account: 'sys_backup',
          action: '定时备份成绩数据库',
          status: '正常',
          ok: true,
        },
        {
          time: '2023/10/14 17:45',
          ip: '192.168.3.1',
          account: 'director_adm',
          action: '手动覆写全国赛保送积分表',
          status: '异常篡改警示',
          highlight: true,
        },
        {
          time: '2023/10/14 17:52',
          ip: '192.168.3.28',
          account: 'user_105204',
          action: '导出机房审计报告至外接U盘',
          status: '已封存备份',
        },
      ],
      auditLockedTitle: '2023 机房审计密封报告',
      auditLockedDesc:
        '本机密报告由 203 教室双人组于 2023/10/14 傍晚共同设锁，仅限掌握双方座位矩阵与机房验证规则者解锁。',
      auditPlaceholder: '输入四位数审计密码',
      auditError: '审计访问码错误，请再核对座位矩阵与相关记录。',
      auditUnlockBtn: '解锁机房审计报告',
      auditUnlockedTitle: '2023/10/14 信息楼机房异常审计完整报告（已解密）',
      auditVerifiedBadge: '验证码 7649 通过',
      auditParagraphs: (lead, protag) => [
        `一、敌友交织的背景：${lead} 在校成绩向来名列前茅，却眼见同班的 ${protag}（原姓谢）明明厌恶一切分数竞赛、平常上课总在睡觉，只要偶尔认真就能打败众人，且身边师长也屡次夸他是天才，使她心生嫉妒与好胜心，不断在分数与编程排名上找他较劲。然而在嘴上嫌竞赛无聊却仍陪她并肩解题的日常里，她逐渐意识到这个世界并不只有分数，彼此也悄悄成了最信任的朋友。`,
        `二、为好友追查黑箱而惹祸：${lead} 之所以执意追究分数与推荐制度，全因去年与她最要好的朋友明明凭实力取得资格，却遭校方高层私下篡改积分、暗箱顶替保送名额，甚至反被诬陷成绩造假而被迫退学离校。2023 年 10 月 8 日初赛双双满分后，${lead} 便趁机暗中调阅校务数据库，追查去年好友遭顶替名额与前几届违法篡改的原始记录，想替好友洗刷冤屈。正因为她查得太深，教务处管理账号（IP: 192.168.3.1）遂于 10 月 14 日 17:45 紧急冻结两人成绩并封锁访问权限，更让她陷入遭到追堵与孤立的处境。`,
        `三、雨夜约定与落河真相（2023/10/14 事后现场勘查补充）：${lead} 把查到的审计证据拷贝进白色U盘，发信给 ${protag} 约在 18:30 于旧车站站台会合。然而她为了避开追查而改走五号桥旁湿滑河堤时，暴涨溪水掏空路基，${lead} 不慎失足掉进湍急的河里。`,
        `四、拼死拖上岸与两人失散原因：紧跟在后赶来的 ${protag} 尽管平时和她针锋相对，当下却毫不犹豫把单车和装着笔记本电脑的书包往桥头护栏旁一甩，随即翻过护栏冲下河救人。他在冰冷浊流与强烈窒息感中死死抓住 ${lead}，拼尽全力把两个人拖回安全处的河堤草坡；当时 ${lead} 仍因呛水昏迷未醒，力竭的他为了求救而独自挣扎着爬上防风林马路，却在路边失足重摔撞伤头部昏迷，被随后经过的陈伯背走救治并因此失忆。等 ${lead} 在河岸独自咳水醒来时，四下早已空无一人——她爬上五号桥只见他的单车与书包，远处路口又有不明车辆逼近，担心是追查黑箱的人找上门，只好仓促带走书包里的进水笔记本连夜离镇避风头，直到三年后查明他在镇上开了电脑工作室却忘了自己，才把这台笔记本送回去让他亲手查出真相。`,
      ],
      emergencyLabel: '备份文件结尾紧急十六进制代号（请至终端以 hex2ascii 还原）',
      copiedBtn: '已复制',
      copyHexBtn: '复制十六进制码',
    },
    dreamShell: {
      dreamTabLabel: (count) => `梦境手札 (${count}/7)`,
      terminalTabLabel: '数据救援终端',
      journalTitle: '阿回的睡眠与梦境手札',
      journalDesc: '随着白天调查旧笔记本与各站线索，夜里被触发的记忆梦境会逐夜记录于此',
      unlockedCount: (count) => `已解锁 ${count} / 7 夜`,
      nightBtn: (day) => `第 ${day} 夜`,
      terminalWelcome1: '阿回电脑工作室 · 数据救援终端 [AhHui-PC v2.4]',
      terminalWelcome2:
        '输入 help 查看可用指令（或输入 ls 与 cat laptop_cache.html 查看送修笔记本还原出的 2023 残留缓存）。',
      quickPromptHint: '点击带入常用指令（免手打长字）：',
      cmdPlaceholder: '输入指令（例如 hex2ascii ... / b64decode ... / reverse ...）',
      runBtn: '执行',
      copiedResult: '已复制结果',
      copyResultPrefix: (val) => `复制：${val}`,
      resultPrefixes: {
        hex: '转换结果：',
        b64: '解码结果：',
        rev: '反转结果：',
        caesar: (shift) => `位移结果 (${shift})：`,
      },
      cli: {
        helpLines: [
          '可用指令列表：',
          '  ls                       列出工作室救援目录文件',
          '  cat <文件名>             查看文件内容（laptop_cache.html / repair.log / notes.txt）',
          '  hex2ascii <十六进制>     将 Hex 十六进制字符串转回文字',
          '  b64decode <Base64>       将 Base64 字符串解码为文字',
          '  reverse <字符串>         将字符串左右反转',
          '  caesar <字符串> <位移量> 凯撒密码位移（如 caesar Abc -3）',
          '  unlock account.bak <密钥> 解锁校务系统账号备份文件',
          '  clear                    清空终端画面',
        ],
        lsText: 'laptop_cache.html    repair.log    notes.txt    account.bak (encrypted)',
        cacheHtml: [
          '<!doctype html>',
          '<!-- 送修 2023 年进水旧笔记本 · 扇区还原离线缓存残档 -->',
          '<meta name="archive-date" content="2023-10-14" />',
          '<meta name="class-board" content="青岚高中 203 班" />',
          '<meta name="student-ref-hex" content="553239755a313959615746765758553d" />',
          '<!-- 残留备注：2023/10/14 夜里，陈伯在防风林路边捡回重伤失忆的「阿回」。建议先至「学校论坛」查询 2023 年 203 班存档，再到「地方电子报」旧报数据库追查当日新闻。 -->',
        ],
        repairLog:
          '[2023/10/14] 陈伯于防风林外拾获重伤失忆少年（姓名与确切年龄不详）。\n[2026/05/12] 阿回学艺满 3 年后于镇上独立开设「阿回电脑工作室」。',
        notesTxt:
          '委托修复单备注：客人留下一台 2023 年淋雨进水损坏的旧笔记本要求数据救援却未留联系方式；修好开机后，在还原出的离线缓存 laptop_cache.html 里看见「青岚高中 203 班」与写着「阿回」的留言注释——决定先从学校论坛查起，再查当年新闻。',
        accountLockedErr: 'account.bak 已加密，请使用 unlock account.bak <密钥> 解锁。',
        fileNotFound: (name) => `找不到文件：${name || '(未指定)'}`,
        hexUsage: '用法：hex2ascii <十六进制字符串>',
        hexInvalidErr: '无效的十六进制字符串（长度需为偶数且只含 0-9 / A-F）。',
        hexFailErr: 'Hex 解析失败',
        b64Usage: '用法：b64decode <Base64字符串>',
        b64InvalidErr: '无效的 Base64 格式，请检查输入字符串。',
        revUsage: '用法：reverse <字符串>',
        caesarUsage: '用法：caesar <字符串> <整数位移，例如 -3>',
        unlockUsage: '用法：unlock account.bak <密钥>',
        unlockSuccess: (oldName, newName, misId, misPin) => [
          'account.bak 解锁成功！',
          `原始注册姓名：${oldName}（高二下改姓登记为 ${newName}）`,
          `青岚高中校务系统 (mis.qlhs.edu.tw) 登录凭证：`,
          `  学号 (Student ID)：${misId}`,
          `  个人验证码 (PIN)：${misPin}`,
          `2023 在学期间个人 QMail 账号查询规则：`,
          `  账号：<改姓前拼音全小写（下划线连接）><学号末三位>@qmail.tw`,
          `  密码：<高二班级三位><203教室座位排与座两位><竞赛队伍编号两位>（共七位数字）`,
        ],
        unlockErr: '密钥错误，请依相反顺序解密 qhkFxB_hlA（先 reverse 再 caesar -3）。',
        unknownCmd: (cmd) => `未知指令 '${cmd}'，请输入 help 查看说明。`,
      },
    },
  },
  en: {
    gameTitle: 'TRUTH',
    languageLabel: 'Language',
    devicePrompt: {
      kicker: 'TRUTH · DISPLAY & INPUT SETUP',
      heading: 'Which device are you playing on?',
      subtext:
        'We will tailor the layout and controls for your screen. You can switch between Mobile and Desktop layouts at any time.',
      recommendedBadge: 'Recommended',
      mobileTitle: 'Mobile Layout',
      mobileDesc:
        'Built for one-handed touch and compact screens: fixed bottom navigation, list-to-detail views, large tap targets, card tables, and quick CLI shortcuts.',
      mobileCtaNew: 'Enter Mobile Mode',
      mobileCtaContinue: 'Continue in Mobile Mode',
      desktopTitle: 'Desktop Layout',
      desktopDesc:
        'Full widescreen browser workspace: multi-column comparisons, slide-over case drawer, full tables, and side-by-side dream journal and terminal.',
      desktopCtaNew: 'Enter Desktop Mode',
      desktopCtaContinue: 'Continue in Desktop Mode',
      footerTitle: 'TRUTH — 7-Day Web Investigation',
      footerHint: 'Preferences are saved locally and can be changed anytime',
    },
    titleBriefing: {
      imageAlt: 'Rain-soaked streets of Qinglan Town at night',
      imageFallback: 'Qinglan Town · Rainy Night Archive',
      metaShop: "Ah-Hui's PC Repair",
      metaYears: '2023—2026',
      metaDays: '7 Days',
      photoCaption:
        'On a rainy night in 2023, Old Chen found you injured and amnesiac by the roadside—with no memory of your real name or exact age. After three years as his apprentice, you opened your own repair shop in 2026. Last night, while recovering data from a customer’s water-damaged 2023 laptop, you found a cached note mentioning "Qinglan High Class 2-3" and decided to uncover the truth.',
      kickerLeft: '7-DAY ARG INVESTIGATION',
      kickerRight: "AH-HUI'S MISSING THREE YEARS",
      intro:
        'Start by inspecting the recovered laptop cache (laptop_cache.html) in your terminal, search the Qinglan High BBS archive to learn what happened to Class 2-3 in 2023, and cross-check the Qinglan Digital Press archive, QMail, and School MIS. As you dig deeper by day, fragmented dreams at night will fill in the rest.',
      bullet1: 'Search the School BBS archives and encrypted club board first, then verify via Old Press records.',
      bullet2: 'Combine QMail header timezone math, MIS server logs, recovery CLI tools, and your dream journal.',
      bullet3: 'Seven sequential chapters with progressive hints, scratchpad notes, and local autosave.',
      continueBtn: (day, solved, total) => `Continue (Day ${day} · ${solved}/${total})`,
      restartBtn: 'Start Over',
      startBtn: 'Begin Day 1',
      switchToDesktop: 'Current: Mobile · Switch to Desktop',
      switchToMobile: 'Current: Desktop · Switch to Mobile',
      hashNote: 'All answers verified locally via salted SHA-256',
    },
    shell: {
      siteTabs: {
        forum: { label: 'School BBS', shortLabel: 'Forum' },
        news: { label: 'Local Press', shortLabel: 'News' },
        email: { label: 'QMail', shortLabel: 'Mail' },
        mis: { label: 'School MIS', shortLabel: 'MIS' },
        dream_shell: { label: 'Dreams & CLI', shortLabel: 'CLI' },
      },
      navAria: 'Investigation websites',
      mobileNavAria: 'Mobile site navigation',
      goEnding: 'Enter Final Night',
      mobileAnswersBtn: (day) => `Notes & Answer · D${day}`,
      desktopDrawerBtn: (day) => `Case File · Day ${day}`,
      todayGoalLabel: 'Objective:',
      enterDayAnswerBtn: (day) => `Submit Day ${day} Answer`,
    },
    drawer: {
      dialogAria: 'Case Progress & Answer Verification',
      subtitle: (solved, total) => `Investigation Log · ${solved} / ${total} Days`,
      title: 'Case Progress & Verification',
      switchToDesktop: 'Desktop',
      switchToMobile: 'Mobile',
      muteAria: 'Mute sound effects',
      unmuteAria: 'Enable sound effects',
      closeAria: 'Close case drawer',
      selectDayLabel: 'Select Investigation Day',
      daySolved: 'Solved',
      answerError: 'Not quite right. Cross-check the BBS, Local Press, QMail, or your dream journal.',
      verifyBtn: 'Verify Answer',
      nextDayBtn: (nextDay) => `Proceed to Day ${nextDay} & Unlock Dream`,
      goEndingBtn: 'Enter Final Night',
      hintsTitle: (used) => `Progressive Hints (${used} used)`,
      viewHintBtn: (shown, total) => `Reveal Hint (${shown}/${total})`,
      hintPrefix: (idx) => `Hint ${idx}: `,
      allSolvedBanner: 'All 7 Days Complete · Enter Final Night',
      cluesHeading: 'Unlocked Evidence Log',
      cluesEmpty: 'Key findings from each solved day will be archived here automatically.',
      notesLabel: 'Investigation Scratchpad (Autosaved)',
      notesPlaceholder: 'Jot down hex strings, 4x4 matrix coordinates, or adjusted timestamps...',
      resetBtn: 'Reset All Progress',
      resetConfirmPrompt: 'Clear all 7-day progress?',
      resetConfirmBtn: 'Confirm Reset',
      cancelBtn: 'Cancel',
      autosaveNote: 'Saved locally',
    },
    ending: {
      imageAlt: 'A sunlit platform three years later as memories return',
      kicker: 'DAY 07 COMPLETE · ALL CHAPTERS UNLOCKED',
      title: 'Epilogue',
      paragraphs: [
        'As the screen confirms "Identity Verified: Xie YuChen / Lin YuChen" alongside Song XiaoYu’s archived record, the wind chime above your repair shop door rings softly.',
      ],
      statSolved: 'Days Solved',
      statElapsed: 'Time Elapsed',
      statHints: 'Hints Used',
      statEndings: 'Endings Found',
      elapsedFmt: (min, sec) => `${min}m ${String(sec).padStart(2, '0')}s`,
      hintsFmt: (n) => `${n}`,
      endingsFmt: (unlocked, total) => `${unlocked} / ${total}`,
      retryFinalNightBtn: 'Retry Final Night',
      archiveHeading: '7-Ending Collection (5 Bad · 1 Good · 1 True)',
      lockedSlotDesc: 'Locked',
      reviewBtn: 'Review Case Files',
      restartBtn: 'Play Again',
    },
    forum: {
      headerSubtitle: 'QLHS-BBS · Qinglan High Anonymous Board (2026 Edition)',
      headerTitle: 'Qinglan Senior High Student BBS',
      statusUnlocked: '2026 Live · Secret Board Unlocked',
      statusGuest: '2026 Live · Guest Read-Only',
      sidebarTitle: 'Boards & Search',
      sections: {
        public_2026: { name: 'Campus Board', shortName: 'Campus', desc: '2026 announcements and student chatter' },
        club_2026: { name: 'Clubs Board', shortName: 'Clubs', desc: '2026 student club updates and recaps' },
        archive_search: { name: 'Archive Search', shortName: 'Archives', desc: 'Search pre-2026 retired boards & posts' },
      },
      archiveHeading: 'Historical Board & Thread Archive (2018–2025)',
      archiveSubheading: 'Retired class boards and past discussions (2018–2025) are archived here. Search by keyword or select a specific year to browse.',
      quickOpenSecretBtn: 'Open Unlocked 2023 CS Secret Board',
      quickSecretQuery: 'CS Club',
      searchPlaceholder: 'Search thread title, keyword, board, or author…',
      yearSelectAria: 'Archive year',
      yearOptions: {
        all: 'All Years',
        y2025: '2025',
        y2024: '2024',
        y2023: '2023',
        y2022: '2022',
        y2021: '2021',
        y2020: '2020',
        y2019: '2019',
        y2018: '2018',
      },
      searchBtn: 'Search Archive',
      errEmptySearch: 'Please enter a keyword or select a specific year.',
      errShortQuery: 'Please enter at least 2 characters.',
      gateTitle: '[Encrypted Board] CS Club 2023 Secret Board (Restricted)',
      gateDesc:
        'A matching encrypted board was found in the archive. Enter the 4-digit passcode set by club officers that year to access its threads.',
      gatePlaceholder: '4-digit passcode',
      gateBtn: 'Unlock Secret Board',
      gateError: 'Incorrect passcode. Double-check the related clues across the archive.',
      emptyPrompt: 'Enter a keyword above or pick a specific year (2018–2025) to browse archived discussions.',
      noResults: (q) => `No public archive threads matched "${q}". Try another keyword or year filter.`,
      listHeaderArchive: 'Archive Search Results',
      listHeaderBoard: 'Threads',
      threadCount: (n) => `${n} threads`,
      floorUnit: (n) => `${n} posts`,
      backToList: 'Back to thread list',
      authorPrefix: 'Author: ',
      collapsedNotice: '[System: This post was collapsed by an administrator on 2023/10/16. Only cached backup remains.]',
      revealCacheBtn: 'Load Cached Backup',
      copiedToken: (t) => `Copied: ${t}`,
      copyToken: (t) => `Copy string: ${t}`,
      navAria: 'Forum board menu',
    },
    news: {
      mastheadSub: 'QINGLAN MUNICIPAL DIGITAL PRESS · 2026 EDITION',
      mastheadTitle: 'Qinglan Local Digital Press',
      modeLive: '2026 Live News',
      modeArchive: 'Old Press Archive',
      categoryAria: 'News categories',
      categories: [
        { key: 'all', label: 'All' },
        { key: 'crime', label: 'Local Safety' },
        { key: 'education', label: 'Campus & Edu' },
        { key: 'civic', label: 'Town Notices' },
        { key: 'people', label: 'Town Profiles' },
      ],
      liveSearchPlaceholder: 'Filter 2026 live articles…',
      archiveSearchPlaceholder: 'Search headline, person, contest, or landmark…',
      archiveYearAria: 'Archive publication year',
      yearOptions: {
        all: 'All Archive Years',
        y2025: '2025',
        y2024: '2024',
        y2023: '2023',
        y2022: '2022',
        y2021: '2021',
        y2020: '2020',
        y2019: '2019',
        y2018: '2018',
      },
      archiveSearchBtn: 'Search Old Press',
      errEmpty: 'Please enter a keyword or select a specific year.',
      errShort: 'Please enter at least 2 characters.',
      archiveIntroTitle: 'Qinglan Municipal Press Archive (2018–2025)',
      archiveIntroDesc:
        'Articles and town notices from 2025 and earlier are stored in the cold archive. Enter a keyword or pick a specific year above to browse.',
      archiveNoResults: (q) => `No archived articles matched "${q}". Try a student name, event keyword, or year.`,
      listHeaderLive: '2026 Top Stories',
      listHeaderArchive: 'Archive Search Results',
      articleCount: (n) => `${n} articles`,
      liveEmpty: 'No 2026 articles matched. Switch to "Old Press Archive" to look up earlier reports.',
      backToList: 'Back to articles',
      publishedPrefix: 'Published: ',
      sourcePrefix: 'By: ',
      hideSourceBtn: 'Hide Page Source',
      viewSourceBtn: 'View Page Source',
      redactedBanner: 'Certain fields were redacted in 2023 for privacy. Click "View Page Source" to inspect embedded migration metadata.',
      copiedHexBtn: 'Copied Hex Code',
      copyHexBtn: 'Copy student-ref-hex',
      closeSourceAria: 'Close source',
    },
    email: {
      clientTitle: 'QMail Webmail',
      loginSubtitle: 'Account Sign-In',
      vaultUnlockedStatus: 'Encrypted Vault: Unlocked',
      loggedInStatus: 'Signed In',
      logoutSwitchBtn: 'Sign Out / Switch Account',
      backToStudioBtn: 'Back to Studio Mail',
      loginHeading: 'Sign in to QMail',
      loginDesc: 'Enter full email address and password to access mailbox',
      accountLabel: 'Email Address',
      accountPlaceholder: 'example@qmail.tw',
      passwordLabel: 'Password',
      passwordPlaceholder: 'Enter password',
      loginSubmitBtn: 'Sign In',
      loginError: 'Invalid email address or password.',
      savedSessionsLabel: 'Saved Local Sessions',
      studioSublabel: "Ah-Hui's PC Repair",
      verifiedSessionSublabel: 'Verified Session',
      loginShortBtn: 'Open',
      folders: {
        inbox: 'Inbox',
        sent: 'Sent',
        drafts: 'Drafts',
        spam: 'Spam',
        vault: 'Encrypted Vault',
      },
      vaultTitle: "Old Chen's Encrypted Backup Vault",
      vaultDesc:
        'Sealed with a 4-digit passcode set by Old Chen. Cross-check your recovered records and memories to unlock.',
      vaultPlaceholder: '4-digit passcode',
      vaultError: 'Incorrect 4-digit passcode. Double-check the recovered numbers.',
      vaultUnlockBtn: 'Unlock Vault',
      mailListHeading: 'Messages',
      backToList: 'Back to messages',
      hideHeadersBtn: 'Hide Original Headers',
      showHeadersBtn: 'Show Original Headers',
      senderPrefix: 'From: ',
      recipientPrefix: 'To: ',
      timePrefix: 'Date: ',
      timelineHeading: 'Attachment: 2023/10/14 Raw Intersection CCTV Timestamps',
      colCam: 'Camera',
      colHostTime: 'Host Time',
      colLocation: 'Location',
      colSummary: 'Event Summary',
    },
    mis: {
      portalSub: 'QINGLAN SENIOR HIGH SCHOOL · MIS PORTAL v3.4',
      portalTitle: 'National Qinglan Senior High · MIS Portal',
      navAria: 'MIS navigation tabs',
      tabs: {
        student: { mobile: 'Student File', desktop: 'Student Record & Grades' },
        access_log: { mobile: 'Server Logs', desktop: 'Server Access Logs' },
        audit: { mobile: 'Audit Report', desktop: 'Server Audit Report' },
      },
      loginHeading: 'Student Registry Login',
      loginDesc: 'Enter your 2023 Student ID and 4-digit PIN.',
      studentIdLabel: 'Student ID',
      studentIdPlaceholder: 'Enter Student ID',
      pinLabel: 'Personal PIN',
      pinPlaceholder: '4-digit PIN',
      loginError: 'Invalid Student ID or PIN. Verify your backup records and try again.',
      loginBtn: 'Sign In to Registry',
      recordHeaderMeta: 'Student ID 105200 · Class 2-3 Academic File (2023)',
      recordName: (newName, oldName) => `${newName} (Registered at entry as: ${oldName})`,
      recordStatus: 'Status: Indefinite medical leave since 2023/10/14',
      nameChangeTitle: 'Surname Amendment Record',
      nameChangeBody: (oldName, newName) =>
        `Originally enrolled under the surname Xie (${oldName}). Following a custody change in the second semester of Grade 11, the student updated their legal surname to their mother’s surname Lin (${newName}).`,
      teamInfoTitle: 'Class 2-3 Team Pairing & Advisor Remarks',
      teamInfoBody: (newName, leadName) =>
        `2023 Northern Regional CS Contest "Team #08": ${newName} (105200, Row 5 Seat 2) & ${leadName} (105204, Row 5 Seat 4). Advisor note: ${newName} repeatedly stated a strong dislike for ranked competitions and often slept during class, yet possessed sharp intuition and outscored peers whenever serious—earning praise from teachers as a "prodigy." Top-ranking classmate ${leadName} felt both envious and fiercely competitive, constantly challenging him—making them rivals and friends.`,
      oldEmailNoteTitle: '2023 Enrolled Student QMail Provisioning Format',
      oldEmailNoteBody:
        'Account format: "<lowercase pre-change surname_givenname> + <last 3 digits of Student ID> + @qmail.tw" (e.g., ID 105204 -> song_xiaoyu204@qmail.tw). Default 7-digit password: "<3-digit class code (203)> + <2-digit Row & Seat in Room 203> + <2-digit team number>".',
      scoreSectionTitle: '2023 Northern Regional CS Prelims — Internal Score Log',
      mobileStudentRowMeta: 'Class 2-3',
      mobileScoreBadge: 'Raw Score 100.0',
      frozenNote: 'Overwritten on 2023/10/14 by admin as "Disqualified (Frozen)"',
      withdrawnNote: 'Overwritten on 2023/10/14 by admin as "Withdrawn"',
      class203Label: 'Class 2-3',
      colId: 'Student ID',
      colName: 'Name',
      colClass: 'Class',
      colRawScore: '10/08 Raw Score',
      colSystemNote: 'Quota System Override Note',
      accessLogTitle: 'CS Building Server Room Access Logs (2023/10/14 Excerpt)',
      accessLogHint: '2023/10/14 Subnet Anomaly Excerpt',
      colTime: 'Timestamp',
      colIp: 'Source IP',
      colAccount: 'Account',
      colAction: 'Operation',
      colStatus: 'Audit Status',
      logRows: [
        {
          time: '2023/10/14 16:10',
          ip: '192.168.1.44',
          account: 'sys_backup',
          action: 'Scheduled score database backup',
          status: 'Normal',
          ok: true,
        },
        {
          time: '2023/10/14 17:45',
          ip: '192.168.3.1',
          account: 'director_adm',
          action: 'Manual override of national quota ranking table',
          status: 'Tampering Alert',
          highlight: true,
        },
        {
          time: '2023/10/14 17:52',
          ip: '192.168.3.28',
          account: 'user_105204',
          action: 'Exported server audit report to external USB flash drive',
          status: 'Archived',
        },
      ],
      auditLockedTitle: '2023 Server Room Sealed Audit Report',
      auditLockedDesc:
        'Locked jointly by the Class 2-3 duo on the evening of 2023/10/14. Only accessible with the combined seat-matrix and server-room verification digits.',
      auditPlaceholder: '4-digit audit code',
      auditError: 'Invalid audit code. Double-check the seating matrix and related records.',
      auditUnlockBtn: 'Unlock Audit Report',
      auditUnlockedTitle: '2023/10/14 CS Server Room Anomaly Audit Report (Decrypted)',
      auditVerifiedBadge: 'Passcode 7649 Verified',
      auditParagraphs: (lead, protag) => [
        `1. Rivals & Friends: ${lead} consistently ranked near the top of the school, yet watched classmate ${protag} (born surname Xie)—who despised ranked competitions and slept in class—effortlessly outperform everyone whenever he tried. Teachers praised him as a prodigy, sparking jealousy and fierce rivalry in her. Yet as he grumbled about contests while still staying after school in Room 203 to help her debug code, she realized life wasn’t only about rankings—and they became each other’s closest confidant.`,
        `2. Investigating the Rigged Quotas for Her Best Friend: ${lead} refused to let scores or quota rules slide because a year earlier, her closest friend had earned a national recommendation spot fair and square, only for higher-ups to tamper with points, hand the spot to someone else, and frame her friend with a forged cheating record—forcing her to leave school. After both scored 100% in the Oct 8 prelims, ${lead} quietly queried historical MIS records to gather proof and clear her friend’s name. Because she dug too deep, an administrative account (IP: 192.168.3.1) froze both of their scores at 17:45 on Oct 14, leaving her cornered and isolated.`,
        `3. The Stormy Rendezvous & River Fall (Post-Incident Addendum): ${lead} copied the audit evidence onto a white USB drive and messaged ${protag} to meet at Old Station at 18:30. Avoiding main roads, she took the slick riverbank path near Bridge #5, where flash floodwaters undermined the embankment and swept her into the river.`,
        `4. The Rescue & Why They Separated: Arriving moments later, ${protag} flung his bicycle and laptop backpack beside the Bridge #5 guardrail and leaped into the raging river. Fighting exhaustion and near-drowning, he dragged ${lead} onto the grassy bank. While she remained unconscious from swallowing water, he climbed alone up to the coastal road for help, slipped, and suffered a severe head injury—losing his memory after Old Chen carried him home. When ${lead} later woke alone by the river and saw approaching headlights on the bridge, fearing pursuers, she grabbed his water-damaged laptop and fled town—returning three years later when she learned he had opened a PC repair shop without remembering who he was.`,
      ],
      emergencyLabel: 'Emergency Hex Code at Report Footer (decode via hex2ascii in Terminal)',
      copiedBtn: 'Copied',
      copyHexBtn: 'Copy Hex Code',
    },
    dreamShell: {
      dreamTabLabel: (count) => `Dream Journal (${count}/7)`,
      terminalTabLabel: 'Recovery Terminal',
      journalTitle: "Ah-Hui's Sleep & Dream Journal",
      journalDesc: 'Each day of investigating the 2023 laptop triggers fragmented dreams recorded each night',
      unlockedCount: (count) => `Unlocked ${count} / 7 Nights`,
      nightBtn: (day) => `Night ${day}`,
      terminalWelcome1: "Ah-Hui's PC Repair · Data Recovery Terminal [AhHui-PC v2.4]",
      terminalWelcome2:
        'Type "help" for commands (or run "ls" and "cat laptop_cache.html" to inspect the recovered 2023 laptop cache).',
      quickPromptHint: 'Tap to insert common commands:',
      cmdPlaceholder: 'Enter command (e.g., hex2ascii ... / b64decode ... / reverse ...)',
      runBtn: 'Run',
      copiedResult: 'Copied',
      copyResultPrefix: (val) => `Copy: ${val}`,
      resultPrefixes: {
        hex: 'Result: ',
        b64: 'Decoded: ',
        rev: 'Reversed: ',
        caesar: (shift) => `Shifted (${shift}): `,
      },
      cli: {
        helpLines: [
          'Available commands:',
          '  ls                       List recovered files on the workbench',
          '  cat <filename>           Inspect file (laptop_cache.html / repair.log / notes.txt)',
          '  hex2ascii <hex>          Convert hex string to ASCII/UTF-8 text',
          '  b64decode <base64>       Decode Base64 string to text',
          '  reverse <string>         Reverse characters of a string',
          '  caesar <string> <shift>  Apply Caesar shift (e.g. caesar Abc -3)',
          '  unlock account.bak <key> Decrypt School MIS credentials backup',
          '  clear                    Clear terminal screen',
        ],
        lsText: 'laptop_cache.html    repair.log    notes.txt    account.bak (encrypted)',
        cacheHtml: [
          '<!doctype html>',
          '<!-- Recovered offline browser cache from customer 2023 water-damaged laptop -->',
          '<meta name="archive-date" content="2023-10-14" />',
          '<meta name="class-board" content="Qinglan High Class 2-3 (203)" />',
          '<meta name="student-ref-hex" content="553239755a313959615746765758553d" />',
          '<!-- Cached note: On the night of 2023/10/14, Old Chen rescued amnesiac Ah-Hui near the windbreak road. Check the School BBS 2023 archive for Class 203 first, then verify in Local Press Old Archive. -->',
        ],
        repairLog:
          '[2023/10/14] Old Chen rescued an amnesiac teen near the windbreak road (name & exact age unknown).\n[2026/05/12] After 3 years of apprenticeship, Ah-Hui opened "Ah-Hui\'s PC Repair".',
        notesTxt:
          'Repair ticket note: Customer left a water-damaged 2023 laptop for data recovery without leaving contact info. After fixing the board, laptop_cache.html surfaced mentioning Qinglan High Class 203 and Ah-Hui—starting the trace at School BBS first, then Local Press.',
        accountLockedErr: 'account.bak is encrypted. Use: unlock account.bak <key>',
        fileNotFound: (name) => `File not found: ${name || '(none)'}`,
        hexUsage: 'Usage: hex2ascii <hex_string>',
        hexInvalidErr: 'Invalid hex string (must have even length and only 0-9 / A-F).',
        hexFailErr: 'Hex decode failed',
        b64Usage: 'Usage: b64decode <base64_string>',
        b64InvalidErr: 'Invalid Base64 input.',
        revUsage: 'Usage: reverse <string>',
        caesarUsage: 'Usage: caesar <string> <integer_shift, e.g. -3>',
        unlockUsage: 'Usage: unlock account.bak <key>',
        unlockSuccess: (oldName, newName, misId, misPin) => [
          'account.bak unlocked!',
          `Original Registered Name: ${oldName} (amended surname to ${newName} in Grade 11 Sem 2)`,
          'Qinglan High MIS Portal (mis.qlhs.edu.tw) Credentials:',
          `  Student ID: ${misId}`,
          `  Personal PIN: ${misPin}`,
          '2023 Student QMail Account Rule:',
          '  Address: <lowercase_prechange_surname_givenname><last_3_digits_of_ID>@qmail.tw',
          '  Password: <3-digit_class_203><2-digit_row_&_seat_in_Room_203><2-digit_team_number> (7 digits)',
        ],
        unlockErr: 'Invalid key. Reverse qhkFxB_hlA first, then apply caesar -3.',
        unknownCmd: (cmd) => `Unknown command '${cmd}'. Type "help" for available commands.`,
      },
    },
  },
};
