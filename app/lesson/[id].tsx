import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, TextInput } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLMS } from '../../src/context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../src/theme';
import { Header } from '../../src/components/common/Header';
import { SpringPressable } from '../../src/components/common/SpringPressable';
import { Badge } from '../../src/components/common/Badge';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  CheckCircle2,
  FileText,
  Download,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Send,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function LessonPlayerScreen() {
  const { id, courseId } = useLocalSearchParams<{ id: string; courseId: string }>();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { courses, markLessonComplete, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const currentCourse = courses.find((c) => c.id === (courseId || 'course_1')) || courses[0];

  // Find module and lesson
  let activeLesson = currentCourse.modules[0]?.lessons[0];
  let activeModule = currentCourse.modules[0];

  for (const mod of currentCourse.modules) {
    const found = mod.lessons.find((l) => l.id === id);
    if (found) {
      activeLesson = found;
      activeModule = mod;
      break;
    }
  }

  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<'1.0x' | '1.25x' | '1.5x' | '2.0x'>('1.0x');
  const [lessonProgressSec, setLessonProgressSec] = useState(145);
  const [activeTab, setActiveTab] = useState<'notes' | 'resources' | 'discussion'>('notes');
  const [comments, setComments] = useState([
    { id: '1', author: 'Aditi Joshi', text: 'The explanation of Constitutional Amendments & Basic Structure doctrine was so lucid!', time: '2h ago' },
    { id: '2', author: 'Dr. Deshmukh (Faculty)', text: 'Glad you found it helpful! Remember to cite Kesavananda Bharati case in your Mains answer.', time: '1h ago' },
  ]);
  const [newComment, setNewComment] = useState('');
  const [completed, setCompleted] = useState(!!activeLesson?.isCompleted);

  const speeds = ['1.0x', '1.25x', '1.5x', '2.0x'] as const;

  const cycleSpeed = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const nextIdx = (speeds.indexOf(speed) + 1) % speeds.length;
    setSpeed(speeds[nextIdx]);
  };

  const handleCompleteLesson = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setCompleted(true);
    markLessonComplete(currentCourse.id, activeLesson.id);
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setComments((prev) => [
      { id: Date.now().toString(), author: 'You', text: newComment.trim(), time: 'Just now' },
      ...prev,
    ]);
    setNewComment('');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Header */}
      <Header
        showBack
        title={activeModule?.title || 'Lesson Player'}
        subtitle={currentCourse.title}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 110 }]}
      >
        {/* Video Player Stage */}
        <View style={styles.videoPlayerFrame}>
          <Image
            source={{ uri: activeLesson.thumbnailUrl || currentCourse.thumbnailUrl }}
            style={styles.videoPlayerImage}
          />
          {/* Controls Overlay */}
          <View style={styles.videoControlsOverlay}>
            <View style={styles.centerControls}>
              <SpringPressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setLessonProgressSec(Math.max(0, lessonProgressSec - 10));
                }}
                style={styles.skipBtn}
              >
                <RotateCcw size={22} color="#FFFFFF" />
              </SpringPressable>

              <SpringPressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  setIsPlaying(!isPlaying);
                }}
                style={styles.mainPlayBtn}
              >
                {isPlaying ? <Pause size={28} color="#0F172A" /> : <Play size={28} color="#0F172A" style={{ marginLeft: 3 }} />}
              </SpringPressable>

              <SpringPressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setLessonProgressSec(lessonProgressSec + 10);
                }}
                style={styles.skipBtn}
              >
                <RotateCw size={22} color="#FFFFFF" />
              </SpringPressable>
            </View>

            {/* Bottom Scrubber Bar */}
            <View style={styles.scrubberRow}>
              <Text style={[styles.timeText, AppleTypography.caption2]}>02:25</Text>
              <View style={styles.scrubberTrack}>
                <View style={[styles.scrubberFill, { width: '42%', backgroundColor: colors.accent }]} />
              </View>
              <Text style={[styles.timeText, AppleTypography.caption2]}>
                {activeLesson.durationMinutes}:00
              </Text>
              <SpringPressable onPress={cycleSpeed} style={styles.speedBadge}>
                <Text style={[styles.speedText, AppleTypography.caption2]}>{speed}</Text>
              </SpringPressable>
            </View>
          </View>
        </View>

        {/* Lesson Title & Module Banner */}
        <View style={styles.lessonMetaSection}>
          <View style={styles.kickerRow}>
            <Badge label={`Module ${activeModule.orderIndex}`} variant="purple" />
            <Text style={[styles.durationLabel, AppleTypography.caption1, { color: colors.textSecondary }]}>
              {activeLesson.durationMinutes} minutes duration
            </Text>
          </View>

          <Text style={[styles.lessonTitle, AppleTypography.title2, { color: colors.textPrimary }]}>
            {activeLesson.title}
          </Text>

          <Text style={[styles.lessonDescription, AppleTypography.body, { color: colors.textSecondary }]}>
            {activeLesson.description}
          </Text>

          {/* Mark Complete Bar */}
          <SpringPressable
            onPress={handleCompleteLesson}
            style={[
              styles.completeLessonBar,
              {
                backgroundColor: completed ? 'rgba(16, 185, 129, 0.15)' : colors.surface,
                borderColor: completed ? colors.emerald : colors.border,
              },
              AppleShadow.soft,
            ]}
          >
            <CheckCircle2 size={20} color={completed ? colors.emerald : colors.textSecondary} />
            <Text
              style={[
                styles.completeText,
                AppleTypography.headline,
                { color: completed ? colors.emerald : colors.textPrimary },
              ]}
            >
              {completed ? 'Lesson Completed (+20 XP)' : 'Mark as Completed'}
            </Text>
          </SpringPressable>
        </View>

        {/* Tab Switcher: Notes / Resources / Q&A */}
        <View style={[styles.tabNavigation, { borderBottomColor: colors.separator }]}>
          {(['notes', 'resources', 'discussion'] as const).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <SpringPressable
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[
                  styles.tabNavBtn,
                  isActive && { borderBottomColor: colors.accent, borderBottomWidth: 2 },
                ]}
              >
                <Text
                  style={[
                    styles.tabNavText,
                    AppleTypography.subhead,
                    { color: isActive ? colors.accent : colors.textSecondary, fontWeight: isActive ? '700' : '500' },
                  ]}
                >
                  {tab === 'notes' ? 'Lesson Notes' : tab === 'resources' ? 'Resources' : 'Discussion'}
                </Text>
              </SpringPressable>
            );
          })}
        </View>

        {/* Tab 1: Notes Content */}
        {activeTab === 'notes' && (
          <View style={styles.tabPane}>
            <View style={[styles.notesCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
              <View style={styles.notesHeader}>
                <FileText size={18} color={colors.accent} />
                <Text style={[styles.notesHeading, AppleTypography.headline, { color: colors.textPrimary }]}>
                  Key Architectural Takeaways
                </Text>
              </View>

              <Text style={[styles.notesContentText, AppleTypography.body, { color: colors.textSecondary }]}>
                {activeLesson.notesContent ||
                  '- Server Actions automatically handle state updates during mutations\n- Wrap async components in Suspense for non-blocking SSR\n- Optimize TTFB with fine-grained cache tags and revalidation'}
              </Text>
            </View>
          </View>
        )}

        {/* Tab 2: Resources */}
        {activeTab === 'resources' && (
          <View style={styles.tabPane}>
            {[
              { name: 'Lecture Slides & Diagrams (PDF)', size: '4.2 MB' },
              { name: 'Source Code Repository & Starter', size: '1.8 MB' },
              { name: 'Cheatsheet & API Reference', size: '850 KB' },
            ].map((res, idx) => (
              <SpringPressable
                key={idx}
                onPress={() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)}
                style={[
                  styles.resourceCard,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                  AppleShadow.soft,
                ]}
              >
                <View style={styles.resourceLeft}>
                  <Download size={20} color={colors.accent} />
                  <View>
                    <Text style={[styles.resourceName, AppleTypography.headline, { color: colors.textPrimary }]}>
                      {res.name}
                    </Text>
                    <Text style={[styles.resourceSize, AppleTypography.caption2, { color: colors.textSecondary }]}>
                      {res.size}
                    </Text>
                  </View>
                </View>
                <Badge label="Download" variant="primary" />
              </SpringPressable>
            ))}
          </View>
        )}

        {/* Tab 3: Discussion */}
        {activeTab === 'discussion' && (
          <View style={styles.tabPane}>
            {/* Input Box */}
            <View style={[styles.commentInputRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <TextInput
                style={[styles.commentInput, AppleTypography.body, { color: colors.textPrimary }]}
                placeholder="Ask a question about this lesson..."
                placeholderTextColor={colors.textTertiary}
                value={newComment}
                onChangeText={setNewComment}
              />
              <SpringPressable onPress={handleAddComment} style={[styles.commentSendBtn, { backgroundColor: colors.accent }]}>
                <Send size={14} color="#FFFFFF" />
              </SpringPressable>
            </View>

            {/* Comments List */}
            {comments.map((c) => (
              <View key={c.id} style={[styles.commentCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={styles.commentTop}>
                  <Text style={[styles.commentAuthor, AppleTypography.headline, { color: colors.textPrimary }]}>
                    {c.author}
                  </Text>
                  <Text style={[styles.commentTime, AppleTypography.caption2, { color: colors.textSecondary }]}>
                    {c.time}
                  </Text>
                </View>
                <Text style={[styles.commentText, AppleTypography.body, { color: colors.textSecondary }]}>
                  {c.text}
                </Text>
              </View>
            ))}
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
  scrollContent: {
    paddingBottom: 40,
  },
  videoPlayerFrame: {
    position: 'relative',
    height: 230,
    backgroundColor: '#000000',
  },
  videoPlayerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  videoControlsOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'space-between',
    padding: 16,
  },
  centerControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
    marginTop: 40,
  },
  skipBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainPlayBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrubberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timeText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  scrubberTrack: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    overflow: 'hidden',
  },
  scrubberFill: {
    height: '100%',
  },
  speedBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: AppleRadius.sm,
  },
  speedText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  lessonMetaSection: {
    padding: 20,
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  durationLabel: {},
  lessonTitle: {
    fontWeight: '800',
    marginBottom: 6,
  },
  lessonDescription: {
    lineHeight: 22,
    marginBottom: 16,
  },
  completeLessonBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
  },
  completeText: {
    fontWeight: '700',
  },
  tabNavigation: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    paddingHorizontal: 20,
  },
  tabNavBtn: {
    paddingVertical: 12,
    marginRight: 20,
  },
  tabNavText: {},
  tabPane: {
    padding: 20,
  },
  notesCard: {
    padding: 16,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
  },
  notesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  notesHeading: {
    fontWeight: '700',
  },
  notesContentText: {
    lineHeight: 22,
  },
  resourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    marginBottom: 10,
  },
  resourceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  resourceName: {
    fontWeight: '600',
  },
  resourceSize: {
    marginTop: 2,
  },
  commentInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: AppleRadius.md,
    borderWidth: 1,
    marginBottom: 14,
    gap: 8,
  },
  commentInput: {
    flex: 1,
    height: 40,
    padding: 0,
  },
  commentSendBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commentCard: {
    padding: 14,
    borderRadius: AppleRadius.md,
    borderWidth: 1,
    marginBottom: 10,
  },
  commentTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  commentAuthor: {
    fontWeight: '700',
  },
  commentTime: {},
  commentText: {
    lineHeight: 20,
  },
});
