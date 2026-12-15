import { FormEvent, useMemo, useState } from 'react';
import {
  Archive,
  ArrowLeft,
  Check,
  ChevronRight,
  Copy,
  Eye,
  Lock,
  MessageSquare,
  Search,
  ShieldAlert,
  Unlock,
} from 'lucide-react';
import { getLocalizedArgData, IMAGES, SUB_LOCK_HASHES } from '../../data/argData';
import { UI_STRINGS } from '../../data/locales/uiStrings';
import { ForumThread, Language } from '../../types/arg';
import { verifyAnswerHash } from '../../utils/cryptoVerify';
import { triggerJumpscare } from '../../utils/jumpscareBus';
import { soundFx } from '../../utils/soundFx';

const HORROR_THREAD_IDS = new Set([
  'thread-2026-cult-shrine',
  'thread-2026-occult-club',
  'thread-2023-night-altar',
]);

const FORUM_HORROR_COPY: Record<
  Language,
  {
    threadCaption: string;
    revealDmBtn: string;
    zoomShadowBtn: string;
    scareWhisper: string;
  }
> = {
  'zh-Hant': {
    threadCaption: '現場照片附件：03:30 防風林涵洞石堆祭壇與無面泥像',
    revealDmBtn: '【慎入】點擊還原「潮神祈願會」恐嚇私訊附加原圖',
    zoomShadowBtn: '放大檢視洞口深處黑影',
    scareWhisper: '三日內必於夢中聽見漲潮聲……別回頭……',
  },
  'zh-Hans': {
    threadCaption: '现场照片附件：03:30 防风林涵洞石堆祭坛与无面泥像',
    revealDmBtn: '【慎入】点击还原「潮神祈愿会」恐吓私信附加原图',
    zoomShadowBtn: '放大检视洞口深处黑影',
    scareWhisper: '三日内必于梦中听见涨潮声……别回头……',
  },
  en: {
    threadCaption: 'Attached photo: 03:30 AM windbreak culvert stone altar and faceless mud idol',
    revealDmBtn: '[WARNING] Click to Reveal "Tide Shrine Circle" Cursed DM Image',
    zoomShadowBtn: 'Zoom Into the Dark Tunnel Shadow',
    scareWhisper: 'HEAR THE RISING TIDE IN YOUR DREAMS… DO NOT TURN AROUND…',
  },
};

interface SchoolForumViewProps {
  language: Language;
  isMobileMode: boolean;
  bbsSecretUnlocked: boolean;
  onUnlockSecretBoard: () => void;
}

type ForumSection = 'public_2026' | 'club_2026' | 'archive_search';
type YearFilter = 'all' | '2025' | '2024' | '2023' | '2022' | '2021' | '2020' | '2019' | '2018';

function matchesThreadQuery(thread: ForumThread, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  if (thread.title.toLowerCase().includes(q)) return true;
  if (thread.author.toLowerCase().includes(q)) return true;
  if (thread.boardLabel.toLowerCase().includes(q)) return true;
  if (String(thread.year).includes(q)) return true;
  if (thread.keywords?.some((kw) => kw.toLowerCase().includes(q))) return true;
  return thread.posts.some(
    (p) => p.content.toLowerCase().includes(q) || p.author.toLowerCase().includes(q)
  );
}

function shouldShowSecretBoardGate(rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return false;
  const triggers = [
    '資訊社',
    '信息社',
    '資訊',
    '信息',
    '秘密',
    '加密',
    'secret',
    'cs club',
    'club',
    'encrypted',
    '預賽',
    '初賽',
    'prelim',
    'prelims',
    '10/14',
    '1014',
    '1008',
    '保送',
    'quota',
    '矩陣',
    '矩阵',
    'matrix',
    '機房',
    '机房',
    'server',
    'audit',
    '105204',
    '隨身碟',
    'u盘',
    'usb',
  ];
  return triggers.some((t) => q.includes(t));
}

export function SchoolForumView({
  language,
  isMobileMode,
  bbsSecretUnlocked,
  onUnlockSecretBoard,
}: SchoolForumViewProps) {
  const t = UI_STRINGS[language].forum;
  const { forumThreads } = getLocalizedArgData(language);

  const sections: {
    id: ForumSection;
    name: string;
    shortName: string;
    desc: string;
    isArchive?: boolean;
  }[] = [
    {
      id: 'public_2026',
      name: t.sections.public_2026.name,
      shortName: t.sections.public_2026.shortName,
      desc: t.sections.public_2026.desc,
    },
    {
      id: 'club_2026',
      name: t.sections.club_2026.name,
      shortName: t.sections.club_2026.shortName,
      desc: t.sections.club_2026.desc,
    },
    {
      id: 'archive_search',
      name: t.sections.archive_search.name,
      shortName: t.sections.archive_search.shortName,
      desc: t.sections.archive_search.desc,
      isArchive: true,
    },
  ];

  const [activeSection, setActiveSection] = useState<ForumSection>('public_2026');
  const [selectedThreadId, setSelectedThreadId] = useState<string>('thread-2026-migration');
  const [mobileSubView, setMobileSubView] = useState<'list' | 'detail'>('list');

  // Archive Search State
  const [searchInput, setSearchInput] = useState('');
  const [yearInput, setYearInput] = useState<YearFilter>('all');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [appliedYear, setAppliedYear] = useState<YearFilter>('all');
  const [hasSearched, setHasSearched] = useState(false);
  const [searchPromptError, setSearchPromptError] = useState('');

  // Secret Board Unlock State
  const [boardPassword, setBoardPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [revealedFloors, setRevealedFloors] = useState<Record<string, boolean>>({});
  const [revealedHorrorAttachments, setRevealedHorrorAttachments] = useState<Record<string, boolean>>({});
  const [copiedTokenKey, setCopiedTokenKey] = useState<string | null>(null);
  const horrorCopy = FORUM_HORROR_COPY[language];

  const liveThreads = useMemo(() => {
    if (activeSection === 'archive_search') return [];
    return forumThreads.filter((thread) => thread.boardId === activeSection);
  }, [activeSection, forumThreads]);

  const archiveResults = useMemo(() => {
    if (!hasSearched) return [];
    return forumThreads.filter((thread) => {
      if (thread.year > 2025) return false;
      if (thread.boardId === 'secret_cs' && !bbsSecretUnlocked) return false;
      if (appliedYear !== 'all' && String(thread.year) !== appliedYear) return false;
      return matchesThreadQuery(thread, appliedQuery);
    });
  }, [hasSearched, bbsSecretUnlocked, appliedYear, appliedQuery, forumThreads]);

  const visibleThreads = activeSection === 'archive_search' ? archiveResults : liveThreads;

  const activeThread =
    visibleThreads.find((thread) => thread.id === selectedThreadId) ?? visibleThreads[0] ?? null;

  const showSecretGate =
    activeSection === 'archive_search' &&
    hasSearched &&
    !bbsSecretUnlocked &&
    shouldShowSecretBoardGate(appliedQuery);

  const handleSelectSection = (section: ForumSection) => {
    soundFx.playClick();
    setActiveSection(section);
    setMobileSubView('list');
    setPasswordError('');
    setSearchPromptError('');
    if (section !== 'archive_search') {
      const first = forumThreads.find((thread) => thread.boardId === section);
      if (first) setSelectedThreadId(first.id);
    }
  };

  const handleSelectThread = (threadId: string) => {
    if (HORROR_THREAD_IDS.has(threadId)) {
      soundFx.playHorrorSting();
    } else {
      soundFx.playClick();
    }
    setSelectedThreadId(threadId);
    if (isMobileMode) {
      setMobileSubView('detail');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const runArchiveFilter = (nextQuery: string, nextYear: YearFilter) => {
    setSearchPromptError('');
    setAppliedQuery(nextQuery);
    setAppliedYear(nextYear);
    setHasSearched(true);
    setMobileSubView('list');

    const nextMatches = forumThreads.filter((thread) => {
      if (thread.year > 2025) return false;
      if (thread.boardId === 'secret_cs' && !bbsSecretUnlocked) return false;
      if (nextYear !== 'all' && String(thread.year) !== nextYear) return false;
      return matchesThreadQuery(thread, nextQuery);
    });
    if (nextMatches[0]) {
      setSelectedThreadId(nextMatches[0].id);
    }
  };

  const handleArchiveSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    const hasCjk = /[\u4e00-\u9fff]/.test(trimmed);

    if (!trimmed && yearInput === 'all') {
      soundFx.playError();
      setSearchPromptError(t.errEmptySearch);
      setHasSearched(false);
      return;
    }
    if (trimmed && !hasCjk && trimmed.length < 2) {
      soundFx.playError();
      setSearchPromptError(t.errShortQuery);
      setHasSearched(false);
      return;
    }

    soundFx.playClick();
    runArchiveFilter(trimmed, yearInput);
  };

  const handleUnlockBoard = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await verifyAnswerHash(boardPassword, SUB_LOCK_HASHES.bbsSecret);
    if (ok) {
      soundFx.playSuccess();
      setPasswordError('');
      setBoardPassword('');
      onUnlockSecretBoard();
      setHasSearched(true);
      if (!appliedQuery && appliedYear === 'all') {
        setAppliedYear('2023');
        setYearInput('2023');
      }
      setSelectedThreadId('thread-secret-missing');
      if (isMobileMode) setMobileSubView('list');
    } else {
      soundFx.playError();
      setPasswordError(t.gateError);
    }
  };

  const handleRevealFloor = (threadId: string, floor: string) => {
    soundFx.playClick();
    setRevealedFloors((prev) => ({
      ...prev,
      [`${threadId}:${floor}`]: true,
    }));
  };

  const handleCopyToken = (key: string, token: string) => {
    navigator.clipboard?.writeText(token).catch(() => {});
    soundFx.playClick();
    setCopiedTokenKey(key);
    setTimeout(() => setCopiedTokenKey(null), 1800);
  };

  const showListSection = !isMobileMode || mobileSubView === 'list';
  const showDetailSection = !isMobileMode || mobileSubView === 'detail';

  return (
    <div className="bg-[#EEF2F7] text-[#1A2330] min-h-[calc(100vh-140px)]">
      {/* Classic Campus BBS Web Header */}
      <div className="bg-[#1B2B42] text-white border-b border-[#111C2C]">
        <div
          className={`mx-auto flex flex-wrap items-center justify-between gap-2 ${
            isMobileMode ? 'max-w-2xl px-4 py-3.5' : 'max-w-6xl px-4 sm:px-6 py-4 gap-3'
          }`}
        >
          <div>
            <div className="text-[11px] font-mono-tabular text-[#9AB2D1]">
              {t.headerSubtitle}
            </div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight mt-0.5">
              {t.headerTitle}
            </h2>
          </div>
          <div className="text-xs font-mono-tabular text-[#B8CAE2]">
            {bbsSecretUnlocked ? t.statusUnlocked : t.statusGuest}
          </div>
        </div>
      </div>

      <div
        className={`mx-auto ${
          isMobileMode
            ? 'max-w-2xl px-3 py-4 space-y-4'
            : 'max-w-6xl px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-5'
        }`}
      >
        {/* Board Switcher: Segmented Bar on Mobile, Sidebar on Desktop */}
        {isMobileMode ? (
          <div
            role="navigation"
            aria-label={t.navAria}
            className="grid grid-cols-3 gap-1.5 bg-[#DCE4EE] p-1 rounded-xl"
          >
            {sections.map((sec) => {
              const isSelected = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleSelectSection(sec.id)}
                  className={`min-h-[44px] px-2 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#142030] shadow-sm'
                      : 'text-[#4B5B70] hover:text-[#142030]'
                  }`}
                >
                  {sec.isArchive && <Search className="w-3.5 h-3.5 shrink-0" />}
                  <span className="truncate">{sec.shortName}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <aside className="lg:col-span-3 space-y-2" aria-label={t.navAria}>
            <div className="text-xs font-semibold text-[#4B5B70] px-1 pb-1">{t.sidebarTitle}</div>
            {sections.map((sec) => {
              const isSelected = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleSelectSection(sec.id)}
                  className={`w-full text-left p-3 rounded border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white border-[#1B2B42] shadow-sm'
                      : 'bg-[#F8FAFC] border-[#D5DFEB] hover:border-[#94A9C4]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#142030]">{sec.name}</span>
                    {sec.isArchive && (
                      <Search className="w-3.5 h-3.5 text-[#1B2B42] shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-[#5D6D82] mt-1">{sec.desc}</p>
                </button>
              );
            })}
          </aside>
        )}

        {/* Main Content */}
        <div className={isMobileMode ? 'space-y-4' : 'lg:col-span-9 space-y-4'}>
          {showListSection && activeSection === 'archive_search' && (
            <div className="bg-white border border-[#D2DCE8] rounded-xl p-4 sm:p-5 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-[#142030]">{t.archiveHeading}</h3>
                  <p className="text-xs text-[#5B6B7F] mt-0.5">{t.archiveSubheading}</p>
                </div>
                {bbsSecretUnlocked && (
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      setSearchInput(t.quickSecretQuery);
                      setYearInput('2023');
                      setAppliedQuery(t.quickSecretQuery);
                      setAppliedYear('2023');
                      setHasSearched(true);
                      setSearchPromptError('');
                      setSelectedThreadId('thread-secret-missing');
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 rounded-lg border border-emerald-200 bg-emerald-50 text-xs font-medium text-emerald-800 hover:bg-emerald-100 transition-colors cursor-pointer ${
                      isMobileMode ? 'min-h-[44px] w-full justify-center' : 'py-1.5'
                    }`}
                  >
                    <Unlock className="w-3.5 h-3.5" />
                    <span>{t.quickOpenSecretBtn}</span>
                  </button>
                )}
              </div>

              <form onSubmit={handleArchiveSearch} className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#6B7A8E] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => {
                      setSearchInput(e.target.value);
                      if (searchPromptError) setSearchPromptError('');
                    }}
                    placeholder={t.searchPlaceholder}
                    className={`w-full pl-9 pr-3 bg-[#F8FAFC] border border-[#C5D1E0] rounded-lg text-[#142030] placeholder:text-[#8492A6] focus:outline-none focus:border-[#1B2B42] ${
                      isMobileMode ? 'min-h-[46px] text-base' : 'py-2 text-sm'
                    }`}
                  />
                </div>
                <select
                  value={yearInput}
                  onChange={(e) => {
                    const nextYear = e.target.value as YearFilter;
                    setYearInput(nextYear);
                    if (searchPromptError) setSearchPromptError('');
                    const trimmed = searchInput.trim();
                    const hasCjk = /[\u4e00-\u9fff]/.test(trimmed);
                    if (nextYear !== 'all') {
                      if (!trimmed || hasCjk || trimmed.length >= 2) {
                        soundFx.playClick();
                        runArchiveFilter(trimmed, nextYear);
                      }
                    } else if (!trimmed) {
                      setAppliedYear('all');
                      setAppliedQuery('');
                      setHasSearched(false);
                    } else if (hasCjk || trimmed.length >= 2) {
                      soundFx.playClick();
                      runArchiveFilter(trimmed, 'all');
                    }
                  }}
                  aria-label={t.yearSelectAria}
                  className={`px-3 bg-[#F8FAFC] border border-[#C5D1E0] rounded-lg text-[#142030] focus:outline-none focus:border-[#1B2B42] ${
                    isMobileMode ? 'min-h-[46px] text-base' : 'py-2 text-sm'
                  }`}
                >
                  <option value="all">{t.yearOptions.all}</option>
                  <option value="2025">{t.yearOptions.y2025}</option>
                  <option value="2024">{t.yearOptions.y2024}</option>
                  <option value="2023">{t.yearOptions.y2023}</option>
                  <option value="2022">{t.yearOptions.y2022}</option>
                  <option value="2021">{t.yearOptions.y2021}</option>
                  <option value="2020">{t.yearOptions.y2020}</option>
                  <option value="2019">{t.yearOptions.y2019}</option>
                  <option value="2018">{t.yearOptions.y2018}</option>
                </select>
                <button
                  type="submit"
                  className={`px-4 rounded-lg bg-[#1B2B42] text-white text-sm font-semibold hover:bg-[#273E5F] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isMobileMode ? 'min-h-[48px]' : 'py-2'
                  }`}
                >
                  {t.searchBtn}
                </button>
              </form>

              {searchPromptError && (
                <p className="text-xs text-red-700">{searchPromptError}</p>
              )}
            </div>
          )}

          {/* Secret 2023 Board Password Gate inside Archive Search */}
          {showListSection && showSecretGate && (
            <div className="bg-white border border-[#E5CFA2] rounded-xl p-4 sm:p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-[#8A4B16] shrink-0 mt-0.5" />
                <div className="flex-1 space-y-3">
                  <div>
                    <h4 className="text-sm font-bold text-[#142030]">{t.gateTitle}</h4>
                    <p className="text-xs text-[#4A586B] mt-1 leading-relaxed">{t.gateDesc}</p>
                  </div>

                  <form
                    onSubmit={handleUnlockBoard}
                    className="flex flex-col sm:flex-row gap-2.5 max-w-md"
                  >
                    <input
                      type="text"
                      value={boardPassword}
                      onChange={(e) => {
                        setBoardPassword(e.target.value);
                        if (passwordError) setPasswordError('');
                      }}
                      placeholder={t.gatePlaceholder}
                      className={`flex-1 px-3 font-mono-tabular bg-[#F8FAFC] border border-[#C5D1E0] rounded-lg text-[#142030] focus:outline-none focus:border-[#1B2B42] ${
                        isMobileMode ? 'min-h-[46px] text-base' : 'py-2 text-sm'
                      }`}
                    />
                    <button
                      type="submit"
                      className={`px-4 rounded-lg bg-[#1B2B42] text-white text-xs font-semibold hover:bg-[#273E5F] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isMobileMode ? 'min-h-[46px] text-sm' : 'py-2'
                      }`}
                    >
                      {t.gateBtn}
                    </button>
                  </form>
                  {passwordError && <p className="text-xs text-red-700">{passwordError}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Empty state for Archive Search before searching */}
          {activeSection === 'archive_search' && !hasSearched ? (
            <div className="bg-white border border-[#D2DCE8] rounded-xl p-8 text-center text-sm text-[#5B6B7F]">
              {t.emptyPrompt}
            </div>
          ) : activeSection === 'archive_search' &&
            visibleThreads.length === 0 &&
            !showSecretGate ? (
            <div className="bg-white border border-[#D2DCE8] rounded-xl p-8 text-center text-sm text-[#5B6B7F]">
              {t.noResults(appliedQuery || appliedYear)}
            </div>
          ) : (
            <>
              {/* Thread Picker List */}
              {showListSection && visibleThreads.length > 0 && (
                <div className="bg-white border border-[#D2DCE8] rounded-xl overflow-hidden">
                  <div className="px-4 py-2.5 bg-[#F5F7FA] border-b border-[#DCE4EE] text-xs font-semibold text-[#4B5B70] flex items-center justify-between">
                    <span>
                      {activeSection === 'archive_search' ? t.listHeaderArchive : t.listHeaderBoard}
                    </span>
                    <span className="font-mono-tabular">{t.threadCount(visibleThreads.length)}</span>
                  </div>
                  <div className="divide-y divide-[#E7ECF3]">
                    {visibleThreads.map((thread) => {
                      const isSelected = !isMobileMode && activeThread?.id === thread.id;
                      return (
                        <button
                          key={thread.id}
                          type="button"
                          onClick={() => handleSelectThread(thread.id)}
                          className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            isMobileMode ? 'min-h-[64px]' : ''
                          } ${isSelected ? 'bg-[#EBF2FA]' : 'hover:bg-[#F8FAFC] active:bg-[#EBF2FA]'}`}
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="text-[11px] font-mono-tabular text-[#5F7086]">
                              {thread.boardLabel}
                            </div>
                            <div
                              className={`font-semibold text-[#162231] leading-snug ${
                                isMobileMode ? 'text-[15px]' : 'text-sm'
                              }`}
                            >
                              {thread.title}
                            </div>
                            <div className="text-xs font-mono-tabular text-[#617185] flex flex-wrap items-center gap-2">
                              <span>{thread.author}</span>
                              <span aria-hidden="true">·</span>
                              <span>{thread.date}</span>
                              <span aria-hidden="true">·</span>
                              <span>{t.floorUnit(thread.replyCount)}</span>
                            </div>
                          </div>
                          {isMobileMode && (
                            <ChevronRight className="w-5 h-5 text-[#7A8BA0] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Active Thread Posts */}
              {showDetailSection && activeThread && (
                <div className="space-y-3">
                  {isMobileMode && (
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        setMobileSubView('list');
                        window.scrollTo({ top: 0, behavior: 'auto' });
                      }}
                      className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#C5D1E0] text-sm font-semibold text-[#1B2B42] inline-flex items-center gap-2 shadow-sm cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>{t.backToList}</span>
                    </button>
                  )}

                  <div className="bg-white border border-[#D2DCE8] rounded-xl overflow-hidden shadow-sm">
                    <div
                      className={`px-4 sm:px-5 py-4 border-b ${
                        HORROR_THREAD_IDS.has(activeThread.id)
                          ? 'bg-[#170D11] border-red-900/50 text-red-50'
                          : 'bg-[#FAFBFD] border-[#DCE4EE]'
                      }`}
                    >
                      <div
                        className={`text-xs font-mono-tabular mb-1 ${
                          HORROR_THREAD_IDS.has(activeThread.id) ? 'text-red-400' : 'text-[#536479]'
                        }`}
                      >
                        {activeThread.boardLabel}
                      </div>
                      <h3
                        className={`text-lg font-bold leading-snug ${
                          HORROR_THREAD_IDS.has(activeThread.id) ? 'text-red-50' : 'text-[#142030]'
                        }`}
                      >
                        {activeThread.title}
                      </h3>
                      <div
                        className={`text-xs font-mono-tabular mt-1.5 flex items-center gap-2 ${
                          HORROR_THREAD_IDS.has(activeThread.id) ? 'text-red-200/75' : 'text-[#5F6F84]'
                        }`}
                      >
                        <span>
                          {t.authorPrefix}
                          {activeThread.author}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{activeThread.date}</span>
                      </div>
                    </div>

                    <div className="divide-y divide-[#E7ECF3]">
                      {activeThread.posts.map((post) => {
                        const revealKey = `${activeThread.id}:${post.floor}`;
                        const isCollapsed = post.hiddenBySystem && !revealedFloors[revealKey];
                        const cipherMatch = post.content.match(/[A-Za-z0-9_+/=-]{10,}/);
                        const copyableToken = cipherMatch ? cipherMatch[0] : null;

                        return (
                          <div key={post.floor} className={isMobileMode ? 'p-4' : 'p-5'}>
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular text-[#5D6D82] mb-2.5">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-[#1B2B42]">{post.floor}</span>
                                <span aria-hidden="true">·</span>
                                <span className="font-medium text-[#2A394E]">{post.author}</span>
                              </div>
                              <span>{post.time}</span>
                            </div>

                            {isCollapsed ? (
                              <div className="p-4 rounded-lg bg-[#FFF8EB] border border-[#EBD29D] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="flex items-start gap-2.5 text-xs text-[#6B4B16]">
                                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#A06B14]" />
                                  <span>{t.collapsedNotice}</span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleRevealFloor(activeThread.id, post.floor)}
                                  className={`inline-flex items-center justify-center gap-1.5 px-3.5 rounded-lg bg-[#1B2B42] text-white text-xs font-medium hover:bg-[#273E5F] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                    isMobileMode ? 'min-h-[44px] w-full sm:w-auto' : 'py-1.5'
                                  }`}
                                >
                                  <Archive className="w-3.5 h-3.5" />
                                  <span>{t.revealCacheBtn}</span>
                                </button>
                              </div>
                            ) : (
                              <div className="space-y-2.5">
                                <div
                                  className={`text-[#243142] flex items-start gap-2.5 ${
                                    isMobileMode ? 'text-[15px] leading-[1.75]' : 'text-sm leading-relaxed'
                                  }`}
                                >
                                  <MessageSquare className="w-4 h-4 text-[#8DA0B8] shrink-0 mt-1" />
                                  <p className="break-words min-w-0 whitespace-pre-line">{post.content}</p>
                                </div>

                                {post.floor === '1F' &&
                                  (activeThread.id === 'thread-2026-cult-shrine' ||
                                    activeThread.id === 'thread-2023-night-altar') && (
                                    <div className="mt-3 rounded-xl overflow-hidden border border-red-900/40 bg-[#110B0D]">
                                      <img
                                        src={IMAGES.cultAltar}
                                        alt={horrorCopy.threadCaption}
                                        className="w-full h-48 sm:h-64 object-cover animate-horror-flicker"
                                      />
                                      <div className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 bg-black/90 border-t border-red-950">
                                        <span className="text-xs text-red-200/80">
                                          {horrorCopy.threadCaption}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            triggerJumpscare({
                                              caption: horrorCopy.scareWhisper,
                                              durationMs: 1350,
                                            })
                                          }
                                          className="min-h-[38px] px-3 rounded-lg bg-red-900/80 hover:bg-red-800 text-xs font-semibold text-red-100 inline-flex items-center gap-1.5 cursor-pointer"
                                        >
                                          <Eye className="w-3.5 h-3.5" />
                                          <span>{horrorCopy.zoomShadowBtn}</span>
                                        </button>
                                      </div>
                                    </div>
                                  )}

                                {post.floor === '1F' &&
                                  activeThread.id === 'thread-2026-occult-club' && (
                                    <div className="mt-3 rounded-xl overflow-hidden border border-red-900/40 bg-[#140B0E] p-3.5 space-y-3">
                                      {!revealedHorrorAttachments[activeThread.id] ? (
                                        <button
                                          type="button"
                                          onClick={() => {
                                            soundFx.playHorrorSting();
                                            setRevealedHorrorAttachments((prev) => ({
                                              ...prev,
                                              [activeThread.id]: true,
                                            }));
                                            window.setTimeout(() => {
                                              triggerJumpscare({
                                                caption: horrorCopy.scareWhisper,
                                                durationMs: 1400,
                                              });
                                            }, 550);
                                          }}
                                          className="w-full min-h-[48px] px-4 py-2.5 rounded-lg bg-red-950/90 hover:bg-red-900 border border-red-500/40 text-xs font-semibold text-red-100 flex items-center justify-center gap-2 cursor-pointer transition-colors"
                                        >
                                          <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                                          <span>{horrorCopy.revealDmBtn}</span>
                                        </button>
                                      ) : (
                                        <div className="rounded-lg overflow-hidden border border-red-900/50 bg-black">
                                          <img
                                            src={IMAGES.cultAltar}
                                            alt={horrorCopy.threadCaption}
                                            className="w-full h-48 sm:h-64 object-cover"
                                          />
                                          <div className="px-3 py-2 text-xs text-red-300 bg-black/90">
                                            {horrorCopy.threadCaption}
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  )}

                                {isMobileMode && copyableToken && (
                                  <button
                                    type="button"
                                    onClick={() => handleCopyToken(revealKey, copyableToken)}
                                    className="min-h-[40px] px-3 rounded-lg border border-[#C5D1E0] bg-[#F8FAFC] text-xs font-mono-tabular font-medium text-[#1B2B42] inline-flex items-center gap-1.5 cursor-pointer"
                                  >
                                    {copiedTokenKey === revealKey ? (
                                      <>
                                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                                        <span>{t.copiedToken(copyableToken)}</span>
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-3.5 h-3.5" />
                                        <span>{t.copyToken(copyableToken)}</span>
                                      </>
                                    )}
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
