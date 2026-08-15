import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useLMS } from '../../src/context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../src/theme';
import { SpringPressable } from '../../src/components/common/SpringPressable';
import { StreakFlameCard } from '../../src/components/profile/StreakFlameCard';
import { ContinueLearningCard } from '../../src/components/course/ContinueLearningCard';
import { QuickActionDock } from '../../src/components/home/QuickActionDock';
import { CourseCard } from '../../src/components/course/CourseCard';
import { RoleSwitcherModal } from '../../src/components/common/RoleSwitcherModal';
import { mockCategories, mockLiveClasses } from '../../src/data/mockData';
import { Bell, Sparkles, Radio, ArrowRight, ShieldAlert, BookOpenCheck } from 'lucide-react-native';
import { Badge } from '../../src/components/common/Badge';

import { TeacherHomeScreen } from '../../src/components/teacher/TeacherHomeScreen';
import { AdminHomeScreen } from '../../src/components/admin/AdminHomeScreen';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, courses, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const [selectedCategory, setSelectedCategory] = useState('cat_all');
  const [roleModalVisible, setRoleModalVisible] = useState(false);

  // In-progress enrolled course
  const inProgressCourse = courses.find((c) => c.isEnrolled && (c.progressPercentage || 0) < 100) || courses[0];

  // Recommended courses
  const filteredCourses = selectedCategory === 'cat_all'
    ? courses
    : courses.filter((c) => c.categoryId === selectedCategory);

  const upcomingLive = mockLiveClasses[0];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Header */}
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
        <View style={styles.headerLeft}>
          <SpringPressable onPress={() => setRoleModalVisible(true)}>
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
          </SpringPressable>
          <View style={styles.userGreeting}>
            <Text style={[styles.greetingText, AppleTypography.caption1, { color: colors.textSecondary }]}>
              {user.role === 'teacher' ? 'Faculty Portal' : user.role === 'admin' ? 'Administration' : 'Welcome back,'}
            </Text>
            <Text style={[styles.userName, AppleTypography.headline, { color: colors.textPrimary }]}>
              {user.name}
            </Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          {/* Role Pill Switcher */}
          <SpringPressable
            onPress={() => setRoleModalVisible(true)}
            style={[
              styles.roleBadge,
              {
                backgroundColor: user.role === 'admin' ? 'rgba(244, 63, 94, 0.15)' : user.role === 'teacher' ? 'rgba(139, 92, 246, 0.15)' : colors.surfaceSecondary,
                borderColor: user.role === 'admin' ? '#F43F5E' : user.role === 'teacher' ? '#8B5CF6' : colors.border,
              },
            ]}
          >
            <Sparkles size={13} color={user.role === 'admin' ? '#F43F5E' : user.role === 'teacher' ? '#8B5CF6' : colors.accent} />
            <Text
              style={[
                styles.roleBadgeText,
                AppleTypography.caption2,
                { color: user.role === 'admin' ? '#F43F5E' : user.role === 'teacher' ? '#8B5CF6' : colors.accent, fontWeight: '800' },
              ]}
            >
              {user.role.toUpperCase()}
            </Text>
          </SpringPressable>

          <SpringPressable
            onPress={() => {}}
            style={[styles.iconButton, { backgroundColor: colors.surfaceSecondary }]}
          >
            <Bell size={18} color={colors.textPrimary} />
          </SpringPressable>
        </View>
      </View>

      {/* Role-Specific Content */}
      {user.role === 'teacher' ? (
        <TeacherHomeScreen />
      ) : user.role === 'admin' ? (
        <AdminHomeScreen />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: 110 }]}
        >
          {/* Streak Flame Card */}
          <StreakFlameCard />

          {/* Continue Learning Dynamic Hero */}
          {inProgressCourse && <ContinueLearningCard course={inProgressCourse} />}

          {/* Quick Action Dock */}
          <QuickActionDock />

          {/* Categories Bar */}
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
              Explore Exam Subjects
            </Text>
          </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {mockCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <SpringPressable
                key={cat.id}
                onPress={() => setSelectedCategory(cat.id)}
                style={[
                  styles.categoryPill,
                  {
                    backgroundColor: isSelected ? colors.accent : colors.surface,
                    borderColor: isSelected ? colors.accent : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    AppleTypography.subhead,
                    { color: isSelected ? '#FFFFFF' : colors.textSecondary },
                  ]}
                >
                  {cat.name}
                </Text>
              </SpringPressable>
            );
          })}
        </ScrollView>

        {/* Recommended Courses Horizontal Carousel */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Featured Masterclasses
          </Text>
          <SpringPressable onPress={() => router.push('/(tabs)/courses')} style={styles.seeAllBtn}>
            <Text style={[styles.seeAllText, AppleTypography.subhead, { color: colors.accent }]}>
              See All
            </Text>
            <ArrowRight size={14} color={colors.accent} />
          </SpringPressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalCoursesList}
        >
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} horizontal />
          ))}
        </ScrollView>

        {/* Upcoming Live Session Card */}
        {upcomingLive && (
          <View style={styles.liveSection}>
            <View style={styles.sectionHeader}>
              <View style={styles.liveTitleRow}>
                <Radio size={18} color="#F43F5E" />
                <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
                  Live Workshop
                </Text>
              </View>
              <Badge label="LIVE NOW" variant="warning" />
            </View>

            <SpringPressable
              onPress={() => router.push('/(tabs)/live')}
              style={[
                styles.liveCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
                AppleShadow.soft,
              ]}
            >
              <View style={styles.liveCardTop}>
                <Image source={{ uri: upcomingLive.instructorAvatar }} style={styles.liveInstructorAvatar} />
                <View style={styles.liveInfo}>
                  <Text style={[styles.liveCourseTitle, AppleTypography.caption2, { color: colors.accent }]}>
                    {upcomingLive.courseTitle}
                  </Text>
                  <Text style={[styles.liveTopic, AppleTypography.headline, { color: colors.textPrimary }]} numberOfLines={2}>
                    {upcomingLive.title}
                  </Text>
                  <Text style={[styles.liveInstructorName, AppleTypography.footnote, { color: colors.textSecondary }]}>
                    by {upcomingLive.instructor} • {upcomingLive.viewersCount} watching
                  </Text>
                </View>
              </View>
              <View style={[styles.liveBtn, { backgroundColor: '#F43F5E' }]}>
                <Radio size={14} color="#FFFFFF" />
                <Text style={[styles.liveBtnText, AppleTypography.subhead, { color: '#FFFFFF' }]}>
                  Join Interactive Session
                </Text>
              </View>
            </SpringPressable>
          </View>
        )}
      </ScrollView>
      )}

      {/* Role Switcher Sheet Modal */}
      <RoleSwitcherModal
        visible={roleModalVisible}
        onClose={() => setRoleModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  userGreeting: {},
  greetingText: {},
  userName: {
    fontWeight: '700',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: AppleRadius.full,
    borderWidth: 1,
  },
  roleBadgeText: {
    fontWeight: '700',
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  roleNoticeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: AppleRadius.md,
    borderWidth: 1,
    marginBottom: 8,
  },
  roleNoticeText: {
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: '700',
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontWeight: '600',
  },
  categoriesScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  categoryPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: AppleRadius.full,
    borderWidth: 1,
    marginRight: 8,
  },
  categoryText: {
    fontWeight: '600',
  },
  horizontalCoursesList: {
    paddingRight: 20,
  },
  liveSection: {
    marginTop: 10,
  },
  liveTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveCard: {
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    padding: 16,
  },
  liveCardTop: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  liveInstructorAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  liveInfo: {
    flex: 1,
  },
  liveCourseTitle: {
    fontWeight: '700',
    marginBottom: 2,
  },
  liveTopic: {
    fontWeight: '700',
    marginBottom: 4,
  },
  liveInstructorName: {},
  liveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 10,
    borderRadius: AppleRadius.md,
  },
  liveBtnText: {
    fontWeight: '700',
  },
});
