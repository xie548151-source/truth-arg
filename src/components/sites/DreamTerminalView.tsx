import { FormEvent, useEffect, useRef, useState } from 'react';
import { Eye, Check, Copy, Moon, Terminal } from 'lucide-react';
import { getLocalizedArgData, IMAGES } from '../../data/argData';
import { UI_STRINGS } from '../../data/locales/uiStrings';
import { Language } from '../../types/arg';
import { triggerJumpscare } from '../../utils/jumpscareBus';
import { soundFx } from '../../utils/soundFx';

const DREAM_HORROR_COPY: Record<
  Language,
  {
    nightmarePeekBtn: string;
    nightmareCaption: string;
    scareWhisper: string;
  }
> = {
  'zh-Hant': {
    nightmarePeekBtn: '低頭凝視水面倒影……',
    nightmareCaption: '夢裡涵洞積水深處正浮現一雙沒有臉的倒影',
    scareWhisper: '別再回想起來了——留在水底吧！',
  },
  'zh-Hans': {
    nightmarePeekBtn: '低头凝视水面倒影……',
    nightmareCaption: '梦里涵洞积水深处正浮现一双没有脸的倒影',
    scareWhisper: '别再回想起来了——留在水底吧！',
  },
  en: {
    nightmarePeekBtn: 'Peer Down Into the Floodwater Reflection…',
    nightmareCaption: 'Something without a face stares back up from the culvert runoff',
    scareWhisper: 'STOP REMEMBERING—STAY BENEATH THE WATER!',
  },
};

interface DreamTerminalViewProps {
  language: Language;
  isMobileMode: boolean;
  maxUnlockedDay: number;
}

interface TerminalLine {
  id: number;
  kind: 'cmd' | 'out' | 'err';
  text: string;
}

function decodeUtf8Bytes(bytes: number[]): string {
  return new TextDecoder('utf-8').decode(new Uint8Array(bytes));
}

function getLocalizedNames(language: Language) {
  if (language === 'en') {
    return {
      oldProtagonist: decodeUtf8Bytes([88, 105, 101, 32, 89, 117, 67, 104, 101, 110]),
      newProtagonist: decodeUtf8Bytes([76, 105, 110, 32, 89, 117, 67, 104, 101, 110]),
    };
  }
  if (language === 'zh-Hans') {
    return {
      oldProtagonist: decodeUtf8Bytes([232, 176, 162, 229, 174, 135, 232, 190, 176]),
      newProtagonist: decodeUtf8Bytes([230, 158, 151, 229, 174, 135, 232, 190, 176]),
    };
  }
  return {
    oldProtagonist: decodeUtf8Bytes([232, 172, 157, 229, 174, 135, 232, 190, 176]),
    newProtagonist: decodeUtf8Bytes([230, 158, 151, 229, 174, 135, 232, 190, 176]),
  };
}

const ACCOUNT_SECRET = String.fromCharCode(88, 105, 101, 95, 89, 117, 67, 104, 101, 110);
const MIS_ID = String.fromCharCode(49, 48, 53, 50, 48, 48);
const MIS_PIN = String.fromCharCode(56, 56, 52, 49);

function caesarShift(str: string, shift: number): string {
  const normShift = ((shift % 26) + 26) % 26;
  return str
    .split('')
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + normShift) % 26) + 65);
      }
      if (code >= 97 && code <= 122) {
        return String.fromCharCode(((code - 97 + normShift) % 26) + 97);
      }
      return ch;
    })
    .join('');
}

function hexToAscii(hexInput: string, invalidErrMsg: string): string {
  const clean = hexInput.replace(/^0x/i, '').replace(/\s+/g, '');
  if (!clean || clean.length % 2 !== 0 || !/^[0-9a-fA-F]+$/.test(clean)) {
    throw new Error(invalidErrMsg);
  }
  const bytes = new Uint8Array(clean.length / 2);
  for (let i = 0; i < clean.length; i += 2) {
    bytes[i / 2] = parseInt(clean.slice(i, i + 2), 16);
  }
  return new TextDecoder('utf-8').decode(bytes);
}

function base64Decode(b64Input: string): string {
  const clean = b64Input.trim();
  const binary = atob(clean);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder('utf-8').decode(bytes);
}

function extractResultValue(text: string): string | null {
  const prefixes = [
    '轉換結果：',
    '解碼結果：',
    '反轉結果：',
    '转换结果：',
    '解码结果：',
    '反转结果：',
    'Result:',
    'Decoded:',
    'Reversed:',
  ];
  for (const p of prefixes) {
    if (text.startsWith(p)) return text.slice(p.length).trim();
  }
  const caesarMatch = text.match(/^(?:位移結果|位移结果|Shifted) \(-?\d+\)(?:：|:)\s*(.+)$/);
  if (caesarMatch) return caesarMatch[1].trim();
  return null;
}

export function DreamTerminalView({
  language,
  isMobileMode,
  maxUnlockedDay,
}: DreamTerminalViewProps) {
  const t = UI_STRINGS[language].dreamShell;
  const dreamHorror = DREAM_HORROR_COPY[language];
  const { dreamEntries } = getLocalizedArgData(language);
  const { oldProtagonist, newProtagonist } = getLocalizedNames(language);

  const unlockedDreams = dreamEntries.filter((d) => d.day <= maxUnlockedDay);
  const [selectedDreamDay, setSelectedDreamDay] = useState<number>(maxUnlockedDay);
  const [mobilePane, setMobilePane] = useState<'dream' | 'terminal'>('dream');
  const [copiedLineId, setCopiedLineId] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const activeDream =
    unlockedDreams.find((d) => d.day === selectedDreamDay) ??
    unlockedDreams[unlockedDreams.length - 1];

  const [cmdInput, setCmdInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      kind: 'out',
      text: t.terminalWelcome1,
    },
    {
      id: 2,
      kind: 'out',
      text: t.terminalWelcome2,
    },
  ]);
  const lineCounter = useRef(3);

  // Sync the untouched welcome banner lines when the player switches language
  useEffect(() => {
    setLines((prev) => {
      if (prev.length === 2 && prev[0]?.id === 1 && prev[1]?.id === 2) {
        return [
          { id: 1, kind: 'out', text: t.terminalWelcome1 },
          { id: 2, kind: 'out', text: t.terminalWelcome2 },
        ];
      }
      return prev;
    });
  }, [t.terminalWelcome1, t.terminalWelcome2]);

  const appendLines = (entries: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ ...entry, id: lineCounter.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    soundFx.playClick();

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    const out: Omit<TerminalLine, 'id'>[] = [{ kind: 'cmd', text: `$ ${trimmed}` }];

    if (cmd === 'help') {
      out.push({
        kind: 'out',
        text: t.cli.helpLines.join('\n'),
      });
    } else if (cmd === 'ls') {
      out.push({
        kind: 'out',
        text: t.cli.lsText,
      });
    } else if (cmd === 'cat') {
      const target = (args[0] || '').toLowerCase();
      if (target === 'laptop_cache.html') {
        out.push({
          kind: 'out',
          text: t.cli.cacheHtml.join('\n'),
        });
      } else if (target === 'repair.log') {
        out.push({
          kind: 'out',
          text: t.cli.repairLog,
        });
      } else if (target === 'notes.txt') {
        out.push({
          kind: 'out',
          text: t.cli.notesTxt,
        });
      } else if (target === 'account.bak') {
        out.push({
          kind: 'err',
          text: t.cli.accountLockedErr,
        });
      } else {
        out.push({ kind: 'err', text: t.cli.fileNotFound(args[0] || '') });
      }
    } else if (cmd === 'hex2ascii') {
      if (!args[0]) {
        out.push({ kind: 'err', text: t.cli.hexUsage });
      } else {
        try {
          const decoded = hexToAscii(args.join(''), t.cli.hexInvalidErr);
          soundFx.playSuccess();
          out.push({ kind: 'out', text: `${t.resultPrefixes.hex}${decoded}` });
        } catch (err) {
          soundFx.playError();
          out.push({
            kind: 'err',
            text: err instanceof Error ? err.message : t.cli.hexFailErr,
          });
        }
      }
    } else if (cmd === 'b64decode') {
      if (!args[0]) {
        out.push({ kind: 'err', text: t.cli.b64Usage });
      } else {
        try {
          const decoded = base64Decode(args[0]);
          soundFx.playSuccess();
          out.push({ kind: 'out', text: `${t.resultPrefixes.b64}${decoded}` });
        } catch {
          soundFx.playError();
          out.push({ kind: 'err', text: t.cli.b64InvalidErr });
        }
      }
    } else if (cmd === 'reverse') {
      if (!args[0]) {
        out.push({ kind: 'err', text: t.cli.revUsage });
      } else {
        const rev = args[0].split('').reverse().join('');
        soundFx.playSuccess();
        out.push({ kind: 'out', text: `${t.resultPrefixes.rev}${rev}` });
      }
    } else if (cmd === 'caesar') {
      const targetStr = args[0];
      const shiftNum = Number(args[1]);
      if (!targetStr || Number.isNaN(shiftNum)) {
        out.push({ kind: 'err', text: t.cli.caesarUsage });
      } else {
        const shifted = caesarShift(targetStr, shiftNum);
        soundFx.playSuccess();
        out.push({ kind: 'out', text: `${t.resultPrefixes.caesar(shiftNum)}${shifted}` });
      }
    } else if (cmd === 'unlock') {
      const fileArg = (args[0] || '').toLowerCase();
      const keyArg = (args[1] || '').trim();
      if (fileArg !== 'account.bak' || !keyArg) {
        out.push({ kind: 'err', text: t.cli.unlockUsage });
      } else if (keyArg.toLowerCase() === ACCOUNT_SECRET.toLowerCase()) {
        soundFx.playSuccess();
        out.push({
          kind: 'out',
          text: t.cli.unlockSuccess(oldProtagonist, newProtagonist, MIS_ID, MIS_PIN).join('\n'),
        });
      } else {
        soundFx.playError();
        out.push({
          kind: 'err',
          text: t.cli.unlockErr,
        });
      }
    } else {
      out.push({
        kind: 'err',
        text: t.cli.unknownCmd(cmd),
      });
    }

    appendLines(out);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(cmdInput);
    setCmdInput('');
  };

  const handleInsertPrefix = (prefix: string) => {
    soundFx.playClick();
    setCmdInput(prefix);
    inputRef.current?.focus();
  };

  const handleCopyResult = (lineId: number, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    soundFx.playClick();
    setCopiedLineId(lineId);
    setTimeout(() => setCopiedLineId(null), 1600);
  };

  const showDreamSection = !isMobileMode || mobilePane === 'dream';
  const showTerminalSection = !isMobileMode || mobilePane === 'terminal';

  return (
    <div className="bg-[#0E1219] text-[#EAE6DF] min-h-[calc(100vh-140px)]">
      <div
        className={`mx-auto ${
          isMobileMode
            ? 'max-w-2xl px-3 py-4 space-y-4'
            : 'max-w-6xl px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6'
        }`}
      >
        {/* Mobile Segmented Switcher: Dream Journal vs CLI Terminal */}
        {isMobileMode && (
          <div className="grid grid-cols-2 gap-1.5 bg-[#161C28] p-1 rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setMobilePane('dream');
              }}
              className={`min-h-[44px] px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                mobilePane === 'dream'
                  ? 'bg-amber-500 text-[#0B0D11]'
                  : 'text-[#CBD2DD] hover:text-white'
              }`}
            >
              <Moon className="w-4 h-4 shrink-0" />
              <span>{t.dreamTabLabel(unlockedDreams.length)}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setMobilePane('terminal');
              }}
              className={`min-h-[44px] px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                mobilePane === 'terminal'
                  ? 'bg-emerald-500 text-[#0B0D11]'
                  : 'text-[#CBD2DD] hover:text-white'
              }`}
            >
              <Terminal className="w-4 h-4 shrink-0" />
              <span>{t.terminalTabLabel}</span>
            </button>
          </div>
        )}

        {/* Sleep & Dream Journal */}
        {showDreamSection && (
          <section
            className={`bg-[#141923] border border-white/10 rounded-2xl p-4 sm:p-6 flex flex-col gap-4 ${
              isMobileMode ? '' : 'lg:col-span-6 rounded-lg gap-5'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <Moon className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#F5F2EC]">
                    {t.journalTitle}
                  </h2>
                  <p className="text-xs text-[#949CA9]">{t.journalDesc}</p>
                </div>
              </div>
              <span className="text-xs font-mono-tabular text-amber-300/90">
                {t.unlockedCount(unlockedDreams.length)}
              </span>
            </div>

            <div
              className={
                isMobileMode
                  ? 'flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5'
                  : 'flex flex-wrap gap-1.5'
              }
            >
              {dreamEntries.map((entry) => {
                const unlocked = entry.day <= maxUnlockedDay;
                const isSelected = activeDream?.day === entry.day;
                return (
                  <button
                    key={entry.day}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => {
                      if (entry.day === 3 || entry.day >= 6) {
                        soundFx.playHorrorSting();
                      } else {
                        soundFx.playClick();
                      }
                      setSelectedDreamDay(entry.day);
                    }}
                    className={`rounded-lg text-xs font-mono-tabular transition-colors whitespace-nowrap shrink-0 ${
                      isMobileMode ? 'min-h-[44px] px-3.5' : 'px-3 py-1.5 rounded'
                    } ${
                      !unlocked
                        ? 'bg-[#0E1219] text-[#535A67] border border-white/5 cursor-not-allowed'
                        : isSelected
                        ? 'bg-amber-500 text-[#0B0D11] font-semibold cursor-pointer'
                        : 'bg-[#1B2230] text-[#CBD2DD] hover:bg-[#242D40] cursor-pointer'
                    }`}
                  >
                    {t.nightBtn(entry.day)}
                  </button>
                );
              })}
            </div>

            {activeDream && (
              <div className="bg-[#0E1219] border border-white/10 rounded-xl p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular text-[#9AA2B1]">
                  <span className="text-amber-400 font-semibold">{activeDream.nightLabel}</span>
                  <span>{activeDream.sleepTime}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#F5F2EC]">
                  {activeDream.title}
                </h3>
                <div
                  className={`space-y-3 text-[#D6D2C9] leading-[1.85] ${
                    isMobileMode ? 'text-base' : 'text-sm'
                  }`}
                >
                  {activeDream.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {activeDream.day === 7 && (
                  <div className="pt-2 border-t border-red-900/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={IMAGES.cultAltar}
                        alt={dreamHorror.nightmareCaption}
                        className="w-16 h-12 rounded object-cover border border-red-900/50 shrink-0"
                      />
                      <span className="text-xs text-red-200/80">{dreamHorror.nightmareCaption}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        triggerJumpscare({
                          caption: dreamHorror.scareWhisper,
                          durationMs: 1400,
                        })
                      }
                      className="min-h-[42px] px-3.5 rounded-lg bg-red-950/90 hover:bg-red-900 border border-red-500/40 text-xs font-semibold text-red-100 inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{dreamHorror.nightmarePeekBtn}</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* Computer Shop CLI Terminal */}
        {showTerminalSection && (
          <section
            className={`bg-[#090C11] border border-white/10 rounded-2xl flex flex-col overflow-hidden ${
              isMobileMode ? 'min-h-[480px]' : 'lg:col-span-6 rounded-lg min-h-[460px]'
            }`}
          >
            <div className="px-4 py-3 bg-[#121721] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono-tabular text-[#CBD5E1]">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span>ahhui-pc:~/repair-bench</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {['help', 'ls', 'clear'].map((quick) => (
                  <button
                    key={quick}
                    type="button"
                    onClick={() => runCommand(quick)}
                    className={`rounded bg-[#1D2534] hover:bg-[#283347] font-mono-tabular text-[#CBD5E1] cursor-pointer ${
                      isMobileMode ? 'min-h-[36px] px-3 text-xs' : 'px-2 py-0.5 text-[11px]'
                    }`}
                  >
                    {quick}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`flex-1 p-4 font-mono-tabular leading-relaxed space-y-2.5 overflow-y-auto ${
                isMobileMode ? 'text-[13px] max-h-[360px]' : 'text-xs max-h-[420px]'
              }`}
            >
              {lines.map((line) => {
                const copyable = line.kind === 'out' ? extractResultValue(line.text) : null;
                return (
                  <div key={line.id} className="space-y-1.5">
                    <pre
                      className={`whitespace-pre-wrap break-all font-mono-tabular ${
                        line.kind === 'cmd'
                          ? 'text-amber-300 font-semibold'
                          : line.kind === 'err'
                          ? 'text-rose-400'
                          : 'text-[#D6E0EC]'
                      }`}
                    >
                      {line.text}
                    </pre>
                    {isMobileMode && copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopyResult(line.id, copyable)}
                        className="min-h-[36px] px-2.5 rounded-lg border border-white/15 bg-[#151D2B] text-[11px] font-mono-tabular text-emerald-300 inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedLineId === line.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>{t.copiedResult}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{t.copyResultPrefix(copyable)}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile Quick-Action & Prefix Chips */}
            {isMobileMode && (
              <div className="px-3 py-2 bg-[#0D1119] border-t border-white/10 space-y-1.5">
                <div className="text-[11px] text-[#7F899B]">{t.quickPromptHint}</div>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  <button
                    type="button"
                    onClick={() => runCommand('cat laptop_cache.html')}
                    className="min-h-[36px] px-2.5 rounded-lg bg-[#1A2231] text-xs font-mono-tabular text-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    cat laptop_cache.html
                  </button>
                  <button
                    type="button"
                    onClick={() => runCommand('cat repair.log')}
                    className="min-h-[36px] px-2.5 rounded-lg bg-[#1A2231] text-xs font-mono-tabular text-[#CBD5E1] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    cat repair.log
                  </button>
                  <button
                    type="button"
                    onClick={() => runCommand('cat notes.txt')}
                    className="min-h-[36px] px-2.5 rounded-lg bg-[#1A2231] text-xs font-mono-tabular text-[#CBD5E1] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    cat notes.txt
                  </button>
                  {[
                    'hex2ascii ',
                    'b64decode ',
                    'reverse ',
                    'caesar ',
                    'unlock account.bak ',
                  ].map((prefix) => (
                    <button
                      key={prefix}
                      type="button"
                      onClick={() => handleInsertPrefix(prefix)}
                      className="min-h-[36px] px-2.5 rounded-lg border border-emerald-500/30 bg-emerald-950/30 text-xs font-mono-tabular text-emerald-300 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {prefix.trim()} …
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="p-3 bg-[#10151E] border-t border-white/10 flex items-center gap-2"
            >
              <span className="text-xs font-mono-tabular text-emerald-400 shrink-0">$</span>
              <input
                ref={inputRef}
                type="text"
                value={cmdInput}
                onChange={(e) => setCmdInput(e.target.value)}
                placeholder={t.cmdPlaceholder}
                className={`flex-1 bg-transparent font-mono-tabular text-white placeholder:text-[#636C7B] focus:outline-none ${
                  isMobileMode ? 'min-h-[40px] text-base' : 'text-xs'
                }`}
              />
              <button
                type="submit"
                className={`px-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  isMobileMode ? 'min-h-[44px]' : 'py-1.5 rounded'
                }`}
              >
                {t.runBtn}
              </button>
            </form>
          </section>
        )}
      </div>
    </div>
  );
}
