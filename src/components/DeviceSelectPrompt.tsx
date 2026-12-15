import { ArrowRight, Globe, Monitor, Smartphone } from 'lucide-react';
import { LANGUAGE_OPTIONS, UI_STRINGS } from '../data/locales/uiStrings';
import { DeviceMode, Language } from '../types/arg';
import { soundFx } from '../utils/soundFx';

interface DeviceSelectPromptProps {
  language: Language;
  hasSavedProgress: boolean;
  onSelectLanguage: (lang: Language) => void;
  onSelectDevice: (mode: DeviceMode) => void;
}

export function DeviceSelectPrompt({
  language,
  hasSavedProgress,
  onSelectLanguage,
  onSelectDevice,
}: DeviceSelectPromptProps) {
  const t = UI_STRINGS[language];
  const isLikelyMobileViewport =
    typeof window !== 'undefined' ? window.innerWidth < 768 : false;

  const handleChoose = (mode: DeviceMode) => {
    soundFx.playClick();
    onSelectDevice(mode);
  };

  return (
    <div className="min-h-screen bg-[#0B0D11] text-[#EAE6DF] flex flex-col justify-between px-4 sm:px-6 py-8 sm:py-10">
      <main className="max-w-3xl w-full mx-auto flex-1 flex flex-col justify-center gap-7 sm:gap-8">
        {/* Language Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#A8AFB9]">
            <Globe className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{t.languageLabel}</span>
          </div>
          <div
            role="group"
            aria-label={t.languageLabel}
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#13171F] border border-white/10"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    onSelectLanguage(opt.id);
                  }}
                  className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-amber-500 text-[#0B0D11]'
                      : 'text-[#B5BCC7] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3 text-center sm:text-left">
          <div className="text-xs font-mono-tabular text-amber-400 tracking-wide">
            {t.devicePrompt.kicker}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F2EC] tracking-tight text-balance">
            {t.devicePrompt.heading}
          </h1>
          <p className="text-sm sm:text-base text-[#A8AFB9] leading-relaxed">
            {t.devicePrompt.subtext}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handleChoose('mobile')}
            className={`group text-left p-6 rounded-2xl border transition-colors min-h-[168px] flex flex-col justify-between cursor-pointer ${
              isLikelyMobileViewport
                ? 'bg-[#161C27] border-amber-500/60 hover:border-amber-400'
                : 'bg-[#13171F] border-white/12 hover:border-amber-400/70 hover:bg-[#161C27]'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5" />
                </div>
                {isLikelyMobileViewport && (
                  <span className="text-xs font-mono-tabular text-amber-400 font-semibold">
                    {t.devicePrompt.recommendedBadge}
                  </span>
                )}
              </div>
              <div>
                <div className="text-lg font-bold text-[#F5F2EC]">
                  {t.devicePrompt.mobileTitle}
                </div>
                <p className="text-sm text-[#A5ACB7] mt-1.5 leading-relaxed">
                  {t.devicePrompt.mobileDesc}
                </p>
              </div>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400">
              <span>
                {hasSavedProgress ? t.devicePrompt.mobileCtaContinue : t.devicePrompt.mobileCtaNew}
              </span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleChoose('desktop')}
            className={`group text-left p-6 rounded-2xl border transition-colors min-h-[168px] flex flex-col justify-between cursor-pointer ${
              !isLikelyMobileViewport
                ? 'bg-[#161C27] border-amber-500/60 hover:border-amber-400'
                : 'bg-[#13171F] border-white/12 hover:border-amber-400/70 hover:bg-[#161C27]'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-11 h-11 rounded-xl bg-white/8 text-[#EAE6DF] flex items-center justify-center shrink-0">
                  <Monitor className="w-5 h-5" />
                </div>
                {!isLikelyMobileViewport && (
                  <span className="text-xs font-mono-tabular text-amber-400 font-semibold">
                    {t.devicePrompt.recommendedBadge}
                  </span>
                )}
              </div>
              <div>
                <div className="text-lg font-bold text-[#F5F2EC]">
                  {t.devicePrompt.desktopTitle}
                </div>
                <p className="text-sm text-[#A5ACB7] mt-1.5 leading-relaxed">
                  {t.devicePrompt.desktopDesc}
                </p>
              </div>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5F2EC] group-hover:text-amber-300">
              <span>
                {hasSavedProgress
                  ? t.devicePrompt.desktopCtaContinue
                  : t.devicePrompt.desktopCtaNew}
              </span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </button>
        </div>
      </main>

      <footer className="max-w-3xl w-full mx-auto pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#7B818E]">
        <span>{t.devicePrompt.footerTitle}</span>
        <span className="font-mono-tabular">{t.devicePrompt.footerHint}</span>
      </footer>
    </div>
  );
}
