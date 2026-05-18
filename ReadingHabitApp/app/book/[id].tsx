import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Pdf from 'react-native-pdf';
import { colors, spacing, typography, radii, shadows } from '../../src/theme';
import { Book, DailySession } from '../../src/types';
import {
  getBook,
  getTodaySession,
  upsertSession,
  completeSession,
  skipSession,
  updateBook,
} from '../../src/db/queries';
import {
  progressPercent,
  recalculateAfterSkip,
  todayString,
} from '../../src/services/pacing';
import ProgressBar from '../../src/components/ProgressBar';
import StreakBadge from '../../src/components/StreakBadge';
import SkipModal from '../../src/components/SkipModal';

const { height: SCREEN_H } = Dimensions.get('window');

export default function ReadingSessionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const db = useSQLiteContext();
  const router = useRouter();

  const [book, setBook] = useState<Book | null>(null);
  const [session, setSession] = useState<DailySession | null>(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);
  const [showSkipModal, setShowSkipModal] = useState(false);
  const [detectedPages, setDetectedPages] = useState<number | null>(null);

  const bookId = parseInt(id, 10);

  const load = useCallback(async () => {
    const b = await getBook(db, bookId);
    if (!b) return;
    setBook(b);

    const endPage = Math.min(
      b.currentPage + b.dailyPages,
      b.totalPages ?? b.currentPage + b.dailyPages,
    );

    const s = await upsertSession(
      db,
      b.id,
      b.currentPage + 1,  // 1-indexed: start at next unread page
      endPage,
      endPage - b.currentPage,
    );
    setSession(s);
    setLoading(false);
  }, [db, bookId]);

  useEffect(() => {
    load();
  }, [load]);

  // When react-native-pdf tells us the total page count, persist it
  async function onPdfLoaded(numPages: number) {
    if (!book) return;
    if (book.totalPages === null || book.totalPages === 0) {
      setDetectedPages(numPages);
      await updateBook(db, { ...book, totalPages: numPages });
      setBook((prev) => (prev ? { ...prev, totalPages: numPages } : prev));
    }
  }

  async function markComplete() {
    if (!book || !session || completing) return;
    setCompleting(true);
    try {
      await completeSession(db, session.id);
      const newPage = session.endPage;
      const newStreak = book.streak + 1;
      await updateBook(db, { ...book, currentPage: newPage, streak: newStreak });
      router.back();
    } catch {
      Alert.alert('Error', 'Could not save progress. Please try again.');
    } finally {
      setCompleting(false);
    }
  }

  async function useEmergencySkip() {
    if (!book || !session) return;
    setShowSkipModal(false);

    await skipSession(db, session.id);
    const newSkips = book.skipsRemaining - 1;
    const newDailyPages = recalculateAfterSkip(
      book.goalType,
      book.goalValue,
      book.totalPages,
      book.currentPage,
      book.finishByDate,
    );
    await updateBook(db, {
      ...book,
      skipsRemaining: newSkips,
      dailyPages: newDailyPages,
    });
    router.back();
  }

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!book || !session) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Book not found.</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backLink}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isComplete = session.completed || session.skipped;
  const isFinished = book.totalPages !== null && book.currentPage >= book.totalPages;
  const pct = progressPercent(book.currentPage, book.totalPages ?? detectedPages);

  return (
    <View style={styles.container}>
      {/* ── Top bar ──────────────────────────────────────────────────── */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.topInfo}>
          <Text style={styles.bookTitle} numberOfLines={1}>{book.title}</Text>
          <Text style={styles.sessionLabel}>
            Today: pp. {session.startPage}–{session.endPage}
            {book.totalPages ? ` of ${book.totalPages}` : ''}
          </Text>
        </View>
        <StreakBadge count={book.streak} size="sm" />
      </View>

      {/* Progress */}
      <View style={styles.progressRow}>
        <ProgressBar
          percent={pct}
          label={book.totalPages ? `${pct}%` : '?%'}
          height={6}
        />
      </View>

      {/* ── PDF viewer ────────────────────────────────────────────────── */}
      {isFinished ? (
        <View style={styles.finishedBanner}>
          <Text style={styles.finishedEmoji}>🎉</Text>
          <Text style={styles.finishedTitle}>You finished this book!</Text>
          <Text style={styles.finishedSub}>Amazing — {book.streak} day streak!</Text>
        </View>
      ) : isComplete ? (
        <View style={styles.doneBanner}>
          <Text style={styles.doneEmoji}>{session.skipped ? '⚡' : '✅'}</Text>
          <Text style={styles.doneTitle}>
            {session.skipped ? 'Skipped today' : "Today's session done!"}
          </Text>
          <Text style={styles.doneSub}>
            {session.skipped
              ? 'Your streak is protected.'
              : `Streak: ${book.streak} day${book.streak !== 1 ? 's' : ''} 🔥`}
          </Text>
        </View>
      ) : (
        <Pdf
          source={{ uri: book.fileUri, cache: true }}
          page={session.startPage}
          onLoadComplete={(numPages) => onPdfLoaded(numPages)}
          onError={(error) =>
            Alert.alert(
              'Cannot open PDF',
              'The file may have moved or been deleted. Try re-importing the book.',
            )
          }
          style={styles.pdf}
          enablePaging={false}
          horizontal={false}
          trustAllCerts={false}
        />
      )}

      {/* ── Bottom actions ────────────────────────────────────────────── */}
      {!isComplete && !isFinished && (
        <View style={styles.bottomBar}>
          <View style={styles.skipRow}>
            <View style={styles.skipInfo}>
              <Text style={styles.skipCount}>⚡ {book.skipsRemaining} skips left</Text>
            </View>
            <TouchableOpacity
              style={[
                styles.skipBtn,
                book.skipsRemaining === 0 && styles.skipBtnDisabled,
              ]}
              disabled={book.skipsRemaining === 0}
              onPress={() => setShowSkipModal(true)}
            >
              <Text style={styles.skipBtnText}>Emergency Skip</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.completeBtn, completing && styles.completeBtnLoading]}
            onPress={markComplete}
            disabled={completing}
            activeOpacity={0.85}
          >
            {completing ? (
              <ActivityIndicator color={colors.textInverse} />
            ) : (
              <>
                <Ionicons name="checkmark-circle-outline" size={22} color={colors.textInverse} />
                <Text style={styles.completeBtnText}>Mark today complete</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      )}

      {detectedPages && !book.totalPages && (
        <View style={styles.detectBanner}>
          <Text style={styles.detectText}>
            📐 Detected {detectedPages} pages — progress tracking updated!
          </Text>
        </View>
      )}

      <SkipModal
        visible={showSkipModal}
        skipsRemaining={book.skipsRemaining}
        onConfirm={useEmergencySkip}
        onCancel={() => setShowSkipModal(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  errorText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  backLink: {
    ...typography.label,
    color: colors.primary,
  },

  // Top bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  backBtn: {
    padding: spacing.xs,
  },
  topInfo: {
    flex: 1,
    gap: 2,
  },
  bookTitle: {
    ...typography.h3,
    color: colors.text,
    fontSize: 16,
  },
  sessionLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  progressRow: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
  },

  // PDF
  pdf: {
    flex: 1,
    backgroundColor: '#525659',
  },

  // Done banners
  finishedBanner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.xl,
  },
  finishedEmoji: { fontSize: 64 },
  finishedTitle: { ...typography.h2, color: colors.text, textAlign: 'center' },
  finishedSub: { ...typography.body, color: colors.textSecondary, textAlign: 'center' },

  doneBanner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.xl,
  },
  doneEmoji: { fontSize: 56 },
  doneTitle: { ...typography.h2, color: colors.text, textAlign: 'center' },
  doneSub: { ...typography.body, color: colors.textSecondary, textAlign: 'center' },

  // Bottom bar
  bottomBar: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
    ...shadows.card,
  },
  skipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  skipInfo: {},
  skipCount: {
    ...typography.caption,
    color: colors.skipBadge,
    fontWeight: '600',
  },
  skipBtn: {
    borderWidth: 1.5,
    borderColor: colors.warning,
    borderRadius: radii.full,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  skipBtnDisabled: {
    opacity: 0.35,
  },
  skipBtnText: {
    ...typography.caption,
    color: colors.warning,
    fontWeight: '600',
  },
  completeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary,
    borderRadius: radii.full,
    paddingVertical: spacing.md,
    ...shadows.card,
  },
  completeBtnLoading: {
    opacity: 0.7,
  },
  completeBtnText: {
    ...typography.label,
    color: colors.textInverse,
    fontWeight: '700',
    fontSize: 16,
  },

  // Page-detect banner
  detectBanner: {
    backgroundColor: colors.primaryLight,
    padding: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  detectText: {
    ...typography.caption,
    color: colors.primary,
    textAlign: 'center',
  },
});
