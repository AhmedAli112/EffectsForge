import { GoalType } from '../types';

const MINUTES_PER_PAGE = 2; // assumed average reading speed

export function calculateDailyPages(
  goalType: GoalType,
  goalValue: number | null,
  totalPages: number | null,
  currentPage: number,
  finishByDate: string | null,
): number {
  switch (goalType) {
    case 'pages_per_day':
      return Math.max(1, goalValue ?? 10);

    case 'minutes_per_day':
      return Math.max(1, Math.ceil((goalValue ?? 20) / MINUTES_PER_PAGE));

    case 'finish_by': {
      if (!finishByDate || !totalPages) return goalValue ?? 10;
      const today = startOfDay(new Date());
      const finish = startOfDay(new Date(finishByDate));
      const daysLeft = Math.max(
        1,
        Math.ceil((finish.getTime() - today.getTime()) / MS_PER_DAY),
      );
      const pagesLeft = Math.max(0, totalPages - currentPage);
      return Math.max(1, Math.ceil(pagesLeft / daysLeft));
    }

    default:
      return 10;
  }
}

/** Recalculate daily pages after a skip is used (redistributes skipped load). */
export function recalculateAfterSkip(
  goalType: GoalType,
  goalValue: number | null,
  totalPages: number | null,
  currentPage: number,
  finishByDate: string | null,
): number {
  if (goalType === 'finish_by') {
    // Advance "today" by 1 so the skipped day is excluded
    const tomorrow = startOfDay(new Date());
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (finishByDate && totalPages) {
      const finish = startOfDay(new Date(finishByDate));
      const daysLeft = Math.max(
        1,
        Math.ceil((finish.getTime() - tomorrow.getTime()) / MS_PER_DAY),
      );
      const pagesLeft = Math.max(0, totalPages - currentPage);
      return Math.max(1, Math.ceil(pagesLeft / daysLeft));
    }
  }
  return calculateDailyPages(goalType, goalValue, totalPages, currentPage, finishByDate);
}

export function progressPercent(
  currentPage: number,
  totalPages: number | null,
): number {
  if (!totalPages || totalPages === 0) return 0;
  return Math.min(100, Math.round((currentPage / totalPages) * 100));
}

export function estimatedDaysLeft(
  totalPages: number | null,
  currentPage: number,
  dailyPages: number,
): number | null {
  if (!totalPages) return null;
  const left = Math.max(0, totalPages - currentPage);
  return Math.ceil(left / dailyPages);
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function startOfDay(d: Date): Date {
  const c = new Date(d);
  c.setHours(0, 0, 0, 0);
  return c;
}

export function todayString(): string {
  return new Date().toISOString().split('T')[0];
}

export function yesterdayString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}
