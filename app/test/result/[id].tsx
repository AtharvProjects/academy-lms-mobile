import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLMS } from '../../../src/context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../../src/theme';
import { Header } from '../../../src/components/common/Header';
import { SpringPressable } from '../../../src/components/common/SpringPressable';
import { ProgressRing } from '../../../src/components/common/ProgressRing';
import { Badge } from '../../../src/components/common/Badge';
import {
  Trophy,
  CheckCircle,
  XCircle,
  Clock,
  RotateCcw,
  Sparkles,
  HelpCircle,
  ArrowRight,
  BookOpen,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function TestResultScreen() {
  const { id, testId } = useLocalSearchParams<{ id: string; testId: string }>();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { testAttempts, tests, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const attempt = testAttempts.find((a) => a.id === id) || testAttempts[0];
  const test = tests.find((t) => t.id === (testId || attempt?.testId)) || tests[0];

  const isPassed = (attempt?.percentage || 0) >= (test?.passingMarks ? (test.passingMarks / test.totalMarks) * 100 : 70);

  const formatSecs = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}m ${s}s`;
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        showBack
        title="Assessment Result"
        subtitle={test.title}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}
      >
        {/* Hero Score Card */}
        <View
          style={[
            styles.heroScoreCard,
            { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
            AppleShadow.medium,
          ]}
        >
          <View style={styles.scoreTopRow}>
            <View style={styles.scoreInfoCol}>
              <Badge
                label={isPassed ? 'PASSED & CERTIFIED' : 'NEEDS PRACTICE'}
                variant={isPassed ? 'success' : 'warning'}
              />
              <Text style={[styles.scoreHeroTitle, AppleTypography.title1, { color: colors.textPrimary }]}>
                {attempt.percentage}%
              </Text>
              <Text style={[styles.scoreHeroSub, AppleTypography.footnote, { color: colors.textSecondary }]}>
                {attempt.obtainedMarks} of {attempt.totalMarks} Total Marks
              </Text>
            </View>
            <ProgressRing
              progress={attempt.percentage}
              size={90}
              strokeWidth={8}
              strokeColor={isPassed ? colors.emerald : colors.amber}
            />
          </View>

          <View style={[styles.cardDivider, { backgroundColor: colors.separator }]} />

          {/* 3 Metric Badges */}
          <View style={styles.metricsGrid}>
            <View style={styles.metricItem}>
              <CheckCircle size={16} color={colors.emerald} />
              <Text style={[styles.metricVal, AppleTypography.headline, { color: colors.textPrimary }]}>
                {attempt.correctCount} Correct
              </Text>
            </View>

            <View style={styles.metricItem}>
              <XCircle size={16} color="#F43F5E" />
              <Text style={[styles.metricVal, AppleTypography.headline, { color: colors.textPrimary }]}>
                {attempt.incorrectCount} Wrong
              </Text>
            </View>

            <View style={styles.metricItem}>
              <Clock size={16} color={colors.textSecondary} />
              <Text style={[styles.metricVal, AppleTypography.headline, { color: colors.textPrimary }]}>
                {formatSecs(attempt.timeSpentSeconds)}
              </Text>
            </View>
          </View>
        </View>

        {/* Question-by-Question Solution Breakdown */}
        <View style={styles.sectionHeader}>
          <HelpCircle size={18} color={colors.accent} />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Detailed Solutions & Explanations
          </Text>
        </View>

        {test.questions.map((q, idx) => {
          const userAns = attempt.answers[q.id];
          const isCorrect = userAns?.isCorrect;
          const correctOption = q.options.find((o) => o.isCorrect);
          const selectedOption = q.options.find((o) => o.id === userAns?.selectedOptionId);

          return (
            <View
              key={q.id}
              style={[
                styles.solutionCard,
                { backgroundColor: colors.surface, borderColor: isCorrect ? 'rgba(16, 185, 129, 0.4)' : 'rgba(244, 63, 94, 0.4)' },
                AppleShadow.soft,
              ]}
            >
              {/* Solution Header */}
              <View style={styles.solTopRow}>
                <Text style={[styles.solQNum, AppleTypography.caption1, { color: colors.accent }]}>
                  QUESTION {idx + 1}
                </Text>
                <Badge
                  label={isCorrect ? 'Correct (+10)' : userAns ? 'Incorrect (-2)' : 'Skipped'}
                  variant={isCorrect ? 'success' : userAns ? 'warning' : 'neutral'}
                />
              </View>

              <Text style={[styles.solQText, AppleTypography.headline, { color: colors.textPrimary }]}>
                {q.questionText}
              </Text>

              {/* Your Answer vs Correct Answer */}
              <View style={styles.answerComparison}>
                {selectedOption && (
                  <View style={[styles.ansBox, { backgroundColor: isCorrect ? 'rgba(16, 185, 129, 0.1)' : 'rgba(244, 63, 94, 0.1)' }]}>
                    <Text style={[styles.ansLabel, AppleTypography.caption2, { color: isCorrect ? colors.emerald : '#F43F5E' }]}>
                      Your Choice:
                    </Text>
                    <Text style={[styles.ansText, AppleTypography.subhead, { color: colors.textPrimary }]}>
                      {selectedOption.text}
                    </Text>
                  </View>
                )}

                {!isCorrect && correctOption && (
                  <View style={[styles.ansBox, { backgroundColor: 'rgba(16, 185, 129, 0.15)', marginTop: 6 }]}>
                    <Text style={[styles.ansLabel, AppleTypography.caption2, { color: colors.emerald }]}>
                      Correct Answer:
                    </Text>
                    <Text style={[styles.ansText, AppleTypography.subhead, { color: colors.textPrimary }]}>
                      {correctOption.text}
                    </Text>
                  </View>
                )}
              </View>

              {/* Explanation Note */}
              <View style={[styles.explanationBox, { backgroundColor: colors.surfaceSecondary }]}>
                <Text style={[styles.expLabel, AppleTypography.caption1, { color: colors.accent }]}>
                  EXPLANATION
                </Text>
                <Text style={[styles.expText, AppleTypography.footnote, { color: colors.textSecondary }]}>
                  {q.explanation}
                </Text>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Floating Bottom Actions */}
      <View
        style={[
          styles.bottomActionsBar,
          {
            paddingBottom: Math.max(insets.bottom, 12) + 8,
            backgroundColor: colors.glass,
            borderTopColor: colors.separator,
          },
        ]}
      >
        <SpringPressable
          onPress={() => router.replace(`/test/${test.id}`)}
          style={[styles.retakeBtn, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border }]}
        >
          <RotateCcw size={16} color={colors.textPrimary} />
          <Text style={[styles.retakeText, AppleTypography.subhead, { color: colors.textPrimary }]}>
            Retake Quiz
          </Text>
        </SpringPressable>

        <SpringPressable
          onPress={() => router.replace('/(tabs)/courses')}
          style={[styles.continueCoursesBtn, { backgroundColor: colors.accent }]}
        >
          <BookOpen size={16} color="#FFFFFF" />
          <Text style={[styles.continueCoursesText, AppleTypography.subhead, { color: '#FFFFFF' }]}>
            Back to Courses
          </Text>
        </SpringPressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  heroScoreCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 20,
    marginBottom: 20,
  },
  scoreTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  scoreInfoCol: {
    flex: 1,
    marginRight: 16,
  },
  scoreHeroTitle: {
    fontWeight: '800',
    marginTop: 6,
    marginBottom: 2,
  },
  scoreHeroSub: {},
  cardDivider: {
    height: 1,
    marginVertical: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metricVal: {
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  sectionTitle: {
    fontWeight: '700',
  },
  solutionCard: {
    borderRadius: AppleRadius.lg,
    borderWidth: 1.5,
    padding: 16,
    marginBottom: 14,
  },
  solTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  solQNum: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  solQText: {
    fontWeight: '700',
    lineHeight: 24,
    marginBottom: 12,
  },
  answerComparison: {
    marginBottom: 12,
  },
  ansBox: {
    padding: 10,
    borderRadius: AppleRadius.sm,
  },
  ansLabel: {
    fontWeight: '700',
    marginBottom: 2,
  },
  ansText: {
    fontWeight: '600',
  },
  explanationBox: {
    padding: 12,
    borderRadius: AppleRadius.md,
  },
  expLabel: {
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  expText: {
    lineHeight: 18,
  },
  bottomActionsBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  retakeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: AppleRadius.md,
    borderWidth: 1,
  },
  retakeText: {
    fontWeight: '700',
  },
  continueCoursesBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: AppleRadius.md,
  },
  continueCoursesText: {
    fontWeight: '700',
  },
});
