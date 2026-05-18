import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { initDatabase } from '../src/db/database';
import { configureNotificationHandler } from '../src/services/notifications';

configureNotificationHandler();

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="reading_habit.db" onInit={initDatabase}>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="import"
          options={{
            headerShown: true,
            title: 'Import Book',
            headerBackTitle: 'Library',
            presentation: 'card',
          }}
        />
        <Stack.Screen
          name="book/[id]"
          options={{ headerShown: false }}
        />
      </Stack>
    </SQLiteProvider>
  );
}
