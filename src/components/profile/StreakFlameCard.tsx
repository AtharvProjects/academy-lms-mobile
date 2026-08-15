import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from '../common/SpringPressable';
import { Flame, Sparkles, CheckCircle2 } from 'lucide-react-native';

export const StreakFlameCard: React.FC = () => {
  const { user, claimDailyCheckIn, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const todayStr = new Date().toISOString().split('T')[0];
  const isCheckedInToday = user.lastCheckInDate === todayStr;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
        AppleShadow.soft,
      ]}
    >
      <View style={styles.leftCol}>
        <View style={[styles.flameCircle, { backgroundColor: '#FEF3C7' }]}>
          <Flame size={24} color="#F59E0B" fill="#F59E0B" />
        </View>
        <View>
          <View style={styles.streakRow}>
            <Text style={[styles.streakNumber, AppleTypography.title2, { color: colors.textPrimary }]}>
              {user.learningStreak}
            </Text>
            <Text style={[styles.streakLabel, AppleTypography.headline, { color: colors.textPrimary }]}>
              Day Streak! 🔥
            </Text>
          </View>
          <Text style={[styles.streakSub, AppleTypography.footnote, { color: colors.textSecondary }]}>
            {isCheckedInToday ? 'Goal completed today (+50 XP)' : 'Check in now to keep streak alive!'}
          </Text>
        </View>
      </View>

      {!isCheckedInToday ? (
        <SpringPressable
          onPress={() => claimDailyCheckIn()}
          style={[styles.claimButton, { backgroundColor: colors.accent }]}
        >
          <Sparkles size={14} color="#FFFFFF" />
          <Text style={[styles.claimText, AppleTypography.caption1, { color: '#FFFFFF' }]}>
            Check-In
          </Text>
        </SpringPressable>
      ) : (
        <View style={[styles.doneBadge, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
          <CheckCircle2 size={16} color={colors.emerald} />
          <Text style={[styles.doneText, AppleTypography.caption2, { color: colors.emerald }]}>
            Done
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    marginVertical: 8,
  },
  leftCol: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  flameCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  streakNumber: {
    fontWeight: '800',
  },
  streakLabel: {
    fontWeight: '700',
  },
  streakSub: {
    marginTop: 2,
  },
  claimButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: AppleRadius.full,
  },
  claimText: {
    fontWeight: '700',
  },
  doneBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: AppleRadius.full,
  },
  doneText: {
    fontWeight: '700',
  },
});
