import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLMS } from '../../src/context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../src/theme';
import { SpringPressable } from '../../src/components/common/SpringPressable';
import { CourseCard } from '../../src/components/course/CourseCard';
import { mockCategories } from '../../src/data/mockData';
import { Search, SlidersHorizontal, X } from 'lucide-react-native';
import { TeacherCoursesScreen } from '../../src/components/teacher/TeacherCoursesScreen';
import { AdminApprovalsScreen } from '../../src/components/admin/AdminApprovalsScreen';

export default function CoursesScreen() {
  const insets = useSafeAreaInsets();
  const { user, courses, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('cat_all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [filterEnrolledOnly, setFilterEnrolledOnly] = useState(false);

  if (user.role === 'teacher') {
    return <TeacherCoursesScreen />;
  }

  if (user.role === 'admin') {
    return <AdminApprovalsScreen />;
  }

  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = courses.filter((course) => {
    // Search match
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructorName.toLowerCase().includes(searchQuery.toLowerCase());

    // Category match
    const matchesCat = selectedCategory === 'cat_all' || course.categoryId === selectedCategory;

    // Difficulty match
    const matchesDiff = selectedDifficulty === 'All' || course.difficulty === selectedDifficulty;

    // Enrolled match
    const matchesEnrolled = !filterEnrolledOnly || course.isEnrolled;

    return matchesSearch && matchesCat && matchesDiff && matchesEnrolled;
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: Math.max(insets.top, 16) + 6,
            backgroundColor: colors.glass,
            borderBottomColor: colors.separator,
          },
        ]}
      >
        <Text style={[styles.headerTitle, AppleTypography.largeTitle, { color: colors.textPrimary }]}>
          Explore Courses
        </Text>
        <Text style={[styles.headerSubtitle, AppleTypography.subhead, { color: colors.textSecondary }]}>
          {courses.length} Expert-led masterclasses available
        </Text>

        {/* Search Box */}
        <View style={[styles.searchBar, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border }]}>
          <Search size={18} color={colors.textTertiary} />
          <TextInput
            style={[styles.searchInput, AppleTypography.body, { color: colors.textPrimary }]}
            placeholder="Search courses, instructors, topics..."
            placeholderTextColor={colors.textTertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <SpringPressable onPress={() => setSearchQuery('')}>
              <X size={16} color={colors.textSecondary} />
            </SpringPressable>
          )}
        </View>

        {/* Categories Bar */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          {mockCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <SpringPressable
                key={cat.id}
                onPress={() => setSelectedCategory(cat.id)}
                style={[
                  styles.catChip,
                  {
                    backgroundColor: isSelected ? colors.accent : colors.surface,
                    borderColor: isSelected ? colors.accent : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.catChipText,
                    AppleTypography.footnote,
                    { color: isSelected ? '#FFFFFF' : colors.textSecondary },
                  ]}
                >
                  {cat.name}
                </Text>
              </SpringPressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Main List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.listContent, { paddingBottom: 110 }]}
      >
        {/* Difficulty Filter Chips */}
        <View style={styles.filterRow}>
          <View style={styles.diffGroup}>
            {difficulties.map((diff) => {
              const isSelected = selectedDifficulty === diff;
              return (
                <SpringPressable
                  key={diff}
                  onPress={() => setSelectedDifficulty(diff)}
                  style={[
                    styles.diffChip,
                    {
                      backgroundColor: isSelected ? colors.tintLight : 'transparent',
                      borderColor: isSelected ? colors.tint : colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.diffText,
                      AppleTypography.caption2,
                      { color: isSelected ? colors.tint : colors.textSecondary },
                    ]}
                  >
                    {diff}
                  </Text>
                </SpringPressable>
              );
            })}
          </View>

          <SpringPressable
            onPress={() => setFilterEnrolledOnly(!filterEnrolledOnly)}
            style={[
              styles.enrolledToggle,
              {
                backgroundColor: filterEnrolledOnly ? 'rgba(16, 185, 129, 0.15)' : colors.surface,
                borderColor: filterEnrolledOnly ? colors.emerald : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.enrolledToggleText,
                AppleTypography.caption2,
                { color: filterEnrolledOnly ? colors.emerald : colors.textSecondary },
              ]}
            >
              My Enrolled
            </Text>
          </SpringPressable>
        </View>

        {/* Results Counter */}
        <Text style={[styles.resultsCount, AppleTypography.footnote, { color: colors.textSecondary }]}>
          Showing {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'}
        </Text>

        {/* Courses List */}
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}

        {filteredCourses.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
              No courses found
            </Text>
            <Text style={[styles.emptySubtitle, AppleTypography.body, { color: colors.textSecondary }]}>
              Try adjusting your search keywords or active filters.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontWeight: '800',
  },
  headerSubtitle: {
    marginTop: 2,
    marginBottom: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 44,
    borderRadius: AppleRadius.md,
    borderWidth: 1,
    gap: 8,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    height: 44,
    padding: 0,
  },
  catScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: AppleRadius.full,
    borderWidth: 1,
    marginRight: 8,
  },
  catChipText: {
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  diffGroup: {
    flexDirection: 'row',
    gap: 6,
  },
  diffChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: AppleRadius.sm,
    borderWidth: 1,
  },
  diffText: {
    fontWeight: '600',
  },
  enrolledToggle: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: AppleRadius.sm,
    borderWidth: 1,
  },
  enrolledToggleText: {
    fontWeight: '700',
  },
  resultsCount: {
    marginBottom: 14,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontWeight: '700',
    marginBottom: 8,
  },
  emptySubtitle: {
    textAlign: 'center',
  },
});
