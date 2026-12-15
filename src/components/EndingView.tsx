import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Globe,
  Lock,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { IMAGES } from '../data/argData';
import {
  ENDING_ORDER,
  ENDINGS_DATA,
  FinalNightChoice,
  FinalNightStepId,
} from '../data/endingsData';
import { LANGUAGE_OPTIONS, UI_STRINGS } from '../data/locales/uiStrings';
import { EndingId, Language } from '../types/arg';
import { triggerJumpscare } from '../utils/jumpscareBus';
import { soundFx } from '../utils/soundFx';

const Q4_SCARE_WHISPER: Record<Language, string> = {
  'zh-Hant': '你以為想起自己是誰，就能逃出五號橋的水底嗎——！',
  'zh-Hans': '你以为想起自己是谁，就能逃出五号桥的水底吗——！',
  en: 'THINK REMEMBERING YOUR NAME SAVES YOU FROM BRIDGE #5?!',
};

interface EndingViewProps {
  language: Language;
  isMobileMode: boolean;
  elapsedSeconds: number;
  hintsUsed: number;
  solvedCount: number;
  selectedEndingId: EndingId | null;
  unlockedEndings: EndingId[];
  onResolveEnding: (endingId: EndingId) => void;
  onRetryFinalNight: () => void;
  onSelectUnlockedEnding: (endingId: EndingId) => void;
  onRestart: () => void;
  onBackToDays: () => void;
  onSwitchLanguage: (lang: Language) => void;
}

export function EndingView({
  language,
  isMobileMode,
  elapsedSeconds,
  hintsUsed,
  solvedCount,
  selectedEndingId,
  unlockedEndings,
  onResolveEnding,
  onRetryFinalNight,
  onSelectUnlockedEnding,
  onRestart,
  onBackToDays,
  onSwitchLanguage,
}: EndingViewProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [currentStepId, setCurrentStepId] = useState<FinalNightStepId>('q1');

  const t = UI_STRINGS[language];
  const localizedEndings = ENDINGS_DATA[language];

  useEffect(() => {
    setImgFailed(false);
  }, [selectedEndingId]);

  useEffect(() => {
    if (selectedEndingId === null) {
      setCurrentStepId('q1');
    }
  }, [selectedEndingId]);

  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;

  const handleChoice = (choice: FinalNightChoice) => {
    if (choice.nextStep) {
      if (choice.nextStep === 'q4') {
        triggerJumpscare({
          caption: Q4_SCARE_WHISPER[language],
          durationMs: 1450,
        });
      } else {
        soundFx.playClick();
      }
      setCurrentStepId(choice.nextStep);
      if (isMobileMode) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }
    if (choice.endingId) {
      if (choice.endingId === 'true') {
        soundFx.playShatterVictory();
      } else if (choice.endingId === 'good') {
        soundFx.playSuccess();
      } else if (choice.endingId === 'bad_5') {
        soundFx.playHorrorSting();
      } else {
        soundFx.playError();
      }
      onResolveEnding(choice.endingId);
      if (isMobileMode) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
  };

  // Phase A: Final Night Interactive Questioning ("Do you know who you really are?")
  if (selectedEndingId === null) {
    const fn = localizedEndings.finalNight;
    const step = fn.steps[currentStepId];
    const choiceKeys = ['A', 'B', 'C'];
    const isDeityStep = currentStepId === 'q4';

    return (
      <div
        className={`min-h-screen bg-[#0B0D11] text-[#EAE6DF] flex items-center justify-center ${
          isMobileMode ? 'p-3.5 py-5' : 'p-6'
        }`}
      >
        <main
          className={`w-full bg-[#13171F] border border-white/10 overflow-hidden ${
            isMobileMode ? 'max-w-2xl rounded-2xl' : 'max-w-3xl rounded-xl'
          }`}
        >
          <div
            className={`relative bg-[#090B0F] overflow-hidden ${
              isMobileMode ? 'h-44' : 'h-52 sm:h-60'
            }`}
          >
            {!imgFailed ? (
              <img
                src={isDeityStep ? IMAGES.deityJumpscare : IMAGES.heroRainTown}
                alt={fn.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className={`w-full h-full object-cover ${
                  isDeityStep ? 'animate-horror-flicker contrast-125' : ''
                }`}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#161B24] to-[#0B0D11]" />
            )}
            <div
              className={`absolute inset-0 bg-gradient-to-t ${
                isDeityStep
                  ? 'from-[#13171F] via-[#2A0B10]/55 to-black/30'
                  : 'from-[#13171F] via-[#13171F]/60 to-transparent'
              }`}
            />
            <div className="absolute bottom-4 left-5 right-5 sm:bottom-5 sm:left-6 sm:right-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-amber-400 mb-1">
                <span>{fn.kicker}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#CBD2DD]">{fn.timeStamp}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F2EC] text-balance">
                {fn.title}
              </h1>
            </div>
          </div>

          <div className={`${isMobileMode ? 'p-4 space-y-5' : 'p-6 sm:p-8 space-y-6'}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10 text-xs font-mono-tabular text-[#9AA2B1]">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`font-semibold ${isDeityStep ? 'text-rose-400' : 'text-amber-400'}`}>
                  {fn.stepIndicator(step.stepNumber, 4)}
                </span>
                <span aria-hidden="true">·</span>
                <span className={isDeityStep ? 'text-rose-300' : undefined}>{step.speakerLabel}</span>
              </div>
              {unlockedEndings.length > 0 && (
                <span className="text-[#CBD2DD]">
                  {t.ending.statEndings}：{t.ending.endingsFmt(unlockedEndings.length, ENDING_ORDER.length)}
                </span>
              )}
            </div>

            <div className="space-y-4">
              <p
                className={`text-[#B8C0CC] leading-relaxed ${
                  isMobileMode ? 'text-[15px] leading-[1.75]' : 'text-sm leading-relaxed'
                }`}
              >
                {step.context}
              </p>

              <div
                className={`p-4 sm:p-5 rounded-xl border ${
                  isDeityStep
                    ? 'bg-[#160D11] border-rose-500/40'
                    : 'bg-[#0D1017] border-white/10'
                }`}
              >
                <p
                  className={`font-semibold leading-relaxed ${
                    isDeityStep ? 'text-rose-100' : 'text-[#F5F2EC]'
                  } ${isMobileMode ? 'text-base leading-[1.75]' : 'text-[15px] leading-relaxed'}`}
                >
                  {step.question}
                </p>
              </div>
            </div>

            <div className="space-y-3" role="group" aria-label={step.speakerLabel}>
              {step.choices.map((choice, idx) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => handleChoice(choice)}
                  className={`w-full text-left rounded-xl border border-white/12 bg-[#171C27] hover:bg-[#1E2534] hover:border-amber-400/50 active:scale-[0.99] transition-all flex items-start gap-3 cursor-pointer ${
                    isMobileMode ? 'p-4 min-h-[56px]' : 'p-4'
                  }`}
                >
                  <span className="font-mono-tabular text-xs font-bold text-amber-400 mt-1 shrink-0">
                    {choiceKeys[idx]}.
                  </span>
                  <span
                    className={`flex-1 text-[#EAE6DF] leading-relaxed ${
                      isMobileMode ? 'text-[15px]' : 'text-sm'
                    }`}
                  >
                    {choice.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#7D8798] shrink-0 mt-1" />
                </button>
              ))}
            </div>

            {currentStepId !== 'q1' && (
              <div>
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setCurrentStepId(
                      currentStepId === 'q4'
                        ? 'q3'
                        : currentStepId === 'q3'
                        ? 'q2'
                        : 'q1'
                    );
                  }}
                  className="min-h-[44px] px-3.5 rounded-lg border border-white/10 bg-[#10141B] text-xs text-[#B8C0CC] hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{fn.backStepBtn}</span>
                </button>
              </div>
            )}

            {/* Quick view of previously unlocked endings if player is replaying the Final Night */}
            {unlockedEndings.length > 0 && (
              <div className="pt-4 border-t border-white/10 space-y-2.5">
                <div className="text-xs font-medium text-[#9AA2B1]">
                  {t.ending.archiveHeading}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                  {ENDING_ORDER.map((id) => {
                    const out = localizedEndings.outcomes[id];
                    const isUnlocked = unlockedEndings.includes(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        disabled={!isUnlocked}
                        onClick={() => {
                          soundFx.playClick();
                          onSelectUnlockedEnding(id);
                        }}
                        className={`min-h-[48px] px-2.5 py-2 rounded-lg border text-left transition-colors ${
                          isUnlocked
                            ? 'border-white/15 bg-[#171D28] hover:border-amber-400/50 text-[#EAE6DF] cursor-pointer'
                            : 'border-white/5 bg-[#0E1219] text-[#555E6D] cursor-not-allowed'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 text-[11px] font-mono-tabular">
                          <span className="truncate">{out.shortSlotLabel}</span>
                          {!isUnlocked && <Lock className="w-3 h-3 shrink-0" />}
                        </div>
                        <div className="text-[11px] truncate mt-0.5 text-[#9AA3B2]">
                          {isUnlocked ? out.title : t.ending.lockedSlotDesc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div
              className={`pt-4 border-t border-white/10 flex gap-3 ${
                isMobileMode ? 'flex-col' : 'flex-wrap items-center justify-between'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onBackToDays}
                  className={`px-4 rounded-xl border border-white/15 bg-[#191F2A] text-sm font-medium text-[#EAE6DF] hover:bg-[#222A38] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isMobileMode ? 'min-h-[48px] w-full' : 'py-2.5 text-xs rounded-lg'
                  }`}
                >
                  {t.ending.reviewBtn}
                </button>

                <div
                  role="group"
                  aria-label={t.languageLabel}
                  className="inline-flex items-center gap-1 p-1 rounded-lg border border-white/10 bg-[#10141B]"
                >
                  <Globe className="w-3.5 h-3.5 text-amber-400 ml-1.5 mr-0.5 shrink-0" />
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
                        className={`min-h-[34px] px-2.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

              <button
                type="button"
                onClick={onRestart}
                className={`inline-flex items-center justify-center gap-2 px-4 rounded-xl border border-white/15 bg-[#191F2A] text-[#EAE6DF] font-medium text-sm hover:bg-[#222A38] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMobileMode ? 'min-h-[48px] w-full' : 'py-2.5 text-xs rounded-lg'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.ending.restartBtn}</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Phase B: Resolved Ending View (1 of 7 Endings)
  const outcome = localizedEndings.outcomes[selectedEndingId];
  const bannerImg =
    outcome.tier === 'true'
      ? IMAGES.deityShatter
      : outcome.tier === 'good'
      ? IMAGES.stationPlatform
      : outcome.id === 'bad_5'
      ? IMAGES.deityJumpscare
      : outcome.id === 'bad_1' || outcome.id === 'bad_2'
      ? IMAGES.archiveTape
      : IMAGES.corridorCctv;

  const kickerColor =
    outcome.tier === 'true'
      ? 'text-amber-400'
      : outcome.tier === 'good'
      ? 'text-emerald-400'
      : 'text-rose-400';

  const noteBoxStyle =
    outcome.tier === 'true'
      ? 'bg-amber-950/35 border-amber-500/35 text-amber-200'
      : outcome.tier === 'good'
      ? 'bg-emerald-950/35 border-emerald-500/35 text-emerald-200'
      : 'bg-rose-950/30 border-rose-500/30 text-rose-200';

  return (
    <div
      className={`min-h-screen bg-[#0B0D11] text-[#EAE6DF] flex items-center justify-center ${
        isMobileMode ? 'p-3.5 py-5' : 'p-6'
      }`}
    >
      <main
        className={`w-full bg-[#13171F] border border-white/10 overflow-hidden ${
          isMobileMode ? 'max-w-2xl rounded-2xl' : 'max-w-3xl rounded-xl'
        }`}
      >
        <div
          className={`relative bg-[#090B0F] overflow-hidden ${
            isMobileMode ? 'h-48' : 'h-56 sm:h-64'
          }`}
        >
          {!imgFailed ? (
            <img
              src={bannerImg}
              alt={t.ending.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#161B24] to-[#0B0D11]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#13171F] via-[#13171F]/60 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 sm:left-6 sm:right-6">
            <div className={`text-xs font-mono-tabular mb-1 font-semibold ${kickerColor}`}>
              {outcome.kicker}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F2EC] text-balance">
              {outcome.title}
            </h1>
            <p className="text-xs sm:text-sm text-[#C8CFD9] mt-1">{outcome.subtitle}</p>
          </div>
        </div>

        <div className={`${isMobileMode ? 'p-5 space-y-5' : 'p-6 sm:p-8 space-y-6'}`}>
          <div
            className={`space-y-4 leading-relaxed text-[#D8D4CC] ${
              isMobileMode ? 'text-base leading-[1.8]' : 'text-[15px]'
            }`}
          >
            {outcome.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className={`p-3.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${noteBoxStyle}`}>
            {outcome.tier === 'true' ? (
              <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
            ) : outcome.tier === 'good' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
            )}
            <span>{outcome.epilogueNote}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/10 font-mono-tabular">
            <div>
              <div className="text-xs text-[#8E95A2]">{t.ending.statSolved}</div>
              <div className="text-lg font-semibold text-[#F5F2EC] mt-0.5">{solvedCount} / 7</div>
            </div>
            <div>
              <div className="text-xs text-[#8E95A2]">{t.ending.statElapsed}</div>
              <div className="text-lg font-semibold text-[#F5F2EC] mt-0.5">
                {t.ending.elapsedFmt(minutes, seconds)}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#8E95A2]">{t.ending.statHints}</div>
              <div className="text-lg font-semibold text-[#F5F2EC] mt-0.5">
                {t.ending.hintsFmt(hintsUsed)}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#8E95A2]">{t.ending.statEndings}</div>
              <div className="text-lg font-semibold text-[#F5F2EC] mt-0.5">
                {t.ending.endingsFmt(unlockedEndings.length, ENDING_ORDER.length)}
              </div>
            </div>
          </div>

          {/* 7-Ending Collection Archive */}
          <div className="space-y-2.5">
            <div className="text-xs font-medium text-[#9AA2B1]">{t.ending.archiveHeading}</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {ENDING_ORDER.map((id) => {
                const slot = localizedEndings.outcomes[id];
                const isUnlocked = unlockedEndings.includes(id);
                const isActive = id === selectedEndingId;
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={!isUnlocked}
                    onClick={() => {
                      soundFx.playClick();
                      onSelectUnlockedEnding(id);
                    }}
                    className={`min-h-[54px] px-2.5 py-2 rounded-lg border text-left transition-colors ${
                      isActive
                        ? 'border-amber-400 bg-amber-500/15 text-[#F5F2EC] cursor-pointer'
                        : isUnlocked
                        ? 'border-white/15 bg-[#171D28] hover:border-white/35 text-[#EAE6DF] cursor-pointer'
                        : 'border-white/5 bg-[#0E1219] text-[#555E6D] cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-[11px] font-mono-tabular">
                      <span
                        className={`truncate font-semibold ${
                          isActive
                            ? 'text-amber-300'
                            : !isUnlocked
                            ? 'text-[#555E6D]'
                            : slot.tier === 'true'
                            ? 'text-amber-400'
                            : slot.tier === 'good'
                            ? 'text-emerald-400'
                            : 'text-rose-300'
                        }`}
                      >
                        {slot.shortSlotLabel}
                      </span>
                      {!isUnlocked && <Lock className="w-3 h-3 shrink-0" />}
                    </div>
                    <div className="text-[11px] truncate mt-0.5 text-[#A8B0BE]">
                      {isUnlocked ? slot.title : t.ending.lockedSlotDesc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`flex gap-3 pt-1 ${
              isMobileMode ? 'flex-col' : 'flex-wrap items-center justify-between'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onRetryFinalNight();
                }}
                className={`inline-flex items-center justify-center gap-2 px-5 rounded-xl bg-amber-500 text-[#0B0D11] font-semibold text-sm hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMobileMode ? 'min-h-[48px] w-full' : 'py-2.5 rounded-lg'
                }`}
              >
                <span>{t.ending.retryFinalNightBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onBackToDays}
                className={`px-4 rounded-xl border border-white/15 bg-[#191F2A] text-sm font-medium text-[#EAE6DF] hover:bg-[#222A38] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMobileMode ? 'min-h-[48px] w-full' : 'py-2.5 text-xs rounded-lg'
                }`}
              >
                {t.ending.reviewBtn}
              </button>

              <div
                role="group"
                aria-label={t.languageLabel}
                className="inline-flex items-center gap-1 p-1 rounded-lg border border-white/10 bg-[#10141B]"
              >
                <Globe className="w-3.5 h-3.5 text-amber-400 ml-1.5 mr-0.5 shrink-0" />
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
                      className={`min-h-[34px] px-2.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

            <button
              type="button"
              onClick={onRestart}
              className={`inline-flex items-center justify-center gap-2 px-4 rounded-xl border border-white/15 bg-[#191F2A] text-[#EAE6DF] font-medium text-sm hover:bg-[#222A38] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isMobileMode ? 'min-h-[48px] w-full' : 'py-2.5 text-xs rounded-lg'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.ending.restartBtn}</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
