import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLMS } from '../../src/context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../src/theme';
import { SpringPressable } from '../../src/components/common/SpringPressable';
import { mockLiveClasses } from '../../src/data/mockData';
import { Radio, Users, Hand, MessageSquare, Send, Calendar, Clock, Bell, Check } from 'lucide-react-native';
import { Badge } from '../../src/components/common/Badge';
import * as Haptics from 'expo-haptics';

import { TeacherAssessmentsScreen } from '../../src/components/teacher/TeacherAssessmentsScreen';
import { AdminFinancesScreen } from '../../src/components/admin/AdminFinancesScreen';

export default function LiveScreen() {
  const insets = useSafeAreaInsets();
  const { user, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  if (user.role === 'teacher') {
    return <TeacherAssessmentsScreen />;
  }

  if (user.role === 'admin') {
    return <AdminFinancesScreen />;
  }

  const [handRaised, setHandRaised] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { id: '1', user: 'Pooja Patil', text: 'Sir, how should we structure Article 356 questions for GS-2 Mains?', time: 'Just now' },
    { id: '2', user: 'Rohan Shinde', text: 'The Maharashtra Panchayati Raj explanation was crystal clear! 🔥', time: '1m ago' },
    { id: '3', user: 'Dr. Deshmukh (Host)', text: 'Welcome aspirants! We will take CSAT & GS-1 doubt clearing at the end.', time: '2m ago' },
  ]);
  const [inputText, setInputText] = useState('');
  const [reminders, setReminders] = useState<Record<string, boolean>>({});

  const activeLive = mockLiveClasses[0];
  const upcomingClasses = mockLiveClasses.slice(1);

  const handleRaiseHand = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setHandRaised(!handRaised);
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setChatMessages((prev) => [
      { id: Date.now().toString(), user: 'You', text: inputText.trim(), time: 'Just now' },
      ...prev,
    ]);
    setInputText('');
  };

  const toggleReminder = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setReminders((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Bar */}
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
        <View style={styles.headerTitleRow}>
          <Radio size={20} color="#F43F5E" />
          <Text style={[styles.headerTitle, AppleTypography.largeTitle, { color: colors.textPrimary }]}>
            Live Classroom
          </Text>
        </View>
        <Text style={[styles.headerSub, AppleTypography.subhead, { color: colors.textSecondary }]}>
          Interactive workshops & masterclass broadcasts
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}
      >
        {/* Active Broadcast Stage */}
        <View style={[styles.liveStageCard, { backgroundColor: colors.surface, borderColor: colors.border }, AppleShadow.medium]}>
          <View style={styles.broadcastVideoFrame}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80' }}
              style={styles.broadcastVideo}
            />
            {/* Live Badge Overlay */}
            <View style={styles.liveIndicatorBadge}>
              <View style={styles.redDot} />
              <Text style={[styles.liveBadgeText, AppleTypography.caption2]}>LIVE STREAM</Text>
            </View>
            <View style={styles.viewersBadge}>
              <Users size={12} color="#FFFFFF" />
              <Text style={[styles.viewersText, AppleTypography.caption2]}>{activeLive.viewersCount} Viewers</Text>
            </View>
          </View>

          {/* Session Info */}
          <View style={styles.stageMeta}>
            <Text style={[styles.courseKicker, AppleTypography.caption1, { color: colors.accent }]}>
              {activeLive.courseTitle}
            </Text>
            <Text style={[styles.stageTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
              {activeLive.title}
            </Text>
            <View style={styles.instructorRow}>
              <Image source={{ uri: activeLive.instructorAvatar }} style={styles.instructorThumb} />
              <View>
                <Text style={[styles.instructorName, AppleTypography.headline, { color: colors.textPrimary }]}>
                  {activeLive.instructor}
                </Text>
                <Text style={[styles.instructorRole, AppleTypography.footnote, { color: colors.textSecondary }]}>
                  Live Stream Host
                </Text>
              </View>
            </View>
          </View>

          {/* Interaction Controls */}
          <View style={[styles.interactionBar, { borderTopColor: colors.separator }]}>
            <SpringPressable
              onPress={handleRaiseHand}
              style={[
                styles.raiseHandBtn,
                {
                  backgroundColor: handRaised ? '#FEF3C7' : colors.surfaceSecondary,
                  borderColor: handRaised ? '#F59E0B' : colors.border,
                },
              ]}
            >
              <Hand size={18} color={handRaised ? '#F59E0B' : colors.textPrimary} />
              <Text
                style={[
                  styles.raiseHandText,
                  AppleTypography.subhead,
                  { color: handRaised ? '#F59E0B' : colors.textPrimary },
                ]}
              >
                {handRaised ? 'Hand Raised ✋' : 'Raise Hand'}
              </Text>
            </SpringPressable>
          </View>

          {/* Live Simulated Chat */}
          <View style={[styles.chatSection, { backgroundColor: colors.surfaceSecondary }]}>
            <View style={styles.chatHeader}>
              <MessageSquare size={16} color={colors.textSecondary} />
              <Text style={[styles.chatTitle, AppleTypography.caption1, { color: colors.textSecondary }]}>
                LIVE DISCUSSION & Q&A
              </Text>
            </View>

            <View style={styles.messagesList}>
              {chatMessages.map((msg) => (
                <View key={msg.id} style={styles.chatMessageItem}>
                  <Text style={[styles.chatUser, AppleTypography.caption2, { color: msg.user === 'You' ? colors.accent : colors.textPrimary }]}>
                    {msg.user}:
                  </Text>
                  <Text style={[styles.chatText, AppleTypography.footnote, { color: colors.textSecondary }]}>
                    {' '}{msg.text}
                  </Text>
                </View>
              ))}
            </View>

            {/* Chat Input */}
            <View style={[styles.chatInputRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <TextInput
                style={[styles.chatInput, AppleTypography.body, { color: colors.textPrimary }]}
                placeholder="Ask a question or share thoughts..."
                placeholderTextColor={colors.textTertiary}
                value={inputText}
                onChangeText={setInputText}
              />
              <SpringPressable onPress={handleSendMessage} style={[styles.sendBtn, { backgroundColor: colors.accent }]}>
                <Send size={14} color="#FFFFFF" />
              </SpringPressable>
            </View>
          </View>
        </View>

        {/* Scheduled Future Classes */}
        <View style={styles.sectionHeader}>
          <Calendar size={18} color={colors.accent} />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Upcoming Masterclasses
          </Text>
        </View>

        {upcomingClasses.map((item) => {
          const isReminded = reminders[item.id] || false;
          return (
            <View
              key={item.id}
              style={[
                styles.upcomingCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
                AppleShadow.soft,
              ]}
            >
              <View style={styles.upcomingTop}>
                <Image source={{ uri: item.instructorAvatar }} style={styles.upcomingAvatar} />
                <View style={styles.upcomingInfo}>
                  <Text style={[styles.upcomingCourse, AppleTypography.caption2, { color: colors.accent }]}>
                    {item.courseTitle}
                  </Text>
                  <Text style={[styles.upcomingTitle, AppleTypography.headline, { color: colors.textPrimary }]}>
                    {item.title}
                  </Text>
                  <View style={styles.upcomingTimeRow}>
                    <Clock size={13} color={colors.textSecondary} />
                    <Text style={[styles.upcomingTimeText, AppleTypography.footnote, { color: colors.textSecondary }]}>
                      {item.scheduledAt} ({item.durationMinutes} mins)
                    </Text>
                  </View>
                </View>
              </View>

              <SpringPressable
                onPress={() => toggleReminder(item.id)}
                style={[
                  styles.remindBtn,
                  {
                    backgroundColor: isReminded ? 'rgba(16, 185, 129, 0.15)' : colors.surfaceSecondary,
                    borderColor: isReminded ? colors.emerald : colors.border,
                  },
                ]}
              >
                {isReminded ? <Check size={14} color={colors.emerald} /> : <Bell size={14} color={colors.textPrimary} />}
                <Text
                  style={[
                    styles.remindBtnText,
                    AppleTypography.subhead,
                    { color: isReminded ? colors.emerald : colors.textPrimary },
                  ]}
                >
                  {isReminded ? 'Reminder Set' : 'Set Reminder'}
                </Text>
              </SpringPressable>
            </View>
          );
        })}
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
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontWeight: '800',
  },
  headerSub: {
    marginTop: 2,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  liveStageCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 20,
  },
  broadcastVideoFrame: {
    position: 'relative',
    height: 200,
    backgroundColor: '#000000',
  },
  broadcastVideo: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  liveIndicatorBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(244, 63, 94, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: AppleRadius.sm,
  },
  redDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  liveBadgeText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  viewersBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: AppleRadius.sm,
  },
  viewersText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  stageMeta: {
    padding: 16,
  },
  courseKicker: {
    fontWeight: '700',
    marginBottom: 4,
  },
  stageTitle: {
    fontWeight: '700',
    marginBottom: 12,
  },
  instructorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  instructorThumb: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  instructorName: {
    fontWeight: '600',
  },
  instructorRole: {},
  interactionBar: {
    borderTopWidth: 1,
    padding: 12,
  },
  raiseHandBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 10,
    borderRadius: AppleRadius.md,
    borderWidth: 1,
  },
  raiseHandText: {
    fontWeight: '700',
  },
  chatSection: {
    padding: 14,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  chatTitle: {
    fontWeight: '700',
  },
  messagesList: {
    gap: 6,
    marginBottom: 12,
  },
  chatMessageItem: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chatUser: {
    fontWeight: '700',
  },
  chatText: {},
  chatInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: AppleRadius.md,
    borderWidth: 1,
    gap: 8,
  },
  chatInput: {
    flex: 1,
    height: 36,
    padding: 0,
  },
  sendBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: '700',
  },
  upcomingCard: {
    padding: 16,
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    marginBottom: 12,
  },
  upcomingTop: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  upcomingAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  upcomingInfo: {
    flex: 1,
  },
  upcomingCourse: {
    fontWeight: '700',
    marginBottom: 2,
  },
  upcomingTitle: {
    fontWeight: '700',
    marginBottom: 4,
  },
  upcomingTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  upcomingTimeText: {},
  remindBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    borderRadius: AppleRadius.md,
    borderWidth: 1,
  },
  remindBtnText: {
    fontWeight: '600',
  },
});
