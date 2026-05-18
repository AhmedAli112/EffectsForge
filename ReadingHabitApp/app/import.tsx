import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { useSQLiteContext } from 'expo-sqlite';
import { useRouter } from 'expo-router';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radii, shadows } from '../src/theme';
import { GoalType } from '../src/types';
import { insertBook } from '../src/db/queries';
import { calculateDailyPages, todayString } from '../src/services/pacing';

const DEFAULT_SKIPS = 3;

export default function ImportScreen() {
  const db = useSQLiteContext();
  const router = useRouter();

  const [fileUri, setFileUri] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const [title, setTitle] = useState('');
  const [totalPagesStr, setTotalPagesStr] = useState('');
  const [goalType, setGoalType] = useState<GoalType>('pages_per_day');
  const [goalValueStr, setGoalValueStr] = useState('20');
  const [finishByDate, setFinishByDate] = useState<Date>(
    (() => {
      const d = new Date();
      d.setMonth(d.getMonth() + 1);
      return d;
    })(),
  );
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [saving, setSaving] = useState(false);

  async function pickPdf() {
    const result = await DocumentPicker.getDocumentAsync({
      type: 'application/pdf',
      copyToCacheDirectory: false,
    });
    if (result.canceled) return;

    const asset = result.assets[0];
    const safeName = asset.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const destPath = FileSystem.documentDirectory + `book_${Date.now()}_${safeName}`;

    try {
      await FileSystem.copyAsync({ from: asset.uri, to: destPath });
    } catch {
      // Some URIs can be used directly (content:// on Android)
      // Fall back to original URI if copy fails
      setFileUri(asset.uri);
      setFileName(asset.name);
      const guessedTitle = asset.name.replace(/\.pdf$/i, '').replace(/[_-]/g, ' ');
      setTitle(guessedTitle);
      return;
    }

    setFileUri(destPath);
    setFileName(asset.name);
    const guessedTitle = asset.name.replace(/\.pdf$/i, '').replace(/[_-]/g, ' ');
    setTitle(guessedTitle);
  }

  async function save() {
    if (!fileUri) {
      Alert.alert('No PDF selected', 'Please choose a PDF file first.');
      return;
    }
    if (!title.trim()) {
      Alert.alert('Missing title', 'Please enter a book title.');
      return;
    }

    const totalPages = totalPagesStr.trim() ? parseInt(totalPagesStr, 10) : null;
    if (totalPagesStr.trim() && (isNaN(totalPages!) || totalPages! < 1)) {
      Alert.alert('Invalid page count', 'Enter a positive number or leave blank.');
      return;
    }

    const goalValue = goalType !== 'finish_by' ? parseInt(goalValueStr, 10) : null;
    if (goalType !== 'finish_by' && (isNaN(goalValue!) || goalValue! < 1)) {
      Alert.alert('Invalid goal', 'Enter a positive number for your daily goal.');
      return;
    }

    const finishByStr =
      goalType === 'finish_by' ? finishByDate.toISOString().split('T')[0] : null;

    const dailyPages = calculateDailyPages(
      goalType,
      goalValue,
      totalPages,
      0,
      finishByStr,
    );

    setSaving(true);
    try {
      await insertBook(db, {
        title: title.trim(),
        fileUri,
        totalPages,
        currentPage: 0,
        startDate: todayString(),
        goalType,
        goalValue,
        finishByDate: finishByStr,
        dailyPages,
        streak: 0,
        skipsRemaining: DEFAULT_SKIPS,
        isActive: true,
      });
      router.back();
    } catch (e) {
      Alert.alert('Error', 'Could not save book. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  function onDateChange(_: DateTimePickerEvent, date?: Date) {
    setShowDatePicker(Platform.OS === 'ios');
    if (date) setFinishByDate(date);
  }

  const GOAL_OPTIONS: { type: GoalType; label: string; icon: string; hint: string }[] = [
    { type: 'pages_per_day', label: 'Pages / day', icon: '📄', hint: 'pages' },
    { type: 'minutes_per_day', label: 'Minutes / day', icon: '⏱️', hint: 'minutes' },
    { type: 'finish_by', label: 'Finish by date', icon: '📅', hint: '' },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {/* ── Step 1: Choose PDF ─────────────────────────────────────────── */}
      <Text style={styles.stepLabel}>1. Choose a PDF</Text>
      <TouchableOpacity
        style={[styles.pickBtn, fileUri && styles.pickBtnDone]}
        onPress={pickPdf}
        activeOpacity={0.8}
      >
        <Ionicons
          name={fileUri ? 'checkmark-circle' : 'document-outline'}
          size={24}
          color={fileUri ? colors.success : colors.primary}
        />
        <Text style={[styles.pickBtnText, fileUri && styles.pickBtnTextDone]}>
          {fileUri ? fileName : 'Choose PDF from storage'}
        </Text>
      </TouchableOpacity>

      {/* ── Step 2: Book details ───────────────────────────────────────── */}
      <Text style={styles.stepLabel}>2. Book details</Text>
      <View style={styles.card}>
        <Text style={styles.fieldLabel}>Title</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Book title"
          placeholderTextColor={colors.textSecondary}
          returnKeyType="next"
        />

        <View style={styles.divider} />

        <Text style={styles.fieldLabel}>Total pages</Text>
        <TextInput
          style={styles.input}
          value={totalPagesStr}
          onChangeText={setTotalPagesStr}
          placeholder="Leave blank to auto-detect when opened"
          placeholderTextColor={colors.textSecondary}
          keyboardType="number-pad"
          returnKeyType="done"
        />
        <Text style={styles.hint}>
          If unknown, the app will detect it the first time you open the book.
        </Text>
      </View>

      {/* ── Step 3: Reading goal ───────────────────────────────────────── */}
      <Text style={styles.stepLabel}>3. Reading goal</Text>
      <View style={styles.card}>
        {GOAL_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.type}
            style={styles.goalRow}
            onPress={() => setGoalType(opt.type)}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.radio,
                goalType === opt.type && styles.radioSelected,
              ]}
            >
              {goalType === opt.type && <View style={styles.radioDot} />}
            </View>
            <Text style={styles.goalIcon}>{opt.icon}</Text>
            <Text style={styles.goalLabel}>{opt.label}</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.divider} />

        {goalType !== 'finish_by' ? (
          <View style={styles.goalValueRow}>
            <Text style={styles.fieldLabel}>
              {goalType === 'pages_per_day' ? 'Pages per day' : 'Minutes per day'}
            </Text>
            <TextInput
              style={[styles.input, styles.goalValueInput]}
              value={goalValueStr}
              onChangeText={setGoalValueStr}
              keyboardType="number-pad"
              returnKeyType="done"
              placeholder={goalType === 'pages_per_day' ? '20' : '30'}
              placeholderTextColor={colors.textSecondary}
            />
          </View>
        ) : (
          <View>
            <Text style={styles.fieldLabel}>Finish by</Text>
            <TouchableOpacity
              style={styles.dateBtn}
              onPress={() => setShowDatePicker(true)}
            >
              <Ionicons name="calendar-outline" size={18} color={colors.primary} />
              <Text style={styles.dateBtnText}>
                {finishByDate.toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </Text>
            </TouchableOpacity>
            {!totalPagesStr.trim() && (
              <Text style={styles.hint}>
                Enter total pages above so the app can calculate your daily load.
              </Text>
            )}
          </View>
        )}
      </View>

      {showDatePicker && (
        <DateTimePicker
          value={finishByDate}
          mode="date"
          minimumDate={new Date()}
          onChange={onDateChange}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
        />
      )}

      {/* ── Save ──────────────────────────────────────────────────────── */}
      <TouchableOpacity
        style={[styles.saveBtn, (!fileUri || saving) && styles.saveBtnDisabled]}
        onPress={save}
        disabled={!fileUri || saving}
        activeOpacity={0.8}
      >
        {saving ? (
          <ActivityIndicator color={colors.textInverse} />
        ) : (
          <>
            <Ionicons name="add-circle-outline" size={20} color={colors.textInverse} />
            <Text style={styles.saveBtnText}>Add to Library</Text>
          </>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.sm,
  },
  stepLabel: {
    ...typography.small,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
    paddingHorizontal: spacing.xs,
  },
  pickBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    ...shadows.card,
  },
  pickBtnDone: {
    borderColor: colors.success,
    borderStyle: 'solid',
  },
  pickBtnText: {
    ...typography.label,
    color: colors.primary,
    flex: 1,
  },
  pickBtnTextDone: {
    color: colors.text,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.md,
    ...shadows.card,
    gap: spacing.xs,
  },
  fieldLabel: {
    ...typography.label,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  input: {
    ...typography.body,
    color: colors.text,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  hint: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  goalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  goalIcon: {
    fontSize: 18,
  },
  goalLabel: {
    ...typography.label,
    color: colors.text,
    fontWeight: '500',
  },
  goalValueRow: {
    gap: spacing.xs,
  },
  goalValueInput: {
    width: 120,
  },
  dateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primaryLight,
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
  dateBtnText: {
    ...typography.label,
    color: colors.primary,
    fontWeight: '600',
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary,
    borderRadius: radii.full,
    paddingVertical: spacing.md + 2,
    marginTop: spacing.lg,
    ...shadows.card,
  },
  saveBtnDisabled: {
    opacity: 0.5,
  },
  saveBtnText: {
    ...typography.label,
    color: colors.textInverse,
    fontWeight: '700',
    fontSize: 16,
  },
});
