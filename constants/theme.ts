export const Colors = {
  // Primary greens
  primary: '#3A6B1E',
  primaryDark: '#2A5010',
  primaryLight: '#4E8F28',

  // Earth tones
  earth: '#8B6914',
  earthLight: '#C4A75B',
  amber: '#E8B84B',
  amberDark: '#C4942E',

  // Backgrounds
  background: '#0D1A08',
  surface: '#152110',
  surfaceElevated: '#1E2D15',
  surfaceHighlight: '#243318',

  // Text
  text: '#F0EBD8',
  textSecondary: '#A8B89A',
  textMuted: '#6B7C60',
  textInverse: '#0D1A08',

  // Semantic
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',

  // Draw odds color coding
  oddsHigh: '#4CAF50',    // > 30%
  oddsMedium: '#FF9800',  // 15–30%
  oddsLow: '#F44336',     // < 15%

  // Habitat score colors
  scoreExcellent: '#4CAF50',
  scoreGood: '#8BC34A',
  scoreFair: '#FF9800',
  scorePoor: '#F44336',

  // Borders
  border: '#2A3D1E',
  borderLight: '#3A5228',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.7)',

  // Tab bar
  tabBarBackground: '#0D1A08',
  tabBarActive: '#E8B84B',
  tabBarInactive: '#6B7C60',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const BorderRadius = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  round: 999,
};

export const FontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const FontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
  extraBold: '800' as const,
};
