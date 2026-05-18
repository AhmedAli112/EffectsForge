import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography, radii } from '../theme';

interface Props {
  count: number;
  size?: 'sm' | 'md';
}

export default function StreakBadge({ count, size = 'md' }: Props) {
  const isSm = size === 'sm';
  return (
    <View style={[styles.badge, isSm && styles.badgeSm]}>
      <Text style={isSm ? styles.flameSm : styles.flame}>🔥</Text>
      <Text style={[styles.count, isSm && styles.countSm]}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7ED',
    borderRadius: radii.full,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    gap: 2,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  badgeSm: {
    paddingVertical: 2,
    paddingHorizontal: spacing.xs,
  },
  flame: {
    fontSize: 16,
    lineHeight: 20,
  },
  flameSm: {
    fontSize: 12,
    lineHeight: 16,
  },
  count: {
    ...typography.label,
    color: colors.streakFire,
    fontWeight: '700',
  },
  countSm: {
    ...typography.small,
    color: colors.streakFire,
    fontWeight: '700',
  },
});
