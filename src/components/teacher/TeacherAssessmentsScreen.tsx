import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from '../common/SpringPressable';
import { Badge } from '../common/Badge';
import {
  FileCheck2,
  Plus,
  BarChart3,
  Award,
  CheckCircle,
  HelpCircle,
  AlertTriangle,
  Clock,
  ChevronRight,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { mockTeacherSubmissions } from '../../data/mockData';

export const TeacherAssessmentsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { tests, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const [filterTab, setFilterTab] = useState<'all' | 'needsReview' | 'graded'>('all');

  const filteredSubs = mockTeacherSubmissions.filter((s) => {
    if (filterTab === 'needsReview') return s.needsReview;
    if (filterTab === 'graded') return !s.needsReview;
    return true;
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: Math.max(insets.top, 16) + 4,
            backgroundColor: colors.glass,
            borderBottomColor: colors.separator,
          },
        ]}
      >
        <View style={styles.headerTopRow}>
          <View>
            <Text style={[styles.headerTitle, AppleTypography.largeTitle, { color: colors.textPrimary }]}>
              Assessment & Marks
            </Text>
            <Text style={[styles.headerSubtitle, AppleTypography.subhead, { color: colors.textSecondary }]}>
              UPSC/MPSC mock tests, scoring & answer keys
            </Text>
          </View>
          <SpringPressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              Alert.alert('Create Test Paper', 'Question builder wizard for Prelims statement MCQs & Mains GS papers.');
            }}
            style={[styles.createTestBtn, { backgroundColor: colors.accent }]}
          >
            <Plus size={16} color="#FFFFFF" />
            <Text style={[styles.createTestText, AppleTypography.headline, { color: '#FFFFFF' }]}>
              New Test
            </Text>
          </SpringPressable>
        </View>

        {/* Filter Pills */}
        <View style={styles.filterRow}>
          {[
            { id: 'all', label: `All Submissions (${mockTeacherSubmissions.length})` },
            { id: 'needsReview', label: 'Needs Evaluation (1)' },
            { id: 'graded', label: 'Graded (2)' },
          ].map((tab) => {
            const isSelected = filterTab === tab.id;
            return (
              <SpringPressable
                key={tab.id}
                onPress={() => setFilterTab(tab.id as any)}
                style={[
                  styles.filterPill,
                  {
                    backgroundColor: isSelected ? colors.surfaceSecondary : 'transparent',
                    borderColor: isSelected ? colors.accent : 'transparent',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.filterPillText,
                    AppleTypography.subhead,
                    { color: isSelected ? colors.accent : colors.textSecondary, fontWeight: isSelected ? '700' : '500' },
                  ]}
                >
                  {tab.label}
                </Text>
              </SpringPressable>
            );
          })}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}
      >
        {/* Performance Overview Matrix */}
        <View
          style={[
            styles.metricsCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
            AppleShadow.soft,
          ]}
        >
          <Text style={[styles.metricsHeading, AppleTypography.caption1, { color: colors.textSecondary }]}>
            ALL INDIA MOCK TEST PERFORMANCE
          </Text>
          <View style={styles.metricsRow}>
            <View style={styles.metricCol}>
              <Text style={[styles.metricVal, AppleTypography.title2, { color: colors.textPrimary }]}>
                88.0%
              </Text>
              <Text style={[styles.metricLbl, AppleTypography.caption2, { color: colors.textSecondary }]}>
                Avg Score
              </Text>
            </View>
            <View style={styles.metricCol}>
              <Text style={[styles.metricVal, AppleTypography.title2, { color: colors.emerald }]}>
                92.4%
              </Text>
              <Text style={[styles.metricLbl, AppleTypography.caption2, { color: colors.textSecondary }]}>
                Highest Marks
              </Text>
            </View>
            <View style={styles.metricCol}>
              <Text style={[styles.metricVal, AppleTypography.title2, { color: colors.accent }]}>
                1,420
              </Text>
              <Text style={[styles.metricLbl, AppleTypography.caption2, { color: colors.textSecondary }]}>
                Total Attempts
              </Text>
            </View>
          </View>
        </View>

        {/* Live Question Banks */}
        <View style={styles.sectionHeader}>
          <FileCheck2 size={18} color={colors.accent} />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Active Mock Test Papers ({tests.length})
          </Text>
        </View>

        {tests.map((test) => (
          <View
            key={test.id}
            style={[
              styles.testCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
              AppleShadow.soft,
            ]}
          >
            <View style={styles.testHeaderRow}>
              <Badge label="Negative Marking (1/3rd)" variant="warning" />
              <Text style={[styles.testDuration, AppleTypography.caption1, { color: colors.textSecondary }]}>
                {test.durationMinutes} Mins • {test.totalMarks} Marks
              </Text>
            </View>

            <Text style={[styles.testTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
              {test.title}
            </Text>
            <Text style={[styles.testCourse, AppleTypography.footnote, { color: colors.accent }]}>
              Mapped to: {test.courseTitle}
            </Text>
            <Text style={[styles.testDesc, AppleTypography.footnote, { color: colors.textSecondary }]}>
              {test.description}
            </Text>

            <View style={styles.testFooterRow}>
              <Text style={[styles.questionCount, AppleTypography.caption1, { color: colors.textSecondary }]}>
                {test.questions.length} Questions (MCQ Statement Format)
              </Text>
              <SpringPressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  Alert.alert('Question Bank', `Managing ${test.questions.length} questions for ${test.title}`);
                }}
                style={[styles.manageQBtn, { backgroundColor: colors.surfaceSecondary }]}
              >
                <Text style={[styles.manageQText, AppleTypography.caption1, { color: colors.accent }]}>
                  Edit Questions →
                </Text>
              </SpringPressable>
            </View>
          </View>
        ))}

        {/* Submissions List */}
        <View style={styles.sectionHeader}>
          <Award size={18} color={colors.accent} />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Student Assessment Queue
          </Text>
        </View>

        {filteredSubs.map((sub) => (
          <View
            key={sub.id}
            style={[
              styles.subCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
              AppleShadow.soft,
            ]}
          >
            <Image source={{ uri: sub.avatar }} style={styles.subAvatar} />
            <View style={styles.subInfo}>
              <View style={styles.subHeader}>
                <Text style={[styles.subName, AppleTypography.headline, { color: colors.textPrimary }]}>
                  {sub.studentName}
                </Text>
                <Badge
                  label={sub.needsReview ? 'Pending Review' : `${sub.scoreMarks}/${sub.totalMarks}`}
                  variant={sub.needsReview ? 'warning' : 'success'}
                />
              </View>
              <Text style={[styles.subPaper, AppleTypography.caption1, { color: colors.textSecondary }]} numberOfLines={1}>
                {sub.testTitle}
              </Text>
              <Text style={[styles.subMeta, AppleTypography.caption2, { color: colors.textTertiary }]}>
                Submitted {sub.submittedAt} • Accuracy: {sub.percentage}%
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  headerTitle: {
    fontWeight: '800',
  },
  headerSubtitle: {},
  createTestBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: AppleRadius.md,
  },
  createTestText: {
    fontWeight: '700',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: AppleRadius.full,
    borderWidth: 1,
  },
  filterPillText: {},
  scrollContent: {
    padding: 16,
  },
  metricsCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  metricsHeading: {
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricCol: {
    alignItems: 'center',
  },
  metricVal: {
    fontWeight: '800',
    marginBottom: 2,
  },
  metricLbl: {},
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: '700',
  },
  testCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  testHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  testDuration: {
    fontWeight: '600',
  },
  testTitle: {
    fontWeight: '700',
    marginBottom: 4,
  },
  testCourse: {
    fontWeight: '600',
    marginBottom: 8,
  },
  testDesc: {
    lineHeight: 18,
    marginBottom: 14,
  },
  testFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(150, 150, 150, 0.15)',
    paddingTop: 12,
  },
  questionCount: {
    fontWeight: '500',
  },
  manageQBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: AppleRadius.sm,
  },
  manageQText: {
    fontWeight: '700',
  },
  subCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    marginBottom: 10,
    gap: 12,
  },
  subAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  subInfo: {
    flex: 1,
  },
  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  subName: {
    fontWeight: '700',
  },
  subPaper: {
    marginBottom: 2,
  },
  subMeta: {},
});
