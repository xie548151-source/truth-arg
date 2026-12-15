import { FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  FileCheck2,
  GraduationCap,
  KeyRound,
  Lock,
  ServerCrash,
  ShieldAlert,
} from 'lucide-react';
import { SUB_LOCK_HASHES } from '../../data/argData';
import { UI_STRINGS } from '../../data/locales/uiStrings';
import { Language } from '../../types/arg';
import { verifyAnswerHash } from '../../utils/cryptoVerify';
import { soundFx } from '../../utils/soundFx';

interface SchoolMisViewProps {
  language: Language;
  isMobileMode: boolean;
  misLoggedIn: boolean;
  misAuditUnlocked: boolean;
  onLoginSuccess: () => void;
  onUnlockAudit: () => void;
}

type MisTab = 'student' | 'access_log' | 'audit';

function decodeUtf8Bytes(bytes: number[]): string {
  return new TextDecoder('utf-8').decode(new Uint8Array(bytes));
}

function getLocalizedNames(language: Language) {
  if (language === 'en') {
    return {
      oldProtagonist: decodeUtf8Bytes([88, 105, 101, 32, 89, 117, 67, 104, 101, 110]),
      newProtagonist: decodeUtf8Bytes([76, 105, 110, 32, 89, 117, 67, 104, 101, 110]),
      femaleLead: decodeUtf8Bytes([83, 111, 110, 103, 32, 88, 105, 97, 111, 89, 117]),
    };
  }
  if (language === 'zh-Hans') {
    return {
      oldProtagonist: decodeUtf8Bytes([232, 176, 162, 229, 174, 135, 232, 190, 176]),
      newProtagonist: decodeUtf8Bytes([230, 158, 151, 229, 174, 135, 232, 190, 176]),
      femaleLead: decodeUtf8Bytes([229, 174, 139, 229, 176, 143, 233, 155, 168]),
    };
  }
  return {
    oldProtagonist: decodeUtf8Bytes([232, 172, 157, 229, 174, 135, 232, 190, 176]),
    newProtagonist: decodeUtf8Bytes([230, 158, 151, 229, 174, 135, 232, 190, 176]),
    femaleLead: decodeUtf8Bytes([229, 174, 139, 229, 176, 143, 233, 155, 168]),
  };
}

const HEX_EMERGENCY_CODE = String.fromCharCode(52, 52, 53, 53, 52, 53, 52, 67);

export function SchoolMisView({
  language,
  isMobileMode,
  misLoggedIn,
  misAuditUnlocked,
  onLoginSuccess,
  onUnlockAudit,
}: SchoolMisViewProps) {
  const t = UI_STRINGS[language].mis;
  const { oldProtagonist, newProtagonist, femaleLead } = getLocalizedNames(language);

  const [activeTab, setActiveTab] = useState<MisTab>('student');
  const [studentIdInput, setStudentIdInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [auditCodeInput, setAuditCodeInput] = useState('');
  const [auditError, setAuditError] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    const [idOk, pinOk] = await Promise.all([
      verifyAnswerHash(studentIdInput, SUB_LOCK_HASHES.misStudentId),
      verifyAnswerHash(pinInput, SUB_LOCK_HASHES.misPin),
    ]);
    if (idOk && pinOk) {
      soundFx.playSuccess();
      setLoginError('');
      setStudentIdInput('');
      setPinInput('');
      onLoginSuccess();
    } else {
      soundFx.playError();
      setLoginError(t.loginError);
    }
  };

  const handleUnlockAudit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await verifyAnswerHash(auditCodeInput, SUB_LOCK_HASHES.misAudit);
    if (ok) {
      soundFx.playSuccess();
      setAuditError('');
      setAuditCodeInput('');
      onUnlockAudit();
    } else {
      soundFx.playError();
      setAuditError(t.auditError);
    }
  };

  const handleCopyEmergencyHex = () => {
    navigator.clipboard?.writeText(HEX_EMERGENCY_CODE).catch(() => {});
    soundFx.playClick();
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <div className="bg-[#EEF2F6] text-[#1A2431] min-h-[calc(100vh-140px)]">
      {/* Institutional School MIS Header */}
      <div className="bg-[#0F3D5E] text-white border-b border-[#0A2940]">
        <div
          className={`mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 ${
            isMobileMode ? 'max-w-2xl px-4 py-4' : 'max-w-6xl px-4 sm:px-6 py-4 gap-4'
          }`}
        >
          <div className="flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-[#93C5FD] shrink-0" />
            <div>
              <div className="text-[11px] font-mono-tabular text-[#B6D5F0]">{t.portalSub}</div>
              <h2 className="text-lg font-bold tracking-tight">{t.portalTitle}</h2>
            </div>
          </div>

          <nav
            aria-label={t.navAria}
            className={
              isMobileMode
                ? 'grid grid-cols-3 gap-1.5 bg-[#0A2D46] p-1 rounded-xl'
                : 'flex flex-wrap items-center gap-1.5'
            }
          >
            {(
              [
                { id: 'student', label: t.tabs.student.mobile, desktopLabel: t.tabs.student.desktop },
                {
                  id: 'access_log',
                  label: t.tabs.access_log.mobile,
                  desktopLabel: t.tabs.access_log.desktop,
                },
                { id: 'audit', label: t.tabs.audit.mobile, desktopLabel: t.tabs.audit.desktop },
              ] as { id: MisTab; label: string; desktopLabel: string }[]
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setActiveTab(tab.id);
                  }}
                  className={`rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isMobileMode ? 'min-h-[44px] px-2 text-center' : 'px-3 py-1.5 rounded'
                  } ${
                    isActive
                      ? 'bg-white text-[#0F3D5E] font-semibold'
                      : 'text-[#DCEBF9] hover:bg-[#19517A]'
                  }`}
                >
                  {isMobileMode ? tab.label : tab.desktopLabel}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <div
        className={`mx-auto ${
          isMobileMode ? 'max-w-2xl px-3 py-4' : 'max-w-6xl px-4 sm:px-6 py-6'
        }`}
      >
        {/* Tab 1: Student Registry & Grades */}
        {activeTab === 'student' && (
          <>
            {!misLoggedIn ? (
              <div className="bg-white border border-[#CED9E5] rounded-2xl p-5 sm:p-8 max-w-md mx-auto my-3 sm:my-6 shadow-sm">
                <div className="flex items-center gap-2.5 text-[#0F3D5E] mb-2">
                  <KeyRound className="w-5 h-5" />
                  <h3 className="text-base font-bold">{t.loginHeading}</h3>
                </div>
                <p className="text-xs text-[#546478] leading-relaxed mb-5">{t.loginDesc}</p>

                <form onSubmit={handleLogin} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#334457] mb-1">
                      {t.studentIdLabel}
                    </label>
                    <input
                      type="text"
                      value={studentIdInput}
                      onChange={(e) => {
                        setStudentIdInput(e.target.value);
                        if (loginError) setLoginError('');
                      }}
                      placeholder={t.studentIdPlaceholder}
                      className={`w-full px-3 font-mono-tabular bg-[#F8FAFC] border border-[#C3D0DE] rounded-lg focus:outline-none focus:border-[#0F3D5E] ${
                        isMobileMode ? 'min-h-[46px] text-base' : 'py-2 text-sm rounded'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#334457] mb-1">
                      {t.pinLabel}
                    </label>
                    <input
                      type="password"
                      value={pinInput}
                      onChange={(e) => {
                        setPinInput(e.target.value);
                        if (loginError) setLoginError('');
                      }}
                      placeholder={t.pinPlaceholder}
                      className={`w-full px-3 font-mono-tabular bg-[#F8FAFC] border border-[#C3D0DE] rounded-lg focus:outline-none focus:border-[#0F3D5E] ${
                        isMobileMode ? 'min-h-[46px] text-base' : 'py-2 text-sm rounded'
                      }`}
                    />
                  </div>

                  {loginError && <p className="text-xs text-red-700">{loginError}</p>}

                  <button
                    type="submit"
                    className={`w-full px-4 rounded-lg bg-[#0F3D5E] text-white text-sm font-semibold hover:bg-[#16537E] transition-colors cursor-pointer ${
                      isMobileMode ? 'min-h-[48px]' : 'py-2.5 rounded'
                    }`}
                  >
                    {t.loginBtn}
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-white border border-[#CED9E5] rounded-xl p-4 sm:p-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E3EAF2]">
                    <div>
                      <div className="text-xs font-mono-tabular text-[#0F3D5E] font-semibold">
                        {t.recordHeaderMeta}
                      </div>
                      <h3 className="text-xl font-bold text-[#101C29] mt-1">
                        {t.recordName(newProtagonist, oldProtagonist)}
                      </h3>
                    </div>
                    <span className="text-xs font-mono-tabular text-[#4D5E72]">
                      {t.recordStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 text-sm">
                    <div className="p-4 rounded-xl bg-[#F7F9FC] border border-[#DFE7F0] space-y-1.5">
                      <div className="text-xs font-semibold text-[#4B5B70]">
                        {t.nameChangeTitle}
                      </div>
                      <p className="text-[#1F2D3D] leading-relaxed">
                        {t.nameChangeBody(oldProtagonist, newProtagonist)}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#F7F9FC] border border-[#DFE7F0] space-y-1.5">
                      <div className="text-xs font-semibold text-[#4B5B70]">
                        {t.teamInfoTitle}
                      </div>
                      <p className="text-[#1F2D3D] leading-relaxed">
                        {t.teamInfoBody(newProtagonist, femaleLead)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 p-4 rounded-xl bg-[#F0F6FC] border border-[#C6DAEE] text-xs text-[#1E3A5F] space-y-1">
                    <div className="font-semibold">{t.oldEmailNoteTitle}</div>
                    <p className="leading-relaxed">{t.oldEmailNoteBody}</p>
                  </div>
                </div>

                <div className="bg-white border border-[#CED9E5] rounded-xl overflow-hidden shadow-sm">
                  <div className="px-4 sm:px-5 py-3 bg-[#F4F7FA] border-b border-[#DCE4EE] text-xs font-semibold text-[#3B4C61]">
                    {t.scoreSectionTitle}
                  </div>

                  {isMobileMode ? (
                    <div className="divide-y divide-[#EDF1F6]">
                      <div className="p-4 space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-mono-tabular">
                          <span className="text-[#4B5B70]">105200 · {t.mobileStudentRowMeta}</span>
                          <span className="font-bold text-[#101C29]">{t.mobileScoreBadge}</span>
                        </div>
                        <div className="font-bold text-sm text-[#101C29]">
                          {t.recordName(newProtagonist, oldProtagonist)}
                        </div>
                        <div className="text-xs text-[#9A4E10] leading-relaxed">
                          {t.frozenNote}
                        </div>
                      </div>
                      <div className="p-4 space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-mono-tabular">
                          <span className="text-[#4B5B70]">105204 · {t.mobileStudentRowMeta}</span>
                          <span className="font-bold text-[#101C29]">{t.mobileScoreBadge}</span>
                        </div>
                        <div className="font-bold text-sm text-[#101C29]">{femaleLead}</div>
                        <div className="text-xs text-[#9A4E10] leading-relaxed">
                          {t.withdrawnNote}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-[#FAFBFD] border-b border-[#E3EAF2] text-[#536479]">
                            <th className="py-2.5 px-4 font-medium">{t.colId}</th>
                            <th className="py-2.5 px-4 font-medium">{t.colName}</th>
                            <th className="py-2.5 px-4 font-medium">{t.colClass}</th>
                            <th className="py-2.5 px-4 font-medium">{t.colRawScore}</th>
                            <th className="py-2.5 px-4 font-medium">{t.colSystemNote}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EDF1F6]">
                          <tr>
                            <td className="py-3 px-4 font-mono-tabular">105200</td>
                            <td className="py-3 px-4 font-semibold">
                              {t.recordName(newProtagonist, oldProtagonist)}
                            </td>
                            <td className="py-3 px-4">{t.class203Label}</td>
                            <td className="py-3 px-4 font-mono-tabular font-semibold">100.0</td>
                            <td className="py-3 px-4 text-[#9A4E10]">{t.frozenNote}</td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 font-mono-tabular">105204</td>
                            <td className="py-3 px-4 font-semibold">{femaleLead}</td>
                            <td className="py-3 px-4">{t.class203Label}</td>
                            <td className="py-3 px-4 font-mono-tabular font-semibold">100.0</td>
                            <td className="py-3 px-4 text-[#9A4E10]">{t.withdrawnNote}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}

        {/* Tab 2: Server Access Log */}
        {activeTab === 'access_log' && (
          <div className="bg-white border border-[#CED9E5] rounded-xl overflow-hidden shadow-sm">
            <div className="px-4 sm:px-5 py-4 bg-[#FAFBFD] border-b border-[#DCE4EE] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ServerCrash className="w-4 h-4 text-[#9A4E10] shrink-0" />
                <h3 className="text-sm font-bold text-[#142030]">{t.accessLogTitle}</h3>
              </div>
              <span className="text-xs font-mono-tabular text-[#5A6B80]">{t.accessLogHint}</span>
            </div>

            {isMobileMode ? (
              <div className="divide-y divide-[#EDF1F6]">
                {t.logRows.map((row) => (
                  <div
                    key={`${row.time}-${row.ip}`}
                    className={`p-4 space-y-1.5 ${row.highlight ? 'bg-[#FFF9ED]' : ''}`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono-tabular">
                      <span
                        className={
                          row.highlight ? 'font-semibold text-[#8A4B16]' : 'text-[#4B5B70]'
                        }
                      >
                        {row.time}
                      </span>
                      <span
                        className={`font-semibold ${
                          row.highlight
                            ? 'text-[#B45309]'
                            : row.ok
                            ? 'text-emerald-700'
                            : 'text-[#4B5B70]'
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                    <div
                      className={`text-xs font-mono-tabular ${
                        row.highlight ? 'font-bold text-[#8A4B16]' : 'text-[#1D2D3E]'
                      }`}
                    >
                      IP：{row.ip} · {t.colAccount}：{row.account}
                    </div>
                    <p
                      className={`text-sm ${
                        row.highlight ? 'text-[#4F2D0F] font-medium' : 'text-[#273445]'
                      }`}
                    >
                      {row.action}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#F4F7FA] border-b border-[#DCE4EE] text-[#536479]">
                      <th className="py-2.5 px-4 font-medium">{t.colTime}</th>
                      <th className="py-2.5 px-4 font-medium">{t.colIp}</th>
                      <th className="py-2.5 px-4 font-medium">{t.colAccount}</th>
                      <th className="py-2.5 px-4 font-medium">{t.colAction}</th>
                      <th className="py-2.5 px-4 font-medium">{t.colStatus}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF1F6] font-mono-tabular">
                    {t.logRows.map((row) => (
                      <tr
                        key={`${row.time}-${row.ip}`}
                        className={row.highlight ? 'bg-[#FFF9ED]' : ''}
                      >
                        <td
                          className={`py-2.5 px-4 ${
                            row.highlight ? 'font-semibold text-[#8A4B16]' : ''
                          }`}
                        >
                          {row.time}
                        </td>
                        <td
                          className={`py-2.5 px-4 ${
                            row.highlight ? 'font-bold text-[#8A4B16]' : ''
                          }`}
                        >
                          {row.ip}
                        </td>
                        <td className="py-2.5 px-4">{row.account}</td>
                        <td
                          className={`py-2.5 px-4 font-sans ${
                            row.highlight ? 'text-[#4F2D0F]' : ''
                          }`}
                        >
                          {row.action}
                        </td>
                        <td
                          className={`py-2.5 px-4 font-sans ${
                            row.highlight
                              ? 'text-[#B45309] font-semibold'
                              : row.ok
                              ? 'text-emerald-700'
                              : 'text-[#4B5B70]'
                          }`}
                        >
                          {row.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Confidential Audit Report */}
        {activeTab === 'audit' && (
          <>
            {!misAuditUnlocked ? (
              <div className="bg-white border border-[#CED9E5] rounded-2xl p-5 sm:p-8 max-w-lg mx-auto my-3 sm:my-6 shadow-sm">
                <div className="flex items-center gap-2.5 text-[#0F3D5E] mb-3">
                  <Lock className="w-5 h-5" />
                  <h3 className="text-base font-bold">{t.auditLockedTitle}</h3>
                </div>
                <p className="text-sm text-[#4F5B6D] leading-relaxed mb-5">{t.auditLockedDesc}</p>

                <form onSubmit={handleUnlockAudit} className="space-y-3">
                  <input
                    type="text"
                    value={auditCodeInput}
                    onChange={(e) => {
                      setAuditCodeInput(e.target.value);
                      if (auditError) setAuditError('');
                    }}
                    placeholder={t.auditPlaceholder}
                    className={`w-full px-3.5 font-mono-tabular bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#0F3D5E] ${
                      isMobileMode ? 'min-h-[46px] text-base' : 'py-2.5 text-sm rounded'
                    }`}
                  />
                  {auditError && <p className="text-xs text-red-700">{auditError}</p>}
                  <button
                    type="submit"
                    className={`w-full px-4 rounded-lg bg-[#0F3D5E] text-white text-sm font-semibold hover:bg-[#16537E] transition-colors cursor-pointer ${
                      isMobileMode ? 'min-h-[48px]' : 'py-2.5 rounded'
                    }`}
                  >
                    {t.auditUnlockBtn}
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-white border border-[#CED9E5] rounded-xl p-5 sm:p-8 space-y-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E3EAF2]">
                  <div className="flex items-center gap-2 text-[#0F3D5E]">
                    <FileCheck2 className="w-5 h-5 shrink-0" />
                    <h3 className="text-lg font-bold">{t.auditUnlockedTitle}</h3>
                  </div>
                  <span className="text-xs font-mono-tabular text-emerald-700 font-semibold">
                    {t.auditVerifiedBadge}
                  </span>
                </div>

                <div
                  className={`space-y-4 text-[#243142] leading-relaxed ${
                    isMobileMode ? 'text-[15px] leading-[1.8]' : 'text-sm'
                  }`}
                >
                  {t.auditParagraphs(femaleLead, newProtagonist).map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-[#141B26] text-[#E6ECF5] border border-[#2A374B] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-amber-400 font-mono-tabular mb-1.5">
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <span>{t.emergencyLabel}</span>
                    </div>
                    <div className="text-xl font-mono-tabular font-bold tracking-[0.2em] text-white">
                      {HEX_EMERGENCY_CODE}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmergencyHex}
                    className="min-h-[44px] px-3.5 rounded-lg bg-[#232F42] hover:bg-[#2F3F58] text-xs font-medium text-[#EAE6DF] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>{t.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{t.copyHexBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
