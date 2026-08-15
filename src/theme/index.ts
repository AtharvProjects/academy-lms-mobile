// ============================================
// Apple Fluid Design System Tokens
// ============================================

export const AppleColors = {
  light: {
    background: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceSecondary: '#F1F5F9',
    surfaceElevated: '#FFFFFF',
    card: '#FFFFFF',
    glass: 'rgba(255, 255, 255, 0.82)',
    glassBorder: 'rgba(226, 232, 240, 0.8)',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    textTertiary: '#94A3B8',
    tint: '#3B82F6',
    tintLight: '#EFF6FF',
    accent: '#6366F1',
    accentGradient: ['#4F46E5', '#6366F1', '#818CF8'] as const,
    amber: '#F59E0B',
    amberLight: '#FEF3C7',
    emerald: '#10B981',
    emeraldLight: '#D1FAE5',
    rose: '#F43F5E',
    roseLight: '#FFE4E6',
    purple: '#8B5CF6',
    purpleLight: '#EDE9FE',
    border: '#E2E8F0',
    separator: 'rgba(226, 232, 240, 0.6)',
    tabBarBg: 'rgba(255, 255, 255, 0.92)',
    tabBarBorder: 'rgba(226, 232, 240, 0.7)',
    overlay: 'rgba(15, 23, 42, 0.4)',
  },
  dark: {
    background: '#0B0F19',
    surface: '#131B2E',
    surfaceSecondary: '#1E293B',
    surfaceElevated: '#1A243B',
    card: '#131B2E',
    glass: 'rgba(19, 27, 46, 0.85)',
    glassBorder: 'rgba(255, 255, 255, 0.12)',
    textPrimary: '#F8FAFC',
    textSecondary: '#94A3B8',
    textTertiary: '#64748B',
    tint: '#60A5FA',
    tintLight: 'rgba(59, 130, 246, 0.15)',
    accent: '#818CF8',
    accentGradient: ['#6366F1', '#818CF8', '#A5B4FC'] as const,
    amber: '#FBBF24',
    amberLight: 'rgba(251, 191, 36, 0.15)',
    emerald: '#34D399',
    emeraldLight: 'rgba(52, 211, 153, 0.15)',
    rose: '#FB7185',
    roseLight: 'rgba(251, 113, 133, 0.15)',
    purple: '#A78BFA',
    purpleLight: 'rgba(167, 139, 250, 0.15)',
    border: 'rgba(255, 255, 255, 0.08)',
    separator: 'rgba(255, 255, 255, 0.06)',
    tabBarBg: 'rgba(19, 27, 46, 0.92)',
    tabBarBorder: 'rgba(255, 255, 255, 0.1)',
    overlay: 'rgba(0, 0, 0, 0.65)',
  }
};

export const AppleTypography = {
  largeTitle: {
    fontSize: 34,
    fontWeight: '700' as const,
    letterSpacing: -0.6,
    lineHeight: 41,
  },
  title1: {
    fontSize: 28,
    fontWeight: '700' as const,
    letterSpacing: -0.4,
    lineHeight: 34,
  },
  title2: {
    fontSize: 22,
    fontWeight: '700' as const,
    letterSpacing: -0.3,
    lineHeight: 28,
  },
  title3: {
    fontSize: 20,
    fontWeight: '600' as const,
    letterSpacing: -0.2,
    lineHeight: 25,
  },
  headline: {
    fontSize: 17,
    fontWeight: '600' as const,
    letterSpacing: -0.2,
    lineHeight: 22,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    letterSpacing: -0.1,
    lineHeight: 22,
  },
  callout: {
    fontSize: 15,
    fontWeight: '400' as const,
    letterSpacing: -0.1,
    lineHeight: 20,
  },
  subhead: {
    fontSize: 14,
    fontWeight: '500' as const,
    letterSpacing: 0,
    lineHeight: 18,
  },
  footnote: {
    fontSize: 13,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 16,
  },
  caption1: {
    fontSize: 12,
    fontWeight: '500' as const,
    letterSpacing: 0.1,
    lineHeight: 15,
  },
  caption2: {
    fontSize: 11,
    fontWeight: '600' as const,
    letterSpacing: 0.2,
    lineHeight: 13,
  },
};

export const AppleRadius = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  xxl: 32,
  full: 9999,
};

export const AppleShadow = {
  soft: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  medium: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 6,
  },
  prominent: {
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 8,
  },
};

// Physics config matching SKILL.md
export const AppleSpringConfig = {
  // Critically damped default UI transitions
  default: {
    damping: 20,
    mass: 1,
    stiffness: 180,
    overshootClamping: true,
  },
  // Momentum flick & physical bounce
  bouncy: {
    damping: 14,
    mass: 1,
    stiffness: 170,
    overshootClamping: false,
  },
  // Snappy micro-interaction for button down/up
  snappy: {
    damping: 18,
    mass: 0.8,
    stiffness: 220,
  }
};
