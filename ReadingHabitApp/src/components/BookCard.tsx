import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Book } from '../types';
import { colors, spacing, typography, radii, shadows } from '../theme';
import ProgressBar from './ProgressBar';
import StreakBadge from './StreakBadge';
import { progressPercent, estimatedDaysLeft } from '../services/pacing';

interface Props {
  book: Book;
  onPress: () => void;
}

export default function BookCard({ book, onPress }: Props) {
  const pct = progressPercent(book.currentPage, book.totalPages);
  const daysLeft = estimatedDaysLeft(book.totalPages, book.currentPage, book.dailyPages);

  const initials = book.title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  const coverColor = COVER_COLORS[book.id % COVER_COLORS.length];
  const isFinished = book.totalPages !== null && book.currentPage >= book.totalPages;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {/* Cover thumbnail */}
      <View style={[styles.cover, { backgroundColor: coverColor }]}>
        <Text style={styles.initials}>{initials || '?'}</Text>
        {isFinished && (
          <View style={styles.finishedOverlay}>
            <Text style={styles.finishedText}>✓</Text>
          </View>
        )}
      </View>

      {/* Book info */}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{book.title}</Text>

        <View style={styles.meta}>
          <Text style={styles.pages}>
            {book.totalPages
              ? `p. ${book.currentPage} / ${book.totalPages}`
              : `p. ${book.currentPage} / ?`}
          </Text>
          {daysLeft !== null && !isFinished && (
            <Text style={styles.daysLeft}>{daysLeft}d left</Text>
          )}
        </View>

        <ProgressBar
          percent={pct}
          label={book.totalPages ? `${pct}%` : '—'}
          height={6}
        />

        <View style={styles.badges}>
          <StreakBadge count={book.streak} size="sm" />
          <View style={styles.skipBadge}>
            <Text style={styles.skipText}>⚡ {book.skipsRemaining} skips</Text>
          </View>
          {isFinished && (
            <View style={styles.doneBadge}>
              <Text style={styles.doneText}>Done!</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const COVER_COLORS = [
  '#6366F1', '#8B5CF6', '#EC4899', '#14B8A6',
  '#F59E0B', '#10B981', '#3B82F6', '#EF4444',
];

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    marginBottom: spacing.md,
    overflow: 'hidden',
    ...shadows.card,
  },
  cover: {
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    opacity: 0.9,
  },
  finishedOverlay: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 999,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  finishedText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  info: {
    flex: 1,
    padding: spacing.md,
    gap: spacing.xs,
  },
  title: {
    ...typography.h3,
    color: colors.text,
    fontSize: 15,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pages: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  daysLeft: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
  },
  badges: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: 2,
    flexWrap: 'wrap',
  },
  skipBadge: {
    backgroundColor: '#F5F3FF',
    borderRadius: radii.full,
    paddingVertical: 2,
    paddingHorizontal: spacing.xs,
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
  skipText: {
    ...typography.small,
    color: colors.skipBadge,
    fontWeight: '600',
  },
  doneBadge: {
    backgroundColor: '#D1FAE5',
    borderRadius: radii.full,
    paddingVertical: 2,
    paddingHorizontal: spacing.xs,
    borderWidth: 1,
    borderColor: '#6EE7B7',
  },
  doneText: {
    ...typography.small,
    color: colors.success,
    fontWeight: '600',
  },
});
