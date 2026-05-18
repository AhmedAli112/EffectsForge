import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography, radii } from '../theme';

interface Props {
  percent: number;       // 0–100
  label?: string;        // e.g. "42%"
  height?: number;
}

export default function ProgressBar({ percent, label, height = 8 }: Props) {
  const clamped = Math.min(100, Math.max(0, percent));

  return (
    <View style={styles.container}>
      <View style={[styles.track, { height }]}>
        <View
          style={[
            styles.fill,
            { width: `${clamped}%` as any, height },
          ]}
        />
      </View>
      {label !== undefined && (
        <Text style={styles.label}>{label}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  track: {
    flex: 1,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radii.full,
    overflow: 'hidden',
  },
  fill: {
    backgroundColor: colors.primary,
    borderRadius: radii.full,
  },
  label: {
    ...typography.small,
    color: colors.textSecondary,
    minWidth: 32,
    textAlign: 'right',
  },
});
