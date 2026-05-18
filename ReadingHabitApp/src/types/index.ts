export type GoalType = 'pages_per_day' | 'minutes_per_day' | 'finish_by';

export interface Book {
  id: number;
  title: string;
  fileUri: string;
  totalPages: number | null;    // null = unknown / not yet detected
  currentPage: number;
  startDate: string;            // ISO date string YYYY-MM-DD
  goalType: GoalType;
  goalValue: number | null;     // pages/day or minutes/day value
  finishByDate: string | null;  // ISO date YYYY-MM-DD, used when goalType === 'finish_by'
  dailyPages: number;           // pre-computed, recalculated after each skip
  streak: number;
  skipsRemaining: number;
  createdAt: string;
  isActive: boolean;
}

export interface DailySession {
  id: number;
  bookId: number;
  date: string;                 // YYYY-MM-DD
  startPage: number;
  endPage: number;
  pagesAssigned: number;
  completed: boolean;
  skipped: boolean;
  completedAt: string | null;
}

export interface NotificationPrefs {
  enabled: boolean;
  hour: number;
  minute: number;
}
