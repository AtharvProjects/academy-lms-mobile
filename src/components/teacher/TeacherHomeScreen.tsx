import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from '../common/SpringPressable';
import { Badge } from '../common/Badge';
import {
  Users,
  BookOpen,
  TrendingUp,
  Star,
  Radio,
  PlusCircle,
  Clock,
  Sparkles,
  Award,
  Calendar,
  MessageSquare,
  FileCheck2,
  ChevronRight,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { mockTeacherSubmissions } from '../../data/mockData';

export const TeacherHomeScreen: React.FC = () => {
  const router = useRouter();
  const { user, courses, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const teacherCourses = courses.slice(0, 2);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}
    >
      {/* Faculty Hero Banner */}
      <View
        style={[
          styles.bannerCard,
          { backgroundColor: 'rgba(139, 92, 246, 0.12)', borderColor: '#8B5CF6' },
          AppleShadow.soft,
        ]}
      >
        <View style={styles.bannerRow}>
          <View style={{ flex: 1 }}>
            <View style={styles.kickerRow}>
              <Award size={14} color="#8B5CF6" />
              <Text style={[styles.bannerKicker, AppleTypography.caption1, { color: '#8B5CF6' }]}>
                FACULTY COMMAND STUDIO
              </Text>
            </View>
            <Text style={[styles.bannerTitle, AppleTypography.title2, { color: colors.textPrimary }]}>
              Namaste, {user.name.split(' ')[0]}! 🇮🇳
            </Text>
            <Text style={[styles.bannerDesc, AppleTypography.footnote, { color: colors.textSecondary }]}>
              Ready for today's GS Mains Answer Evaluation & UPSC batch mentoring.
            </Text>
          </View>
        </View>
      </View>

      {/* 4 KPIs Matrix */}
      <View style={styles.kpiGrid}>
        <View style={[styles.kpiCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
          <Users size={20} color="#3B82F6" />
          <Text style={[styles.kpiValue, AppleTypography.title2, { color: colors.textPrimary }]}>
            3,420
          </Text>
          <Text style={[styles.kpiLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
            Active Aspirants
          </Text>
        </View>

        <View style={[styles.kpiCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
          <BookOpen size={20} color="#10B981" />
          <Text style={[styles.kpiValue, AppleTypography.title2, { color: colors.textPrimary }]}>
            {teacherCourses.length}
          </Text>
          <Text style={[styles.kpiLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
            Active Batches
          </Text>
        </View>

        <View style={[styles.kpiCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
          <TrendingUp size={20} color="#8B5CF6" />
          <Text style={[styles.kpiValue, AppleTypography.title2, { color: colors.textPrimary }]}>
            4.8k hrs
          </Text>
          <Text style={[styles.kpiLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
            Lecture Streamed
          </Text>
        </View>

        <View style={[styles.kpiCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
          <Star size={20} color="#F59E0B" fill="#F59E0B" />
          <Text style={[styles.kpiValue, AppleTypography.title2, { color: colors.textPrimary }]}>
            4.95 ★
          </Text>
          <Text style={[styles.kpiLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
            Faculty Rating
          </Text>
        </View>
      </View>

      {/* Quick Action Matrix for Teachers */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
          Faculty Quick Actions
        </Text>
      </View>

      <View style={styles.quickDock}>
        {[
          {
            title: 'New Course',
            icon: PlusCircle,
            color: '#3B82F6',
            onPress: () => router.push('/(tabs)/courses'),
          },
          {
            title: 'Go Live',
            icon: Radio,
            color: '#F43F5E',
            onPress: () => router.push('/(tabs)/shorts'),
          },
          {
            title: 'Review Tests',
            icon: FileCheck2,
            color: '#10B981',
            onPress: () => router.push('/(tabs)/live'),
          },
          {
            title: 'Credentials',
            icon: Award,
            color: '#8B5CF6',
            onPress: () => router.push('/(tabs)/profile'),
          },
        ].map((act, idx) => {
          const IconComp = act.icon;
          return (
            <SpringPressable
              key={idx}
              onPress={act.onPress}
              style={[
                styles.quickDockItem,
                { backgroundColor: colors.surface, borderColor: colors.border },
                AppleShadow.soft,
              ]}
            >
              <View style={[styles.quickIconCircle, { backgroundColor: `${act.color}15` }]}>
                <IconComp size={20} color={act.color} />
              </View>
              <Text style={[styles.quickTitle, AppleTypography.caption1, { color: colors.textPrimary }]}>
                {act.title}
              </Text>
            </SpringPressable>
          );
        })}
      </View>

      {/* Live Classroom Broadcast Callout */}
      <View style={styles.sectionHeader}>
        <Radio size={18} color="#F43F5E" />
        <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
          Live Studio Broadcast Stage
        </Text>
      </View>

      <View
        style={[
          styles.liveStageCard,
          { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
          AppleShadow.soft,
        ]}
      >
        <View style={styles.liveStageHeader}>
          <View style={styles.liveIndicator}>
            <View style={styles.liveDot} />
            <Text style={[styles.liveIndicatorText, AppleTypography.caption2]}>STUDIO READY</Text>
          </View>
          <Badge label="1080p HD" variant="purple" />
        </View>

        <Text style={[styles.liveTopicTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
          Live GS Mains Answer Writing & PYQ Evaluation (2018-2025)
        </Text>
        <Text style={[styles.liveTopicSub, AppleTypography.footnote, { color: colors.textSecondary }]}>
          Scheduled for Today, 7:00 PM IST • 642 Aspirants Waiting
        </Text>

        <SpringPressable
          onPress={() => router.push('/(tabs)/shorts')}
          style={[styles.startBroadcastBtn, { backgroundColor: '#F43F5E' }]}
        >
          <Radio size={16} color="#FFFFFF" />
          <Text style={[styles.startBroadcastText, AppleTypography.subhead, { color: '#FFFFFF' }]}>
            Launch Live Broadcast Console →
          </Text>
        </SpringPressable>
      </View>

      {/* Recent Student Submissions for Evaluation */}
      <View style={styles.sectionHeader}>
        <FileCheck2 size={18} color={colors.accent} />
        <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
          Recent Test Submissions ({mockTeacherSubmissions.length})
        </Text>
        <SpringPressable onPress={() => router.push('/(tabs)/live')}>
          <Text style={[styles.viewAllText, AppleTypography.footnote, { color: colors.accent }]}>
            View All
          </Text>
        </SpringPressable>
      </View>

      {mockTeacherSubmissions.map((sub) => (
        <View
          key={sub.id}
          style={[
            styles.submissionCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
            AppleShadow.soft,
          ]}
        >
          <Image source={{ uri: sub.avatar }} style={styles.subAvatar} />
          <View style={styles.subInfo}>
            <View style={styles.subTopRow}>
              <Text style={[styles.subName, AppleTypography.headline, { color: colors.textPrimary }]}>
                {sub.studentName}
              </Text>
              <Badge
                label={`${sub.scoreMarks}/${sub.totalMarks} (${sub.percentage}%)`}
                variant={sub.percentage >= 80 ? 'success' : 'warning'}
              />
            </View>
            <Text style={[styles.subExam, AppleTypography.caption1, { color: colors.textSecondary }]} numberOfLines={1}>
              {sub.testTitle}
            </Text>
            <Text style={[styles.subTime, AppleTypography.caption2, { color: colors.textTertiary }]}>
              Submitted {sub.submittedAt}
            </Text>
          </View>
        </View>
      ))}

      {/* Authored Batches */}
      <View style={styles.sectionHeader}>
        <BookOpen size={18} color={colors.accent} />
        <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
          My Active UPSC/MPSC Batches
        </Text>
        <SpringPressable onPress={() => router.push('/(tabs)/courses')}>
          <Text style={[styles.viewAllText, AppleTypography.footnote, { color: colors.accent }]}>
            Manage
          </Text>
        </SpringPressable>
      </View>

      {teacherCourses.map((c) => (
        <SpringPressable
          key={c.id}
          onPress={() => router.push(`/course/${c.id}`)}
          style={[
            styles.courseCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
            AppleShadow.soft,
          ]}
        >
          <Image source={{ uri: c.thumbnailUrl }} style={styles.courseThumb} />
          <View style={styles.courseDetails}>
            <Badge label={c.categoryName} variant="purple" />
            <Text style={[styles.courseTitle, AppleTypography.headline, { color: colors.textPrimary }]} numberOfLines={2}>
              {c.title}
            </Text>
            <Text style={[styles.courseStats, AppleTypography.footnote, { color: colors.textSecondary }]}>
              {c.totalLessons} Lessons • {c.totalStudents} Aspirants Enrolled
            </Text>
          </View>
        </SpringPressable>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    padding: 16,
  },
  bannerCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 18,
    marginBottom: 16,
  },
  bannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  bannerKicker: {
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  bannerTitle: {
    fontWeight: '800',
    marginBottom: 4,
  },
  bannerDesc: {
    lineHeight: 18,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  kpiCard: {
    width: '48%',
    padding: 14,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
  },
  kpiValue: {
    fontWeight: '800',
    marginTop: 6,
    marginBottom: 2,
  },
  kpiLabel: {
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 12,
    gap: 6,
  },
  sectionTitle: {
    fontWeight: '700',
    flex: 1,
  },
  viewAllText: {
    fontWeight: '600',
  },
  quickDock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 20,
  },
  quickDockItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
  },
  quickIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  quickTitle: {
    fontWeight: '600',
  },
  liveStageCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  liveStageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(244, 63, 94, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: AppleRadius.full,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F43F5E',
  },
  liveIndicatorText: {
    color: '#F43F5E',
    fontWeight: '800',
  },
  liveTopicTitle: {
    fontWeight: '700',
    marginBottom: 4,
  },
  liveTopicSub: {
    marginBottom: 14,
  },
  startBroadcastBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: AppleRadius.md,
  },
  startBroadcastText: {
    fontWeight: '700',
  },
  submissionCard: {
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
  subTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  subName: {
    fontWeight: '700',
  },
  subExam: {
    marginBottom: 2,
  },
  subTime: {},
  courseCard: {
    flexDirection: 'row',
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    padding: 12,
    gap: 12,
    marginBottom: 12,
  },
  courseThumb: {
    width: 80,
    height: 80,
    borderRadius: AppleRadius.md,
  },
  courseDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  courseTitle: {
    fontWeight: '700',
    marginVertical: 4,
  },
  courseStats: {},
});
