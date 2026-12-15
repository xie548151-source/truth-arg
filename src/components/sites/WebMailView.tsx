import { FormEvent, useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowLeft,
  ChevronRight,
  Code2,
  FileEdit,
  Inbox,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  Send,
  ShieldCheck,
  Unlock,
  UserCheck,
} from 'lucide-react';
import { getLocalizedArgData, SUB_LOCK_HASHES } from '../../data/argData';
import { UI_STRINGS } from '../../data/locales/uiStrings';
import { EmailAccount, EmailItem, Language } from '../../types/arg';
import { verifyAnswerHash } from '../../utils/cryptoVerify';
import { soundFx } from '../../utils/soundFx';

interface WebMailViewProps {
  language: Language;
  isMobileMode: boolean;
  emailVaultUnlocked: boolean;
  oldEmailUnlocked: boolean;
  onUnlockVault: () => void;
  onUnlockOldEmail: () => void;
}

type MailFolder = EmailItem['folder'];

const OLD_QMAIL_ADDRESS = String.fromCharCode(
  120, 105, 101, 95, 121, 117, 99, 104, 101, 110, 50, 48, 48, 64, 113, 109, 97, 105, 108, 46, 116, 119
);

export function WebMailView({
  language,
  isMobileMode,
  emailVaultUnlocked,
  oldEmailUnlocked,
  onUnlockVault,
  onUnlockOldEmail,
}: WebMailViewProps) {
  const t = UI_STRINGS[language].email;
  const { emailItems } = getLocalizedArgData(language);

  const [viewMode, setViewMode] = useState<'mailbox' | 'login'>('mailbox');
  const [activeAccount, setActiveAccount] = useState<EmailAccount>('current');
  const [activeFolder, setActiveFolder] = useState<MailFolder>('inbox');
  const [selectedMailId, setSelectedMailId] = useState<string>('mail-anonymous-cctv');
  const [mobileSubView, setMobileSubView] = useState<'list' | 'detail'>('list');
  const [showRawHeaders, setShowRawHeaders] = useState(false);

  const [vaultPasscode, setVaultPasscode] = useState('');
  const [vaultError, setVaultError] = useState('');

  const [loginAccountInput, setLoginAccountInput] = useState('');
  const [loginPasswordInput, setLoginPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const currentFolders: { id: MailFolder; label: string; icon: typeof Inbox }[] = [
    { id: 'inbox', label: t.folders.inbox, icon: Inbox },
    { id: 'drafts', label: t.folders.drafts, icon: FileEdit },
    { id: 'spam', label: t.folders.spam, icon: AlertOctagon },
    { id: 'vault', label: t.folders.vault, icon: Lock },
  ];

  const oldFolders: { id: MailFolder; label: string; icon: typeof Inbox }[] = [
    { id: 'inbox', label: t.folders.inbox, icon: Inbox },
    { id: 'sent', label: t.folders.sent, icon: Send },
    { id: 'drafts', label: t.folders.drafts, icon: FileEdit },
  ];

  const folders = activeAccount === 'current' ? currentFolders : oldFolders;

  const accountEmails = useMemo(
    () => emailItems.filter((item) => item.account === activeAccount),
    [activeAccount, emailItems]
  );

  const folderEmails = useMemo(
    () => accountEmails.filter((item) => item.folder === activeFolder),
    [accountEmails, activeFolder]
  );

  const activeMail =
    folderEmails.find((item) => item.id === selectedMailId) ?? folderEmails[0] ?? null;

  const enterMailbox = (account: EmailAccount) => {
    setActiveAccount(account);
    setViewMode('mailbox');
    setActiveFolder('inbox');
    setMobileSubView('list');
    setShowRawHeaders(false);
    setVaultError('');
    setLoginError('');
    const first =
      account === 'current'
        ? emailItems.find((i) => i.id === 'mail-anonymous-cctv') ??
          emailItems.find((i) => i.account === 'current' && i.folder === 'inbox')
        : emailItems.find((i) => i.account === 'old' && i.folder === 'inbox');
    if (first) setSelectedMailId(first.id);
  };

  const handleLogoutToSwitch = () => {
    soundFx.playClick();
    setLoginAccountInput('');
    setLoginPasswordInput('');
    setLoginError('');
    setViewMode('login');
  };

  const handleSelectFolder = (folder: MailFolder) => {
    soundFx.playClick();
    setActiveFolder(folder);
    setMobileSubView('list');
    setShowRawHeaders(false);
    setVaultError('');
    const first = accountEmails.find((item) => item.folder === folder);
    if (first) setSelectedMailId(first.id);
  };

  const handleSelectMail = (mailId: string) => {
    soundFx.playClick();
    setSelectedMailId(mailId);
    setShowRawHeaders(false);
    if (isMobileMode) {
      setMobileSubView('detail');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleUnlockVault = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await verifyAnswerHash(vaultPasscode, SUB_LOCK_HASHES.emailVault);
    if (ok) {
      soundFx.playSuccess();
      setVaultError('');
      setVaultPasscode('');
      onUnlockVault();
    } else {
      soundFx.playError();
      setVaultError(t.vaultError);
    }
  };

  const handleAccountLogin = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedAcc = loginAccountInput.trim().toLowerCase();
    if (trimmedAcc === 'ahhui.pc@repair.local') {
      soundFx.playSuccess();
      enterMailbox('current');
      return;
    }

    const [accOk, pwdOk] = await Promise.all([
      verifyAnswerHash(loginAccountInput, SUB_LOCK_HASHES.oldEmailAccount),
      verifyAnswerHash(loginPasswordInput, SUB_LOCK_HASHES.oldEmailPassword),
    ]);
    if (accOk && pwdOk) {
      soundFx.playSuccess();
      onUnlockOldEmail();
      enterMailbox('old');
    } else {
      soundFx.playError();
      setLoginError(t.loginError);
    }
  };

  const displayAddress = (addr: string, isOldSelf?: boolean) =>
    isOldSelf && oldEmailUnlocked ? OLD_QMAIL_ADDRESS : addr;

  const showMailList = !isMobileMode || mobileSubView === 'list';
  const showMailDetail = !isMobileMode || mobileSubView === 'detail';

  return (
    <div className="bg-[#F3F5F9] text-[#1C2430] min-h-[calc(100vh-140px)]">
      {/* WebMail Top Client Header */}
      <div className="bg-white border-b border-[#DCE2EC]">
        <div
          className={`mx-auto flex flex-wrap items-center justify-between gap-2.5 ${
            isMobileMode ? 'max-w-2xl px-4 py-3' : 'max-w-6xl px-4 sm:px-6 py-3.5 gap-3'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Mail className="w-5 h-5 text-[#2563EB] shrink-0" />
            <div className="min-w-0">
              <div className="font-bold text-base text-[#151D28]">{t.clientTitle}</div>
              <div className="text-xs text-[#647185] font-mono-tabular truncate">
                {viewMode === 'login'
                  ? t.loginSubtitle
                  : activeAccount === 'current'
                  ? 'ahhui.pc@repair.local'
                  : OLD_QMAIL_ADDRESS}
              </div>
            </div>
          </div>

          {viewMode === 'mailbox' ? (
            <div className="flex items-center gap-3 shrink-0">
              <span className="hidden sm:inline text-xs font-mono-tabular text-[#5A6678]">
                {activeAccount === 'current' && emailVaultUnlocked
                  ? t.vaultUnlockedStatus
                  : t.loggedInStatus}
              </span>
              <button
                type="button"
                onClick={handleLogoutToSwitch}
                className={`inline-flex items-center gap-1.5 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] hover:bg-[#EEF2F7] text-xs font-medium text-[#334155] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMobileMode ? 'min-h-[44px]' : 'py-1.5 rounded'
                }`}
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.logoutSwitchBtn}</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                enterMailbox('current');
              }}
              className="min-h-[44px] px-2 text-xs text-[#2563EB] font-medium hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.backToStudioBtn}
            </button>
          )}
        </div>
      </div>

      {/* Login View vs Mailbox View */}
      {viewMode === 'login' ? (
        <div className="max-w-md mx-auto px-4 py-8 sm:py-10">
          <div className="bg-white border border-[#DCE2EC] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-2.5">
              <KeyRound className="w-5 h-5 text-[#2563EB]" />
              <div>
                <h3 className="text-base font-bold text-[#151D28]">{t.loginHeading}</h3>
                <p className="text-xs text-[#647185] mt-0.5">{t.loginDesc}</p>
              </div>
            </div>

            <form onSubmit={handleAccountLogin} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  {t.accountLabel}
                </label>
                <input
                  type="text"
                  value={loginAccountInput}
                  onChange={(e) => {
                    setLoginAccountInput(e.target.value);
                    if (loginError) setLoginError('');
                  }}
                  placeholder={t.accountPlaceholder}
                  className={`w-full px-3.5 font-mono-tabular bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#151D28] focus:outline-none focus:border-[#2563EB] ${
                    isMobileMode ? 'min-h-[46px] text-base' : 'py-2.5 text-sm rounded'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  {t.passwordLabel}
                </label>
                <input
                  type="password"
                  value={loginPasswordInput}
                  onChange={(e) => {
                    setLoginPasswordInput(e.target.value);
                    if (loginError) setLoginError('');
                  }}
                  placeholder={t.passwordPlaceholder}
                  className={`w-full px-3.5 font-mono-tabular bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#151D28] focus:outline-none focus:border-[#2563EB] ${
                    isMobileMode ? 'min-h-[46px] text-base' : 'py-2.5 text-sm rounded'
                  }`}
                />
              </div>

              {loginError && <p className="text-xs text-red-700">{loginError}</p>}

              <button
                type="submit"
                className={`w-full px-4 rounded-lg bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer ${
                  isMobileMode ? 'min-h-[48px]' : 'py-2.5 rounded'
                }`}
              >
                {t.loginSubmitBtn}
              </button>
            </form>

            {/* Saved local browser sessions */}
            <div className="pt-4 border-t border-[#E2E8F0] space-y-2">
              <div className="text-xs font-semibold text-[#647185]">{t.savedSessionsLabel}</div>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  enterMailbox('current');
                }}
                className="w-full min-h-[52px] flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#DCE2EC] bg-[#F8FAFC] hover:bg-[#EEF3FB] text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <UserCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <div>
                    <div className="text-xs font-mono-tabular font-semibold text-[#151D28]">
                      ahhui.pc@repair.local
                    </div>
                    <div className="text-[11px] text-[#647185]">{t.studioSublabel}</div>
                  </div>
                </div>
                <span className="text-xs text-[#2563EB] font-medium">{t.loginShortBtn}</span>
              </button>

              {oldEmailUnlocked && (
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    enterMailbox('old');
                  }}
                  className="w-full min-h-[52px] flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#DCE2EC] bg-[#F8FAFC] hover:bg-[#EEF3FB] text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <div className="text-xs font-mono-tabular font-semibold text-[#151D28]">
                        {OLD_QMAIL_ADDRESS}
                      </div>
                      <div className="text-[11px] text-[#647185]">{t.verifiedSessionSublabel}</div>
                    </div>
                  </div>
                  <span className="text-xs text-[#2563EB] font-medium">{t.loginShortBtn}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`mx-auto ${
            isMobileMode
              ? 'max-w-2xl px-3 py-4 space-y-3.5'
              : 'max-w-6xl px-4 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-4'
          }`}
        >
          {/* Folder Switcher: Horizontal Scroll Strip on Mobile, Sidebar on Desktop */}
          {isMobileMode ? (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {folders.map((folder) => {
                const Icon =
                  activeAccount === 'current' && folder.id === 'vault' && emailVaultUnlocked
                    ? Unlock
                    : folder.icon;
                const count = accountEmails.filter((e) => e.folder === folder.id).length;
                const isSelected = activeFolder === folder.id;
                return (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={() => handleSelectFolder(folder.id)}
                    className={`min-h-[44px] px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
                        : 'bg-white text-[#394556] border-[#DCE2EC] hover:bg-[#F4F6FA]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{folder.label}</span>
                    <span
                      className={`font-mono-tabular text-[11px] ${
                        isSelected ? 'text-blue-100' : 'text-[#6B788B]'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <aside className="lg:col-span-3 bg-white border border-[#DCE2EC] rounded p-3 space-y-1 self-start">
              <div className="px-3 py-1.5 text-[11px] font-mono-tabular text-[#647185] border-b border-[#EDF1F6] mb-1 truncate">
                {activeAccount === 'current' ? 'ahhui.pc@repair.local' : OLD_QMAIL_ADDRESS}
              </div>
              {folders.map((folder) => {
                const Icon =
                  activeAccount === 'current' && folder.id === 'vault' && emailVaultUnlocked
                    ? Unlock
                    : folder.icon;
                const count = accountEmails.filter((e) => e.folder === folder.id).length;
                const isSelected = activeFolder === folder.id;
                return (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={() => handleSelectFolder(folder.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-sm font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#EAF1FD] text-[#1D4ED8]'
                        : 'text-[#394556] hover:bg-[#F4F6FA]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{folder.label}</span>
                    </span>
                    <span className="text-xs font-mono-tabular text-[#6B788B]">{count}</span>
                  </button>
                );
              })}
            </aside>
          )}

          {/* Mail Content Area */}
          <div className={isMobileMode ? '' : 'lg:col-span-9'}>
            {activeAccount === 'current' && activeFolder === 'vault' && !emailVaultUnlocked ? (
              <div className="bg-white border border-[#DCE2EC] rounded-2xl p-5 sm:p-10 max-w-lg mx-auto my-2 sm:my-6">
                <div className="flex items-center gap-2.5 text-[#1D4ED8] mb-3">
                  <ShieldCheck className="w-5 h-5" />
                  <h3 className="text-base font-bold text-[#151D28]">{t.vaultTitle}</h3>
                </div>
                <p className="text-sm text-[#4F5B6D] leading-relaxed mb-5">{t.vaultDesc}</p>

                <form onSubmit={handleUnlockVault} className="space-y-3">
                  <input
                    type="text"
                    value={vaultPasscode}
                    onChange={(e) => {
                      setVaultPasscode(e.target.value);
                      if (vaultError) setVaultError('');
                    }}
                    placeholder={t.vaultPlaceholder}
                    className={`w-full px-3.5 font-mono-tabular bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#151D28] focus:outline-none focus:border-[#2563EB] ${
                      isMobileMode ? 'min-h-[46px] text-base' : 'py-2.5 text-sm rounded'
                    }`}
                  />
                  {vaultError && <p className="text-xs text-red-700">{vaultError}</p>}
                  <button
                    type="submit"
                    className={`w-full px-4 rounded-lg bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer ${
                      isMobileMode ? 'min-h-[48px]' : 'py-2.5 rounded'
                    }`}
                  >
                    {t.vaultUnlockBtn}
                  </button>
                </form>
              </div>
            ) : (
              <div className={isMobileMode ? 'space-y-3' : 'grid grid-cols-1 md:grid-cols-12 gap-4'}>
                {/* Message List */}
                {showMailList && (
                  <div
                    className={`bg-white border border-[#DCE2EC] rounded-xl overflow-hidden self-start ${
                      isMobileMode ? '' : 'md:col-span-5 rounded'
                    }`}
                  >
                    <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-[#E3E8F0] text-xs font-semibold text-[#536073]">
                      {t.mailListHeading}
                    </div>
                    <div className="divide-y divide-[#EDF1F6]">
                      {folderEmails.map((mail) => {
                        const isSelected = !isMobileMode && activeMail?.id === mail.id;
                        return (
                          <button
                            key={mail.id}
                            type="button"
                            onClick={() => handleSelectMail(mail.id)}
                            className={`w-full text-left p-4 transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                              isSelected
                                ? 'bg-[#EDF3FE]'
                                : 'hover:bg-[#F8FAFC] active:bg-[#EDF3FE]'
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular text-[#647185]">
                                <span className="truncate font-medium text-[#2A3545]">
                                  {displayAddress(mail.sender, mail.isOldSelfSender)}
                                </span>
                                <span className="shrink-0">{mail.date}</span>
                              </div>
                              <div
                                className={`font-bold text-[#151D28] mt-1 leading-snug ${
                                  isMobileMode ? 'text-[15px]' : 'text-sm'
                                }`}
                              >
                                {mail.subject}
                              </div>
                              <p className="text-xs text-[#5B687B] mt-1 line-clamp-2">
                                {mail.preview}
                              </p>
                            </div>
                            {isMobileMode && (
                              <ChevronRight className="w-5 h-5 text-[#8A97AB] shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Message Body */}
                {showMailDetail && activeMail && (
                  <div className={isMobileMode ? 'space-y-3' : 'md:col-span-7'}>
                    {isMobileMode && (
                      <button
                        type="button"
                        onClick={() => {
                          soundFx.playClick();
                          setMobileSubView('list');
                          window.scrollTo({ top: 0, behavior: 'auto' });
                        }}
                        className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#CBD5E1] text-sm font-semibold text-[#151D28] inline-flex items-center gap-2 shadow-sm cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>{t.backToList}</span>
                      </button>
                    )}

                    <div className="bg-white border border-[#DCE2EC] rounded-xl p-4 sm:p-6">
                      <div className="pb-4 border-b border-[#E5EAEF] space-y-2.5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <h3 className="text-lg font-bold text-[#151D28] leading-snug">
                            {activeMail.subject}
                          </h3>
                          {activeMail.rawHeaders && (
                            <button
                              type="button"
                              onClick={() => {
                                soundFx.playClick();
                                setShowRawHeaders((prev) => !prev);
                              }}
                              className={`inline-flex items-center justify-center gap-1.5 px-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-xs font-medium text-[#334155] hover:bg-[#EEF2F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                isMobileMode ? 'min-h-[44px] w-full sm:w-auto' : 'py-1 rounded'
                              }`}
                            >
                              <Code2 className="w-3.5 h-3.5" />
                              <span>
                                {showRawHeaders ? t.hideHeadersBtn : t.showHeadersBtn}
                              </span>
                            </button>
                          )}
                        </div>
                        <div className="text-xs font-mono-tabular text-[#5E6B7E] space-y-0.5 break-all">
                          <div>
                            {t.senderPrefix}
                            {displayAddress(activeMail.sender, activeMail.isOldSelfSender)}
                          </div>
                          <div>
                            {t.recipientPrefix}
                            {displayAddress(activeMail.recipient, activeMail.isOldSelfRecipient)}
                          </div>
                          <div>
                            {t.timePrefix}
                            {activeMail.date}
                          </div>
                        </div>
                      </div>

                      {showRawHeaders && activeMail.rawHeaders && (
                        <pre className="my-4 p-3.5 rounded-lg bg-[#141A24] text-[#D2DCEA] text-xs font-mono-tabular overflow-x-auto leading-relaxed">
                          <code>{activeMail.rawHeaders}</code>
                        </pre>
                      )}

                      <div
                        className={`mt-4 space-y-3 text-[#273242] leading-relaxed ${
                          isMobileMode ? 'text-[15px] leading-[1.75]' : 'text-sm'
                        }`}
                      >
                        {activeMail.body.map((p, idx) => (
                          <p key={idx} className="whitespace-pre-wrap font-sans">
                            {p}
                          </p>
                        ))}
                      </div>

                      {activeMail.timelineRows && (
                        <div className="mt-5 border border-[#DCE2EC] rounded-xl overflow-hidden">
                          <div className="px-3.5 py-2.5 bg-[#F4F7FB] border-b border-[#DCE2EC] text-xs font-semibold text-[#334155]">
                            {t.timelineHeading}
                          </div>

                          {isMobileMode ? (
                            <div className="divide-y divide-[#EDF1F6]">
                              {activeMail.timelineRows.map((row) => (
                                <div key={row.camId} className="p-3.5 space-y-1.5">
                                  <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                                    <span className="font-bold text-[#1D4ED8]">{row.camId}</span>
                                    <span className="font-semibold text-[#151D28]">{row.time}</span>
                                  </div>
                                  <div className="text-xs font-semibold text-[#273242]">
                                    {row.location}
                                  </div>
                                  <p className="text-xs text-[#435063] leading-relaxed">
                                    {row.summary}
                                  </p>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="overflow-x-auto">
                              <table className="w-full text-left text-xs border-collapse">
                                <thead>
                                  <tr className="bg-[#FAFBFD] border-b border-[#E5EAEF] text-[#5B687B]">
                                    <th className="py-2 px-3 font-medium">{t.colCam}</th>
                                    <th className="py-2 px-3 font-medium">{t.colHostTime}</th>
                                    <th className="py-2 px-3 font-medium">{t.colLocation}</th>
                                    <th className="py-2 px-3 font-medium">{t.colSummary}</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-[#EDF1F6]">
                                  {activeMail.timelineRows.map((row) => (
                                    <tr key={row.camId} className="align-top">
                                      <td className="py-2.5 px-3 font-mono-tabular font-semibold text-[#1D4ED8] whitespace-nowrap">
                                        {row.camId}
                                      </td>
                                      <td className="py-2.5 px-3 font-mono-tabular font-semibold text-[#151D28] whitespace-nowrap">
                                        {row.time}
                                      </td>
                                      <td className="py-2.5 px-3 text-[#273242] whitespace-nowrap">
                                        {row.location}
                                      </td>
                                      <td className="py-2.5 px-3 text-[#435063] leading-relaxed">
                                        {row.summary}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
