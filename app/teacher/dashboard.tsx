import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useLMS } from '../../src/context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../src/theme';
import { Header } from '../../src/components/common/Header';
import { SpringPressable } from '../../src/components/common/SpringPressable';
import { Badge } from '../../src/components/common/Badge';
import {
  Users,
  BookOpen,
  TrendingUp,
  Star,
  Radio,
  PlusCircle,
  Clock,
  ArrowRight,
  Sparkles,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function TeacherDashboardScreen() {
  const router = useRouter();
  const { user, courses, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const teacherCourses = courses.slice(0, 2);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        showBack
        title="Teacher Studio"
        subtitle={user.name}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 110 }]}
      >
        {/* Banner */}
        <View
          style={[
            styles.bannerCard,
            { backgroundColor: 'rgba(139, 92, 246, 0.15)', borderColor: '#8B5CF6' },
            AppleShadow.soft,
          ]}
        >
          <View style={styles.bannerLeft}>
            <Text style={[styles.bannerKicker, AppleTypography.caption1, { color: '#8B5CF6' }]}>
              TEACHER CONSOLE
            </Text>
            <Text style={[styles.bannerTitle, AppleTypography.title2, { color: colors.textPrimary }]}>
              Creator Studio
            </Text>
            <Text style={[styles.bannerDesc, AppleTypography.footnote, { color: colors.textSecondary }]}>
              Manage your curricula, interact with students, and launch live workshops.
            </Text>
          </View>
        </View>

        {/* 4 KPIs Grid */}
        <View style={styles.kpiGrid}>
          <View style={[styles.kpiCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <Users size={20} color="#3B82F6" />
            <Text style={[styles.kpiValue, AppleTypography.title2, { color: colors.textPrimary }]}>
              1,420
            </Text>
            <Text style={[styles.kpiLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
              Active Students
            </Text>
          </View>

          <View style={[styles.kpiCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <BookOpen size={20} color="#10B981" />
            <Text style={[styles.kpiValue, AppleTypography.title2, { color: colors.textPrimary }]}>
              {teacherCourses.length}
            </Text>
            <Text style={[styles.kpiLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
              Live Courses
            </Text>
          </View>

          <View style={[styles.kpiCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <TrendingUp size={20} color="#8B5CF6" />
            <Text style={[styles.kpiValue, AppleTypography.title2, { color: colors.textPrimary }]}>
              4.8k hrs
            </Text>
            <Text style={[styles.kpiLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
              Watch Time
            </Text>
          </View>

          <View style={[styles.kpiCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <Star size={20} color="#F59E0B" fill="#F59E0B" />
            <Text style={[styles.kpiValue, AppleTypography.title2, { color: colors.textPrimary }]}>
              4.92 ★
            </Text>
            <Text style={[styles.kpiLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
              Average Rating
            </Text>
          </View>
        </View>

        {/* Managed Courses */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            My Authored Courses
          </Text>
          <SpringPressable
            onPress={() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)}
            style={styles.addCourseBtn}
          >
            <PlusCircle size={16} color={colors.accent} />
            <Text style={[styles.addCourseText, AppleTypography.subhead, { color: colors.accent }]}>
              New Course
            </Text>
          </SpringPressable>
        </View>

        {teacherCourses.map((c) => (
          <View
            key={c.id}
            style={[
              styles.courseManageCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
              AppleShadow.soft,
            ]}
          >
            <Image source={{ uri: c.thumbnailUrl }} style={styles.courseManageThumb} />
            <View style={styles.courseManageInfo}>
              <Badge label={c.difficulty} variant="primary" />
              <Text style={[styles.courseManageTitle, AppleTypography.headline, { color: colors.textPrimary }]} numberOfLines={2}>
                {c.title}
              </Text>
              <Text style={[styles.courseManageStats, AppleTypography.footnote, { color: colors.textSecondary }]}>
                {c.totalLessons} lessons • {c.totalStudents} enrolled
              </Text>
            </View>
          </View>
        ))}

        {/* Live Workshop Broadcast CTA */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Live Classroom Control
          </Text>
        </View>

        <View
          style={[
            styles.liveControlCard,
            { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
            AppleShadow.soft,
          ]}
        >
          <View style={styles.liveControlTop}>
            <Radio size={24} color="#F43F5E" />
            <View style={{ flex: 1 }}>
              <Text style={[styles.liveControlTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
                Host Live Studio Broadcast
              </Text>
              <Text style={[styles.liveControlSub, AppleTypography.footnote, { color: colors.textSecondary }]}>
                Connect to camera & microphone to broadcast directly to students.
              </Text>
            </View>
          </View>

          <SpringPressable
            onPress={() => router.push('/(tabs)/live')}
            style={[styles.startBroadcastBtn, { backgroundColor: '#F43F5E' }]}
          >
            <Radio size={16} color="#FFFFFF" />
            <Text style={[styles.startBroadcastText, AppleTypography.headline, { color: '#FFFFFF' }]}>
              Go Live Now
            </Text>
          </SpringPressable>
        </View>
      </ScrollView>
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
  bannerCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 18,
    marginBottom: 16,
  },
  bannerLeft: {},
  bannerKicker: {
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  bannerTitle: {
    fontWeight: '800',
    marginBottom: 4,
  },
  bannerDesc: {
    lineHeight: 20,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  kpiCard: {
    width: '48%',
    padding: 16,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
  },
  kpiValue: {
    fontWeight: '800',
    marginTop: 8,
    marginBottom: 2,
  },
  kpiLabel: {
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: '700',
  },
  addCourseBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  addCourseText: {
    fontWeight: '600',
  },
  courseManageCard: {
    flexDirection: 'row',
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    padding: 12,
    gap: 12,
    marginBottom: 12,
  },
  courseManageThumb: {
    width: 80,
    height: 80,
    borderRadius: AppleRadius.md,
  },
  courseManageInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  courseManageTitle: {
    fontWeight: '700',
    marginVertical: 4,
  },
  courseManageStats: {},
  liveControlCard: {
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    padding: 16,
  },
  liveControlTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  liveControlTitle: {
    fontWeight: '700',
    marginBottom: 2,
  },
  liveControlSub: {
    lineHeight: 18,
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
});
