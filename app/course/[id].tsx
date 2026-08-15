import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLMS } from '../../src/context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../src/theme';
import { Header } from '../../src/components/common/Header';
import { SpringPressable } from '../../src/components/common/SpringPressable';
import { Badge } from '../../src/components/common/Badge';
import {
  Star,
  Clock,
  BookOpen,
  Users,
  CheckCircle,
  Play,
  Lock,
  ChevronDown,
  ChevronUp,
  Share2,
  Sparkles,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function CourseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { courses, enrollInCourse, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const [activeTab, setActiveTab] = useState<'syllabus' | 'overview' | 'instructor'>('syllabus');
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    mod_1: true,
    mod_m1: true,
    mod_ai1: true,
    mod_d1: true,
  });

  const course = courses.find((c) => c.id === id) || courses[0];

  const toggleModule = (modId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const handleEnrollOrResume = () => {
    if (!course.isEnrolled) {
      enrollInCourse(course.id);
    }
    // Navigate to first lesson
    const firstLesson = course.modules[0]?.lessons[0];
    if (firstLesson) {
      router.push(`/lesson/${firstLesson.id}?courseId=${course.id}`);
    }
  };

  const handleOpenLesson = (lessonId: string, isFreePreview: boolean) => {
    if (!course.isEnrolled && !isFreePreview) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    router.push(`/lesson/${lessonId}?courseId=${course.id}`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Translucent Header */}
      <Header
        showBack
        title={course.categoryName}
        rightAction={
          <SpringPressable onPress={() => {}} style={styles.shareBtn}>
            <Share2 size={18} color={colors.textPrimary} />
          </SpringPressable>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}
      >
        {/* Hero Thumbnail */}
        <View style={styles.heroThumbnailContainer}>
          <Image source={{ uri: course.thumbnailUrl }} style={styles.heroThumbnail} />
          <View style={styles.playOverlay}>
            <SpringPressable
              onPress={handleEnrollOrResume}
              style={[styles.playCircle, { backgroundColor: colors.accent }]}
            >
              <Play size={28} color="#FFFFFF" fill="#FFFFFF" style={{ marginLeft: 4 }} />
            </SpringPressable>
          </View>
        </View>

        {/* Title & Metadata */}
        <View style={styles.metaContainer}>
          <View style={styles.badgeRow}>
            <Badge label={course.difficulty} variant="primary" />
            <Badge label={course.categoryName} variant="purple" />
          </View>

          <Text style={[styles.title, AppleTypography.title1, { color: colors.textPrimary }]}>
            {course.title}
          </Text>

          <Text style={[styles.shortDesc, AppleTypography.body, { color: colors.textSecondary }]}>
            {course.shortDescription}
          </Text>

          {/* Ratings & Stats Row */}
          <View style={[styles.statsStrip, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.statItem}>
              <View style={styles.ratingRow}>
                <Star size={15} color="#F59E0B" fill="#F59E0B" />
                <Text style={[styles.statValue, AppleTypography.headline, { color: colors.textPrimary }]}>
                  {course.rating}
                </Text>
              </View>
              <Text style={[styles.statLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
                ({course.reviewCount} reviews)
              </Text>
            </View>

            <View style={[styles.vDivider, { backgroundColor: colors.separator }]} />

            <View style={styles.statItem}>
              <Text style={[styles.statValue, AppleTypography.headline, { color: colors.textPrimary }]}>
                {course.durationHours} hrs
              </Text>
              <Text style={[styles.statLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
                Total Duration
              </Text>
            </View>

            <View style={[styles.vDivider, { backgroundColor: colors.separator }]} />

            <View style={styles.statItem}>
              <Text style={[styles.statValue, AppleTypography.headline, { color: colors.textPrimary }]}>
                {course.totalLessons}
              </Text>
              <Text style={[styles.statLabel, AppleTypography.caption2, { color: colors.textSecondary }]}>
                Lessons
              </Text>
            </View>
          </View>
        </View>

        {/* Tab Switcher */}
        <View style={[styles.tabsRow, { borderBottomColor: colors.separator }]}>
          {(['syllabus', 'overview', 'instructor'] as const).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <SpringPressable
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[
                  styles.tabItem,
                  isActive && { borderBottomColor: colors.accent, borderBottomWidth: 2 },
                ]}
              >
                <Text
                  style={[
                    styles.tabItemText,
                    AppleTypography.subhead,
                    { color: isActive ? colors.accent : colors.textSecondary, fontWeight: isActive ? '700' : '500' },
                  ]}
                >
                  {tab === 'syllabus' ? 'Syllabus' : tab === 'overview' ? 'Overview' : 'Instructor'}
                </Text>
              </SpringPressable>
            );
          })}
        </View>

        {/* Tab 1: Syllabus */}
        {activeTab === 'syllabus' && (
          <View style={styles.tabContent}>
            {course.modules.map((module) => {
              const isExpanded = expandedModules[module.id] !== false;
              return (
                <View
                  key={module.id}
                  style={[
                    styles.moduleCard,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                    AppleShadow.soft,
                  ]}
                >
                  {/* Module Header Accordion */}
                  <SpringPressable
                    onPress={() => toggleModule(module.id)}
                    style={styles.moduleHeader}
                  >
                    <View style={styles.moduleTitleCol}>
                      <Text style={[styles.moduleTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
                        {module.title}
                      </Text>
                      <Text style={[styles.moduleSubtitle, AppleTypography.caption1, { color: colors.textSecondary }]}>
                        {module.lessons.length} lessons
                      </Text>
                    </View>
                    {isExpanded ? (
                      <ChevronUp size={20} color={colors.textSecondary} />
                    ) : (
                      <ChevronDown size={20} color={colors.textSecondary} />
                    )}
                  </SpringPressable>

                  {/* Lessons List */}
                  {isExpanded && (
                    <View style={styles.lessonsList}>
                      {module.lessons.map((lesson, idx) => {
                        const isUnlocked = course.isEnrolled || lesson.isFreePreview;
                        return (
                          <SpringPressable
                            key={lesson.id}
                            onPress={() => handleOpenLesson(lesson.id, lesson.isFreePreview)}
                            style={[
                              styles.lessonRow,
                              {
                                borderTopColor: colors.separator,
                                borderTopWidth: 1,
                                opacity: isUnlocked ? 1 : 0.65,
                              },
                            ]}
                          >
                            <View style={[styles.lessonIndexCircle, { backgroundColor: lesson.isCompleted ? 'rgba(16, 185, 129, 0.15)' : colors.surfaceSecondary }]}>
                              {lesson.isCompleted ? (
                                <CheckCircle size={16} color={colors.emerald} />
                              ) : (
                                <Text style={[styles.lessonIndexText, AppleTypography.caption2, { color: colors.textSecondary }]}>
                                  {idx + 1}
                                </Text>
                              )}
                            </View>

                            <View style={styles.lessonInfo}>
                              <Text style={[styles.lessonTitle, AppleTypography.subhead, { color: colors.textPrimary }]} numberOfLines={1}>
                                {lesson.title}
                              </Text>
                              <View style={styles.lessonMeta}>
                                <Clock size={12} color={colors.textTertiary} />
                                <Text style={[styles.lessonDuration, AppleTypography.caption2, { color: colors.textTertiary }]}>
                                  {lesson.durationMinutes} mins
                                </Text>
                              </View>
                            </View>

                            {lesson.isFreePreview && !course.isEnrolled ? (
                              <Badge label="Preview" variant="success" />
                            ) : !isUnlocked ? (
                              <Lock size={16} color={colors.textTertiary} />
                            ) : (
                              <Play size={16} color={colors.accent} />
                            )}
                          </SpringPressable>
                        );
                      })}
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}

        {/* Tab 2: Overview */}
        {activeTab === 'overview' && (
          <View style={styles.tabContent}>
            <View style={[styles.overviewCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
              <Text style={[styles.sectionHeading, AppleTypography.title3, { color: colors.textPrimary }]}>
                About this Course
              </Text>
              <Text style={[styles.overviewBody, AppleTypography.body, { color: colors.textSecondary }]}>
                {course.description}
              </Text>

              <Text style={[styles.sectionHeading, AppleTypography.title3, { color: colors.textPrimary, marginTop: 16 }]}>
                What you'll master
              </Text>
              <View style={styles.bulletList}>
                {[
                  'Complete production-ready architecture and design patterns',
                  'High performance state management & zero-latency animations',
                  'Best practices from industry staff engineers',
                  'Verified Academy LMS completion certificate',
                ].map((bullet, i) => (
                  <View key={i} style={styles.bulletItem}>
                    <CheckCircle size={16} color={colors.emerald} />
                    <Text style={[styles.bulletText, AppleTypography.subhead, { color: colors.textPrimary }]}>
                      {bullet}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {/* Tab 3: Instructor */}
        {activeTab === 'instructor' && (
          <View style={styles.tabContent}>
            <View style={[styles.overviewCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
              <View style={styles.instructorProfileRow}>
                <Image source={{ uri: course.instructorAvatar }} style={styles.instructorLargeAvatar} />
                <View style={styles.instructorLargeInfo}>
                  <Text style={[styles.instructorLargeName, AppleTypography.title3, { color: colors.textPrimary }]}>
                    {course.instructorName}
                  </Text>
                  <Text style={[styles.instructorLargeTitle, AppleTypography.footnote, { color: colors.accent }]}>
                    {course.instructorTitle}
                  </Text>
                  <View style={styles.instructorStats}>
                    <Users size={14} color={colors.textSecondary} />
                    <Text style={[styles.instructorStudents, AppleTypography.caption2, { color: colors.textSecondary }]}>
                      {course.totalStudents.toLocaleString()} Students taught
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Floating Bottom Enrollment Bar */}
      <View
        style={[
          styles.bottomFloatingBar,
          {
            paddingBottom: Math.max(insets.bottom, 12) + 8,
            backgroundColor: colors.glass,
            borderTopColor: colors.separator,
          },
        ]}
      >
        <View style={styles.priceContainer}>
          <Text style={[styles.priceLabel, AppleTypography.caption1, { color: colors.textSecondary }]}>
            {course.isEnrolled ? 'Enrolled Status' : 'Course Access'}
          </Text>
          <Text style={[styles.priceValue, AppleTypography.title2, { color: colors.textPrimary }]}>
            {course.isEnrolled ? 'Active' : course.isFree ? 'Free' : `$${course.price}`}
          </Text>
        </View>

        <SpringPressable
          onPress={handleEnrollOrResume}
          style={[styles.enrollButton, { backgroundColor: colors.accent }]}
        >
          <Sparkles size={16} color="#FFFFFF" />
          <Text style={[styles.enrollButtonText, AppleTypography.headline, { color: '#FFFFFF' }]}>
            {course.isEnrolled ? 'Continue Learning' : 'Enroll in Course'}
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
  shareBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroThumbnailContainer: {
    position: 'relative',
    height: 220,
    backgroundColor: '#000000',
  },
  heroThumbnail: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  playCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaContainer: {
    padding: 20,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  title: {
    fontWeight: '800',
    marginBottom: 8,
  },
  shortDesc: {
    marginBottom: 16,
    lineHeight: 22,
  },
  statsStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 12,
    borderRadius: AppleRadius.md,
    borderWidth: 1,
  },
  statItem: {
    alignItems: 'center',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontWeight: '700',
  },
  statLabel: {
    marginTop: 2,
  },
  vDivider: {
    width: 1,
    height: 28,
  },
  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    paddingHorizontal: 20,
  },
  tabItem: {
    paddingVertical: 12,
    marginRight: 24,
  },
  tabItemText: {},
  tabContent: {
    padding: 20,
  },
  moduleCard: {
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    marginBottom: 12,
    overflow: 'hidden',
  },
  moduleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  moduleTitleCol: {
    flex: 1,
  },
  moduleTitle: {
    fontWeight: '700',
  },
  moduleSubtitle: {
    marginTop: 2,
  },
  lessonsList: {},
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  lessonIndexCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  lessonIndexText: {
    fontWeight: '700',
  },
  lessonInfo: {
    flex: 1,
    marginRight: 10,
  },
  lessonTitle: {
    fontWeight: '600',
  },
  lessonMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  lessonDuration: {},
  overviewCard: {
    padding: 18,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
  },
  sectionHeading: {
    fontWeight: '700',
    marginBottom: 8,
  },
  overviewBody: {
    lineHeight: 22,
  },
  bulletList: {
    gap: 10,
    marginTop: 8,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bulletText: {
    flex: 1,
  },
  instructorProfileRow: {
    flexDirection: 'row',
    gap: 14,
  },
  instructorLargeAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  instructorLargeInfo: {
    flex: 1,
  },
  instructorLargeName: {
    fontWeight: '700',
  },
  instructorLargeTitle: {
    marginTop: 2,
    marginBottom: 6,
  },
  instructorStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  instructorStudents: {},
  bottomFloatingBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  priceContainer: {},
  priceLabel: {},
  priceValue: {
    fontWeight: '800',
  },
  enrollButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: AppleRadius.lg,
  },
  enrollButtonText: {
    fontWeight: '700',
  },
});
