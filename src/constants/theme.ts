import { Platform } from 'react-native';
import { StatusColorKey } from '../types';

export const ThemeColors = {
  light: {
    background: '#FCFCFC',
    surface: '#FFFFFF',
    surfaceSecondary: '#F5F5F5',
    surfaceElevated: '#FFFFFF',
    surfaceHighlight: '#EBEBEB',
    border: '#1111111A',
    borderSubtle: '#0000000D',
    borderStrong: '#D4D4D8',
    borderFocus: '#006552',
    textPrimary: '#0B0B0B',
    textSecondary: '#525252',
    textMuted: '#5F6672',
    accent: '#006552',
    accentHover: '#005545',
    accentSoft: '#E6F2EF',
    matrix: '#006552',
    matrixSoft: '#E6F2EF',
    primaryButtonBg: '#006552',
    primaryButtonText: '#FCFCFC',
    secondaryButtonBg: '#F5F5F5',
    secondaryButtonText: '#0B0B0B',
    danger: '#B91C1C',
    dangerSoft: '#FEE2E2',
    success: '#15803D',
    successSoft: '#DCFCE7',
    warning: '#92400E',
    warningSoft: '#FEF3C7',
    info: '#6B21A8',
    infoSoft: '#EDE9FE',
    text: '#0B0B0B',
    backgroundElement: '#F5F5F5',
    backgroundSelected: '#EBEBEB',
  },
  dark: {
    background: '#07090B',
    surface: '#101317',
    surfaceSecondary: '#171A1F',
    surfaceElevated: '#171A1F',
    surfaceHighlight: '#22272F',
    border: '#FFFFFF1A',
    borderSubtle: '#FFFFFF0D',
    borderStrong: '#303640',
    borderFocus: '#2DD4BF',
    textPrimary: '#F5F7FA',
    textSecondary: '#94A3B8',
    textMuted: '#8B95A5',
    accent: '#2DD4BF',
    accentHover: '#14B8A6',
    accentSoft: '#2DD4BF24',
    matrix: '#2DD4BF',
    matrixSoft: '#2DD4BF24',
    primaryButtonBg: '#2DD4BF',
    primaryButtonText: '#07090B',
    secondaryButtonBg: '#171A1F',
    secondaryButtonText: '#F5F7FA',
    danger: '#FCA5A5',
    dangerSoft: '#F8717124',
    success: '#4ADE80',
    successSoft: '#4ADE8024',
    warning: '#FBBF24',
    warningSoft: '#FBBF2424',
    info: '#C084FC',
    infoSoft: '#C084FC24',
    text: '#F5F7FA',
    backgroundElement: '#171A1F',
    backgroundSelected: '#22272F',
  },
} as const;

export const Colors = ThemeColors;
export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Radii = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 14,
  xl: 24,
  full: 9999,
} as const;

export const Spacing = {
  xs: 6,
  sm: 16,
  md: 24,
  lg: 48,
  xl: 80,
} as const;

export const Fonts = Platform.select({
  ios: {
    sans: 'System',
    mono: 'Menlo',
  },
  default: {
    sans: 'sans-serif',
    mono: 'monospace',
  },
  web: {
    sans: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
    mono: '"Geist Mono", ui-monospace, monospace',
  },
});

export interface BadgeColorStyle {
  text: string;
  bg: string;
  border: string;
}

export const StatusColorPresets: Record<
  StatusColorKey,
  {
    name: string;
    dark: BadgeColorStyle;
    light: BadgeColorStyle;
  }
> = {
  cyan: {
    name: 'Tosca',
    dark: {
      text: '#2DD4BF',
      bg: '#2DD4BF24',
      border: '#2DD4BF52',
    },
    light: {
      text: '#0F766E',
      bg: '#CCFBF1',
      border: '#0F766E38',
    },
  },
  blue: {
    name: 'Blue',
    dark: {
      text: '#38BDF8',
      bg: '#38BDF824',
      border: '#38BDF852',
    },
    light: {
      text: '#0369A1',
      bg: '#E0F2FE',
      border: '#0369A138',
    },
  },
  purple: {
    name: 'Purple',
    dark: {
      text: '#C084FC',
      bg: '#C084FC24',
      border: '#C084FC52',
    },
    light: {
      text: '#6B21A8',
      bg: '#EDE9FE',
      border: '#6B21A838',
    },
  },
  indigo: {
    name: 'Indigo',
    dark: {
      text: '#A5B4FC',
      bg: '#818CF829',
      border: '#A5B4FC52',
    },
    light: {
      text: '#3730A3',
      bg: '#E0E7FF',
      border: '#3730A338',
    },
  },
  emerald: {
    name: 'Green',
    dark: {
      text: '#4ADE80',
      bg: '#4ADE8024',
      border: '#4ADE8052',
    },
    light: {
      text: '#15803D',
      bg: '#DCFCE7',
      border: '#15803D38',
    },
  },
  amber: {
    name: 'Amber',
    dark: {
      text: '#FBBF24',
      bg: '#FBBF2424',
      border: '#FBBF2452',
    },
    light: {
      text: '#92400E',
      bg: '#FEF3C7',
      border: '#92400E38',
    },
  },
  orange: {
    name: 'Orange',
    dark: {
      text: '#FB923C',
      bg: '#FB923C24',
      border: '#FB923C52',
    },
    light: {
      text: '#9A3412',
      bg: '#FFEDD5',
      border: '#9A341238',
    },
  },
  rose: {
    name: 'Red',
    dark: {
      text: '#FCA5A5',
      bg: '#F8717124',
      border: '#FCA5A552',
    },
    light: {
      text: '#B91C1C',
      bg: '#FEE2E2',
      border: '#B91C1C38',
    },
  },
  slate: {
    name: 'Neutral',
    dark: {
      text: '#CBD5E1',
      bg: '#94A3B824',
      border: '#CBD5E140',
    },
    light: {
      text: '#334155',
      bg: '#F1F5F9',
      border: '#33415533',
    },
  },
};
