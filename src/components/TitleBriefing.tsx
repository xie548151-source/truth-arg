import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Cpu,
  Globe,
  HardDrive,
  Monitor,
  Search,
  Smartphone,
} from 'lucide-react';
import { IMAGES } from '../data/argData';
import { LANGUAGE_OPTIONS, UI_STRINGS } from '../data/locales/uiStrings';
import { DeviceMode, Language } from '../types/arg';
import { soundFx } from '../utils/soundFx';

interface TitleBriefingProps {
  language: Language;
  deviceMode: DeviceMode;
  hasSavedProgress: boolean;
  solvedCount: number;
  currentDay: number;
  totalDays: number;
  onStartNew: () => void;
  onContinue: () => void;
  onSwitchDeviceMode: (mode: DeviceMode) => void;
  onSwitchLanguage: (lang: Language) => void;
}

export function TitleBriefing({
  language,
  deviceMode,
  hasSavedProgress,
  solvedCount,
  currentDay,
  totalDays,
  onStartNew,
  onContinue,
  onSwitchDeviceMode,
  onSwitchLanguage,
}: TitleBriefingProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const t = UI_STRINGS[language];
  const isMobileMode = deviceMode === 'mobile';
  const nextDeviceMode: DeviceMode = isMobileMode ? 'desktop' : 'mobile';

  return (
    <div className="min-h-screen bg-[#0B0D11] text-[#EAE6DF] flex flex-col justify-between">
      <main
        className={`w-full mx-auto flex-1 flex flex-col justify-center ${
          isMobileMode
            ? 'max-w-2xl px-4 py-6 gap-6'
            : 'max-w-6xl px-6 py-12 lg:py-16 gap-12'
        }`}
      >
        <div
          className={
            isMobileMode
              ? 'flex flex-col gap-6'
              : 'grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch'
          }
        >
          <div
            className={`relative rounded-2xl overflow-hidden border border-white/10 bg-[#13171F] ${
              isMobileMode
                ? 'min-h-[240px]'
                : 'lg:col-span-7 min-h-[340px] lg:min-h-[480px]'
            }`}
          >
            {!imgFailed ? (
              <img
                src={IMAGES.heroRainTown}
                alt={t.titleBriefing.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#161B24] to-[#0E1117] p-8 text-center">
                <HardDrive className="w-10 h-10 text-amber-500/70 mb-3" />
                <p className="text-sm text-[#9DA3AE]">{t.titleBriefing.imageFallback}</p>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11] via-[#0B0D11]/55 to-transparent" />
            <div className={`absolute bottom-0 left-0 right-0 ${isMobileMode ? 'p-5' : 'p-6 sm:p-8'}`}>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#C4BFB6] font-mono-tabular mb-2">
                <span>{t.titleBriefing.metaShop}</span>
                <span aria-hidden="true">·</span>
                <span>{t.titleBriefing.metaYears}</span>
                <span aria-hidden="true">·</span>
                <span>{t.titleBriefing.metaDays}</span>
              </div>
              <p className={`${isMobileMode ? 'text-sm leading-relaxed' : 'text-sm leading-relaxed max-w-xl'} text-[#DED9D0]`}>
                {t.titleBriefing.photoCaption}
              </p>
            </div>
          </div>

          <div
            className={`flex flex-col justify-between ${
              isMobileMode ? 'gap-6' : 'lg:col-span-5 gap-8 py-2'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-amber-400/90 font-mono-tabular tracking-wide">
                  <span>{t.titleBriefing.kickerLeft}</span>
                  <span aria-hidden="true">/</span>
                  <span>{t.titleBriefing.kickerRight}</span>
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F5F2EC] leading-tight text-balance">
                {t.gameTitle}
              </h1>

              <p className={`${isMobileMode ? 'text-[15px]' : 'text-base'} text-[#B6BAC2] leading-relaxed`}>
                {t.titleBriefing.intro}
              </p>

              <div className="pt-2 space-y-3 border-t border-white/10 text-sm text-[#9DA3AE]">
                <div className="flex items-start gap-3 pt-2">
                  <Search className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{t.titleBriefing.bullet1}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Cpu className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{t.titleBriefing.bullet2}</span>
                </div>
                <div className="flex items-start gap-3">
                  <BookOpen className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{t.titleBriefing.bullet3}</span>
                </div>
              </div>
            </div>

            <div
              className={`flex items-stretch gap-3 pt-2 ${
                isMobileMode ? 'flex-col' : 'flex-col sm:flex-row sm:items-center pt-4'
              }`}
            >
              {hasSavedProgress ? (
                <>
                  <button
                    type="button"
                    onClick={onContinue}
                    className={`inline-flex items-center justify-center gap-2 px-6 rounded-xl bg-amber-500 text-[#0B0D11] font-semibold hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isMobileMode ? 'min-h-[48px] text-base' : 'py-3 text-sm'
                    }`}
                  >
                    <span>
                      {t.titleBriefing.continueBtn(currentDay, solvedCount, totalDays)}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onStartNew}
                    className={`inline-flex items-center justify-center px-5 rounded-xl border border-white/15 bg-[#13171F] text-[#EAE6DF] font-medium hover:bg-[#1B212C] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isMobileMode ? 'min-h-[48px] text-sm' : 'py-3 text-sm'
                    }`}
                  >
                    {t.titleBriefing.restartBtn}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={onStartNew}
                  className={`inline-flex items-center justify-center gap-2 px-6 rounded-xl bg-amber-500 text-[#0B0D11] font-semibold hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isMobileMode ? 'min-h-[48px] text-base' : 'py-3 text-sm'
                  }`}
                >
                  <span>{t.titleBriefing.startBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer
        className={`w-full mx-auto border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#8D94A2] ${
          isMobileMode ? 'max-w-2xl px-4 py-4' : 'max-w-6xl px-6 py-6'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onSwitchDeviceMode(nextDeviceMode);
            }}
            className="inline-flex items-center gap-2 min-h-[44px] px-3 rounded-lg border border-white/12 bg-[#13171F] text-[#EAE6DF] hover:border-amber-400/60 transition-colors cursor-pointer"
          >
            {isMobileMode ? (
              <>
                <Smartphone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t.titleBriefing.switchToDesktop}</span>
              </>
            ) : (
              <>
                <Monitor className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t.titleBriefing.switchToMobile}</span>
              </>
            )}
          </button>

          <div
            role="group"
            aria-label={t.languageLabel}
            className="inline-flex items-center gap-1 p-1 rounded-lg border border-white/12 bg-[#13171F]"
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

        <span className="font-mono-tabular">{t.titleBriefing.hashNote}</span>
      </footer>
    </div>
  );
}
