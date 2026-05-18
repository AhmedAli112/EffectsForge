// ─── Restyle this file to change the entire app's look ───────────────────────

export const colors = {
  // Brand
  primary: '#4F46E5',        // indigo — buttons, active states
  primaryLight: '#EEF2FF',   // indigo tint — backgrounds
  primaryDark: '#3730A3',    // indigo dark — pressed states

  // Feedback
  success: '#10B981',        // emerald — completed badge
  danger: '#EF4444',         // red — destructive actions
  warning: '#F59E0B',        // amber — streak, skip warning

  // Surface
  background: '#F9FAFB',     // page background
  surface: '#FFFFFF',        // card background
  surfaceAlt: '#F3F4F6',     // secondary surface

  // Text
  text: '#111827',           // headings / primary text
  textSecondary: '#6B7280',  // captions, placeholders
  textInverse: '#FFFFFF',    // text on dark background

  // Borders
  border: '#E5E7EB',
  borderFocus: '#4F46E5',

  // Streak specific
  streakFire: '#F97316',     // orange — streak flame
  skipBadge: '#7C3AED',      // violet — skip count
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radii = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const typography = {
  h1: { fontSize: 28, fontWeight: '700' as const, letterSpacing: -0.5 },
  h2: { fontSize: 22, fontWeight: '600' as const, letterSpacing: -0.3 },
  h3: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 16, fontWeight: '400' as const, lineHeight: 24 },
  label: { fontSize: 14, fontWeight: '500' as const },
  caption: { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },
  small: { fontSize: 11, fontWeight: '500' as const, letterSpacing: 0.3 },
};

export const shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  modal: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
  },
};
