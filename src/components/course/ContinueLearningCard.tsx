import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Course } from '../../types';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from '../common/SpringPressable';
import { ProgressRing } from '../common/ProgressRing';
import { PlayCircle, ArrowRight } from 'lucide-react-native';

interface ContinueLearningCardProps {
  course: Course;
}

export const ContinueLearningCard: React.FC<ContinueLearningCardProps> = ({ course }) => {
  const router = useRouter();
  const { themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const handleResume = () => {
    router.push(`/course/${course.id}`);
  };

  return (
    <SpringPressable
      onPress={handleResume}
      style={[
        styles.container,
        {
          backgroundColor: colors.surfaceElevated,
          borderColor: colors.border,
        },
        AppleShadow.medium,
      ]}
    >
      <View style={styles.topRow}>
        <View style={styles.infoCol}>
          <Text style={[styles.kicker, AppleTypography.caption2, { color: colors.accent }]}>
            CONTINUE LEARNING
          </Text>
          <Text style={[styles.title, AppleTypography.title3, { color: colors.textPrimary }]} numberOfLines={2}>
            {course.title}
          </Text>
          <Text style={[styles.subtitle, AppleTypography.footnote, { color: colors.textSecondary }]}>
            {course.completedLessonsCount || 0} of {course.totalLessons} lessons completed
          </Text>
        </View>
        <ProgressRing
          progress={course.progressPercentage || 0}
          size={64}
          strokeWidth={6}
          strokeColor={colors.accent}
        />
      </View>

      <View style={[styles.divider, { backgroundColor: colors.separator }]} />

      <View style={styles.bottomRow}>
        <View style={styles.actionPrompt}>
          <PlayCircle size={18} color={colors.accent} />
          <Text style={[styles.actionText, AppleTypography.subhead, { color: colors.textPrimary }]}>
            Resume Lesson
          </Text>
        </View>
        <ArrowRight size={18} color={colors.textSecondary} />
      </View>
    </SpringPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 18,
    marginVertical: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoCol: {
    flex: 1,
    marginRight: 16,
  },
  kicker: {
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  title: {
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    lineHeight: 18,
  },
  divider: {
    height: 1,
    marginVertical: 14,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actionPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionText: {
    fontWeight: '600',
  },
});
