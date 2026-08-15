import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLMS } from '../../src/context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../src/theme';
import { Header } from '../../src/components/common/Header';
import { SpringPressable } from '../../src/components/common/SpringPressable';
import { Badge } from '../../src/components/common/Badge';
import {
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  HelpCircle,
  AlertTriangle,
  Sparkles,
  X,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function TestTakeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { tests, submitTestAttempt, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  const currentTest = tests.find((t) => t.id === id) || tests[0];

  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(currentTest.durationMinutes * 60);
  const [submitModalVisible, setSubmitModalVisible] = useState(false);

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const currentQuestion = currentTest.questions[currentQIndex];

  const handleSelectOption = (optionId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handleToggleFlag = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setFlaggedQuestions((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  const handleSubmitQuiz = () => {
    // Grade the exam
    let obtainedMarks = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;
    const answerRecords: Record<string, { selectedOptionId: string; isCorrect: boolean }> = {};

    currentTest.questions.forEach((q) => {
      const selected = selectedAnswers[q.id];
      if (!selected) {
        unattemptedCount++;
      } else {
        const correctOpt = q.options.find((o) => o.isCorrect);
        const isRight = correctOpt?.id === selected;
        if (isRight) {
          correctCount++;
          obtainedMarks += q.marks;
        } else {
          incorrectCount++;
          if (currentTest.negativeMarking) {
            obtainedMarks -= q.negativeMarks;
          }
        }
        answerRecords[q.id] = { selectedOptionId: selected, isCorrect: isRight };
      }
    });

    const percentage = Math.max(0, Math.round((obtainedMarks / currentTest.totalMarks) * 100));

    const result = submitTestAttempt({
      testId: currentTest.id,
      testTitle: currentTest.title,
      totalMarks: currentTest.totalMarks,
      obtainedMarks: Math.max(0, obtainedMarks),
      percentage,
      correctCount,
      incorrectCount,
      unattemptedCount,
      timeSpentSeconds: currentTest.durationMinutes * 60 - remainingSeconds,
      answers: answerRecords,
    });

    setSubmitModalVisible(false);
    router.replace(`/test/result/${result.id}?testId=${currentTest.id}`);
  };

  const answeredCount = Object.keys(selectedAnswers).length;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Test HUD Header */}
      <View
        style={[
          styles.hudHeader,
          {
            paddingTop: Math.max(insets.top, 16) + 4,
            backgroundColor: colors.glass,
            borderBottomColor: colors.separator,
          },
        ]}
      >
        <SpringPressable onPress={() => router.back()} style={styles.closeBtn}>
          <X size={20} color={colors.textPrimary} />
        </SpringPressable>

        <View style={styles.timerBadge}>
          <Clock size={16} color={remainingSeconds < 120 ? '#F43F5E' : colors.accent} />
          <Text
            style={[
              styles.timerText,
              AppleTypography.headline,
              { color: remainingSeconds < 120 ? '#F43F5E' : colors.textPrimary },
            ]}
          >
            {formatTime(remainingSeconds)}
          </Text>
        </View>

        <SpringPressable
          onPress={() => setSubmitModalVisible(true)}
          style={[styles.submitTopBtn, { backgroundColor: colors.accent }]}
        >
          <Text style={[styles.submitTopText, AppleTypography.caption1, { color: '#FFFFFF' }]}>
            Submit
          </Text>
        </SpringPressable>
      </View>

      {/* Progress Bar & Question Numbers Ribbon */}
      <View style={[styles.ribbonContainer, { borderBottomColor: colors.separator }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.ribbonScroll}>
          {currentTest.questions.map((q, idx) => {
            const isCurrent = currentQIndex === idx;
            const isAnswered = !!selectedAnswers[q.id];
            const isFlagged = !!flaggedQuestions[q.id];

            return (
              <SpringPressable
                key={q.id}
                onPress={() => setCurrentQIndex(idx)}
                style={[
                  styles.ribbonItem,
                  {
                    backgroundColor: isCurrent
                      ? colors.accent
                      : isFlagged
                      ? '#FEF3C7'
                      : isAnswered
                      ? 'rgba(16, 185, 129, 0.15)'
                      : colors.surfaceSecondary,
                    borderColor: isCurrent
                      ? colors.accent
                      : isFlagged
                      ? '#F59E0B'
                      : isAnswered
                      ? colors.emerald
                      : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.ribbonNumber,
                    AppleTypography.caption2,
                    {
                      color: isCurrent
                        ? '#FFFFFF'
                        : isFlagged
                        ? '#F59E0B'
                        : isAnswered
                        ? colors.emerald
                        : colors.textSecondary,
                    },
                  ]}
                >
                  {idx + 1}
                </Text>
              </SpringPressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}
      >
        {/* Question Header */}
        <View style={styles.qMetaRow}>
          <View style={styles.qMetaLeft}>
            <Text style={[styles.qIndexLabel, AppleTypography.caption1, { color: colors.accent }]}>
              QUESTION {currentQIndex + 1} OF {currentTest.questions.length}
            </Text>
            <Badge label={currentQuestion.difficulty} variant="primary" />
          </View>
          <View style={styles.marksBadge}>
            <Text style={[styles.marksText, AppleTypography.caption2, { color: colors.emerald }]}>
              +{currentQuestion.marks} Marks
            </Text>
            {currentTest.negativeMarking && (
              <Text style={[styles.negMarksText, AppleTypography.caption2, { color: '#F43F5E' }]}>
                -{currentQuestion.negativeMarks}
              </Text>
            )}
          </View>
        </View>

        {/* Question Prompt Card */}
        <View style={[styles.questionCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.soft]}>
          <Text style={[styles.questionText, AppleTypography.title3, { color: colors.textPrimary }]}>
            {currentQuestion.questionText}
          </Text>
        </View>

        {/* Options List */}
        <Text style={[styles.optionsTitle, AppleTypography.caption1, { color: colors.textSecondary }]}>
          SELECT CORRECT OPTION
        </Text>

        <View style={styles.optionsList}>
          {currentQuestion.options.map((opt, i) => {
            const isSelected = selectedAnswers[currentQuestion.id] === opt.id;
            const letter = String.fromCharCode(65 + i);

            return (
              <SpringPressable
                key={opt.id}
                onPress={() => handleSelectOption(opt.id)}
                style={[
                  styles.optionCard,
                  {
                    backgroundColor: isSelected ? colors.tintLight : colors.surface,
                    borderColor: isSelected ? colors.accent : colors.border,
                    borderWidth: isSelected ? 2 : 1,
                  },
                  AppleShadow.soft,
                ]}
              >
                <View style={[styles.letterCircle, { backgroundColor: isSelected ? colors.accent : colors.surfaceSecondary }]}>
                  <Text style={[styles.letterText, AppleTypography.headline, { color: isSelected ? '#FFFFFF' : colors.textPrimary }]}>
                    {letter}
                  </Text>
                </View>
                <Text style={[styles.optionText, AppleTypography.body, { color: colors.textPrimary }]}>
                  {opt.text}
                </Text>
              </SpringPressable>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Floating Navigation Bar */}
      <View
        style={[
          styles.bottomBar,
          {
            paddingBottom: Math.max(insets.bottom, 12) + 8,
            backgroundColor: colors.glass,
            borderTopColor: colors.separator,
          },
        ]}
      >
        {/* Flag Toggle */}
        <SpringPressable
          onPress={handleToggleFlag}
          style={[
            styles.flagBtn,
            {
              backgroundColor: flaggedQuestions[currentQuestion.id] ? '#FEF3C7' : colors.surfaceSecondary,
              borderColor: flaggedQuestions[currentQuestion.id] ? '#F59E0B' : colors.border,
            },
          ]}
        >
          <Flag size={18} color={flaggedQuestions[currentQuestion.id] ? '#F59E0B' : colors.textSecondary} />
        </SpringPressable>

        {/* Previous */}
        <SpringPressable
          onPress={() => setCurrentQIndex(Math.max(0, currentQIndex - 1))}
          disabled={currentQIndex === 0}
          style={[
            styles.navBtn,
            { backgroundColor: colors.surfaceSecondary, opacity: currentQIndex === 0 ? 0.5 : 1 },
          ]}
        >
          <ChevronLeft size={18} color={colors.textPrimary} />
          <Text style={[styles.navBtnText, AppleTypography.subhead, { color: colors.textPrimary }]}>
            Previous
          </Text>
        </SpringPressable>

        {/* Next / Submit */}
        {currentQIndex < currentTest.questions.length - 1 ? (
          <SpringPressable
            onPress={() => setCurrentQIndex(currentQIndex + 1)}
            style={[styles.nextBtn, { backgroundColor: colors.accent }]}
          >
            <Text style={[styles.nextBtnText, AppleTypography.subhead, { color: '#FFFFFF' }]}>
              Next
            </Text>
            <ChevronRight size={18} color="#FFFFFF" />
          </SpringPressable>
        ) : (
          <SpringPressable
            onPress={() => setSubmitModalVisible(true)}
            style={[styles.nextBtn, { backgroundColor: colors.emerald }]}
          >
            <Sparkles size={16} color="#FFFFFF" />
            <Text style={[styles.nextBtnText, AppleTypography.subhead, { color: '#FFFFFF' }]}>
              Finish Exam
            </Text>
          </SpringPressable>
        )}
      </View>

      {/* Confirmation Submit Modal */}
      <Modal
        visible={submitModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setSubmitModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: colors.overlay }]}>
          <View style={[styles.modalCard, { backgroundColor: colors.surfaceElevated, borderColor: colors.border }, AppleShadow.medium]}>
            <AlertTriangle size={36} color="#F59E0B" style={{ alignSelf: 'center', marginBottom: 12 }} />
            <Text style={[styles.modalTitle, AppleTypography.title2, { color: colors.textPrimary }]}>
              Submit Assessment?
            </Text>
            <Text style={[styles.modalSubtitle, AppleTypography.body, { color: colors.textSecondary }]}>
              You have answered {answeredCount} of {currentTest.questions.length} questions.
              {currentTest.questions.length - answeredCount > 0
                ? ` There are ${currentTest.questions.length - answeredCount} unanswered questions.`
                : ' All questions answered!'}
            </Text>

            <View style={styles.modalActions}>
              <SpringPressable
                onPress={() => setSubmitModalVisible(false)}
                style={[styles.modalCancelBtn, { backgroundColor: colors.surfaceSecondary }]}
              >
                <Text style={[styles.modalCancelText, AppleTypography.headline, { color: colors.textPrimary }]}>
                  Keep Reviewing
                </Text>
              </SpringPressable>

              <SpringPressable
                onPress={handleSubmitQuiz}
                style={[styles.modalConfirmBtn, { backgroundColor: colors.accent }]}
              >
                <Text style={[styles.modalConfirmText, AppleTypography.headline, { color: '#FFFFFF' }]}>
                  Confirm & Grade
                </Text>
              </SpringPressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  hudHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: AppleRadius.full,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
  },
  timerText: {
    fontWeight: '800',
  },
  submitTopBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: AppleRadius.full,
  },
  submitTopText: {
    fontWeight: '700',
  },
  ribbonContainer: {
    borderBottomWidth: 1,
    paddingVertical: 10,
  },
  ribbonScroll: {
    paddingHorizontal: 20,
    gap: 8,
  },
  ribbonItem: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ribbonNumber: {
    fontWeight: '700',
  },
  scrollContent: {
    padding: 20,
  },
  qMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  qMetaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qIndexLabel: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  marksBadge: {
    flexDirection: 'row',
    gap: 6,
  },
  marksText: {
    fontWeight: '700',
  },
  negMarksText: {
    fontWeight: '700',
  },
  questionCard: {
    padding: 20,
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    marginBottom: 20,
  },
  questionText: {
    fontWeight: '700',
    lineHeight: 28,
  },
  optionsTitle: {
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  optionsList: {
    gap: 12,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: AppleRadius.lg,
    gap: 14,
  },
  letterCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterText: {
    fontWeight: '700',
  },
  optionText: {
    flex: 1,
    lineHeight: 22,
  },
  bottomBar: {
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
  flagBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: AppleRadius.md,
  },
  navBtnText: {
    fontWeight: '600',
  },
  nextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: AppleRadius.md,
  },
  nextBtnText: {
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',
  },
  modalTitle: {
    fontWeight: '800',
    marginBottom: 8,
  },
  modalSubtitle: {
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  modalCancelBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: AppleRadius.md,
  },
  modalCancelText: {
    fontWeight: '600',
  },
  modalConfirmBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: AppleRadius.md,
  },
  modalConfirmText: {
    fontWeight: '700',
  },
});
