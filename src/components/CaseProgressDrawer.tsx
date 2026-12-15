import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  HelpCircle,
  Lock,
  Monitor,
  NotebookPen,
  RotateCcw,
  Smartphone,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { getLocalizedArgData } from '../data/argData';
import { LANGUAGE_OPTIONS, UI_STRINGS } from '../data/locales/uiStrings';
import { DeviceMode, DiscoveredClue, Language } from '../types/arg';
import { verifyAnswerHash } from '../utils/cryptoVerify';
import { soundFx } from '../utils/soundFx';

interface CaseProgressDrawerProps {
  isOpen: boolean;
  isMobileMode: boolean;
  deviceMode: DeviceMode;
  language: Language;
  onClose: () => void;
  activeDay: number;
  maxUnlockedDay: number;
  solvedDays: number[];
  discoveredClues: DiscoveredClue[];
  playerNotes: string;
  soundEnabled: boolean;
  hintsUsed: number;
  onSelectDay: (day: number) => void;
  onSolveDay: (day: number) => void;
  onGoToNextDay: () => void;
  onEnterEnding: () => void;
  onNotesChange: (notes: string) => void;
  onUseHint: () => void;
  onToggleSound: () => void;
  onSwitchDeviceMode: (mode: DeviceMode) => void;
  onSwitchLanguage: (lang: Language) => void;
  onResetProgress: () => void;
}

export function CaseProgressDrawer({
  isOpen,
  isMobileMode,
  deviceMode,
  language,
  onClose,
  activeDay,
  maxUnlockedDay,
  solvedDays,
  discoveredClues,
  playerNotes,
  soundEnabled,
  hintsUsed,
  onSelectDay,
  onSolveDay,
  onGoToNextDay,
  onEnterEnding,
  onNotesChange,
  onUseHint,
  onToggleSound,
  onSwitchDeviceMode,
  onSwitchLanguage,
  onResetProgress,
}: CaseProgressDrawerProps) {
  const [answerInput, setAnswerInput] = useState('');
  const [feedbackError, setFeedbackError] = useState('');
  const [revealedHintCountByDay, setRevealedHintCountByDay] = useState<Record<number, number>>({});
  const [confirmReset, setConfirmReset] = useState(false);

  const t = UI_STRINGS[language];
  const { dayObjectives } = getLocalizedArgData(language);
  const objective = dayObjectives.find((d) => d.day === activeDay) ?? dayObjectives[0];
  const isDaySolved = solvedDays.includes(activeDay);
  const allSolved = solvedDays.length === dayObjectives.length;
  const shownHintCount = revealedHintCountByDay[activeDay] || 0;
  const nextDeviceMode: DeviceMode = deviceMode === 'mobile' ? 'desktop' : 'mobile';

  useEffect(() => {
    setAnswerInput('');
    setFeedbackError('');
  }, [activeDay, language]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!answerInput.trim()) return;
    const ok = await verifyAnswerHash(answerInput, objective.acceptedHashes);
    if (ok) {
      soundFx.playSuccess();
      setFeedbackError('');
      setAnswerInput('');
      onSolveDay(activeDay);
    } else {
      soundFx.playError();
      setFeedbackError(t.drawer.answerError);
    }
  };

  const handleRevealHint = () => {
    if (shownHintCount >= objective.hints.length) return;
    soundFx.playClick();
    setRevealedHintCountByDay((prev) => ({
      ...prev,
      [activeDay]: (prev[activeDay] || 0) + 1,
    }));
    onUseHint();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex bg-black/65 backdrop-blur-sm ${
        isMobileMode ? 'items-end justify-center' : 'justify-end'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={t.drawer.dialogAria}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        className={`w-full bg-[#12161F] text-[#EAE6DF] flex flex-col shadow-2xl ${
          isMobileMode
            ? 'max-w-2xl rounded-t-3xl border-t border-white/15 max-h-[92vh] pb-safe'
            : 'max-w-lg border-l border-white/10 h-full'
        }`}
      >
        {isMobileMode && (
          <div className="pt-3 pb-1 flex justify-center shrink-0">
            <div className="w-10 h-1.5 bg-white/20 rounded-full" />
          </div>
        )}

        {/* Drawer Header */}
        <div
          className={`border-b border-white/10 flex items-center justify-between gap-2 shrink-0 ${
            isMobileMode ? 'px-4 py-3' : 'px-6 py-4'
          }`}
        >
          <div className="min-w-0">
            <div className="text-xs font-mono-tabular text-amber-400">
              {t.drawer.subtitle(solvedDays.length, dayObjectives.length)}
            </div>
            <h2 className="font-display text-lg font-bold text-[#F5F2EC] mt-0.5 truncate">
              {t.drawer.title}
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onSwitchDeviceMode(nextDeviceMode);
              }}
              aria-label={isMobileMode ? t.drawer.switchToDesktop : t.drawer.switchToMobile}
              title={isMobileMode ? t.drawer.switchToDesktop : t.drawer.switchToMobile}
              className="min-h-[44px] px-2.5 rounded-lg border border-white/10 bg-[#181D29] text-xs text-[#CBD2DD] hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              {isMobileMode ? (
                <>
                  <Monitor className="w-4 h-4 text-amber-400" />
                  <span>{t.drawer.switchToDesktop}</span>
                </>
              ) : (
                <>
                  <Smartphone className="w-4 h-4 text-amber-400" />
                  <span>{t.drawer.switchToMobile}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? t.drawer.muteAria : t.drawer.unmuteAria}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-white/10 bg-[#181D29] text-[#CBD2DD] hover:text-white transition-colors cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.drawer.closeAria}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-white/10 bg-[#181D29] text-[#CBD2DD] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div className={`flex-1 overflow-y-auto space-y-5 ${isMobileMode ? 'p-4' : 'p-6 space-y-6'}`}>
          {/* Language Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#9AA2B1]">
              <Globe className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{t.languageLabel}</span>
            </span>
            <div
              role="group"
              aria-label={t.languageLabel}
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0E121A] border border-white/10"
            >
              {LANGUAGE_OPTIONS.map((opt) => {
                const active = language === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      onSwitchLanguage(opt.id);
                    }}
                    className={`min-h-[36px] px-2.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-amber-500 text-[#0B0D11] font-semibold'
                        : 'text-[#B5BCC7] hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Day Selector */}
          <div className="space-y-2">
            <div className="text-xs text-[#9AA2B1]">{t.drawer.selectDayLabel}</div>
            <div className="grid grid-cols-7 gap-1.5">
              {dayObjectives.map((item) => {
                const unlocked = item.day <= maxUnlockedDay;
                const solved = solvedDays.includes(item.day);
                const selected = item.day === activeDay;
                return (
                  <button
                    key={item.day}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => {
                      soundFx.playClick();
                      onSelectDay(item.day);
                    }}
                    className={`min-h-[44px] rounded-lg text-xs font-mono-tabular transition-colors flex flex-col items-center justify-center gap-0.5 ${
                      !unlocked
                        ? 'bg-[#0C0F15] text-[#4C5361] border border-white/5 cursor-not-allowed'
                        : selected
                        ? 'bg-amber-500 text-[#0B0D11] font-bold cursor-pointer'
                        : solved
                        ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-900/50 cursor-pointer'
                        : 'bg-[#191F2B] text-[#E2E6EE] border border-white/10 hover:bg-[#232B3B] cursor-pointer'
                    }`}
                  >
                    <span>D{item.day}</span>
                    {!unlocked && <Lock className="w-2.5 h-2.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Current Day Objective & Verification */}
          <section className="bg-[#171C27] border border-white/10 rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
              <span className="text-amber-400 font-semibold">{objective.code}</span>
              {isDaySolved && (
                <span className="inline-flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{t.drawer.daySolved}</span>
                </span>
              )}
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-[#F5F2EC]">
                {objective.title}
              </h3>
              <p className="text-xs text-[#A3ABB9] mt-1 leading-relaxed">
                {objective.objectiveSummary}
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-[#10141C] border border-white/10 text-sm text-[#EAE6DF] leading-relaxed">
              {objective.question}
            </div>

            {!isDaySolved ? (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  value={answerInput}
                  onChange={(e) => {
                    setAnswerInput(e.target.value);
                    if (feedbackError) setFeedbackError('');
                  }}
                  placeholder={objective.placeholder}
                  className={`w-full px-3.5 rounded-lg bg-[#0C0F16] border border-white/15 text-[#F5F2EC] placeholder:text-[#666E7C] focus:outline-none focus:border-amber-400 ${
                    isMobileMode ? 'min-h-[46px] text-base' : 'py-2.5 text-sm'
                  }`}
                />
                {feedbackError && (
                  <p className="text-xs text-rose-400">{feedbackError}</p>
                )}
                <button
                  type="submit"
                  className={`w-full px-4 rounded-lg bg-amber-500 text-[#0B0D11] text-sm font-semibold hover:bg-amber-400 transition-colors cursor-pointer ${
                    isMobileMode ? 'min-h-[48px]' : 'py-2.5'
                  }`}
                >
                  {t.drawer.verifyBtn}
                </button>
              </form>
            ) : (
              <div className="space-y-3">
                <div className="p-3.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-200 leading-relaxed">
                  {objective.solvedClueSummary}
                </div>
                {activeDay < dayObjectives.length ? (
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      onGoToNextDay();
                    }}
                    className={`w-full px-4 rounded-lg bg-amber-500 text-[#0B0D11] text-sm font-semibold hover:bg-amber-400 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ${
                      isMobileMode ? 'min-h-[48px]' : 'py-2.5'
                    }`}
                  >
                    <span>{t.drawer.nextDayBtn(activeDay + 1)}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      onEnterEnding();
                    }}
                    className={`w-full px-4 rounded-lg bg-amber-500 text-[#0B0D11] text-sm font-semibold hover:bg-amber-400 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ${
                      isMobileMode ? 'min-h-[48px]' : 'py-2.5'
                    }`}
                  >
                    <span>{t.drawer.goEndingBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

            {/* Progressive Hints */}
            <div className="pt-3 border-t border-white/10 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-[#9AA2B1]">
                  {t.drawer.hintsTitle(hintsUsed)}
                </span>
                <button
                  type="button"
                  disabled={shownHintCount >= objective.hints.length}
                  onClick={handleRevealHint}
                  className={`inline-flex items-center gap-1.5 px-3 rounded-lg text-xs transition-colors ${
                    isMobileMode ? 'min-h-[44px]' : 'py-1.5'
                  } ${
                    shownHintCount >= objective.hints.length
                      ? 'bg-[#10141C] text-[#5B6270] cursor-not-allowed'
                      : 'bg-[#202736] text-amber-300 hover:bg-[#2A3346] cursor-pointer'
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{t.drawer.viewHintBtn(shownHintCount, objective.hints.length)}</span>
                </button>
              </div>

              {shownHintCount > 0 && (
                <div className="space-y-2">
                  {objective.hints.slice(0, shownHintCount).map((hint, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-[#10141C] border border-amber-500/20 text-xs text-[#D8D3C9] leading-relaxed"
                    >
                      <span className="font-mono-tabular text-amber-400 mr-1.5">
                        {t.drawer.hintPrefix(idx + 1)}
                      </span>
                      {hint}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {allSolved && (
            <button
              type="button"
              onClick={onEnterEnding}
              className="w-full min-h-[48px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.drawer.allSolvedBanner}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {/* Discovered Clues Log */}
          <section className="space-y-2.5">
            <div className="text-xs font-semibold text-[#9AA2B1]">{t.drawer.cluesHeading}</div>
            {discoveredClues.length === 0 ? (
              <div className="p-3.5 rounded-lg bg-[#161B25] border border-white/10 text-xs text-[#7D8594]">
                {t.drawer.cluesEmpty}
              </div>
            ) : (
              <div className="space-y-2">
                {discoveredClues.map((clue) => {
                  const localizedObj = dayObjectives.find((d) => d.day === clue.day);
                  return (
                    <div
                      key={clue.day}
                      className="p-3.5 rounded-lg bg-[#161B25] border border-white/10 space-y-1"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono-tabular text-amber-400">
                        <span>
                          DAY 0{clue.day} · {localizedObj?.title ?? clue.title}
                        </span>
                        <span className="text-[#7E8796]">{clue.discoveredAt}</span>
                      </div>
                      <p className="text-xs text-[#D5D1C8] leading-relaxed">
                        {localizedObj?.solvedClueSummary ?? clue.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Personal Scratchpad */}
          <section className="space-y-2">
            <label
              htmlFor="player-scratchpad"
              className="flex items-center gap-1.5 text-xs font-semibold text-[#9AA2B1]"
            >
              <NotebookPen className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.drawer.notesLabel}</span>
            </label>
            <textarea
              id="player-scratchpad"
              rows={4}
              value={playerNotes}
              onChange={(e) => onNotesChange(e.target.value)}
              placeholder={t.drawer.notesPlaceholder}
              className={`w-full p-3 rounded-lg bg-[#0C0F16] border border-white/15 font-mono-tabular text-[#EAE6DF] placeholder:text-[#636B78] focus:outline-none focus:border-amber-400 resize-y ${
                isMobileMode ? 'text-sm' : 'text-xs'
              }`}
            />
          </section>
        </div>

        {/* Drawer Footer */}
        <div
          className={`border-t border-white/10 flex items-center justify-between gap-3 bg-[#0E121A] shrink-0 ${
            isMobileMode ? 'px-4 py-3' : 'px-6 py-3.5'
          }`}
        >
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[44px] inline-flex items-center gap-1.5 text-xs text-[#9AA2B1] hover:text-rose-400 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.drawer.resetBtn}</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-rose-300">{t.drawer.resetConfirmPrompt}</span>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetProgress();
                }}
                className="min-h-[36px] px-3 rounded bg-rose-600 text-white hover:bg-rose-500 cursor-pointer"
              >
                {t.drawer.resetConfirmBtn}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[36px] px-3 rounded bg-[#1E2533] text-[#CBD2DD] cursor-pointer"
              >
                {t.drawer.cancelBtn}
              </button>
            </div>
          )}
          <span className="text-[11px] font-mono-tabular text-[#6B7382] shrink-0">
            {t.drawer.autosaveNote}
          </span>
        </div>
      </aside>
    </div>
  );
}
