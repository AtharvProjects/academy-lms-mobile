import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLMS } from '../../context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../theme';
import { SpringPressable } from '../common/SpringPressable';
import { Badge } from '../common/Badge';
import {
  Radio,
  Mic,
  MicOff,
  Video,
  VideoOff,
  Users,
  MessageSquare,
  Sparkles,
  Share2,
  Hand,
  Settings,
  Cast,
  BarChart2,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export const TeacherLiveStudioScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { themeMode, user } = useLMS();
  const colors = AppleColors[themeMode];

  const [isLive, setIsLive] = useState(false);
  const [micEnabled, setMicEnabled] = useState(true);
  const [cameraEnabled, setCameraEnabled] = useState(true);
  const [viewersCount, setViewersCount] = useState(642);

  const toggleLiveState = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    if (!isLive) {
      setIsLive(true);
      Alert.alert('Studio Stream Live!', 'Broadcasting in 1080p HD to 642 registered UPSC & MPSC aspirants.');
    } else {
      setIsLive(false);
      Alert.alert('Broadcast Ended', 'Stream recording has been saved to course archives.');
    }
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
        <View style={styles.headerRow}>
          <View>
            <View style={styles.liveHeaderBadge}>
              <Radio size={16} color={isLive ? '#F43F5E' : colors.textTertiary} />
              <Text style={[styles.headerTitle, AppleTypography.largeTitle, { color: colors.textPrimary }]}>
                Live Broadcast Studio
              </Text>
            </View>
            <Text style={[styles.headerSub, AppleTypography.subhead, { color: colors.textSecondary }]}>
              {isLive ? '🔴 Stream is actively broadcasting' : 'Studio Stage in Standby'}
            </Text>
          </View>

          <Badge
            label={isLive ? 'ON AIR' : 'OFFLINE'}
            variant={isLive ? 'warning' : 'purple'}
          />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}
      >
        {/* Live Video Monitor Frame */}
        <View style={[styles.monitorFrame, { backgroundColor: '#000000', borderColor: isLive ? '#F43F5E' : colors.border }]}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80' }}
            style={[styles.cameraPreview, { opacity: cameraEnabled ? 1 : 0.2 }]}
          />

          {/* Overlays */}
          <View style={styles.monitorTopOverlay}>
            <View style={[styles.statusPill, { backgroundColor: isLive ? 'rgba(244, 63, 94, 0.9)' : 'rgba(0, 0, 0, 0.7)' }]}>
              <View style={[styles.dot, { backgroundColor: isLive ? '#FFFFFF' : '#94A3B8' }]} />
              <Text style={[styles.statusText, AppleTypography.caption2]}>
                {isLive ? 'LIVE • 1080p 60fps' : 'PREVIEW READY'}
              </Text>
            </View>

            {isLive && (
              <View style={[styles.viewersPill, { backgroundColor: 'rgba(0, 0, 0, 0.7)' }]}>
                <Users size={13} color="#FFFFFF" />
                <Text style={[styles.viewersText, AppleTypography.caption2]}>{viewersCount} Aspirants</Text>
              </View>
            )}
          </View>

          {/* Stream Controls Overlay */}
          <View style={styles.monitorBottomOverlay}>
            <TouchableOpacity
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setMicEnabled(!micEnabled);
              }}
              style={[styles.controlCircle, { backgroundColor: micEnabled ? 'rgba(255, 255, 255, 0.2)' : '#F43F5E' }]}
            >
              {micEnabled ? <Mic size={20} color="#FFFFFF" /> : <MicOff size={20} color="#FFFFFF" />}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setCameraEnabled(!cameraEnabled);
              }}
              style={[styles.controlCircle, { backgroundColor: cameraEnabled ? 'rgba(255, 255, 255, 0.2)' : '#F43F5E' }]}
            >
              {cameraEnabled ? <Video size={20} color="#FFFFFF" /> : <VideoOff size={20} color="#FFFFFF" />}
            </TouchableOpacity>

            <SpringPressable
              onPress={toggleLiveState}
              style={[
                styles.broadcastToggleBtn,
                { backgroundColor: isLive ? '#DC2626' : '#10B981' },
              ]}
            >
              <Radio size={18} color="#FFFFFF" />
              <Text style={[styles.broadcastToggleText, AppleTypography.headline, { color: '#FFFFFF' }]}>
                {isLive ? 'End Stream' : 'Go Live Now'}
              </Text>
            </SpringPressable>
          </View>
        </View>

        {/* Workshop Topic Info */}
        <View
          style={[
            styles.topicCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
            AppleShadow.soft,
          ]}
        >
          <View style={styles.topicHeader}>
            <Badge label="UPSC CSE 2026 Batch" variant="purple" />
            <Text style={[styles.topicDuration, AppleTypography.caption1, { color: colors.textSecondary }]}>
              90 Mins Scheduled
            </Text>
          </View>

          <Text style={[styles.topicTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Live GS Mains Answer Writing & PYQ Evaluation (2018-2025)
          </Text>
          <Text style={[styles.topicSub, AppleTypography.footnote, { color: colors.textSecondary }]}>
            Mastering 150-word and 250-word answer structure, introduction hooks, diagrams, and constitutional case law citations.
          </Text>
        </View>

        {/* Live Q&A and Aspirants Queue */}
        <View style={styles.sectionHeader}>
          <MessageSquare size={18} color={colors.accent} />
          <Text style={[styles.sectionTitle, AppleTypography.title3, { color: colors.textPrimary }]}>
            Live Student Doubt Queue (3)
          </Text>
        </View>

        {[
          { name: 'Pooja Patil', text: 'Sir, what is the best way to cite Kesavananda Bharati in GS-2 Article 368 questions?', time: 'Just now' },
          { name: 'Rohan Shinde', text: 'Can we draw flowcharts for Panchayati Raj 3-tier system in MPSC Mains?', time: '2m ago' },
          { name: 'Aditya Sharma', text: 'How to address negative marking in CSAT Permutations & Combinations?', time: '4m ago' },
        ].map((q, idx) => (
          <View
            key={idx}
            style={[
              styles.doubtCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
              AppleShadow.soft,
            ]}
          >
            <View style={styles.doubtTop}>
              <Text style={[styles.doubtAuthor, AppleTypography.headline, { color: colors.textPrimary }]}>
                {q.name}
              </Text>
              <Text style={[styles.doubtTime, AppleTypography.caption2, { color: colors.textTertiary }]}>
                {q.time}
              </Text>
            </View>
            <Text style={[styles.doubtText, AppleTypography.footnote, { color: colors.textSecondary }]}>
              "{q.text}"
            </Text>
          </View>
        ))}
      </ScrollView>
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  liveHeaderBadge: {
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
    padding: 16,
  },
  monitorFrame: {
    height: 250,
    borderRadius: AppleRadius.xl,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 2,
    marginBottom: 16,
  },
  cameraPreview: {
    width: '100%',
    height: '100%',
  },
  monitorTopOverlay: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: AppleRadius.full,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  statusText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  viewersPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: AppleRadius.full,
  },
  viewersText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  monitorBottomOverlay: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  controlCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  broadcastToggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 44,
    borderRadius: AppleRadius.full,
  },
  broadcastToggleText: {
    fontWeight: '800',
  },
  topicCard: {
    borderRadius: AppleRadius.xl,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  topicHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  topicDuration: {
    fontWeight: '600',
  },
  topicTitle: {
    fontWeight: '700',
    marginBottom: 6,
  },
  topicSub: {
    lineHeight: 18,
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
  doubtCard: {
    borderRadius: AppleRadius.lg,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
  },
  doubtTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  doubtAuthor: {
    fontWeight: '700',
  },
  doubtTime: {},
  doubtText: {
    fontStyle: 'italic',
    lineHeight: 18,
  },
});
