import { FormEvent, useMemo, useState } from 'react';
import {
  Archive,
  ArrowLeft,
  Check,
  ChevronRight,
  Code2,
  Copy,
  Eye,
  FileText,
  Search,
  X,
} from 'lucide-react';
import { getLocalizedArgData, IMAGES } from '../../data/argData';
import { UI_STRINGS } from '../../data/locales/uiStrings';
import { Language, NewsArticle, NewsCategoryKey } from '../../types/arg';
import { triggerJumpscare } from '../../utils/jumpscareBus';
import { soundFx } from '../../utils/soundFx';

const HORROR_NEWS_IDS = new Set(['news-cult-altar-2026', 'news-ritual-2025']);

const NEWS_HORROR_COPY: Record<
  Language,
  {
    photoCaption: string;
    inspectBtn: string;
    hideInspectBtn: string;
    scareWhisper: string;
  }
> = {
  'zh-Hant': {
    photoCaption: '警方及環衛人員於五號橋北側防風林涵洞深處拍攝之無面泥像祭壇與紅蠟燭證物照（03:30 現場閃光攝影）',
    inspectBtn: '點擊調閱警方「夜視增強」現場原圖（慎入）',
    hideInspectBtn: '關閉增強證物照',
    scareWhisper: '誰准你看神龕背面的——把名字交出來！',
  },
  'zh-Hans': {
    photoCaption: '警方及环卫人员于五号桥北侧防风林涵洞深处拍摄之无面泥像祭坛与红蜡烛证物照（03:30 现场闪光摄影）',
    inspectBtn: '点击调阅警方「夜视增强」现场原图（慎入）',
    hideInspectBtn: '关闭增强证物照',
    scareWhisper: '谁准你看神龛背面的——把名字交出来！',
  },
  en: {
    photoCaption: 'Police evidence flash photo recovered inside the Bridge #5 windbreak culvert showing the faceless mud idol and red candles (03:30 AM)',
    inspectBtn: 'Inspect Police "Night-Vision Enhanced" Crime Photo (Viewer Discretion)',
    hideInspectBtn: 'Hide Enhanced Evidence Photo',
    scareWhisper: 'WHO LET YOU LOOK BEHIND THE SHRINE—GIVE ME YOUR NAME!',
  },
};

interface NewsSiteViewProps {
  language: Language;
  isMobileMode: boolean;
}

type NewsMode = 'live_2026' | 'archive_search';
type YearFilter = 'all' | '2025' | '2024' | '2023' | '2022' | '2021' | '2020' | '2019' | '2018';

function matchesNewsQuery(article: NewsArticle, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  if (article.title.toLowerCase().includes(q)) return true;
  if (article.summary.toLowerCase().includes(q)) return true;
  if (article.category.toLowerCase().includes(q)) return true;
  if (article.author.toLowerCase().includes(q)) return true;
  if (String(article.year).includes(q)) return true;
  if (article.keywords?.some((kw) => kw.toLowerCase().includes(q))) return true;
  return article.paragraphs.some((p) => p.toLowerCase().includes(q));
}

export function NewsSiteView({ language, isMobileMode }: NewsSiteViewProps) {
  const t = UI_STRINGS[language].news;
  const { newsArticles } = getLocalizedArgData(language);

  const [mode, setMode] = useState<NewsMode>('live_2026');
  const [selectedCategory, setSelectedCategory] = useState<'all' | NewsCategoryKey>('all');
  const [liveSearchQuery, setLiveSearchQuery] = useState('');
  const [mobileSubView, setMobileSubView] = useState<'list' | 'detail'>('list');

  // Historical Archive Search State
  const [archiveInput, setArchiveInput] = useState('');
  const [archiveYearInput, setArchiveYearInput] = useState<YearFilter>('all');
  const [appliedArchiveQuery, setAppliedArchiveQuery] = useState('');
  const [appliedArchiveYear, setAppliedArchiveYear] = useState<YearFilter>('all');
  const [hasSearchedArchive, setHasSearchedArchive] = useState(false);
  const [archiveError, setArchiveError] = useState('');

  const [selectedId, setSelectedId] = useState<string>('news-flood-2026');
  const [showSource, setShowSource] = useState(false);
  const [copiedHex, setCopiedHex] = useState(false);
  const [enhancedPhotoOpen, setEnhancedPhotoOpen] = useState(false);
  const horrorCopy = NEWS_HORROR_COPY[language];

  const liveArticles = useMemo(() => {
    const q = liveSearchQuery.trim().toLowerCase();
    return newsArticles.filter((article) => {
      if (article.year !== 2026) return false;
      const catMatch = selectedCategory === 'all' || article.categoryKey === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return matchesNewsQuery(article, q);
    });
  }, [selectedCategory, liveSearchQuery, newsArticles]);

  const archiveArticles = useMemo(() => {
    if (!hasSearchedArchive) return [];
    return newsArticles.filter((article) => {
      if (article.year >= 2026) return false;
      if (appliedArchiveYear !== 'all' && String(article.year) !== appliedArchiveYear) {
        return false;
      }
      return matchesNewsQuery(article, appliedArchiveQuery);
    });
  }, [hasSearchedArchive, appliedArchiveYear, appliedArchiveQuery, newsArticles]);

  const displayedArticles = mode === 'live_2026' ? liveArticles : archiveArticles;

  const activeArticle: NewsArticle | null =
    displayedArticles.find((a) => a.id === selectedId) ?? displayedArticles[0] ?? null;

  const handleSwitchMode = (nextMode: NewsMode) => {
    soundFx.playClick();
    setMode(nextMode);
    setMobileSubView('list');
    setShowSource(false);
    setArchiveError('');
    if (nextMode === 'live_2026') {
      const first2026 = newsArticles.find((a) => a.year === 2026);
      if (first2026) setSelectedId(first2026.id);
    } else if (archiveArticles[0]) {
      setSelectedId(archiveArticles[0].id);
    }
  };

  const runArchiveFilter = (nextQuery: string, nextYear: YearFilter) => {
    setArchiveError('');
    setShowSource(false);
    setAppliedArchiveQuery(nextQuery);
    setAppliedArchiveYear(nextYear);
    setHasSearchedArchive(true);
    setMobileSubView('list');

    const nextMatches = newsArticles.filter((article) => {
      if (article.year >= 2026) return false;
      if (nextYear !== 'all' && String(article.year) !== nextYear) return false;
      return matchesNewsQuery(article, nextQuery);
    });
    if (nextMatches[0]) {
      setSelectedId(nextMatches[0].id);
    }
  };

  const handleArchiveSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = archiveInput.trim();
    const hasCjk = /[\u4e00-\u9fff]/.test(trimmed);

    if (!trimmed && archiveYearInput === 'all') {
      soundFx.playError();
      setArchiveError(t.errEmpty);
      setHasSearchedArchive(false);
      return;
    }
    if (trimmed && !hasCjk && trimmed.length < 2) {
      soundFx.playError();
      setArchiveError(t.errShort);
      setHasSearchedArchive(false);
      return;
    }

    soundFx.playClick();
    runArchiveFilter(trimmed, archiveYearInput);
  };

  const handleSelectArticle = (id: string) => {
    if (HORROR_NEWS_IDS.has(id)) {
      soundFx.playHorrorSting();
    } else {
      soundFx.playClick();
    }
    setSelectedId(id);
    setShowSource(false);
    setEnhancedPhotoOpen(false);
    if (isMobileMode) {
      setMobileSubView('detail');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleCopyHex = () => {
    if (!activeArticle?.htmlSource) return;
    const match = activeArticle.htmlSource.match(/student-ref-hex"\s+content="([^"]+)"/);
    const textToCopy = match ? match[1] : activeArticle.htmlSource || '';
    if (!textToCopy) return;
    navigator.clipboard?.writeText(textToCopy).catch(() => {});
    soundFx.playClick();
    setCopiedHex(true);
    setTimeout(() => setCopiedHex(false), 1800);
  };

  const showList = !isMobileMode || mobileSubView === 'list';
  const showDetail = !isMobileMode || mobileSubView === 'detail';

  return (
    <div className="bg-[#F6F4EF] text-[#1D232A] min-h-[calc(100vh-140px)]">
      {/* Newspaper Masthead */}
      <div className="border-b-2 border-[#1D232A] bg-[#FCFBF8]">
        <div
          className={`mx-auto ${
            isMobileMode ? 'max-w-2xl px-4 py-4' : 'max-w-6xl px-4 sm:px-6 py-5'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#D8D3C8] pb-3.5">
            <div>
              <div className="text-[11px] tracking-[0.18em] text-[#6B655B] font-mono-tabular uppercase">
                {t.mastheadSub}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#14181D] mt-1">
                {t.mastheadTitle}
              </h2>
            </div>

            <div className={isMobileMode ? 'grid grid-cols-2 gap-2' : 'flex flex-wrap items-center gap-2'}>
              <button
                type="button"
                onClick={() => handleSwitchMode('live_2026')}
                className={`text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMobileMode ? 'min-h-[44px] px-3' : 'px-3.5 py-1.5 rounded'
                } ${
                  mode === 'live_2026'
                    ? 'bg-[#1D232A] text-[#F6F4EF] border-[#1D232A]'
                    : 'bg-white text-[#4C473F] border-[#D4CFC3] hover:bg-[#EAE5DC]'
                }`}
              >
                {t.modeLive}
              </button>
              <button
                type="button"
                onClick={() => handleSwitchMode('archive_search')}
                className={`inline-flex items-center justify-center gap-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMobileMode ? 'min-h-[44px] px-3' : 'px-3.5 py-1.5 rounded'
                } ${
                  mode === 'archive_search'
                    ? 'bg-[#8C3B2B] text-white border-[#8C3B2B]'
                    : 'bg-white text-[#4C473F] border-[#D4CFC3] hover:bg-[#EAE5DC]'
                }`}
              >
                <Archive className="w-3.5 h-3.5" />
                <span>{t.modeArchive}</span>
              </button>
            </div>
          </div>

          {showList && mode === 'live_2026' && (
            <div className="pt-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <nav
                aria-label={t.categoryAria}
                className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
              >
                {t.categories.map((cat) => {
                  const isActive = selectedCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedCategory(cat.key);
                      }}
                      className={`text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isMobileMode ? 'min-h-[40px] px-3.5' : 'px-3 py-1.5 rounded'
                      } ${
                        isActive
                          ? 'bg-[#1D232A] text-[#F6F4EF]'
                          : 'text-[#4C473F] bg-white/60 hover:bg-[#EAE5DC]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </nav>

              <div className="relative w-full md:w-64">
                <Search className="w-3.5 h-3.5 text-[#756E63] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={liveSearchQuery}
                  onChange={(e) => setLiveSearchQuery(e.target.value)}
                  placeholder={t.liveSearchPlaceholder}
                  className={`w-full pl-8 pr-3 bg-white border border-[#D4CFC3] rounded-lg text-[#1D232A] placeholder:text-[#8E877C] focus:outline-none focus:border-[#1D232A] ${
                    isMobileMode ? 'min-h-[44px] text-base' : 'py-1.5 text-xs rounded'
                  }`}
                />
              </div>
            </div>
          )}

          {showList && mode === 'archive_search' && (
            <div className="pt-4 space-y-2.5">
              <form onSubmit={handleArchiveSubmit} className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#756E63] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={archiveInput}
                    onChange={(e) => {
                      setArchiveInput(e.target.value);
                      if (archiveError) setArchiveError('');
                    }}
                    placeholder={t.archiveSearchPlaceholder}
                    className={`w-full pl-9 pr-3 bg-white border border-[#D4CFC3] rounded-lg text-[#1D232A] placeholder:text-[#8E877C] focus:outline-none focus:border-[#1D232A] ${
                      isMobileMode ? 'min-h-[46px] text-base' : 'py-2 text-sm rounded'
                    }`}
                  />
                </div>
                <select
                  value={archiveYearInput}
                  onChange={(e) => {
                    const nextYear = e.target.value as YearFilter;
                    setArchiveYearInput(nextYear);
                    if (archiveError) setArchiveError('');
                    const trimmed = archiveInput.trim();
                    const hasCjk = /[\u4e00-\u9fff]/.test(trimmed);
                    if (nextYear !== 'all') {
                      if (!trimmed || hasCjk || trimmed.length >= 2) {
                        soundFx.playClick();
                        runArchiveFilter(trimmed, nextYear);
                      }
                    } else if (!trimmed) {
                      setAppliedArchiveYear('all');
                      setAppliedArchiveQuery('');
                      setHasSearchedArchive(false);
                    } else if (hasCjk || trimmed.length >= 2) {
                      soundFx.playClick();
                      runArchiveFilter(trimmed, 'all');
                    }
                  }}
                  aria-label={t.archiveYearAria}
                  className={`px-3 bg-white border border-[#D4CFC3] rounded-lg text-[#1D232A] focus:outline-none focus:border-[#1D232A] ${
                    isMobileMode ? 'min-h-[46px] text-base' : 'py-2 text-sm rounded'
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
                  className={`px-4 rounded-lg bg-[#8C3B2B] text-white text-sm font-semibold hover:bg-[#753022] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isMobileMode ? 'min-h-[48px]' : 'py-2 rounded'
                  }`}
                >
                  {t.archiveSearchBtn}
                </button>
              </form>
              {archiveError && <p className="text-xs text-red-700">{archiveError}</p>}
            </div>
          )}
        </div>
      </div>

      {/* Body */}
      {mode === 'archive_search' && !hasSearchedArchive ? (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <div className="bg-white border border-[#DED9CE] rounded-xl p-6 sm:p-8 text-center space-y-2 shadow-sm">
            <h3 className="font-display text-lg font-bold text-[#14181D]">
              {t.archiveIntroTitle}
            </h3>
            <p className="text-sm text-[#5B554C] leading-relaxed max-w-xl mx-auto">
              {t.archiveIntroDesc}
            </p>
          </div>
        </div>
      ) : mode === 'archive_search' && displayedArticles.length === 0 ? (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <div className="bg-white border border-[#DED9CE] rounded-xl p-6 sm:p-8 text-center text-sm text-[#5B554C] shadow-sm">
            {t.archiveNoResults(appliedArchiveQuery || appliedArchiveYear)}
          </div>
        </div>
      ) : (
        <div
          className={`mx-auto ${
            isMobileMode
              ? 'max-w-2xl px-3 py-4 space-y-4'
              : 'max-w-6xl px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6'
          }`}
        >
          {/* Article Index */}
          {showList && (
            <aside className={isMobileMode ? 'space-y-3' : 'lg:col-span-4 space-y-3'}>
              <div className="text-xs font-semibold text-[#5E584E] pb-1.5 border-b border-[#D8D3C8] flex items-center justify-between">
                <span>{mode === 'live_2026' ? t.listHeaderLive : t.listHeaderArchive}</span>
                <span className="font-mono-tabular text-[#7A7367]">
                  {t.articleCount(displayedArticles.length)}
                </span>
              </div>

              {displayedArticles.length === 0 ? (
                <div className="p-4 bg-white border border-[#DED9CE] rounded-xl text-xs text-[#6B655B]">
                  {t.liveEmpty}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {displayedArticles.map((article) => {
                    const isSelected = !isMobileMode && activeArticle?.id === article.id;
                    return (
                      <button
                        key={article.id}
                        type="button"
                        onClick={() => handleSelectArticle(article.id)}
                        className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                          isSelected
                            ? 'bg-white border-[#1D232A] shadow-sm'
                            : 'bg-[#FCFBF8] border-[#DFDBD0] hover:border-[#ABA497] active:bg-white'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 text-[11px] font-mono-tabular text-[#6F685D] mb-1">
                            <span className="font-semibold text-[#8C3B2B]">{article.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.date}</span>
                          </div>
                          <h3
                            className={`font-display font-bold text-[#191E24] leading-snug ${
                              isMobileMode ? 'text-base' : 'text-sm'
                            }`}
                          >
                            {article.title}
                          </h3>
                          <p className="text-xs text-[#5B554C] mt-1.5 line-clamp-2 leading-relaxed">
                            {article.summary}
                          </p>
                        </div>
                        {isMobileMode && (
                          <ChevronRight className="w-5 h-5 text-[#8D8579] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </aside>
          )}

          {/* Full Article Reader */}
          {showDetail && activeArticle && (
            <div className={isMobileMode ? 'space-y-3' : 'lg:col-span-8'}>
              {isMobileMode && (
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setMobileSubView('list');
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }}
                  className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#C9C3B6] text-sm font-semibold text-[#1D232A] inline-flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.backToList}</span>
                </button>
              )}

              <article className="bg-white border border-[#DED9CE] rounded-xl p-5 sm:p-8 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E7E2D8]">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B655B] font-mono-tabular">
                    <span className="font-semibold text-[#8C3B2B]">{activeArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t.publishedPrefix}
                      {activeArticle.date}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t.sourcePrefix}
                      {activeArticle.author}
                    </span>
                  </div>

                  {activeArticle.htmlSource && (
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        setShowSource((prev) => !prev);
                      }}
                      className={`inline-flex items-center justify-center gap-1.5 px-3.5 rounded-lg border border-[#C9C3B6] bg-[#F6F4EF] text-xs font-medium text-[#2A3139] hover:bg-[#EAE5DC] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isMobileMode ? 'min-h-[44px] w-full sm:w-auto' : 'py-1.5 rounded'
                      }`}
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>{showSource ? t.hideSourceBtn : t.viewSourceBtn}</span>
                    </button>
                  )}
                </div>

                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14181D] leading-snug mt-5 text-balance">
                  {activeArticle.title}
                </h1>

                {activeArticle.hasRedactedNotice && (
                  <div className="mt-4 p-3.5 rounded-lg bg-[#FDF7ED] border border-[#E7CFA2] text-xs text-[#6B4A16] flex items-start gap-2.5">
                    <FileText className="w-4 h-4 shrink-0 mt-0.5 text-[#9B6615]" />
                    <span>{t.redactedBanner}</span>
                  </div>
                )}

                <div
                  className={`mt-6 space-y-4 text-[#282F37] leading-[1.85] ${
                    isMobileMode ? 'text-base' : 'text-[15px]'
                  }`}
                >
                  {activeArticle.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {HORROR_NEWS_IDS.has(activeArticle.id) && (
                  <div className="mt-6 rounded-xl border border-red-900/35 bg-[#120B0D] text-[#EAE2E0] overflow-hidden">
                    <div className="relative bg-black overflow-hidden">
                      <img
                        src={IMAGES.cultAltar}
                        alt={horrorCopy.photoCaption}
                        className="w-full h-52 sm:h-72 object-cover animate-horror-flicker"
                      />
                      <div className="px-4 py-2.5 bg-black/85 border-t border-red-950 text-xs text-red-200/85 leading-relaxed">
                        {horrorCopy.photoCaption}
                      </div>
                    </div>

                    <div className="p-3.5 bg-[#190F12] border-t border-red-950/70 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const next = !enhancedPhotoOpen;
                          setEnhancedPhotoOpen(next);
                          if (next) {
                            soundFx.playHorrorSting();
                            window.setTimeout(() => {
                              triggerJumpscare({
                                caption: horrorCopy.scareWhisper,
                                durationMs: 1350,
                              });
                            }, 420);
                          } else {
                            soundFx.playClick();
                          }
                        }}
                        className="min-h-[44px] px-4 rounded-lg bg-red-900/75 hover:bg-red-800 border border-red-500/40 text-xs font-semibold text-red-100 inline-flex items-center gap-2 cursor-pointer transition-colors"
                      >
                        <Eye className="w-4 h-4 shrink-0" />
                        <span>
                          {enhancedPhotoOpen ? horrorCopy.hideInspectBtn : horrorCopy.inspectBtn}
                        </span>
                      </button>
                    </div>
                  </div>
                )}

                {/* HTML Source Code Inspector */}
                {showSource && activeArticle.htmlSource && (
                  <div className="mt-7 rounded-xl border border-[#2C3440] bg-[#131820] text-[#DCE2EC] overflow-hidden">
                    <div className="px-4 py-2.5 bg-[#1B222D] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-mono-tabular text-[#9FB0C7]">
                        view-source:{activeArticle.id}.html
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyHex}
                          className={`inline-flex items-center gap-1.5 px-3 rounded-lg bg-[#273140] hover:bg-[#323F52] text-xs text-[#EAE6DF] transition-colors cursor-pointer ${
                            isMobileMode ? 'min-h-[40px]' : 'py-1'
                          }`}
                        >
                          {copiedHex ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span>{t.copiedHexBtn}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>{t.copyHexBtn}</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowSource(false)}
                          aria-label={t.closeSourceAria}
                          className="min-h-[40px] min-w-[40px] flex items-center justify-center text-[#9FB0C7] hover:text-white cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <pre className="p-4 text-xs font-mono-tabular leading-relaxed overflow-x-auto text-[#C8D3E3]">
                      <code>{activeArticle.htmlSource}</code>
                    </pre>
                  </div>
                )}
              </article>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
