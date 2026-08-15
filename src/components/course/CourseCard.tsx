import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Course } from '../../types';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from '../common/SpringPressable';
import { Star, Clock, BookOpen, User } from 'lucide-react-native';
import { Badge } from '../common/Badge';

interface CourseCardProps {
  course: Course;
  horizontal?: boolean;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, horizontal = false }) => {
  const router = useRouter();
  const { themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const handlePress = () => {
    router.push(`/course/${course.id}`);
  };

  if (horizontal) {
    return (
      <SpringPressable onPress={handlePress} style={[styles.horizontalCard, { backgroundColor: colors.card, borderColor: colors.border }, AppleShadow.soft]}>
        <Image source={{ uri: course.thumbnailUrl }} style={styles.horizontalThumb} />
        <View style={styles.horizontalContent}>
          <View style={styles.topMeta}>
            <Badge label={course.categoryName} variant="primary" />
            <View style={styles.ratingRow}>
              <Star size={13} color="#F59E0B" fill="#F59E0B" />
              <Text style={[styles.ratingText, AppleTypography.caption2, { color: colors.textPrimary }]}>
                {course.rating}
              </Text>
            </View>
          </View>
          <Text style={[styles.title, AppleTypography.headline, { color: colors.textPrimary }]} numberOfLines={2}>
            {course.title}
          </Text>
          <View style={styles.bottomMeta}>
            <View style={styles.metaItem}>
              <Clock size={12} color={colors.textSecondary} />
              <Text style={[styles.metaText, AppleTypography.caption2, { color: colors.textSecondary }]}>
                {course.durationHours}h
              </Text>
            </View>
            <Text style={[styles.price, AppleTypography.subhead, { color: colors.accent }]}>
              {course.isEnrolled ? 'Enrolled' : course.isFree ? 'Free' : `$${course.price}`}
            </Text>
          </View>
        </View>
      </SpringPressable>
    );
  }

  return (
    <SpringPressable onPress={handlePress} style={[styles.verticalCard, { backgroundColor: colors.card, borderColor: colors.border }, AppleShadow.soft]}>
      <View style={styles.thumbWrapper}>
        <Image source={{ uri: course.thumbnailUrl }} style={styles.verticalThumb} />
        <View style={styles.badgeOverlay}>
          <Badge label={course.difficulty} variant={course.difficulty === 'Beginner' ? 'success' : course.difficulty === 'Intermediate' ? 'primary' : 'purple'} />
        </View>
      </View>
      <View style={styles.cardBody}>
        <View style={styles.categoryRow}>
          <Text style={[styles.categoryName, AppleTypography.caption2, { color: colors.accent }]}>
            {course.categoryName.toUpperCase()}
          </Text>
          <View style={styles.ratingRow}>
            <Star size={13} color="#F59E0B" fill="#F59E0B" />
            <Text style={[styles.ratingText, AppleTypography.caption2, { color: colors.textPrimary }]}>
              {course.rating} ({course.reviewCount})
            </Text>
          </View>
        </View>

        <Text style={[styles.verticalTitle, AppleTypography.headline, { color: colors.textPrimary }]} numberOfLines={2}>
          {course.title}
        </Text>

        <Text style={[styles.instructorText, AppleTypography.footnote, { color: colors.textSecondary }]} numberOfLines={1}>
          by {course.instructorName}
        </Text>

        <View style={[styles.footerDivider, { backgroundColor: colors.separator }]} />

        <View style={styles.verticalFooter}>
          <View style={styles.metaItem}>
            <BookOpen size={13} color={colors.textSecondary} />
            <Text style={[styles.metaText, AppleTypography.caption2, { color: colors.textSecondary }]}>
              {course.totalLessons} Lessons
            </Text>
          </View>
          <Text style={[styles.verticalPrice, AppleTypography.headline, { color: course.isEnrolled ? colors.emerald : colors.textPrimary }]}>
            {course.isEnrolled ? 'In Progress' : course.isFree ? 'Free' : `$${course.price}`}
          </Text>
        </View>
      </View>
    </SpringPressable>
  );
};

const styles = StyleSheet.create({
  horizontalCard: {
    width: 280,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
    marginRight: 14,
  },
  horizontalThumb: {
    width: '100%',
    height: 120,
  },
  horizontalContent: {
    padding: 14,
  },
  topMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontWeight: '700',
  },
  title: {
    minHeight: 40,
    marginBottom: 8,
  },
  bottomMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {},
  price: {
    fontWeight: '700',
  },
  verticalCard: {
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 16,
  },
  thumbWrapper: {
    position: 'relative',
  },
  verticalThumb: {
    width: '100%',
    height: 160,
  },
  badgeOverlay: {
    position: 'absolute',
    top: 12,
    left: 12,
  },
  cardBody: {
    padding: 16,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  categoryName: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  verticalTitle: {
    marginBottom: 4,
  },
  instructorText: {
    marginBottom: 12,
  },
  footerDivider: {
    height: 1,
    marginBottom: 12,
  },
  verticalFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  verticalPrice: {
    fontWeight: '700',
  },
});
