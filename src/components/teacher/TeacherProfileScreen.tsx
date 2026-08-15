import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from '../common/SpringPressable';
import { Badge } from '../common/Badge';
import { RoleSwitcherModal } from '../common/RoleSwitcherModal';
import {
  Award,
  Shield,
  Star,
  BookOpen,
  Users,
  Moon,
  Sun,
  ChevronRight,
  CheckCircle2,
  Share2,
  Calendar,
  Sparkles,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export const TeacherProfileScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { user, themeMode, toggleTheme } = useLMS();
  const colors = AppleColors[themeMode];

  const [roleModalVisible, setRoleModalVisible] = useState(false);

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
        <Text style={[styles.headerTitle, AppleTypography.largeTitle, { color: colors.textPrimary }]}>
          Faculty Portfolio
        </Text>
        <SpringPressable onPress={toggleTheme} style={[styles.themeBtn, { backgroundColor: colors.surfaceSecondary }]}>
          {themeMode === 'dark' ? <Sun size={18} color="#FBBF24" /> : <Moon size={18} color="#475569" />}
        </SpringPressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}
      >
        {/* Faculty Profile Card */}
        <View
          style={[
            styles.facultyCard,
            { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
            AppleShadow.medium,
          ]}
        >
          <View style={styles.topRow}>
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
            <View style={styles.details}>
              <View style={styles.nameRow}>
                <Text style={[styles.name, AppleTypography.title3, { color: colors.textPrimary }]}>
                  {user.name}
                </Text>
              </View>
              <Badge label="Verified Faculty • Ex-Civil Servant" variant="success" />
              <Text style={[styles.email, AppleTypography.footnote, { color: colors.textSecondary }]}>
                {user.email}
              </Text>
            </View>
          </View>

          {/* Role Switcher Pill */}
          <SpringPressable
            onPress={() => setRoleModalVisible(true)}
            style={[styles.roleSwitchCard, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border }]}
          >
            <View style={styles.roleSwitchLeft}>
              <Shield size={18} color="#8B5CF6" />
              <View>
                <Text style={[styles.roleSwitchTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
                  Role: TEACHER / FACULTY MODE
                </Text>
                <Text style={[styles.roleSwitchSubtitle, AppleTypography.caption1, { color: colors.textSecondary }]}>
                  Tap to switch to Student Aspirant or Admin Controller
                </Text>
              </View>
            </View>
            <ChevronRight size={18} color={colors.textSecondary} />
          </SpringPressable>
        </View>

        {/* Academic Credentials & Bio */}
        <View style={styles.sectionHeader}>
          <Award size={18} color="#F59E0B" />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Academic & Administrative Bio
          </Text>
        </View>

        <View
          style={[
            styles.bioCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
            AppleShadow.soft,
          ]}
        >
          <Text style={[styles.bioText, AppleTypography.body, { color: colors.textPrimary }]}>
            Dr. Sachin Deshmukh is a senior faculty and mentor with over 12 years of experience guiding UPSC Civil Services and MPSC Rajyaseva aspirants. Specializes in Indian Polity, Constitutional Case Laws, GS Paper-II & Paper-IV Ethics, and Mains Answer Writing enrichment.
          </Text>
        </View>

        {/* Faculty Stats */}
        <View style={styles.statsGrid}>
          <View style={[styles.statItem, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <Users size={20} color="#3B82F6" />
            <Text style={[styles.statVal, AppleTypography.title2, { color: colors.textPrimary }]}>3,420+</Text>
            <Text style={[styles.statLbl, AppleTypography.caption2, { color: colors.textSecondary }]}>Aspirants Mentored</Text>
          </View>
          <View style={[styles.statItem, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <Star size={20} color="#F59E0B" fill="#F59E0B" />
            <Text style={[styles.statVal, AppleTypography.title2, { color: colors.textPrimary }]}>4.95 ★</Text>
            <Text style={[styles.statLbl, AppleTypography.caption2, { color: colors.textSecondary }]}>Student Feedback</Text>
          </View>
          <View style={[styles.statItem, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <BookOpen size={20} color="#10B981" />
            <Text style={[styles.statVal, AppleTypography.title2, { color: colors.textPrimary }]}>52</Text>
            <Text style={[styles.statLbl, AppleTypography.caption2, { color: colors.textSecondary }]}>Lectures Recorded</Text>
          </View>
          <View style={[styles.statItem, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
            <Sparkles size={20} color="#8B5CF6" />
            <Text style={[styles.statVal, AppleTypography.title2, { color: colors.textPrimary }]}>14</Text>
            <Text style={[styles.statLbl, AppleTypography.caption2, { color: colors.textSecondary }]}>Selections (2024-25)</Text>
          </View>
        </View>

        {/* Student Reviews & Testimonials */}
        <View style={styles.sectionHeader}>
          <Star size={18} color="#F59E0B" />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Aspirant Reviews & Feedback
          </Text>
        </View>

        {[
          { name: 'Pooja Patil (MPSC Ranker)', comment: 'Sir’s approach to Basic Structure and Landmark Judgments made GS-2 so straightforward. Best faculty in Maharashtra!', rating: '5.0 ★' },
          { name: 'Rohan Shinde (UPSC Mains)', comment: 'The live answer writing evaluations and pointwise feedback helped improve my score by 25 marks.', rating: '5.0 ★' },
        ].map((rev, idx) => (
          <View
            key={idx}
            style={[
              styles.reviewCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
              AppleShadow.soft,
            ]}
          >
            <View style={styles.reviewTop}>
              <Text style={[styles.reviewAuthor, AppleTypography.headline, { color: colors.textPrimary }]}>
                {rev.name}
              </Text>
              <Text style={[styles.reviewRating, AppleTypography.caption1, { color: '#F59E0B' }]}>
                {rev.rating}
              </Text>
            </View>
            <Text style={[styles.reviewComment, AppleTypography.footnote, { color: colors.textSecondary }]}>
              "{rev.comment}"
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Role Switcher Modal */}
      <RoleSwitcherModal
        visible={roleModalVisible}
        onClose={() => setRoleModalVisible(false)}
      />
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontWeight: '800',
  },
  themeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: 16,
  },
  facultyCard: {
    borderRadius: AppleRadius.xxl,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
  },
  details: {
    flex: 1,
  },
  nameRow: {
    marginBottom: 4,
  },
  name: {
    fontWeight: '800',
  },
  email: {
    marginTop: 4,
  },
  roleSwitchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
  },
  roleSwitchLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  roleSwitchTitle: {
    fontWeight: '700',
  },
  roleSwitchSubtitle: {},
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: '700',
  },
  bioCard: {
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    padding: 14,
    marginBottom: 20,
  },
  bioText: {
    lineHeight: 22,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  statItem: {
    width: '48%',
    padding: 14,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    alignItems: 'center',
  },
  statVal: {
    fontWeight: '800',
    marginTop: 6,
    marginBottom: 2,
  },
  statLbl: {},
  reviewCard: {
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
  },
  reviewTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  reviewAuthor: {
    fontWeight: '700',
  },
  reviewRating: {
    fontWeight: '700',
  },
  reviewComment: {
    lineHeight: 18,
  },
});
