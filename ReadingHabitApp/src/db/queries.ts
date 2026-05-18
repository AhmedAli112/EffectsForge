import * as SQLite from 'expo-sqlite';
import { Book, DailySession } from '../types';

// ─── Row mappers ──────────────────────────────────────────────────────────────

function rowToBook(row: Record<string, unknown>): Book {
  return {
    id: row.id as number,
    title: row.title as string,
    fileUri: row.file_uri as string,
    totalPages: row.total_pages as number | null,
    currentPage: row.current_page as number,
    startDate: row.start_date as string,
    goalType: row.goal_type as Book['goalType'],
    goalValue: row.goal_value as number | null,
    finishByDate: row.finish_by_date as string | null,
    dailyPages: row.daily_pages as number,
    streak: row.streak as number,
    skipsRemaining: row.skips_remaining as number,
    createdAt: row.created_at as string,
    isActive: (row.is_active as number) === 1,
  };
}

function rowToSession(row: Record<string, unknown>): DailySession {
  return {
    id: row.id as number,
    bookId: row.book_id as number,
    date: row.date as string,
    startPage: row.start_page as number,
    endPage: row.end_page as number,
    pagesAssigned: row.pages_assigned as number,
    completed: (row.completed as number) === 1,
    skipped: (row.skipped as number) === 1,
    completedAt: row.completed_at as string | null,
  };
}

// ─── Books ────────────────────────────────────────────────────────────────────

export async function getAllBooks(db: SQLite.SQLiteDatabase): Promise<Book[]> {
  const rows = await db.getAllAsync<Record<string, unknown>>(
    'SELECT * FROM books WHERE is_active = 1 ORDER BY created_at DESC',
  );
  return rows.map(rowToBook);
}

export async function getBook(
  db: SQLite.SQLiteDatabase,
  id: number,
): Promise<Book | null> {
  const row = await db.getFirstAsync<Record<string, unknown>>(
    'SELECT * FROM books WHERE id = ?',
    [id],
  );
  return row ? rowToBook(row) : null;
}

export async function insertBook(
  db: SQLite.SQLiteDatabase,
  book: Omit<Book, 'id' | 'createdAt'>,
): Promise<number> {
  const result = await db.runAsync(
    `INSERT INTO books
       (title, file_uri, total_pages, current_page, start_date,
        goal_type, goal_value, finish_by_date, daily_pages,
        streak, skips_remaining, is_active)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      book.title,
      book.fileUri,
      book.totalPages ?? null,
      book.currentPage,
      book.startDate,
      book.goalType,
      book.goalValue ?? null,
      book.finishByDate ?? null,
      book.dailyPages,
      book.streak,
      book.skipsRemaining,
      book.isActive ? 1 : 0,
    ],
  );
  return result.lastInsertRowId;
}

export async function updateBook(
  db: SQLite.SQLiteDatabase,
  book: Book,
): Promise<void> {
  await db.runAsync(
    `UPDATE books SET
       title = ?, file_uri = ?, total_pages = ?, current_page = ?,
       goal_type = ?, goal_value = ?, finish_by_date = ?,
       daily_pages = ?, streak = ?, skips_remaining = ?, is_active = ?
     WHERE id = ?`,
    [
      book.title,
      book.fileUri,
      book.totalPages ?? null,
      book.currentPage,
      book.goalType,
      book.goalValue ?? null,
      book.finishByDate ?? null,
      book.dailyPages,
      book.streak,
      book.skipsRemaining,
      book.isActive ? 1 : 0,
      book.id,
    ],
  );
}

export async function deleteBook(
  db: SQLite.SQLiteDatabase,
  id: number,
): Promise<void> {
  await db.runAsync('UPDATE books SET is_active = 0 WHERE id = ?', [id]);
}

// ─── Sessions ─────────────────────────────────────────────────────────────────

export async function getSessionForDate(
  db: SQLite.SQLiteDatabase,
  bookId: number,
  date: string,
): Promise<DailySession | null> {
  const row = await db.getFirstAsync<Record<string, unknown>>(
    'SELECT * FROM sessions WHERE book_id = ? AND date = ?',
    [bookId, date],
  );
  return row ? rowToSession(row) : null;
}

export async function getTodaySession(
  db: SQLite.SQLiteDatabase,
  bookId: number,
): Promise<DailySession | null> {
  const today = new Date().toISOString().split('T')[0];
  return getSessionForDate(db, bookId, today);
}

export async function upsertSession(
  db: SQLite.SQLiteDatabase,
  bookId: number,
  date: string,
  startPage: number,
  endPage: number,
  pagesAssigned: number,
): Promise<DailySession> {
  const existing = await getSessionForDate(db, bookId, date);
  if (existing) return existing;

  const result = await db.runAsync(
    `INSERT OR IGNORE INTO sessions
       (book_id, date, start_page, end_page, pages_assigned)
     VALUES (?, ?, ?, ?, ?)`,
    [bookId, date, startPage, endPage, pagesAssigned],
  );
  return {
    id: result.lastInsertRowId,
    bookId,
    date,
    startPage,
    endPage,
    pagesAssigned,
    completed: false,
    skipped: false,
    completedAt: null,
  };
}

export async function completeSession(
  db: SQLite.SQLiteDatabase,
  sessionId: number,
): Promise<void> {
  const now = new Date().toISOString();
  await db.runAsync(
    'UPDATE sessions SET completed = 1, completed_at = ? WHERE id = ?',
    [now, sessionId],
  );
}

export async function skipSession(
  db: SQLite.SQLiteDatabase,
  sessionId: number,
): Promise<void> {
  await db.runAsync(
    'UPDATE sessions SET skipped = 1 WHERE id = ?',
    [sessionId],
  );
}

// ─── Settings ─────────────────────────────────────────────────────────────────

export async function getSetting(
  db: SQLite.SQLiteDatabase,
  key: string,
): Promise<string | null> {
  const row = await db.getFirstAsync<{ value: string }>(
    'SELECT value FROM settings WHERE key = ?',
    [key],
  );
  return row?.value ?? null;
}

export async function setSetting(
  db: SQLite.SQLiteDatabase,
  key: string,
  value: string,
): Promise<void> {
  await db.runAsync(
    'INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)',
    [key, value],
  );
}
