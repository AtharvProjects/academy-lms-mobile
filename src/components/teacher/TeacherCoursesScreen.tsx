import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TextInput, Modal, TouchableOpacity, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from '../common/SpringPressable';
import { Badge } from '../common/Badge';
import {
  BookOpen,
  Plus,
  Edit3,
  Video,
  FileText,
  Clock,
  Users,
  Eye,
  CheckCircle,
  X,
  Layers,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export const TeacherCoursesScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { courses, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const [modalVisible, setModalVisible] = useState(false);
  const [courseTitle, setCourseTitle] = useState('');
  const [targetCategory, setTargetCategory] = useState('Indian Polity & Governance');
  const [difficulty, setDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [price, setPrice] = useState('2999');

  const [activeTab, setActiveTab] = useState<'all' | 'published' | 'drafts'>('all');

  const handleCreateCourse = () => {
    if (!courseTitle.trim()) {
      Alert.alert('Please enter a course title');
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert('Batch Created Successfully!', `"${courseTitle}" has been queued for examination board verification.`);
    setCourseTitle('');
    setModalVisible(false);
  };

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
              Course Studio
            </Text>
            <Text style={[styles.headerSubtitle, AppleTypography.subhead, { color: colors.textSecondary }]}>
              Curriculum design & batch management
            </Text>
          </View>
          <SpringPressable
            onPress={() => setModalVisible(true)}
            style={[styles.createBtn, { backgroundColor: colors.accent }]}
          >
            <Plus size={18} color="#FFFFFF" />
            <Text style={[styles.createBtnText, AppleTypography.headline, { color: '#FFFFFF' }]}>
              New Batch
            </Text>
          </SpringPressable>
        </View>

        {/* Tab Filters */}
        <View style={styles.tabFilterRow}>
          {[
            { id: 'all', label: `All Batches (${courses.length})` },
            { id: 'published', label: 'Published (3)' },
            { id: 'drafts', label: 'Drafts (1)' },
          ].map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <SpringPressable
                key={tab.id}
                onPress={() => setActiveTab(tab.id as any)}
                style={[
                  styles.tabChip,
                  {
                    backgroundColor: isSelected ? colors.surfaceSecondary : 'transparent',
                    borderColor: isSelected ? colors.accent : 'transparent',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.tabChipText,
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
        {courses.map((course) => (
          <View
            key={course.id}
            style={[
              styles.courseCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
              AppleShadow.soft,
            ]}
          >
            <Image source={{ uri: course.thumbnailUrl }} style={styles.courseThumb} />

            <View style={styles.courseContent}>
              <View style={styles.badgeRow}>
                <Badge label={course.categoryName} variant="purple" />
                <Badge label={course.difficulty} variant="primary" />
                <Badge label="Published" variant="success" />
              </View>

              <Text style={[styles.courseTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
                {course.title}
              </Text>

              <Text style={[styles.courseDesc, AppleTypography.footnote, { color: colors.textSecondary }]} numberOfLines={2}>
                {course.description}
              </Text>

              {/* Module & Stats Breakdown */}
              <View style={[styles.statsRow, { borderColor: colors.separator }]}>
                <View style={styles.statCol}>
                  <Text style={[styles.statVal, AppleTypography.subhead, { color: colors.textPrimary }]}>
                    {course.modules.length}
                  </Text>
                  <Text style={[styles.statLbl, AppleTypography.caption2, { color: colors.textSecondary }]}>
                    Modules
                  </Text>
                </View>
                <View style={styles.statCol}>
                  <Text style={[styles.statVal, AppleTypography.subhead, { color: colors.textPrimary }]}>
                    {course.totalLessons}
                  </Text>
                  <Text style={[styles.statLbl, AppleTypography.caption2, { color: colors.textSecondary }]}>
                    Lessons
                  </Text>
                </View>
                <View style={styles.statCol}>
                  <Text style={[styles.statVal, AppleTypography.subhead, { color: colors.textPrimary }]}>
                    {course.totalStudents}
                  </Text>
                  <Text style={[styles.statLbl, AppleTypography.caption2, { color: colors.textSecondary }]}>
                    Aspirants
                  </Text>
                </View>
                <View style={styles.statCol}>
                  <Text style={[styles.statVal, AppleTypography.subhead, { color: colors.emerald }]}>
                    ₹{course.price}
                  </Text>
                  <Text style={[styles.statLbl, AppleTypography.caption2, { color: colors.textSecondary }]}>
                    Fee
                  </Text>
                </View>
              </View>

              {/* Action Buttons */}
              <View style={styles.cardActions}>
                <SpringPressable
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    Alert.alert('Module Editor', `Opening curriculum manager for ${course.title}`);
                  }}
                  style={[styles.editBtn, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border }]}
                >
                  <Edit3 size={15} color={colors.textPrimary} />
                  <Text style={[styles.btnText, AppleTypography.subhead, { color: colors.textPrimary }]}>
                    Edit Syllabus
                  </Text>
                </SpringPressable>

                <SpringPressable
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    Alert.alert('Add Lesson', `Upload video lecture or study PDF to ${course.title}`);
                  }}
                  style={[styles.addLessonBtn, { backgroundColor: colors.accent }]}
                >
                  <Plus size={15} color="#FFFFFF" />
                  <Text style={[styles.btnText, AppleTypography.subhead, { color: '#FFFFFF' }]}>
                    Add Lesson
                  </Text>
                </SpringPressable>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* New Course Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: colors.overlay }]}>
          <View style={[styles.modalCard, { backgroundColor: colors.surfaceElevated, borderColor: colors.border }]}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={[styles.modalTitle, AppleTypography.title2, { color: colors.textPrimary }]}>
                  Launch New UPSC/MPSC Batch
                </Text>
                <Text style={[styles.modalSub, AppleTypography.footnote, { color: colors.textSecondary }]}>
                  Create structured syllabus modules and video lectures
                </Text>
              </View>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={22} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={[styles.label, AppleTypography.subhead, { color: colors.textPrimary }]}>
                Course / Batch Title
              </Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border, color: colors.textPrimary }]}
                placeholder="e.g. MPSC GS-2: Governance & Maharashtra Laws"
                placeholderTextColor={colors.textTertiary}
                value={courseTitle}
                onChangeText={setCourseTitle}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={[styles.label, AppleTypography.subhead, { color: colors.textPrimary }]}>
                Target Subject Specialization
              </Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border, color: colors.textPrimary }]}
                value={targetCategory}
                onChangeText={setTargetCategory}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={[styles.label, AppleTypography.subhead, { color: colors.textPrimary }]}>
                Course Fee (₹ INR)
              </Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border, color: colors.textPrimary }]}
                value={price}
                keyboardType="numeric"
                onChangeText={setPrice}
              />
            </View>

            <SpringPressable
              onPress={handleCreateCourse}
              style={[styles.submitCourseBtn, { backgroundColor: colors.accent }]}
            >
              <CheckCircle size={18} color="#FFFFFF" />
              <Text style={[styles.submitCourseText, AppleTypography.headline, { color: '#FFFFFF' }]}>
                Publish to Examination Board
              </Text>
            </SpringPressable>
          </View>
        </View>
      </Modal>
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
  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: AppleRadius.md,
  },
  createBtnText: {
    fontWeight: '700',
  },
  tabFilterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tabChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: AppleRadius.full,
    borderWidth: 1,
  },
  tabChipText: {},
  scrollContent: {
    padding: 16,
  },
  courseCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 16,
  },
  courseThumb: {
    width: '100%',
    height: 160,
  },
  courseContent: {
    padding: 16,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 8,
  },
  courseTitle: {
    fontWeight: '700',
    marginBottom: 6,
  },
  courseDesc: {
    lineHeight: 18,
    marginBottom: 14,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    marginBottom: 14,
  },
  statCol: {
    alignItems: 'center',
  },
  statVal: {
    fontWeight: '800',
  },
  statLbl: {},
  cardActions: {
    flexDirection: 'row',
    gap: 10,
  },
  editBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: AppleRadius.md,
    borderWidth: 1,
  },
  addLessonBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: AppleRadius.md,
  },
  btnText: {
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalCard: {
    borderTopLeftRadius: AppleRadius.xxl,
    borderTopRightRadius: AppleRadius.xxl,
    borderWidth: 1,
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  modalTitle: {
    fontWeight: '800',
    marginBottom: 4,
  },
  modalSub: {},
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontWeight: '600',
    marginBottom: 6,
  },
  input: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: AppleRadius.md,
    borderWidth: 1,
    fontSize: 15,
  },
  submitCourseBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: AppleRadius.lg,
    marginTop: 10,
    marginBottom: 16,
  },
  submitCourseText: {
    fontWeight: '700',
  },
});
