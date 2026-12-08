import '@/global.css';

import { Platform } from 'react-native';

// One place for the CampusStore colours so every screen looks the same.
export const Colors = {
  navy: '#1F3A5F', // header and primary buttons
  amber: '#F2A541', // highlights
  cream: '#FBF7EF', // screen background
  card: '#FFFFFF',
  text: '#1B2430',
  textMuted: '#5B6675',
  border: '#E4DDCF',
  danger: '#B3261E',
} as const;

export const Spacing = {
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
} as const;

// Space kept free at the bottom of tab screens so content is not hidden
// behind the native tab bar.
export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
