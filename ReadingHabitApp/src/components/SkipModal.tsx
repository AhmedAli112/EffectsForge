import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import { colors, spacing, typography, radii, shadows } from '../theme';

interface Props {
  visible: boolean;
  skipsRemaining: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function SkipModal({
  visible,
  skipsRemaining,
  onConfirm,
  onCancel,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <Pressable style={styles.backdrop} onPress={onCancel}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Text style={styles.emoji}>⚡</Text>
          <Text style={styles.title}>Use Emergency Skip?</Text>
          <Text style={styles.body}>
            Your streak stays safe, but skipped pages get redistributed across
            your remaining sessions.
          </Text>
          <View style={styles.counter}>
            <Text style={styles.counterLabel}>Skips remaining after this:</Text>
            <Text style={styles.counterValue}>{Math.max(0, skipsRemaining - 1)}</Text>
          </View>
          {skipsRemaining <= 1 && (
            <View style={styles.warning}>
              <Text style={styles.warningText}>
                ⚠️ This is your last skip for this book!
              </Text>
            </View>
          )}
          <View style={styles.actions}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
              <Text style={styles.cancelText}>Keep Reading</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm}>
              <Text style={styles.confirmText}>Use Skip</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  sheet: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: spacing.xl,
    alignItems: 'center',
    ...shadows.modal,
  },
  emoji: {
    fontSize: 40,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  body: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
    width: '100%',
  },
  counterLabel: {
    ...typography.label,
    color: colors.textSecondary,
    flex: 1,
  },
  counterValue: {
    ...typography.h3,
    color: colors.skipBadge,
    fontWeight: '700',
  },
  warning: {
    backgroundColor: '#FFF7ED',
    borderRadius: radii.md,
    padding: spacing.sm,
    marginBottom: spacing.md,
    width: '100%',
  },
  warningText: {
    ...typography.caption,
    color: colors.streakFire,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    width: '100%',
  },
  cancelBtn: {
    flex: 1,
    borderRadius: radii.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
  },
  cancelText: {
    ...typography.label,
    color: colors.text,
    fontWeight: '600',
  },
  confirmBtn: {
    flex: 1,
    borderRadius: radii.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.warning,
    alignItems: 'center',
  },
  confirmText: {
    ...typography.label,
    color: colors.textInverse,
    fontWeight: '700',
  },
});
