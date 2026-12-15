export type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'ENDING';

export type DeviceMode = 'desktop' | 'mobile';

export type Language = 'zh-Hant' | 'zh-Hans' | 'en';

export type SiteId = 'news' | 'forum' | 'email' | 'mis' | 'dream_shell';

export type NewsCategoryKey = 'crime' | 'education' | 'civic' | 'people';

export interface NewsArticle {
  id: string;
  year: number;
  categoryKey?: NewsCategoryKey;
  category: string;
  title: string;
  date: string;
  author: string;
  summary: string;
  keywords?: string[];
  paragraphs: string[];
  hasRedactedNotice?: boolean;
  htmlSource?: string;
}

export interface ForumPost {
  floor: string;
  author: string;
  time: string;
  content: string;
  hiddenBySystem?: boolean;
}

export interface ForumThread {
  id: string;
  boardId: 'public_2026' | 'club_2026' | 'archive_other' | 'public' | 'class203' | 'secret_cs';
  year: number;
  boardLabel: string;
  title: string;
  author: string;
  date: string;
  replyCount: number;
  keywords?: string[];
  posts: ForumPost[];
}

export type EmailAccount = 'current' | 'old';

export interface EmailItem {
  id: string;
  account: EmailAccount;
  folder: 'inbox' | 'sent' | 'drafts' | 'spam' | 'vault';
  sender: string;
  recipient: string;
  isOldSelfSender?: boolean;
  isOldSelfRecipient?: boolean;
  subject: string;
  date: string;
  preview: string;
  body: string[];
  rawHeaders?: string;
  timelineRows?: {
    camId: string;
    time: string;
    location: string;
    summary: string;
  }[];
}

export interface DreamEntry {
  day: number;
  nightLabel: string;
  sleepTime: string;
  title: string;
  paragraphs: string[];
}

export interface DayObjective {
  day: number;
  code: string;
  title: string;
  objectiveSummary: string;
  question: string;
  placeholder: string;
  acceptedHashes: string[];
  solvedClueSummary: string;
  hints: string[];
}

export interface DiscoveredClue {
  day: number;
  title: string;
  text: string;
  discoveredAt: string;
}

export type EndingId = 'bad_1' | 'bad_2' | 'bad_3' | 'bad_4' | 'bad_5' | 'good' | 'true';

export type EndingTier = 'bad' | 'good' | 'true';

export interface ArgSaveState {
  phase: GamePhase;
  deviceMode: DeviceMode | null;
  language: Language;
  currentDay: number;
  solvedDays: number[];
  bbsSecretUnlocked: boolean;
  emailVaultUnlocked: boolean;
  oldEmailUnlocked: boolean;
  misLoggedIn: boolean;
  misAuditUnlocked: boolean;
  discoveredClues: DiscoveredClue[];
  playerNotes: string;
  hintsUsed: number;
  startedAt: number;
  completedAt: number | null;
  selectedEndingId: EndingId | null;
  unlockedEndings: EndingId[];
  soundEnabled: boolean;
}
