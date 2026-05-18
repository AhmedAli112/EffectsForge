import * as SQLite from 'expo-sqlite';

export async function initDatabase(db: SQLite.SQLiteDatabase): Promise<void> {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS books (
      id              INTEGER PRIMARY KEY AUTOINCREMENT,
      title           TEXT    NOT NULL,
      file_uri        TEXT    NOT NULL,
      total_pages     INTEGER,
      current_page    INTEGER NOT NULL DEFAULT 0,
      start_date      TEXT    NOT NULL,
      goal_type       TEXT    NOT NULL,
      goal_value      INTEGER,
      finish_by_date  TEXT,
      daily_pages     INTEGER NOT NULL DEFAULT 10,
      streak          INTEGER NOT NULL DEFAULT 0,
      skips_remaining INTEGER NOT NULL DEFAULT 3,
      created_at      TEXT    NOT NULL DEFAULT (date('now')),
      is_active       INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id             INTEGER PRIMARY KEY AUTOINCREMENT,
      book_id        INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
      date           TEXT    NOT NULL,
      start_page     INTEGER NOT NULL,
      end_page       INTEGER NOT NULL,
      pages_assigned INTEGER NOT NULL,
      completed      INTEGER NOT NULL DEFAULT 0,
      skipped        INTEGER NOT NULL DEFAULT 0,
      completed_at   TEXT,
      UNIQUE(book_id, date)
    );

    CREATE TABLE IF NOT EXISTS settings (
      key   TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);
}
