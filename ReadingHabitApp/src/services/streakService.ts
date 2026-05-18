import * as SQLite from 'expo-sqlite';
import { getAllBooks, getSessionForDate, updateBook } from '../db/queries';
import { yesterdayString } from './pacing';

/**
 * Called once on app launch. For every active book that had a session yesterday
 * that was neither completed nor skipped, we break the streak.
 */
export async function auditStreaksOnLaunch(
  db: SQLite.SQLiteDatabase,
): Promise<void> {
  const books = await getAllBooks(db);
  const yesterday = yesterdayString();

  for (const book of books) {
    if (!book.isActive || book.streak === 0) continue;

    const session = await getSessionForDate(db, book.id, yesterday);

    // Had an assigned session yesterday that was ignored → streak broken
    if (session && !session.completed && !session.skipped) {
      await updateBook(db, { ...book, streak: 0 });
    }
  }
}
