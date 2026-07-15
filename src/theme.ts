import { createContext, useContext } from 'react';
import { Platform, StatusBar, useColorScheme } from 'react-native';

export type ThemePreference = 'system' | 'light' | 'dark';

// Holds the user's theme setting; 'system' defers to the OS appearance.
export const ThemeContext = createContext<ThemePreference>('system');

export interface Theme {
  dark: boolean;
  bg: string; // screen background
  surface: string; // cards / sheets
  surfaceAlt: string; // secondary surfaces (footer buttons, inputs)
  text: string;
  textSecondary: string;
  hairline: string;
  accent: string;
  accentSoft: string; // tinted background behind accent elements
  onAccent: string; // text/icon on accent
  green: string;
  red: string;
  orange: string;
  blue: string;
  shadow: string; // shadowColor for soft card shadows
}

export const LIGHT: Theme = {
  dark: false,
  bg: '#F2F3F7',
  surface: '#FFFFFF',
  surfaceAlt: '#F0F1F5',
  text: '#1C1C28',
  textSecondary: '#8A8A93',
  hairline: '#ECECF1',
  accent: '#5B7CE8',
  accentSoft: '#EEF1FD',
  onAccent: '#FFFFFF',
  green: '#34A853',
  red: '#E5484D',
  orange: '#F5A623',
  blue: '#4A90D9',
  shadow: '#1C1C28',
};

export const DARK: Theme = {
  dark: true,
  bg: '#0D0D0F',
  surface: '#1A1A1E',
  surfaceAlt: '#232329',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  hairline: '#2C2C2E',
  accent: '#6E8BF5',
  accentSoft: '#23283C',
  onAccent: '#FFFFFF',
  green: '#30D158',
  red: '#FF453A',
  orange: '#FF9F0A',
  blue: '#64A8F0',
  shadow: '#000000',
};

export function useTheme(): Theme {
  const pref = useContext(ThemeContext);
  const system = useColorScheme(); // unconditional: rules of hooks
  const scheme = pref === 'system' ? system : pref;
  return scheme === 'dark' ? DARK : LIGHT;
}

export const androidTop = Platform.OS === 'android' ? StatusBar.currentHeight ?? 24 : 0;

// Centered content column: a no-op on phones (screen width < 640pt), caps and
// centers content on iPad/wide screens so lists and buttons don't stretch
// edge-to-edge. Apply to a screen's main content container (or ScrollView
// contentContainerStyle) alongside its existing padding style.
export const contentColumn = {
  width: '100%',
  maxWidth: 640,
  alignSelf: 'center',
} as const;

// Soft card shadow; pair with { shadowColor: theme.shadow } at the call site.
export const cardShadow = {
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.08,
  shadowRadius: 12,
  elevation: 3,
} as const;
