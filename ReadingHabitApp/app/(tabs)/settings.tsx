import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Switch,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { colors, spacing, typography, radii, shadows } from '../../src/theme';
import { getSetting, setSetting } from '../../src/db/queries';
import {
  requestPermissions,
  scheduleDailyReminder,
  cancelDailyReminder,
  promptDisableBatteryOptimization,
} from '../../src/services/notifications';

const DEFAULT_HOUR = 20;
const DEFAULT_MINUTE = 0;

export default function SettingsScreen() {
  const db = useSQLiteContext();

  const [notifEnabled, setNotifEnabled] = useState(false);
  const [hour, setHour] = useState(DEFAULT_HOUR);
  const [minute, setMinute] = useState(DEFAULT_MINUTE);
  const [showPicker, setShowPicker] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    const enabled = await getSetting(db, 'notif_enabled');
    const h = await getSetting(db, 'notif_hour');
    const m = await getSetting(db, 'notif_minute');

    setNotifEnabled(enabled === '1');
    setHour(h !== null ? parseInt(h, 10) : DEFAULT_HOUR);
    setMinute(m !== null ? parseInt(m, 10) : DEFAULT_MINUTE);
    setLoading(false);
  }

  async function toggleNotifications(value: boolean) {
    if (value) {
      const granted = await requestPermissions();
      if (!granted) {
        Alert.alert(
          'Permission needed',
          'Please allow notifications in your device settings.',
        );
        return;
      }
      await scheduleDailyReminder(hour, minute);
    } else {
      await cancelDailyReminder();
    }
    setNotifEnabled(value);
    await setSetting(db, 'notif_enabled', value ? '1' : '0');
  }

  async function onTimeChange(_: DateTimePickerEvent, date?: Date) {
    setShowPicker(Platform.OS === 'ios'); // Keep open on iOS, close on Android
    if (!date) return;

    const h = date.getHours();
    const m = date.getMinutes();
    setHour(h);
    setMinute(m);
    await setSetting(db, 'notif_hour', String(h));
    await setSetting(db, 'notif_minute', String(m));

    if (notifEnabled) {
      await scheduleDailyReminder(h, m);
    }
  }

  function timeLabel(): string {
    const h = hour % 12 || 12;
    const ampm = hour < 12 ? 'AM' : 'PM';
    const mm = String(minute).padStart(2, '0');
    return `${h}:${mm} ${ampm}`;
  }

  if (loading) return <View style={styles.container} />;

  const reminderTime = new Date();
  reminderTime.setHours(hour, minute, 0, 0);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Notifications section */}
      <Text style={styles.sectionHeader}>Notifications</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.rowText}>
            <Text style={styles.rowTitle}>Daily reminder</Text>
            <Text style={styles.rowSub}>Get nudged to read each day</Text>
          </View>
          <Switch
            value={notifEnabled}
            onValueChange={toggleNotifications}
            trackColor={{ false: colors.border, true: colors.primaryLight }}
            thumbColor={notifEnabled ? colors.primary : '#f4f3f4'}
          />
        </View>

        {notifEnabled && (
          <>
            <View style={styles.divider} />
            <TouchableOpacity
              style={styles.row}
              onPress={() => setShowPicker(true)}
            >
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Reminder time</Text>
                <Text style={styles.rowSub}>Tap to change</Text>
              </View>
              <Text style={styles.timeValue}>{timeLabel()}</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {showPicker && (
        <DateTimePicker
          value={reminderTime}
          mode="time"
          is24Hour={false}
          onChange={onTimeChange}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
        />
      )}

      {/* Battery optimization */}
      {Platform.OS === 'android' && (
        <>
          <Text style={styles.sectionHeader}>Battery</Text>
          <View style={styles.card}>
            <View style={styles.row}>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Disable battery optimization</Text>
                <Text style={styles.rowSub}>
                  Ensures reminders arrive reliably
                </Text>
              </View>
              <TouchableOpacity
                style={styles.openBtn}
                onPress={promptDisableBatteryOptimization}
              >
                <Text style={styles.openBtnText}>Open</Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}

      {/* About section */}
      <Text style={styles.sectionHeader}>About</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.rowTitle}>ReadingHabit</Text>
          <Text style={styles.rowSub}>v1.0.0</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <View style={styles.rowText}>
            <Text style={styles.rowTitle}>Default skips per book</Text>
            <Text style={styles.rowSub}>Emergency skips protect your streak</Text>
          </View>
          <Text style={styles.timeValue}>3</Text>
        </View>
      </View>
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
  },
  sectionHeader: {
    ...typography.small,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.xs,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    overflow: 'hidden',
    ...shadows.card,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    ...typography.label,
    color: colors.text,
    fontWeight: '500',
  },
  rowSub: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.md,
  },
  timeValue: {
    ...typography.label,
    color: colors.primary,
    fontWeight: '600',
  },
  openBtn: {
    backgroundColor: colors.primary,
    borderRadius: radii.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  openBtnText: {
    ...typography.label,
    color: colors.textInverse,
    fontWeight: '600',
  },
});
