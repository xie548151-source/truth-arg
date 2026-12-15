import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ClipboardCheck,
  Globe,
  GraduationCap,
  Lock,
  Mail,
  MessageSquare,
  Moon,
  Newspaper,
} from 'lucide-react';
import { CaseProgressDrawer } from './components/CaseProgressDrawer';
import { DeviceSelectPrompt } from './components/DeviceSelectPrompt';
import { EndingView } from './components/EndingView';
import { JumpscareOverlay } from './components/JumpscareOverlay';
import { TitleBriefing } from './components/TitleBriefing';
import { DreamTerminalView } from './components/sites/DreamTerminalView';
import { NewsSiteView } from './components/sites/NewsSiteView';
import { SchoolForumView } from './components/sites/SchoolForumView';
import { SchoolMisView } from './components/sites/SchoolMisView';
import { WebMailView } from './components/sites/WebMailView';
import { getLocalizedArgData, SITE_URLS } from './data/argData';
import { ENDING_ORDER } from './data/endingsData';
import { UI_STRINGS } from './data/locales/uiStrings';
import { ArgSaveState, DeviceMode, EndingId, Language, SiteId } from './types/arg';
import { soundFx } from './utils/soundFx';

const STORAGE_KEY = 'truth_7days_realistic_v1';

const SITE_TAB_ICONS: { id: SiteId; icon: typeof Newspaper }[] = [
  { id: 'forum', icon: MessageSquare },
  { id: 'news', icon: Newspaper },
  { id: 'email', icon: Mail },
  { id: 'mis', icon: GraduationCap },
  { id: 'dream_shell', icon: Moon },
];

function createDefaultState(): ArgSaveState {
  return {
    phase: 'TITLE_MENU',
    deviceMode: null,
    language: 'zh-Hant',
    currentDay: 1,
    solvedDays: [],
    bbsSecretUnlocked: false,
    emailVaultUnlocked: false,
    oldEmailUnlocked: false,
    misLoggedIn: false,
    misAuditUnlocked: false,
    discoveredClues: [],
    playerNotes: '',
    hintsUsed: 0,
    startedAt: Date.now(),
    completedAt: null,
    selectedEndingId: null,
    unlockedEndings: [],
    soundEnabled: true,
  };
}

function isEndingId(val: unknown): val is EndingId {
  return typeof val === 'string' && (ENDING_ORDER as string[]).includes(val);
}

function loadSavedState(): ArgSaveState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<ArgSaveState>;
    const defaults = createDefaultState();
    const solved = Array.isArray(parsed.solvedDays) ? parsed.solvedDays : [];
    const totalDays = 7;
    const maxDay = Math.min(totalDays, solved.length + 1);
    const savedDeviceMode: DeviceMode | null =
      parsed.deviceMode === 'mobile' || parsed.deviceMode === 'desktop'
        ? parsed.deviceMode
        : null;
    const savedLanguage: Language =
      parsed.language === 'zh-Hans' || parsed.language === 'en' || parsed.language === 'zh-Hant'
        ? parsed.language
        : 'zh-Hant';
    const savedUnlockedEndings = Array.isArray(parsed.unlockedEndings)
      ? parsed.unlockedEndings.filter(isEndingId)
      : [];
    const savedSelectedEndingId = isEndingId(parsed.selectedEndingId)
      ? parsed.selectedEndingId
      : null;
    return {
      ...defaults,
      ...parsed,
      deviceMode: savedDeviceMode,
      language: savedLanguage,
      solvedDays: solved,
      currentDay:
        typeof parsed.currentDay === 'number' && parsed.currentDay >= 1 && parsed.currentDay <= maxDay
          ? parsed.currentDay
          : maxDay,
      discoveredClues: Array.isArray(parsed.discoveredClues) ? parsed.discoveredClues : [],
      selectedEndingId: savedSelectedEndingId,
      unlockedEndings: savedUnlockedEndings,
    };
  } catch {
    return createDefaultState();
  }
}

export default function App() {
  const [state, setState] = useState<ArgSaveState>(() => loadSavedState());
  const [activeSite, setActiveSite] = useState<SiteId>('forum');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const t = UI_STRINGS[state.language];
  const { dayObjectives } = getLocalizedArgData(state.language);

  useEffect(() => {
    document.documentElement.lang = state.language;
    document.title = t.gameTitle;
  }, [state.language, t.gameTitle]);

  useEffect(() => {
    soundFx.setEnabled(state.soundEnabled);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const maxUnlockedDay = Math.min(dayObjectives.length, state.solvedDays.length + 1);
  const currentObjective =
    dayObjectives.find((d) => d.day === state.currentDay) ?? dayObjectives[0];
  const hasSavedProgress =
    state.solvedDays.length > 0 ||
    state.playerNotes.trim().length > 0 ||
    state.bbsSecretUnlocked ||
    state.emailVaultUnlocked ||
    state.oldEmailUnlocked ||
    state.misLoggedIn;

  const handleSelectDeviceMode = (mode: DeviceMode) => {
    setState((prev) => ({ ...prev, deviceMode: mode }));
  };

  const handleSelectLanguage = (lang: Language) => {
    setState((prev) => ({ ...prev, language: lang }));
  };

  const handleStartNew = () => {
    soundFx.playClick();
    const fresh = createDefaultState();
    fresh.phase = 'PLAYING';
    fresh.soundEnabled = state.soundEnabled;
    fresh.deviceMode = state.deviceMode;
    fresh.language = state.language;
    setState(fresh);
    setActiveSite('forum');
    setDrawerOpen(false);
  };

  const handleContinue = () => {
    soundFx.playClick();
    setState((prev) => ({
      ...prev,
      phase: prev.solvedDays.length === dayObjectives.length && prev.completedAt ? 'ENDING' : 'PLAYING',
    }));
  };

  const handleSolveDay = (day: number) => {
    const obj = dayObjectives.find((d) => d.day === day);
    if (!obj) return;
    const locale =
      state.language === 'en' ? 'en-US' : state.language === 'zh-Hans' ? 'zh-CN' : 'zh-TW';
    const nowTime = new Date().toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit',
    });

    setState((prev) => {
      if (prev.solvedDays.includes(day)) return prev;
      const nextSolved = [...prev.solvedDays, day].sort((a, b) => a - b);
      const isFinal = nextSolved.length === dayObjectives.length;
      const nextClues = [
        ...prev.discoveredClues,
        {
          day,
          title: obj.title,
          text: obj.solvedClueSummary,
          discoveredAt: nowTime,
        },
      ];
      return {
        ...prev,
        solvedDays: nextSolved,
        discoveredClues: nextClues,
        completedAt: isFinal ? Date.now() : prev.completedAt,
      };
    });
  };

  const handleGoToNextDay = () => {
    setState((prev) => {
      const nextDay = Math.min(dayObjectives.length, prev.currentDay + 1);
      return { ...prev, currentDay: nextDay };
    });
    setActiveSite('dream_shell');
    setDrawerOpen(false);
  };

  const handleEnterEnding = () => {
    soundFx.playSuccess();
    setDrawerOpen(false);
    setState((prev) => ({
      ...prev,
      phase: 'ENDING',
      completedAt: prev.completedAt ?? Date.now(),
    }));
  };

  const handleResolveEnding = (endingId: EndingId) => {
    setState((prev) => ({
      ...prev,
      selectedEndingId: endingId,
      unlockedEndings: prev.unlockedEndings.includes(endingId)
        ? prev.unlockedEndings
        : [...prev.unlockedEndings, endingId],
    }));
  };

  const handleRetryFinalNight = () => {
    setState((prev) => ({
      ...prev,
      selectedEndingId: null,
    }));
  };

  const handleSelectUnlockedEnding = (endingId: EndingId) => {
    setState((prev) => ({
      ...prev,
      selectedEndingId: prev.unlockedEndings.includes(endingId) ? endingId : prev.selectedEndingId,
    }));
  };

  const handleResetProgress = () => {
    soundFx.playClick();
    const fresh = createDefaultState();
    fresh.soundEnabled = state.soundEnabled;
    fresh.deviceMode = state.deviceMode;
    fresh.language = state.language;
    setState(fresh);
    setActiveSite('forum');
    setDrawerOpen(false);
  };

  const handleSwitchSite = (siteId: SiteId) => {
    soundFx.playClick();
    setActiveSite(siteId);
    if (state.deviceMode === 'mobile') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  // Ask player whether they are using Desktop or Mobile first (with Language choice)
  if (state.deviceMode === null) {
    return (
      <DeviceSelectPrompt
        language={state.language}
        hasSavedProgress={hasSavedProgress}
        onSelectLanguage={handleSelectLanguage}
        onSelectDevice={handleSelectDeviceMode}
      />
    );
  }

  const deviceMode: DeviceMode = state.deviceMode;
  const isMobileMode = deviceMode === 'mobile';

  if (state.phase === 'TITLE_MENU') {
    return (
      <TitleBriefing
        language={state.language}
        deviceMode={deviceMode}
        hasSavedProgress={hasSavedProgress}
        solvedCount={state.solvedDays.length}
        currentDay={state.currentDay}
        totalDays={dayObjectives.length}
        onStartNew={handleStartNew}
        onContinue={handleContinue}
        onSwitchDeviceMode={handleSelectDeviceMode}
        onSwitchLanguage={handleSelectLanguage}
      />
    );
  }

  if (state.phase === 'ENDING') {
    const elapsedSeconds = Math.max(
      1,
      Math.round(((state.completedAt ?? Date.now()) - state.startedAt) / 1000)
    );
    return (
      <>
        <EndingView
          language={state.language}
          isMobileMode={isMobileMode}
          elapsedSeconds={elapsedSeconds}
          hintsUsed={state.hintsUsed}
          solvedCount={state.solvedDays.length}
          selectedEndingId={state.selectedEndingId}
          unlockedEndings={state.unlockedEndings}
          onResolveEnding={handleResolveEnding}
          onRetryFinalNight={handleRetryFinalNight}
          onSelectUnlockedEnding={handleSelectUnlockedEnding}
          onRestart={handleStartNew}
          onBackToDays={() => {
            soundFx.playClick();
            setState((prev) => ({ ...prev, phase: 'PLAYING' }));
          }}
          onSwitchLanguage={handleSelectLanguage}
        />
        <JumpscareOverlay />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0D11] text-[#EAE6DF] flex flex-col">
      {isMobileMode ? (
        <>
          {/* Compact Mobile Sticky Header (48px total, <= 15% aggregate with 56px bottom nav) */}
          <header className="sticky top-0 z-30 bg-[#0F131A]/95 backdrop-blur-md border-b border-white/10">
            <div className="max-w-2xl mx-auto px-3 h-12 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setState((prev) => ({ ...prev, phase: 'TITLE_MENU' }));
                }}
                className="min-h-[44px] px-1.5 inline-flex items-center gap-2 text-left whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-display text-lg font-bold tracking-tight text-[#F5F2EC]">
                  {t.gameTitle}
                </span>
                <span className="text-xs font-mono-tabular text-amber-400">
                  {currentObjective.code}
                </span>
              </button>

              {state.solvedDays.length === dayObjectives.length ? (
                <button
                  type="button"
                  onClick={handleEnterEnding}
                  className="min-h-[40px] px-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.shell.goEnding}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setDrawerOpen(true);
                  }}
                  className="min-h-[40px] px-3.5 rounded-lg bg-amber-500 text-[#0B0D11] text-xs font-semibold hover:bg-amber-400 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.shell.mobileAnswersBtn(state.currentDay)}</span>
                </button>
              )}
            </div>
          </header>

          {/* Non-sticky Mobile Objective & URL Strip */}
          <div className="bg-[#151A24] border-b border-white/5 px-3 py-2.5">
            <div className="max-w-2xl mx-auto space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] font-mono-tabular text-[#9AA5B8]">
                {activeSite === 'dream_shell' ? (
                  <Globe className="w-3 h-3 text-amber-400 shrink-0" />
                ) : (
                  <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                )}
                <span className="truncate">{SITE_URLS[activeSite]}</span>
              </div>
              <p className="text-xs text-[#D5DAE4] leading-snug">
                <span className="text-amber-400 font-semibold mr-1.5">
                  {t.shell.todayGoalLabel}
                </span>
                {currentObjective.objectiveSummary}
              </p>
            </div>
          </div>
        </>
      ) : (
        /* Desktop Strict 3-Zone Top Navigation Header */
        <header className="bg-[#0F131A] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
            {/* Zone 1: Brand */}
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setState((prev) => ({ ...prev, phase: 'TITLE_MENU' }));
              }}
              className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="font-display text-lg font-bold tracking-tight text-[#F5F2EC]">
                {t.gameTitle}
              </span>
              <span className="hidden sm:inline text-xs font-mono-tabular text-[#8E96A5]">
                {currentObjective.code}
              </span>
            </button>

            {/* Zone 2: 5 Realistic Website Tabs */}
            <nav
              aria-label={t.shell.navAria}
              className="flex items-center gap-1 overflow-x-auto no-scrollbar"
            >
              {SITE_TAB_ICONS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeSite === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSwitchSite(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#222938] text-[#F5F2EC] border border-white/15'
                        : 'text-[#A0A8B6] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.shell.siteTabs[tab.id].label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action CTA */}
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setDrawerOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-amber-500 text-[#0B0D11] text-xs font-semibold hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{t.shell.desktopDrawerBtn(state.currentDay)}</span>
            </button>
          </div>

          {/* Simulated Browser URL & Day Verification Strip */}
          <div className="bg-[#151A24] border-t border-white/5 px-4 sm:px-6 py-2">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 bg-[#0B0E14] border border-white/10 rounded px-3 py-1.5 text-xs font-mono-tabular text-[#B6C0D0] flex-1 max-w-xl">
                {activeSite === 'dream_shell' ? (
                  <Globe className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                ) : (
                  <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                )}
                <span className="truncate">{SITE_URLS[activeSite]}</span>
              </div>

              <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 text-xs">
                <span className="text-[#B8BFCC]">
                  <strong className="text-amber-400 font-mono-tabular mr-1.5">
                    {currentObjective.code}
                  </strong>
                  {currentObjective.objectiveSummary}
                </span>
                {state.solvedDays.length === dayObjectives.length ? (
                  <button
                    type="button"
                    onClick={handleEnterEnding}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{t.shell.goEnding}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      setDrawerOpen(true);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded border border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{t.shell.enterDayAnswerBtn(state.currentDay)}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Active Website Viewport */}
      <main className={`flex-1 ${isMobileMode ? 'pb-20' : ''}`}>
        {activeSite === 'news' && (
          <NewsSiteView language={state.language} isMobileMode={isMobileMode} />
        )}
        {activeSite === 'forum' && (
          <SchoolForumView
            language={state.language}
            isMobileMode={isMobileMode}
            bbsSecretUnlocked={state.bbsSecretUnlocked}
            onUnlockSecretBoard={() =>
              setState((prev) => ({ ...prev, bbsSecretUnlocked: true }))
            }
          />
        )}
        {activeSite === 'email' && (
          <WebMailView
            language={state.language}
            isMobileMode={isMobileMode}
            emailVaultUnlocked={state.emailVaultUnlocked}
            oldEmailUnlocked={state.oldEmailUnlocked}
            onUnlockVault={() =>
              setState((prev) => ({ ...prev, emailVaultUnlocked: true }))
            }
            onUnlockOldEmail={() =>
              setState((prev) => ({ ...prev, oldEmailUnlocked: true }))
            }
          />
        )}
        {activeSite === 'mis' && (
          <SchoolMisView
            language={state.language}
            isMobileMode={isMobileMode}
            misLoggedIn={state.misLoggedIn}
            misAuditUnlocked={state.misAuditUnlocked}
            onLoginSuccess={() =>
              setState((prev) => ({ ...prev, misLoggedIn: true }))
            }
            onUnlockAudit={() =>
              setState((prev) => ({ ...prev, misAuditUnlocked: true }))
            }
          />
        )}
        {activeSite === 'dream_shell' && (
          <DreamTerminalView
            language={state.language}
            isMobileMode={isMobileMode}
            maxUnlockedDay={maxUnlockedDay}
          />
        )}
      </main>

      {/* Fixed Mobile Bottom Tab Bar (Thumb Zone Anchor) */}
      {isMobileMode && (
        <nav
          aria-label={t.shell.mobileNavAria}
          className="fixed bottom-0 left-0 right-0 z-40 bg-[#0F131A]/95 backdrop-blur-md border-t border-white/10 pb-safe"
        >
          <div className="max-w-2xl mx-auto grid grid-cols-5 items-center h-14">
            {SITE_TAB_ICONS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSite === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSwitchSite(tab.id)}
                  className={`relative h-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-amber-400' : 'text-[#9DA5B4] active:text-white'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-3 right-3 h-0.5 bg-amber-400 rounded-b"
                    />
                  )}
                  <Icon className="w-5 h-5 shrink-0" />
                  <span className="text-[11px] font-medium tracking-tight leading-none mt-0.5">
                    {t.shell.siteTabs[tab.id].shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      <CaseProgressDrawer
        isOpen={drawerOpen}
        isMobileMode={isMobileMode}
        deviceMode={deviceMode}
        language={state.language}
        onClose={() => setDrawerOpen(false)}
        activeDay={state.currentDay}
        maxUnlockedDay={maxUnlockedDay}
        solvedDays={state.solvedDays}
        discoveredClues={state.discoveredClues}
        playerNotes={state.playerNotes}
        soundEnabled={state.soundEnabled}
        hintsUsed={state.hintsUsed}
        onSelectDay={(day) =>
          setState((prev) => ({ ...prev, currentDay: day }))
        }
        onSolveDay={handleSolveDay}
        onGoToNextDay={handleGoToNextDay}
        onEnterEnding={handleEnterEnding}
        onNotesChange={(notes) =>
          setState((prev) => ({ ...prev, playerNotes: notes }))
        }
        onUseHint={() =>
          setState((prev) => ({ ...prev, hintsUsed: prev.hintsUsed + 1 }))
        }
        onToggleSound={() =>
          setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
        }
        onSwitchDeviceMode={handleSelectDeviceMode}
        onSwitchLanguage={handleSelectLanguage}
        onResetProgress={handleResetProgress}
      />
      <JumpscareOverlay />
    </div>
  );
}
